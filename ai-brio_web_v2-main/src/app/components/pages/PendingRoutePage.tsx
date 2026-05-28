import { useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { GlobalFooter } from "../global/GlobalFooter";
import { FloatingCSButton } from "../global/FloatingCSButton";
import { GlobalHeader } from "../global/GlobalHeader";
import { SectionSubNav, type SubNavSection } from "../global/SectionSubNav";
import type { SectionType } from "../global/types";

const SUBNAV_SECTIONS = new Set<SectionType>([
  "dtx",
  "product",
  "support",
  "brand",
  "evidence",
]);

export function PendingRoutePage({
  currentSection,
  currentPath,
  title,
  description,
  backHref,
  backLabel,
}: {
  currentSection: SectionType;
  currentPath: string;
  title: string;
  description: string;
  backHref: string;
  backLabel?: string;
}) {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <div className="aibrio" style={{ background: "var(--color-bg)" }}>
      <GlobalHeader
        currentSection={currentSection}
        currentPath={currentPath}
      />
      {SUBNAV_SECTIONS.has(currentSection) ? (
        <SectionSubNav
          section={currentSection as SubNavSection}
          currentPath={currentPath}
        />
      ) : null}

      <main id="main-content" role="main">
        <section
          style={{
            padding: "var(--space-6) var(--space-4) var(--space-7)",
            minHeight: "calc(100vh - var(--header-height-mobile) - 220px)",
            display: "grid",
            alignItems: "center",
          }}
        >
          <div
            style={{
              maxWidth: 760,
              margin: "0 auto",
              padding: "clamp(24px, 5vw, 40px)",
              borderRadius: "var(--radius-xl)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              boxShadow: "var(--shadow-md)",
              display: "grid",
              gap: "var(--space-3)",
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
              준비 중
            </span>

            <h1
              style={{
                fontFamily: "var(--font-kr-headline)",
                fontSize: "clamp(28px, 6vw, 42px)",
                lineHeight: 1.28,
                letterSpacing: "-0.02em",
                color: "var(--color-text-primary)",
                margin: 0,
              }}
            >
              {title}
            </h1>

            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 16,
                lineHeight: 1.8,
                color: "var(--color-text-secondary)",
                margin: 0,
              }}
            >
              {description}
            </p>

            <div
              style={{
                padding: "16px 18px",
                borderRadius: "18px",
                background: "var(--color-warning-bg)",
                border: "1px dashed rgba(221, 161, 94, 0.7)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 14,
                lineHeight: 1.7,
                color: "var(--color-text-secondary)",
              }}
            >
              현재 준비 중인 페이지입니다. 곧 안내드리겠습니다.
            </div>

            <a
              href={backHref}
              className="gc-focus"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                width: "fit-content",
                minHeight: 44,
                padding: "12px 18px",
                borderRadius: "var(--radius-full)",
                background: "var(--color-primary)",
                color: "var(--color-text-on-primary)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {backLabel ?? `${backHref}로 돌아가기`}
            </a>
          </div>
        </section>
      </main>

      <GlobalFooter footerRef={footerRef} />
      <FloatingCSButton
        currentSection={currentSection}
        currentPath={currentPath}
        footerRef={footerRef}
      />
    </div>
  );
}
