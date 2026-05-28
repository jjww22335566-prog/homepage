/* ============================================================
   AiBrio — MobileDrawer
   - 우측 슬라이드 패널 (85vw, 최대 360px)
   - 포커스 트랩 + ESC 닫기 + 배경 dim 클릭 닫기
   - 1차 메뉴 클릭 시 하위 메뉴 단일 확장 (아코디언 아님)
   - role="dialog", aria-modal, aria-label="주 메뉴"
   - WCAG: Tab 순환, Shift+Tab 역방향, ESC 닫기
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { X, ChevronRight, ChevronDown, MessageCircle, ExternalLink } from "lucide-react";
import type { SectionType } from "./types";
import {
  isProductNavPath,
  isProductSupportNavPath,
  resolveContactUrl,
  resolveContactLabel,
} from "./types";
import { GLOBAL_NAV_ITEMS } from "./navData";
import { SHOP_DRAFT_URL } from "../../../site/shop";

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSection?: SectionType;
  currentPath?: string;
}

export function MobileDrawer({
  isOpen,
  onClose,
  currentSection = "landing",
  currentPath = "/",
}: MobileDrawerProps) {
  const [closing, setClosing] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const firstFocusRef = useRef<HTMLButtonElement>(null);

  /* ── Trigger closing animation then unmount ─────────────── */
  const handleClose = () => {
    setClosing(true);
    // 250ms matches gc-drawer-out animation
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 260);
  };

  /* ── Focus trap + ESC ────────────────────────────────────── */
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    // Defer so animation starts before focusing
    const t = setTimeout(() => firstFocusRef.current?.focus(), 50);

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { handleClose(); return; }
      if (e.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          last?.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === last) {
          first?.focus();
          e.preventDefault();
        }
      }
    };

    document.addEventListener("keydown", onKeydown);
    // Prevent body scroll
    document.body.style.overflow = "hidden";

    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKeydown);
      document.body.style.overflow = "";
      prev?.focus();
    };
  }, [isOpen]); // eslint-disable-line

  if (!isOpen && !closing) return null;

  const supportContext =
    currentSection === "support" ||
    currentSection === "contact" ||
    currentPath.startsWith("/support") ||
    currentPath.startsWith("/contact") ||
    currentPath === "/notice" ||
    currentPath === "/qna";
  const productContext =
    !supportContext &&
    (currentSection === "product" ||
      currentPath.startsWith("/products") ||
      currentPath.startsWith("/shop") ||
      currentPath === "/review");
  const contactUrl = productContext
    ? SHOP_DRAFT_URL
    : resolveContactUrl(currentSection, currentPath);
  const contactLabel = productContext
    ? "쇼핑몰에서 보기"
    : resolveContactLabel(currentSection, currentPath);
  const isProductStoreLinkExternal = /^https?:\/\//.test(contactUrl);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`gc-drawer-backdrop${closing ? " gc-drawer-backdrop--closing" : ""}`}
        aria-hidden="true"
        onClick={handleClose}
      />

      {/* Panel */}
      <div
        id="mobile-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="주 메뉴"
        className={`aibrio gc-drawer-panel${closing ? " gc-drawer-panel--closing" : ""}`}
      >
        {/* Header row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            height: 56,
            borderBottom: "1px solid var(--color-border-light)",
            flexShrink: 0,
          }}
        >
          {/* Logo */}
          <a
            href="/"
            className="gc-focus"
            aria-label="아이브리오 홈"
            style={{
              textDecoration: "none",
              fontFamily: "var(--font-en-display)",
              fontSize: 18,
              fontWeight: 700,
              color: "var(--color-primary)",
              letterSpacing: 0,
            }}
          >
            AiBrio
          </a>

          {/* Close button */}
          <button
            ref={firstFocusRef}
            className="gc-icon-btn gc-focus"
            aria-label="메뉴 닫기"
            onClick={handleClose}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav
          role="navigation"
          aria-label="모바일 주 메뉴"
          style={{ flex: 1, overflowY: "auto" }}
        >
          <ul role="list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {GLOBAL_NAV_ITEMS.map((item) => {
              const isActive =
                item.section === "landing"
                  ? currentSection === "landing" || currentPath === "/"
                  : item.section === "product"
                  ? currentSection === "product" || isProductNavPath(currentPath)
                  : currentSection === item.section || currentPath.startsWith(item.url);
              const isExpanded = expandedId === item.id;
              const visibleChildren = item.children.filter((c) => !c.hidden);

              return (
                <li key={item.id} role="listitem">
                  {visibleChildren.length === 0 ? (
                    <a
                      href={item.url}
                      className={`gc-drawer-nav-btn gc-focus${isActive ? " gc-drawer-nav-btn--active" : ""}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={handleClose}
                    >
                      <span>{item.label}</span>
                    </a>
                  ) : (
                    <button
                      className={`gc-drawer-nav-btn${isActive ? " gc-drawer-nav-btn--active" : ""}`}
                      aria-expanded={isExpanded}
                      aria-controls={`drawer-sub-${item.id}`}
                      onClick={() =>
                        setExpandedId(isExpanded ? null : item.id)
                      }
                    >
                      <span>{item.label}</span>
                      {isExpanded ? (
                        <ChevronDown
                          size={16}
                          style={{ color: "var(--color-text-muted)" }}
                        />
                      ) : (
                        <ChevronRight
                          size={16}
                          style={{ color: "var(--color-text-muted)" }}
                        />
                      )}
                    </button>
                  )}

                  {/* Sub-menu */}
                  {visibleChildren.length > 0 && isExpanded && (
                    <ul
                      id={`drawer-sub-${item.id}`}
                      role="list"
                      style={{ listStyle: "none", margin: 0, padding: 0 }}
                    >
                      {visibleChildren.map((child) => {
                        const isChildActive =
                          currentPath === child.url ||
                          (child.id === "product_support" && isProductSupportNavPath(currentPath));
                        return (
                          <li key={child.id} role="listitem">
                            <a
                              href={child.url}
                              className={`gc-drawer-sub-btn gc-focus${isChildActive ? " gc-drawer-sub-btn--active" : ""}`}
                              aria-current={isChildActive ? "page" : undefined}
                              onClick={handleClose}
                            >
                              {child.label}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Drawer footer: contact */}
        <div
          style={{
            flexShrink: 0,
            borderTop: "1px solid var(--color-border-light)",
            padding: "16px 20px 24px",
          }}
        >
          <a
            href={contactUrl}
            className="gc-focus"
            aria-label={contactLabel}
            target={isProductStoreLinkExternal ? "_blank" : undefined}
            rel={isProductStoreLinkExternal ? "noreferrer" : undefined}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "10px 16px",
              background: "var(--color-primary)",
              color: "var(--color-text-on-primary)",
              borderRadius: "var(--radius-full)",
              fontFamily: "var(--font-kr-body)",
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
              width: "100%",
              justifyContent: "center",
            }}
            onClick={handleClose}
          >
            {productContext ? <ExternalLink size={16} /> : <MessageCircle size={16} />}
            {contactLabel}
          </a>

          <p
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 11,
              color: "var(--color-text-muted)",
              textAlign: "center",
              marginTop: 8,
              marginBottom: 0,
              lineHeight: 1.5,
            }}
          >
            {productContext
              ? "포털 내부 결제가 아닌 공식 쇼핑몰로 연결합니다"
              : currentSection === "dtx"
                ? "DTx 기술도입·제휴 문의"
                : "Contact 허브로 연결합니다"}
          </p>
        </div>
      </div>
    </>
  );
}
