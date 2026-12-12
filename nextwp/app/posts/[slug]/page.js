import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, featuredImage, formatDate } from "../../../lib/wp";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug).catch(() => null);
  return { title: post ? post.title.rendered.replace(/<[^>]+>/g, "") : "Not found" };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug).catch(() => null);
  if (!post) notFound();
  const img = featuredImage(post);

  return (
    <article>
      <h1 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
      <div className="meta">{formatDate(post.date)}</div>
      {img && <Image className="hero" src={img} alt="" width={1200} height={630} unoptimized />}
      <div className="content" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />
    </article>
  );
}
