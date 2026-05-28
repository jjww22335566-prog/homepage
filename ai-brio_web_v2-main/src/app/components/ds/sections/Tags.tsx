import { SectionWrapper, SubSection } from "../SectionWrapper";

interface BadgeProps {
  label: string;
  bg: string;
  color: string;
  radius?: string;
  size?: "sm" | "md";
}

function Badge({ label, bg, color, radius = "var(--radius-sm)", size = "md" }: BadgeProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-1)",
        fontFamily: "var(--font-kr-body)",
        fontSize: size === "sm" ? 11 : 12,
        fontWeight: 500,
        padding: size === "sm" ? "2px 6px" : "4px 10px",
        borderRadius: radius,
        background: bg,
        color: color,
      }}
    >
      {label}
    </span>
  );
}

export function TagsSection() {
  return (
    <SectionWrapper
      id="tags"
      title="Tag / Badge"
      description="Primary tag: primary-subtle bg + primary text. Warning/Accent tag: warning-bg + warning text. radius-sm(4px) 기본."
    >
      <SubSection title="Badge Variants">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-4)" }}>
          <Badge label="세이지 그린 태그"     bg="var(--color-primary-subtle)" color="var(--color-primary)" />
          <Badge label="앰버 / 주의 태그"    bg="var(--color-warning-bg)"     color="var(--color-warning)" />
          <Badge label="Active"             bg="var(--color-primary)"        color="white" />
          <Badge label="Pending"            bg="var(--color-border)"         color="var(--color-text-muted)" />
          <Badge label="KC 인증" bg="var(--color-primary-subtle)" color="var(--color-primary-dark)" radius="var(--radius-md)" />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-4)" }}>
          {/* Small tag variants */}
          <Badge label="소아재활 전문의"  bg="var(--color-primary-subtle)" color="var(--color-primary)"      size="sm" />
          <Badge label="특허 기반"       bg="var(--color-warning-bg)"     color="var(--color-warning)"     size="sm" />
          <Badge label="KC 인증 준비중"  bg="var(--color-border)"         color="var(--color-text-muted)"  size="sm" />
          <Badge label="인기"            bg="var(--color-accent-dark)"    color="var(--color-text-on-accent)" size="sm" />
          <Badge label="신규"            bg="var(--color-primary)"        color="white"                    size="sm" />
        </div>
      </SubSection>

      <SubSection title="Status / Pill Badges">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
          {[
            { label: "재고 있음",   bg: "rgba(60,143,102,0.12)",      color: "var(--color-success)",  dot: "#3C8F66" },
            { label: "재고 소진임박", bg: "var(--color-warning-bg)",     color: "var(--color-warning)",  dot: "#8E5A20" },
            { label: "품절",        bg: "rgba(193,41,46,0.08)",        color: "var(--color-error)",    dot: "#C1292E" },
            { label: "배송 완료",   bg: "rgba(60,143,102,0.12)",       color: "var(--color-success)",  dot: "#3C8F66" },
            { label: "결제 대기",   bg: "var(--color-warning-bg)",     color: "var(--color-warning)",  dot: "#8E5A20" },
            { label: "취소됨",      bg: "rgba(193,41,46,0.08)",        color: "var(--color-error)",    dot: "#C1292E" },
          ].map((s) => (
            <span
              key={s.label}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 10px",
                borderRadius: "var(--radius-full)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                fontWeight: 600,
                background: s.bg,
                color: s.color,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "var(--radius-full)",
                  background: s.dot,
                  flexShrink: 0,
                }}
              />
              {s.label}
            </span>
          ))}
        </div>
      </SubSection>

      <SubSection title="Tag Token Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { variant: "Primary tag",    bg: "--color-primary-subtle",  text: "--color-primary",       radius: "--radius-sm" },
            { variant: "Accent/Warning", bg: "--color-warning-bg",      text: "--color-warning",       radius: "--radius-sm" },
            { variant: "Status active",  bg: "--color-primary",         text: "white",                 radius: "--radius-sm" },
            { variant: "Status pending", bg: "--color-border",          text: "--color-text-muted",    radius: "--radius-sm" },
            { variant: "Trust badge",    bg: "--color-primary-subtle",  text: "--color-primary-dark",  radius: "--radius-md" },
          ].map((row, i, arr) => (
            <div
              key={row.variant}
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
                  width: 130,
                  minWidth: 130,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.variant}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  flex: 1,
                }}
              >
                bg: {row.bg} · color: {row.text} · radius: {row.radius}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
