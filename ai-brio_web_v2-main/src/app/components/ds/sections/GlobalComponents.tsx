/* ============================================================
   AiBrio DS — Global Components Section
   Header · Footer · Breadcrumb · FloatingCS · SectionSubNav
   Desktop/Mobile variants + Accessibility states
   ============================================================ */
import { useState, useRef } from "react";
import {
  MessageCircle,
  ShoppingCart,
  Menu,
  X,
  Search,
  ChevronRight,
  ChevronDown,
  Home,
  Phone,
  Mail,
  MapPin,
  Eye,
  Keyboard,
  SkipForward,
  Smartphone,
  Monitor,
  Info,
} from "lucide-react";
import { SectionWrapper, SubSection } from "../SectionWrapper";
import { GlobalHeader }      from "../../global/GlobalHeader";
import { GlobalFooter }      from "../../global/GlobalFooter";
import { Breadcrumb }        from "../../global/Breadcrumb";
import { FloatingCSButton }  from "../../global/FloatingCSButton";
import { SectionSubNav }     from "../../global/SectionSubNav";
import { MobileDrawer }      from "../../global/MobileDrawer";
import type { SectionType }  from "../../global/types";
import type { BreadcrumbItem } from "../../global/types";

/* ─── Preview Frame Wrapper ─────────────────────────────────── */
function PreviewFrame({
  label,
  width,
  children,
  bg = "var(--color-bg)",
  minHeight,
}: {
  label: string;
  width?: string | number;
  children: React.ReactNode;
  bg?: string;
  minHeight?: string | number;
}) {
  return (
    <div style={{ marginBottom: "var(--space-4)" }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          marginBottom: 8,
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          color: "var(--color-text-muted)",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: width ?? "100%",
          maxWidth: "100%",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          background: bg,
          minHeight,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── Section type selector ─────────────────────────────────── */
function SectionBadge({
  section,
  active,
  onClick,
}: {
  section: SectionType;
  active: boolean;
  onClick: () => void;
}) {
  const labels: Record<SectionType, string> = {
    landing: "랜딩",
    dtx:     "DTx",
    product: "제품",
    brand:   "브랜드",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        padding: "4px 12px",
        borderRadius: "var(--radius-full)",
        border: active
          ? "1.5px solid var(--color-primary)"
          : "1.5px solid var(--color-border)",
        background: active ? "var(--color-primary-subtle)" : "transparent",
        color: active ? "var(--color-primary-dark)" : "var(--color-text-secondary)",
        fontFamily: "var(--font-kr-body)",
        fontSize: 12,
        fontWeight: active ? 600 : 400,
        cursor: "pointer",
        transition: "all 150ms ease-out",
      }}
    >
      {labels[section]}
    </button>
  );
}

/* ─── Spec annotation ───────────────────────────────────────── */
function SpecNote({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 8,
        padding: "10px 14px",
        background: "var(--color-primary-subtle)",
        borderRadius: "var(--radius-md)",
        marginBottom: "var(--space-3)",
        borderLeft: "3px solid var(--color-primary)",
      }}
    >
      <Info size={13} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: 1 }} />
      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 12,
          color: "var(--color-primary-dark)",
          margin: 0,
          lineHeight: 1.7,
        }}
      >
        {children}
      </p>
    </div>
  );
}

/* ─── Token pill ─────────────────────────────────────────────── */
function TokenPill({ name, value }: { name: string; value: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        background: "var(--color-surface)",
        border: "1px solid var(--color-border-light)",
        borderRadius: "var(--radius-sm)",
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        color: "var(--color-text-muted)",
        marginRight: 4,
        marginBottom: 4,
      }}
    >
      <span style={{ color: "var(--color-text-secondary)" }}>{name}</span>
      <span style={{ color: "var(--color-primary)", fontWeight: 600 }}>{value}</span>
    </span>
  );
}

/* ============================================================ */
/* MAIN SECTION                                                  */
/* ============================================================ */
export function GlobalComponentsSection() {
  /* Header preview state */
  const [headerSection, setHeaderSection] = useState<SectionType>("landing");
  const [cartCount, setCartCount]         = useState(0);

  /* Mobile drawer preview */
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState<SectionType>("dtx");

  /* SubNav preview */
  const [subNavSection, setSubNavSection] = useState<"dtx" | "product" | "brand">("dtx");
  const [subNavPath, setSubNavPath]        = useState("/dtx");

  return (
    <SectionWrapper
      id="globalcomponents"
      title="Global Components"
      description="Header · Footer · Breadcrumb · Floating CS · Section SubNav · Mobile Drawer. 모든 인터랙티브 요소 :focus-visible 포함. 재사용 가능한 Auto Layout 구조."
    >

      {/* ══════════════════════════════════════════════════════
          1. GLOBAL HEADER
      ══════════════════════════════════════════════════════ */}
      <SubSection title="1 · Global Header">
        <SpecNote>
          Desktop: 로고 좌측 | 섹션탭(DTx·제품·브랜드) 중앙 | 문의·검색·장바구니 우측 (max-width 1440px, h 80px → 56px 스크롤 축소).{" "}
          Mobile: 로고 중앙 | 문의·장바구니·햄버거 우측 (h 56px). 문의 아이콘은 section-aware 라우팅.
        </SpecNote>

        {/* Controls */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
            marginBottom: "var(--space-3)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
            }}
          >
            현재 섹션:
          </span>
          {(["landing", "dtx", "product", "brand"] as SectionType[]).map((s) => (
            <SectionBadge
              key={s}
              section={s}
              active={headerSection === s}
              onClick={() => setHeaderSection(s)}
            />
          ))}
          <span
            style={{
              marginLeft: 12,
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
            }}
          >
            장바구니:
          </span>
          {[0, 1, 3, 99, 100].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setCartCount(n)}
              style={{
                padding: "3px 9px",
                borderRadius: "var(--radius-full)",
                border:
                  cartCount === n
                    ? "1.5px solid var(--color-primary)"
                    : "1.5px solid var(--color-border)",
                background:
                  cartCount === n ? "var(--color-primary-subtle)" : "transparent",
                color:
                  cartCount === n
                    ? "var(--color-primary-dark)"
                    : "var(--color-text-muted)",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                cursor: "pointer",
              }}
            >
              {n === 100 ? "100" : n}
            </button>
          ))}
        </div>

        {/* Desktop Header Preview */}
        <div style={{ display: "flex", gap: "var(--space-2)", marginBottom: 4, alignItems: "center" }}>
          <Monitor size={13} style={{ color: "var(--color-text-muted)" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)" }}>
            Desktop — static (sticky 비활성, 실제 페이지에서 sticky=true)
          </span>
        </div>
        <PreviewFrame label="Desktop Header" bg="var(--color-bg)">
          <GlobalHeader
            currentSection={headerSection}
            cartCount={cartCount}
            currentPath={
              headerSection === "dtx"
                ? "/dtx"
                : headerSection === "product"
                ? "/product"
                : headerSection === "brand"
                ? "/brand/about"
                : "/"
            }
            sticky={false}
            showSkipLink={false}
          />
        </PreviewFrame>

        {/* Mobile Header Preview (constrained width) */}
        <div style={{ display: "flex", gap: "var(--space-2)", marginBottom: 4, alignItems: "center" }}>
          <Smartphone size={13} style={{ color: "var(--color-text-muted)" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)" }}>
            Mobile — 390px viewport 시뮬레이션
          </span>
        </div>
        <PreviewFrame label="Mobile Header" width={390} bg="var(--color-bg)">
          <GlobalHeader
            currentSection={headerSection}
            cartCount={cartCount}
            currentPath="/"
            sticky={false}
            showSkipLink={false}
          />
        </PreviewFrame>

        {/* Token reference */}
        <div style={{ marginTop: "var(--space-3)", display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="z-index"  value="--z-header: 1000" />
          <TokenPill name="h-init"   value="80px" />
          <TokenPill name="h-shrunk" value="56px" />
          <TokenPill name="scroll"   value="100px threshold" />
          <TokenPill name="max-w"    value="1440px" />
        </div>

        {/* Section-aware contact routing explanation */}
        <div
          style={{
            marginTop: "var(--space-3)",
            padding: "12px 16px",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
              margin: "0 0 8px 0",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Section-Aware Contact Routing
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: 8,
            }}
          >
            {[
              { section: "DTx 섹션",    route: "/dtx/contact",  label: "기술도입·제휴 문의", note: "DTx 전용" },
              { section: "제품 섹션",   route: "/contact",       label: "1:1 문의",           note: "공산품 전용" },
              { section: "랜딩/브랜드", route: "/contact",       label: "1:1 문의",           note: "기본값" },
            ].map((row) => (
              <div
                key={row.section}
                style={{
                  padding: "8px 12px",
                  background: "var(--color-bg)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--color-border-light)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                    marginBottom: 3,
                  }}
                >
                  {row.section}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--color-primary)",
                    marginBottom: 2,
                  }}
                >
                  → {row.route}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 11,
                    color: "var(--color-text-muted)",
                  }}
                >
                  {row.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          2. SKIP-TO-CONTENT PATTERN
      ══════════════════════════════════════════════════════ */}
      <SubSection title="2 · Skip-to-Content 접근성 패턴">
        <SpecNote>
          header 내 DOM 첫 번째 요소. 기본적으로 화면 밖에 위치, Tab 첫 포커스 시에만 상단 고정 바로 노출.
          target: #main-content. 활성 시 주변 배경과 충분한 대비.
        </SpecNote>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--space-3)",
          }}
        >
          {/* Visual state: hidden */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: 8,
                textTransform: "uppercase",
              }}
            >
              기본 상태 (화면 밖, top: -120px)
            </div>
            <div
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-md)",
                padding: "16px",
                position: "relative",
                overflow: "hidden",
                height: 80,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-muted)",
                }}
              >
                (시각적으로 숨겨진 상태)
              </span>
            </div>
          </div>

          {/* Visual state: focused */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: 8,
                textTransform: "uppercase",
              }}
            >
              Tab 포커스 시 (top: 10px 노출)
            </div>
            <div
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-md)",
                padding: "16px",
                position: "relative",
                overflow: "hidden",
                height: 80,
              }}
            >
              {/* Simulated focused skip link */}
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  left: 16,
                  background: "var(--color-primary)",
                  color: "var(--color-text-on-primary)",
                  padding: "8px 18px",
                  borderRadius: "var(--radius-md)",
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 14,
                  fontWeight: 600,
                  boxShadow: "var(--shadow-lg)",
                  outline: "2px solid var(--color-accent)",
                  outlineOffset: 2,
                }}
              >
                본문으로 건너뛰기
              </div>
            </div>
          </div>
        </div>

        {/* Code reference */}
        <div
          style={{
            marginTop: "var(--space-3)",
            padding: "12px 16px",
            background: "var(--color-text-primary)",
            borderRadius: "var(--radius-md)",
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            color: "#a8d9b8",
            lineHeight: 1.8,
          }}
        >
          <span style={{ color: "#6b6b6b" }}>{/* GlobalHeader.tsx 내 — DOM 첫 번째 요소 */}</span>
          {"\n"}<span style={{ color: "#dda15e" }}>{"<a"}</span>
          <span style={{ color: "#40916c" }}>{" href"}</span>
          <span style={{ color: "#fff" }}>{"=\"#main-content\""}</span>
          <span style={{ color: "#40916c" }}>{" className"}</span>
          <span style={{ color: "#fff" }}>{"=\"gc-skip-link\""}</span>
          <span style={{ color: "#dda15e" }}>{">"}</span>
          {"\n  "}본문으로 건너뛰기
          {"\n"}<span style={{ color: "#dda15e" }}>{"</a>"}</span>
          {"\n"}<span style={{ color: "#6b6b6b" }}>{/* CSS: .gc-skip-link:focus-visible { top: 10px; } */}</span>
        </div>

        <div style={{ marginTop: "var(--space-3)", display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="class"    value=".gc-skip-link" />
          <TokenPill name="default"  value="top: -120px" />
          <TokenPill name=":focus"   value="top: 10px" />
          <TokenPill name="z-index"  value="9999" />
          <TokenPill name="target"   value="#main-content" />
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          3. MOBILE DRAWER
      ══════════════════════════════════════════════════════ */}
      <SubSection title="3 · Mobile Drawer">
        <SpecNote>
          우측 슬라이드 패널 (85vw, max 360px). role=&quot;dialog&quot; aria-modal. 포커스 트랩(Tab/Shift+Tab). ESC·배경 클릭·X 버튼으로 닫기.
          1차 메뉴 클릭 시 하위 메뉴 단일 확장. 하단: section-aware 문의 CTA.
        </SpecNote>

        {/* Section selector */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
            marginBottom: "var(--space-3)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
            }}
          >
            현재 섹션:
          </span>
          {(["landing", "dtx", "product", "brand"] as SectionType[]).map((s) => (
            <SectionBadge
              key={s}
              section={s}
              active={drawerSection === s}
              onClick={() => setDrawerSection(s)}
            />
          ))}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            style={{
              marginLeft: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 16px",
              background: "var(--color-primary)",
              color: "var(--color-text-on-primary)",
              border: "none",
              borderRadius: "var(--radius-full)",
              fontFamily: "var(--font-kr-body)",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <Menu size={13} />
            드로어 열기
          </button>
        </div>

        {/* Spec table */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 8,
            marginBottom: "var(--space-3)",
          }}
        >
          {[
            { k: "위치",     v: "우측에서 슬라이드 인" },
            { k: "너비",     v: "85vw (max 360px)" },
            { k: "열기",     v: "translateX(100%) → 0" },
            { k: "닫기",     v: "translateX(0) → 100%" },
            { k: "오버레이", v: "opacity 0 → 0.5" },
            { k: "포커스",   v: "트랩 (Tab 순환)" },
          ].map(({ k, v }) => (
            <div
              key={k}
              style={{
                padding: "8px 12px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  marginBottom: 3,
                }}
              >
                {k}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-primary)",
                }}
              >
                {v}
              </div>
            </div>
          ))}
        </div>

        {/* Drawer — rendered via portal, overlaid on the page */}
        <MobileDrawer
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          currentSection={drawerSection}
          currentPath="/"
        />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="z-index" value="--z-mobile-drawer: 1500" />
          <TokenPill name="width"   value="min(85vw, 360px)" />
          <TokenPill name="open"    value="300ms ease-out" />
          <TokenPill name="close"   value="250ms ease-in" />
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          4. SECTION SUB-NAVIGATION
      ══════════════════════════════════════════════════════ */}
      <SubSection title="4 · Section Sub-Navigation">
        <SpecNote>
          섹션 랜딩 페이지 진입 시 헤더 직하단에 위치하는 탭형 내비게이션.
          DTx · 제품 · 브랜드 각 섹션마다 독립된 항목 세트. sticky 옵션 지원 (top: 80px).
          활성화 정책 조건부 탭은 주황 dot 표시.
        </SpecNote>

        {/* SubNav controls */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
            marginBottom: "var(--space-3)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
            }}
          >
            섹션:
          </span>
          {(["dtx", "product", "brand"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSubNavSection(s);
                setSubNavPath(
                  s === "dtx" ? "/dtx" : s === "product" ? "/product" : "/brand/about"
                );
              }}
              style={{
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                border:
                  subNavSection === s
                    ? "1.5px solid var(--color-primary)"
                    : "1.5px solid var(--color-border)",
                background:
                  subNavSection === s ? "var(--color-primary-subtle)" : "transparent",
                color:
                  subNavSection === s
                    ? "var(--color-primary-dark)"
                    : "var(--color-text-secondary)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              {s === "dtx" ? "DTx" : s === "product" ? "제품" : "브랜드"}
            </button>
          ))}
        </div>

        <PreviewFrame label={`Section SubNav — ${subNavSection} 섹션`}>
          <SectionSubNav
            section={subNavSection}
            currentPath={subNavPath}
            sticky={false}
          />
        </PreviewFrame>

        {/* Active path changer */}
        {subNavSection === "dtx" && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              marginTop: 8,
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
              }}
            >
              활성 탭 변경:
            </span>
            {[
              { label: "개요",      path: "/dtx" },
              { label: "사경재활",  path: "/dtx/torticollis" },
              { label: "연구·임상", path: "/dtx/clinical" },
              { label: "문의",      path: "/dtx/contact" },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => setSubNavPath(item.path)}
                style={{
                  padding: "3px 9px",
                  borderRadius: "var(--radius-sm)",
                  border:
                    subNavPath === item.path
                      ? "1.5px solid var(--color-primary)"
                      : "1.5px solid var(--color-border)",
                  background:
                    subNavPath === item.path
                      ? "var(--color-primary-subtle)"
                      : "transparent",
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  cursor: "pointer",
                  color:
                    subNavPath === item.path
                      ? "var(--color-primary-dark)"
                      : "var(--color-text-muted)",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}

        <div style={{ marginTop: "var(--space-3)", display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="active"   value="border-bottom: 2px solid --color-primary" />
          <TokenPill name="sticky"   value="top: 80px (헤더 높이)" />
          <TokenPill name="overflow" value="scroll on mobile" />
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          5. BREADCRUMB
      ══════════════════════════════════════════════════════ */}
      <SubSection title="5 · Breadcrumb">
        <SpecNote>
          depth 2 이상에서만 렌더링 (items.length {"<"} 2이면 null). 마지막 항목은 aria-current=&quot;page&quot;.
          모바일 4단계 이상: 홈 {">"} … {">"} 상위 {">"} 현재 축약. JSON-LD BreadcrumbList 스키마 자동 삽입.
        </SpecNote>

        {/* Depth 1 — hidden */}
        <div style={{ marginBottom: "var(--space-3)" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
              marginBottom: 6,
              textTransform: "uppercase",
            }}
          >
            Depth 1 (홈) — 렌더링 안 됨
          </div>
          <div
            style={{
              padding: "12px 16px",
              background: "var(--color-surface)",
              border: "1px dashed var(--color-border-light)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <Breadcrumb items={[{ label: "홈", url: "/" }]} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--color-text-muted)",
              }}
            >
              (null 반환 — depth 1)
            </span>
          </div>
        </div>

        {/* Depth 2 */}
        <PreviewFrame label="Depth 2 — 홈 > DTx">
          <div style={{ padding: "0" }}>
            <Breadcrumb
              items={[
                { label: "홈",  url: "/" },
                { label: "DTx" },
              ]}
            />
          </div>
        </PreviewFrame>

        {/* Depth 3 */}
        <PreviewFrame label="Depth 3 — 홈 > DTx > 사경재활">
          <Breadcrumb
            items={[
              { label: "홈",      url: "/" },
              { label: "DTx",     url: "/dtx" },
              { label: "사경재활" },
            ]}
          />
        </PreviewFrame>

        {/* Depth 4 (mobile truncation) */}
        <PreviewFrame label="Depth 4 — 홈 > 제품 > 고객지원 > FAQ (모바일: 홈 > … > 고객지원 > FAQ)">
          <Breadcrumb
            items={[
              { label: "홈",      url: "/" },
              { label: "제품",    url: "/product" },
              { label: "고객지원", url: "/support/faq" },
              { label: "FAQ" },
            ]}
          />
        </PreviewFrame>

        {/* Home icon variant */}
        <PreviewFrame label="홈 아이콘 variant (showHomeIcon=true)">
          <Breadcrumb
            showHomeIcon
            items={[
              { label: "홈",  url: "/" },
              { label: "브랜드", url: "/brand/about" },
              { label: "회사소개" },
            ]}
          />
        </PreviewFrame>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="hide"       value="depth < 2" />
          <TokenPill name="separator"  value="ChevronRight icon" />
          <TokenPill name="current"    value="aria-current=page" />
          <TokenPill name="mobile-4+"  value="... 축약" />
          <TokenPill name="SEO"        value="JSON-LD BreadcrumbList" />
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          6. FLOATING CS BUTTON
      ══════════════════════════════════════════════════════ */}
      <SubSection title="6 · Floating CS Button">
        <SpecNote>
          우하단 고정 플로팅 버튼 (z-index 900, 헤더보다 낮음). Desktop: 아이콘 + 문의 텍스트 pill. Mobile: 원형 아이콘만.
          IntersectionObserver로 footer 진입 시 자동 숨김. 페이지 로드 완료 후 fade-in. section-aware 라우팅.
        </SpecNote>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--space-3)",
            marginBottom: "var(--space-3)",
          }}
        >
          {/* Desktop variant */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: 8,
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Monitor size={11} /> Desktop — 아이콘 + 텍스트
            </div>
            <div
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-lg)",
                padding: "20px",
                display: "flex",
                justifyContent: "flex-end",
                position: "relative",
                minHeight: 80,
              }}
            >
              <FloatingCSButton currentSection="landing" staticPosition />
            </div>
          </div>

          {/* Mobile variant */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                marginBottom: 8,
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <Smartphone size={11} /> Mobile — 원형 아이콘 (CSS auto)
            </div>
            <div
              style={{
                background: "var(--color-bg)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-lg)",
                padding: "20px",
                display: "flex",
                justifyContent: "flex-end",
                position: "relative",
                minHeight: 80,
              }}
            >
              {/* Circle pill for manual preview */}
              <a
                href="/contact"
                className="aibrio gc-focus"
                aria-label="문의"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "var(--color-primary)",
                  color: "var(--color-text-on-primary)",
                  textDecoration: "none",
                  boxShadow: "var(--shadow-lg)",
                }}
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Section variants */}
        <div
          style={{
            display: "flex",
            gap: "var(--space-3)",
            flexWrap: "wrap",
          }}
        >
          {(["landing", "dtx", "product", "brand"] as SectionType[]).map((s) => {
            const url   = s === "dtx" ? "/dtx/contact" : "/contact";
            const label = s === "dtx" ? "기술도입·제휴 문의" : "1:1 문의";
            const isDtx = s === "dtx";
            return (
              <div
                key={s}
                style={{
                  padding: "10px 14px",
                  background: isDtx ? "var(--color-primary-subtle)" : "var(--color-surface)",
                  border: "1px solid var(--color-border-light)",
                  borderRadius: "var(--radius-md)",
                  flex: "1 1 180px",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: "var(--color-text-muted)",
                    marginBottom: 4,
                    textTransform: "uppercase",
                  }}
                >
                  {s} 섹션
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    color: isDtx ? "var(--color-primary)" : "var(--color-text-secondary)",
                    marginBottom: 2,
                  }}
                >
                  → {url}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 12,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {label}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: "var(--space-3)", display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="z-index"   value="--z-floating-cs: 900" />
          <TokenPill name="show"      value="opacity 0→1, translateY 10→0" />
          <TokenPill name="hide"      value="footer 감지 시 opacity 0" />
          <TokenPill name="hover"     value="scale(1.05) + shadow-xl" />
          <TokenPill name="mobile"    value="circle 48px, bottom 16px" />
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          7. GLOBAL FOOTER
      ══════════════════════════════════════════════════════ */}
      <SubSection title="7 · Global Footer">
        <SpecNote>
          Desktop 4열 (브랜드 소개 · 사이트 · 고객센터 · 연락처), Tablet 2열, Mobile 1열 스택.
          연락처 정보는 content_source_required — placeholder 표시, 실제 문안으로 교체 필요.
          이용약관 · 개인정보처리방침 법적 필수 링크 포함.
        </SpecNote>

        <PreviewFrame label="Desktop Footer (4열 그리드)" bg="var(--color-surface-warm)">
          <GlobalFooter />
        </PreviewFrame>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          <TokenPill name="cols-desktop" value="4" />
          <TokenPill name="cols-tablet"  value="2" />
          <TokenPill name="cols-mobile"  value="1" />
          <TokenPill name="bg"           value="--color-surface-warm" />
          <TokenPill name="legal"        value="이용약관 · 개인정보처리방침" />
          <TokenPill name="copyright"    value="동적 연도" />
        </div>
      </SubSection>

      {/* ══════════════════════════════════════════════════════
          8. FOCUS & ACCESSIBILITY SUMMARY
      ══════════════════════════════════════════════════════ */}
      <SubSection title="8 · 접근성 · Focus 패턴 요약">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--space-3)",
          }}
        >
          {[
            {
              icon: <SkipForward size={16} />,
              title: "Skip Link",
              items: [
                "DOM 첫 번째 요소",
                "Tab 첫 포커스 시 노출",
                "target: #main-content",
                "z-index: 9999",
              ],
            },
            {
              icon: <Keyboard size={16} />,
              title: "Header Nav",
              items: [
                "드롭다운: hover 150ms delay",
                "키보드: Tab 순환 가능",
                "aria-expanded on trigger",
                "role=menuitem on items",
              ],
            },
            {
              icon: <Eye size={16} />,
              title: "Mobile Drawer",
              items: [
                "role=dialog aria-modal",
                "포커스 트랩 (Tab/Shift+Tab)",
                "ESC 키 닫기",
                "body overflow:hidden",
              ],
            },
            {
              icon: <MessageCircle size={16} />,
              title: "Floating CS",
              items: [
                "role=link",
                "aria-label 문의/기술도입·제휴 문의",
                "Tab 접근 가능",
                "Enter/Space 활성화",
              ],
            },
            {
              icon: <ChevronRight size={16} />,
              title: "Breadcrumb",
              items: [
                "role=navigation aria-label=브레드크럼",
                "aria-current=page 마지막 항목",
                "JSON-LD BreadcrumbList",
                "depth 1 → null 반환",
              ],
            },
            {
              icon: <Home size={16} />,
              title: "Section SubNav",
              items: [
                "role=navigation",
                "aria-current=page 활성 탭",
                "overflow-x scroll (모바일)",
                "sticky top: 80px 지원",
              ],
            },
          ].map(({ icon, title, items }) => (
            <div
              key={title}
              style={{
                padding: "14px 16px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 10,
                  color: "var(--color-primary)",
                }}
              >
                {icon}
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {title}
                </span>
              </div>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                {items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 6,
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      color: "var(--color-text-muted)",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ color: "var(--color-primary-light)", flexShrink: 0, marginTop: 2 }}>▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Reduced motion note */}
        <div
          style={{
            marginTop: "var(--space-3)",
            padding: "12px 16px",
            background: "var(--color-warning-bg)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--color-accent-light)",
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          <Info size={14} style={{ color: "var(--color-warning)", flexShrink: 0, marginTop: 1 }} />
          <div>
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                fontWeight: 600,
                color: "var(--color-warning)",
                margin: "0 0 4px 0",
              }}
            >
              prefers-reduced-motion
            </p>
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                color: "var(--color-text-secondary)",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              global-components.css의 @media (prefers-reduced-motion: reduce) 블록에서
              드로어 슬라이드, 드롭다운, 플로팅 버튼 등 모든 애니메이션·트랜지션을 0.01ms로 단축합니다.
              기능은 유지되고 모션만 제거됩니다.
            </p>
          </div>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
