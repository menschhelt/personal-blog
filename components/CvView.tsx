"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { cvData, type Lang } from "@/data/cv";

const labels: Record<
  Lang,
  {
    interests: string;
    research: string;
    experience: string;
    projects: string;
    education: string;
    honors: string;
    skills: string;
    downloadKo: string;
    downloadEn: string;
    updated: string;
  }
> = {
  ko: {
    interests: "Research Interests",
    research: "Research",
    experience: "Experience",
    projects: "Projects & Competitions",
    education: "Education",
    honors: "Scholarships & Service",
    skills: "Skills & Languages",
    downloadKo: "PDF (KO)",
    downloadEn: "PDF (EN)",
    updated: "Updated",
  },
  en: {
    interests: "Research Interests",
    research: "Research",
    experience: "Experience",
    projects: "Projects & Competitions",
    education: "Education",
    honors: "Scholarships & Service",
    skills: "Skills & Languages",
    downloadKo: "PDF (KO)",
    downloadEn: "PDF (EN)",
    updated: "Updated",
  },
};

export function CvView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialLang: Lang = searchParams.get("lang") === "en" ? "en" : "ko";
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    const q = searchParams.get("lang");
    if (q === "en" || q === "ko") {
      setLang(q);
    }
  }, [searchParams]);

  const switchLang = (next: Lang) => {
    setLang(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "ko") {
      params.delete("lang");
    } else {
      params.set("lang", "en");
    }
    const qs = params.toString();
    router.replace(qs ? `/cv?${qs}` : "/cv", { scroll: false });
  };

  const L = labels[lang];
  const isKo = lang === "ko";

  return (
    <section className="about-shell" lang={lang}>
      <div className="cv-toolbar">
        <div className="cv-toolbar-left">
          <div className="lang-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={lang === "ko" ? "active" : ""}
              aria-pressed={lang === "ko"}
              onClick={() => switchLang("ko")}
            >
              KR
            </button>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              aria-pressed={lang === "en"}
              onClick={() => switchLang("en")}
            >
              EN
            </button>
          </div>
          <span className="cv-updated">
            {L.updated} {cvData.updated}
          </span>
        </div>

        <div className="cv-downloads">
          <a
            href="/cv/SihoonKim_CV_KO.pdf"
            download="SihoonKim_CV_KO.pdf"
            className="cv-download-link"
          >
            {L.downloadKo} <span aria-hidden="true">↓</span>
          </a>
          <a
            href="/cv/SihoonKim_CV_EN.pdf"
            download="SihoonKim_CV_EN.pdf"
            className="cv-download-link"
          >
            {L.downloadEn} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="cv-head-block">
        <h1 className="about-title">
          {isKo
            ? `${cvData.profile.nameKo} · ${cvData.profile.nameEn}`
            : cvData.profile.nameEn}
        </h1>
        <p className="about-lead">{cvData.summary[lang]}</p>
        <div className="about-contact">
          <span>{cvData.profile.location[lang]}</span>
          <span>·</span>
          {cvData.profile.emails.map((email, i) => (
            <span key={email} className="contact-pair">
              {i > 0 && <span className="contact-sep">·</span>}
              <a href={`mailto:${email}`}>{email}</a>
            </span>
          ))}
          <span>·</span>
          <a
            href={cvData.profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {cvData.profile.github.label}
          </a>
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.interests}</h2>
        <ul className="cv-interest-list">
          {cvData.researchInterests[lang].map((item) => (
            <li key={item.title}>
              <strong>{item.title}:</strong> {item.detail}
            </li>
          ))}
        </ul>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.research}</h2>
        <div className="timeline">
          {cvData.research.map((item) => (
            <div className="timeline-row" key={item.org.en}>
              <span className="timeline-period">{item.period[lang]}</span>
              <div>
                <div className="timeline-role">{item.org[lang]}</div>
                <div className="timeline-subrole">{item.role[lang]}</div>
                <ul className="timeline-bullets">
                  {item.items[lang].map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.experience}</h2>
        <div className="timeline">
          {cvData.experience.map((item) => (
            <div className="timeline-row" key={item.org.en}>
              <span className="timeline-period">{item.period[lang]}</span>
              <div>
                <div className="timeline-role">
                  {item.org[lang]}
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
                <div className="timeline-subrole">{item.role[lang]}</div>
                {item.note && (
                  <div className="timeline-note">{item.note[lang]}</div>
                )}
                <ul className="timeline-bullets">
                  {item.items[lang].map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.projects}</h2>
        <div className="timeline">
          {cvData.projects.map((item) => (
            <div className="timeline-row" key={item.title.en}>
              <span className="timeline-period">{item.period[lang]}</span>
              <div>
                <div className="timeline-role">
                  {item.title[lang]}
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
                <p className="timeline-desc">{item.desc[lang]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.education}</h2>
        <div className="timeline">
          {cvData.education.map((item) => (
            <div className="timeline-row" key={item.school.en}>
              <span className="timeline-period">{item.period[lang]}</span>
              <div>
                <div className="timeline-role">
                  {item.school[lang]} — {item.degree[lang]}
                </div>
                {item.detail && (
                  <p className="timeline-desc">{item.detail[lang]}</p>
                )}
                {item.coursework && (
                  <p className="timeline-desc">{item.coursework[lang]}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.honors}</h2>
        <div className="timeline">
          {cvData.honorsAndService.map((item) => (
            <div className="timeline-row compact-row" key={item.title.en}>
              <span className="timeline-period">{item.period[lang]}</span>
              <div className="timeline-role">{item.title[lang]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">{L.skills}</h2>
        <div className="skills-grid">
          {cvData.skills.map((row) => (
            <div key={row.label.en} className="skills-row-contents">
              <span className="skills-k">{row.label[lang]}</span>
              <span className="skills-v">{row.value[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
