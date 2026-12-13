# Blog posts in Supabase

The connected project already has `public.blog_posts` and its published-only read policy. The complete setup SQL is in `blog_posts_setup.sql`; use it only when configuring a separate project.

## Publishing from the dashboard

Use the Supabase Table Editor to create or edit rows in `blog_posts`. Fill in `title`, a unique readable `slug`, `excerpt`, and `body`. `cover_image_url` is optional. Set `is_published` to `true` and `published_at` to the publication time when a post is ready. Posts with a future date or unpublished status stay hidden from visitors.

The article body is plain text: use blank lines between paragraphs and a short standalone line for a section heading. Public visitors receive read-only access to published posts; there is no separate admin interface.