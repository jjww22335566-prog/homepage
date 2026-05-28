import { useEffect } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  AIBRIO_STORE_PRODUCT_URLS,
  AIBRIO_STORE_URL,
} from "../../../site/products";
import { ProductLinkButton, ProductPageLayout } from "./ProductPageLayout";

export type ShopDraftScreen =
  | "home"
  | "bodyMattress"
  | "carryBag"
  | "cart"
  | "checkout"
  | "orderDemoComplete"
  | "ordersLookup"
  | "support"
  | "legal";

const REDIRECT_DELAY_MS = 1200;

function resolveDestination(currentPath: string): string {
  if (currentPath.includes("/products/ibrain-mattress")) {
    return AIBRIO_STORE_PRODUCT_URLS.bodyMattress;
  }
  if (currentPath.includes("/products/carry-bag")) {
    return AIBRIO_STORE_PRODUCT_URLS.carryBag;
  }
  if (currentPath.includes("/products")) {
    return `${AIBRIO_STORE_URL}products`;
  }
  return AIBRIO_STORE_URL;
}

export function ShopDraftPage({
  currentPath = "/shop",
}: {
  currentPath?: string;
  screen?: ShopDraftScreen;
} = {}) {
  const destinationUrl = resolveDestination(currentPath);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const timer = window.setTimeout(() => {
      window.location.href = destinationUrl;
    }, REDIRECT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [destinationUrl]);

  return (
    <ProductPageLayout
      currentPath={currentPath}
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "공식 쇼핑몰" },
      ]}
    >
      <section
        aria-labelledby="shop-redirect-heading"
        style={{
          padding: "var(--space-6) var(--space-4)",
          minHeight: "60vh",
          display: "grid",
          placeItems: "center",
          background:
            "radial-gradient(circle at top, rgba(221, 161, 94, 0.16) 0%, rgba(221, 161, 94, 0) 38%), linear-gradient(180deg, #f4f0e7 0%, var(--color-bg) 100%)",
        }}
      >
        <div
          style={{
            display: "grid",
            gap: "var(--space-3)",
            maxWidth: 520,
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          <span className="product-eyebrow">Aibrio Store</span>
          <h1
            id="shop-redirect-heading"
            className="product-title"
            style={{
              fontSize: "clamp(28px, 6vw, 40px)",
              lineHeight: 1.28,
              letterSpacing: "-0.02em",
            }}
          >
            공식 쇼핑몰로 이동합니다
          </h1>
          <p className="product-copy" style={{ fontSize: 16 }}>
            잠시 후 자동으로 이동합니다. 이동이 되지 않는 경우 아래 버튼을 눌러
            주세요.
          </p>

          <div
            className="product-link-row"
            style={{ justifyContent: "center", marginTop: "var(--space-2)" }}
          >
            <ProductLinkButton href={destinationUrl} variant="primary" external>
              지금 이동하기
              <ExternalLink size={16} aria-hidden="true" />
            </ProductLinkButton>
            <ProductLinkButton href="/products" variant="secondary">
              제품 정보 보기
              <ArrowRight size={16} aria-hidden="true" />
            </ProductLinkButton>
          </div>
        </div>
      </section>
    </ProductPageLayout>
  );
}
