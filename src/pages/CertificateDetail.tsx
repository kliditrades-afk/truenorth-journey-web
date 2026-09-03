import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, FileText, Share2, Copy, Check, Maximize2, X, Award, DollarSign, TrendingUp, Clock } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface Certificate {
  id: string;
  slug: string | null;
  certificate_type: string;
  file_name: string;
  file_path: string;
  image_url: string | null;
  description: string | null;
  uploaded_at: string;
  capital_allocation: number | null;
  payout_amount: number | null;
  challenge_account_spend: number | null;
  status: string;
  phase_type: string;
}

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const formatDate = (s: string) =>
  new Date(s).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

const getTitle = (fileName: string, type: string) => {
  const cleaned = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  return cleaned || `${type.charAt(0).toUpperCase() + type.slice(1)} Certificate`;
};

const getImageUrl = (cert: Certificate) => {
  if (cert.image_url) return cert.image_url;
  if (cert.certificate_type === "funding") {
    return supabase.storage.from("funding-certificates").getPublicUrl(cert.file_path).data.publicUrl;
  }
  if (cert.certificate_type === "payout") {
    return supabase.storage.from("payout-certificates").getPublicUrl(cert.file_path).data.publicUrl;
  }
  return supabase.storage.from("certificates").getPublicUrl(cert.file_path).data.publicUrl;
};

export default function CertificateDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [cert, setCert] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      setLoading(true);
      const { data } = await supabase.from("certificates").select("*").eq("slug", slug).maybeSingle();
      setCert(data as Certificate | null);
      setLoading(false);
    })();
  }, [slug]);

  const shareUrl = typeof window !== "undefined" ? window.location.href : `https://truenorthtradr.com/cert/${slug}`;

  const handleShare = async () => {
    if (!cert) return;
    const title = getTitle(cert.file_name, cert.certificate_type);
    if (navigator.share) {
      try {
        await navigator.share({ title, text: `${title} — verified trading achievement on truenorthtradr`, url: shareUrl });
        setShared(true); setTimeout(() => setShared(false), 2000);
        return;
      } catch { return; }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShared(true); setTimeout(() => setShared(false), 2000);
      toast({ title: "Link shared", description: "Certificate link copied." });
    } catch {
      toast({ title: "Share failed", variant: "destructive" });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true); setTimeout(() => setCopied(false), 2000);
      toast({ title: "Link copied" });
    } catch {
      toast({ title: "Copy failed", variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar /><Navigation />
        <main className="pt-[110px] container mx-auto px-6 py-20 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          loading certificate...
        </main>
        <Footer />
      </div>
    );
  }

  if (!cert) {
    return (
      <div className="min-h-screen bg-background">
        <SystemStatusBar /><Navigation />
        <main className="pt-[110px] container mx-auto px-6 py-20 text-center">
          <h1 className="font-mono text-xl mb-4">Certificate Not Found</h1>
          <Button onClick={() => navigate("/more-achievements")} className="font-mono text-xs uppercase">
            <ArrowLeft className="w-3.5 h-3.5 mr-2" /> Back to Achievements
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const title = getTitle(cert.file_name, cert.certificate_type);
  const img = getImageUrl(cert);
  const desc = `${title} — ${cert.description || "Verified prop firm trading certificate."}${cert.payout_amount ? ` Payout: ${formatCurrency(cert.payout_amount)}.` : ""}${cert.capital_allocation ? ` Capital: ${formatCurrency(cert.capital_allocation)}.` : ""}`.slice(0, 300);
  const url = `https://truenorthtradr.com/cert/${cert.slug}`;
  const Icon = cert.status === "under_process" ? Clock : cert.certificate_type === "payout" ? TrendingUp : cert.certificate_type === "funding" ? DollarSign : Award;

  return (
    <>
      <Helmet>
        <title>{title} — Verified Trading Certificate | truenorthtradr</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${title} — Verified Trading Certificate`} />
        <meta property="og:description" content={desc} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={img} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={desc} />
        <meta name="twitter:image" content={img} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: title,
            description: desc,
            url,
            image: img,
            dateCreated: cert.uploaded_at,
            creator: { "@type": "Person", name: "truenorthtradr" },
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
        <SystemStatusBar />
        <Navigation />
        <main className="pt-[110px]">
          <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-5xl">
            <Link to="/more-achievements" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-primary mb-6">
              <ArrowLeft className="w-3 h-3" /> ~/truenorthtradr/cert/{cert.slug}
            </Link>

            <header className="mb-8 border border-border p-6 metallic-surface">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// CERTIFICATE DOSSIER</span>
              <div className="flex items-start gap-3 mt-2">
                <Icon className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <h1 className="font-mono font-bold text-foreground" style={{ fontSize: "clamp(1.25rem, 3vw, 2rem)" }}>
                  {title}
                </h1>
              </div>
              <div className="w-16 h-[0.5px] bg-primary my-4" />
              {cert.description && <p className="text-sm text-muted-foreground font-body">{cert.description}</p>}
            </header>

            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <div className="border border-border bg-card p-2">
                <img src={img} alt={`${title} certificate`} className="w-full h-auto object-contain" loading="lazy" />
              </div>
              <div className="space-y-3">
                <div className="border border-border p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">// metadata</div>
                  <dl className="space-y-2 font-mono text-xs">
                    <div className="flex justify-between border-b border-border/40 pb-2"><dt className="text-muted-foreground">TYPE</dt><dd className="text-foreground uppercase">{cert.certificate_type}</dd></div>
                    <div className="flex justify-between border-b border-border/40 pb-2"><dt className="text-muted-foreground">PHASE</dt><dd className="text-foreground uppercase">{cert.phase_type}</dd></div>
                    <div className="flex justify-between border-b border-border/40 pb-2"><dt className="text-muted-foreground">STATUS</dt><dd className="text-foreground uppercase">{cert.status.replace("_", " ")}</dd></div>
                    <div className="flex justify-between border-b border-border/40 pb-2"><dt className="text-muted-foreground">DATE</dt><dd className="text-foreground"><Calendar className="w-3 h-3 inline mr-1" />{formatDate(cert.uploaded_at)}</dd></div>
                    <div className="flex justify-between"><dt className="text-muted-foreground">FILE</dt><dd className="text-foreground truncate max-w-[60%]"><FileText className="w-3 h-3 inline mr-1" />{cert.file_name}</dd></div>
                  </dl>
                </div>
                {(cert.capital_allocation || cert.payout_amount || cert.challenge_account_spend) && (
                  <div className="border border-border p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">// financials</div>
                    <dl className="space-y-2 font-mono text-xs">
                      {cert.capital_allocation && <div className="flex justify-between border-b border-border/40 pb-2"><dt className="text-muted-foreground">CAPITAL</dt><dd className="text-foreground font-bold">{formatCurrency(cert.capital_allocation)}</dd></div>}
                      {cert.payout_amount && cert.payout_amount > 0 && <div className="flex justify-between border-b border-border/40 pb-2"><dt className="text-muted-foreground">PAYOUT</dt><dd className="text-success font-bold">{formatCurrency(cert.payout_amount)}</dd></div>}
                      {cert.challenge_account_spend && cert.challenge_account_spend > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">CHALLENGE SPEND</dt><dd className="text-primary font-bold">{formatCurrency(cert.challenge_account_spend)}</dd></div>}
                    </dl>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={handleShare} className="inline-flex items-center justify-center gap-2 h-10 px-3 border border-primary/40 bg-background hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] metallic-surface">
                    {shared ? <Check className="w-3.5 h-3.5 text-success" /> : <Share2 className="w-3.5 h-3.5" />}
                    <span>{shared ? "Shared" : "Share"}</span>
                  </button>
                  <button onClick={handleCopy} className="inline-flex items-center justify-center gap-2 h-10 px-3 border border-primary/40 bg-background hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] metallic-surface">
                    {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied" : "Copy Link"}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 h-10 px-3 border border-primary/40 bg-background hover:border-primary text-foreground font-mono text-[10px] uppercase tracking-[0.18em] metallic-surface"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> Expand Certificate
                </button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
        <MobileCommandDock />
        <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
          <DialogContent
            className="max-w-[92vw] sm:max-w-2xl lg:max-w-3xl p-0 bg-background border border-primary/40"
            aria-label={`${title} — full certificate view`}
          >
            <VisuallyHidden asChild>
              <DialogTitle>{title} — full certificate view</DialogTitle>
            </VisuallyHidden>
            <VisuallyHidden asChild>
              <DialogDescription>
                Expanded view of the {title} certificate image. Press Escape to close.
              </DialogDescription>
            </VisuallyHidden>
            <div className="flex items-center justify-between border-b border-border px-4 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground truncate">{title}</span>
            </div>
            <div className="max-h-[75vh] overflow-auto bg-card p-2 flex items-center justify-center">
              <img
                src={img}
                alt={`${title} certificate full view`}
                className="max-w-full max-h-[70vh] w-auto h-auto object-contain"
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}