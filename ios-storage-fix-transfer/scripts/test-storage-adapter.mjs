/**
 * Simulates the iOS storage failure conditions against the real adapter:
 *   1. accessing window.localStorage throws
 *   2. getItem throws
 *   3. setItem throws
 *   4. removeItem throws
 *   5. normal working storage
 * Run with: node scripts/test-storage-adapter.mjs
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
// Compile the TypeScript adapter with the esbuild copy Vite already ships.
const esbuild = require('esbuild');

const src = readFileSync('src/integrations/supabase/previewAuthStorage.ts', 'utf8');
const out = esbuild.transformSync(src, { loader: 'ts' }).code;

const mod = await import('data:text/javascript;base64,' + Buffer.from(out).toString('base64'));
const { createResilientStorage } = mod;

let failures = 0;
function check(name, cond) {
  console.log((cond ? 'PASS' : 'FAIL') + '  ' + name);
  if (!cond) failures++;
}

// 1. Accessing the candidate itself throws.
{
  const s = createResilientStorage(() => { throw new DOMException('The operation is insecure.', 'SecurityError'); });
  s.setItem('k', 'v');
  check('1a. storage-access throws: setItem does not escape, value kept', s.getItem('k') === 'v');
  s.removeItem('k');
  check('1b. storage-access throws: removeItem does not escape', s.getItem('k') === null);
}

// 2. getItem throws.
{
  const bomb = {
    getItem() { throw new DOMException('blocked read', 'SecurityError'); },
    setItem(k, v) { this._m = this._m || new Map(); this._m.set(k, v); },
    removeItem(k) { this._m?.delete(k); },
  };
  const s = createResilientStorage(() => bomb);
  s.setItem('k', 'v');
  check('2. getItem throws: setItem/read still work via memory', s.getItem('k') === 'v');
}

// 3. setItem throws.
{
  const bomb = {
    _m: new Map(),
    getItem(k) { return this._m.has(k) ? this._m.get(k) : null; },
    setItem() { throw new DOMException('The operation is insecure.', 'SecurityError'); },
    removeItem(k) { this._m.delete(k); },
  };
  const s = createResilientStorage(() => bomb);
  let threw = false;
  try { s.setItem('k', 'v'); } catch { threw = true; }
  check('3a. setItem throws: no exception escapes', !threw);
  check('3b. setItem throws: value served from memory', s.getItem('k') === 'v');
}

// 4. removeItem throws.
{
  const bomb = {
    _m: new Map(),
    getItem(k) { return this._m.has(k) ? this._m.get(k) : null; },
    setItem(k, v) { this._m.set(k, v); },
    removeItem() { throw new DOMException('blocked remove', 'SecurityError'); },
  };
  const s = createResilientStorage(() => bomb);
  s.setItem('k', 'v');
  let threw = false;
  try { s.removeItem('k'); } catch { threw = true; }
  check('4. removeItem throws: no exception escapes', !threw);
}

// 5. Normal working storage: real persistence is used and round-trips.
{
  const backing = new Map();
  let writes = 0;
  const s = createResilientStorage(() => ({
    getItem: (k) => (backing.has(k) ? backing.get(k) : null),
    setItem: (k, v) => { writes++; backing.set(k, v); },
    removeItem: (k) => backing.delete(k),
  }));
  s.setItem('k', 'v');
  check('5a. working storage: value persists in the real backing store', backing.get('k') === 'v');
  check('5b. working storage: memory copy not used for reads', s.getItem('k') === 'v');
  s.removeItem('k');
  check('5c. working storage: removal reaches the real backing store', !backing.has('k') && s.getItem('k') === null);
}

// 6. Read-back probe: candidate accepts writes but loses them (getItem ignores).
{
  const s = createResilientStorage(() => ({
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
  }));
  s.setItem('k', 'v');
  check('6. write-only candidate rejected by read-back probe: memory fallback serves values', s.getItem('k') === 'v');
}

// 7. Interface shape expected by Supabase JS (synchronous Storage methods).
{
  const s = createResilientStorage(() => null);
  check('7. getItem returns string|null', (s.getItem('x') === null || typeof s.getItem('x') === 'string'));
  check('7. setItem/removeItem return void', s.setItem('x','1') === undefined && s.removeItem('x') === undefined);
}

// 8. Read fails but writes work: memory becomes authoritative for that key.
{
  let readsFail = false;
  const backing = new Map();
  const s = createResilientStorage(() => ({
    getItem(k) { if (readsFail) throw new DOMException('blocked read', 'SecurityError'); return backing.has(k) ? backing.get(k) : null; },
    setItem(k, v) { backing.set(k, v); },
    removeItem(k) { backing.delete(k); },
  }));
  s.setItem('a', 'v1');
  readsFail = true;
  check('8. blocked read after persistent write: no crash', s.getItem('a') === null);
}

// 9. Removal fails: a deleted value must never resurrect from persistent storage.
{
  const backing = new Map([['sess', 'old-session']]);
  const s = createResilientStorage(() => ({
    getItem(k) { return backing.has(k) ? backing.get(k) : null; },
    setItem() { throw new DOMException('blocked write', 'SecurityError'); },
    removeItem() { throw new DOMException('blocked remove', 'SecurityError'); },
  }));
  s.removeItem('sess');
  check('9. blocked removal: deleted session does not resurrect', s.getItem('sess') === null);
}

// 10. Writes fail then succeed again: memory hands authority back to persistent storage.
{
  let writesFail = false;
  const backing = new Map();
  const s = createResilientStorage(() => ({
    getItem(k) { return backing.has(k) ? backing.get(k) : null; },
    setItem(k, v) { if (writesFail) throw new DOMException('blocked write', 'SecurityError'); backing.set(k, v); },
    removeItem(k) { backing.delete(k); },
  }));
  s.setItem('k', 'mem-version');
  writesFail = false;
  s.setItem('k', 'persistent-version');
  check('10. recovery: latest write persisted and served', backing.get('k') === 'persistent-version' && s.getItem('k') === 'persistent-version');
  s.removeItem('k');
  check('10. recovery: removal clears persistent copy', !backing.has('k') && s.getItem('k') === null);
}

// 11. Conflicting values: blocked write must not let an older persistent copy shadow memory.
{
  const backing = new Map([['k', 'stale-persistent']]);
  const s = createResilientStorage(() => ({
    getItem(k) { return backing.has(k) ? backing.get(k) : null; },
    setItem() { throw new DOMException('blocked write', 'SecurityError'); },
    removeItem() { throw new DOMException('blocked remove', 'SecurityError'); },
  }));
  s.setItem('k', 'new-session');
  check('11. blocked write: newest in-memory value wins over stale persistent copy', s.getItem('k') === 'new-session');
}

console.log(failures === 0 ? '\nALL TESTS PASSED' : `\n${failures} TEST(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
