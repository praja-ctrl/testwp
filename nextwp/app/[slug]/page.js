import { notFound } from "next/navigation";
import { getPage } from "../../lib/wp";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = await getPage(slug).catch(() => null);
  return { title: page ? page.title.rendered.replace(/<[^>]+>/g, "") : "Not found" };
}

export default async function WpPage({ params }) {
  const { slug } = await params;
  const page = await getPage(slug).catch(() => null);
  if (!page) notFound();
  return (
    <article>
      <h1 dangerouslySetInnerHTML={{ __html: page.title.rendered }} />
      <div className="content" dangerouslySetInnerHTML={{ __html: page.content.rendered }} />
    </article>
  );
}
