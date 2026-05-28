import { Stethoscope, Award, Home, ShieldCheck, Star } from "lucide-react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

export function HeroSection() {
  return (
    <SectionWrapper
      id="hero"
      title="Sample Hero"
      description="Organic Warmth + Serif Authority 방향성 데모. MaruBuri headline + Pretendard body. 모바일 우선."
    >
      {/* Hero sample */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(45,106,79,0.10) 0%, var(--color-bg) 42%, rgba(188,138,95,0.14) 100%)",
          borderRadius: "var(--radius-2xl)",
          padding: "var(--space-6) var(--space-4)",
          border: "1px solid var(--color-border-light)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-5)",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          marginBottom: "var(--space-5)",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-en-display)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase" as const,
              color: "var(--color-primary)",
              marginBottom: "var(--space-2)",
            }}
          >
            Pediatric Specialist Developed
          </div>
          <h1
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 700,
              lineHeight: 1.3,
              letterSpacing: "-0.02em",
              color: "var(--color-text-primary)",
              marginBottom: "var(--space-3)",
              margin: "0 0 var(--space-3) 0",
            }}
          >
            아이의 성장을<br />과학이 지켜줍니다
          </h1>
          <p
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 15,
              lineHeight: 1.7,
              color: "var(--color-text-secondary)",
              marginBottom: "var(--space-4)",
              maxWidth: 420,
              margin: "0 0 var(--space-4) 0",
            }}
          >
            소아재활 전문의가 설계한 영유아 바디매트리스. 자연 소재, 연구 기반 설계, 정직한 품질.
          </p>
          <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
            <button
              style={{
                height: 48,
                padding: "0 24px",
                background: "var(--color-button-accent-bg)",
                color: "var(--color-text-on-accent)",
                border: "none",
                borderRadius: "var(--radius-lg)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              지금 구매하기
            </button>
            <button
              style={{
                height: 48,
                padding: "0 24px",
                background: "transparent",
                color: "var(--color-primary)",
                border: "1.5px solid var(--color-primary)",
                borderRadius: "var(--radius-lg)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              제품 상세보기
            </button>
          </div>
        </div>

        <div
          style={{
            height: 260,
            background: "var(--color-surface)",
            borderRadius: "var(--radius-xl)",
            border: "1px solid var(--color-border-light)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--color-text-muted)",
              lineHeight: 1.6,
            }}
          >
            제품 이미지<br />
            1:1 (mobile) / 4:3 (desktop)<br />
            @figma:asset/...
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <SubSection title="Trust Strip Sample">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "var(--space-3)",
          }}
        >
          {[
            { icon: <Stethoscope size={20} />, label: "소아재활 전문의 개발", sub: "배경 기반 설계",      iconBg: "var(--color-primary-subtle)", iconColor: "var(--color-primary)" },
            { icon: <Award size={20} />,       label: "연구·특허 기반",      sub: "특허 준비 중",        iconBg: "var(--color-warning-bg)",     iconColor: "var(--color-warning)" },
            { icon: <Home size={20} />,        label: "실제 돌봄 환경 설계", sub: "생활 패턴 고려",      iconBg: "var(--color-primary-subtle)", iconColor: "var(--color-primary)" },
            { icon: <ShieldCheck size={20} />, label: "KC 안전 인증 준비중", sub: "인증 취득 후 활성화", iconBg: "var(--color-border)",         iconColor: "var(--color-text-muted)" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-2)",
                padding: "var(--space-3)",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                transition: "box-shadow 200ms ease-out",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-md)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
              }
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "var(--radius-lg)",
                  background: item.iconBg,
                  color: item.iconColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--color-text-primary)",
                    lineHeight: 1.4,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 11,
                    color: "var(--color-text-muted)",
                  }}
                >
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

export function ProductCardSection() {
  return (
    <SectionWrapper
      id="productcard"
      title="Product Card"
      description="가격은 Cabinet Grotesk 600, tabular-nums. 배지는 accent-dark bg. hover → shadow-lg 200ms."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "var(--space-4)",
        }}
      >
        {[
          {
            name: "AiBrio 바디매트리스 S",
            sub: "신생아~12개월",
            price: "₩ 298,000",
            badge: "인기",
            badgeBg: "var(--color-accent-dark)",
            badgeColor: "var(--color-text-on-accent)",
            tags: ["소아재활 전문의", "친환경 소재"],
            tagVariants: ["primary", "primary"] as const,
            stars: 5,
            reviewCount: 42,
          },
          {
            name: "AiBrio 바디매트리스 M",
            sub: "12~24개월",
            price: "₩ 328,000",
            badge: "신규",
            badgeBg: "var(--color-primary)",
            badgeColor: "#FFFFFF",
            tags: ["KC 인증 준비중", "특허 기반"],
            tagVariants: ["accent", "accent"] as const,
            stars: 4,
            reviewCount: 18,
          },
          {
            name: "AiBrio 커버 세트",
            sub: "S/M 공용 커버 2매",
            price: "₩ 68,000",
            badge: null,
            badgeBg: "",
            badgeColor: "",
            tags: ["유기농 면"],
            tagVariants: ["primary"] as const,
            stars: 5,
            reviewCount: 31,
          },
        ].map((product, idx) => (
          <div
            key={idx}
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              cursor: "pointer",
              transition: "box-shadow 200ms ease-out",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-lg)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
            }
          >
            {/* Image area */}
            <div
              style={{
                width: "100%",
                height: 180,
                background: "var(--color-surface-warm)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                }}
              >
                product image
              </span>
              {product.badge && (
                <span
                  style={{
                    position: "absolute",
                    top: "var(--space-2)",
                    left: "var(--space-2)",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 8px",
                    borderRadius: "var(--radius-sm)",
                    background: product.badgeBg,
                    color: product.badgeColor,
                  }}
                >
                  {product.badge}
                </span>
              )}
            </div>

            {/* Info area */}
            <div style={{ padding: "var(--space-3)" }}>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--color-text-primary)",
                  lineHeight: 1.4,
                  marginBottom: 2,
                }}
              >
                {product.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 11,
                  color: "var(--color-text-muted)",
                  marginBottom: "var(--space-2)",
                }}
              >
                {product.sub}
              </div>

              {/* Stars */}
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: "var(--space-2)" }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={14}
                    fill={n <= product.stars ? "var(--color-accent)" : "var(--color-border)"}
                    stroke="none"
                  />
                ))}
                <span
                  style={{
                    fontFamily: "var(--font-en-display)",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {product.stars}.0
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 11,
                    color: "var(--color-text-muted)",
                  }}
                >
                  ({product.reviewCount}개)
                </span>
              </div>

              <div
                style={{
                  fontFamily: "var(--font-en-display)",
                  fontSize: 18,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  letterSpacing: "-0.01em",
                  fontVariantNumeric: "tabular-nums",
                  marginBottom: "var(--space-2)",
                }}
              >
                {product.price}
              </div>

              {/* Tags */}
              <div style={{ display: "flex", gap: "var(--space-1)", flexWrap: "wrap" }}>
                {product.tags.map((tag, ti) => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: "var(--font-kr-body)",
                      fontSize: 11,
                      fontWeight: 500,
                      padding: "2px 6px",
                      borderRadius: "var(--radius-sm)",
                      background:
                        product.tagVariants[ti] === "primary"
                          ? "var(--color-primary-subtle)"
                          : "var(--color-warning-bg)",
                      color:
                        product.tagVariants[ti] === "primary"
                          ? "var(--color-primary)"
                          : "var(--color-warning)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
