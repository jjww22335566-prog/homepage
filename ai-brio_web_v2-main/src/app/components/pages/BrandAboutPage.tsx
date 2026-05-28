import {
  ArrowRight,
  Brain,
  Building2,
  Clock,
  FileText,
  FlaskConical,
  Heart,
  Lightbulb,
  MapPin,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Wallet,
} from "lucide-react";
import ceoImage from "../../../imports/대표자_이미지.png";
import { BrandLinkButton, BrandPageLayout, BrandSection } from "./BrandPageLayout";

const HERO_POINTS = [
  {
    label: "설립",
    value: "2025년 9월, 가톨릭대 인천성모병원 교원창업",
  },
  {
    label: "본사",
    value: "경기 성남시 분당구 판교 경기스타트업캠퍼스",
  },
  {
    label: "사업 구성",
    value: "디지털 치료기기 (DTx) + 재활분야 생활용품의 2-Track",
  },
] as const;

const MISSION_VALUES = [
  "의학적 근거에 기반한 제품 설계",
  "임상의사가 추천할 수 있는 치료 솔루션",
  "사용자가 정말 원해서 쓰고 싶은 경험",
  "모두에게 유익하고 지속가능한 가치",
];

const MOTIVATION_ITEMS = [
  {
    icon: <Clock size={18} aria-hidden="true" />,
    metric: "2~4개월",
    title: "대기 시간 장기화",
  },
  {
    icon: <Stethoscope size={18} aria-hidden="true" />,
    metric: "주 1회 미만",
    title: "치료 빈도 제약",

  },
  {
    icon: <Wallet size={18} aria-hidden="true" />,
    metric: "회당 5만원+",
    title: "경제적 부담",
  },
  {
    icon: <MapPin size={18} aria-hidden="true" />,
    metric: "수도권 편중",
    title: "지역 격차 심화",
  },
] as const;

const FOUNDER_POINTS = [
  {
    icon: <Stethoscope size={18} aria-hidden="true" />,
    title: "재활의학과 전문의 이자 교수 창업자",
   
  },
  {
    icon: <Microscope size={18} aria-hidden="true" />,
    title: "소아·호흡재활 분과",
    body: "소아재활, 호흡재활, 중환자재활을 전문 분과로 진료하며, 임상에서 마주한 미충족 수요를 해결하고자 합니다.",
  },

] as const;

const FOUNDER_EDUCATION = [
  { period: "2022~", item: "가톨릭대학교 인천성모병원 조교수(의학박사)" },
] as const;

const RESEARCH_SUMMARIES = [
  {
    icon: <FileText size={18} aria-hidden="true" />,
    metric: "20편+",
    title: "SCI급 논문",
    
  },
  {
    icon: <FlaskConical size={18} aria-hidden="true" />,
    metric: "10건+",
    title: "전향적 임상연구",
    body: "한국연구재단 등  R&D 연구개발 경험을 보유합니다.",
  },
  {
    icon: <ShieldCheck size={18} aria-hidden="true" />,
    metric: "6건",
    title: "특허 출원",
    
  },
  
] as const;

const TEAM_FUNCTIONS = [
  {
    area: "Clinical",
    title: "임상의",
    duty: "재활의학과 전문의 기반 임상 설계, 근거 중심 치료 콘텐츠 및 프로토콜 개발",
    icon: <Stethoscope size={18} aria-hidden="true" />,
  },
  {
    area: "Regulatory Affairs",
    title: "RA · 인허가",
    duty: "인허가 전략 수립 및 MFDS 대응, QMS·GMP 문서 관리 및 임상시험 설계",
    icon: <ShieldCheck size={18} aria-hidden="true" />,
  },
  {
    area: "Development",
    title: "개발팀",
    duty: "AI 알고리즘 및 앱 개발, IEC 62304 기반 SW·클라우드 시스템 구축",
    icon: <Brain size={18} aria-hidden="true" />,
  },
  {
    area: "Operations & PR",
    title: "사무 · 홍보팀",
    duty: "경영 기획 및 재무 관리, 마케팅·브랜딩·정부과제 기획",
    icon: <Building2 size={18} aria-hidden="true" />,
  },
] as const;



export function BrandAboutPage() {
  return (
    <BrandPageLayout
      currentPath="/brand/about"
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "회사소개" },
      ]}
    >
      <section
        aria-labelledby="brand-about-hero-heading"
        style={{
          padding: "var(--space-5) var(--space-4) var(--space-6)",
          background:
            "radial-gradient(circle at top left, rgba(45, 106, 79, 0.15) 0%, rgba(45, 106, 79, 0) 34%), radial-gradient(circle at top right, rgba(221, 161, 94, 0.16) 0%, rgba(221, 161, 94, 0) 36%), linear-gradient(180deg, #f4f0e7 0%, var(--color-bg) 100%)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        <div
          className="brand-shell brand-about-hero-grid"
          style={{ display: "grid", gap: "var(--space-4)", alignItems: "stretch" }}
        >
          <div style={{ display: "grid", gap: "var(--space-4)", alignContent: "start" }}>
            <span className="brand-eyebrow">Brand About</span>

            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <h1
                id="brand-about-hero-heading"
                className="brand-title"
                style={{
                  fontSize: "clamp(34px, 8vw, 58px)",
                  lineHeight: 1.16,
                  letterSpacing: "-0.035em",
                  maxWidth: 720,
                }}
              >
                임상 전문의가 직접 만드는
                <br />
                소아재활 디지털 치료기기
              </h1>

              <p
                className="brand-copy"
                style={{ fontSize: "clamp(16px, 3.6vw, 19px)", maxWidth: 700 }}
              >
                아이브리오(AiBrio)는 재활의학과 전문의가 임상 현장에서 마주한
                미충족 수요를 해결하기 위해 설립한 디지털 치료기기 기업입니다.
                의학적 근거에 기반한 제품 설계와 임상의사 주도의 개발 모델로,
                실제 환자와 의료진 모두에게 잘 쓰이는 솔루션을 만듭니다.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span className="brand-chip">국내 소아재활 DTx 분야 유일 의사·교수 창업</span>
              <span className="brand-chip">2025.09 법인 설립</span>
            </div>

            <div className="brand-link-row">
              <BrandLinkButton href="#about-mission" variant="primary">
                브랜드 비전 보기
                <ArrowRight size={16} aria-hidden="true" />
              </BrandLinkButton>
              <BrandLinkButton href="#founder-summary" variant="secondary">
                대표자 소개 보기
              </BrandLinkButton>
            </div>
          </div>

          <aside className="brand-card brand-card--accent" aria-label="회사소개 요약">
            <div style={{ display: "grid", gap: 12 }}>
              {HERO_POINTS.map((point) => (
                <div
                  key={point.label}
                  style={{
                    display: "grid",
                    gap: 6,
                    paddingBottom: 12,
                    borderBottom: "1px solid rgba(45, 106, 79, 0.12)",
                  }}
                >
                  <span className="brand-eyebrow" style={{ fontSize: 10 }}>
                    {point.label}
                  </span>
                  <p
                    className="brand-copy"
                    style={{ fontSize: 15, color: "var(--color-text-primary)" }}
                  >
                    {point.value}
                  </p>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(255, 255, 255, 0.88)",
                border: "1px solid rgba(45, 106, 79, 0.14)",
              }}
            >
              <p
                className="brand-note"
                style={{ color: "var(--color-text-secondary)", fontSize: 14 }}
              >
                대표이사는 가톨릭대 인천성모병원 재활의학과 조교수로,
                10년 이상의 임상 경력과
                SCI 20편 이상의 연구 성과를 보유하고 있습니다.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <BrandSection
        sectionId="about-mission"
        eyebrow="Brand Vision"
        title="AiBrio = AI + brio (bright)"
        background="var(--color-bg)"
      >
        <div className="brand-grid-2" style={{ alignItems: "stretch" }}>
          <article className="brand-card">
            <span className="brand-eyebrow">Why AiBrio</span>
            <p
              className="brand-copy"
              style={{
                fontSize: "clamp(20px, 4vw, 28px)",
                lineHeight: 1.6,
                color: "var(--color-text-primary)",
              }}
            >
              AI를 활용한 디지털 치료기기로
              <br />
              아이들의 빛나는 미래를 엽니다.
            </p>
            <p className="brand-copy">
              아이브리오는 AI 기술 기반의 디지털 치료기기를 개발하고, 아이(Ai)들을
              위한 제품을 만들어 빛나는(Bright) 미래를 열어나가는 똑똑하고 참신한
              기업을 지향합니다. 재활의학과 관점에서 다양한 질환을 관리·치료할 수
              있는 제품과 의료기기 개발이 핵심 미션입니다.
            </p>
            <div style={{ display: "grid", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Lightbulb size={18} aria-hidden="true" color="var(--color-primary-dark)" />
                <span className="brand-copy" style={{ fontSize: 15, color: "var(--color-text-primary)" }}>
                  <strong>AI</strong> 기반 디지털 치료기기 개발
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Heart size={18} aria-hidden="true" color="var(--color-primary-dark)" />
                <span className="brand-copy" style={{ fontSize: 15, color: "var(--color-text-primary)" }}>
                  <strong>Ai (아이)</strong>들을 위한 제품
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Sparkles size={18} aria-hidden="true" color="var(--color-primary-dark)" />
                <span className="brand-copy" style={{ fontSize: 15, color: "var(--color-text-primary)" }}>
                  빛나는 <strong>(Bright)</strong> 미래
                </span>
              </div>
            </div>
          </article>

          <article className="brand-card brand-card--muted">
            <span className="brand-eyebrow">Core Values</span>
            <h3
              className="brand-title"
              style={{ fontSize: 24, lineHeight: 1.35, letterSpacing: "-0.02em" }}
            >
              우리가 추구하는 가치
            </h3>
            <p className="brand-copy">
              다양한 질환에 대한 재활의학과 관점에서 관리·치료할 수 있는 제품과
              의료기기를 개발합니다. 모든 제품 설계의 출발점은 다음의 네 가지
              원칙입니다.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {MISSION_VALUES.map((value) => (
                <span key={value} className="brand-chip">
                  {value}
                </span>
              ))}
            </div>
          </article>
        </div>
      </BrandSection>

      <BrandSection
        sectionId="motivation"
        eyebrow="Why We Started"
        title="아동재활의 골든타임, 더 이상 놓칠 수 없습니다"
        background="linear-gradient(180deg, rgba(232, 240, 235, 0.42) 0%, rgba(253, 252, 248, 0.96) 100%)"
        borderTop
      >
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <p className="brand-copy" style={{ maxWidth: 840 }}>
            전국 의료기관의 약 1%에 불과한 아동재활 병원, 평균 2~4개월의 초진
            대기 시간, 권장에 못 미치는 치료 빈도와 가정의 경제적 부담—
            아이브리오는 이러한 임상 현장의 구조적 문제를 디지털 치료기기로
            풀어내고자 합니다.
          </p>

          <div className="brand-grid-2 brand-motivation-grid">
            {MOTIVATION_ITEMS.map((item) => (
              <article key={item.title} className="brand-card">
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      background: "var(--color-primary-subtle)",
                      color: "var(--color-primary-dark)",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    className="brand-title"
                    style={{
                      fontSize: 22,
                      lineHeight: 1.3,
                      letterSpacing: "-0.02em",
                      color: "var(--color-primary-dark)",
                    }}
                  >
                    {item.metric}
                  </span>
                </div>
                <h3
                  className="brand-title"
                  style={{ fontSize: 18, lineHeight: 1.45, letterSpacing: "-0.01em" }}
                >
                  {item.title}
                </h3>
                {"body" in item && item.body ? (
                  <p className="brand-copy" style={{ fontSize: 14 }}>
                    {item.body}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </BrandSection>

      <BrandSection
        sectionId="founder-summary"
        eyebrow="Founder"
        title="국내 소아재활 DTx 분야 유일한 의사·교수 창업자"
        background="var(--color-surface)"
        borderTop
      >
        <div className="brand-grid-2 brand-about-founder-grid" style={{ alignItems: "start" }}>
          <article
            className="brand-card"
            style={{
              gap: "var(--space-4)",
              justifyItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 140,
                height: 140,
                borderRadius: "50%",
                overflow: "hidden",
                border: "4px solid rgba(255, 255, 255, 0.95)",
                boxShadow: "var(--shadow-lg)",
                background: "var(--color-surface)",
              }}
            >
              <img
                src={ceoImage}
                alt="아이브리오 김재원 대표 프로필 사진"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "grid", gap: 8 }}>
              <h3
                className="brand-title"
                style={{ fontSize: 28, lineHeight: 1.3, letterSpacing: "-0.02em" }}
              >
                김재원 대표
              </h3>
              <p className="brand-copy" style={{ color: "var(--color-text-primary)", fontWeight: 600 }}>
                의학박사 · 재활의학과 전문의
              </p>
              <p className="brand-copy" style={{ fontSize: 14 }}>
                가톨릭대학교 인천성모병원
                <br />
                재활의학과 조교수
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
                <span className="brand-chip">소아재활</span>
                <span className="brand-chip">호흡재활</span>
                <span className="brand-chip">중환자재활</span>
              </div>
            </div>
          </article>

          <div style={{ display: "grid", gap: "var(--space-4)" }}>
            <article className="brand-card">
              <span className="brand-eyebrow">Clinical Background</span>
              <p className="brand-copy">
                재활의학과 전문의로서 임상과 연구를 함께 이어왔으며, 현장에서
                반복적으로 마주한 어려움을 디지털 치료기기와 다양한 제품들로
                해결하고자 합니다.
              </p>

              <div className="brand-grid-3">
                {FOUNDER_POINTS.map((item) => (
                  <div
                    key={item.title}
                    style={{
                      display: "grid",
                      gap: 10,
                      padding: 16,
                      borderRadius: 18,
                      background: "var(--color-surface-warm)",
                      border: "1px solid var(--color-border-light)",
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        background: "var(--color-primary-subtle)",
                        color: "var(--color-primary-dark)",
                      }}
                    >
                      {item.icon}
                    </div>
                    <h3
                      className="brand-title"
                      style={{ fontSize: 18, lineHeight: 1.45, letterSpacing: "-0.01em" }}
                    >
                      {item.title}
                    </h3>
                    {"body" in item && item.body ? (
                      <p className="brand-copy" style={{ fontSize: 14 }}>
                        {item.body}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </article>

            <article className="brand-card brand-card--muted">
              <span className="brand-eyebrow">Education & Career</span>
              <h3
                className="brand-title"
                style={{ fontSize: 20, lineHeight: 1.4, letterSpacing: "-0.015em" }}
              >
                학력 및 주요 경력
              </h3>
              <div style={{ display: "grid", gap: 10 }}>
                {FOUNDER_EDUCATION.map((edu) => (
                  <div
                    key={edu.item}
                    className="brand-about-edu-row"
                    style={{
                      display: "grid",
                      gap: 12,
                      paddingBottom: 10,
                      borderBottom: "1px dashed rgba(45, 106, 79, 0.14)",
                    }}
                  >
                    <span
                      className="brand-eyebrow"
                      style={{ fontSize: 11, color: "var(--color-primary-dark)" }}
                    >
                      {edu.period}
                    </span>
                    <p
                      className="brand-copy"
                      style={{ fontSize: 14, color: "var(--color-text-primary)" }}
                    >
                      {edu.item}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </BrandSection>

      <BrandSection
        sectionId="research-patent-summary"
        eyebrow="Research & IP"
        title="임상 현장에서 출발한 R&D 역량"
        background="linear-gradient(180deg, rgba(246, 241, 232, 0.9) 0%, rgba(255, 255, 255, 0.98) 100%)"
        borderTop
      >
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <div className="brand-grid-2 brand-motivation-grid">
            {RESEARCH_SUMMARIES.map((item) => (
              <article key={item.title} className="brand-card">
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      background: "var(--color-primary-subtle)",
                      color: "var(--color-primary-dark)",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <span
                    className="brand-title"
                    style={{
                      fontSize: 28,
                      lineHeight: 1.2,
                      letterSpacing: "-0.025em",
                      color: "var(--color-primary-dark)",
                    }}
                  >
                    {item.metric}
                  </span>
                </div>
                <h3
                  className="brand-title"
                  style={{ fontSize: 20, lineHeight: 1.4, letterSpacing: "-0.015em" }}
                >
                  {item.title}
                </h3>
                {"body" in item && item.body ? (
                  <p className="brand-copy" style={{ fontSize: 14 }}>
                    {item.body}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </BrandSection>

      <BrandSection
        sectionId="team-summary"
        eyebrow="Team"
        title="임상·인허가·개발이 함께 모인 팀"
        background="var(--color-bg)"
        borderTop
      >
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <p className="brand-copy" style={{ maxWidth: 840 }}>
            아이브리오는 의료기기 개발에 필수적인 임상, 규제과학(RA), 개발,
            경영·운영의 4개팀으로 구성되어있습니다.
          </p>

          <div className="brand-team-grid">
            {TEAM_FUNCTIONS.map((team) => (
              <article key={team.title} className="brand-card">
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      background: "var(--color-primary-subtle)",
                      color: "var(--color-primary-dark)",
                      flexShrink: 0,
                    }}
                  >
                    {team.icon}
                  </div>
                  <span className="brand-eyebrow">{team.area}</span>
                </div>
                <h3
                  className="brand-title"
                  style={{ fontSize: 22, lineHeight: 1.3, letterSpacing: "-0.02em" }}
                >
                  {team.title}
                </h3>
                <p className="brand-copy" style={{ fontSize: 14 }}>
                  {team.duty}
                </p>
              </article>
            ))}
          </div>

        </div>
      </BrandSection>

      <BrandSection
        sectionId="partnership-cta"
        eyebrow="Partnership"
        title="공동연구·기술도입 문의를 환영합니다"
        background="linear-gradient(180deg, rgba(232, 240, 235, 0.42) 0%, var(--color-bg) 100%)"
        borderTop
      >
        <article className="brand-card brand-card--accent">
          <div className="brand-grid-2" style={{ alignItems: "center" }}>
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Building2 size={18} aria-hidden="true" color="var(--color-primary-dark)" />
                <span className="brand-chip">DTx Partnership</span>
              </div>
              <p className="brand-copy">
                의료기관 도입, 다기관 임상시험 협력, 디지털 치료기기 기술도입·
                공동연구 등 파트너십 문의는 별도 경로로 안내드립니다. 일반
                제품 문의는 일반 문의 경로를 이용해 주세요.
              </p>

              <div
                style={{
                  display: "grid",
                  gap: 4,
                  padding: "14px 16px",
                  borderRadius: 14,
                  background: "rgba(255, 255, 255, 0.85)",
                  border: "1px solid rgba(45, 106, 79, 0.14)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <MapPin size={14} aria-hidden="true" color="var(--color-primary-dark)" />
                  <span
                    className="brand-eyebrow"
                    style={{ fontSize: 11 }}
                  >
                    본사
                  </span>
                </div>
                <p
                  className="brand-copy"
                  style={{ fontSize: 14, color: "var(--color-text-primary)" }}
                >
                  경기도 성남시 분당구 판교로 289번길 20, 2동 3층
                  <br />
                  경기스타트업캠퍼스 (삼평동, 판교테크노밸리 스타트업캠퍼스)
                </p>
              </div>
            </div>

            <div className="brand-link-row" style={{ justifyContent: "flex-start" }}>
              <BrandLinkButton href="/contact?topic=professional" variant="primary">
                DTx 제휴 문의
                <ArrowRight size={16} aria-hidden="true" />
              </BrandLinkButton>
              <BrandLinkButton href="/contact" variant="secondary">
                일반 문의
              </BrandLinkButton>
            </div>
          </div>
        </article>
      </BrandSection>

      <style>{`
        .brand-about-hero-grid,
        .brand-about-founder-grid {
          grid-template-columns: 1fr;
        }

        .brand-motivation-grid {
          grid-template-columns: 1fr;
        }

        .brand-team-grid {
          display: grid;
          gap: var(--space-3);
          grid-template-columns: 1fr;
        }

        .brand-about-edu-row {
          grid-template-columns: 1fr;
        }

        @media (min-width: 768px) {
          .brand-motivation-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .brand-team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .brand-about-edu-row {
            grid-template-columns: 120px minmax(0, 1fr);
            align-items: baseline;
          }
        }

        @media (min-width: 900px) {
          .brand-about-hero-grid {
            grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.9fr);
          }

          .brand-about-founder-grid {
            grid-template-columns: minmax(320px, 0.7fr) minmax(0, 1.3fr);
          }
        }

        @media (min-width: 1024px) {
          .brand-team-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
      `}</style>
    </BrandPageLayout>
  );
}
