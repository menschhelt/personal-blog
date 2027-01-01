import rawCv from "./cv.json";

export type Lang = "ko" | "en";

export type Localized = {
  ko: string;
  en: string;
};

export type LocalizedList = {
  ko: string[];
  en: string[];
};

export type CvLink = {
  label: string;
  url: string;
};

export type CvInterest = {
  title: string;
  detail: string;
};

export type CvResearchItem = {
  period: Localized;
  org: Localized;
  role: Localized;
  items: LocalizedList;
};

export type CvExperienceItem = {
  period: Localized;
  org: Localized;
  role: Localized;
  link?: CvLink;
  note?: Localized;
  items: LocalizedList;
};

export type CvProjectItem = {
  period: Localized;
  title: Localized;
  desc: Localized;
  link?: CvLink;
};

export type CvEducationItem = {
  period: Localized;
  school: Localized;
  degree: Localized;
  detail?: Localized;
  coursework?: Localized;
};

export type CvHonorItem = {
  period: Localized;
  title: Localized;
};

export type CvSkillRow = {
  label: Localized;
  value: Localized;
};

export type CvData = {
  updated: string;
  profile: {
    nameKo: string;
    nameEn: string;
    location: Localized;
    emails: string[];
    github: CvLink;
    website: CvLink;
  };
  summary: Localized;
  researchInterests: {
    ko: CvInterest[];
    en: CvInterest[];
  };
  research: CvResearchItem[];
  experience: CvExperienceItem[];
  projects: CvProjectItem[];
  education: CvEducationItem[];
  honorsAndService: CvHonorItem[];
  skills: CvSkillRow[];
};

export const cvData = rawCv as CvData;
