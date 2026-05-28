import { SectionWrapper, SubSection } from "../SectionWrapper";

interface Swatch {
  token: string;
  hex: string;
  name: string;
  role: string;
  textLight?: boolean;
}

function ColorSwatch({ token, hex, name, role, textLight }: Swatch) {
  return (
    <div
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border-light)",
        borderRadius: "var(--radius-xl)",
        overflow: "hidden",
        transition: "box-shadow var(--duration-fast) var(--ease-out)",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLDivElement).style.boxShadow =
          "var(--shadow-lg)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
      }
    >
      <div
        style={{
          height: 72,
          background: hex,
          display: "flex",
          alignItems: "flex-end",
          padding: "var(--space-2)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: textLight ? "rgba(255,255,255,0.9)" : "rgba(26,26,26,0.7)",
          }}
        >
          {hex}
        </span>
      </div>
      <div style={{ padding: "var(--space-2) var(--space-3)" }}>
        <div
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 12,
            fontWeight: 600,
            color: "var(--color-text-primary)",
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--color-primary)",
            marginTop: 2,
            letterSpacing: "0.01em",
          }}
        >
          {token}
        </div>
        <div
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 11,
            color: "var(--color-text-muted)",
            marginTop: 2,
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
}

const swatchGrid = (swatches: Swatch[]) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
      gap: "var(--space-3)",
    }}
  >
    {swatches.map((s) => (
      <ColorSwatch key={s.token} {...s} />
    ))}
  </div>
);

export function ColorsSection() {
  return (
    <SectionWrapper
      id="colors"
      title="Color Variables"
      description="AiBrio v1.2 컬러 시스템 — Sage Green primary, Warm Amber accent. WCAG AA 기준 충족."
    >
      <SubSection title="Primary — Sage Green">
        {swatchGrid([
          { token: "--color-primary",        hex: "#2D6A4F", name: "Sage Green",       role: "Primary actions / Trust",     textLight: true },
          { token: "--color-primary-light",   hex: "#40916C", name: "Sage Green Light", role: "Hover states / Secondary",    textLight: true },
          { token: "--color-primary-dark",    hex: "#1B4332", name: "Sage Green Dark",  role: "Pressed / Emphasis",          textLight: true },
          { token: "--color-primary-subtle",  hex: "#E8F0EB", name: "Sage Ghost",       role: "Badges / Tag bg / Focus halo" },
        ])}
      </SubSection>

      <SubSection title="Accent — Warm Amber">
        {swatchGrid([
          { token: "--color-accent",          hex: "#DDA15E", name: "Warm Amber",       role: "Highlights / Hover (large fill)", textLight: false },
          { token: "--color-accent-light",    hex: "#E8BD85", name: "Amber Light",      role: "Hover states"                    },
          { token: "--color-accent-dark",     hex: "#BC8A5F", name: "Amber Dark",       role: "CTA default (normal-size btn)"   },
          { token: "--color-accent-subtle",   hex: "#FDF3E4", name: "Amber Ghost",      role: "Warning bg / Promo banners"      },
        ])}
      </SubSection>

      <SubSection title="Neutral — Warm Whites & Borders">
        {swatchGrid([
          { token: "--color-bg",              hex: "#FDFCF8", name: "Warm White",       role: "Page background"                },
          { token: "--color-surface",         hex: "#FFFFFF", name: "Pure White",       role: "Card / Elevated surfaces"       },
          { token: "--color-surface-warm",    hex: "#F0EDE5", name: "Warm Gray",        role: "Section bg / Alt rows"          },
          { token: "--color-border",          hex: "#E2DED5", name: "Warm Border",      role: "Dividers / Card borders"        },
          { token: "--color-border-light",    hex: "#EDE9DF", name: "Light Border",     role: "Subtle dividers"                },
        ])}
      </SubSection>

      <SubSection title="Text — Near-Black Hierarchy">
        {swatchGrid([
          { token: "--color-text-primary",    hex: "#1A1A1A", name: "Near Black",       role: "Headlines / Body",            textLight: true },
          { token: "--color-text-secondary",  hex: "#4A4A4A", name: "Dark Gray",        role: "Subheadings / Descriptions",  textLight: true },
          { token: "--color-text-muted",      hex: "#6B6B6B", name: "Medium Gray",      role: "Captions / Metadata",         textLight: true },
          { token: "--color-text-inverse",    hex: "#FFFFFF", name: "White",            role: "On dark backgrounds"          },
          { token: "--color-text-on-primary", hex: "#FFFFFF", name: "White on Sage",    role: "Text on primary bg"           },
          { token: "--color-text-on-accent",  hex: "#1A1A1A", name: "Dark on Amber",    role: "Text on accent CTA"           },
        ])}
      </SubSection>

      <SubSection title="Semantic — Status & Feedback">
        {swatchGrid([
          { token: "--color-success",         hex: "#3C8F66", name: "Success Green",    role: "Confirmed / Completed",       textLight: true },
          { token: "--color-warning",         hex: "#8E5A20", name: "Warning Brown",    role: "Warning text & icon (on bg)", textLight: true },
          { token: "--color-warning-bg",      hex: "#FDF3E4", name: "Warning Surface",  role: "Pair with --color-warning"    },
          { token: "--color-error",           hex: "#C1292E", name: "Alert Red",        role: "Errors / Out-of-stock",       textLight: true },
          { token: "--color-info",            hex: "#3A7CA5", name: "Muted Blue",       role: "Help text / Tooltips",        textLight: true },
        ])}
      </SubSection>

      <SubSection title="Alias — Button & Focus Tokens">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--space-2)",
          }}
        >
          {[
            { alias: "--color-focus-ring",                 ref: "--color-primary",         hex: "#2D6A4F" },
            { alias: "--color-focus-ring-soft",            ref: "--color-primary-subtle",  hex: "#E8F0EB" },
            { alias: "--color-button-primary-bg",          ref: "--color-primary",         hex: "#2D6A4F" },
            { alias: "--color-button-primary-bg-hover",    ref: "--color-primary-dark",    hex: "#1B4332" },
            { alias: "--color-button-primary-bg-active",   ref: "--color-primary-dark",    hex: "#1B4332" },
            { alias: "--color-button-accent-bg",           ref: "--color-accent-dark",     hex: "#BC8A5F" },
            { alias: "--color-button-accent-bg-hover",     ref: "--color-accent",          hex: "#DDA15E" },
            { alias: "--color-button-accent-bg-active",    ref: "--color-accent-dark",     hex: "#BC8A5F" },
          ].map((row) => (
            <div
              key={row.alias}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
                padding: "var(--space-2) var(--space-3)",
                background: "var(--color-surface)",
                borderRadius: "var(--radius-lg)",
                border: "1px solid var(--color-border-light)",
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "var(--radius-md)",
                  background: row.hex,
                  flexShrink: 0,
                  border: "1px solid var(--color-border-light)",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--color-primary)",
                  }}
                >
                  {row.alias}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--color-text-muted)",
                  }}
                >
                  → {row.ref} · {row.hex}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Trust Indicators">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-3)",
          }}
        >
          {[
            { label: "KC 인증 (active)",  bg: "#2D6A4F", text: "#FFFFFF",  desc: "KC active badge" },
            { label: "KC 인증 (pending)", bg: "#E2DED5", text: "#6B6B6B",  desc: "Pending / disabled" },
            { label: "전문의 배경",        bg: "#E8F0EB", text: "#1B4332",  desc: "Doctor background" },
            { label: "특허·연구",          bg: "#FDF3E4", text: "#8E5A20",  desc: "Patent / warning" },
          ].map((ti) => (
            <div
              key={ti.label}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: "var(--radius-md)",
                background: ti.bg,
                color: ti.text,
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                fontWeight: 600,
                border: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              {ti.label}
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  opacity: 0.7,
                }}
              >
                {ti.desc}
              </span>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
