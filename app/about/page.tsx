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
              Full CV (KR / EN) <span aria-hidden="true">→</span>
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

      <div className="cv-section">
        <h2 className="cv-heading">Research</h2>
        <div className="timeline">
          {cvData.research.map((item) => (
            <div className="timeline-row" key={item.org.en}>
              <span className="timeline-period">{item.period.ko}</span>
              <div>
                <div className="timeline-role">{item.org.ko}</div>
                <div className="timeline-subrole">{item.role.ko}</div>
                <ul className="timeline-bullets">
                  {item.items.ko.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">Experience</h2>
        <div className="timeline">
          {cvData.experience.map((item) => (
            <div className="timeline-row" key={item.org.en}>
              <span className="timeline-period">{item.period.ko}</span>
              <div>
                <div className="timeline-role">
                  {item.org.ko}
                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-ext"
                    >
                      {item.link.label} ↗
                    </a>
                  )}
                </div>
                <div className="timeline-subrole">{item.role.ko}</div>
                {item.note && (
                  <div className="timeline-note">{item.note.ko}</div>
                )}
                <ul className="timeline-bullets">
                  {item.items.ko.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">Projects &amp; Competitions</h2>
        <div className="timeline">
          {cvData.projects.map((item) => (
            <div className="timeline-row" key={item.title.en}>
              <span className="timeline-period">{item.period.ko}</span>
              <div>
                <div className="timeline-role">
                  {item.title.ko}
                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="timeline-ext"
                    >
                      {item.link.label} ↗
                    </a>
                  )}
                </div>
                <p className="timeline-desc">{item.desc.ko}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">Education &amp; Background</h2>
        <div className="timeline">
          {cvData.education.map((item) => (
            <div className="timeline-row" key={item.school.en}>
              <span className="timeline-period">{item.period.ko}</span>
              <div>
                <div className="timeline-role">
                  {item.school.ko} — {item.degree.ko}
                </div>
                {item.detail && (
                  <p className="timeline-desc">{item.detail.ko}</p>
                )}
                {item.coursework && (
                  <p className="timeline-desc">{item.coursework.ko}</p>
                )}
              </div>
            </div>
          ))}
          {cvData.honorsAndService.map((item) => (
            <div className="timeline-row compact-row" key={item.title.en}>
              <span className="timeline-period">{item.period.ko}</span>
              <div className="timeline-role">{item.title.ko}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">Skills</h2>
        <div className="skills-grid">
          {cvData.skills.map((row) => (
            <div key={row.label.en} className="skills-row-contents">
              <span className="skills-k">{row.label.ko}</span>
              <span className="skills-v">{row.value.ko}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
