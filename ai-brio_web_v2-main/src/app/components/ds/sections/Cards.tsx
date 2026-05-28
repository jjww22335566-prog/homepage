import { SectionWrapper, SubSection } from "../SectionWrapper";

export function CardsSection() {
  return (
    <SectionWrapper
      id="cards"
      title="Card"
      description="surface white bg + border-light + radius-xl(12px). hover → shadow-lg. 200ms ease."
    >
      <SubSection title="Card Variants">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "var(--space-4)",
            marginBottom: "var(--space-4)",
          }}
        >
          {/* Default card */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-2)",
              }}
            >
              Default
            </div>
            <div
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-3)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 120,
                  background: "var(--color-surface-warm)",
                  borderRadius: "var(--radius-lg)",
                  marginBottom: "var(--space-3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-text-muted)",
                }}
              >
                image placeholder
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 16,
                  fontWeight: 600,
                  lineHeight: 1.4,
                  marginBottom: "var(--space-1)",
                  color: "var(--color-text-primary)",
                }}
              >
                카드 제목
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                카드 본문 텍스트입니다. 간략한 설명을 여기에 작성합니다.
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  marginTop: "var(--space-2)",
                  padding: "2px 4px",
                  background: "var(--color-surface-warm)",
                  borderRadius: "var(--radius-sm)",
                  display: "inline-block",
                }}
              >
                .card default
              </div>
            </div>
          </div>

          {/* Elevated card */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-2)",
              }}
            >
              Elevated (shadow-md)
            </div>
            <div
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-3)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 120,
                  background: "var(--color-primary-subtle)",
                  borderRadius: "var(--radius-lg)",
                  marginBottom: "var(--space-3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-primary)",
                }}
              >
                shadow-md applied
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 16,
                  fontWeight: 600,
                  lineHeight: 1.4,
                  marginBottom: "var(--space-1)",
                  color: "var(--color-text-primary)",
                }}
              >
                Elevated 카드
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                0 2px 8px rgba(0,0,0,0.06) — product listing default.
              </div>
            </div>
          </div>

          {/* Hover card */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-2)",
              }}
            >
              Hover state (shadow-lg)
            </div>
            <div
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-3)",
                boxShadow: "var(--shadow-lg)",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 120,
                  background: "var(--color-accent-subtle)",
                  borderRadius: "var(--radius-lg)",
                  marginBottom: "var(--space-3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-warning)",
                }}
              >
                hover: shadow-lg
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 16,
                  fontWeight: 600,
                  lineHeight: 1.4,
                  marginBottom: "var(--space-1)",
                  color: "var(--color-text-primary)",
                }}
              >
                Hover 카드
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                0 4px 16px rgba(0,0,0,0.10) — 200ms ease-out transition.
              </div>
            </div>
          </div>
        </div>
      </SubSection>

      <SubSection title="Card Token Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { prop: "Background",    value: "--color-surface (#FFFFFF)" },
            { prop: "Border",        value: "1px solid --color-border-light (#EDE9DF)" },
            { prop: "Border radius", value: "--radius-xl (12px)" },
            { prop: "Padding (mobile)", value: "16px (--space-3)" },
            { prop: "Padding (desktop)", value: "24px (--space-4)" },
            { prop: "Shadow (elevated)", value: "--shadow-md: 0 2px 8px rgba(0,0,0,0.06)" },
            { prop: "Shadow (hover)", value: "--shadow-lg: 0 4px 16px rgba(0,0,0,0.10)" },
            { prop: "Hover transition", value: "200ms ease (box-shadow)" },
          ].map((row, i, arr) => (
            <div
              key={row.prop}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-4)",
                padding: "10px var(--space-4)",
                borderBottom:
                  i < arr.length - 1
                    ? "1px solid var(--color-border-light)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 150,
                  minWidth: 150,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.prop}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-text-muted)",
                }}
              >
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
