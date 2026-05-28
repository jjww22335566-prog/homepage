import { SectionWrapper, SubSection } from "../SectionWrapper";

export function ElevationSection() {
  return (
    <SectionWrapper
      id="elevation"
      title="Radius & Shadow"
      description="radius-xs(2px) ~ radius-full(9999px). shadow-sm~xl. 버튼은 flat/subtle elevation만, 그라데이션 버튼 금지."
    >
      <SubSection title="Border Radius">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-4)",
            alignItems: "flex-end",
          }}
        >
          {[
            { token: "--radius-xs",   px: "2px",    size: 56 },
            { token: "--radius-sm",   px: "4px",    size: 56 },
            { token: "--radius-md",   px: "6px",    size: 56 },
            { token: "--radius-lg",   px: "8px",    size: 56 },
            { token: "--radius-xl",   px: "12px",   size: 64 },
            { token: "--radius-2xl",  px: "16px",   size: 72 },
            { token: "--radius-full", px: "9999px", size: 72 },
          ].map((r) => (
            <div
              key={r.token}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              <div
                style={{
                  width: r.size,
                  height: r.size,
                  background: "var(--color-primary-subtle)",
                  border: "2px solid var(--color-primary)",
                  borderRadius: r.px === "9999px" ? "9999px" : r.px,
                }}
              />
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-primary)",
                  textAlign: "center",
                }}
              >
                {r.token}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  textAlign: "center",
                }}
              >
                {r.px}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Shadows">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "var(--space-4)",
          }}
        >
          {[
            {
              token: "--shadow-sm",
              value: "0 1px 3px rgba(0,0,0,0.04)",
              usage: "Subtle lift, small elements",
            },
            {
              token: "--shadow-md",
              value: "0 2px 8px rgba(0,0,0,0.06)",
              usage: "Card default, product image",
            },
            {
              token: "--shadow-lg",
              value: "0 4px 16px rgba(0,0,0,0.10)",
              usage: "Card hover, dropdown panel",
            },
            {
              token: "--shadow-xl",
              value: "0 8px 32px rgba(0,0,0,0.12)",
              usage: "Toast, modal container",
            },
          ].map((s) => (
            <div
              key={s.token}
              style={{
                background: "var(--color-surface)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-4)",
                boxShadow: s.value,
                border: "1px solid var(--color-border-light)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-primary)",
                  marginBottom: "var(--space-1)",
                }}
              >
                {s.token}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  lineHeight: 1.5,
                  marginBottom: "var(--space-2)",
                  wordBreak: "break-all",
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-secondary)",
                }}
              >
                {s.usage}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Z-index Layers">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { token: "--z-skeleton",        value: 1,    name: "Skeleton shimmer" },
            { token: "--z-floating-cs",     value: 900,  name: "Floating CS button" },
            { token: "--z-header",          value: 1000, name: "Site header" },
            { token: "--z-header-dropdown", value: 1100, name: "Header dropdown" },
            { token: "--z-mobile-drawer",   value: 1500, name: "Mobile navigation drawer" },
            { token: "--z-overlay-backdrop",value: 1800, name: "Modal overlay / backdrop" },
            { token: "--z-tooltip",         value: 1900, name: "Tooltips" },
            { token: "--z-modal",           value: 2000, name: "Modal dialogs" },
            { token: "--z-toast",           value: 2100, name: "Toast notifications" },
          ].map((row, i, arr) => (
            <div
              key={row.token}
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
                  width: 48,
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-primary)",
                  textAlign: "right",
                }}
              >
                {row.value}
              </div>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "var(--radius-sm)",
                  background: `rgba(45,106,79,${0.08 + (i / arr.length) * 0.5})`,
                  border: "1px solid var(--color-primary)",
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-primary)",
                  minWidth: 200,
                }}
              >
                {row.token}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.name}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
