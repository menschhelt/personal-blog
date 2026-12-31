import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  posts,
  getPostMeta,
  getPostContent,
  getAdjacent,
} from "@/lib/posts";
import { ReadingProgress, ArticleRail } from "@/components/ReadingChrome";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const meta = getPostMeta(params.slug);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.subtitle,
    openGraph: {
      title: meta.title,
      description: meta.subtitle,
      images: meta.cover ? [{ url: meta.cover }] : undefined,
    },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const meta = getPostMeta(params.slug);
  const content = getPostContent(params.slug);
  if (!meta || !content) notFound();

  const { prev, next } = getAdjacent(params.slug);

  return (
    <>
      <ReadingProgress />

      <div className="article-shell">
        <ArticleRail toc={content.toc} />

        <div>
          <div className="article-mobile-back">
            <Link href="/" className="back-link">
              <span aria-hidden="true">←</span> Writing
            </Link>
          </div>

          <article>
            <header className="article-head">
              <div className="article-meta">
                <span>{meta.date}</span>
                <span className="sep">/</span>
                <span>{meta.category}</span>
                <span className="sep">/</span>
                <span>{content.readingTime} min read</span>
              </div>
              <h1 className="article-title">{meta.title}</h1>
              <p className="article-sub">{meta.subtitle}</p>

              {meta.cover && (
                <figure className="article-cover">
                  <img
                    src={meta.cover}
                    alt={meta.coverCaption ?? meta.title}
                  />
                  {meta.coverCaption && (
                    <figcaption>{meta.coverCaption}</figcaption>
                  )}
                </figure>
              )}
            </header>

            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: content.html }}
            />
          </article>

          <nav className="article-nav" aria-label="글 이동">
            {prev ? (
              <Link className="prev" href={`/posts/${prev.slug}`}>
                <div className="nav-label">← Newer</div>
                <div className="nav-title">{prev.title}</div>
              </Link>
            ) : (
              <Link className="prev" href="/">
                <div className="nav-label">← Index</div>
                <div className="nav-title">모든 글 보기</div>
              </Link>
            )}
            {next && (
              <Link className="next" href={`/posts/${next.slug}`}>
                <div className="nav-label">Older →</div>
                <div className="nav-title">{next.title}</div>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
