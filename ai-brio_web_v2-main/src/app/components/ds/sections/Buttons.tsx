import { SectionWrapper, SubSection } from "../SectionWrapper";

interface BtnProps {
  variant: "primary" | "secondary" | "accent" | "ghost" | "disabled";
  size: "lg" | "md" | "sm";
  label: string;
}

function Btn({ variant, size, label }: BtnProps) {
  const heights = { lg: 48, md: 40, sm: 32 };
  const fontSizes = { lg: 15, md: 14, sm: 13 };
  const pads = { lg: "0 24px", md: "0 20px", sm: "0 16px" };

  const variantStyles: Record<
    BtnProps["variant"],
    {
      bg: string;
      color: string;
      border: string;
      hoverBg?: string;
      activeBg?: string;
    }
  > = {
    primary: {
      bg: "var(--color-button-primary-bg)",
      color: "var(--color-text-on-primary)",
      border: "none",
      hoverBg: "var(--color-button-primary-bg-hover)",
      activeBg: "var(--color-button-primary-bg-active)",
    },
    secondary: {
      bg: "transparent",
      color: "var(--color-primary)",
      border: "1.5px solid var(--color-primary)",
      hoverBg: "var(--color-primary-subtle)",
    },
    accent: {
      bg: "var(--color-button-accent-bg)",
      color: "var(--color-text-on-accent)",
      border: "none",
      hoverBg: "var(--color-button-accent-bg-hover)",
      activeBg: "var(--color-button-accent-bg-active)",
    },
    ghost: {
      bg: "transparent",
      color: "var(--color-text-secondary)",
      border: "none",
      hoverBg: "var(--color-surface-warm)",
    },
    disabled: {
      bg: "var(--color-border)",
      color: "var(--color-text-muted)",
      border: "none",
    },
  };

  const s = variantStyles[variant];

  return (
    <button
      disabled={variant === "disabled"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-1)",
        fontFamily: "var(--font-kr-body)",
        fontSize: fontSizes[size],
        fontWeight: 500,
        height: heights[size],
        padding: pads[size],
        background: s.bg,
        color: s.color,
        border: s.border || "none",
        borderRadius: "var(--radius-lg)",
        cursor: variant === "disabled" ? "not-allowed" : "pointer",
        transition:
          "background-color 200ms ease-out, color 200ms ease-out, border-color 200ms ease-out, box-shadow 200ms ease-out, transform 100ms ease-out",
        whiteSpace: "nowrap",
        outline: "none",
      }}
      onMouseEnter={(e) => {
        if (variant !== "disabled" && s.hoverBg) {
          (e.currentTarget as HTMLButtonElement).style.background = s.hoverBg;
        }
      }}
      onMouseLeave={(e) => {
        if (variant !== "disabled") {
          (e.currentTarget as HTMLButtonElement).style.background = s.bg;
        }
      }}
      onMouseDown={(e) => {
        if (variant !== "disabled" && s.activeBg) {
          (e.currentTarget as HTMLButtonElement).style.background = s.activeBg;
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
        }
      }}
      onMouseUp={(e) => {
        if (variant !== "disabled") {
          (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          (e.currentTarget as HTMLButtonElement).style.background = s.hoverBg || s.bg;
        }
      }}
    >
      {label}
    </button>
  );
}

export function ButtonsSection() {
  return (
    <SectionWrapper
      id="buttons"
      title="Button"
      description="flat / subtle elevation만 사용. 그라데이션 버튼 금지. Accent CTA는 --color-accent-dark 기본값."
    >
      <SubSection title="Variants × Sizes">
        {(["primary", "secondary", "accent", "ghost", "disabled"] as const).map(
          (variant) => (
            <div
              key={variant}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "var(--space-3)",
                marginBottom: "var(--space-4)",
              }}
            >
              <div
                style={{
                  width: 90,
                  minWidth: 90,
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                }}
              >
                {variant}
              </div>
              {(["lg", "md", "sm"] as const).map((size) => (
                <Btn
                  key={size}
                  variant={variant}
                  size={size}
                  label={
                    size === "lg"
                      ? "Large 버튼"
                      : size === "md"
                      ? "Medium"
                      : "Small"
                  }
                />
              ))}
            </div>
          )
        )}
      </SubSection>

      <SubSection title="Button Sizing Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { size: "Large",     height: "48px", padding: "16px 24px", weight: 500, note: "Primary CTA" },
            { size: "Medium",    height: "40px", padding: "12px 20px", weight: 500, note: "Secondary actions" },
            { size: "Small",     height: "32px", padding: "8px 16px",  weight: 500, note: "Compact / tags context" },
            { size: "Icon Only", height: "44px", padding: "10px",      weight: 500, note: "Touch target 44×44px visual 24px" },
          ].map((row, i, arr) => (
            <div
              key={row.size}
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
                  width: 70,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                }}
              >
                {row.size}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-text-muted)",
                  minWidth: 340,
                }}
              >
                height: {row.height} · padding: {row.padding} · w{row.weight}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.note}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Focus & Accessibility">
        <div
          style={{
            display: "flex",
            gap: "var(--space-3)",
            flexWrap: "wrap",
          }}
        >
          {/* Focus ring demo */}
          <div
            style={{
              padding: "var(--space-3) var(--space-4)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              flex: 1,
              minWidth: 260,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-3)",
              }}
            >
              :focus-visible ring simulation
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                height: 48,
                padding: "0 24px",
                background: "var(--color-button-primary-bg)",
                color: "var(--color-text-on-primary)",
                borderRadius: "var(--radius-lg)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                fontWeight: 500,
                outline: "2px solid var(--color-focus-ring)",
                outlineOffset: 2,
                boxShadow: "0 0 0 5px var(--color-focus-ring-soft)",
              }}
            >
              Focused
            </div>
          </div>

          {/* Rules */}
          <div
            style={{
              padding: "var(--space-3) var(--space-4)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              flex: 2,
              minWidth: 280,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-2)",
              }}
            >
              Focus ring: 2px solid --color-focus-ring + 5px --color-focus-ring-soft halo
            </div>
            <ul
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                color: "var(--color-text-secondary)",
                lineHeight: 1.7,
                margin: 0,
                padding: "0 0 0 16px",
              }}
            >
              <li>모든 인터랙티브 요소 :focus-visible 기준 필수</li>
              <li>Transition: 200ms ease bg + 100ms ease transform</li>
              <li>Primary + Accent 버튼 동등 배치 금지 (계층 필요)</li>
              <li>Accent raw amber는 대형 fill / hover에만. CTA default는 --color-accent-dark</li>
            </ul>
          </div>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
