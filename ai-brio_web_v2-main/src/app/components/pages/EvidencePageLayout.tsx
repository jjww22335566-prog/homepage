import { useRef, type ReactNode } from "react";
import { Breadcrumb } from "../global/Breadcrumb";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { GlobalFooter } from "../global/GlobalFooter";
import { GlobalHeader } from "../global/GlobalHeader";
import { SectionSubNav } from "../global/SectionSubNav";
import type { BreadcrumbItem, SubNavItem } from "../global/types";

export function EvidencePageLayout({
  currentPath,
  subNavCurrentPath,
  breadcrumbItems,
  showSubNav = true,
  subNavItems,
  children,
}: {
  currentPath: string;
  subNavCurrentPath?: string;
  breadcrumbItems: BreadcrumbItem[];
  showSubNav?: boolean;
  subNavItems?: SubNavItem[];
  children: ReactNode;
}) {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      <GlobalHeader currentSection="evidence" currentPath={currentPath} />
      {showSubNav ? (
        <SectionSubNav
          section="evidence"
          currentPath={subNavCurrentPath ?? currentPath}
          items={subNavItems}
        />
      ) : null}
      <Breadcrumb items={breadcrumbItems} />

      <main id="main-content" role="main">
        {children}
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection="evidence"
        currentPath={currentPath}
        footerRef={footerRef}
      />

      <style>{`
        .evidence-shell {
          max-width: 1200px;
          margin: 0 auto;
        }

        .evidence-card {
          display: grid;
          gap: var(--space-3);
          padding: clamp(20px, 4vw, 28px);
          border-radius: 12px;
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          box-shadow: var(--shadow-sm);
        }

        .evidence-card--warm {
          background: linear-gradient(180deg, rgba(240, 237, 229, 0.74) 0%, rgba(255, 255, 255, 0.96) 100%);
        }

        .evidence-card--featured {
          background: linear-gradient(180deg, rgba(232, 240, 235, 0.92) 0%, rgba(255, 255, 255, 0.98) 100%);
          border-color: rgba(45, 106, 79, 0.18);
          box-shadow: var(--shadow-lg);
        }

        .evidence-card--compact {
          align-content: start;
          padding: 22px;
        }

        .evidence-grid-2,
        .evidence-grid-3,
        .evidence-scroll-stack {
          display: grid;
          gap: var(--space-4);
        }

        .evidence-eyebrow {
          display: inline-flex;
          width: fit-content;
          font-family: var(--font-kr-body);
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0;
          text-transform: uppercase;
          color: var(--color-primary-dark);
        }

        .evidence-title {
          margin: 0;
          font-family: var(--font-kr-headline);
          color: var(--color-text-primary);
          line-height: 1.28;
          letter-spacing: 0;
        }

        .evidence-hero-title {
          font-size: 34px;
        }

        .evidence-copy {
          margin: 0;
          font-family: var(--font-kr-body);
          color: var(--color-text-secondary);
          line-height: 1.82;
        }

        .evidence-note {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 13px;
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        .evidence-link-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .evidence-link-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 12px 20px;
          border-radius: var(--radius-full);
          font-family: var(--font-kr-body);
          font-size: 15px;
          font-weight: 700;
          line-height: 1;
          text-decoration: none;
        }

        .evidence-link-btn--primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
        }

        .evidence-link-btn--secondary {
          background: var(--color-surface);
          color: var(--color-primary-dark);
          border: 1px solid rgba(45, 106, 79, 0.16);
        }

        .evidence-chip {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          min-height: 30px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: var(--color-primary-subtle);
          color: var(--color-primary-dark);
          font-family: var(--font-kr-body);
          font-size: 12px;
          font-weight: 700;
        }

        @media (min-width: 768px) {
          .evidence-hero-title {
            font-size: 62px;
          }

          .evidence-grid-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .evidence-grid-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .evidence-summary-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: stretch;
          }
        }

        @media (max-width: 767px) {
          .evidence-shell {
            padding-left: 0;
            padding-right: 0;
          }

          .evidence-link-row {
            display: grid;
          }

          .evidence-link-row > * {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export function EvidenceSection({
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
      <div className="evidence-shell" style={{ display: "grid", gap: "var(--space-4)" }}>
        <div style={{ display: "grid", gap: "var(--space-2)", maxWidth: 760 }}>
          <span className="evidence-eyebrow">{eyebrow}</span>
          <h2
            id={sectionId}
            className="evidence-title aibrio-scroll-anchor"
            style={{ fontSize: "clamp(28px, 6vw, 42px)" }}
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function EvidenceLinkButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`evidence-link-btn evidence-link-btn--${variant} gc-focus`}
    >
      {children}
    </a>
  );
}
