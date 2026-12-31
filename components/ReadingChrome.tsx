"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { TocItem } from "@/lib/posts";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="reading-progress"
      style={{ width: "100%", transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}

export function ArticleRail({ toc }: { toc: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "");

  useEffect(() => {
    if (toc.length === 0) return;
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-8% 0px -75% 0px", threshold: 0 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [toc]);

  return (
    <aside className="article-rail" aria-label="목차">
      <div className="toc-sticky">
        <Link href="/" className="back-link">
          <span aria-hidden="true">←</span> Writing
        </Link>
        {toc.length > 1 && (
          <nav>
            <p className="toc-label">Contents</p>
            <ul className="toc-list">
              {toc.map((item) => (
                <li key={item.id} className="toc-item">
                  <a
                    href={`#${item.id}`}
                    className={activeId === item.id ? "active" : undefined}
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </aside>
  );
}
