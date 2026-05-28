/* ============================================================
   AiBrio — SectionSubNav
   섹션 빠른 이동 내비게이션 (DTx / 제품 / 브랜드)
   - 헤더 직하단, 페이지 타이틀 상단에 위치
   - 스크롤 시 sticky 옵션 지원
   - active 링크: 하단 2px primary 라인 + bold
   - overflow-x: auto (모바일 스크롤)
   - :focus-visible 포함
   ============================================================ */
import { useEffect, useMemo, useState } from "react";
import {
  BRAND_SUBNAV,
  DTX_SUBNAV,
  EVIDENCE_SUBNAV,
  PRODUCT_SUBNAV,
  SUPPORT_SUBNAV,
} from "./navData";
import type { SubNavItem } from "./types";

export type SubNavSection = "dtx" | "product" | "support" | "brand" | "evidence";

export interface SectionSubNavProps {
  /** 현재 섹션 종류 */
  section: SubNavSection;
  /** 현재 URL 경로 (active 링크 결정) */
  currentPath?: string;
  /** 랜딩 페이지처럼 같은 페이지 앵커를 쓰는 경우의 내비게이션 항목 */
  items?: readonly SubNavItem[];
  /** true: position sticky. false: static */
  sticky?: boolean;
}

const SUBNAV_MAP: Record<SubNavSection, typeof DTX_SUBNAV> = {
  dtx:      DTX_SUBNAV,
  product:  PRODUCT_SUBNAV,
  support:  SUPPORT_SUBNAV,
  brand:    BRAND_SUBNAV,
  evidence: EVIDENCE_SUBNAV,
};

const SECTION_LABEL: Record<SubNavSection, string> = {
  dtx:      "DTx 섹션 내비게이션",
  product:  "제품 섹션 내비게이션",
  support:  "고객지원 섹션 내비게이션",
  brand:    "브랜드 섹션 내비게이션",
  evidence: "Evidence 섹션 내비게이션",
};

export function SectionSubNav({
  section,
  currentPath = "/",
  items: customItems,
  sticky = true,
}: SectionSubNavProps) {
  const items = useMemo(
    () => (customItems ?? SUBNAV_MAP[section]).filter((item) => !item.hidden),
    [customItems, section],
  );
  const ariaLabel = SECTION_LABEL[section];
  const canonicalPath = currentPath.split("#")[0] || "/";
  const [activeAnchorId, setActiveAnchorId] = useState("");
  const [locationState, setLocationState] = useState(() => ({
    pathname:
      typeof window !== "undefined"
        ? window.location.pathname
        : currentPath.split("#")[0],
    hash:
      typeof window !== "undefined"
        ? window.location.hash
        : currentPath.includes("#")
          ? currentPath.slice(currentPath.indexOf("#"))
          : "",
  }));

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const syncLocation = () => {
      setLocationState({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };

    syncLocation();
    window.addEventListener("hashchange", syncLocation);
    window.addEventListener("popstate", syncLocation);

    return () => {
      window.removeEventListener("hashchange", syncLocation);
      window.removeEventListener("popstate", syncLocation);
    };
  }, [currentPath]);

  const resolvedPath = canonicalPath || locationState.pathname;
  const resolvedHash =
    locationState.hash ||
    (currentPath.includes("#") ? currentPath.slice(currentPath.indexOf("#")) : "");

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const anchorIds = items
      .map((item) => {
        const [itemPath, itemHash] = item.url.split("#");
        if (!itemHash) return "";
        const normalizedItemPath = itemPath || canonicalPath;
        return normalizedItemPath === canonicalPath ? itemHash : "";
      })
      .filter(Boolean);

    if (!anchorIds.length) {
      setActiveAnchorId("");
      return undefined;
    }

    let animationFrame = 0;

    const syncActiveAnchor = () => {
      animationFrame = 0;

      const headerHeight = parseFloat(
        getComputedStyle(document.documentElement)
          .getPropertyValue("--aibrio-header-height-current")
      ) || 80;
      const subnavHeight =
        document
          .querySelector<HTMLElement>(`nav[aria-label="${ariaLabel}"]`)
          ?.getBoundingClientRect().height || 44;
      const activationLine = Math.max(
        headerHeight + subnavHeight + 24,
        window.innerHeight * 0.32,
      );
      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let nextAnchorId = anchorIds[0];

      if (reachedBottom) {
        nextAnchorId = anchorIds[anchorIds.length - 1];
      } else {
        for (const anchorId of anchorIds) {
          const target = document.getElementById(anchorId);
          if (!target) continue;

          if (target.getBoundingClientRect().top <= activationLine) {
            nextAnchorId = anchorId;
          } else {
            break;
          }
        }
      }

      setActiveAnchorId((current) =>
        current === nextAnchorId ? current : nextAnchorId
      );
    };

    const requestSync = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(syncActiveAnchor);
    };

    syncActiveAnchor();
    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync);
    window.addEventListener("hashchange", requestSync);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", requestSync);
      window.removeEventListener("resize", requestSync);
      window.removeEventListener("hashchange", requestSync);
    };
  }, [ariaLabel, canonicalPath, items]);

  const isItemActive = (item: (typeof items)[number]) => {
    const [itemPathWithoutHash, itemHash] = item.url.split("#");
    const isSamePageAnchor = Boolean(itemHash) && itemPathWithoutHash === resolvedPath;

    if (isSamePageAnchor) {
      if (resolvedHash) return resolvedHash === `#${itemHash}`;
      return activeAnchorId === itemHash;
    }

    if (section === "product") {
      if (item.id === "product_all") {
        return resolvedPath === "/products";
      }

      if (item.id === "product_ibrain") {
        return resolvedPath === "/products/ibrain-mattress";
      }

      if (item.id === "product_bag") {
        return resolvedPath === "/products/carry-bag";
      }

      if (item.id === "product_support") {
        return (
          resolvedPath === "/support" ||
          resolvedPath.startsWith("/support/") ||
          ["/qna", "/notice"].includes(resolvedPath)
        );
      }
    }

    const pathWithoutHash = resolvedPath;
    return pathWithoutHash === itemPathWithoutHash;
  };

  useEffect(() => {
    if (typeof document === "undefined") return;

    const nav = document.querySelector<HTMLElement>(`nav[aria-label="${ariaLabel}"]`);
    const activeLink = nav?.querySelector<HTMLElement>(".gc-subnav-link--active");
    activeLink?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [activeAnchorId, ariaLabel, resolvedHash, resolvedPath, items]);

  return (
    <nav
      role="navigation"
      aria-label={ariaLabel}
      className={`aibrio gc-section-subnav gc-section-subnav--${section}`}
      style={{
        background: "var(--color-surface)",
        borderBottom: "2px solid var(--color-border-light)",
        position: sticky ? "sticky" : "static",
        top: sticky ? "var(--aibrio-header-height-current, 80px)" : "auto",
        zIndex: sticky ? 950 : "auto",
        boxShadow: sticky ? "var(--shadow-sm)" : "none",
      }}
    >
      <div
        className="gc-section-subnav-inner"
      >
        <ul
          role="list"
          className="gc-section-subnav-list"
        >
          {items.map((item) => {
            const isActive = isItemActive(item);

            return (
              <li key={item.id} role="listitem" className="gc-section-subnav-item">
                <a
                  href={item.url}
                  className={[
                    "gc-subnav-link",
                    "gc-focus",
                    isActive ? "gc-subnav-link--active" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-current={isActive ? (item.url.includes("#") ? "location" : "page") : undefined}
                >
                  {item.label}
                  {/* 활성화 정책 조건부 항목 시각 표시 */}
                  {"activationPolicy" in item && item.activationPolicy && (
                    <span
                      aria-hidden="true"
                      title={item.activationPolicy}
                      style={{
                        display: "inline-block",
                        width: 5,
                        height: 5,
                        background: "var(--color-warning)",
                        borderRadius: "50%",
                        marginLeft: 5,
                        verticalAlign: "middle",
                        flexShrink: 0,
                      }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile padding */}
      <style>{`
        @media (max-width: 599px) {
          nav[aria-label="${ariaLabel}"] > div { padding: 0 16px; }
        }
      `}</style>
    </nav>
  );
}
