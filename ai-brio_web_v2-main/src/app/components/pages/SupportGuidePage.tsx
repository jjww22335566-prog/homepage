import { SUPPORT_GUIDE_COPY } from "../../../site/operational-pages";
import { ProductPageLayout } from "./ProductPageLayout";

export function SupportGuidePage() {
  return (
    <ProductPageLayout
      currentPath="/support/how-to-use"
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "제품", url: "/products" },
        { label: "사용 방법" },
      ]}
    >
      <section
        aria-labelledby="guide-heading"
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
            id="guide-heading"
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.28,
              letterSpacing: "-0.02em",
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {SUPPORT_GUIDE_COPY.title}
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
            {SUPPORT_GUIDE_COPY.description}
          </p>

          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: "var(--space-3)",
            }}
          >
            {SUPPORT_GUIDE_COPY.steps.map((step, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  padding: "20px 24px",
                  borderRadius: "var(--radius-xl)",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border-light)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 14,
                    fontWeight: 700,
                    color: "var(--color-primary)",
                    flexShrink: 0,
                    minWidth: 28,
                    height: 28,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "var(--radius-full)",
                    background: "rgba(45, 106, 79, 0.10)",
                  }}
                >
                  {index + 1}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <div
            style={{
              padding: "16px 18px",
              borderRadius: "var(--radius-xl)",
              background: "var(--color-warning-bg)",
              border: "1px dashed rgba(221, 161, 94, 0.7)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 14,
                lineHeight: 1.72,
                color: "var(--color-text-secondary)",
                margin: 0,
              }}
            >
              모든 사용 시 보호자가 함께 살펴봐 주세요. 아이가 뒤집기를
              시작하면 수면 용도 사용을 중단해 주세요.
            </p>
          </div>
        </div>
      </section>
    </ProductPageLayout>
  );
}
