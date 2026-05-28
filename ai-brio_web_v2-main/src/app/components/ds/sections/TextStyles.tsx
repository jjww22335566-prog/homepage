import { useState } from "react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

/* ─── Figma Text Styles Panel ──────────────────────────────── */

interface TextStyle {
  id: string;
  styleName: string;
  group: string;
  fontFamily: string;
  fontVar: string;
  size: { mobile: number; desktop: number };
  weight: number;
  lineHeight: number;
  letterSpacing: string;
  transform?: string;
  sampleKR: string;
  sampleEN: string;
  usage: string;
  cssClass: string;
}

const TEXT_STYLES: TextStyle[] = [
  {
    id: "display",
    styleName: "Display",
    group: "Headline",
    fontFamily: "MaruBuri",
    fontVar: "var(--font-kr-headline)",
    size: { mobile: 28, desktop: 40 },
    weight: 700,
    lineHeight: 1.3,
    letterSpacing: "-0.02em",
    sampleKR: "아이의 건강한 성장",
    sampleEN: "Healthy Growth",
    usage: "Hero headline. 페이지당 1회.",
    cssClass: "text-display",
  },
  {
    id: "h1",
    styleName: "H1",
    group: "Headline",
    fontFamily: "MaruBuri",
    fontVar: "var(--font-kr-headline)",
    size: { mobile: 24, desktop: 36 },
    weight: 600,
    lineHeight: 1.35,
    letterSpacing: "-0.01em",
    sampleKR: "전문가가 만든 바디매트리스",
    sampleEN: "Expert-Designed Mattress",
    usage: "Page title. 페이지당 1개 (h1).",
    cssClass: "text-h1",
  },
  {
    id: "h2",
    styleName: "H2",
    group: "Headline",
    fontFamily: "MaruBuri",
    fontVar: "var(--font-kr-headline)",
    size: { mobile: 20, desktop: 28 },
    weight: 600,
    lineHeight: 1.4,
    letterSpacing: "0",
    sampleKR: "소아재활 전문의 개발 배경",
    sampleEN: "Development Background",
    usage: "Section title.",
    cssClass: "text-h2",
  },
  {
    id: "h3",
    styleName: "H3",
    group: "Headline",
    fontFamily: "MaruBuri",
    fontVar: "var(--font-kr-headline)",
    size: { mobile: 18, desktop: 22 },
    weight: 600,
    lineHeight: 1.4,
    letterSpacing: "0",
    sampleKR: "과학적 설계, 자연의 소재",
    sampleEN: "Scientific Design",
    usage: "Sub-section / card title.",
    cssClass: "text-h3",
  },
  {
    id: "h4",
    styleName: "H4",
    group: "Body",
    fontFamily: "Pretendard",
    fontVar: "var(--font-kr-body)",
    size: { mobile: 16, desktop: 18 },
    weight: 600,
    lineHeight: 1.5,
    letterSpacing: "0",
    sampleKR: "제품 상세 정보",
    sampleEN: "Product Details",
    usage: "Detail title / accordion trigger.",
    cssClass: "text-h4",
  },
  {
    id: "body",
    styleName: "Body",
    group: "Body",
    fontFamily: "Pretendard",
    fontVar: "var(--font-kr-body)",
    size: { mobile: 15, desktop: 16 },
    weight: 400,
    lineHeight: 1.7,
    letterSpacing: "0.01em",
    sampleKR: "아이의 성장과 수면 건강을 위해 정직하게 만들었습니다.",
    sampleEN: "Made honestly for your child's growth and sleep health.",
    usage: "본문 텍스트 기본값.",
    cssClass: "text-body",
  },
  {
    id: "body-bold",
    styleName: "Body Bold",
    group: "Body",
    fontFamily: "Pretendard",
    fontVar: "var(--font-kr-body)",
    size: { mobile: 15, desktop: 16 },
    weight: 600,
    lineHeight: 1.7,
    letterSpacing: "0.01em",
    sampleKR: "주요 스펙 및 특장점 강조",
    sampleEN: "Key spec emphasis.",
    usage: "강조 본문. 인라인 bold.",
    cssClass: "text-body-bold",
  },
  {
    id: "small",
    styleName: "Small",
    group: "Supporting",
    fontFamily: "Pretendard",
    fontVar: "var(--font-kr-body)",
    size: { mobile: 13, desktop: 14 },
    weight: 400,
    lineHeight: 1.6,
    letterSpacing: "0.02em",
    sampleKR: "배송 안내 · 교환 및 반품 정책",
    sampleEN: "Shipping & Return Policy",
    usage: "보조 정보. 폼 도움말.",
    cssClass: "text-small",
  },
  {
    id: "caption",
    styleName: "Caption",
    group: "Supporting",
    fontFamily: "Pretendard",
    fontVar: "var(--font-kr-body)",
    size: { mobile: 12, desktop: 12 },
    weight: 400,
    lineHeight: 1.5,
    letterSpacing: "0.03em",
    sampleKR: "2026.04.24 · 리뷰 24개",
    sampleEN: "Apr 24, 2026 · 24 reviews",
    usage: "메타데이터. 타임스탬프. 카운트.",
    cssClass: "text-caption",
  },
  {
    id: "overline",
    styleName: "Overline",
    group: "Supporting",
    fontFamily: "Cabinet Grotesk",
    fontVar: "var(--font-en-display)",
    size: { mobile: 11, desktop: 11 },
    weight: 600,
    lineHeight: 1.5,
    letterSpacing: "0.08em",
    transform: "uppercase",
    sampleKR: "PEDIATRIC SPECIALIST",
    sampleEN: "PEDIATRIC SPECIALIST",
    usage: "라벨. 카테고리 태그 위. 영문 전용.",
    cssClass: "text-overline",
  },
];

const GROUP_ORDER = ["Headline", "Body", "Supporting"] as const;

type ViewMode = "cards" | "list" | "figma";

export function TextStylesSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("figma");
  const [previewScale, setPreviewScale] = useState<"mobile" | "desktop">("desktop");

  const grouped = GROUP_ORDER.map((g) => ({
    group: g,
    styles: TEXT_STYLES.filter((s) => s.group === g),
  }));

  return (
    <SectionWrapper
      id="textstyles"
      title="Text Styles"
      description="10개 타입 스케일. Figma Text Styles 패널 기준. MaruBuri (h1–h3) / Pretendard (h4–caption) / Cabinet Grotesk (Overline)."
    >
      {/* View mode switcher */}
      <div
        style={{
          display: "flex",
          gap: "var(--space-2)",
          marginBottom: "var(--space-4)",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
          }}
        >
          {(["figma", "cards", "list"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                padding: "6px 14px",
                border: "none",
                background: viewMode === mode ? "var(--color-primary)" : "transparent",
                color: viewMode === mode ? "var(--color-text-on-primary)" : "var(--color-text-secondary)",
                fontFamily: "var(--font-en-display)",
                fontSize: 12,
                fontWeight: 500,
                cursor: "pointer",
                transition: "background 150ms ease-out",
              }}
            >
              {mode === "figma" ? "Figma Panel" : mode === "cards" ? "Cards" : "Table"}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "inline-flex",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-lg)",
            overflow: "hidden",
          }}
        >
          {(["mobile", "desktop"] as const).map((scale) => (
            <button
              key={scale}
              onClick={() => setPreviewScale(scale)}
              style={{
                padding: "6px 14px",
                border: "none",
                background: previewScale === scale ? "var(--color-primary-subtle)" : "transparent",
                color: previewScale === scale ? "var(--color-primary-dark)" : "var(--color-text-secondary)",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                cursor: "pointer",
                transition: "background 150ms ease-out",
              }}
            >
              {scale === "mobile" ? "Mobile" : "Desktop"}
            </button>
          ))}
        </div>
      </div>

      {/* ── Figma Panel View ── */}
      {viewMode === "figma" && (
        <SubSection title="Figma Text Styles Panel">
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              boxShadow: "var(--shadow-md)",
              maxWidth: 700,
            }}
          >
            {/* Panel header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "9px 14px",
                borderBottom: "1px solid var(--color-border-light)",
                background: "var(--color-bg)",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 11, color: "var(--color-text-muted)" }}>Aa</span>
              <span
                style={{
                  fontFamily: "var(--font-en-display)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                }}
              >
                Text Styles
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  color: "var(--color-text-muted)",
                }}
              >
                10 styles
              </span>
            </div>

            {grouped.map((grp) => (
              <div key={grp.group}>
                {/* Group label */}
                <div
                  style={{
                    padding: "6px 14px 4px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: "var(--color-bg)",
                    borderBottom: "1px solid var(--color-border-light)",
                  }}
                >
                  {grp.group} · {grp.styles.length}
                </div>

                {grp.styles.map((style, idx) => {
                  const px = previewScale === "desktop" ? style.size.desktop : style.size.mobile;
                  return (
                    <div
                      key={style.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "8px 14px",
                        gap: 12,
                        borderBottom:
                          idx < grp.styles.length - 1
                            ? "1px solid var(--color-border-light)"
                            : "none",
                        cursor: "default",
                        transition: "background 150ms ease-out",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLDivElement).style.background =
                          "var(--color-surface-warm)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLDivElement).style.background = "transparent")
                      }
                    >
                      {/* Style name */}
                      <div style={{ flex: "0 0 100px" }}>
                        <div
                          style={{
                            fontFamily: "var(--font-kr-body)",
                            fontSize: 12,
                            fontWeight: 600,
                            color: "var(--color-text-primary)",
                          }}
                        >
                          {style.styleName}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: 9,
                            color: "var(--color-primary)",
                          }}
                        >
                          .{style.cssClass}
                        </div>
                      </div>

                      {/* Sample text */}
                      <div
                        style={{
                          flex: 1,
                          fontFamily: style.fontVar,
                          fontSize: px,
                          fontWeight: style.weight,
                          lineHeight: style.lineHeight,
                          letterSpacing: style.letterSpacing,
                          color: "var(--color-text-primary)",
                          textTransform: (style.transform as "uppercase" | undefined) || "none",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          minWidth: 0,
                        }}
                      >
                        {style.sampleKR}
                      </div>

                      {/* Metadata */}
                      <div
                        style={{
                          flex: "0 0 160px",
                          fontFamily: "var(--font-mono)",
                          fontSize: 9,
                          color: "var(--color-text-muted)",
                          lineHeight: 1.6,
                          textAlign: "right",
                        }}
                      >
                        {style.fontFamily} · {px}px / w{style.weight}
                        <br />
                        lh {style.lineHeight} · ls {style.letterSpacing}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </SubSection>
      )}

      {/* ── Cards View ── */}
      {viewMode === "cards" && (
        <SubSection title="Text Style Cards">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "var(--space-3)",
            }}
          >
            {TEXT_STYLES.map((style) => {
              const px = previewScale === "desktop" ? style.size.desktop : style.size.mobile;
              const groupColor: Record<string, string> = {
                Headline: "var(--color-primary)",
                Body: "var(--color-info)",
                Supporting: "var(--color-text-muted)",
              };
              return (
                <div
                  key={style.id}
                  style={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border-light)",
                    borderRadius: "var(--radius-xl)",
                    padding: "var(--space-3) var(--space-4)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        color: groupColor[style.group],
                        background:
                          style.group === "Headline"
                            ? "var(--color-primary-subtle)"
                            : style.group === "Body"
                            ? "rgba(58,124,165,0.10)"
                            : "var(--color-surface-warm)",
                        padding: "2px 6px",
                        borderRadius: "var(--radius-sm)",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                      }}
                    >
                      {style.group}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--color-text-primary)",
                      }}
                    >
                      {style.styleName}
                    </span>
                    <span
                      style={{
                        marginLeft: "auto",
                        fontFamily: "var(--font-mono)",
                        fontSize: 9,
                        color: "var(--color-text-muted)",
                      }}
                    >
                      {px}px
                    </span>
                  </div>

                  {/* Preview */}
                  <div
                    style={{
                      fontFamily: style.fontVar,
                      fontSize: Math.min(px, 28),
                      fontWeight: style.weight,
                      lineHeight: style.lineHeight,
                      letterSpacing: style.letterSpacing,
                      color: "var(--color-text-primary)",
                      textTransform: (style.transform as "uppercase" | undefined) || "none",
                      padding: "var(--space-2) 0",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {style.sampleKR}
                  </div>

                  {/* Specs */}
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: "var(--color-text-muted)",
                      lineHeight: 1.6,
                      borderTop: "1px solid var(--color-border-light)",
                      paddingTop: 8,
                    }}
                  >
                    {style.fontFamily} · {style.size.mobile}px → {style.size.desktop}px
                    <br />
                    weight {style.weight} · lh {style.lineHeight} · ls {style.letterSpacing}
                    <br />
                    <span style={{ color: "var(--color-info)" }}>{style.usage}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </SubSection>
      )}

      {/* ── Table View ── */}
      {viewMode === "list" && (
        <SubSection title="Type Scale Table">
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr 90px 90px 55px 70px 100px",
                padding: "8px 16px",
                background: "var(--color-bg)",
                borderBottom: "1px solid var(--color-border)",
                gap: 8,
              }}
            >
              {["Style", "Sample", "Mobile", "Desktop", "Weight", "Line-H", "Font"].map(
                (col) => (
                  <div
                    key={col}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      color: "var(--color-text-muted)",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {col}
                  </div>
                )
              )}
            </div>

            {TEXT_STYLES.map((style, i) => {
              const px = previewScale === "desktop" ? style.size.desktop : style.size.mobile;
              return (
                <div
                  key={style.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "100px 1fr 90px 90px 55px 70px 100px",
                    padding: "6px 16px",
                    gap: 8,
                    alignItems: "center",
                    borderBottom:
                      i < TEXT_STYLES.length - 1
                        ? "1px solid var(--color-border-light)"
                        : "none",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-kr-body)",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {style.styleName}
                  </div>
                  <div
                    style={{
                      fontFamily: style.fontVar,
                      fontSize: Math.min(px, 18),
                      fontWeight: style.weight,
                      letterSpacing: style.letterSpacing,
                      textTransform: (style.transform as "uppercase" | undefined) || "none",
                      color: "var(--color-text-primary)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {style.sampleKR}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)" }}>
                    {style.size.mobile}px
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)" }}>
                    {style.size.desktop}px
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)" }}>
                    {style.weight}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)" }}>
                    {style.lineHeight}
                  </div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-primary)" }}>
                    {style.fontFamily}
                  </div>
                </div>
              );
            })}
          </div>
        </SubSection>
      )}

      {/* Rules */}
      <SubSection title="Typography Rules">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-2)",
          }}
        >
          {[
            { rule: "h1–h3 → MaruBuri SemiBold 전용", ok: true },
            { rule: "h4 이하 → Pretendard. 계층 건너뜀 금지.", ok: true },
            { rule: "KR/EN 혼용: 별도 마크업 불필요 (폰트 폴백 자동)", ok: true },
            { rule: "가격/수치 → Cabinet Grotesk 600, tabular-nums. MaruBuri 금지.", ok: true },
            { rule: "Inter / Roboto / Arial / Montserrat / Poppins 사용 금지", ok: false },
            { rule: "영문 전용 섹션 → .en-text 클래스 → Cabinet Grotesk 헤드라인", ok: true },
          ].map((item) => (
            <div
              key={item.rule}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                padding: "var(--space-2) var(--space-3)",
                background: item.ok ? "var(--color-primary-subtle)" : "rgba(193,41,46,0.06)",
                borderRadius: "var(--radius-lg)",
                border: `1px solid ${item.ok ? "var(--color-primary-subtle)" : "rgba(193,41,46,0.15)"}`,
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  marginTop: 1,
                  color: item.ok ? "var(--color-primary)" : "var(--color-error)",
                  flexShrink: 0,
                }}
              >
                {item.ok ? "✓" : "✕"}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: item.ok ? "var(--color-primary-dark)" : "var(--color-error)",
                  lineHeight: 1.6,
                }}
              >
                {item.rule}
              </span>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
