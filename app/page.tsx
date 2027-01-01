import Link from "next/link";
import { posts } from "@/lib/posts";

export default function Home() {
  const years = Array.from(new Set(posts.map((p) => p.date.slice(0, 4))));

  return (
    <section className="writing" aria-label="글 목록">
      {years.map((year) => (
        <div className="year-group" key={year}>
          <h2 className="year-label">{year}</h2>
          <ul className="post-list">
            {posts
              .filter((p) => p.date.startsWith(year))
              .map((p) => (
                <li className="post-row" key={p.slug}>
                  <Link className="post-link" href={`/posts/${p.slug}`}>
                    <span className="post-date">{p.date.slice(5)}</span>
                    <div className="post-main">
                      <h3 className="post-title">{p.title}</h3>
                      <p className="post-sub">{p.subtitle}</p>
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
