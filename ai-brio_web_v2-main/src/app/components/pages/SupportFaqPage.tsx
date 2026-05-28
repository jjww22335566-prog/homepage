import { useEffect, useState } from "react";
import { ChevronDown, MessageCircle, Search } from "lucide-react";
import type { FaqCategory } from "../../../site/types";
import {
  SUPPORT_FAQ_CATEGORY_LABELS,
  SUPPORT_FAQ_CATEGORY_OPTIONS,
  SUPPORT_FAQ_COPY,
  SUPPORT_FAQ_ITEMS,
} from "../../../site/support";
import {
  ProductLinkButton,
  ProductPageLayout,
  ProductSection,
} from "./ProductPageLayout";

function readCategoryFromLocation(): FaqCategory {
  if (typeof window === "undefined") return "all";

  const category = new URLSearchParams(window.location.search).get("category");

  if (
    category === "all" ||
    category === "product" ||
    category === "usage" ||
    category === "shipping" ||
    category === "etc"
  ) {
    return category;
  }

  return "all";
}

function normalizeText(value: string) {
  return value.trim().toLowerCase();
}

export function SupportFaqPage() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FaqCategory>(() =>
    readCategoryFromLocation(),
  );
  const [openItemId, setOpenItemId] = useState<string | null>(SUPPORT_FAQ_ITEMS[0]?.id ?? null);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearchQuery(searchInput);
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handlePopState = () => {
      setActiveCategory(readCategoryFromLocation());
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const normalizedQuery = normalizeText(searchQuery);
  const visibleItems = SUPPORT_FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      normalizeText(item.question).includes(normalizedQuery) ||
      normalizeText(item.answer).includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
  const visibleSignature = visibleItems.map((item) => item.id).join("|");

  useEffect(() => {
    if (!visibleItems.some((item) => item.id === openItemId)) {
      setOpenItemId(visibleItems[0]?.id ?? null);
    }
  }, [activeCategory, openItemId, searchQuery, visibleSignature]);

  const groupedItems = SUPPORT_FAQ_CATEGORY_OPTIONS.filter((category) => category.id !== "all")
    .map((category) => ({
      ...category,
      items: visibleItems.filter((item) => item.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

  const resultTitle =
    normalizedQuery.length > 0 || activeCategory !== "all"
      ? SUPPORT_FAQ_COPY.results.filteredTitle
      : SUPPORT_FAQ_COPY.results.allTitle;

  const resultDescription =
    activeCategory === "all"
      ? SUPPORT_FAQ_COPY.results.allDescription
      : SUPPORT_FAQ_COPY.results.filteredDescription(SUPPORT_FAQ_CATEGORY_LABELS[activeCategory]);

  const handleCategoryChange = (category: FaqCategory) => {
    setActiveCategory(category);

    if (typeof window === "undefined") return;

    const url = new URL(window.location.href);
    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }

    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  };

  return (
    <ProductPageLayout
      currentPath="/support/faq"
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "제품", url: "/products" },
        { label: "FAQ" },
      ]}
    >
      <section
        aria-labelledby="support-faq-heading"
        style={{
          padding: "var(--space-5) var(--space-4) var(--space-4)",
          background:
            "radial-gradient(circle at top left, rgba(45, 106, 79, 0.12) 0%, rgba(45, 106, 79, 0) 34%), radial-gradient(circle at top right, rgba(221, 161, 94, 0.16) 0%, rgba(221, 161, 94, 0) 38%), linear-gradient(180deg, #f4f0e7 0%, var(--color-bg) 100%)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        <div className="product-shell" style={{ display: "grid", gap: "var(--space-4)" }}>
          <div style={{ display: "grid", gap: "var(--space-3)", maxWidth: 760 }}>
            <span className="product-eyebrow">{SUPPORT_FAQ_COPY.hero.eyebrow}</span>
            <h1
              id="support-faq-heading"
              className="product-title"
              style={{
                fontSize: "clamp(34px, 8vw, 56px)",
                lineHeight: 1.16,
                letterSpacing: "-0.035em",
              }}
            >
              {SUPPORT_FAQ_COPY.hero.title}
            </h1>
            <p className="product-copy" style={{ fontSize: "clamp(16px, 3.5vw, 18px)" }}>
              {SUPPORT_FAQ_COPY.hero.description}
            </p>
          </div>

          <div className="product-card faq-toolbar-card">
            <div style={{ display: "grid", gap: 12 }}>
              <label
                htmlFor="faq-search"
                style={{
                  position: "absolute",
                  width: 1,
                  height: 1,
                  padding: 0,
                  margin: -1,
                  overflow: "hidden",
                  clip: "rect(0, 0, 0, 0)",
                  whiteSpace: "nowrap",
                  border: 0,
                }}
              >
                {SUPPORT_FAQ_COPY.toolbar.searchLabel}
              </label>
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Search
                  size={18}
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 16,
                    color: "var(--color-text-muted)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  id="faq-search"
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  aria-label={SUPPORT_FAQ_COPY.toolbar.searchHint}
                  className="gc-focus"
                  style={{
                    width: "100%",
                    minHeight: 48,
                    padding: "0 48px 0 46px",
                    borderRadius: "999px",
                    border: "1px solid rgba(45, 106, 79, 0.16)",
                    background: "var(--color-surface)",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 15,
                    color: "var(--color-text-primary)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                />
                {searchInput ? (
                  <button
                    type="button"
                    onClick={() => setSearchInput("")}
                    className="gc-icon-btn gc-focus"
                    aria-label="검색어 지우기"
                    style={{ position: "absolute", right: 6 }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      X
                    </span>
                  </button>
                ) : null}
              </div>

              <div
                role="group"
                aria-label={SUPPORT_FAQ_COPY.toolbar.categoryLabel}
                style={{
                  display: "flex",
                  gap: 10,
                  overflowX: "auto",
                  paddingBottom: 4,
                  scrollbarWidth: "none",
                }}
              >
                {SUPPORT_FAQ_CATEGORY_OPTIONS.map((category) => {
                  const isActive = category.id === activeCategory;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleCategoryChange(category.id)}
                      className="gc-focus"
                      style={{
                        minHeight: 44,
                        padding: "10px 16px",
                        borderRadius: 999,
                        border: isActive
                          ? "1px solid rgba(45, 106, 79, 0.2)"
                          : "1px solid var(--color-border-light)",
                        background: isActive
                          ? "var(--color-primary)"
                          : "rgba(255, 255, 255, 0.92)",
                        color: isActive
                          ? "var(--color-text-on-primary)"
                          : "var(--color-text-secondary)",
                        fontFamily: "var(--font-kr-body)",
                        fontSize: 14,
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        boxShadow: isActive ? "var(--shadow-sm)" : "none",
                        cursor: "pointer",
                      }}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              <p className="product-note">{SUPPORT_FAQ_COPY.toolbar.note}</p>
            </div>
          </div>
        </div>
      </section>

      <ProductSection
        sectionId="faq-results"
        eyebrow="FAQ Results"
        title={resultTitle}
        background="var(--color-bg)"
      >
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <p className="product-copy">{resultDescription}</p>
            <span className="product-chip">{visibleItems.length}개 질문</span>
          </div>

          {visibleItems.length === 0 ? (
            <article className="product-card product-card--muted">
              <span className="product-eyebrow">Empty State</span>
              <h3
                className="product-title"
                style={{ fontSize: 24, lineHeight: 1.4, letterSpacing: "-0.02em" }}
              >
                {normalizedQuery.length > 0
                  ? SUPPORT_FAQ_COPY.emptyState.searchResult(searchQuery.trim())
                  : SUPPORT_FAQ_COPY.emptyState.defaultTitle}
              </h3>
              <p className="product-copy">{SUPPORT_FAQ_COPY.emptyState.description}</p>
              <div className="product-link-row">
                <ProductLinkButton href="/contact" variant="primary">
                  1:1 문의하기
                  <MessageCircle size={16} aria-hidden="true" />
                </ProductLinkButton>
                <ProductLinkButton href="/support/faq" variant="secondary">
                  전체 FAQ 보기
                </ProductLinkButton>
              </div>
            </article>
          ) : (
            <div style={{ display: "grid", gap: "var(--space-4)" }}>
              {groupedItems.map((group) => (
                <section
                  key={group.id}
                  aria-labelledby={`faq-group-${group.id}`}
                  style={{ display: "grid", gap: 12 }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <h3
                      id={`faq-group-${group.id}`}
                      className="product-title"
                      style={{ fontSize: 22, lineHeight: 1.4, letterSpacing: "-0.015em" }}
                    >
                      {group.label}
                    </h3>
                    <span className="product-chip">{group.items.length}개</span>
                  </div>

                  <ul
                    style={{
                      listStyle: "none",
                      margin: 0,
                      padding: 0,
                      display: "grid",
                      gap: 12,
                    }}
                  >
                    {group.items.map((item) => {
                      const isOpen = item.id === openItemId;

                      return (
                        <li key={item.id} className="product-faq-item">
                          <button
                            type="button"
                            className="product-faq-trigger gc-focus"
                            aria-expanded={isOpen}
                            aria-controls={`${item.id}-panel`}
                            id={`${item.id}-trigger`}
                            onClick={() => setOpenItemId(isOpen ? null : item.id)}
                          >
                            <span
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                minWidth: 0,
                              }}
                            >
                              <span className="product-chip" style={{ flexShrink: 0 }}>
                                Q
                              </span>
                              <span style={{ minWidth: 0 }}>{item.question}</span>
                            </span>
                            <ChevronDown
                              size={18}
                              aria-hidden="true"
                              style={{
                                color: "var(--color-text-muted)",
                                flexShrink: 0,
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transition: "transform var(--duration-fast) var(--ease-out)",
                              }}
                            />
                          </button>

                          {isOpen ? (
                            <div
                              id={`${item.id}-panel`}
                              role="region"
                              aria-labelledby={`${item.id}-trigger`}
                              className="product-faq-panel"
                            >
                              <p style={{ margin: 0 }}>{item.answer}</p>
                            </div>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      </ProductSection>

      <ProductSection
        sectionId="faq-contact"
        eyebrow={SUPPORT_FAQ_COPY.contact.eyebrow}
        title={SUPPORT_FAQ_COPY.contact.title}
        background="linear-gradient(180deg, rgba(232, 240, 235, 0.42) 0%, rgba(253, 252, 248, 0.96) 100%)"
        borderTop
      >
        <article className="product-card product-card--featured">
          <div className="product-grid-2" style={{ alignItems: "center" }}>
            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <p className="product-copy">{SUPPORT_FAQ_COPY.contact.description}</p>
            </div>

            <div className="product-link-row" style={{ justifyContent: "flex-start" }}>
              <ProductLinkButton href="/contact" variant="primary">
                {SUPPORT_FAQ_COPY.contact.primaryCta}
                <MessageCircle size={16} aria-hidden="true" />
              </ProductLinkButton>
              <ProductLinkButton href="/products#product-ibrain" variant="secondary">
                {SUPPORT_FAQ_COPY.contact.secondaryCta}
              </ProductLinkButton>
            </div>
          </div>
        </article>
      </ProductSection>

      <style>{`
        .faq-toolbar-card {
          position: sticky;
          top: calc(var(--header-height-mobile) + 8px);
          z-index: 20;
        }

        @media (min-width: 768px) {
          .faq-toolbar-card {
            top: calc(var(--header-height-desktop) + 12px);
          }
        }
      `}</style>
    </ProductPageLayout>
  );
}
