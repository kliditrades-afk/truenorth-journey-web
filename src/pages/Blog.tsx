import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Calendar, ChevronRight, PenLine } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { SystemStatusBar } from "@/components/SystemStatusBar";
import { MobileCommandDock } from "@/components/MobileCommandDock";
import { Footer } from "@/components/Footer";
import { getPublishedBlogPosts, formatPublishedDate, type BlogPost } from "@/lib/blog";
import { BlogFieldKit } from "@/components/BlogFieldKit";

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getPublishedBlogPosts()
      .then((data) => {
        if (!cancelled) setPosts(data);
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
  }, []);

  return (
    <div className="min-h-screen bg-background grid-bg-subtle pb-16 lg:pb-0">
      <Helmet>
        <title>Trading Blog & Field Notes | truenorthtradr</title>
        <meta
          name="description"
          content="Trading field notes from a funded trader: prop firm lessons, strategy breakdowns, and market observations."
        />
        <link rel="canonical" href="https://truenorthtradr.com/blog" />
        <meta property="og:title" content="Trading Blog & Field Notes | truenorthtradr" />
        <meta
          property="og:description"
          content="Trading field notes from a funded trader: prop firm lessons, strategy breakdowns, and market observations."
        />
        <meta property="og:url" content="https://truenorthtradr.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Trading Blog & Field Notes | truenorthtradr" />
        <meta
          name="twitter:description"
          content="Trading field notes from a funded trader: prop firm lessons, strategy breakdowns, and market observations."
        />
        <meta name="twitter:image" content="https://truenorthtradr.com/lovable-uploads/55340d36-9a01-4cb4-9437-53dc7ba7e363.png" />
      </Helmet>
      <SystemStatusBar />
      <Navigation />

      <main className="pt-[110px]">
        <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
          {/* Header */}
          <header className="mb-10 sm:mb-14">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">// FIELD NOTES</span>
            <div className="flex items-center gap-3 mt-2 mb-4">
              <BookOpen className="w-6 h-6 text-primary flex-shrink-0" />
              <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
                The <span className="metallic-accent">Blog</span>
              </h1>
            </div>
            <div className="w-16 h-[0.5px] bg-primary mb-4" />
            <p className="text-sm text-muted-foreground max-w-2xl font-body">
              Trading field notes, prop firm lessons, and market observations — written from the desk, not the mountaintop.
            </p>
          </header>

          <BlogFieldKit />

          {/* Content */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-border max-w-6xl" aria-hidden>
              {[0, 1, 2].map((i) => (
                <div key={i} className="p-6 sm:p-8 border-b md:border-r border-border last:border-r-0">
                  <div className="h-32 bg-muted mb-4" />
                  <div className="h-4 bg-muted w-3/4 mb-2" />
                  <div className="h-3 bg-muted/60 w-full" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-16 border border-border max-w-6xl">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-mono text-lg text-foreground mb-2">Couldn't Load Posts</h3>
              <p className="text-sm text-muted-foreground">
                Something went wrong fetching the blog. Please refresh and try again.
              </p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16 border border-border max-w-6xl">
              <PenLine className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-mono text-lg text-foreground mb-2">No Posts Yet</h3>
              <p className="text-sm text-muted-foreground">
                The blog is brand new. Check back soon for the first field notes.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-border max-w-6xl">
              {posts.map((post) => (
                <article key={post.id} className="border-b md:border-r border-border last:border-r-0 flex">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group flex flex-col w-full p-6 sm:p-8 hover:bg-card/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    {post.cover_image_url && (
                      <div className="mb-5 border border-border overflow-hidden">
                        <img
                          src={post.cover_image_url}
                          alt=""
                          width={640}
                          height={360}
                          loading="lazy"
                          className="w-full aspect-video object-cover"
                        />
                      </div>
                    )}
                    <div className="flex items-center gap-2 mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      <Calendar className="w-3 h-3 flex-shrink-0" aria-hidden />
                      <time dateTime={post.published_at ?? undefined}>{formatPublishedDate(post.published_at)}</time>
                    </div>
                    <h2 className="font-mono text-base font-bold uppercase tracking-wider text-foreground mb-3 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-muted-foreground font-body line-clamp-3 mb-4">{post.excerpt}</p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                      read_note
                      <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <MobileCommandDock />
    </div>
  );
};

export default Blog;
