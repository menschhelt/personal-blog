import Link from "next/link";
import { posts, getReadingTime } from "@/lib/posts";

export default function Home() {
  const featured = posts.find((p) => p.featured) ?? posts[0];

  return (
    <>
      <section className="intro">
        <div>
          <h1 className="intro-title">김시훈</h1>
          <p className="intro-sub">
            서울대 전기정보공학부 학부생이고 MILAB에서 LLM post-training 연구
            인턴을 하고 있다. 그 전에는 퀀트 트레이딩 스타트업에서 일했고
            창업을 해 봤다가 접었다. 하면서 생각이 바뀐 것들을 적어 둔다.
          </p>
        </div>
        <div className="intro-aside">
          <Link href="/about" className="intro-portrait" aria-label="About Sihoon Kim">
            <img src="/images/profile.jpg" alt="김시훈" />
          </Link>
        </div>
      </section>

      {featured && (
        <section className="featured" aria-label="최신 글">
          <div className="section-label">
            <span>Latest</span>
            <span>{featured.date}</span>
          </div>
          <Link href={`/posts/${featured.slug}`} className="featured-link">
            {featured.cover && (
              <div className="featured-media">
                <img
                  src={featured.cover}
                  alt={featured.coverCaption ?? featured.title}
                />
              </div>
            )}
            <div className="featured-body">
              <div className="featured-meta">
                <span className="featured-year">2026</span>
                <span>·</span>
                <span>{featured.category}</span>
                <span>·</span>
                <span>{getReadingTime(featured.slug)} min</span>
              </div>
              <h2 className="featured-title">{featured.title}</h2>
              <p className="featured-excerpt">{featured.excerpt}</p>
              <span className="featured-cta">
                읽기 <span className="arrow" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </section>
      )}

      <section className="index-section" aria-label="전체 글 목록">
        <div className="section-label">
          <span>Writing</span>
          <span>{String(posts.length).padStart(2, "0")}</span>
        </div>
        <ul className="post-list">
          {posts.map((p) => (
            <li className="post-row" key={p.slug}>
              <Link className="post-link" href={`/posts/${p.slug}`}>
                <span className="post-date">{p.date}</span>
                <div className="post-main">
                  <h3 className="post-title">{p.title}</h3>
                  <p className="post-sub">{p.subtitle}</p>
                </div>
                <span className="post-tag">
                  {getReadingTime(p.slug)} min
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
