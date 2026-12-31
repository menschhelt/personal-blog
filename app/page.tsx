import Link from "next/link";
import { posts, getReadingTime } from "@/lib/posts";

export default function Home() {
  const featured = posts.find((p) => p.featured) ?? posts[0];

  return (
    <>
      <section className="intro">
        <div>
          <h1 className="intro-title">
            모델 위에서 시스템을 만들다가,
            <br />
            요즘은 모델이 왜 작동하는지 연구합니다.
          </h1>
          <p className="intro-sub">
            서울대학교 전기·정보공학부 학부생이며, MILAB에서 LLM 사후학습을
            공부하고 있습니다. 일하고 공부하며 정리한 메모와 회고를 올립니다.
          </p>
        </div>
        <div className="intro-aside">
          <div className="intro-meta">
            <span className="status-line">
              <span className="status-dot" aria-hidden="true" />
              Seoul
            </span>
            <span>SNU ECE · MILAB</span>
            <span>LLM Post-Training</span>
          </div>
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
