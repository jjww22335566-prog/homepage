/* ============================================================
   AiBrio — Landing Page (Root /)
   기업 포털형 브랜드 랜딩. 쇼핑몰 홈이 아님.
   Hero → Company Intro → 2-Track BannerCards 의 간결한 구조.
   ============================================================ */
import { useRef, type ReactNode } from "react";
import { ArrowRight, Brain, Package, Stethoscope } from "lucide-react";
import { GlobalHeader } from "../global/GlobalHeader";
import { GlobalFooter } from "../global/GlobalFooter";
import { FloatingCSButton } from "../global/FloatingCSButton";

const COMPANY_HIGHLIGHTS = [
  {
    label: "설립",
    value: "2025.09 가톨릭대학교 인천성모병원 교원창업",
  },
  {
    label: "본사",
    value: "판교 경기스타트업캠퍼스",
  },
  {
    label: "사업 구성",
    value: "DTx · 재활분야 생활용품 2-Track",
  },
];

export function LandingPage() {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      <GlobalHeader currentSection="landing" currentPath="/" />

      <main id="main-content" role="main">
        <section
          aria-labelledby="hero-heading"
          className="landing-hero-section"
          style={{
            position: "relative",
            overflow: "hidden",
            padding:
              "calc(var(--header-height-mobile) + var(--space-3)) var(--space-4) var(--space-3)",
            background:
              "radial-gradient(circle at top left, rgba(221, 161, 94, 0.18) 0%, rgba(221, 161, 94, 0) 38%), linear-gradient(180deg, var(--color-primary-subtle) 0%, var(--color-bg) 100%)",
            borderBottom: "1px solid var(--color-border-light)",
          }}
        >
          <div
            className="landing-hero-shell"
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gap: "12px",
              alignItems: "end",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 2,
                maxWidth: 880,
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 14px",
                  background: "rgba(255, 255, 255, 0.78)",
                  border: "1px solid rgba(45, 106, 79, 0.12)",
                  borderRadius: "var(--radius-full)",
                  boxShadow: "var(--shadow-sm)",
                  marginBottom: "var(--space-4)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--color-primary)",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--color-primary-dark)",
                  }}
                >
                  국내 소아재활 DTx 분야 유일 의사·교수 창업
                </span>
              </div>

              <h1
                id="hero-heading"
                className="landing-hero-title"
                style={{
                  fontFamily: "var(--font-kr-headline)",
                  fontWeight: 700,
                  lineHeight: 1.22,
                  letterSpacing: 0,
                  color: "var(--color-text-primary)",
                  maxWidth: 860,
                  margin: "0 auto var(--space-4) auto",
                }}
              >
                <span>임상 전문의가 직접 만드는</span>{" "}
                <br aria-hidden="true" />
                <span>소아재활 디지털 치료기기</span>
              </h1>

              <p
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: "clamp(16px, 3.5vw, 18px)",
                  lineHeight: 1.8,
                  color: "var(--color-text-secondary)",
                  margin: "0 auto var(--space-4) auto",
                  maxWidth: 760,
                }}
              >
                아이브리오(AiBrio)는 재활의학과 전문의가 임상 현장에서 마주한
                어려움들을 해결하기 위해 설립한 스타트업입니다. 의학적 근거에
                기반한 디지털 치료기기와 재활분야 생활용품을 함께 개발합니다.
              </p>

              <div
                className="landing-track-pills"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "12px",
                  maxWidth: 720,
                  margin: "0 auto",
                }}
              >
                <TrackPill
                  icon={<Brain size={18} />}
                  label="아이올쏘 (AiOrtho)"
                  description="영유아 사경재활 DTx"
                />
                <TrackPill
                  icon={<Package size={18} />}
                  label="아이브레인 (AiBrain)"
                  description="영유아 매트리스 · 판매중"
                />
              </div>

            </div>

          </div>
        </section>

        <section
          aria-labelledby="company-heading"
          className="landing-company-section"
          style={{
            padding: "var(--space-3) var(--space-4) var(--space-3)",
            background: "var(--color-bg)",
            borderBottom: "1px solid var(--color-border-light)",
          }}
        >
          <div
            className="company-intro-grid"
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gap: "12px",
              alignItems: "start",
            }}
          >
            <div
              style={{
                padding: "16px",
                background: "var(--color-surface)",
                borderRadius: "16px",
                border: "1px solid var(--color-border-light)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--color-primary-dark)",
                  marginBottom: "var(--space-2)",
                }}
              >
                Company Intro
              </div>

              <h2
                id="company-heading"
                style={{
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: "clamp(21px, 5vw, 34px)",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: "-0.02em",
                  color: "var(--color-text-primary)",
                  margin: "0 0 10px 0",
                }}
              >
                임상 현장에서 출발한 의료기기 기업
              </h2>

              <p
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 14,
                  lineHeight: 1.7,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                }}
              >
                임상에서 마주한 어려움을 의료기기로 풀어내고자 시작한
                기업입니다. 디지털 치료기기와 재활의학이 접목된 일상제품을 함께
                개발합니다.
              </p>
            </div>

            <div
              className="company-highlight-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gap: "10px",
              }}
            >
              {COMPANY_HIGHLIGHTS.map((item) => (
                <CompanyHighlightCard
                  key={item.label}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="landing-flow"
          aria-labelledby="flow-heading"
          style={{
            padding: "var(--space-3) var(--space-4) var(--space-5)",
            background: "var(--color-surface-warm)",
            borderBottom: "1px solid var(--color-border-light)",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto var(--space-3) auto",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--color-primary-dark)",
                marginBottom: "var(--space-2)",
              }}
            >
              Home Narrative
            </div>
            <h2
              id="flow-heading"
              style={{
                fontFamily: "var(--font-kr-headline)",
                fontSize: "clamp(24px, 5.4vw, 40px)",
                fontWeight: 700,
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
                color: "var(--color-text-primary)",
                margin: "0 0 6px 0",
              }}
            >
           DTx와 다양한 재활관련 제품을 개발합니다
            </h2>
          </div>

          <div
            className="narrative-card-grid"
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gap: "var(--space-4)",
            }}
          >
            <BannerCard
              href="/dtx"
              label="Track 1 · 재활분야 디지털 치료기기"
              status="개발 중"
              headline="아이올쏘 — 영유아 사경재활 DTx"
              body="영유아 사경의 재활을 돕는 디지털 치료기기입니다. 병원 치료와 함께, 가정에서도 보호자가 아이의 재활을 이어갈 수 있도록 개발하고 있습니다."
              cta="아이올쏘 자세히 보기"
              icon={<Brain size={30} />}
              bgColor="var(--color-primary-subtle)"
              accentColor="var(--color-primary)"
            />

            <BannerCard
              href="/products#product-ibrain"
              label="Track 2 · 재활의학이 접목된 일상제품들"
              status="판매 중"
              headline="아이브레인 — 영유아 매트리스"
              body="재활의학과 전문의가 직접 설계한 영유아 매트리스입니다. 편안한 수면과 두상 관리를 함께 고려해 만들었으며, 가톨릭대학교 인천성모병원에서 임상시험도 진행하고 있습니다."
              cta="아이브레인 자세히 보기"
              icon={<Package size={30} />}
              bgColor="var(--color-accent-subtle)"
              accentColor="var(--color-accent-dark)"
            />

            <BannerCard
              href="/brand/about"
              label="About AiBrio"
              status="회사 소개"
              headline="임상 전문의 주도의 의료기기 개발"
              body="재활의학과 전문의가 임상 현장에서 마주한 어려움을 풀어내고자 시작한 기업입니다. 의학적 근거와 임상 경험을 바탕으로 제품을 만듭니다."
              cta="회사 소개 보기"
              icon={<Stethoscope size={30} />}
              bgColor="var(--color-surface)"
              accentColor="var(--color-primary-dark)"
            />
          </div>
        </section>
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection="landing"
        currentPath="/"
        footerRef={footerRef}
      />

      <style>{`
        .landing-hero-title {
          font-size: 36px;
        }

        @media (min-width: 768px) {
          .landing-hero-title {
            font-size: 56px;
          }

          .landing-hero-section {
            padding:
              calc(var(--header-height-desktop) + var(--space-6))
              var(--space-5)
              var(--space-7) !important;
          }

          .landing-hero-shell {
            gap: var(--space-5) !important;
          }

          .landing-track-pills {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }

          .landing-company-section {
            padding: var(--space-5) var(--space-4) var(--space-6) !important;
          }

          .company-highlight-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
        }

        @media (min-width: 960px) {
          .company-intro-grid {
            grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr) !important;
          }

          .company-highlight-grid {
            grid-template-columns: 1fr !important;
            align-self: stretch;
          }

          .narrative-card-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </div>
  );
}

function TrackPill({
  icon,
  label,
  description,
}: {
  icon: ReactNode;
  label: string;
  description: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 16px",
        background: "rgba(255, 255, 255, 0.78)",
        borderRadius: "16px",
        border: "1px solid rgba(45, 106, 79, 0.12)",
        boxShadow: "var(--shadow-sm)",
        backdropFilter: "blur(8px)",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          borderRadius: "14px",
          background: "var(--color-surface)",
          color: "var(--color-primary)",
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <div>
        <div
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 15,
            fontWeight: 700,
            color: "var(--color-text-primary)",
            marginBottom: 2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 13,
            lineHeight: 1.6,
            color: "var(--color-text-muted)",
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
}

function CompanyHighlightCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        padding: "12px 10px",
        background: "var(--color-surface)",
        borderRadius: "14px",
        border: "1px solid var(--color-border-light)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--color-primary-dark)",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 12,
          lineHeight: 1.45,
          color: "var(--color-text-secondary)",
          margin: 0,
        }}
      >
        {value}
      </p>
    </div>
  );
}

function BannerCard({
  href,
  label,
  status,
  headline,
  body,
  cta,
  icon,
  bgColor,
  accentColor,
}: {
  href: string;
  label: string;
  status: string;
  headline: string;
  body: string;
  cta: string;
  icon: ReactNode;
  bgColor: string;
  accentColor: string;
}) {
  return (
    <a
      href={href}
      className="landing-branch-card gc-focus"
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100%",
        padding: "clamp(20px, 5vw, var(--space-5))",
        background: bgColor,
        borderRadius: "22px",
        border: "1px solid rgba(45, 106, 79, 0.16)",
        textDecoration: "none",
        boxShadow: "var(--shadow-lg)",
        transition: "transform 200ms ease-out, box-shadow 200ms ease-out, border-color 200ms ease-out",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)";
        (e.currentTarget as HTMLElement).style.borderColor = accentColor;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-lg)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(45, 106, 79, 0.16)";
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "var(--space-3)",
          marginBottom: "var(--space-3)",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "clamp(48px, 12vw, 56px)",
            height: "clamp(48px, 12vw, 56px)",
            borderRadius: "18px",
            background: "rgba(255, 255, 255, 0.84)",
            color: accentColor,
            boxShadow: "var(--shadow-sm)",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>

        <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", justifyContent: "flex-end" }}>
          <StatusPill label={status} tone="neutral" />
        </div>
      </div>

      <div
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--color-text-muted)",
          marginBottom: "var(--space-2)",
        }}
      >
        {label}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-kr-headline)",
          fontSize: "clamp(22px, 5vw, 32px)",
          fontWeight: 700,
          lineHeight: 1.35,
          letterSpacing: "-0.02em",
          color: "var(--color-text-primary)",
          margin: "0 0 var(--space-3) 0",
        }}
      >
        {headline}
      </h3>

      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.8,
          color: "var(--color-text-secondary)",
          margin: "0 0 var(--space-4) 0",
        }}
      >
        {body}
      </p>

      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          marginTop: "auto",
          padding: "10px 14px",
          width: "fit-content",
          borderRadius: "var(--radius-full)",
          background: "rgba(255, 255, 255, 0.72)",
          fontFamily: "var(--font-kr-body)",
          fontSize: 16,
          fontWeight: 700,
          color: accentColor,
        }}
      >
        {cta}
        <ArrowRight size={18} />
      </span>
    </a>
  );
}

function StatusPill({
  icon,
  label,
  tone,
}: {
  icon?: ReactNode;
  label: string;
  tone: "primary" | "accent" | "neutral";
}) {
  const toneStyles = {
    primary: {
      background: "rgba(45, 106, 79, 0.10)",
      color: "var(--color-primary-dark)",
      border: "1px solid rgba(45, 106, 79, 0.16)",
    },
    accent: {
      background: "rgba(221, 161, 94, 0.14)",
      color: "var(--color-accent-dark)",
      border: "1px solid rgba(188, 138, 95, 0.16)",
    },
    neutral: {
      background: "rgba(255, 255, 255, 0.78)",
      color: "var(--color-text-muted)",
      border: "1px solid rgba(0, 0, 0, 0.06)",
    },
  }[tone];

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "7px 12px",
        borderRadius: "var(--radius-full)",
        fontFamily: "var(--font-kr-body)",
        fontSize: 12,
        fontWeight: 700,
        ...toneStyles,
      }}
    >
      {icon}
      {label}
    </span>
  );
}
