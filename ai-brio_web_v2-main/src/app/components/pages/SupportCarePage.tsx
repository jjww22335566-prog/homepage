import { SUPPORT_CARE_COPY } from "../../../site/operational-pages";
import { ProductPageLayout } from "./ProductPageLayout";

export function SupportCarePage() {
  return (
    <ProductPageLayout
      currentPath="/support/care"
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "제품", url: "/products" },
        { label: "세탁/관리" },
      ]}
    >
      <section
        aria-labelledby="care-heading"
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
            id="care-heading"
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.28,
              letterSpacing: "-0.02em",
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {SUPPORT_CARE_COPY.title}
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
            {SUPPORT_CARE_COPY.description}
          </p>

          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gap: "var(--space-3)",
            }}
          >
            {SUPPORT_CARE_COPY.items.map((item, index) => (
              <li
                key={index}
                style={{
                  padding: "20px 24px",
                  borderRadius: "var(--radius-xl)",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border-light)",
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: "var(--color-text-primary)",
                }}
              >
                {item}
              </li>
            ))}
          </ul>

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
              겉커버는 100% 오가닉 코튼(GOTS/OCS 인증), 속커버는 100%
              마이크로화이버 소재로 제작되었습니다.
            </p>
          </div>
        </div>
      </section>
    </ProductPageLayout>
  );
}
