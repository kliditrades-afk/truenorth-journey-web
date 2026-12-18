/** Storage accepted by Supabase's `auth.storage` option; the resilient adapter and the editor broker both satisfy it. */
export interface PreviewAuthStorage {
  getItem: (key: string) => string | null | Promise<string | null>;
  setItem: (key: string, value: string) => void | Promise<void>;
  removeItem: (key: string) => void | Promise<void>;
}

type BrokerRequestType = 'lovable-preview-auth:get' | 'lovable-preview-auth:set' | 'lovable-preview-auth:remove';

interface BrokerRequest {
  type: BrokerRequestType;
  requestId: string;
  projectId: string;
  key: string;
  value?: string;
}

interface BrokerReply {
  ok: boolean;
  value: string | null;
}

const RESULT = 'lovable-preview-auth:result';

function readBrokerReply(data: unknown, requestId: string): BrokerReply | null {
  if (typeof data !== 'object' || data === null) return null;
  if (!('type' in data) || data.type !== RESULT) return null;
  if (!('requestId' in data) || data.requestId !== requestId) return null;
  return {
    ok: 'ok' in data && Boolean(data.ok),
    value: 'value' in data && typeof data.value === 'string' ? data.value : null,
  };
}

function memoryStorage(): PreviewAuthStorage {
  const map = new Map<string, string>();
  return {
    getItem: (key) => (map.has(key) ? (map.get(key) as string) : null),
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
  };
}

/**
 * Wraps a candidate Storage so no operation can ever throw. WebKit blocks
 * reads, writes and removals independently with SecurityError, so each
 * operation is guarded on its own; when the browser refuses real
 * persistence the value is kept in an in-memory copy instead.
 */
export function createResilientStorage(getCandidate: () => PreviewAuthStorage | null): PreviewAuthStorage {
  let candidate: PreviewAuthStorage | null = null;
  try {
    candidate = getCandidate();
  } catch {
    // Merely touching window.localStorage can throw (Private Browsing, Lockdown, blocked third-party storage).
    candidate = null;
  }

  // Probe an actual write, a verified read-back and a verified removal: a
  // successful read does not guarantee that setItem()/removeItem() will also succeed.
  if (candidate) {
    // Random suffix so the probe can never collide with real application data.
    const probeKey = '__tnt_storage_probe__' + Math.random().toString(36).slice(2);
    let probeOk = false;
    try {
      candidate.setItem(probeKey, '1');
      if (candidate.getItem(probeKey) === '1') {
        candidate.removeItem(probeKey);
        // The removal must actually take effect, or a later read could resurrect the probe.
        probeOk = candidate.getItem(probeKey) === null;
      }
    } catch {
      probeOk = false;
    }
    if (!probeOk) {
      // Best-effort cleanup: never leave the probe key behind, never let cleanup throw.
      try { candidate.removeItem(probeKey); } catch { /* unreachable storage: probe key may linger but holds only '1' under a namespaced key */ }
      candidate = null;
    }
  }

  const memory = memoryStorage();
  if (!candidate) return memory;

  const real = candidate;
  // Keys whose persistent copy is stale or undeletable (blocked write or
  // removal): the in-memory value is authoritative until persistent ops work again.
  const memoryAuthoritative = new Set<string>();
  return {
    getItem: (key) => {
      if (!memoryAuthoritative.has(key)) {
        try {
          const value = real.getItem(key);
          if (value !== null) return value;
        } catch {
          // Blocked read: fall through to the in-memory copy.
          memoryAuthoritative.add(key);
        }
        return memory.getItem(key);
      }
      return memory.getItem(key);
    },
    setItem: (key, value) => {
      try {
        real.setItem(key, value);
        // Persistent write succeeded: it is now the authoritative copy.
        memory.removeItem(key);
        memoryAuthoritative.delete(key);
      } catch {
        // Blocked write (WebKit "The operation is insecure"): keep the value in memory
        // and never let an older persistent copy shadow it on later reads.
        memory.setItem(key, value);
        memoryAuthoritative.add(key);
      }
    },
    removeItem: (key) => {
      memory.removeItem(key);
      try {
        real.removeItem(key);
        memoryAuthoritative.delete(key);
      } catch {
        // Blocked removal: mark authoritative so the persistent copy can never
        // resurrect a deleted (e.g. logged-out) value on later reads.
        memoryAuthoritative.add(key);
      }
    },
  };
}

/** Real persistence where the browser allows it, in-memory where it does not. */
function resilientStorage(): PreviewAuthStorage {
  return createResilientStorage(() => {
    const storage = localStorage;
    return storage;
  });
}

/**
 * On a Lovable preview surface, broker the auth session to the editor over
 * postMessage so the project's preview surfaces share one login; else localStorage.
 */
export function brokeredPreviewStorage(): PreviewAuthStorage | undefined {
  if (typeof window === 'undefined') return undefined;
  const host = location.hostname;
  const PREVIEW_ZONES = ['lovableproject.com', 'lovableproject-dev.com', 'lovable.app', 'gpt-eng.com', 'gptengineer.run'];
  const onPreviewZone = PREVIEW_ZONES.some((z) => host === z || host.endsWith('.' + z));
  // Read the id only from non-user-controlled host positions, so a user-named
  // preview--<name> host can't smuggle another project's id.
  const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
  const projectId = onPreviewZone
    ? (new RegExp('^(?:id-preview(?:-[a-z0-9]+)?|project)--(' + UUID + ')(?:-dev)?(?=\\.|$)', 'i').exec(host)?.[1]
        ?? new RegExp('^live--(' + UUID + ')(?:-thr[_-][a-z0-9]+)?(?=\\.|$)', 'i').exec(host)?.[1]
        ?? new RegExp('^(' + UUID + ')(?=[.-])', 'i').exec(host)?.[1])
    : undefined;
  // lib.dom types window.parent and location.ancestorOrigins as always set, but a
  // detached frame has no parent and not every browser implements ancestorOrigins.
  const parentWindow = window.parent as Window | null;
  const framed = parentWindow !== null && parentWindow !== window;
  if (!projectId || !framed) return resilientStorage();

  // Post only to the real editor ancestor, validated as a Lovable origin, so the
  // session token can never reach an untrusted embedder.
  const dev = host.endsWith('.lovableproject-dev.com') || host.endsWith('.gpt-eng.com');
  const EDITOR = dev
    ? /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$|^http:\/\/localhost:3000$/
    : /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$/;
  const ancestorOrigins = location.ancestorOrigins as DOMStringList | undefined;
  const ancestor = ancestorOrigins?.[0] ?? (document.referrer ? new URL(document.referrer).origin : '');
  const editorOrigins = ancestor && EDITOR.test(ancestor)
    ? [ancestor]
    : (dev ? ['https://lovable.dev', 'http://localhost:3000'] : ['https://lovable.dev']);
  const TIMEOUT = 2000;
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');

  const request = (type: BrokerRequestType, key: string, value?: string): Promise<BrokerReply | null> =>
    new Promise((resolve) => {
      const requestId = newId();
      let done = false;
      const finish = (reply: BrokerReply | null) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        window.removeEventListener('message', onMessage);
        resolve(reply);
      };
      const onMessage = (e: MessageEvent<unknown>) => {
        if (e.source !== parentWindow || !editorOrigins.includes(e.origin)) return;
        const reply = readBrokerReply(e.data, requestId);
        if (reply) finish(reply);
      };
      window.addEventListener('message', onMessage);
      const timer = setTimeout(() => { finish(null); }, TIMEOUT);
      const msg: BrokerRequest = { type, requestId, projectId, key };
      if (value !== undefined) msg.value = value;
      // targetOrigin per trusted editor origin, so a session token never reaches an arbitrary embedder.
      for (const origin of editorOrigins) window.parent.postMessage(msg, origin);
    });

  // The editor may not be listening yet at the first getItem, so retry once.
  let firstGet = true;
  const RETRY_DELAY = 250;
  // Blocked third-party storage throws here; seeding must not break broker reads.
  const readLocal = (key: string): string | null | undefined => { try { return localStorage.getItem(key); } catch { return undefined; } };

  return {
    getItem: async (key) => {
      // Sent with GET and REMOVE so an editor that never cached this session can check or revoke it.
      const local = readLocal(key);
      let res = await request('lovable-preview-auth:get', key, local ?? undefined);
      if (!res && firstGet) {
        await new Promise<void>((resolve) => setTimeout(resolve, RETRY_DELAY));
        res = await request('lovable-preview-auth:get', key, local ?? undefined);
      }
      firstGet = false;
      // '' is the logout tombstone: clear the local copy too so it can't resurrect if
      // the broker later goes silent. A null value means never-synced -> keep local.
      if (res?.ok && res.value !== null) {
        if (res.value === '') {
          if (local !== undefined && readLocal(key) === local) {
            try { localStorage.removeItem(key); } catch { /* blocked storage: the editor already revoked the session */ }
          }
          return null;
        }
        // Seed this origin so a new tab, whose editor holds no session, stays signed in.
        if (local === null && readLocal(key) === null) {
          try { localStorage.setItem(key, res.value); } catch { /* storage full: still return the editor's session */ }
        }
        return res.value;
      }
      return readLocal(key) ?? null;
    },
    setItem: (key, value) => {
      try { localStorage.setItem(key, value); } catch { /* blocked storage: the editor still gets the session */ }
      return request('lovable-preview-auth:set', key, value).then((res) => {
        if (res?.ok && res.value !== null && readLocal(key) === value) {
          try {
            if (res.value === '') localStorage.removeItem(key);
            else localStorage.setItem(key, res.value);
          } catch { /* storage full: the editor still holds the session */ }
        }
      });
    },
    removeItem: (key) => {
      const local = readLocal(key);
      try { localStorage.removeItem(key); } catch { /* blocked storage: the editor still revokes the session */ }
      return request('lovable-preview-auth:remove', key, local ?? undefined).then(() => {});
    },
  };
}
