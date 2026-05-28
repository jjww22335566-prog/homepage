import { SectionWrapper, SubSection } from "../SectionWrapper";

export function MotionSection() {
  return (
    <SectionWrapper
      id="motion"
      title="Motion Tokens"
      description="duration: instant(100ms)~slow(400ms). ease-out 기본. prefers-reduced-motion 대응 필수. 500ms 이상 없음."
    >
      <SubSection title="Duration Scale">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "var(--space-3)",
          }}
        >
          {[
            { token: "--duration-instant", value: "100ms", usage: "Press / active states" },
            { token: "--duration-fast",    value: "200ms", usage: "Hover, focus, small transitions" },
            { token: "--duration-normal",  value: "300ms", usage: "Accordion, dropdown, modal enter" },
            { token: "--duration-slow",    value: "400ms", usage: "Page transitions, major layout shifts" },
          ].map((d) => (
            <div
              key={d.token}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-3)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-primary)",
                  marginBottom: 4,
                }}
              >
                {d.token}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-en-display)",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                  marginBottom: 4,
                }}
              >
                {d.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-secondary)",
                }}
              >
                {d.usage}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Easing">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { token: "--ease-out",    value: "cubic-bezier(0.25, 0.46, 0.45, 0.94)", usage: "Entrance, expand — default" },
            { token: "--ease-in",     value: "cubic-bezier(0.55, 0.085, 0.68, 0.53)", usage: "Exit, collapse" },
            { token: "--ease-in-out", value: "cubic-bezier(0.42, 0, 0.58, 1)",        usage: "Toggle, transform" },
          ].map((e, i, arr) => (
            <div
              key={e.token}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "var(--space-4)",
                padding: "12px var(--space-4)",
                borderBottom:
                  i < arr.length - 1
                    ? "1px solid var(--color-border-light)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 130,
                  minWidth: 130,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-primary)",
                }}
              >
                {e.token}
              </div>
              <div
                style={{
                  flex: 1,
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  lineHeight: 1.5,
                }}
              >
                {e.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-secondary)",
                  minWidth: 200,
                }}
              >
                {e.usage}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Animation Patterns">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--space-3)",
          }}
        >
          {[
            { name: "Button hover",       dur: "200ms", ease: "ease-out", what: "background-color shift" },
            { name: "Card hover",         dur: "200ms", ease: "ease-out", what: "shadow elevation (desktop only)" },
            { name: "Accordion expand",   dur: "300ms", ease: "ease-out", what: "max-height, chevron rotate 90°" },
            { name: "Modal open",         dur: "300ms", ease: "ease-out", what: "opacity 0→1, translateY 16→0" },
            { name: "Modal close",        dur: "200ms", ease: "ease-in",  what: "opacity 1→0, translateY 0→8" },
            { name: "Toast appear",       dur: "300ms", ease: "ease-out", what: "opacity 0→1, translateY -8→0" },
            { name: "Toast dismiss",      dur: "200ms", ease: "ease-in",  what: "opacity 1→0" },
            { name: "Skeleton shimmer",   dur: "1.5s",  ease: "linear ∞", what: "background-position" },
          ].map((p) => (
            <div
              key={p.name}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-3)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: 4,
                }}
              >
                {p.name}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  lineHeight: 1.6,
                }}
              >
                {p.dur} · {p.ease}<br />
                <span style={{ color: "var(--color-primary)" }}>{p.what}</span>
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Skeleton Shimmer Demo">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-4)",
            display: "flex",
            gap: "var(--space-3)",
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "var(--radius-lg)",
              background: `linear-gradient(90deg, var(--color-border-light) 25%, var(--color-surface-warm) 50%, var(--color-border-light) 75%)`,
              backgroundSize: "200% 100%",
              animation: "aibrio-shimmer 1.5s linear infinite",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            {[80, 60, 40].map((w, i) => (
              <div
                key={i}
                style={{
                  height: 12,
                  width: `${w}%`,
                  borderRadius: "var(--radius-sm)",
                  background: `linear-gradient(90deg, var(--color-border-light) 25%, var(--color-surface-warm) 50%, var(--color-border-light) 75%)`,
                  backgroundSize: "200% 100%",
                  animation: `aibrio-shimmer 1.5s linear infinite`,
                  animationDelay: `${i * 100}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </SubSection>

      <SubSection title="Reduced Motion Rule">
        <div
          style={{
            background: "var(--color-warning-bg)",
            border: "1px solid rgba(142,90,32,0.18)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-3) var(--space-4)",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--color-warning)",
              marginBottom: "var(--space-2)",
            }}
          >
            @media (prefers-reduced-motion: reduce)
          </div>
          <ul
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 13,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              margin: 0,
              padding: "0 0 0 16px",
            }}
          >
            <li>animation-duration: 0.01ms !important</li>
            <li>animation-iteration-count: 1 !important</li>
            <li>transition-duration: 0.01ms !important</li>
            <li>scroll-behavior: auto (smooth 비활성화)</li>
            <li>shimmer, toast slide, accordion expand 애니메이션 제거</li>
          </ul>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
