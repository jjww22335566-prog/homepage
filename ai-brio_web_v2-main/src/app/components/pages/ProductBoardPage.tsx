import { ArrowLeft } from "lucide-react";
import { BOARD_PAGE_COPY } from "../../../site/operational-pages";
import { ProductPageLayout } from "./ProductPageLayout";

const BOARD_CONFIG = {
  review: {
    ...BOARD_PAGE_COPY.review,
    backHref: "/products#product-ibrain",
    backLabel: "상품 상세로 돌아가기",
  },
  notice: {
    ...BOARD_PAGE_COPY.notice,
    backHref: "/",
    backLabel: "홈으로 돌아가기",
  },
  qna: {
    ...BOARD_PAGE_COPY.qna,
    backHref: "/support/faq",
    backLabel: "FAQ로 돌아가기",
  },
} as const;

export function ProductBoardPage({
  type,
}: {
  type: "review" | "notice" | "qna";
}) {
  const config = BOARD_CONFIG[type];
  const currentPath = type === "review" ? "/review" : type === "notice" ? "/notice" : "/qna";

  return (
    <ProductPageLayout
      currentPath={currentPath}
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "제품", url: "/products" },
        { label: config.title },
      ]}
    >
      <section
        aria-labelledby={`board-${type}-heading`}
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
          <h1
            id={`board-${type}-heading`}
            style={{
              fontFamily: "var(--font-kr-headline)",
              fontSize: "clamp(28px, 6vw, 42px)",
              lineHeight: 1.28,
              letterSpacing: "-0.02em",
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {config.title}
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
            {config.description}
          </p>

          {type === "review" && (
            <div
              style={{
                padding: "16px 18px",
                borderRadius: "var(--radius-xl)",
                background: "var(--color-warning-bg)",
                border: "1px dashed rgba(221, 161, 94, 0.7)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 14,
                lineHeight: 1.7,
                color: "var(--color-text-secondary)",
              }}
            >
              고객 후기가 모이는 대로 별도 메뉴로 안내드릴 예정입니다.
            </div>
          )}

          <a
            href={config.backHref}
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
            {config.backLabel}
          </a>
        </div>
      </section>
    </ProductPageLayout>
  );
}
