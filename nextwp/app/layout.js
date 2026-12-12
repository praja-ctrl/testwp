import "./globals.css";
import Link from "next/link";
import { getPages } from "../lib/wp";

export const metadata = {
  title: "My Site",
  description: "Next.js frontend with a WordPress backend",
};

export default async function RootLayout({ children }) {
  let pages = [];
  try { pages = await getPages(); } catch {}
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="wrap">
            <Link href="/" className="brand">My Site</Link>
            <nav>
              <Link href="/">Blog</Link>
              {pages.map((p) => (
                <Link key={p.id} href={`/${p.slug}`} dangerouslySetInnerHTML={{ __html: p.title.rendered }} />
              ))}
            </nav>
          </div>
        </header>
        <main><div className="wrap">{children}</div></main>
        <footer><div className="wrap">Built with Next.js and WordPress</div></footer>
      </body>
    </html>
  );
}
