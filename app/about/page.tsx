import type { Metadata } from "next";
import Link from "next/link";
import { cvData } from "@/data/cv";

export const metadata: Metadata = {
  title: "About",
  description: "김시훈 — 서울대학교 전기·정보공학부, MILAB 학부 연구 인턴.",
};

export default function AboutPage() {
  return (
    <section className="about-shell">
      <div className="about-header">
        <div>
          <h1 className="about-title">
            {cvData.profile.nameKo} · {cvData.profile.nameEn}
          </h1>
          <p className="about-lead">{cvData.summary.ko}</p>

          <div className="about-contact">
            <span>Seoul, KR</span>
            <span>·</span>
            <a href={`mailto:${cvData.profile.emails[0]}`}>
              {cvData.profile.emails[0]}
            </a>
            <span>·</span>
            <a
              href={cvData.profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {cvData.profile.github.label}
            </a>
          </div>

          <div className="about-cv-bar">
            <Link href="/cv" className="cv-download-link">
              Full CV (EN / KR) <span aria-hidden="true">→</span>
            </Link>
            <a
              href="/cv/SihoonKim_CV_KO.pdf"
              download="SihoonKim_CV_KO.pdf"
              className="cv-download-link"
            >
              PDF (KO) <span aria-hidden="true">↓</span>
            </a>
            <a
              href="/cv/SihoonKim_CV_EN.pdf"
              download="SihoonKim_CV_EN.pdf"
              className="cv-download-link"
            >
              PDF (EN) <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <figure className="about-portrait">
          <img src="/images/profile.jpg" alt="김시훈" />
        </figure>
      </div>

    </section>
  );
}
