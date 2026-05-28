import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

const ITEMS = [
  {
    id: "a1",
    q: "매트리스 소재는 어떻게 되나요?",
    a: "AiBrio 바디매트리스는 친환경 천연 라텍스 코어에 유기농 면 커버로 제작됩니다. 유해물질 무검출 인증 소재만 사용합니다.",
  },
  {
    id: "a2",
    q: "어느 연령대에 적합한가요?",
    a: "생후 0개월부터 36개월까지 사용을 권장합니다. 소아재활 전문의가 발달 단계별 척추 지지력 기준으로 설계했습니다.",
  },
  {
    id: "a3",
    q: "세탁 방법이 어떻게 되나요?",
    a: "커버는 분리 세탁이 가능하며 30°C 이하 찬물 세탁을 권장합니다. 코어는 수분을 흡수하지 않도록 설계되어 있습니다.",
  },
];

export function AccordionSection() {
  const [expanded, setExpanded] = useState<string | null>("a1");

  return (
    <SectionWrapper
      id="accordion"
      title="Accordion"
      description="default: transparent + border-light. hover: surface-warm. expanded: surface. chevron 90° rotate 200ms."
    >
      <SubSection title="Accordion Demo">
        <div
          style={{
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
            maxWidth: 600,
          }}
        >
          {ITEMS.map((item, i) => {
            const isOpen = expanded === item.id;
            return (
              <div
                key={item.id}
                style={{
                  borderBottom:
                    i < ITEMS.length - 1
                      ? "1px solid var(--color-border-light)"
                      : "none",
                }}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "var(--space-3) var(--space-4)",
                    background: isOpen
                      ? "var(--color-surface)"
                      : "transparent",
                    border: "none",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "var(--color-text-primary)",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "background 200ms ease-out",
                  }}
                  onMouseEnter={(e) => {
                    if (!isOpen) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "var(--color-surface-warm)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen) {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }
                  }}
                >
                  {item.q}
                  <ChevronRight
                    size={20}
                    style={{
                      color: "var(--color-text-muted)",
                      transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform 200ms ease-out",
                      flexShrink: 0,
                    }}
                  />
                </button>
                <div
                  style={{
                    maxHeight: isOpen ? 300 : 0,
                    overflow: "hidden",
                    transition: "max-height 300ms ease-out",
                  }}
                >
                  <div
                    style={{
                      padding: "0 var(--space-4) var(--space-4)",
                      fontFamily: "var(--font-kr-body)",
                      fontSize: 14,
                      color: "var(--color-text-secondary)",
                      lineHeight: 1.7,
                    }}
                  >
                    {item.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SubSection>

      <SubSection title="Accordion Token Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { state: "Default",    bg: "transparent",              border: "--color-border-light" },
            { state: "Hover",      bg: "--color-surface-warm",     border: "--color-border" },
            { state: "Expanded",   bg: "--color-surface",          border: "--color-border" },
          ].map((row, i, arr) => (
            <div
              key={row.state}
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
                  width: 80,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.state}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                }}
              >
                bg: {row.bg} · border: {row.border}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
