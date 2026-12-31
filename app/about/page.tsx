import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "김시훈 — 서울대학교 전기·정보공학부, MILAB 학부 연구 인턴.",
};

const timeline = [
  {
    period: "2026.10 — Present",
    role: "SNU MILAB · Undergraduate Research Intern",
    desc: "서울대학교 정교민 교수 연구실. LLM 사후학습(SFT · OPD · RLVR)의 발산 기하학, 엔트로피 분해, 추론 다양성과 망각의 관계를 연구합니다.",
  },
  {
    period: "2026.06 — 2026.08",
    role: "Linchpin Labs · Co-founder (San Francisco)",
    desc: "샌프란시스코에서 다섯 개의 가설을 병렬로 실험하고 골퍼용 티타임 조율 서비스 PingNow를 출시·운영했습니다.",
  },
  {
    period: "2025.10 — 2026.05",
    role: "Clypt AI · Founding & Quantitative Engineer (New York / Seoul)",
    desc: "룩어헤드와 생존편향을 구조적으로 차단하는 틱 단위 연산자 그래프 퀀트 엔진과 에이전트 트레이딩 제품을 만들었습니다.",
  },
  {
    period: "2024.11 — 2025.08",
    role: "5010 Technologies · Quantitative Engineer (Seoul)",
    desc: "통계 모델 기반 백테스팅 프레임워크와 시계열 예측 파이프라인을 설계·구현했습니다.",
  },
  {
    period: "2021.03 — 2027.08",
    role: "Seoul National University · B.S. in ECE",
    desc: "전기·정보공학부 재학. 창원과학고등학교 조기졸업, 해병대 병장 만기전역.",
  },
];

export default function AboutPage() {
  return (
    <section className="about-shell">
      <h1 className="about-title">김시훈 · Sihoon Kim</h1>
      <p className="about-lead">
        모델 위에서 시스템을 짓는 일로 2년을 보낸 뒤, 지금은 모델 자체가 왜
        그렇게 작동하고 어디서 무너지는지를 묻고 있습니다. 추측보다 실측을,
        복잡한 장치보다 착시를 걷어낸 최소한의 불변량을 믿습니다.
      </p>

      <div className="timeline">
        {timeline.map((item) => (
          <div className="timeline-row" key={item.period}>
            <span className="timeline-period">{item.period}</span>
            <div>
              <div className="timeline-role">{item.role}</div>
              <p className="timeline-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
