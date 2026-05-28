import { SectionWrapper, SubSection } from "../SectionWrapper";

const SPACE_TOKENS = [
  { token: "--space-0", px: 0,  label: "0",    usage: "—" },
  { token: "--space-1", px: 4,  label: "4px",  usage: "Optical: icon gap, tight badge padding" },
  { token: "--space-2", px: 8,  label: "8px",  usage: "Base: compact padding, list item gaps" },
  { token: "--space-3", px: 16, label: "16px", usage: "Standard: component padding, card gaps" },
  { token: "--space-4", px: 24, label: "24px", usage: "Comfortable: section inner padding" },
  { token: "--space-5", px: 32, label: "32px", usage: "Section: between related sections" },
  { token: "--space-6", px: 48, label: "48px", usage: "Section: between distinct sections" },
  { token: "--space-7", px: 64, label: "64px", usage: "Major: hero padding, page-level spacing" },
  { token: "--space-8", px: 80, label: "80px", usage: "Generous: homepage section gaps (desktop)" },
  { token: "--space-9", px: 96, label: "96px", usage: "Maximum: top-level page sections" },
];

export function SpacingSection() {
  const maxPx = 96;

  return (
    <SectionWrapper
      id="spacing"
      title="Spacing Scale"
      description="기본 단위 8px. 모든 간격은 8px 배수. 4px는 optical adjustment 전용."
    >
      <SubSection title="Space Tokens">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-3) var(--space-4)",
          }}
        >
          {SPACE_TOKENS.map((row, i) => (
            <div
              key={row.token}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-3)",
                marginBottom: i < SPACE_TOKENS.length - 1 ? "var(--space-2)" : 0,
              }}
            >
              {/* Token name */}
              <div
                style={{
                  width: 100,
                  minWidth: 100,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-primary)",
                }}
              >
                {row.token}
              </div>
              {/* px value */}
              <div
                style={{
                  width: 40,
                  minWidth: 40,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-text-secondary)",
                  textAlign: "right",
                }}
              >
                {row.label}
              </div>
              {/* Bar */}
              <div
                style={{
                  flex: 1,
                  height: 20,
                  background:
                    row.px === 0
                      ? "transparent"
                      : "var(--color-primary-subtle)",
                  border:
                    row.px === 0
                      ? "1px dashed var(--color-border)"
                      : "1px solid var(--color-primary)",
                  borderRadius: "var(--radius-sm)",
                  width: row.px === 0 ? 24 : `${(row.px / maxPx) * 100}%`,
                  maxWidth: "100%",
                  transition: "width 200ms ease-out",
                }}
              />
              {/* Usage */}
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-muted)",
                  minWidth: 280,
                }}
              >
                {row.usage}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Section & Component Sizing">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-3)",
          }}
        >
          {[
            { label: "모바일 섹션 간격",     value: "40px",         note: "--space-5 + 8px optical" },
            { label: "데스크톱 섹션 간격",   value: "64px",         note: "--space-7" },
            { label: "카드 패딩 (모바일)",   value: "16px",         note: "--space-3" },
            { label: "카드 패딩 (데스크톱)", value: "24px",         note: "--space-4" },
            { label: "컨테이너 최대 너비",   value: "1200px",       note: "--container-max" },
            { label: "컨테이너 패딩 (모바일)",value: "16px LR",     note: "--space-3" },
            { label: "컨테이너 패딩 (데스크)",value: "24px LR",     note: "--space-4" },
            { label: "CTA Button 높이",      value: "48px",         note: "모바일 + 데스크톱 동일" },
            { label: "Touch Target 최소",    value: "44 × 44px",    note: "모바일 필수" },
            { label: "Input 높이",           value: "48px",         note: "모바일 + 데스크톱 동일" },
            { label: "Header (모바일)",      value: "56px / 48px",  note: "initial / shrunk" },
            { label: "Header (데스크톱)",    value: "80px / 56px",  note: "initial / shrunk" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-3)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "var(--space-2)",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--color-text-muted)",
                    marginTop: 2,
                  }}
                >
                  {item.note}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-primary)",
                  whiteSpace: "nowrap",
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
