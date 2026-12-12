import Link from "next/link";
import { getPosts, usingSampleData, formatDate } from "../lib/wp";

export const revalidate = 60;

export default async function Home() {
  let posts = [];
  let error = null;
  try { posts = await getPosts(); } catch (e) { error = e.message; }

  return (
    <>
      {usingSampleData && (
        <div className="banner">
          Showing sample content. Set <code>WORDPRESS_API_URL</code> to connect your WordPress site.
        </div>
      )}
      {error && <div className="banner">Could not load posts: {error}</div>}
      {posts.map((post) => (
        <article className="card" key={post.id}>
          <h2><Link href={`/posts/${post.slug}`} dangerouslySetInnerHTML={{ __html: post.title.rendered }} /></h2>
          <div className="meta">{formatDate(post.date)}</div>
          <div dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }} />
        </article>
      ))}
      {!error && posts.length === 0 && <p>No posts yet. Publish one in WordPress.</p>}
    </>
  );
}
