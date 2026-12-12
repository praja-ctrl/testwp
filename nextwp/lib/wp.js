// WordPress REST API client with a sample-data fallback.
// Set WORDPRESS_API_URL (e.g. https://cms.example.com) to use a real WordPress site.

const BASE = (process.env.WORDPRESS_API_URL || "").replace(/\/$/, "");

export const usingSampleData = !BASE;

const SAMPLE_POSTS = [
  {
    id: 1,
    slug: "hello-from-sample-data",
    date: "2026-12-01T09:00:00",
    title: { rendered: "Hello from sample data" },
    excerpt: { rendered: "<p>This post is built in. Set WORDPRESS_API_URL to load real WordPress content.</p>" },
    content: {
      rendered:
        "<p>Your Next.js site is deployed and working. It is showing sample content because no WordPress URL is configured yet.</p><p>Add <code>WORDPRESS_API_URL</code> in your Vercel project settings and redeploy to switch to real posts.</p>",
    },
  },
  {
    id: 2,
    slug: "how-headless-wordpress-works",
    date: "2026-11-28T09:00:00",
    title: { rendered: "How headless WordPress works" },
    excerpt: { rendered: "<p>WordPress manages content. Next.js renders the website.</p>" },
    content: {
      rendered:
        "<p>Editors write in the WordPress admin. Next.js fetches posts from the REST API and renders them as fast pages.</p>",
    },
  },
];

const SAMPLE_PAGES = [
  {
    id: 100,
    slug: "about",
    title: { rendered: "About" },
    content: { rendered: "<p>Sample About page. Create a Page in WordPress and it will appear here.</p>" },
  },
];

async function wp(path) {
  const res = await fetch(`${BASE}/wp-json/wp/v2${path}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`WordPress request failed (${res.status}) for ${path}`);
  return res.json();
}

export async function getPosts() {
  if (usingSampleData) return SAMPLE_POSTS;
  return wp("/posts?_embed&per_page=20");
}

export async function getPost(slug) {
  if (usingSampleData) return SAMPLE_POSTS.find((p) => p.slug === slug) || null;
  const list = await wp(`/posts?_embed&slug=${encodeURIComponent(slug)}`);
  return list[0] || null;
}

export async function getPages() {
  if (usingSampleData) return SAMPLE_PAGES;
  return wp("/pages?per_page=20&_fields=id,slug,title");
}

export async function getPage(slug) {
  if (usingSampleData) return SAMPLE_PAGES.find((p) => p.slug === slug) || null;
  const list = await wp(`/pages?slug=${encodeURIComponent(slug)}`);
  return list[0] || null;
}

export function featuredImage(post) {
  return post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url || null;
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}
