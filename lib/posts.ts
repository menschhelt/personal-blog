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
  hidden?: boolean;
};

export type TocItem = {
  id: string;
  text: string;
};

const allPosts: PostMeta[] = [
  {
    slug: "2026-retrospective",
    title: "2026년 회고",
    subtitle: "트레이딩, 창업, 그리고 연구실로 넘어오면서 바뀐 생각들.",
    excerpt:
      "올해 회사를 나오고, 창업을 해 봤다가 접고, 가을부터 연구실에 들어갔다. 그 과정에서 깨진 전제들이랑 아직 남아 있는 고민들을 적었다.",
    date: "2026.12.31",
    category: "Note",
    file: "2026-retrospective.md",
    breaks: false,
    featured: true,
    cover: "/images/2026/nyc-skyline.jpg",
    coverCaption: "East River, New York — 2026.01.11",
  },
  {
    slug: "timing",
    title: "서툰 타이밍",
    subtitle: "관념이 말이 되는 순간.",
    excerpt:
      "관념은 입 밖에 나와야 세상에 닿고, 나온 순간 듣는 사람이 의미를 정한다. 진리보다 타이밍이 말의 운명을 가르는 이유.",
    date: "2025.05.05",
    category: "Fragment",
    file: "timing.md",
    breaks: true,
  },
  {
    slug: "blue",
    title: "나는 단지 푸름을 원했나",
    subtitle: "쉽게 좋아하지도 미워하지도 못하는 사람의 숙제.",
    excerpt:
      "호불호와 현명함이 겹치는 자리를 넓히고 싶어서, 내가 원하는 삶의 모양부터 하나씩 정해 보기로 한 봄의 기록.",
    date: "2025.04.11",
    category: "Essay",
    file: "blue.md",
    breaks: true,
  },
  {
    slug: "loss-of-taste",
    title: "미(美)각의 상실",
    subtitle: "내가 아름답다 느끼는 것들에는 아픔이 있다.",
    excerpt:
      "아름답게 만드는 법을 알았고 그래서 아름다움이 나만의 마약이 됐다. 그 눈을 잃고 나서 쓴 산문시.",
    date: "2024.10.27",
    category: "Fragment",
    file: "loss-of-taste.md",
    breaks: true,
  },
  {
    slug: "self-defense",
    title: "부끄러움을 이기는 자기변호",
    subtitle: "앞은 안개고 뒤만 선명하다.",
    excerpt:
      "누구나 뒤돌아보며 남을 논할 자격 아닌 자격을 얻는다. 그 말이 완전히 정당할 수 없다는 걸 알면서도 끝까지 자기변호를 해내야 하는 이유. 예비군 훈련 중에 쓴 글.",
    date: "2024.04.21",
    category: "Essay",
    file: "self-defense.md",
    breaks: true,
  },
  {
    slug: "what-moves-people",
    title: "사람은 무엇에 움직이는가",
    subtitle: "그리고 그 움직임은 지금 어떤 형식으로 담기고 있는가.",
    excerpt:
      "사람 안의 에너지가 구조와 형식을 만나 어디서 흐르고 어디서 막히는지에 대해 적은 글.",
    date: "2026.06.03",
    category: "Essay",
    file: "what-moves-people.md",
    breaks: true,
    hidden: true,
  },
  {
    slug: "understanding",
    title: "나는 무엇을 이해하고 싶었는가",
    subtitle:
      "AI를 묻다가 결국 인간을 물었다 — 이해, 개념, 그리고 나 아닌 심판에 대하여.",
    excerpt:
      "회사를 나온 직후 남긴 메모. 사람은 어떻게 흐릿한 상태에서 개념을 만들고, 왜 혼자 하는 생각에는 외부의 마찰이 필요한가.",
    date: "2026.05.31",
    category: "Essay",
    file: "understanding.md",
    breaks: true,
    hidden: true,
  },
];

export const posts: PostMeta[] = allPosts.filter((p) => !p.hidden);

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
  return allPosts.find((p) => p.slug === slug);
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
