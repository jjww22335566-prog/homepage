import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  FileText,
  FlaskConical,
  FolderOpen,
  Microscope,
  Shield,
} from "lucide-react";
import { GlobalHeader } from "../global/GlobalHeader";
import { GlobalFooter } from "../global/GlobalFooter";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { SectionSubNav } from "../global/SectionSubNav";
import { DTX_NAV_ITEMS } from "../../../site/navigation";

const HERO_STATUS_ITEMS = [
  {
    title: "아이올쏘 (AiOrtho)",
    status: "개발 중",
    href: "/dtx#dtx-torticollis",
    note: "영유아 사경재활을 돕는 디지털 치료기기입니다. 보호자가 가정에서 활용할 수 있는 AIOrtho 앱과 함께 개발하고 있습니다.",
  },
] as const;

const DTX_SCROLL_SECTIONS = [
  {
    anchorId: "dtx-torticollis",
    title: "사경재활 DTx",
    category: "영유아 사경성 사두증·단두증 관련",
    status: "개발 중",
    secondaryHref: "/dtx#dtx-torticollis-aiortho",
    secondaryLabel: "AIOrtho 앱 흐름 보기",
    body: "사경재활 문제의식, 보호자 관찰, 자세 인식, 촬영·기록, 피드백 흐름을 개요 페이지 안에서 먼저 연결합니다. 별도 상세 페이지로 보내지 않고 이 스크롤 섹션 안에서 현재 공개 가능한 내용을 충분히 읽게 합니다.",
    details: [
      {
        label: "문제 맥락",
        body: "영유아 사경성 사두증·단두증 관련 관찰 흐름을 다룹니다. 보호자가 아이의 자세와 변화 기록을 이해하기 쉽게 남기는 방향을 우선 설명합니다.",
      },
      {
        label: "AIOrtho 연결",
        body: "앱은 촬영·기록과 상태 확인을 돕는 보조 흐름으로 소개합니다. 의료 판단이나 치료 결과를 대신하는 표현은 사용하지 않습니다.",
      },
      {
        label: "공개 범위",
        body: "개발 중 상태, 보호자 기록 흐름, 병원·기관 협력 가능성을 분리해 보여주며 임상·허가 완료처럼 읽히는 문장은 배제합니다.",
      },
    ],
    notice: "치료·교정 결과를 단정하지 않고 개발 상태와 공개 가능한 흐름만 안내",
  },
] as const;

const TRUST_ITEMS = [
  {
    icon: <Building2 size={18} aria-hidden="true" />,
    title: "전문의의 문제의식",
    body: "대표자 배경과 현장 경험에서 출발한 문제의식을 바탕으로 방향을 정리합니다.",
  },
  {
    icon: <Microscope size={18} aria-hidden="true" />,
    title: "연구 진행",
    body: "공개 가능한 범위의 연구·개발 현황을 안내합니다.",
  },
  {
    icon: <FileText size={18} aria-hidden="true" />,
    title: "특허·실적",
    body: "상세 번호와 내역은 공개 가능한 범위 확정 후 안내합니다.",
  },
] as const;

export function DtxLandingPage({
  initialAnchor,
  currentPath = "/dtx",
}: {
  initialAnchor?: string;
  currentPath?: string;
} = {}) {
  const footerRef = useRef<HTMLElement>(null);
  const subNavAnchor =
    initialAnchor === "dtx-torticollis-aiortho" ? "dtx-torticollis" : initialAnchor;
  const subNavCurrentPath = subNavAnchor ? `/dtx#${subNavAnchor}` : "/dtx";

  useInitialAnchorFocus(initialAnchor);

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      <GlobalHeader currentSection="dtx" currentPath={currentPath} />
      <SectionSubNav
        section="dtx"
        currentPath={subNavCurrentPath}
        items={DTX_NAV_ITEMS}
      />

      <main id="main-content" role="main">
        <section
          aria-labelledby="dtx-hero-heading"
          style={{
            padding: "var(--space-5) var(--space-4) var(--space-6)",
            background:
              "radial-gradient(circle at top left, rgba(45, 106, 79, 0.14) 0%, rgba(45, 106, 79, 0) 34%), radial-gradient(circle at top right, rgba(221, 161, 94, 0.16) 0%, rgba(221, 161, 94, 0) 36%), linear-gradient(180deg, #f4f0e7 0%, var(--color-bg) 100%)",
            borderBottom: "1px solid var(--color-border-light)",
          }}
        >
          <div
            className="dtx-shell dtx-hero-grid"
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gap: "var(--space-4)",
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                display: "grid",
                gap: "var(--space-4)",
                alignContent: "start",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  width: "fit-content",
                  gap: 8,
                  padding: "8px 14px",
                  borderRadius: "var(--radius-full)",
                  border: "1px solid rgba(45, 106, 79, 0.14)",
                  background: "rgba(255, 255, 255, 0.82)",
                  boxShadow: "var(--shadow-sm)",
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
                  DTx Section
                </span>
              </div>

              <div>
                <h1
                  id="dtx-hero-heading"
                  className="dtx-hero-title"
                  style={{
                    fontFamily: "var(--font-kr-headline)",
                    lineHeight: 1.18,
                    letterSpacing: 0,
                    margin: "0 0 var(--space-3) 0",
                    color: "var(--color-text-primary)",
                    maxWidth: 700,
                  }}
                >
                  <span>공개 가능한 범위의</span>{" "}
                  <br aria-hidden="true" />
                  <span>재활 DTx 정보를 먼저 안내합니다</span>
                </h1>

                <p
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: "clamp(16px, 3.6vw, 19px)",
                    lineHeight: 1.82,
                    color: "var(--color-text-secondary)",
                    margin: 0,
                    maxWidth: 680,
                  }}
                >
                  AiBrio는 재활용 AI 기반 디지털 치료기기를 연구·개발합니다.
                  보호자도 살펴볼 수 있지만 이 페이지는 병원·기관·연구 파트너가
                  상태와 공개 범위를 먼저 파악하도록 설계했습니다.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "var(--space-3)",
                }}
              >
                <HeroNotice
                  title="공개 범위"
                  body="효능, 임상 결과, 허가 완료처럼 읽히는 표현은 여기서 다루지 않습니다. 각 상세 페이지와 문의 경로에서도 공개 가능한 범위만 안내합니다."
                />
                <HeroNotice
                  title="문의 우선 경로"
                  body="기술도입, 공동연구, 자료 요청은 전문 분야 문의로 접수합니다. 제품 사용·구매 등 일반 문의는 별도 경로로 안내드립니다."
                />
              </div>

              <div
                className="dtx-hero-actions"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <LinkButton href="/contact?topic=professional" variant="primary">
                  기술도입·제휴 문의
                  <ArrowRight size={16} aria-hidden="true" />
                </LinkButton>
                <LinkButton href="/dtx#dtx-resources" variant="secondary">
                  자료실 보기
                </LinkButton>
              </div>
            </div>

            <aside
              aria-label="현재 공개 상태"
              style={{
                padding: "var(--space-4)",
                borderRadius: "var(--radius-xl)",
                background: "rgba(255, 255, 255, 0.84)",
                border: "1px solid rgba(45, 106, 79, 0.14)",
                boxShadow: "var(--shadow-lg)",
                display: "grid",
                gap: "var(--space-3)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 0,
                    textTransform: "uppercase",
                    color: "var(--color-primary-dark)",
                    margin: "0 0 var(--space-2) 0",
                  }}
                >
                  Status First
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-kr-headline)",
                    fontSize: "clamp(24px, 4vw, 32px)",
                    lineHeight: 1.32,
                    letterSpacing: 0,
                    color: "var(--color-text-primary)",
                    margin: 0,
                  }}
                >
                  첫 화면에서 현재 상태를
                  <br />
                  바로 확인할 수 있습니다
                </h2>
              </div>

              <div
                style={{
                  display: "grid",
                  gap: "12px",
                }}
              >
                {HERO_STATUS_ITEMS.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="dtx-status-link gc-focus"
                    style={{
                      display: "grid",
                      gap: 10,
                      padding: "16px",
                      borderRadius: "18px",
                      background: "var(--color-surface)",
                      border: "1px solid var(--color-border-light)",
                      textDecoration: "none",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "var(--space-2)",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-kr-body)",
                          fontSize: 15,
                          fontWeight: 700,
                          color: "var(--color-text-primary)",
                        }}
                      >
                        {item.title}
                      </span>
                      <StatusBadge>{item.status}</StatusBadge>
                    </div>
                    <p
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: "var(--color-text-secondary)",
                        margin: 0,
                      }}
                    >
                      {item.note}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--color-primary-dark)",
                      }}
                    >
                      공개 가능한 범위에서 보기
                      <ArrowRight size={14} aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <SectionShell
          sectionId="dtx-overview"
          title="AiBrio의 DTx는?"
          eyebrow="Overview"
          background="var(--color-bg)"
        >
          <div
            className="dtx-overview-grid"
            style={{
              display: "grid",
              gap: "var(--space-4)",
              alignItems: "start",
            }}
          >
            <div
              style={{
                padding: "var(--space-4)",
                borderRadius: "20px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 16,
                  lineHeight: 1.85,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                }}
              >
                아이올쏘는 영유아 사경재활을 위한 디지털 치료기기입니다.
                병원에서 받는 치료와 더불어, 가정에서도 보호자가 아동의
                재활치료를 할 수 있도록 돕는 것을 목표로 합니다.
              </p>
            </div>

            <div
              style={{
                padding: "var(--space-4)",
                borderRadius: "20px",
                background: "var(--color-surface-warm)",
                border: "1px solid var(--color-border-light)",
                display: "grid",
                gap: "var(--space-2)",
              }}
            >
              <InfoRow
                label="보호자 안내"
                value="공개 가능한 범위의 기술 소개와 자료를 먼저 살펴볼 수 있습니다."
              />
              <InfoRow
                label="협력 문의"
                value="세부 협력 문의는 병원·기관 담당자용 전문 분야 문의로 접수합니다."
              />
              <InfoRow
                label="운영 원칙"
                value="status-first, scope-limited 원칙으로만 소개합니다."
              />
            </div>
          </div>
        </SectionShell>

        <SectionShell
          sectionId="product-cards-heading"
          title="아이올쏘 (AiOrtho) — 영유아 사경재활 디지털 치료기기"
          eyebrow="Product Overview"
          background="var(--color-surface)"
          borderTop
        >
          <div
            className="dtx-product-grid"
            style={{
              display: "grid",
              gap: "var(--space-4)",
            }}
          >
            {DTX_SCROLL_SECTIONS.map((card) => (
              <article
                key={card.title}
                id={card.anchorId}
                className="dtx-summary-card aibrio-scroll-anchor"
                style={{
                  display: "grid",
                  gap: "var(--space-3)",
                  padding: "var(--space-4)",
                  borderRadius: "var(--radius-xl)",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border-light)",
                  boxShadow: "var(--shadow-md)",
                  minHeight: "100%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: "var(--space-3)",
                    flexWrap: "wrap",
                  }}
                >
                  <div
                    style={{
                      display: "grid",
                      gap: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: 0,
                        textTransform: "uppercase",
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {card.category}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-kr-headline)",
                        fontSize: "clamp(24px, 5vw, 32px)",
                        lineHeight: 1.3,
                        letterSpacing: 0,
                        margin: 0,
                        color: "var(--color-text-primary)",
                      }}
                    >
                      {card.title}
                    </h3>
                  </div>

                  <StatusBadge>{card.status}</StatusBadge>
                </div>

                <p
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 15,
                    lineHeight: 1.8,
                    color: "var(--color-text-secondary)",
                    margin: 0,
                  }}
                >
                  {card.body}
                </p>

                <div
                  className="dtx-summary-grid"
                  style={{
                    display: "grid",
                    gap: "12px",
                  }}
                >
                  {card.details.map((detail) => (
                    <div
                      key={detail.label}
                      style={{
                        padding: "14px 16px",
                        borderRadius: "16px",
                        background: "rgba(255, 255, 255, 0.82)",
                        border: "1px solid var(--color-border-light)",
                        display: "grid",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-kr-body)",
                          fontSize: 13,
                          fontWeight: 700,
                          lineHeight: 1.4,
                          color: "var(--color-text-primary)",
                        }}
                      >
                        {detail.label}
                      </span>
                      <p
                        style={{
                          margin: 0,
                          fontFamily: "var(--font-kr-body)",
                          fontSize: 14,
                          lineHeight: 1.72,
                          color: "var(--color-text-secondary)",
                        }}
                      >
                        {detail.body}
                      </p>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "16px",
                    background: "var(--color-primary-subtle)",
                    border: "1px solid rgba(45, 106, 79, 0.1)",
                    display: "grid",
                    gap: 6,
                  }}
                >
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
                    공개 범위
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-kr-body)",
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                  {card.notice}
                  </span>
                </div>

                {card.anchorId === "dtx-torticollis" ? (
                  <div
                    id="dtx-torticollis-aiortho"
                    className="aibrio-scroll-anchor"
                    style={{
                      display: "grid",
                      gap: 10,
                      padding: "16px",
                      borderRadius: "18px",
                      background: "rgba(232, 240, 235, 0.58)",
                      border: "1px solid rgba(45, 106, 79, 0.14)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: 0,
                        textTransform: "uppercase",
                        color: "var(--color-primary-dark)",
                      }}
                    >
                      Nested subsection
                    </span>
                    <h4
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-kr-headline)",
                        fontSize: 22,
                        lineHeight: 1.35,
                        color: "var(--color-text-primary)",
                      }}
                    >
                      AIOrtho 앱은 사경재활 흐름 안에서 안내합니다
                    </h4>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 14,
                        lineHeight: 1.75,
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      AIOrtho 앱은 현재 사경재활 맥락의 보호자 관찰, 촬영·기록,
                      피드백 흐름을 돕는 도구로 소개합니다. 독립된 DTx 영역처럼
                      분리하지 않고 사경재활 설명 안에서만 다룹니다.
                    </p>
                  </div>
                ) : null}

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginTop: "auto",
                  }}
                >
                  <LinkButton href={card.secondaryHref} variant="secondary">
                    {card.secondaryLabel}
                  </LinkButton>
                </div>
              </article>
            ))}
          </div>
        </SectionShell>

        <SectionShell
          sectionId="dtx-evidence"
          title="연구·임상 및 특허 현황은 요약만 안내합니다"
          eyebrow="Research Summary"
          background="var(--color-surface)"
          borderTop
        >
          <div
            className="dtx-summary-grid"
            style={{
              display: "grid",
              gap: "var(--space-4)",
              alignItems: "stretch",
            }}
          >
            <div
              style={{
                padding: "var(--space-4)",
                borderRadius: "22px",
                background: "var(--color-surface-warm)",
                border: "1px solid var(--color-border-light)",
                display: "grid",
                gap: "var(--space-3)",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: "var(--color-primary-dark)",
                }}
              >
                <FlaskConical size={18} aria-hidden="true" />
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  공개 가능한 범위의 상태 요약
                </span>
              </div>

              <StatusLine
                label="연구 진행 상태"
                value="공개 가능한 범위 확정 후 안내"
              />
              <StatusLine
                label="임상 관련 상세"
                value="결과 해석 없이 `/evidence#evidence-clinical`에서 별도 안내"
              />
              <StatusLine label="특허·실적 자료" value="정리 중입니다" />
            </div>

            <div
              style={{
                padding: "var(--space-4)",
                borderRadius: "22px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                boxShadow: "var(--shadow-sm)",
                display: "grid",
                gap: "var(--space-3)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                }}
              >
                임상 및 연구 자료는 Evidence 페이지에서 확인하실 수 있습니다.
              </p>
              <LinkButton href="/evidence#evidence-clinical" variant="primary">
                임상 진행 상태 보기
                <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </SectionShell>

        <SectionShell
          sectionId="dtx-resources"
          title="자료실·문의는 제휴 문의로 한 단계 안에 연결합니다"
          eyebrow="자료실 요약"
          background="var(--color-bg)"
          borderTop
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
            }}
          >
            <article
              style={{
                padding: "var(--space-4)",
                borderRadius: "var(--radius-xl)",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                boxShadow: "var(--shadow-sm)",
                display: "grid",
                gap: "var(--space-3)",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  color: "var(--color-primary-dark)",
                }}
              >
                <FolderOpen size={18} aria-hidden="true" />
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  자료실
                </span>
              </div>

              <p
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: "var(--color-text-secondary)",
                  margin: 0,
                }}
              >
                소개 자료, 설명 자료, 공개 가능한 파일을 한곳에서 확인합니다.
                자료 목록은 정리 후 안내드리겠습니다.
              </p>

              <EmptyStateCard
                title="정리 중입니다"
                body="공개 가능한 범위의 자료 목록과 파일 메타데이터는 정리 후 안내합니다."
              />

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <LinkButton href="/contact?topic=professional" variant="primary">
                  필요 자료 문의
                  <ArrowRight size={16} aria-hidden="true" />
                </LinkButton>
                <LinkButton href="/contact?topic=professional" variant="secondary">
                  기술도입 문의
                </LinkButton>
              </div>
            </article>
          </div>
        </SectionShell>

        <SectionShell
          sectionId="contact-heading"
          title="병원·기관·연구 협력 관련 문의를 받습니다"
          eyebrow="Contact CTA"
          background="var(--color-surface)"
          borderTop
        >
          <article
            style={{
              padding: "clamp(24px, 4vw, 40px)",
              borderRadius: "var(--radius-xl)",
              background:
                "linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%)",
              boxShadow: "var(--shadow-lg)",
              display: "grid",
              gap: "var(--space-3)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 16,
                lineHeight: 1.8,
                color: "rgba(255, 255, 255, 0.88)",
                margin: 0,
                maxWidth: 780,
              }}
            >
              기술도입, 공동연구, 자료 요청은 기술도입·제휴 문의 페이지에서
              안내합니다. 이 경로는 병원·기관 담당자용이며 보호자도 공개 가능한
              자료를 먼저 확인한 뒤 문의할 수 있습니다.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <LinkButton href="/contact?topic=professional" variant="contrast">
                기술도입·제휴 문의
                <ArrowRight size={16} aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/contact?topic=professional" variant="ghost">
                공개 자료 먼저 보기
              </LinkButton>
            </div>
          </article>
        </SectionShell>

        <SectionShell
          sectionId="trust-heading"
          title="짧은 신뢰 요소로 페이지를 마무리합니다"
          eyebrow="Trust Strip"
          background="var(--color-bg)"
          borderTop
        >
          <div
            className="dtx-trust-grid"
            style={{
              display: "grid",
              gap: "var(--space-3)",
            }}
          >
            {TRUST_ITEMS.map((item) => (
              <article
                key={item.title}
                style={{
                  padding: "18px 20px",
                  borderRadius: "20px",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border-light)",
                  display: "grid",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 40,
                    borderRadius: "14px",
                    background: "var(--color-primary-subtle)",
                    color: "var(--color-primary-dark)",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "var(--color-text-primary)",
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 14,
                    lineHeight: 1.75,
                    color: "var(--color-text-secondary)",
                    margin: 0,
                  }}
                >
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </SectionShell>
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection="dtx"
        currentPath={currentPath}
        footerRef={footerRef}
      />

      <style>{`
        .dtx-hero-title {
          font-size: 34px;
        }

        .dtx-link-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 12px 20px;
          border-radius: var(--radius-full);
          font-family: var(--font-kr-body);
          font-size: 15px;
          font-weight: 600;
          line-height: 1;
          text-decoration: none;
          transition:
            transform var(--duration-fast) var(--ease-out),
            background var(--duration-fast) var(--ease-out),
            color var(--duration-fast) var(--ease-out),
            border-color var(--duration-fast) var(--ease-out),
            box-shadow var(--duration-fast) var(--ease-out);
        }

        .dtx-link-btn:hover {
          transform: translateY(-1px);
        }

        .dtx-link-btn--primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: var(--shadow-sm);
        }

        .dtx-link-btn--primary:hover {
          background: var(--color-primary-dark);
        }

        .dtx-link-btn--secondary {
          background: var(--color-surface);
          color: var(--color-primary-dark);
          border: 1px solid rgba(45, 106, 79, 0.14);
        }

        .dtx-link-btn--secondary:hover {
          background: var(--color-primary-subtle);
        }

        .dtx-link-btn--contrast {
          background: #ffffff;
          color: var(--color-primary-dark);
        }

        .dtx-link-btn--contrast:hover {
          background: rgba(255, 255, 255, 0.92);
        }

        .dtx-link-btn--ghost {
          background: rgba(255, 255, 255, 0.08);
          color: var(--color-text-inverse);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .dtx-link-btn--ghost:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        .dtx-status-link {
          transition:
            transform var(--duration-fast) var(--ease-out),
            box-shadow var(--duration-fast) var(--ease-out),
            border-color var(--duration-fast) var(--ease-out);
        }

        .dtx-status-link:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
          border-color: rgba(45, 106, 79, 0.16);
        }

        .dtx-summary-card {
          box-shadow: var(--shadow-sm) !important;
        }

        .dtx-summary-card:nth-child(even) {
          background: linear-gradient(180deg, rgba(240, 237, 229, 0.58) 0%, rgba(255, 255, 255, 0.96) 100%) !important;
        }

        @media (min-width: 900px) {
          .dtx-hero-title {
            font-size: 58px;
          }

          .dtx-hero-grid,
          .dtx-overview-grid,
          .dtx-summary-grid {
            grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
          }

          .dtx-trust-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 899px) {
          .dtx-hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .dtx-hero-actions .dtx-link-btn {
            width: 100%;
          }
        }

        @media (max-width: 599px) {
          .dtx-shell {
            padding-left: 0;
            padding-right: 0;
          }
        }
      `}</style>
    </div>
  );
}

function useInitialAnchorFocus(initialAnchor?: string) {
  useEffect(() => {
    if (!initialAnchor || typeof window === "undefined") return undefined;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(initialAnchor);
      if (!target) return;

      target.scrollIntoView({ behavior: "instant", block: "start" });
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [initialAnchor]);
}

function SectionShell({
  sectionId,
  title,
  eyebrow,
  background,
  borderTop = false,
  children,
}: {
  sectionId: string;
  title: string;
  eyebrow: string;
  background: string;
  borderTop?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={sectionId}
      style={{
        padding: "var(--space-6) var(--space-4)",
        background,
        borderTop: borderTop ? "1px solid var(--color-border-light)" : undefined,
      }}
    >
      <div
        className="dtx-shell"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gap: "var(--space-4)",
        }}
      >
        <div
          style={{
            display: "grid",
            gap: "var(--space-2)",
            maxWidth: 760,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: 0,
              textTransform: "uppercase",
              color: "var(--color-primary-dark)",
            }}
          >
            {eyebrow}
          </span>
          <h2
            id={sectionId}
            className="aibrio-scroll-anchor"
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.3,
              letterSpacing: 0,
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function LinkButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary" | "contrast" | "ghost";
  children: ReactNode;
}) {
  return (
    <a href={href} className={`dtx-link-btn dtx-link-btn--${variant} gc-focus`}>
      {children}
    </a>
  );
}

function StatusBadge({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 32,
        padding: "6px 12px",
        borderRadius: "var(--radius-full)",
        background: "var(--color-warning-bg)",
        color: "var(--color-warning)",
        border: "1px solid rgba(221, 161, 94, 0.36)",
        fontFamily: "var(--font-kr-body)",
        fontSize: 13,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function HeroNotice({ title, body }: { title: string; body: string }) {
  return (
    <div
      style={{
        padding: "14px 16px",
        borderRadius: "18px",
        border: "1px solid rgba(45, 106, 79, 0.1)",
        background: "rgba(255, 255, 255, 0.78)",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          fontWeight: 700,
          color: "var(--color-text-primary)",
          margin: "0 0 6px 0",
        }}
      >
        {title}
      </p>
      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--color-text-secondary)",
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "grid",
        gap: 6,
      }}
    >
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
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--color-text-secondary)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

function StatusLine({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "grid",
        gap: 6,
        paddingBottom: "var(--space-2)",
        borderBottom: "1px solid rgba(45, 106, 79, 0.08)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 13,
          fontWeight: 700,
          color: "var(--color-text-primary)",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--color-text-secondary)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

function EmptyStateCard({ title, body }: { title: string; body: string }) {
  return (
    <div
      style={{
        padding: "18px 20px",
        borderRadius: "18px",
        border: "1px dashed rgba(221, 161, 94, 0.7)",
        background: "var(--color-warning-bg)",
        display: "grid",
        gap: 8,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          color: "var(--color-warning)",
        }}
      >
        <FileText size={16} aria-hidden="true" />
        <span
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {title}
        </span>
      </div>
      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--color-text-secondary)",
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}
