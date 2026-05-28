import { useRef, type ReactNode } from "react";
import { Breadcrumb } from "../global/Breadcrumb";
import { GlobalFooter } from "../global/GlobalFooter";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { GlobalHeader } from "../global/GlobalHeader";
import { SectionSubNav } from "../global/SectionSubNav";
import type { BreadcrumbItem } from "../global/types";

export function BrandPageLayout({
  currentPath,
  breadcrumbItems,
  children,
}: {
  currentPath: string;
  breadcrumbItems: BreadcrumbItem[];
  children: ReactNode;
}) {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      <GlobalHeader currentSection="brand" currentPath={currentPath} />
      <SectionSubNav section="brand" currentPath={currentPath} />
      <Breadcrumb items={breadcrumbItems} />

      <main id="main-content" role="main">
        {children}
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection="brand"
        currentPath={currentPath}
        footerRef={footerRef}
      />

      <style>{`
        .brand-shell {
          max-width: 1200px;
          margin: 0 auto;
        }

        .brand-card {
          display: grid;
          gap: var(--space-3);
          padding: clamp(20px, 4vw, 28px);
          border-radius: 12px;
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          box-shadow: var(--shadow-sm);
        }

        .brand-card--muted {
          background: linear-gradient(180deg, rgba(240, 237, 229, 0.72) 0%, rgba(255, 255, 255, 0.96) 100%);
        }

        .brand-card--accent {
          background: linear-gradient(180deg, rgba(232, 240, 235, 0.94) 0%, rgba(255, 255, 255, 0.98) 100%);
          border-color: rgba(45, 106, 79, 0.18);
          box-shadow: var(--shadow-lg);
        }

        .brand-grid-2,
        .brand-grid-3 {
          display: grid;
          gap: var(--space-4);
        }

        .brand-link-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .brand-link-btn {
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
          transition:
            transform var(--duration-fast) var(--ease-out),
            background var(--duration-fast) var(--ease-out),
            color var(--duration-fast) var(--ease-out),
            border-color var(--duration-fast) var(--ease-out),
            box-shadow var(--duration-fast) var(--ease-out);
        }

        .brand-link-btn:hover {
          transform: translateY(-1px);
        }

        .brand-link-btn--primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: var(--shadow-sm);
        }

        .brand-link-btn--primary:hover {
          background: var(--color-primary-dark);
        }

        .brand-link-btn--secondary {
          background: var(--color-surface);
          color: var(--color-primary-dark);
          border: 1px solid rgba(45, 106, 79, 0.16);
        }

        .brand-link-btn--secondary:hover {
          background: var(--color-primary-subtle);
        }

        .brand-link-btn--ghost {
          background: transparent;
          color: var(--color-primary-dark);
          border: 1px dashed rgba(45, 106, 79, 0.24);
        }

        .brand-link-btn--ghost:hover {
          background: rgba(232, 240, 235, 0.4);
        }

        .brand-eyebrow {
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

        .brand-title {
          margin: 0;
          font-family: var(--font-kr-headline);
          color: var(--color-text-primary);
        }

        .brand-copy {
          margin: 0;
          font-family: var(--font-kr-body);
          color: var(--color-text-secondary);
          line-height: 1.8;
        }

        .brand-note {
          margin: 0;
          font-family: var(--font-kr-body);
          font-size: 13px;
          line-height: 1.7;
          color: var(--color-text-muted);
        }

        .brand-chip {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          min-height: 32px;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          background: rgba(255, 255, 255, 0.82);
          border: 1px solid rgba(45, 106, 79, 0.14);
          font-family: var(--font-kr-body);
          font-size: 13px;
          font-weight: 600;
          color: var(--color-primary-dark);
          white-space: nowrap;
        }

        .brand-chip--muted {
          background: var(--color-warning-bg);
          color: var(--color-warning);
          border-color: rgba(221, 161, 94, 0.36);
        }

        .brand-section-heading {
          display: grid;
          gap: var(--space-2);
          max-width: 760px;
        }

        @media (min-width: 768px) {
          .brand-grid-2 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .brand-grid-3 {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 767px) {
          .brand-shell {
            padding-left: 0;
            padding-right: 0;
          }

          .brand-link-row {
            display: grid;
          }

          .brand-link-row > * {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

export function BrandSection({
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
      <div className="brand-shell" style={{ display: "grid", gap: "var(--space-4)" }}>
        <div className="brand-section-heading">
          <span className="brand-eyebrow">{eyebrow}</span>
          <h2
            id={sectionId}
            className="brand-title"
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

export function BrandLinkButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary" | "ghost";
  children: ReactNode;
}) {
  return (
    <a href={href} className={`brand-link-btn brand-link-btn--${variant} gc-focus`}>
      {children}
    </a>
  );
}
