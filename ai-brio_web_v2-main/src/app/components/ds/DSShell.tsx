import { type ReactNode, useState } from "react";

interface NavItem {
  id: string;
  label: string;
  emoji: string;
  group?: string;
}

const NAV_ITEMS: NavItem[] = [
  // Foundations
  { id: "variables",      label: "Variables",         emoji: "⚙",  group: "Foundations" },
  { id: "textstyles",     label: "Text Styles",       emoji: "Aa", group: "Foundations" },
  { id: "colors",         label: "Color Variables",   emoji: "🎨", group: "Foundations" },
  { id: "typography",     label: "Typography",        emoji: "T",  group: "Foundations" },
  { id: "spacing",        label: "Spacing Scale",     emoji: "↔",  group: "Foundations" },
  { id: "elevation",      label: "Radius & Shadow",   emoji: "◻",  group: "Foundations" },
  // Base Components
  { id: "buttons",        label: "Button",            emoji: "⬜", group: "Components" },
  { id: "cards",          label: "Card",              emoji: "🗂",  group: "Components" },
  { id: "inputs",         label: "Input / Form",      emoji: "✏",  group: "Components" },
  { id: "formelements",   label: "Checkbox · Radio",  emoji: "☑",  group: "Components" },
  { id: "tags",           label: "Tag / Badge",       emoji: "🏷",  group: "Components" },
  { id: "accordion",      label: "Accordion",         emoji: "▶",  group: "Components" },
  { id: "tabsbreadcrumb", label: "Tabs · Breadcrumb", emoji: "📑", group: "Components" },
  { id: "productcontrols",label: "Qty · Rating",      emoji: "⭐", group: "Components" },
  // Feedback
  { id: "notices",        label: "Inline Notice",     emoji: "📢", group: "Feedback" },
  { id: "emptystate",     label: "Empty State",       emoji: "◯",  group: "Feedback" },
  { id: "tooltip",        label: "Tooltip",           emoji: "💬", group: "Feedback" },
  { id: "stock",          label: "Stock Status",      emoji: "📦", group: "Feedback" },
  { id: "overlay",        label: "Modal · Toast",     emoji: "🪟",  group: "Feedback" },
  // Patterns
  { id: "motion",         label: "Motion Tokens",     emoji: "✨", group: "Patterns" },
  { id: "hero",           label: "Sample Hero",       emoji: "🖼",  group: "Patterns" },
  { id: "productcard",    label: "Product Card",      emoji: "🛒",  group: "Patterns" },
  // Global Components
  { id: "globalcomponents", label: "Global Components", emoji: "🌐", group: "Global" },
];

const NAV_GROUPS = ["Foundations", "Components", "Feedback", "Patterns", "Global"] as const;

interface Props {
  children: ReactNode;
}

export function DSShell({ children }: Props) {
  const [active, setActive] = useState("variables");

  const scrollTo = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="aibrio"
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "var(--color-bg)",
        fontFamily: "var(--font-kr-body)",
        color: "var(--color-text-primary)",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          position: "sticky",
          top: 0,
          width: 224,
          minWidth: 224,
          height: "100vh",
          background: "var(--color-surface)",
          borderRight: "1px solid var(--color-border-light)",
          padding: "var(--space-4) var(--space-3)",
          overflowY: "auto",
          zIndex: 100,
          display: "flex",
          flexDirection: "column",
          scrollbarWidth: "none",
        }}
      >
        {/* Logo */}
        <div style={{ marginBottom: "var(--space-4)" }}>
          <div
            style={{
              fontFamily: "var(--font-en-display)",
              fontSize: 18,
              fontWeight: 700,
              color: "var(--color-primary)",
              letterSpacing: "-0.02em",
              marginBottom: 2,
            }}
          >
            AiBrio DS
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
              letterSpacing: "0.02em",
            }}
          >
            v1.2 · Organic Warmth + Serif Authority
          </div>
        </div>

        {/* Navigation grouped */}
        <nav style={{ flex: 1 }}>
          {NAV_GROUPS.map((group) => {
            const items = NAV_ITEMS.filter((i) => i.group === group);
            return (
              <div key={group} style={{ marginBottom: "var(--space-3)" }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    fontWeight: 600,
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "0 8px",
                    marginBottom: 4,
                  }}
                >
                  {group}
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {items.map((item) => (
                    <li key={item.id} style={{ marginBottom: 1 }}>
                      <button
                        onClick={() => scrollTo(item.id)}
                        style={{
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          gap: 7,
                          fontFamily: "var(--font-kr-body)",
                          fontSize: 12,
                          fontWeight: active === item.id ? 600 : 400,
                          color: active === item.id
                            ? "var(--color-primary-dark)"
                            : "var(--color-text-secondary)",
                          background: active === item.id
                            ? "var(--color-primary-subtle)"
                            : "transparent",
                          border: "none",
                          borderRadius: "var(--radius-sm)",
                          borderLeft: active === item.id
                            ? "2px solid var(--color-primary)"
                            : "2px solid transparent",
                          padding: "4px 8px",
                          cursor: "pointer",
                          textAlign: "left",
                          transition: "background 150ms ease-out, color 150ms ease-out",
                          lineHeight: 1.5,
                        }}
                        onMouseEnter={(e) => {
                          if (active !== item.id) {
                            (e.currentTarget as HTMLButtonElement).style.background =
                              "var(--color-primary-subtle)";
                            (e.currentTarget as HTMLButtonElement).style.color =
                              "var(--color-primary)";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (active !== item.id) {
                            (e.currentTarget as HTMLButtonElement).style.background =
                              "transparent";
                            (e.currentTarget as HTMLButtonElement).style.color =
                              "var(--color-text-secondary)";
                          }
                        }}
                      >
                        <span style={{ fontSize: 11, width: 14, flexShrink: 0 }}>
                          {item.emoji}
                        </span>
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div
          style={{
            paddingTop: "var(--space-3)",
            borderTop: "1px solid var(--color-border-light)",
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "var(--color-text-muted)",
            lineHeight: 1.7,
          }}
        >
          Primary: Sage Green #2D6A4F<br />
          Accent CTA: Amber Dark #BC8A5F<br />
          23 sections · Global Components 포함
        </div>
      </aside>

      {/* Main content */}
      <main
        id="main-content"
        style={{
          flex: 1,
          minWidth: 0,
          padding: "var(--space-7) var(--space-5)",
          maxWidth: "calc(var(--container-max) + var(--space-5) * 2)",
        }}
      >
        {children}
      </main>
    </div>
  );
}