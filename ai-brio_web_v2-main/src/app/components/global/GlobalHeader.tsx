import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ChevronDown,
  ExternalLink,
  Menu,
  MessageCircle,
  Search,
} from "lucide-react";
import type { NavItem, SectionType } from "./types";
import { isProductNavPath, resolveContactLabel, resolveContactUrl } from "./types";
import { MobileDrawer } from "./MobileDrawer";
import { GLOBAL_NAV_ITEMS } from "./navData";
import { SHOP_DRAFT_URL } from "../../../site/shop";

type HeaderContext = "corporate" | "product" | "support";

export interface GlobalHeaderProps {
  currentSection?: SectionType;
  currentPath?: string;
  sticky?: boolean;
  showSkipLink?: boolean;
  cartCount?: number;
  onCartClick?: () => void;
  onSearchClick?: () => void;
}

export function GlobalHeader({
  currentSection = "landing",
  currentPath = "/",
  sticky = true,
  showSkipLink = true,
  onSearchClick,
}: GlobalHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const closeTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (!sticky) return;
    const handle = () => setIsScrolled(window.scrollY > 100);
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, [sticky]);

  const headerContext = resolveHeaderContext(currentSection, currentPath);
  const headerHeight = isScrolled ? 56 : 80;

  useEffect(() => {
    if (typeof document === "undefined") return undefined;

    document.documentElement.style.setProperty(
      "--aibrio-header-height-current",
      `${headerHeight}px`,
    );

    return () => {
      document.documentElement.style.removeProperty("--aibrio-header-height-current");
    };
  }, [headerHeight]);

  const logoText = "AiBrio";
  const logoHref = "/";
  const contactUrl = resolveContactUrl(currentSection, currentPath);
  const contactLabel = resolveContactLabel(currentSection, currentPath);
  const hasSearchAction = typeof onSearchClick === "function";

  const handleNavEnter = (id: string) => {
    clearTimeout(closeTimerRef.current);
    openTimerRef.current = setTimeout(() => setActiveDropdown(id), 150);
  };

  const handleNavLeave = () => {
    clearTimeout(openTimerRef.current);
    closeTimerRef.current = setTimeout(() => setActiveDropdown(null), 200);
  };

  return (
    <>
      {showSkipLink && (
        <a href="#main-content" className="gc-skip-link">
          본문으로 건너뛰기
        </a>
      )}

      <header
        role="banner"
        className={[
          "aibrio",
          "gc-header",
          !sticky ? "gc-header--static" : "",
          isScrolled ? "gc-header--scrolled" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ height: headerHeight }}
      >
        <div className="gc-header-inner">
          <a
            href={logoHref}
            className="gc-header-logo gc-focus"
            aria-label={`${logoText} 홈`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
              transition: "opacity 200ms ease-out",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-en-display)",
                fontSize: isScrolled ? 18 : 22,
                fontWeight: 700,
                color: "var(--color-primary)",
                letterSpacing: 0,
                transition: "font-size 200ms ease-out",
                whiteSpace: "nowrap",
              }}
            >
              {logoText}
            </span>
          </a>

          <nav
            role="navigation"
            aria-label="주 내비게이션"
            className="gc-desktop-nav"
          >
            {renderGlobalNav({
              activeDropdown,
              currentPath,
              currentSection,
              handleNavEnter,
              handleNavLeave,
            })}
          </nav>

          <div className="gc-header-actions">
            {renderHeaderCtas({
              contactLabel,
              contactUrl,
              headerContext,
              hasSearchAction,
              onSearchClick,
            })}

            <button
              className="gc-icon-btn gc-focus gc-mobile-only"
              aria-label="메뉴 열기"
              aria-expanded={isDrawerOpen ? "true" : "false"}
              aria-controls="mobile-drawer"
              type="button"
              onClick={() => setIsDrawerOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentSection={currentSection}
        currentPath={currentPath}
      />

      <style>{`
        .gc-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .gc-header-text-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          min-height: 38px;
          padding: 9px 14px;
          border-radius: var(--radius-full);
          font-family: var(--font-kr-body);
          font-size: 13px;
          font-weight: 700;
          line-height: 1;
          text-decoration: none;
          white-space: nowrap;
          border: 1px solid rgba(45, 106, 79, 0.14);
        }

        .gc-header-text-cta--primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          border-color: var(--color-primary);
        }

        .gc-header-text-cta--secondary {
          background: var(--color-surface);
          color: var(--color-primary-dark);
        }

        .gc-header-text-cta:hover {
          transform: translateY(-1px);
        }

        .gc-header-cta-short {
          display: none;
        }

        @media (max-width: 767px) {
          .gc-header-actions {
            margin-left: auto;
            gap: 6px;
          }

          .gc-header-text-cta {
            max-width: 84px;
            min-height: 34px;
            padding: 8px 10px;
            font-size: 12px;
          }

          .gc-header-cta-full {
            display: none;
          }

          .gc-header-cta-short {
            display: inline;
          }
        }
      `}</style>
    </>
  );
}

function resolveHeaderContext(
  currentSection: SectionType,
  currentPath: string
): HeaderContext {
  if (
    currentSection === "support" ||
    currentSection === "contact" ||
    currentPath.startsWith("/support") ||
    currentPath.startsWith("/contact") ||
    currentPath === "/notice" ||
    currentPath === "/qna"
  ) {
    return "support";
  }
  if (
    currentSection === "product" ||
    currentPath.startsWith("/products") ||
    currentPath.startsWith("/shop") ||
    currentPath === "/review"
  ) {
    return "product";
  }
  return "corporate";
}

function renderGlobalNav({
  activeDropdown,
  currentPath,
  currentSection,
  handleNavEnter,
  handleNavLeave,
}: {
  activeDropdown: string | null;
  currentPath: string;
  currentSection: SectionType;
  handleNavEnter: (id: string) => void;
  handleNavLeave: () => void;
}) {
  return GLOBAL_NAV_ITEMS.map((item) => {
    const active = isGlobalNavActive(item, currentPath, currentSection);
    const open = activeDropdown === item.id;
    const visibleChildren = item.children.filter((child) => !child.hidden);

    return (
      <div
        key={item.id}
        style={{ position: "relative" }}
        onMouseEnter={() => handleNavEnter(item.id)}
        onMouseLeave={handleNavLeave}
      >
        <a
          href={item.url}
          className={[
            "gc-nav-link",
            "gc-focus",
            active ? "gc-nav-link--active" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-expanded={visibleChildren.length ? (open ? "true" : "false") : undefined}
          aria-haspopup={visibleChildren.length ? "true" : undefined}
          aria-current={getTopNavAriaCurrent(item, currentPath)}
          style={{ fontWeight: active ? 600 : 500 }}
        >
          {item.label}
          {visibleChildren.length ? (
            <ChevronDown
              size={13}
              style={{
                flexShrink: 0,
                color: "var(--color-text-muted)",
                transition: "transform 200ms ease-out",
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          ) : null}
        </a>

        {open && visibleChildren.length ? (
          <div
            className="gc-dropdown"
            role="menu"
            onMouseEnter={() => handleNavEnter(item.id)}
            onMouseLeave={handleNavLeave}
          >
            {visibleChildren.map((child) => (
              <a
                key={child.id}
                href={child.url}
                role="menuitem"
                className={[
                  "gc-dropdown-item",
                  currentPath === child.url ? "gc-dropdown-item--active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={currentPath === child.url ? "page" : undefined}
              >
                {child.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    );
  });
}

function renderHeaderCtas({
  contactLabel,
  contactUrl,
  headerContext,
  hasSearchAction,
  onSearchClick,
}: {
  contactLabel: string;
  contactUrl: string;
  headerContext: HeaderContext;
  hasSearchAction: boolean;
  onSearchClick?: () => void;
}) {
  const ctas: ReactNode[] = [];

  if (headerContext === "corporate") {
    ctas.push(
      <a
        key="store"
        href={SHOP_DRAFT_URL}
        className="gc-header-text-cta gc-header-text-cta--primary gc-focus"
      >
        <span>Store</span>
      </a>
    );
  }

  if (headerContext === "product") {
    ctas.push(
      <a
        key="shop"
        href={SHOP_DRAFT_URL}
        className="gc-header-text-cta gc-header-text-cta--primary gc-focus"
        aria-label="쇼핑몰로 이동"
      >
        <ExternalLink size={15} aria-hidden="true" />
        <span className="gc-header-cta-label">Store</span>
      </a>
    );
  }

  if (headerContext === "support") {
    ctas.push(
      <a
        key="contact"
        href={contactUrl}
        className="gc-header-text-cta gc-header-text-cta--primary gc-focus"
        aria-label={contactLabel}
      >
        <MessageCircle size={15} aria-hidden="true" />
        <span className="gc-header-cta-full">1:1 문의</span>
        <span className="gc-header-cta-short">문의</span>
      </a>
    );
  }

  if (hasSearchAction) {
    ctas.push(
      <button
        key="search"
        className="gc-icon-btn gc-focus gc-desktop-only"
        aria-label="검색"
        title="검색"
        onClick={onSearchClick}
        type="button"
      >
        <Search size={20} />
      </button>
    );
  }

  return ctas;
}

function getTopNavAriaCurrent(item: NavItem, currentPath: string) {
  const currentPathname = currentPath.split(/[?#]/)[0] || "/";
  const itemPathname = item.url.split(/[?#]/)[0] || "/";

  return currentPathname === itemPathname ? "page" : undefined;
}

function isGlobalNavActive(
  item: NavItem,
  currentPath: string,
  currentSection: SectionType
) {
  if (item.section === "landing") {
    return currentSection === "landing" || currentPath === "/";
  }
  if (item.section === "product") return isProductNavPath(currentPath);
  if (item.section === "evidence") return currentPath.startsWith("/evidence");
  if (item.section === "brand") return currentPath.startsWith("/brand");
  if (item.section === "dtx") return currentPath.startsWith("/dtx");
  if (item.section === "contact") return currentPath.startsWith("/contact");
  return currentSection === item.section || currentPath.startsWith(item.url);
}
