import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Calendar } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { getPublishedBlogPost, formatPublishedDate, type BlogPost } from "@/lib/blog";
import { BlogFieldKit } from "@/components/BlogFieldKit";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    setLoading(true);
    setError(false);
    getPublishedBlogPost(slug)
      .then((data) => {
        if (!cancelled) setPost(data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const canonicalUrl = `https://truenorthtradr.com/blog/${slug ?? ""}`;

  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      {post && (
        <Helmet>
          <title>{post.title} | truenorthtradr</title>
          {post.excerpt && <meta name="description" content={post.excerpt} />}
          <link rel="canonical" href={canonicalUrl} />
          <meta property="og:title" content={`${post.title} | truenorthtradr`} />
          {post.excerpt && <meta property="og:description" content={post.excerpt} />}
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:type" content="article" />
          <meta property="og:image" content={post.cover_image_url || "https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png"} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={`${post.title} | truenorthtradr`} />
          {post.excerpt && <meta name="twitter:description" content={post.excerpt} />}
          <meta name="twitter:image" content={post.cover_image_url || "https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png"} />
        </Helmet>
      )}
      <SystemStatusBar />
      <Navigation />

      <main className="pt-[110px]">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {loading ? (
            <div className="max-w-3xl mx-auto py-16 flex justify-center">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <div className="text-center py-16 border border-border max-w-3xl mx-auto">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h1 className="font-mono text-lg text-foreground mb-2">Couldn't Load This Post</h1>
              <p className="text-sm text-muted-foreground mb-6">Something went wrong. Please refresh and try again.</p>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> back to blog
              </Link>
            </div>
          ) : !post ? (
            <div className="text-center py-16 border border-border max-w-3xl mx-auto">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h1 className="font-mono text-lg text-foreground mb-2">Post Not Found</h1>
              <p className="text-sm text-muted-foreground mb-6">This note doesn't exist or isn't published yet.</p>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> back to blog
              </Link>
            </div>
          ) : (
            <article className="max-w-3xl mx-auto">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary mb-8"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> back to blog
              </Link>

              <header className="mb-8">
                <div className="flex items-center gap-2 mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <Calendar className="w-3 h-3 flex-shrink-0" aria-hidden />
                  <time dateTime={post.published_at ?? undefined}>{formatPublishedDate(post.published_at)}</time>
                </div>
                <h1 className="font-mono text-xl sm:text-2xl font-bold uppercase tracking-wider text-foreground leading-snug">
                  {post.title}
                </h1>
                <div className="w-16 h-[0.5px] bg-primary mt-4" />
              </header>

              {post.cover_image_url && (
                <div className="border border-border mb-8">
                  <img
                    src={post.cover_image_url}
                    alt=""
                    width={1200}
                    height={675}
                    className="w-full aspect-video object-cover"
                  />
                </div>
              )}

              {post.excerpt && (
                <p className="text-base text-foreground/90 font-body leading-relaxed mb-8 border-l-2 border-primary/40 pl-4">
                  {post.excerpt}
                </p>
              )}

              <div className="blog-body text-sm text-muted-foreground font-body leading-relaxed space-y-4 whitespace-pre-wrap break-words">
                {post.body}
              </div>

              <BlogFieldKit />
            </article>
          )}
        </div>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default BlogPost;
