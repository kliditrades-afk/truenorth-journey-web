import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Download, FileText, ExternalLink } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

type StudyMaterial = {
  id: string;
  slug: string | null;
  title: string;
  description: string | null;
  category: string;
  file_path: string;
  file_name: string;
  file_size: number | null;
  author_name: string | null;
  author_image_url: string | null;
  updated_at: string;
};

const formatSize = (bytes: number | null) => {
  if (!bytes) return "—";
  const mb = bytes / 1024 / 1024;
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

const isDirect = (path: string) => /^https?:\/\//i.test(path || "");

const StudyMaterialPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [item, setItem] = useState<StudyMaterial | null>(null);
  const [docUrl, setDocUrl] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setNotFound(false);
      const { data } = await supabase
        .from("study_materials")
        .select(
          "id,slug,title,description,category,file_path,file_name,file_size,author_name,author_image_url,updated_at",
        )
        .eq("is_active", true)
        .eq("slug", slug ?? "")
        .maybeSingle();

      if (!active) return;
      const row = data as StudyMaterial | null;
      if (!row) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setItem(row);

      if (isDirect(row.file_path)) {
        setDocUrl(row.file_path);
      } else {
        const { data: signed } = await supabase.storage
          .from("study-materials")
          .createSignedUrl(row.file_path, 60 * 60);
        if (active) setDocUrl(signed?.signedUrl ?? "");
      }
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [slug]);

  const fileName = useMemo(() => {
    const base = item?.file_name || item?.title || "document";
    return /\.[a-z0-9]{2,4}$/i.test(base) ? base : `${base}.pdf`;
  }, [item]);

  const download = async () => {
    if (!item) return;
    let url = "";
    if (isDirect(item.file_path)) {
      url = `${item.file_path}${item.file_path.includes("?") ? "&" : "?"}download=${encodeURIComponent(fileName)}`;
    } else {
      const { data } = await supabase.storage
        .from("study-materials")
        .createSignedUrl(item.file_path, 60 * 10, { download: fileName });
      url = data?.signedUrl ?? "";
    }
    if (!url) {
      toast({ title: "// DOWNLOAD_FAILED", description: "This document could not be downloaded.", variant: "destructive" });
      return;
    }
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast({ title: "// DOWNLOAD_STARTED", description: fileName });
  };

  const canonical = `https://truenorthtradr.com/study/${slug ?? ""}`;
  const title = item ? `${item.title} | Study Material | truenorthtradr` : "Study Material | truenorthtradr";
  const description =
    item?.description ??
    "Read the full prop firm trading study material document in the browser — playbooks, risk models and process notes.";

  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <Helmet>
        <title>{title.slice(0, 60)}</title>
        <meta name="description" content={description.slice(0, 158)} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description.slice(0, 158)} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        {item && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "DigitalDocument",
              name: item.title,
              description: item.description ?? description,
              url: canonical,
              encodingFormat: "application/pdf",
              dateModified: item.updated_at,
              ...(item.author_name ? { author: { "@type": "Person", name: item.author_name } } : {}),
            })}
          </script>
        )}
        {item && (
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://truenorthtradr.com/" },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Resources and Tools",
                  item: "https://truenorthtradr.com/resources-and-tools",
                },
                { "@type": "ListItem", position: 3, name: item.title, item: canonical },
              ],
            })}
          </script>
        )}
      </Helmet>

      <SystemStatusBar />
      <Navigation />

      <main className="pt-[110px]">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {loading ? (
            <div className="border border-border bg-card p-6 font-mono text-xs text-muted-foreground max-w-6xl">
              &gt; loading document...
            </div>
          ) : notFound || !item ? (
            <div className="border border-border bg-card p-6 max-w-6xl">
              <span className="block font-mono text-sm font-bold uppercase tracking-wider text-foreground">
                // DOCUMENT_NOT_FOUND
              </span>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                &gt; no active study material matches "{slug}".
              </p>
              <Link
                to="/resources-and-tools#study"
                className="inline-flex items-center gap-1.5 mt-4 border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                style={{ borderRadius: 0 }}
              >
                <ArrowLeft className="w-3 h-3" />
                Back to archive
              </Link>
            </div>
          ) : (
            <article className="max-w-6xl">
              <header className="border border-border bg-card mb-6">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center justify-between gap-3 border-b border-border px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
                >
                  <span className="truncate">
                    <Link
                      to="/resources-and-tools#study"
                      className="hover:text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                    >
                      ~/resources-and-tools
                    </Link>
                    <span className="text-border mx-1.5">/</span>
                    <span className="text-primary break-all">{item.slug}</span>
                  </span>
                  <span className="flex items-center gap-1.5 flex-shrink-0">
                    <span className="w-1.5 h-1.5 bg-emerald-500" aria-hidden />
                    DOC_ONLINE
                  </span>
                </nav>

                <div className="p-4 sm:p-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    // STUDY MATERIAL
                  </span>
                  <div className="flex items-start gap-3 mt-2 mb-4">
                    <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0 mt-1" />
                    <h1 style={{ fontSize: "clamp(1.25rem, 3.5vw, 2.25rem)" }} className="break-words">
                      {item.title}
                    </h1>
                  </div>
                  <div className="w-16 h-[0.5px] bg-primary mb-4" />
                  {item.description && (
                    <p className="text-sm text-muted-foreground max-w-2xl font-body">{item.description}</p>
                  )}

                  <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                    <span className="flex items-center gap-2">
                      {item.author_image_url ? (
                        <img
                          src={item.author_image_url}
                          alt={item.author_name ? `${item.author_name}, creator of ${item.title}` : `Creator of ${item.title}`}
                          loading="lazy"
                          className="w-10 h-10 object-cover border border-border"
                          style={{ borderRadius: 0 }}
                        />
                      ) : (
                        <span className="w-10 h-10 border border-border flex items-center justify-center font-mono text-[10px] text-muted-foreground">
                          {(item.author_name || "?").slice(0, 2).toUpperCase()}
                        </span>
                      )}
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {item.author_name || "UNATTRIBUTED"}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {item.category} // PDF // {formatSize(item.file_size)}
                    </span>
                    <span className="flex items-stretch gap-0 sm:ml-auto">
                      <button
                        type="button"
                        onClick={download}
                        aria-label={`Download ${item.title} as PDF`}
                        className="flex items-center gap-1.5 border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                        style={{ borderRadius: 0 }}
                      >
                        <Download className="w-3 h-3" />
                        Download
                      </button>
                      {docUrl && (
                        <a
                          href={docUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 border border-border border-l-0 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                          style={{ borderRadius: 0 }}
                        >
                          <ExternalLink className="w-3 h-3" />
                          Raw
                        </a>
                      )}
                    </span>
                  </div>
                </div>
              </header>

              {/* PDF READER */}
              <section className="border border-border bg-card" aria-label={`${item.title} document reader`}>
                <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span className="truncate break-all">{fileName}</span>
                  <span className="hidden sm:inline flex-shrink-0">reader // scroll to read</span>
                </div>
                {docUrl ? (
                  <object
                    data={docUrl}
                    type="application/pdf"
                    aria-label={`${item.title} PDF document`}
                    className="w-full block bg-background h-[70vh] sm:h-[78vh] lg:h-[85vh]"
                  >
                    <iframe
                      src={docUrl}
                      title={`${item.title} PDF document`}
                      className="w-full h-[70vh] sm:h-[78vh] lg:h-[85vh] border-0 bg-background"
                    />
                    <div className="p-6 font-mono text-xs text-muted-foreground">
                      &gt; inline reader unavailable on this device — use DOWNLOAD above.
                    </div>
                  </object>
                ) : (
                  <div className="p-6 font-mono text-xs text-muted-foreground">
                    &gt; document stream unavailable — try DOWNLOAD.
                  </div>
                )}
                <div className="border-t border-border px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  read-only // no edits stored
                </div>
              </section>

              <Link
                to="/resources-and-tools#study"
                className="inline-flex items-center gap-1.5 mt-6 border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                style={{ borderRadius: 0 }}
              >
                <ArrowLeft className="w-3 h-3" />
                Back to archive
              </Link>
            </article>
          )}
        </div>
      </main>

      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default StudyMaterialPage;
