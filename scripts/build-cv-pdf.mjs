import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const DATA_PATH = path.join(ROOT, "data", "cv.json");
const OUT_DIR = path.join(ROOT, "public", "cv");

function parseArgs(argv) {
  let privatePath = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--private" && argv[i + 1]) {
      privatePath = path.resolve(argv[i + 1]);
    }
  }
  return { privatePath };
}

function esc(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderHtml(cv, lang, privateOverride = null) {
  const isKo = lang === "ko";
  const t = (obj) => (obj ? obj[lang] : "");
  const headings = isKo
    ? {
        docTitle: `${cv.profile.nameKo} — CV`,
        interests: "연구 관심 분야",
        research: "연구 경력",
        experience: "경력",
        projects: "프로젝트 및 경진대회",
        education: "학력",
        honors: "장학 및 병역",
        skills: "기술 및 언어",
      }
    : {
        docTitle: `${cv.profile.nameEn} — CV`,
        interests: "Research Interests",
        research: "Research Experience",
        experience: "Experience",
        projects: "Projects & Competitions",
        education: "Education",
        honors: "Scholarships & Service",
        skills: "Skills & Languages",
      };

  const contactItems = [
    esc(t(cv.profile.location)),
    ...cv.profile.emails.map((e) => `<a href="mailto:${esc(e)}">${esc(e)}</a>`),
  ];
  if (privateOverride?.phone) {
    contactItems.push(esc(privateOverride.phone));
  }
  contactItems.push(
    `<a class="link" href="${esc(cv.profile.github.url)}">${esc(cv.profile.github.label)}</a>`,
    `<a class="link" href="${esc(cv.profile.website.url)}">${esc(cv.profile.website.label)}</a>`
  );

  const interestsHtml = cv.researchInterests[lang]
    .map((x) => `<li><b>${esc(x.title)}:</b> ${esc(x.detail)}</li>`)
    .join("\n");

  const researchHtml = cv.research
    .map(
      (r) => `
      <div class="entry">
        <div class="row">
          <div><span class="org">${esc(t(r.org))}</span> — <span class="role">${esc(t(r.role))}</span></div>
          <div class="meta">${esc(t(r.period))}</div>
        </div>
        <ul>${r.items[lang].map((li) => `<li>${esc(li)}</li>`).join("")}</ul>
      </div>`
    )
    .join("\n");

  const expHtml = cv.experience
    .map((e) => {
      const linkPart = e.link
        ? ` · <a class="link" href="${esc(e.link.url)}">${esc(e.link.label)}</a>`
        : "";
      const noteLine =
        e.note || e.link
          ? `<div class="note">${e.note ? esc(t(e.note)) : ""}${e.note && e.link ? "" : ""}${e.note ? linkPart : e.link ? `<a class="link" href="${esc(e.link.url)}">${esc(e.link.label)}</a>` : ""}</div>`
          : "";
      return `
      <div class="entry">
        <div class="row">
          <div><span class="org">${esc(t(e.org))}</span> — <span class="role">${esc(t(e.role))}</span></div>
          <div class="meta">${esc(t(e.period))}</div>
        </div>
        ${noteLine}
        <ul>${e.items[lang].map((li) => `<li>${esc(li)}</li>`).join("")}</ul>
      </div>`;
    })
    .join("\n");

  const projHtml = cv.projects
    .map((p) => {
      const linkStr = p.link
        ? ` <a class="link" href="${esc(p.link.url)}">${esc(p.link.label)}</a>`
        : "";
      return `
      <div class="entry compact">
        <div class="row">
          <div><span class="org">${esc(t(p.title))}</span></div>
          <div class="meta">${esc(t(p.period))}</div>
        </div>
        <div class="desc">${esc(t(p.desc))}${linkStr}</div>
      </div>`;
    })
    .join("\n");

  const eduHtml = cv.education
    .map(
      (ed) => `
      <div class="entry">
        <div class="row">
          <div><span class="org">${esc(t(ed.school))}</span> — <span class="role">${esc(t(ed.degree))}</span></div>
          <div class="meta">${esc(t(ed.period))}</div>
        </div>
        ${ed.detail ? `<div class="note">${esc(t(ed.detail))}</div>` : ""}
        ${ed.coursework ? `<div class="desc">${esc(t(ed.coursework))}</div>` : ""}
      </div>`
    )
    .join("\n");

  const honorsHtml = cv.honorsAndService
    .map(
      (h) => `
      <div class="award">
        <div>${esc(t(h.title))}</div>
        <div class="meta">${esc(t(h.period))}</div>
      </div>`
    )
    .join("\n");

  const skillsHtml = cv.skills
    .map(
      (s) => `
      <div class="k">${esc(t(s.label))}</div>
      <div>${esc(t(s.value))}</div>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${esc(headings.docTitle)}</title>
  <style>
    @page { size: A4; margin: 12mm 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: ${
        isKo
          ? '"Apple SD Gothic Neo", "Pretendard", "Helvetica Neue", Helvetica, Arial, sans-serif'
          : '"Helvetica Neue", Helvetica, Arial, sans-serif'
      };
      font-size: ${isKo ? "8.9pt" : "8.9pt"};
      line-height: ${isKo ? "1.44" : "1.38"};
      color: #161615;
      margin: 0;
      word-break: keep-all;
    }
    a { color: inherit; text-decoration: none; }
    header { margin-bottom: 6px; }
    .head-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    h1 {
      font-size: 19pt;
      font-weight: 700;
      letter-spacing: -0.4px;
      margin: 0 0 3px;
    }
    h1 small {
      font-size: 10.5pt;
      font-weight: 400;
      color: #666;
      margin-left: 8px;
    }
    .updated {
      font-family: "SF Mono", Menlo, monospace;
      font-size: 7.6pt;
      color: #777;
    }
    .contact {
      color: #444;
      font-size: 8.4pt;
    }
    .contact span + span::before {
      content: "·";
      margin: 0 5.5px;
      color: #aaa;
    }
    .summary {
      margin: 7px 0 0;
      color: #2b2b29;
    }
    h2 {
      font-size: ${isKo ? "9.1pt" : "8.6pt"};
      font-weight: 700;
      letter-spacing: ${isKo ? "0.4px" : "1.05px"};
      text-transform: uppercase;
      color: #1f3a5f;
      border-bottom: 1px solid #cfd7e2;
      padding-bottom: 2px;
      margin: 10px 0 5px;
      break-after: avoid;
    }
    .pb { break-before: page; margin-top: 0; }
    .entry { margin-bottom: 6px; break-inside: avoid; }
    .entry.compact { margin-bottom: 4.5px; }
    .row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
    }
    .org { font-weight: 700; }
    .role { color: #3a3a38; font-style: ${isKo ? "normal" : "italic"}; }
    .meta {
      color: #5a5a56;
      font-size: 8.3pt;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .note {
      color: #5a5a56;
      font-size: 8.3pt;
      margin-top: 1px;
    }
    .desc {
      color: #323230;
      margin-top: 1.5px;
    }
    ul { margin: 2px 0 0; padding-left: 14px; }
    li { margin: 1.3px 0; }
    .link { color: #1f3a5f; }
    .award {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      margin: 1.8px 0;
    }
    .grid {
      display: grid;
      grid-template-columns: 78px 1fr;
      row-gap: 2.5px;
      column-gap: 10px;
    }
    .grid .k { font-weight: 700; color: #333; }
  </style>
</head>
<body>
  <header>
    <div class="head-top">
      <h1>${
        isKo
          ? `${esc(cv.profile.nameKo)}<small>${esc(cv.profile.nameEn)}</small>`
          : esc(cv.profile.nameEn)
      }</h1>
      <span class="updated">Updated ${esc(cv.updated)}</span>
    </div>
    <div class="contact">${contactItems.map((c) => `<span>${c}</span>`).join("")}</div>
    <p class="summary">${esc(t(cv.summary))}</p>
  </header>

  <h2>${esc(headings.education)}</h2>
  ${eduHtml}

  <h2>${esc(headings.interests)}</h2>
  <ul>${interestsHtml}</ul>

  <h2>${esc(headings.research)}</h2>
  ${researchHtml}

  <h2>${esc(headings.experience)}</h2>
  ${expHtml}

  <h2 class="pb">${esc(headings.projects)}</h2>
  ${projHtml}

  <h2>${esc(headings.honors)}</h2>
  ${honorsHtml}

  <h2>${esc(headings.skills)}</h2>
  <div class="grid">
    ${skillsHtml}
  </div>
</body>
</html>`;
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error(
    "Chrome binary not found. Set CHROME_PATH env variable to render PDFs."
  );
}

function main() {
  const { privatePath } = parseArgs(process.argv.slice(2));
  const cv = JSON.parse(fs.readFileSync(DATA_PATH, "utf8"));
  const privateOverride = privatePath
    ? JSON.parse(fs.readFileSync(privatePath, "utf8"))
    : null;

  const chrome = findChrome();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "sihoon-cv-"));

  try {
    for (const lang of ["ko", "en"]) {
      const html = renderHtml(cv, lang, privateOverride);
      const htmlPath = path.join(tmpDir, `cv_${lang}.html`);
      const suffix = lang.toUpperCase();
      const outPdf = path.join(
        OUT_DIR,
        privateOverride
          ? `SihoonKim_CV_${suffix}_private.pdf`
          : `SihoonKim_CV_${suffix}.pdf`
      );
      fs.writeFileSync(htmlPath, html, "utf8");
      execFileSync(
        chrome,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-pdf-header-footer",
          `--print-to-pdf=${outPdf}`,
          `file://${htmlPath}`,
        ],
        { stdio: "pipe" }
      );
      const sizeKb = (fs.statSync(outPdf).size / 1024).toFixed(1);
      console.log(`Built ${path.relative(ROOT, outPdf)} (${sizeKb} KB)`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
