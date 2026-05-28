import { useState } from "react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

/* ─── Tabs ────────────────────────────────────────────────────── */
interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

interface TabsProps {
  items: TabItem[];
  content?: Record<string, React.ReactNode>;
}

function Tabs({ items, content = {} }: TabsProps) {
  const [active, setActive] = useState(items.find((i) => !i.disabled)?.id ?? items[0].id);

  return (
    <div>
      {/* Tab bar */}
      <div
        role="tablist"
        style={{
          display: "flex",
          borderBottom: "2px solid var(--color-border-light)",
          gap: 0,
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
      >
        {items.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              disabled={tab.disabled}
              onClick={() => !tab.disabled && setActive(tab.id)}
              style={{
                padding: "12px 16px",
                border: "none",
                borderBottom: isActive ? "2px solid var(--color-primary)" : "2px solid transparent",
                marginBottom: -2,
                background: "transparent",
                cursor: tab.disabled ? "not-allowed" : "pointer",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                fontWeight: isActive ? 600 : 500,
                color: tab.disabled
                  ? "var(--color-text-muted)"
                  : isActive
                  ? "var(--color-primary)"
                  : "var(--color-text-secondary)",
                transition: "color 150ms ease-out, background 150ms ease-out",
                display: "flex",
                alignItems: "center",
                gap: 6,
                whiteSpace: "nowrap",
                outline: "none",
              }}
              onMouseEnter={(e) => {
                if (!tab.disabled && !isActive) {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-primary)";
                  (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-warm)";
                }
              }}
              onMouseLeave={(e) => {
                if (!tab.disabled && !isActive) {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                }
              }}
            >
              {tab.label}
              {tab.count !== undefined && (
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    background: isActive ? "var(--color-primary-subtle)" : "var(--color-surface-warm)",
                    color: isActive ? "var(--color-primary)" : "var(--color-text-muted)",
                    padding: "1px 6px",
                    borderRadius: "var(--radius-full)",
                    transition: "background 150ms, color 150ms",
                  }}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab panel */}
      {items.map((tab) => (
        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          hidden={active !== tab.id}
          style={{
            paddingTop: "var(--space-4)",
            paddingLeft: "var(--space-3)",
            paddingRight: "var(--space-3)",
          }}
        >
          {active === tab.id && (
            <div
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 14,
                color: "var(--color-text-secondary)",
                lineHeight: 1.7,
              }}
            >
              {content[tab.id] ?? (
                <span>
                  <strong style={{ color: "var(--color-text-primary)" }}>{tab.label}</strong> 탭의 콘텐츠 영역입니다.
                  content fade-in {`--duration-fast (200ms)`} 적용.
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Breadcrumb ───────────────────────────────────────────────── */
interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="breadcrumb">
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "var(--space-1)",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {items.map((item, idx) => (
          <li key={idx} style={{ display: "flex", alignItems: "center", gap: "var(--space-1)" }}>
            {idx > 0 && (
              <span
                aria-hidden
                style={{
                  color: "var(--color-text-muted)",
                  fontSize: 12,
                  marginRight: 2,
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M4.5 2.5L7.5 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
            {item.current ? (
              <span
                aria-current="page"
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                }}
              >
                {item.label}
              </span>
            ) : (
              <a
                href={item.href ?? "#"}
                onClick={(e) => e.preventDefault()}
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                  transition: "color 150ms ease-out",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text-primary)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-text-muted)")
                }
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ─── Divider ─────────────────────────────────────────────────── */
function Divider({ variant = "standard" }: { variant?: "standard" | "section" | "inset" }) {
  const styles: Record<string, React.CSSProperties> = {
    standard: {
      border: "none",
      borderTop: "1px solid var(--color-border-light)",
      margin: "0",
    },
    section: {
      border: "none",
      borderTop: "1px solid var(--color-border)",
      margin: "var(--space-6) 0",
    },
    inset: {
      border: "none",
      borderTop: "1px solid var(--color-border-light)",
      margin: "0 var(--space-4)",
    },
  };

  return <hr style={styles[variant]} aria-hidden="true" />;
}

/* ─── Link Styles ─────────────────────────────────────────────── */
function LinkStylesDemo() {
  return (
    <div
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border-light)",
        borderRadius: "var(--radius-xl)",
        padding: "var(--space-4)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
      }}
    >
      {[
        { label: "Default link", style: { color: "var(--color-primary)", textDecoration: "underline", textUnderlineOffset: 2, textDecorationColor: "rgba(45,106,79,0.4)" } },
        { label: "Hover link", style: { color: "var(--color-primary-dark)", textDecoration: "underline", textUnderlineOffset: 2 } },
        { label: "Visited link", style: { color: "var(--color-primary-dark)", textDecoration: "underline", textUnderlineOffset: 2, opacity: 0.8 } },
        { label: "Disabled link", style: { color: "var(--color-text-muted)", textDecoration: "none", pointerEvents: "none" as const } },
        { label: "Nav link (header)", style: { color: "var(--color-text-secondary)", textDecoration: "none", fontWeight: 500 } },
        { label: "Footer link", style: { color: "var(--color-text-secondary)", textDecoration: "none" } },
      ].map((link) => (
        <div key={link.label} style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
          <div
            style={{
              width: 140,
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
            }}
          >
            {link.label}
          </div>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 15,
              ...link.style,
            }}
          >
            소아재활 전문의 개발 배경 →
          </a>
        </div>
      ))}
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────────── */
export function TabsBreadcrumbSection() {
  return (
    <SectionWrapper
      id="tabsbreadcrumb"
      title="Tabs · Breadcrumb · Divider · Links"
      description="Tabs: ARIA tablist/tab/tabpanel. Breadcrumb: aria-current=page. Divider: border-light/border. Link styles."
    >
      {/* Tabs */}
      <SubSection title="Tabs (Interactive)">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          <div style={{ padding: "var(--space-4) var(--space-4) 0" }}>
            <Tabs
              items={[
                { id: "detail",  label: "제품 상세",    count: undefined },
                { id: "review",  label: "구매 후기",    count: 24 },
                { id: "qna",     label: "Q&A",          count: 6 },
                { id: "guide",   label: "사용 가이드",  count: undefined },
                { id: "policy",  label: "교환/반품",    count: undefined, disabled: true },
              ]}
              content={{
                detail: <span>제품 상세 정보 콘텐츠. MaruBuri h3 + Pretendard body.</span>,
                review: <span>구매 후기 24개. 별점, 텍스트, 사진 후기 포함.</span>,
                qna: <span>자주 묻는 질문 6건. 아코디언 패턴으로 표시.</span>,
                guide: <span>사용 가이드 및 세탁 방법. PDF 다운로드 링크 포함.</span>,
              }}
            />
          </div>
          <div
            style={{
              padding: "var(--space-3) var(--space-4)",
              borderTop: "1px solid var(--color-border-light)",
              marginTop: "var(--space-3)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              border-bottom: 2px solid --color-border-light · active: 2px solid --color-primary<br />
              Pretendard 500/600 · 15px · padding 12px 16px · hover: surface-warm bg
            </div>
          </div>
        </div>
      </SubSection>

      {/* Breadcrumb */}
      <SubSection title="Breadcrumb">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-3)",
          }}
        >
          {/* Depth 2 */}
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-3) var(--space-4)",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--color-text-muted)", marginBottom: 8 }}>Depth 2</div>
            <Breadcrumb
              items={[
                { label: "홈", href: "/" },
                { label: "바디매트리스", current: true },
              ]}
            />
          </div>

          {/* Depth 3 */}
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-3) var(--space-4)",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--color-text-muted)", marginBottom: 8 }}>Depth 3</div>
            <Breadcrumb
              items={[
                { label: "홈", href: "/" },
                { label: "제품", href: "/products" },
                { label: "AiBrio 바디매트리스 Pro", current: true },
              ]}
            />
          </div>

          {/* Depth 4 */}
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-3) var(--space-4)",
            }}
          >
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--color-text-muted)", marginBottom: 8 }}>Depth 4</div>
            <Breadcrumb
              items={[
                { label: "홈", href: "/" },
                { label: "제품", href: "/products" },
                { label: "바디매트리스", href: "/products/mattress" },
                { label: "AiBrio Pro — L 사이즈", current: true },
              ]}
            />
          </div>
        </div>
        <div
          style={{
            marginTop: "var(--space-2)",
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--color-text-muted)",
            lineHeight: 1.7,
          }}
        >
          text-muted default · text-primary hover · text-primary + w600 current<br />
          separator: chevron 12px · aria-current=page on current item
        </div>
      </SubSection>

      {/* Dividers */}
      <SubSection title="Divider Variants">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-4)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-4)",
          }}
        >
          {[
            { label: "Standard — border-light (default)", variant: "standard" as const },
            { label: "Section — border (stronger)", variant: "section" as const },
            { label: "Inset — with horizontal margin", variant: "inset" as const },
          ].map((d) => (
            <div key={d.label}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  marginBottom: 8,
                }}
              >
                {d.label}
              </div>
              <Divider variant={d.variant} />
            </div>
          ))}
        </div>
      </SubSection>

      {/* Link styles */}
      <SubSection title="Link Styles">
        <LinkStylesDemo />
        <div
          style={{
            marginTop: "var(--space-2)",
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--color-text-muted)",
            lineHeight: 1.7,
          }}
        >
          color-primary + underline offset 2px · hover → primary-dark + full opacity<br />
          '여기', '이곳', '클릭' 링크 텍스트 금지. 링크 목적이 텍스트에 포함.
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
