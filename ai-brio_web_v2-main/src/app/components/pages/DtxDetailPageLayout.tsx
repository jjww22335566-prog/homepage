import { useRef, type ReactNode } from "react";
import { FileText } from "lucide-react";
import { Breadcrumb } from "../global/Breadcrumb";
import { GlobalFooter } from "../global/GlobalFooter";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { GlobalHeader } from "../global/GlobalHeader";
import { SectionSubNav } from "../global/SectionSubNav";
import type { BreadcrumbItem } from "../global/types";

export function DtxDetailPageLayout({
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
      <GlobalHeader currentSection="dtx" currentPath={currentPath} />
      <SectionSubNav section="dtx" currentPath={currentPath} />
      <Breadcrumb items={breadcrumbItems} />

      <main id="main-content" role="main">
        {children}
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection="dtx"
        currentPath={currentPath}
        footerRef={footerRef}
      />

      <style>{`
        .dtx-detail-shell {
          max-width: 1200px;
          margin: 0 auto;
        }

        .dtx-detail-card {
          display: grid;
          gap: var(--space-3);
          padding: clamp(20px, 4vw, 28px);
          border-radius: 12px;
          background: var(--color-surface);
          border: 1px solid var(--color-border-light);
          box-shadow: var(--shadow-sm);
          min-width: 0;
          box-sizing: border-box;
        }

        .dtx-detail-link-btn {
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

        .dtx-detail-link-btn:hover {
          transform: translateY(-1px);
        }

        .dtx-detail-link-btn--primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: var(--shadow-sm);
        }

        .dtx-detail-link-btn--primary:hover {
          background: var(--color-primary-dark);
        }

        .dtx-detail-link-btn--secondary {
          background: var(--color-surface);
          color: var(--color-primary-dark);
          border: 1px solid rgba(45, 106, 79, 0.14);
        }

        .dtx-detail-link-btn--secondary:hover {
          background: var(--color-primary-subtle);
        }

        .dtx-detail-link-btn--contrast {
          background: #ffffff;
          color: var(--color-primary-dark);
        }

        .dtx-detail-link-btn--contrast:hover {
          background: rgba(255, 255, 255, 0.92);
        }

        .dtx-detail-link-btn--ghost {
          background: rgba(255, 255, 255, 0.08);
          color: var(--color-text-inverse);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .dtx-detail-link-btn--ghost:hover {
          background: rgba(255, 255, 255, 0.14);
        }

        .dtx-detail-two-col,
        .dtx-detail-three-col {
          display: grid;
          gap: var(--space-4);
        }

        @media (min-width: 768px) {
          .dtx-detail-two-col {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .dtx-detail-three-col {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 599px) {
          .dtx-detail-shell {
            padding-left: 0;
            padding-right: 0;
          }
        }
      `}</style>
    </div>
  );
}

export function DtxSection({
  sectionId,
  title,
  eyebrow,
  background,
  borderTop = false,
  children,
}: {
  sectionId: string;
  title: string;
  eyebrow: string;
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
      <div
        className="dtx-detail-shell"
        style={{
          display: "grid",
          gap: "var(--space-4)",
        }}
      >
        <div
          style={{
            display: "grid",
            gap: "var(--space-2)",
            maxWidth: 760,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--color-primary-dark)",
            }}
          >
            {eyebrow}
          </span>
          <h2
            id={sectionId}
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.3,
              letterSpacing: "-0.025em",
              color: "var(--color-text-primary)",
              margin: 0,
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

export function DtxLinkButton({
  href,
  variant,
  children,
}: {
  href: string;
  variant: "primary" | "secondary" | "contrast" | "ghost";
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`dtx-detail-link-btn dtx-detail-link-btn--${variant} gc-focus`}
    >
      {children}
    </a>
  );
}

export function DtxStatusBadge({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "fit-content",
        minHeight: 32,
        padding: "6px 12px",
        borderRadius: "var(--radius-full)",
        background: "var(--color-warning-bg)",
        color: "var(--color-warning)",
        border: "1px solid rgba(221, 161, 94, 0.36)",
        fontFamily: "var(--font-kr-body)",
        fontSize: 13,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

export function DtxInfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gap: 6,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--color-primary-dark)",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.72,
          color: "var(--color-text-secondary)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function DtxEmptyState({
  title,
  body,
}: {
  title: "정리 중입니다" | "공개 가능한 범위 확정 후 안내" | "대표 확인 필요";
  body: string;
}) {
  return (
    <div
      style={{
        padding: "18px 20px",
        borderRadius: "18px",
        border: "1px dashed rgba(221, 161, 94, 0.7)",
        background: "var(--color-warning-bg)",
        display: "grid",
        gap: 8,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          color: "var(--color-warning)",
        }}
      >
        <FileText size={16} aria-hidden="true" />
        <span
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          {title}
        </span>
      </div>
      <p
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          lineHeight: 1.7,
          color: "var(--color-text-secondary)",
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}
