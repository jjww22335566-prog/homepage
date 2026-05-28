import { useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Breadcrumb } from "../global/Breadcrumb";
import { GlobalFooter } from "../global/GlobalFooter";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { GlobalHeader } from "../global/GlobalHeader";
import { SectionSubNav } from "../global/SectionSubNav";
import type { BreadcrumbItem, SubNavItem } from "../global/types";

export function ProductPageLayout({
  currentPath,
  subNavCurrentPath,
  breadcrumbItems,
  hideBreadcrumbOnMobile = false,
  showBreadcrumb = true,
  showSubNav = true,
  subNavItems,
  headerSlot,
  footerSlot,
  showFloatingCS = true,
  children,
}: {
  currentPath: string;
  subNavCurrentPath?: string;
  breadcrumbItems: BreadcrumbItem[];
  hideBreadcrumbOnMobile?: boolean;
  showBreadcrumb?: boolean;
  showSubNav?: boolean;
  subNavItems?: SubNavItem[];
  headerSlot?: ReactNode;
  footerSlot?: ReactNode;
  showFloatingCS?: boolean;
  children: ReactNode;
}) {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      {headerSlot ?? <GlobalHeader currentSection="product" currentPath={currentPath} />}
      {showSubNav ? (
        <SectionSubNav
          section="product"
          currentPath={subNavCurrentPath ?? currentPath}
          items={subNavItems}
        />
      ) : null}
      {showBreadcrumb ? (
        <Breadcrumb
          items={breadcrumbItems}
          className={hideBreadcrumbOnMobile ? "gc-bc--mobile-hidden" : undefined}
        />
      ) : null}

      <main id="main-content" role="main">
        {children}
      </main>

      {footerSlot ?? <GlobalFooter footerRef={footerRef} />}
      {showFloatingCS ? (
        <FloatingCSButton
          currentSection="product"
          currentPath={currentPath}
          footerRef={footerRef}
        />
      ) : null}

      <style>{`
        .product-shell {
          max-width: 1200px;
          margin: 0 auto;
        }

        .product-card {
          display: grid;
          gap: var(--space-3);
          padding: clamp(20px, 4vw, 28px);
          border-radius: 12px;
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          box-shadow: var(--shadow-sm);
        }

        .product-card--muted {
          background: linear-gradient(180deg, rgba(240, 237, 229, 0.72) 0%, rgba(255, 255, 255, 0.96) 100%);
        }

        .product-card--featured {
          background: linear-gradient(180deg, rgba(232, 240, 235, 0.92) 0%, rgba(255, 255, 255, 0.98) 100%);
          border-color: rgba(45, 106, 79, 0.18);
          box-shadow: var(--shadow-lg);
        }

        .product-link-btn,
        .product-action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 12px 20px;
          border-radius: var(--radius-full);
          font-family: var(--font-kr-body);
          font-size: 15px;
          font-weight: 600;
          line-height: 1;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition:
            transform var(--duration-fast) var(--ease-out),
            background var(--duration-fast) var(--ease-out),
            color var(--duration-fast) var(--ease-out),
            border-color var(--duration-fast) var(--ease-out),
            box-shadow var(--duration-fast) var(--ease-out),
            opacity var(--duration-fast) var(--ease-out);
        }

        .product-link-btn:hover,
        .product-action-btn:hover {
          transform: translateY(-1px);
        }

        .product-link-btn--primary,
        .product-action-btn--primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: var(--shadow-sm);
        }

        .product-link-btn--primary:hover,
        .product-action-btn--primary:hover {
          background: var(--color-primary-dark);
        }

        .product-link-btn--accent,
        .product-action-btn--accent {
          background: var(--color-button-accent-bg);
          color: var(--color-text-on-accent);
          box-shadow: var(--shadow-sm);
        }

        .product-link-btn--accent:hover,
        .product-action-btn--accent:hover {
          background: var(--color-button-accent-bg-hover);
        }

        .product-link-btn--secondary,
        .product-action-btn--secondary {
          background: var(--color-surface);
          color: var(--color-primary-dark);
          border: 1px solid rgba(45, 106, 79, 0.16);
        }

        .product-link-btn--secondary:hover,
        .product-action-btn--secondary:hover {
          background: var(--color-primary-subtle);
        }

        .product-link-btn--ghost,
        .product-action-btn--ghost {
          background: transparent;
          color: var(--color-primary-dark);
          border: 1px dashed rgba(45, 106, 79, 0.22);
        }

        .product-link-btn--ghost:hover,
        .product-action-btn--ghost:hover {
          background: rgba(232, 240, 235, 0.45);
        }

        .product-action-btn[disabled] {
          cursor: not-allowed;
          opacity: 0.55;
          transform: none;
        }

        .product-link-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .product-text-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          width: fit-content;
          font-family: var(--font-kr-body);
          font-size: 14px;
          font-weight: 700;
          color: var(--color-primary-dark);
          text-decoration: none;
        }

        .product-text-link:hover {
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .product-grid-2,
        .product-grid-3,
        .product-grid-4 {
          display: grid;
          gap: var(--space-4);
        }

        .product-chip {
          display: inline-flex;
          align-items: center;
          min-height: 32px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(45, 106, 79, 0.12);
          font-family: var(--font-kr-body);
          font-size: 13px;
          font-weight: 600;
          color: var(--color-primary-dark);
        }

        .product-chip--muted {
          background: var(--color-warning-bg);
          color: var(--color-warning);
          border-color: rgba(221, 161, 94, 0.36);
        }

        .product-eyebrow {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          gap: 8px;
          font-family: var(--font-kr-body);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-primary-dark);
        }

        .product-title {
          font-family: var(--font-kr-headline);
          color: var(--color-text-primary);
          margin: 0;
        }

        .product-hero-title {
          font-size: 32px;
        }

        .product-copy {
          font-family: var(--font-kr-body);
          color: var(--color-text-secondary);
          line-height: 1.8;
          margin: 0;
        }

        .product-note {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 13px;
          line-height: 1.7;
          color: var(--color-text-muted);
        }

        .product-safety-summary {
          display: grid;
          gap: 8px;
          padding: 14px 16px;
          border-radius: 18px;
          background: rgba(232, 240, 235, 0.62);
          border: 1px solid rgba(45, 106, 79, 0.14);
        }

        .product-safety-summary strong {
          font-family: var(--font-kr-body);
          font-size: 14px;
          line-height: 1.5;
          color: var(--color-primary-dark);
        }

        .product-safety-summary p {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 13px;
          line-height: 1.7;
          color: var(--color-text-secondary);
        }

        .product-media-slot {
          display: grid;
          gap: 12px;
          align-content: start;
          min-height: 280px;
          padding: clamp(20px, 4vw, 28px);
          border-radius: 28px;
          background:
            radial-gradient(circle at top left, rgba(221, 161, 94, 0.22) 0%, rgba(221, 161, 94, 0) 34%),
            radial-gradient(circle at bottom right, rgba(45, 106, 79, 0.16) 0%, rgba(45, 106, 79, 0) 38%),
            linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(240, 237, 229, 0.84) 100%);
          border: 1px solid rgba(45, 106, 79, 0.14);
          box-shadow: var(--shadow-lg);
        }

        .product-media-slot--compact {
          align-content: center;
          min-height: 240px;
        }

        .product-media-slot__frame {
          position: relative;
          min-height: 180px;
          border-radius: 22px;
          border: 1px dashed rgba(45, 106, 79, 0.28);
          background:
            linear-gradient(135deg, rgba(45, 106, 79, 0.07) 0%, rgba(255, 255, 255, 0.86) 50%, rgba(221, 161, 94, 0.12) 100%);
        }

        .product-media-slot__frame--mattress-card {
          overflow: hidden;
          border-style: solid;
          background:
            radial-gradient(ellipse at 50% 52%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.74) 48%, transparent 49%),
            linear-gradient(135deg, rgba(232, 240, 235, 0.86) 0%, rgba(255, 255, 255, 0.96) 54%, rgba(221, 161, 94, 0.14) 100%);
        }

        .product-media-slot__frame--mattress-card::before {
          content: "";
          position: absolute;
          left: 13%;
          right: 13%;
          top: 30%;
          height: 38%;
          border-radius: 999px;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(246, 243, 236, 0.98) 100%);
          border: 2px solid rgba(45, 106, 79, 0.2);
          box-shadow: 0 20px 36px rgba(45, 106, 79, 0.12);
        }

        .product-media-slot__frame--mattress-card::after {
          content: "";
          position: absolute;
          left: 20%;
          right: 20%;
          top: 47%;
          height: 12%;
          border-radius: 999px;
          border: 2px solid rgba(221, 161, 94, 0.34);
          background: rgba(221, 161, 94, 0.08);
        }

        .product-media-slot__frame--silhouette {
          position: relative;
          min-height: 128px;
          overflow: hidden;
          background:
            radial-gradient(ellipse at center, rgba(45, 106, 79, 0.1) 0%, rgba(45, 106, 79, 0.04) 42%, transparent 43%),
            linear-gradient(135deg, rgba(45, 106, 79, 0.06) 0%, rgba(255, 255, 255, 0.9) 58%, rgba(221, 161, 94, 0.12) 100%);
        }

        .product-media-slot__frame--silhouette::before,
        .product-media-slot__frame--silhouette::after {
          content: "";
          position: absolute;
          left: 18%;
          right: 18%;
          border: 2px solid rgba(45, 106, 79, 0.22);
          border-radius: 999px;
        }

        .product-media-slot__frame--silhouette::before {
          top: 38%;
          height: 30%;
        }

        .product-media-slot__frame--silhouette::after {
          top: 48%;
          height: 16%;
          border-color: rgba(221, 161, 94, 0.32);
        }

        .product-section-heading {
          display: grid;
          gap: var(--space-2);
          max-width: 760px;
        }

        .product-table {
          width: 100%;
          border-collapse: collapse;
        }

        .product-table th,
        .product-table td {
          padding: 14px 0;
          border-bottom: 1px solid var(--color-border-light);
          text-align: left;
          vertical-align: top;
          font-family: var(--font-kr-body);
          font-size: 14px;
          line-height: 1.7;
        }

        .product-table th {
          width: 140px;
          color: var(--color-text-primary);
          font-weight: 600;
          padding-right: 18px;
        }

        .product-table td {
          color: var(--color-text-secondary);
        }

        .product-faq-list {
          display: grid;
          gap: 12px;
        }

        .product-faq-item {
          border-radius: 20px;
          border: 1px solid var(--color-border-light);
          background: var(--color-surface);
          overflow: hidden;
        }

        .product-faq-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 18px 20px;
          border: none;
          background: transparent;
          cursor: pointer;
          text-align: left;
          font-family: var(--font-kr-body);
          font-size: 15px;
          font-weight: 600;
          color: var(--color-text-primary);
        }

        .product-faq-trigger:hover {
          background: rgba(232, 240, 235, 0.34);
        }

        .product-faq-panel {
          padding: 0 20px 20px;
          font-family: var(--font-kr-body);
          font-size: 14px;
          line-height: 1.8;
          color: var(--color-text-secondary);
        }

        .product-sticky-purchase-bar {
          position: sticky;
          bottom: 0;
          z-index: 950;
          padding: 14px 16px calc(14px + env(safe-area-inset-bottom));
          background: rgba(255, 255, 255, 0.94);
          border-top: 1px solid rgba(45, 106, 79, 0.12);
          box-shadow: 0 -8px 24px rgba(26, 26, 26, 0.08);
          backdrop-filter: blur(10px);
        }

        .product-sticky-purchase-bar__inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 12px;
          align-items: center;
        }

        @media (min-width: 768px) {
          .product-hero-title {
            font-size: 58px;
          }

          .product-grid-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .product-grid-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .product-grid-4 {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .product-shell {
            padding-left: 0;
            padding-right: 0;
          }

          .product-link-row {
            display: grid;
          }

          .product-link-row > * {
            width: 100%;
          }

          .product-sticky-purchase-bar__inner {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export function ProductSection({
  sectionId,
  eyebrow,
  title,
  background,
  borderTop = false,
  children,
}: {
  sectionId: string;
  eyebrow: string;
  title: string;
  background: string;
  borderTop?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={sectionId}
      style={{
        padding: "var(--space-6) var(--space-4)",
        background,
        borderTop: borderTop ? "1px solid var(--color-border-light)" : undefined,
      }}
    >
      <div className="product-shell" style={{ display: "grid", gap: "var(--space-4)" }}>
        <div className="product-section-heading">
          <span className="product-eyebrow">{eyebrow}</span>
          <h2
            id={sectionId}
            className="product-title aibrio-scroll-anchor"
            style={{
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.3,
              letterSpacing: "-0.025em",
            }}
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function ProductLinkButton({
  href,
  variant,
  external = false,
  children,
}: {
  href: string;
  variant: "primary" | "accent" | "secondary" | "ghost";
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`product-link-btn product-link-btn--${variant} gc-focus`}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export function ProductActionButton({
  variant,
  disabled = false,
  children,
}: {
  variant: "primary" | "accent" | "secondary" | "ghost";
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-disabled={disabled ? "true" : undefined}
      className={`product-action-btn product-action-btn--${variant} gc-focus`}
    >
      {children}
    </button>
  );
}

export function ProductSpecTable({
  rows,
}: {
  rows: Array<{ label: string; value: ReactNode }>;
}) {
  return (
    <table className="product-table">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">{row.label}</th>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function ProductFaqAccordion({
  items,
}: {
  items: Array<{ id: string; question: string; answer: ReactNode }>;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="product-faq-list">
      {items.map((item) => {
        const isOpen = item.id === openId;

        return (
          <div key={item.id} className="product-faq-item">
            <button
              type="button"
              className="product-faq-trigger gc-focus"
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              id={`${item.id}-trigger`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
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
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
