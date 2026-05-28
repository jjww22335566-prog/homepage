/* ============================================================
   AiBrio — Breadcrumb
   - depth 2 이상에서만 렌더링 (items.length >= 2)
   - 마지막 항목: 링크 아님, aria-current="page"
   - 모바일 4단계 이상: 중간 항목 '...' 축약
   - JSON-LD BreadcrumbList 스키마 포함
   - role="navigation" aria-label="브레드크럼"
   ============================================================ */
import { ChevronRight, Home } from "lucide-react";
import type { BreadcrumbItem } from "./types";

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** true: 홈 아이콘 표시 (기본값 false — 텍스트 '홈') */
  showHomeIcon?: boolean;
  className?: string;
}

/**
 * 모바일에서 4단계 이상 항목을 축약합니다.
 * 홈 > ... > {마지막 상위} > {현재 페이지}
 */
function truncateForMobile(items: BreadcrumbItem[]): (BreadcrumbItem | "ellipsis")[] {
  if (items.length <= 3) return items;
  return [items[0], "ellipsis", items[items.length - 2], items[items.length - 1]];
}

export function Breadcrumb({
  items,
  showHomeIcon = false,
  className,
}: BreadcrumbProps) {
  // depth 2 이상에서만 표시
  if (items.length < 2) return null;

  const truncated = truncateForMobile(items);

  /* ── JSON-LD BreadcrumbList ── */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.url ? { item: item.url } : {}),
    })),
  };

  return (
    <>
      {/* JSON-LD structured data (SEO) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav
        role="navigation"
        aria-label="브레드크럼"
        className={`aibrio${className ? ` ${className}` : ""}`}
        style={{
          padding: "12px 24px",
          maxWidth: 1440,
          margin: "0 auto",
        }}
      >
        {/* Desktop: 전체 경로 표시 */}
        <ol
          role="list"
          className="gc-bc-desktop"
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 0,
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            const isFirst = index === 0;

            return (
              <li
                key={`${item.label}-${index}`}
                style={{ display: "flex", alignItems: "center" }}
              >
                {/* Separator (not before first item) */}
                {!isFirst && (
                  <ChevronRight
                    size={13}
                    aria-hidden="true"
                    style={{
                      color: "var(--color-text-muted)",
                      margin: "0 4px",
                      flexShrink: 0,
                    }}
                  />
                )}

                {isLast ? (
                  /* Current page — not a link */
                  <span
                    aria-current="page"
                    style={{
                      fontFamily: "var(--font-kr-body)",
                      fontSize: 13,
                      color: "var(--color-text-primary)",
                      fontWeight: 500,
                    }}
                  >
                    {item.label}
                  </span>
                ) : (
                  /* Link */
                  <a
                    href={item.url}
                    className="gc-bc-link gc-focus"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    {isFirst && showHomeIcon ? (
                      <>
                        <Home size={12} aria-hidden="true" />
                        <span className="gc-bc-sr-only">{item.label}</span>
                      </>
                    ) : (
                      item.label
                    )}
                  </a>
                )}
              </li>
            );
          })}
        </ol>

        {/* Mobile: 축약 경로 표시 (4단계 이상) */}
        {items.length > 3 && (
          <ol
            role="list"
            className="gc-bc-mobile"
            style={{
              display: "none", // shown via CSS media query
              alignItems: "center",
              gap: 0,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {truncated.map((item, index) => {
              if (item === "ellipsis") {
                return (
                  <li
                    key="ellipsis"
                    style={{ display: "flex", alignItems: "center" }}
                    aria-hidden="true"
                  >
                    <ChevronRight
                      size={13}
                      style={{ color: "var(--color-text-muted)", margin: "0 4px" }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 12,
                        color: "var(--color-text-muted)",
                        padding: "0 4px",
                      }}
                    >
                      …
                    </span>
                  </li>
                );
              }

              const isLast = index === truncated.length - 1;
              const isFirst = index === 0;

              return (
                <li
                  key={`m-${item.label}-${index}`}
                  style={{ display: "flex", alignItems: "center" }}
                >
                  {!isFirst && item !== "ellipsis" && (
                    <ChevronRight
                      size={13}
                      aria-hidden="true"
                      style={{
                        color: "var(--color-text-muted)",
                        margin: "0 4px",
                      }}
                    />
                  )}
                  {isLast ? (
                    <span
                      aria-current="page"
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 13,
                        color: "var(--color-text-primary)",
                        fontWeight: 500,
                      }}
                    >
                      {item.label}
                    </span>
                  ) : (
                    <a href={item.url} className="gc-bc-link gc-focus">
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        )}

        {/* Responsive CSS */}
        <style>{`
          @media (max-width: 599px) {
            .gc-bc--mobile-hidden { display: none !important; }
            .gc-bc-desktop { display: none !important; }
            .gc-bc-mobile  { display: flex !important; }
            nav[aria-label="브레드크럼"] { padding: 8px 16px; }
          }
        `}</style>
      </nav>
    </>
  );
}
