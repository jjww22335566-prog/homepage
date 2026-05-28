/* ============================================================
   AiBrio — Dynamic Landing Test (/landing-dynamic)
   기존 홈을 유지한 상태에서 비교 가능한 부드러운 동적 랜딩.
   ============================================================ */
import { useRef, type ReactNode } from "react";
import {
  ArrowRight,
  Brain,
  Heart,
  Microscope,
  ShieldCheck,
} from "lucide-react";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { GlobalFooter } from "../global/GlobalFooter";
import { GlobalHeader } from "../global/GlobalHeader";
import ceoImage from "../../../imports/대표자_이미지.png";

const aiOrthoMainScreen = "/assets/ai-ortho/재활치료 운동하기_01_main_A.png";
const aiOrthoExerciseScreen =
  "/assets/ai-ortho/재활치료 운동하기_02_main_A_운동화면.png";
const aiOrthoReportScreen = "/assets/ai-ortho/재활치료 운동하기_03_report.png";

const JOURNEY_STEPS = [
  {
    label: "재활분야 디지털 치료기기 (DTx)",
    title: "재활 연구 흐름",
    body: "영유아 사경재활치료 — 정확도 높은 영유아 특화 AI 솔루션이 접목된 Vision AI 기반 치료기기",
    href: "/dtx",
    icon: <Brain size={20} aria-hidden="true" />,
  },
  {
    label: "재활의학 기반 일상제품 (Product)",
    title: "재활의학 기반의 일상제품",
    body: "아이브레인 바디매트리스 등 다양한 재활의학적 제품들",
    href: "/products",
    icon: <Heart size={20} aria-hidden="true" />,
  },
  {
    label: "근거·연구 (Evidence)",
    title: "근거와 표현 기준",
    body: "연구·특허·임상 자료들이 제품을 뒷받침 합니다",
    href: "/evidence",
    icon: <Microscope size={20} aria-hidden="true" />,
  },
];

const TRUST_ITEMS = [
  {
    title: "재활의학과 교수의 시선으로 개발",
    body: "임상 현장의 문제의식을 브랜드와 제품에 반영하였습니다",
    icon: <ShieldCheck size={18} aria-hidden="true" />,
  },
];

export function DynamicLandingPage() {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <div
      className="aibrio dynamic-landing"
      data-landing-variant="dynamic-soft"
      style={{ background: "var(--color-bg)" }}
    >
      <GlobalHeader currentSection="landing" currentPath="/landing-dynamic" />

      <main id="main-content" role="main">
        <section className="dynamic-hero" aria-labelledby="dynamic-hero-heading">
          <div className="dynamic-hero-media" aria-hidden="true">
            <img
              className="dynamic-hero-screen dynamic-hero-screen--main"
              src={aiOrthoMainScreen}
              alt=""
              width={849}
              height={1129}
            />
            <img
              className="dynamic-hero-screen dynamic-hero-screen--exercise"
              src={aiOrthoExerciseScreen}
              alt=""
              width={849}
              height={479}
            />
            <img
              className="dynamic-hero-screen dynamic-hero-screen--report"
              src={aiOrthoReportScreen}
              alt=""
              width={853}
              height={480}
            />
            <img
              className="dynamic-hero-person"
              src={ceoImage}
              alt=""
              width={1027}
              height={1146}
            />
          </div>

          <div className="dynamic-hero-overlay" aria-hidden="true" />

          <div className="dynamic-hero-content">
            <nav
              className="dynamic-variant-switch dynamic-reveal"
              aria-label="랜딩 페이지 비교"
            >
              <a href="/" className="gc-focus">
                기존 랜딩 보기
              </a>
              <a
                href="/landing-dynamic"
                className="gc-focus"
                aria-current="page"
              >
                다이내믹 랜딩
              </a>
            </nav>

            <p className="dynamic-eyebrow dynamic-reveal">AiBrio Brand Portal</p>
            <h1 id="dynamic-hero-heading" className="dynamic-hero-title dynamic-reveal">
              AiBrio
            </h1>
            <div className="dynamic-hero-actions dynamic-reveal">
              <a href="/dtx" className="dynamic-primary-link gc-focus">
                DTx 보기
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="/products" className="dynamic-secondary-link gc-focus">
                제품 보기
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="dynamic-journey" aria-label="제품 탐색">
          <div className="dynamic-journey-grid">
            {JOURNEY_STEPS.map((step, index) => (
              <JourneyCard key={step.label} step={step} index={index} />
            ))}
          </div>
        </section>

        <section className="dynamic-story-band" aria-label="신뢰 요소">
          <div className="dynamic-trust-list">
            {TRUST_ITEMS.map((item) => (
              <TrustRow key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section className="dynamic-decision" aria-labelledby="dynamic-decision-heading">
          <div>
            <div className="dynamic-section-kicker">Decision Point</div>
            <h2 id="dynamic-decision-heading" className="dynamic-section-title">
              지금 필요한 정보를 선택하세요
            </h2>
          </div>
          <div className="dynamic-decision-grid">
            <DecisionLink
              href="/dtx"
              label="DTx 연구 소개"
            />
            <DecisionLink
              href="/products#product-ibrain"
              label="아이브레인 바디매트리스"
            />
          </div>
        </section>
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection="landing"
        currentPath="/landing-dynamic"
        footerRef={footerRef}
      />

      <style>{`
        .dynamic-landing {
          color: var(--color-text-primary);
        }

        .dynamic-hero {
          position: relative;
          min-height: calc(86svh - var(--header-height-mobile));
          padding: calc(var(--header-height-mobile) + 36px) 20px 56px;
          overflow: hidden;
          background: var(--color-surface-warm);
          border-bottom: 1px solid var(--color-border-light);
          display: flex;
          align-items: flex-start;
        }

        .dynamic-hero-media {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .dynamic-hero-screen,
        .dynamic-hero-person {
          position: absolute;
          display: block;
          box-shadow: var(--shadow-xl);
          animation: dynamicDrift 9000ms ease-in-out infinite alternate;
        }

        .dynamic-hero-screen {
          width: 170px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.82);
          background: var(--color-surface);
        }

        .dynamic-hero-screen--main {
          right: 16px;
          bottom: 44px;
          opacity: 0.5;
        }

        .dynamic-hero-screen--exercise {
          right: 104px;
          bottom: 104px;
          opacity: 0.36;
          animation-delay: 500ms;
        }

        .dynamic-hero-screen--report {
          right: -52px;
          bottom: 160px;
          opacity: 0.3;
          animation-delay: 1000ms;
        }

        .dynamic-hero-person {
          right: 18px;
          top: 94px;
          width: 112px;
          aspect-ratio: 3 / 4;
          object-fit: cover;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.82);
          opacity: 0.5;
          animation-delay: 700ms;
        }

        .dynamic-hero-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(250, 247, 241, 0.98) 0%, rgba(250, 247, 241, 0.88) 52%, rgba(250, 247, 241, 0.58) 100%),
            linear-gradient(180deg, rgba(45, 106, 79, 0.08), rgba(221, 161, 94, 0.12));
          pointer-events: none;
        }

        .dynamic-hero-content {
          position: relative;
          z-index: 1;
          width: min(100%, 1180px);
          margin: 0 auto;
        }

        .dynamic-variant-switch {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px;
          margin-bottom: 28px;
          border: 1px solid rgba(45, 106, 79, 0.18);
          background: rgba(255, 255, 255, 0.78);
          border-radius: 999px;
          backdrop-filter: blur(8px);
        }

        .dynamic-variant-switch a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 34px;
          padding: 0 14px;
          border-radius: 999px;
          font-family: var(--font-kr-body);
          font-size: 13px;
          font-weight: 700;
          color: var(--color-text-secondary);
          text-decoration: none;
          transition: background 180ms ease-out, color 180ms ease-out;
        }

        .dynamic-variant-switch a[aria-current="page"] {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
        }

        .dynamic-eyebrow,
        .dynamic-section-kicker {
          margin: 0 0 12px;
          font-family: var(--font-kr-body);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0;
          color: var(--color-primary-dark);
        }

        .dynamic-hero-title {
          margin: 0 0 18px;
          font-family: var(--font-kr-headline);
          font-size: 46px;
          line-height: 1.05;
          letter-spacing: 0;
          color: var(--color-text-primary);
        }

        .dynamic-hero-copy {
          max-width: 590px;
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 17px;
          line-height: 1.85;
          color: var(--color-text-secondary);
        }

        .dynamic-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 28px;
        }

        .dynamic-primary-link,
        .dynamic-secondary-link,
        .dynamic-card-link,
        .dynamic-decision-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 0 18px;
          border-radius: 999px;
          font-family: var(--font-kr-body);
          font-size: 15px;
          font-weight: 800;
          text-decoration: none;
          transition: transform 180ms ease-out, background 180ms ease-out, border-color 180ms ease-out;
        }

        .dynamic-primary-link {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
        }

        .dynamic-secondary-link {
          background: rgba(255, 255, 255, 0.82);
          color: var(--color-primary-dark);
          border: 1px solid rgba(45, 106, 79, 0.18);
        }

        .dynamic-primary-link:hover,
        .dynamic-secondary-link:hover,
        .dynamic-card-link:hover,
        .dynamic-decision-link:hover {
          transform: translateY(-2px);
        }

        .dynamic-journey,
        .dynamic-story-band,
        .dynamic-decision {
          padding: 64px 20px;
          border-bottom: 1px solid var(--color-border-light);
        }

        .dynamic-journey {
          background: var(--color-bg);
        }

        .dynamic-section-title {
          max-width: 760px;
          margin: 0 0 26px;
          font-family: var(--font-kr-headline);
          font-size: 30px;
          line-height: 1.28;
          letter-spacing: 0;
          color: var(--color-text-primary);
        }

        .dynamic-journey-grid {
          width: min(100%, 1180px);
          margin: 0 auto;
          display: grid;
          gap: 12px;
        }

        .dynamic-journey > .dynamic-section-kicker,
        .dynamic-journey > .dynamic-section-title,
        .dynamic-decision > div:first-child {
          width: min(100%, 1180px);
          margin-left: auto;
          margin-right: auto;
        }

        .dynamic-journey-card,
        .dynamic-trust-row,
        .dynamic-decision-card {
          border: 1px solid var(--color-border-light);
          border-radius: 8px;
          background: var(--color-surface);
          box-shadow: var(--shadow-sm);
        }

        .dynamic-journey-card {
          padding: 24px;
          animation: dynamicReveal 700ms ease-out both;
        }

        .dynamic-journey-card:nth-child(2) {
          animation-delay: 90ms;
        }

        .dynamic-journey-card:nth-child(3) {
          animation-delay: 180ms;
        }

        .dynamic-card-icon {
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: var(--color-primary-subtle);
          color: var(--color-primary-dark);
          margin-bottom: 18px;
        }

        .dynamic-card-label {
          margin: 0 0 8px;
          font-family: var(--font-kr-body);
          font-size: 12px;
          font-weight: 800;
          color: var(--color-accent-dark);
        }

        .dynamic-card-title {
          margin: 0 0 10px;
          font-family: var(--font-kr-headline);
          font-size: 23px;
          line-height: 1.35;
          letter-spacing: 0;
          color: var(--color-text-primary);
        }

        .dynamic-card-body,
        .dynamic-story-copy p,
        .dynamic-trust-body,
        .dynamic-decision-body {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 15px;
          line-height: 1.75;
          color: var(--color-text-secondary);
        }

        .dynamic-card-link {
          width: fit-content;
          margin-top: 22px;
          padding: 0;
          min-height: auto;
          color: var(--color-primary-dark);
          border-radius: 0;
        }

        .dynamic-story-band {
          background: var(--color-surface-warm);
          display: grid;
          gap: 28px;
        }

        .dynamic-story-copy,
        .dynamic-trust-list {
          width: min(100%, 1180px);
          margin: 0 auto;
        }

        .dynamic-trust-list {
          display: grid;
          gap: 10px;
        }

        .dynamic-trust-row {
          display: grid;
          grid-template-columns: 42px minmax(0, 1fr);
          gap: 14px;
          align-items: start;
          padding: 18px;
        }

        .dynamic-trust-icon {
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: rgba(221, 161, 94, 0.18);
          color: var(--color-accent-dark);
        }

        .dynamic-trust-title,
        .dynamic-decision-title {
          margin: 0 0 6px;
          font-family: var(--font-kr-body);
          font-size: 16px;
          font-weight: 800;
          line-height: 1.45;
          color: var(--color-text-primary);
        }

        .dynamic-decision {
          background: var(--color-surface);
        }

        .dynamic-decision-grid {
          width: min(100%, 1180px);
          margin: 0 auto;
          display: grid;
          gap: 12px;
        }

        .dynamic-decision-card {
          display: grid;
          gap: 18px;
          padding: 24px;
          text-decoration: none;
          color: inherit;
          transition: transform 180ms ease-out, box-shadow 180ms ease-out;
        }

        .dynamic-decision-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .dynamic-decision-link {
          width: fit-content;
          min-height: auto;
          padding: 0;
          border-radius: 0;
          color: var(--color-primary-dark);
        }

        .dynamic-reveal {
          animation: dynamicReveal 760ms ease-out both;
        }

        .dynamic-reveal:nth-child(2) {
          animation-delay: 90ms;
        }

        .dynamic-reveal:nth-child(3) {
          animation-delay: 180ms;
        }

        .dynamic-reveal:nth-child(4) {
          animation-delay: 270ms;
        }

        .dynamic-reveal:nth-child(5) {
          animation-delay: 360ms;
        }

        @keyframes dynamicReveal {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dynamicDrift {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-10px);
          }
        }

        @media (min-width: 768px) {
          .dynamic-hero {
            min-height: calc(88svh - var(--header-height-desktop));
            padding: calc(var(--header-height-desktop) + 56px) 32px 72px;
          }

          .dynamic-hero-title {
            font-size: 76px;
          }

          .dynamic-hero-copy {
            font-size: 19px;
          }

          .dynamic-hero-screen {
            width: 230px;
          }

          .dynamic-hero-screen--main {
            right: 88px;
            bottom: 70px;
            opacity: 0.82;
          }

          .dynamic-hero-screen--exercise {
            right: 286px;
            bottom: 142px;
            opacity: 0.56;
          }

          .dynamic-hero-screen--report {
            right: -14px;
            bottom: 188px;
            opacity: 0.44;
          }

          .dynamic-hero-person {
            width: 150px;
            right: 280px;
            top: 114px;
            opacity: 0.74;
          }

          .dynamic-hero-overlay {
            background:
              linear-gradient(90deg, rgba(250, 247, 241, 0.98) 0%, rgba(250, 247, 241, 0.88) 44%, rgba(250, 247, 241, 0.18) 100%),
              linear-gradient(180deg, rgba(45, 106, 79, 0.06), rgba(221, 161, 94, 0.12));
          }

          .dynamic-journey,
          .dynamic-story-band,
          .dynamic-decision {
            padding: 84px 32px;
          }

          .dynamic-section-title {
            font-size: 38px;
          }

          .dynamic-journey-grid,
          .dynamic-decision-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .dynamic-decision-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1040px) {
          .dynamic-story-band {
            grid-template-columns: minmax(0, 0.86fr) minmax(440px, 1.14fr);
            align-items: start;
          }

          .dynamic-story-copy,
          .dynamic-trust-list {
            width: 100%;
            max-width: 560px;
          }

          .dynamic-story-copy {
            justify-self: end;
          }

          .dynamic-trust-list {
            justify-self: start;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dynamic-reveal,
          .dynamic-journey-card,
          .dynamic-hero-screen,
          .dynamic-hero-person {
            animation: none !important;
          }

          .dynamic-primary-link,
          .dynamic-secondary-link,
          .dynamic-card-link,
          .dynamic-decision-link,
          .dynamic-decision-card,
          .dynamic-variant-switch a {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function JourneyCard({
  step,
  index,
}: {
  step: (typeof JOURNEY_STEPS)[number];
  index: number;
}) {
  return (
    <article className="dynamic-journey-card">
      <div className="dynamic-card-icon">{step.icon}</div>
      <p className="dynamic-card-label">
        {String(index + 1).padStart(2, "0")} / {step.label}
      </p>
      <h3 className="dynamic-card-title">{step.title}</h3>
      <p className="dynamic-card-body">{step.body}</p>
      <a href={step.href} className="dynamic-card-link gc-focus">
        자세히 보기
        <ArrowRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}

function TrustRow({
  item,
}: {
  item: { title: string; body: string; icon: ReactNode };
}) {
  return (
    <div className="dynamic-trust-row">
      <span className="dynamic-trust-icon">{item.icon}</span>
      <div>
        <h3 className="dynamic-trust-title">{item.title}</h3>
        <p className="dynamic-trust-body">{item.body}</p>
      </div>
    </div>
  );
}

function DecisionLink({
  href,
  label,
  body,
}: {
  href: string;
  label: string;
  body?: string;
}) {
  return (
    <a href={href} className="dynamic-decision-card gc-focus">
      <div>
        <h3 className="dynamic-decision-title">{label}</h3>
        {body ? <p className="dynamic-decision-body">{body}</p> : null}
      </div>
      <span className="dynamic-decision-link">
        열기
        <ArrowRight size={15} aria-hidden="true" />
      </span>
    </a>
  );
}
