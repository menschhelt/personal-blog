import type { Metadata } from "next";
import { Suspense } from "react";
import { CvView } from "@/components/CvView";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum Vitae — Sihoon Kim (김시훈), Seoul National University ECE & MILAB. Korean / English web view and PDF download.",
};

export default function CvPage() {
  return (
    <Suspense fallback={<section className="about-shell" />}>
      <CvView />
    </Suspense>
  );
}
