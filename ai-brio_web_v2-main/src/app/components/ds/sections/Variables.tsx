import { useState } from "react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

/* ─── Figma Variables Panel ────────────────────────────────── */

type CollectionKey = "color" | "spacing" | "radius" | "motion" | "zindex";

interface VarGroup {
  group: string;
  vars: { name: string; value: string; type: "color" | "number" | "string" }[];
}

const COLOR_GROUPS: VarGroup[] = [
  {
    group: "Primary",
    vars: [
      { name: "color-primary",        value: "#2D6A4F", type: "color" },
      { name: "color-primary-light",  value: "#40916C", type: "color" },
      { name: "color-primary-dark",   value: "#1B4332", type: "color" },
      { name: "color-primary-subtle", value: "#E8F0EB", type: "color" },
    ],
  },
  {
    group: "Accent",
    vars: [
      { name: "color-accent",         value: "#DDA15E", type: "color" },
      { name: "color-accent-light",   value: "#E8BD85", type: "color" },
      { name: "color-accent-dark",    value: "#BC8A5F", type: "color" },
      { name: "color-accent-subtle",  value: "#FDF3E4", type: "color" },
    ],
  },
  {
    group: "Neutral",
    vars: [
      { name: "color-bg",             value: "#FDFCF8", type: "color" },
      { name: "color-surface",        value: "#FFFFFF", type: "color" },
      { name: "color-surface-warm",   value: "#F0EDE5", type: "color" },
      { name: "color-border",         value: "#E2DED5", type: "color" },
      { name: "color-border-light",   value: "#EDE9DF", type: "color" },
    ],
  },
  {
    group: "Text",
    vars: [
      { name: "color-text-primary",   value: "#1A1A1A", type: "color" },
      { name: "color-text-secondary", value: "#4A4A4A", type: "color" },
      { name: "color-text-muted",     value: "#6B6B6B", type: "color" },
      { name: "color-text-inverse",   value: "#FFFFFF", type: "color" },
      { name: "color-text-on-primary",value: "#FFFFFF", type: "color" },
      { name: "color-text-on-accent", value: "#1A1A1A", type: "color" },
    ],
  },
  {
    group: "Semantic",
    vars: [
      { name: "color-success",        value: "#3C8F66", type: "color" },
      { name: "color-warning",        value: "#8E5A20", type: "color" },
      { name: "color-warning-bg",     value: "#FDF3E4", type: "color" },
      { name: "color-error",          value: "#C1292E", type: "color" },
      { name: "color-info",           value: "#3A7CA5", type: "color" },
    ],
  },
  {
    group: "Alias / Semantic",
    vars: [
      { name: "color-focus-ring",               value: "↗ color-primary",                 type: "color" },
      { name: "color-focus-ring-soft",          value: "↗ color-primary-subtle",           type: "color" },
      { name: "color-button-primary-bg",        value: "↗ color-primary",                 type: "color" },
      { name: "color-button-primary-bg-hover",  value: "↗ color-primary-dark",            type: "color" },
      { name: "color-button-primary-bg-active", value: "↗ color-primary-dark",            type: "color" },
      { name: "color-button-accent-bg",         value: "↗ color-accent-dark",             type: "color" },
      { name: "color-button-accent-bg-hover",   value: "↗ color-accent",                  type: "color" },
      { name: "color-button-accent-bg-active",  value: "↗ color-accent-dark",             type: "color" },
    ],
  },
];

const SPACING_VARS: VarGroup[] = [
  {
    group: "Spacing Scale (8px base)",
    vars: [
      { name: "space-0", value: "0",    type: "number" },
      { name: "space-1", value: "4px",  type: "number" },
      { name: "space-2", value: "8px",  type: "number" },
      { name: "space-3", value: "16px", type: "number" },
      { name: "space-4", value: "24px", type: "number" },
      { name: "space-5", value: "32px", type: "number" },
      { name: "space-6", value: "48px", type: "number" },
      { name: "space-7", value: "64px", type: "number" },
      { name: "space-8", value: "80px", type: "number" },
      { name: "space-9", value: "96px", type: "number" },
    ],
  },
  {
    group: "Layout",
    vars: [
      { name: "container-max",             value: "1200px", type: "number" },
      { name: "header-height-mobile",      value: "56px",   type: "number" },
      { name: "header-height-mobile-s",    value: "48px",   type: "number" },
      { name: "header-height-desktop",     value: "80px",   type: "number" },
      { name: "header-height-desktop-s",   value: "56px",   type: "number" },
    ],
  },
];

const RADIUS_VARS: VarGroup[] = [
  {
    group: "Border Radius",
    vars: [
      { name: "radius-xs",   value: "2px",    type: "number" },
      { name: "radius-sm",   value: "4px",    type: "number" },
      { name: "radius-md",   value: "6px",    type: "number" },
      { name: "radius-lg",   value: "8px",    type: "number" },
      { name: "radius-xl",   value: "12px",   type: "number" },
      { name: "radius-2xl",  value: "16px",   type: "number" },
      { name: "radius-full", value: "9999px", type: "number" },
    ],
  },
  {
    group: "Shadow",
    vars: [
      { name: "shadow-sm", value: "0 1px 3px rgba(0,0,0,0.04)",  type: "string" },
      { name: "shadow-md", value: "0 2px 8px rgba(0,0,0,0.06)",  type: "string" },
      { name: "shadow-lg", value: "0 4px 16px rgba(0,0,0,0.10)", type: "string" },
      { name: "shadow-xl", value: "0 8px 32px rgba(0,0,0,0.12)", type: "string" },
    ],
  },
];

const MOTION_VARS: VarGroup[] = [
  {
    group: "Duration",
    vars: [
      { name: "duration-instant", value: "100ms", type: "string" },
      { name: "duration-fast",    value: "200ms", type: "string" },
      { name: "duration-normal",  value: "300ms", type: "string" },
      { name: "duration-slow",    value: "400ms", type: "string" },
    ],
  },
  {
    group: "Easing",
    vars: [
      { name: "ease-out",    value: "cubic-bezier(0.25, 0.46, 0.45, 0.94)", type: "string" },
      { name: "ease-in",     value: "cubic-bezier(0.55, 0.085, 0.68, 0.53)",type: "string" },
      { name: "ease-in-out", value: "cubic-bezier(0.42, 0, 0.58, 1)",       type: "string" },
    ],
  },
];

const ZINDEX_VARS: VarGroup[] = [
  {
    group: "Z-index Layers",
    vars: [
      { name: "z-skeleton",          value: "1",    type: "number" },
      { name: "z-floating-cs",       value: "900",  type: "number" },
      { name: "z-header",            value: "1000", type: "number" },
      { name: "z-header-dropdown",   value: "1100", type: "number" },
      { name: "z-mobile-drawer",     value: "1500", type: "number" },
      { name: "z-overlay-backdrop",  value: "1800", type: "number" },
      { name: "z-tooltip",           value: "1900", type: "number" },
      { name: "z-modal",             value: "2000", type: "number" },
      { name: "z-toast",             value: "2100", type: "number" },
    ],
  },
];

const COLLECTIONS: { key: CollectionKey; label: string; icon: string; groups: VarGroup[] }[] = [
  { key: "color",   label: "Color",   icon: "🎨", groups: COLOR_GROUPS },
  { key: "spacing", label: "Spacing", icon: "↔",  groups: SPACING_VARS },
  { key: "radius",  label: "Radius & Shadow", icon: "◻",  groups: RADIUS_VARS },
  { key: "motion",  label: "Motion",  icon: "✨", groups: MOTION_VARS },
  { key: "zindex",  label: "Z-index", icon: "📐", groups: ZINDEX_VARS },
];

function isAlias(v: string) {
  return v.startsWith("↗");
}

function isHex(v: string) {
  return /^#[0-9A-Fa-f]{3,8}$/.test(v);
}

function ColorSwatch({ hex }: { hex: string }) {
  const isLight = ["#FFFFFF", "#FDFCF8", "#F0EDE5", "#EDE9DF", "#E8F0EB", "#FDF3E4", "#E8BD85"].includes(hex);
  return (
    <span
      style={{
        display: "inline-block",
        width: 14,
        height: 14,
        borderRadius: 3,
        background: hex,
        border: isLight ? "1px solid var(--color-border)" : "1px solid transparent",
        flexShrink: 0,
        verticalAlign: "middle",
      }}
    />
  );
}

function SpacingBar({ value }: { value: string }) {
  const px = parseInt(value) || 0;
  const w = Math.min(px, 96);
  return (
    <span
      style={{
        display: "inline-block",
        width: w,
        height: 8,
        background: "var(--color-primary-subtle)",
        borderRight: "2px solid var(--color-primary)",
        borderRadius: 2,
        verticalAlign: "middle",
        flexShrink: 0,
        minWidth: 4,
      }}
    />
  );
}

function RadiusDemo({ value }: { value: string }) {
  const px = parseInt(value) || 0;
  const r = Math.min(px, 20);
  return (
    <span
      style={{
        display: "inline-block",
        width: 20,
        height: 20,
        border: "2px solid var(--color-primary)",
        borderRadius: r,
        flexShrink: 0,
        verticalAlign: "middle",
      }}
    />
  );
}

function MotionBar({ varName, value }: { varName: string; value: string }) {
  const isDuration = varName.includes("duration");
  if (isDuration) {
    const ms = parseInt(value);
    const w = (ms / 400) * 80;
    return (
      <span
        style={{
          display: "inline-block",
          width: w,
          height: 6,
          background: "var(--color-accent-dark)",
          borderRadius: 3,
          flexShrink: 0,
          verticalAlign: "middle",
        }}
      />
    );
  }
  return null;
}

function ZIndexBar({ value }: { value: string }) {
  const num = parseInt(value);
  const logW = num === 1 ? 4 : Math.min((Math.log10(num) / Math.log10(2100)) * 80, 80);
  return (
    <span
      style={{
        display: "inline-block",
        width: logW,
        height: 6,
        background: "var(--color-info)",
        borderRadius: 3,
        opacity: 0.6,
        flexShrink: 0,
        verticalAlign: "middle",
      }}
    />
  );
}

function VarRow({
  varData,
  collection,
  isLast,
}: {
  varData: { name: string; value: string; type: "color" | "number" | "string" };
  collection: CollectionKey;
  isLast: boolean;
}) {
  const alias = isAlias(varData.value);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "5px 12px 5px 24px",
        borderBottom: isLast ? "none" : "1px solid var(--color-border-light)",
        gap: 8,
        minHeight: 32,
      }}
    >
      {/* Name */}
      <div
        style={{
          flex: "0 0 260px",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: alias ? "var(--color-text-muted)" : "var(--color-text-secondary)",
          letterSpacing: "0.01em",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        {/* type icon */}
        <span style={{ color: "var(--color-text-muted)", fontSize: 9, width: 10 }}>
          {varData.type === "color" ? "●" : varData.type === "number" ? "#" : "S"}
        </span>
        <span>--{varData.name}</span>
      </div>

      {/* Visual preview */}
      <div style={{ flex: "0 0 100px", display: "flex", alignItems: "center", gap: 6 }}>
        {collection === "color" && !alias && isHex(varData.value) && (
          <ColorSwatch hex={varData.value} />
        )}
        {collection === "spacing" && !alias && (
          <SpacingBar value={varData.value} />
        )}
        {collection === "radius" && varData.name.startsWith("radius") && (
          <RadiusDemo value={varData.value} />
        )}
        {collection === "motion" && (
          <MotionBar varName={varData.name} value={varData.value} />
        )}
        {collection === "zindex" && (
          <ZIndexBar value={varData.value} />
        )}
      </div>

      {/* Value */}
      <div
        style={{
          flex: 1,
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: alias ? "var(--color-primary)" : "var(--color-text-muted)",
          letterSpacing: "0.01em",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {varData.value}
      </div>
    </div>
  );
}

export function VariablesSection() {
  const [activeCollection, setActiveCollection] = useState<CollectionKey>("color");
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

  const collection = COLLECTIONS.find((c) => c.key === activeCollection)!;

  const toggleGroup = (group: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  };

  return (
    <SectionWrapper
      id="variables"
      title="Variables"
      description="Figma Variables Collection 구조로 본 디자인 토큰. Color / Spacing / Radius & Shadow / Motion / Z-index 5개 컬렉션."
    >
      <SubSection title="Figma Variables Panel">
        {/* Panel container */}
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
            boxShadow: "var(--shadow-md)",
            maxWidth: 800,
          }}
        >
          {/* Panel header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderBottom: "1px solid var(--color-border-light)",
              background: "var(--color-bg)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-en-display)",
                fontSize: 13,
                fontWeight: 600,
                color: "var(--color-text-primary)",
              }}
            >
              Variables
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  padding: "2px 6px",
                  background: "var(--color-primary-subtle)",
                  borderRadius: "var(--radius-sm)",
                  color: "var(--color-primary)",
                }}
              >
                AiBrio DS v1.2
              </span>
            </div>
          </div>

          <div style={{ display: "flex" }}>
            {/* Collection sidebar */}
            <div
              style={{
                width: 160,
                minWidth: 160,
                borderRight: "1px solid var(--color-border-light)",
                background: "var(--color-bg)",
                padding: "8px 0",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  color: "var(--color-text-muted)",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "4px 12px 8px",
                }}
              >
                Collections
              </div>
              {COLLECTIONS.map((col) => (
                <button
                  key={col.key}
                  onClick={() => setActiveCollection(col.key)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "6px 12px",
                    background:
                      activeCollection === col.key
                        ? "var(--color-primary-subtle)"
                        : "transparent",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 12,
                    fontWeight: activeCollection === col.key ? 600 : 400,
                    color:
                      activeCollection === col.key
                        ? "var(--color-primary-dark)"
                        : "var(--color-text-secondary)",
                    borderLeft:
                      activeCollection === col.key
                        ? "2px solid var(--color-primary)"
                        : "2px solid transparent",
                    transition: "all 150ms ease-out",
                  }}
                >
                  <span style={{ fontSize: 11, width: 16 }}>{col.icon}</span>
                  {col.label}
                </button>
              ))}
            </div>

            {/* Variable list */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {/* Column header */}
              <div
                style={{
                  display: "flex",
                  padding: "6px 12px 6px 24px",
                  borderBottom: "1px solid var(--color-border)",
                  background: "var(--color-bg)",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    flex: "0 0 260px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Name
                </div>
                <div
                  style={{
                    flex: "0 0 100px",
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Preview
                </div>
                <div
                  style={{
                    flex: 1,
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: "var(--color-text-muted)",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  Value
                </div>
              </div>

              {/* Groups */}
              {collection.groups.map((grp) => {
                const collapsed = collapsedGroups.has(grp.group);
                return (
                  <div key={grp.group}>
                    {/* Group header */}
                    <button
                      onClick={() => toggleGroup(grp.group)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "5px 12px",
                        background: "var(--color-surface-warm)",
                        border: "none",
                        borderBottom: "1px solid var(--color-border-light)",
                        cursor: "pointer",
                        textAlign: "left",
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 11,
                        fontWeight: 600,
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          transition: "transform 200ms ease-out",
                          transform: collapsed ? "rotate(0deg)" : "rotate(90deg)",
                          fontSize: 9,
                          color: "var(--color-text-muted)",
                        }}
                      >
                        ▶
                      </span>
                      {grp.group}
                      <span
                        style={{
                          marginLeft: "auto",
                          fontFamily: "var(--font-mono)",
                          fontSize: 9,
                          color: "var(--color-text-muted)",
                          fontWeight: 400,
                        }}
                      >
                        {grp.vars.length}
                      </span>
                    </button>

                    {/* Variable rows */}
                    {!collapsed &&
                      grp.vars.map((v, idx) => (
                        <VarRow
                          key={v.name}
                          varData={v}
                          collection={activeCollection}
                          isLast={idx === grp.vars.length - 1}
                        />
                      ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SubSection>

      {/* Summary stats */}
      <SubSection title="Collection Summary">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: "var(--space-3)",
          }}
        >
          {COLLECTIONS.map((col) => {
            const total = col.groups.reduce((sum, g) => sum + g.vars.length, 0);
            return (
              <div
                key={col.key}
                style={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border-light)",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-3)",
                  cursor: "pointer",
                  transition: "box-shadow 200ms ease-out",
                }}
                onClick={() => setActiveCollection(col.key)}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-md)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLDivElement).style.boxShadow = "none")
                }
              >
                <div style={{ fontSize: 20, marginBottom: 6 }}>{col.icon}</div>
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                    marginBottom: 2,
                  }}
                >
                  {col.label}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: "var(--color-text-muted)",
                  }}
                >
                  {total} variables · {col.groups.length} groups
                </div>
              </div>
            );
          })}
          {/* Total */}
          <div
            style={{
              background: "var(--color-primary-subtle)",
              border: "1px solid var(--color-primary-subtle)",
              borderRadius: "var(--radius-lg)",
              padding: "var(--space-3)",
            }}
          >
            <div style={{ fontSize: 20, marginBottom: 6 }}>∑</div>
            <div
              style={{
                fontFamily: "var(--font-en-display)",
                fontSize: 13,
                fontWeight: 700,
                color: "var(--color-primary-dark)",
                marginBottom: 2,
              }}
            >
              Total
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--color-primary)",
              }}
            >
              {COLLECTIONS.reduce(
                (sum, c) => sum + c.groups.reduce((s, g) => s + g.vars.length, 0),
                0
              )}{" "}
              variables
            </div>
          </div>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}