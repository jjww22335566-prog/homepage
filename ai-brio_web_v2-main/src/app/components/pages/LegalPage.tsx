import { ArrowLeft } from "lucide-react";
import { GlobalPageLayout } from "../global/GlobalPageLayout";
import { LEGAL_PAGE_COPY } from "../../../site/operational-pages";

export function LegalPage({ type }: { type: "terms" | "privacy" }) {
  const copy = LEGAL_PAGE_COPY[type];

  return (
    <GlobalPageLayout>
      <section
        aria-labelledby={`legal-${type}-heading`}
        style={{
          padding: "var(--space-6) var(--space-4) var(--space-7)",
          minHeight: "calc(100vh - var(--header-height-mobile) - 220px)",
        }}
      >
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            display: "grid",
            gap: "var(--space-4)",
          }}
        >
          <h1
            id={`legal-${type}-heading`}
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.28,
              letterSpacing: "-0.02em",
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {copy.title}
          </h1>

          <div
            style={{
              padding: "20px 24px",
              borderRadius: "var(--radius-xl)",
              background: "var(--color-warning-bg)",
              border: "1px dashed rgba(221, 161, 94, 0.7)",
              display: "grid",
              gap: 12,
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                fontWeight: 700,
                color: "var(--color-warning)",
                margin: 0,
              }}
            >
              안내
            </p>
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                lineHeight: 1.8,
                color: "var(--color-text-secondary)",
                margin: 0,
              }}
            >
              {copy.description}
            </p>
          </div>

          <div
            style={{
              padding: "clamp(24px, 5vw, 40px)",
              borderRadius: "var(--radius-xl)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              minHeight: 200,
              display: "grid",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 16,
                lineHeight: 1.8,
                color: "var(--color-text-muted)",
                margin: 0,
                textAlign: "center",
              }}
            >
              준비되는 대로 안내드리겠습니다.
            </p>
          </div>

          <a
            href="/"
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
            홈으로 돌아가기
          </a>
        </div>
      </section>
    </GlobalPageLayout>
  );
}
