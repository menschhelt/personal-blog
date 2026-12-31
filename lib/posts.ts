import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

export type PostMeta = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  date: string;
  category: string;
  file: string;
  breaks?: boolean;
  featured?: boolean;
  cover?: string;
  coverCaption?: string;
};

export type TocItem = {
  id: string;
  text: string;
};

export const posts: PostMeta[] = [
  {
    slug: "2026-retrospective",
    title: "착시를 걷어낸 1년: 2026 회고",
    subtitle:
      "뉴욕과 샌프란시스코에서 서울로, 시스템을 짓던 엔지니어에서 원리를 반증하는 연구자로.",
    excerpt:
      "네 번의 피봇과 퇴사, 샌프란시스코에서의 다섯 가지 가설, 거절 우선의 엔진 대숙청, 그리고 가을 연구실 합류까지. 2026년은 내가 세운 구조 바깥의 '나 아닌 심판'과 처음 정면으로 부딪힌 해였다.",
    date: "2026.12.31",
    category: "Retrospective",
    file: "2026-retrospective.md",
    breaks: false,
    featured: true,
    cover: "/images/2026/nyc-eastriver.jpg",
    coverCaption: "New York, East River — 2026.05.17 03:09",
  },
  {
    slug: "what-moves-people",
    title: "사람은 무엇에 움직이는가",
    subtitle: "그리고 그 움직임은 지금 어떤 형식으로 담기고 있는가.",
    excerpt:
      "인간 에너지가 구조와 형식을 만나 마찰을 일으킬 때 감정이 뜬다. 제품과 시장을 감정의 표면이 아니라 에너지의 흐름으로 다시 읽은 노트.",
    date: "2026.06.03",
    category: "Essay",
    file: "what-moves-people.md",
    breaks: true,
  },
  {
    slug: "understanding",
    title: "나는 무엇을 이해하고 싶었는가",
    subtitle:
      "AI를 묻다가 결국 인간을 물었다 — 이해, 개념, 그리고 나 아닌 심판에 대하여.",
    excerpt:
      "회사를 떠나며 남긴 첫 번째 체크포인트. 사람은 어떻게 흐릿한 상태에서 개념을 만들고, 왜 혼자 쌓은 세련된 성을 깨 줄 외부가 필요한가.",
    date: "2026.05.31",
    category: "Essay",
    file: "understanding.md",
    breaks: true,
  },
];

const CONTENT_DIR = path.join(process.cwd(), "content");

function stripLeadingH1(md: string): string {
  const lines = md.split("\n");
  let i = 0;
  while (i < lines.length && lines[i].trim() === "") i++;
  if (i < lines.length && /^#\s+/.test(lines[i])) {
    lines.splice(i, 1);
  }
  return lines.join("\n");
}

function decodeHtmlEntities(s: string): string {
  return s
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function slugifyHeading(text: string, idx: number): string {
  const clean = text
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  return clean ? `${clean}-${idx}` : `sec-${idx}`;
}

export function getReadingTime(slug: string): number {
  const meta = getPostMeta(slug);
  if (!meta) return 5;
  const raw = fs.readFileSync(path.join(CONTENT_DIR, meta.file), "utf8");
  const stripped = raw.replace(/```[\s\S]*?```/g, "").replace(/[#*_`>\-\[\]()]/g, "");
  // Korean average editorial reading speed ~500 chars/min
  const chars = stripped.replace(/\s+/g, "").length;
  return Math.max(3, Math.round(chars / 500));
}

export function getPostMeta(slug: string): PostMeta | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostContent(slug: string): {
  html: string;
  toc: TocItem[];
  readingTime: number;
} | null {
  const meta = getPostMeta(slug);
  if (!meta) return null;

  const raw = fs.readFileSync(path.join(CONTENT_DIR, meta.file), "utf8");
  const md = stripLeadingH1(raw);

  let html = marked.parse(md, { gfm: true, breaks: meta.breaks ?? false }) as string;

  // Style leading catalog codes (1., A1., etc.) subtly
  html = html.replace(
    /<(h2|h3)>(([A-Z]\d+|\d+)\.)\s+/g,
    '<$1><span class="hcode">$2</span> '
  );

  // Extract h2 TOC and inject stable IDs
  const toc: TocItem[] = [];
  let hIdx = 0;
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    const plain = decodeHtmlEntities(inner.replace(/<[^>]+>/g, "").trim());
    const id = slugifyHeading(plain, ++hIdx);
    toc.push({ id, text: plain });
    return `<h2 id="${id}">${inner}</h2>`;
  });

  // Wrap standalone markdown images into editorial <figure> with caption
  html = html.replace(
    /<p><img\s+src="([^"]+)"\s+alt="([^"]*)"(?:\s+title="([^"]*)")?\s*\/?><\/p>/g,
    (_m, src: string, alt: string) => {
      const cap = alt ? `<figcaption>${alt}</figcaption>` : "";
      return `<figure class="editorial-figure"><img src="${src}" alt="${alt}" loading="lazy" />${cap}</figure>`;
    }
  );

  return {
    html,
    toc,
    readingTime: getReadingTime(slug),
  };
}

export function getAdjacent(slug: string): {
  prev: PostMeta | null;
  next: PostMeta | null;
} {
  const idx = posts.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx >= 0 && idx < posts.length - 1 ? posts[idx + 1] : null,
  };
}
