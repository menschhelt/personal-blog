import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "김시훈 — 서울대학교 전기·정보공학부, MILAB 학부 연구 인턴.",
};

const research = [
  {
    period: "2026.10 — 현재",
    title: "서울대학교 MILAB (Machine Intelligence Lab)",
    role: "학부 연구 인턴 · 지도교수 정교민",
    items: [
      "verl(Slurm·Ray·FSDP·vLLM) 환경에서 PPO·GRPO 재현 실험과 미니배치·정책 변화 비교",
      "Forward/Reverse KL 기하학, RLVR 및 온-폴리시 증류(OPD)에서의 엔트로피와 추론 다양성(Pass@k) 연구",
    ],
  },
];

const work = [
  {
    period: "2026.06 — 2026.08",
    title: "Linchpin Labs",
    role: "공동창업자 · 샌프란시스코 / 서울",
    items: [
      "석 달 동안 고전소설 기반 AI 단편영화 파이프라인, 미국 의료 사전승인(P2P) 인프라, 골프 티타임 조율 서비스 PingNow 등 여러 가설을 빠르게 검증",
      "PingNow(pingnowgolf.com)의 FastAPI·PostgreSQL 백엔드, 다중 예약 사이트 크롤러, 알림 파이프라인, Next.js 프론트엔드를 구축해 AWS EC2·Docker로 출시",
    ],
  },
  {
    period: "2025.10 — 2026.06",
    title: "Clypt AI Corp.",
    role: "Founding Engineer, Quantitative Engineer · 뉴욕 / 서울",
    items: [
      "뉴욕 대면 근무(2026.01–02, 2026.04–05). 단일 전략 API가 백테스팅·모의거래·실거래에서 그대로 돌아가고 룩어헤드·생존 편향을 구조적으로 막는 틱 단위 퀀트 엔진 단독 주도",
      "Colab형 멀티유저 리서치 환경(AWS EC2 오토스케일링)과 Hyperliquid 기반 LLM 에이전트 트레이딩 플랫폼 베타(v3) 개발",
    ],
  },
  {
    period: "2024.11 — 2025.08",
    title: "5010 Technologies",
    role: "Quantitative Engineer · 서울",
    items: [
      "백테스팅 프레임워크와 거래소 API 기반 사내 시장 데이터 수집기 구축",
      "거래소 간 차익거래 전략(CEAT)을 C++로 개발하고 시계열 예측 모델 설계 및 Docker 배포",
    ],
  },
  {
    period: "등록",
    title: "WorldQuant BRAIN",
    role: "Research Consultant",
    items: ["WorldQuant 정량 알파 리서치 플랫폼 BRAIN 공식 컨설턴트"],
  },
];

const projects = [
  {
    period: "2026",
    title: "2026 SNU RC Car Racing Challenge — 1위 (팀 Moonshot)",
    desc: "자율주행 RC카 랩타임 경주 1위.",
  },
  {
    period: "2026.04",
    title: "Unloop",
    desc: "인지행동치료(CBT) 기법으로 인지 왜곡을 돌아보게 돕는 대화형 앱.",
  },
  {
    period: "2025.01 — 2025.05",
    title: "Bodhis",
    desc: "웹 크롤링 기반 사찰·템플스테이 검색과 대화형 AI 베타. 백엔드·기획·현장 인터뷰·IR 담당.",
  },
  {
    period: "2024.07 — 2024.08",
    title: "2024 SNU FastMRI Challenge — 144팀 중 15위",
    desc: "End-to-End VarNet에 무작위 가속 마스크를 적용해 미학습 가속 배수에서의 복원 견고성 개선.",
  },
  {
    period: "2024.08",
    title: "2024 KOPIS 데이터 분석 공모전 — 장려상 (3위)",
    desc: "Prophet 수요 예측과 PPO 강화학습 스케줄러를 결합한 공연 일정 최적화.",
  },
  {
    period: "2023.06",
    title: "제1회 해군·해병대 AI 경진대회 — 본선 진출",
    desc: "현역 복무 중 드론 영상 UAV 탐지(Faster R-CNN·RetinaNet·YOLO) 학습 파이프라인 구축.",
  },
];

const education = [
  {
    period: "2021.03 — 2027.08",
    title: "서울대학교 전기·정보공학부 (학사, 졸업 예정)",
    desc: "전공 3.69 / 4.3 · 주요 수강: 선형대수학(A+), 심층신경망의 수학적 기초(A0), 지능시스템개론(A0), 프로그래밍 방법론(A0), 스토캐스틱 제어 및 강화학습",
  },
  {
    period: "2019.03 — 2021.02",
    title: "창원과학고등학교 (조기졸업)",
    desc: "82명 중 7등 · 물리 학술동아리 회장 · 한성노벨영재장학재단 7기(2020), 백엽장학재단(2019–2020)",
  },
  {
    period: "2022.06 — 2023.12",
    title: "대한민국 해병대",
    desc: "병장 만기전역",
  },
];

export default function AboutPage() {
  return (
    <section className="about-shell">
      <div className="about-header">
        <div>
          <h1 className="about-title">김시훈 · Sihoon Kim</h1>
          <p className="about-lead">
            서울대학교 전기·정보공학부 학부생입니다(2027년 8월 졸업 예정). 2년 가까이
            서울과 뉴욕에서 퀀트 트레이딩 엔진과 서비스를 만들었고, 샌프란시스코에서
            공동창업해 제품을 출시했습니다. 그동안 모델을 활용해 시스템을 만드는
            일을 해 왔고, 지금은 모델 자체가 왜 작동하는지 궁금해 서울대학교
            MILAB에서 LLM 사후학습을 연구하고 있습니다.
          </p>

          <div className="about-contact">
            <span>Seoul, KR</span>
            <span>·</span>
            <a href="mailto:menschhelt329@gmail.com">menschhelt329@gmail.com</a>
            <span>·</span>
            <a
              href="https://github.com/menschhelt"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/menschhelt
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
          {research.map((item) => (
            <div className="timeline-row" key={item.title}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <div className="timeline-role">{item.title}</div>
                <div className="timeline-subrole">{item.role}</div>
                <ul className="timeline-bullets">
                  {item.items.map((line) => (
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
          {work.map((item) => (
            <div className="timeline-row" key={item.title}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <div className="timeline-role">{item.title}</div>
                <div className="timeline-subrole">{item.role}</div>
                <ul className="timeline-bullets">
                  {item.items.map((line) => (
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
          {projects.map((item) => (
            <div className="timeline-row" key={item.title}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <div className="timeline-role">{item.title}</div>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">Education &amp; Background</h2>
        <div className="timeline">
          {education.map((item) => (
            <div className="timeline-row" key={item.title}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <div className="timeline-role">{item.title}</div>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cv-section">
        <h2 className="cv-heading">Skills</h2>
        <div className="skills-grid">
          <span className="skills-k">ML / RL</span>
          <span className="skills-v">
            PyTorch, verl, vLLM, FSDP, Ray, W&amp;B · LLM Post-Training (PPO,
            GRPO, OPD)
          </span>
          <span className="skills-k">Languages</span>
          <span className="skills-v">
            Python, C / C++, Rust, TypeScript, SQL, R, MATLAB, Verilog
          </span>
          <span className="skills-k">Systems</span>
          <span className="skills-v">
            Slurm, FastAPI, PostgreSQL, Next.js, Docker, AWS EC2, Git
          </span>
        </div>
      </div>
    </section>
  );
}
