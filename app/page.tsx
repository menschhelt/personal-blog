import Link from "next/link";
import { posts, getReadingTime } from "@/lib/posts";

export default function Home() {
  const featured = posts.find((p) => p.featured) ?? posts[0];

  return (
    <>
      <section className="intro">
        <div>
          <h1 className="intro-title">
            시스템과 모델이 왜 작동하는지,
            <br />
            그리고 우리가 무엇에 속고 있는지를 씁니다.
          </h1>
          <p className="intro-sub">
            서울대학교 전기·정보공학부에서 공부하며 MILAB에서 LLM 사후학습을
            연구하고 있습니다. 뉴욕과 샌프란시스코에서 퀀트 엔진과 제품을
            만들다가, 지금은 더 바닥에 있는 질문을 파고 있습니다.
          </p>
        </div>
        <div className="intro-meta">
          <span className="status-line">
            <span className="status-dot" aria-hidden="true" />
            Seoul, KR
          </span>
          <span>SNU ECE · MILAB</span>
          <span>LLM Post-Training &amp; Systems</span>
        </div>
      </section>

      {featured && (
        <section className="featured" aria-label="최신 글">
          <div className="section-label">
            <span>Featured</span>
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
                <span>{getReadingTime(featured.slug)} min read</span>
              </div>
              <h2 className="featured-title">{featured.title}</h2>
              <p className="featured-excerpt">{featured.excerpt}</p>
              <span className="featured-cta">
                Read essay <span className="arrow" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        </section>
      )}

      <section className="index-section" aria-label="전체 글 목록">
        <div className="section-label">
          <span>Archive</span>
          <span>{String(posts.length).padStart(2, "0")} essays</span>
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
