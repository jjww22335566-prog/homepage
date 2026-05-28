import { Component, type ErrorInfo, type ReactNode } from "react";
import { BrandAboutPage } from "./components/pages/BrandAboutPage";
import { ContactPage } from "./components/pages/ContactPage";
import { DtxLandingPage } from "./components/pages/DtxLandingPage";
import { EvidenceLandingPage } from "./components/pages/EvidenceLandingPage";
import { LandingPage } from "./components/pages/LandingPage";
import { DynamicLandingPage } from "./components/pages/DynamicLandingPage";
import { LegalPage } from "./components/pages/LegalPage";
import { PendingRoutePage } from "./components/pages/PendingRoutePage";
import { ProductBoardPage } from "./components/pages/ProductBoardPage";
import { ProductLandingPage } from "./components/pages/ProductLandingPage";
import { ShopDraftPage } from "./components/pages/ShopDraftPage";
import { SupportCarePage } from "./components/pages/SupportCarePage";
import { SupportFaqPage } from "./components/pages/SupportFaqPage";
import { SupportGuidePage } from "./components/pages/SupportGuidePage";
import { Seo } from "./components/global/Seo";
import {
  BRAND_PENDING_ROUTE_COPY,
  DEPRECATED_ROUTE_REDIRECTS,
  DTX_PENDING_ROUTE_COPY,
  EVIDENCE_PENDING_ROUTE_COPY,
  getPathnameFromRouteTarget,
  MAX_REDIRECTS,
  PRODUCT_PENDING_ROUTE_COPY,
  resolveSectionFromPath,
  ROUTE_ALIAS_ANCHORS,
  SITE_ROUTES,
  SUPPORT_PENDING_ROUTE_COPY,
} from "../site/routes";
import { SHOP_HOST_PATH_ALIASES, isShopHostname } from "../site/shop";
import type { SectionType } from "../site/types";

const ROUTE_RENDERERS = {
  [SITE_ROUTES.landing]: () => <LandingPage />,
  [SITE_ROUTES.landingDynamic]: () => <DynamicLandingPage />,
  [SITE_ROUTES.contact]: () => (
    <SectionErrorBoundary section="contact">
      <ContactPage />
    </SectionErrorBoundary>
  ),
  [SITE_ROUTES.review]: () => <ProductBoardPage type="review" />,
  [SITE_ROUTES.dtx.landing]: () => <DtxLandingPage />,
  [SITE_ROUTES.dtx.torticollis]: aliasRenderer(SITE_ROUTES.dtx.torticollis),
  [SITE_ROUTES.dtx.aiorthoApp]: aliasRenderer(SITE_ROUTES.dtx.aiorthoApp),
  [SITE_ROUTES.dtx.resources]: aliasRenderer(SITE_ROUTES.dtx.resources),
  [SITE_ROUTES.product.landing]: () => <ProductLandingPage />,
  [SITE_ROUTES.product.bodyMattress]: aliasRenderer(SITE_ROUTES.product.bodyMattress),
  [SITE_ROUTES.product.carryBag]: aliasRenderer(SITE_ROUTES.product.carryBag),
  [SITE_ROUTES.shop.landing]: () => <ShopDraftPage />,
  [SITE_ROUTES.shop.products]: () => (
    <ShopDraftPage currentPath={SITE_ROUTES.shop.products} />
  ),
  [SITE_ROUTES.shop.bodyMattress]: () => (
    <ShopDraftPage
      screen="bodyMattress"
      currentPath={SITE_ROUTES.shop.bodyMattress}
    />
  ),
  [SITE_ROUTES.shop.carryBag]: () => (
    <ShopDraftPage
      screen="carryBag"
      currentPath={SITE_ROUTES.shop.carryBag}
    />
  ),
  [SITE_ROUTES.shop.cart]: () => (
    <ShopDraftPage screen="cart" currentPath={SITE_ROUTES.shop.cart} />
  ),
  [SITE_ROUTES.shop.checkout]: () => (
    <ShopDraftPage screen="checkout" currentPath={SITE_ROUTES.shop.checkout} />
  ),
  [SITE_ROUTES.shop.orderDemoComplete]: () => (
    <ShopDraftPage screen="orderDemoComplete" currentPath={SITE_ROUTES.shop.orderDemoComplete} />
  ),
  [SITE_ROUTES.shop.ordersLookup]: () => (
    <ShopDraftPage screen="ordersLookup" currentPath={SITE_ROUTES.shop.ordersLookup} />
  ),
  [SITE_ROUTES.shop.support]: () => (
    <ShopDraftPage screen="support" currentPath={SITE_ROUTES.shop.support} />
  ),
  [SITE_ROUTES.shop.legal]: () => (
    <ShopDraftPage screen="legal" currentPath={SITE_ROUTES.shop.legal} />
  ),
  [SITE_ROUTES.evidence.landing]: () => (
    <SectionErrorBoundary section="evidence">
      <EvidenceLandingPage />
    </SectionErrorBoundary>
  ),
  [SITE_ROUTES.evidence.research]: aliasRenderer(SITE_ROUTES.evidence.research),
  [SITE_ROUTES.evidence.clinical]: aliasRenderer(SITE_ROUTES.evidence.clinical),
  [SITE_ROUTES.evidence.safety]: aliasRenderer(SITE_ROUTES.evidence.safety),
  [SITE_ROUTES.support.faq]: () => <SupportFaqPage />,
  [SITE_ROUTES.support.howToUse]: () => <SupportGuidePage />,
  [SITE_ROUTES.support.care]: () => <SupportCarePage />,
  [SITE_ROUTES.support.notice]: () => <ProductBoardPage type="notice" />,
  [SITE_ROUTES.support.qna]: () => <ProductBoardPage type="qna" />,
  [SITE_ROUTES.legal.terms]: () => <LegalPage type="terms" />,
  [SITE_ROUTES.legal.privacy]: () => <LegalPage type="privacy" />,
  [SITE_ROUTES.brand.about]: () => <BrandAboutPage />,
} as const;

function aliasRenderer(aliasPath: keyof typeof ROUTE_ALIAS_ANCHORS) {
  return () => {
    const { canonical, anchor } = ROUTE_ALIAS_ANCHORS[aliasPath];

    if (canonical === SITE_ROUTES.dtx.landing) {
      return <DtxLandingPage initialAnchor={anchor} currentPath={aliasPath} />;
    }

    if (canonical === SITE_ROUTES.product.landing) {
      return <ProductLandingPage initialAnchor={anchor} currentPath={aliasPath} />;
    }

    return (
      <SectionErrorBoundary section="evidence">
        <EvidenceLandingPage initialAnchor={anchor} currentPath={aliasPath} />
      </SectionErrorBoundary>
    );
  };
}

export default function App() {
  const rawPath =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const hostname = typeof window !== "undefined" ? window.location.hostname : "";
  const path = getEffectivePath(rawPath, hostname);

  const redirectState = resolveRedirect(path);
  if (redirectState?.type === "loop") {
    if (typeof console !== "undefined") {
      console.error("Redirect loop prevented", redirectState);
    }
    return (
      <>
        <Seo path={path} />
        <PendingRoutePage
          currentSection={resolveSectionFromPath(redirectState.target)}
          currentPath={path}
          title="새 경로로 이동할 수 없습니다"
          description="이전 주소 리다이렉트가 반복되어 이동을 중단했습니다."
          backHref="/"
          backLabel="홈으로 돌아가기"
        />
      </>
    );
  }

  if (redirectState?.type === "redirect") {
    const redirectedPathname = getPathnameFromRouteTarget(redirectState.target);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", redirectState.target);
      if (!ROUTE_ALIAS_ANCHORS[redirectedPathname]) {
        focusFirstHeadingOnNextFrame();
      }
    }
    const redirectedSection = resolveSectionFromPath(redirectState.target);
    const redirectedRenderer =
      ROUTE_RENDERERS[redirectedPathname as keyof typeof ROUTE_RENDERERS];
    if (redirectedRenderer) {
      return (
        <>
          <Seo path={redirectedPathname} />
          {redirectedRenderer()}
        </>
      );
    }
    return (
      <>
        <Seo path={redirectedPathname} />
        <PendingRoutePage
          currentSection={redirectedSection}
          currentPath={redirectState.target}
          title="새 경로로 이동했습니다"
          description="이전 주소는 v2.1에서 새 경로로 정리되었습니다."
          backHref={redirectState.target}
          backLabel="새 경로 열기"
        />
      </>
    );
  }

  const routeRenderer = ROUTE_RENDERERS[path as keyof typeof ROUTE_RENDERERS];
  if (routeRenderer) {
    return (
      <>
        <Seo path={path} />
        {routeRenderer()}
      </>
    );
  }

  if (path.startsWith(SITE_ROUTES.dtx.pendingPrefix)) {
    return (
      <>
        <Seo path={path} />
        <PendingRoutePage
          currentSection="dtx"
          currentPath={path}
          title={DTX_PENDING_ROUTE_COPY.title}
          description={DTX_PENDING_ROUTE_COPY.description}
          backHref={DTX_PENDING_ROUTE_COPY.backHref}
        />
      </>
    );
  }

  if (
    path.startsWith(SITE_ROUTES.product.pendingPrefix) ||
    path.startsWith(SITE_ROUTES.shop.pendingPrefix) ||
    path.startsWith(SITE_ROUTES.support.pendingPrefix)
  ) {
    const pendingCopy = path.startsWith(SITE_ROUTES.support.pendingPrefix)
      ? SUPPORT_PENDING_ROUTE_COPY
      : PRODUCT_PENDING_ROUTE_COPY;
    const pendingSection = path.startsWith(SITE_ROUTES.support.pendingPrefix)
      ? "support"
      : "product";
    return (
      <>
        <Seo path={path} />
        <PendingRoutePage
          currentSection={pendingSection}
          currentPath={path}
          title={pendingCopy.title}
          description={pendingCopy.description}
          backHref={pendingCopy.backHref}
          backLabel={
            pendingSection === "support"
              ? "고객지원으로 돌아가기"
              : "제품 섹션으로 돌아가기"
          }
        />
      </>
    );
  }

  if (path.startsWith(SITE_ROUTES.evidence.pendingPrefix)) {
    return (
      <>
        <Seo path={path} />
        <PendingRoutePage
          currentSection="evidence"
          currentPath={path}
          title={EVIDENCE_PENDING_ROUTE_COPY.title}
          description={EVIDENCE_PENDING_ROUTE_COPY.description}
          backHref={EVIDENCE_PENDING_ROUTE_COPY.backHref}
          backLabel="Evidence로 돌아가기"
        />
      </>
    );
  }

  if (path.startsWith(SITE_ROUTES.brand.pendingPrefix)) {
    return (
      <>
        <Seo path={path} />
        <PendingRoutePage
          currentSection="brand"
          currentPath={path}
          title={BRAND_PENDING_ROUTE_COPY.title}
          description={BRAND_PENDING_ROUTE_COPY.description}
          backHref={BRAND_PENDING_ROUTE_COPY.backHref}
          backLabel="브랜드 소개로 돌아가기"
        />
      </>
    );
  }

  return (
    <>
      <Seo path={path} />
      <PendingRoutePage
        currentSection="landing"
        currentPath={path}
        title="요청하신 페이지를 찾을 수 없습니다"
        description="입력한 주소가 올바른지 확인하거나 홈으로 돌아가세요."
        backHref="/"
        backLabel="홈으로 돌아가기"
      />
    </>
  );
}

function getEffectivePath(rawPath: string, hostname: string) {
  const path = rawPath !== "/" && rawPath.endsWith("/") ? rawPath.slice(0, -1) : rawPath;

  if (!isShopHostname(hostname)) return path;
  return SHOP_HOST_PATH_ALIASES[path] ?? path;
}

function resolveRedirect(path: string):
  | { type: "redirect"; target: string }
  | { type: "loop"; target: string; redirectCount: number }
  | null {
  let redirectCount = 0;
  let target = DEPRECATED_ROUTE_REDIRECTS[path];

  if (!target) return null;

  while (target) {
    redirectCount += 1;
    if (redirectCount > MAX_REDIRECTS) {
      return { type: "loop", target, redirectCount };
    }

    const targetPathname = getPathnameFromRouteTarget(target);
    const nextTarget = DEPRECATED_ROUTE_REDIRECTS[targetPathname];
    if (!nextTarget) {
      return { type: "redirect", target };
    }
    target = nextTarget;
  }

  return null;
}

function focusFirstHeadingOnNextFrame() {
  window.requestAnimationFrame(() => {
    const heading = document.querySelector<HTMLElement>("h1");
    if (!heading) return;
    if (!heading.hasAttribute("tabindex")) {
      heading.setAttribute("tabindex", "-1");
    }
    heading.focus({ preventScroll: true });
  });
}

class SectionErrorBoundary extends Component<
  { children: ReactNode; section: SectionType },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Section render failed: ${this.props.section}`, error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="aibrio" style={{ background: "var(--color-bg)" }}>
        <main
          id="main-content"
          role="main"
          style={{
            minHeight: "60vh",
            display: "grid",
            placeItems: "center",
            padding: "var(--space-6) var(--space-4)",
          }}
        >
          <section
            aria-labelledby="section-error-heading"
            style={{
              maxWidth: 560,
              display: "grid",
              gap: "var(--space-3)",
              padding: "clamp(24px, 5vw, 40px)",
              borderRadius: "var(--radius-xl)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              boxShadow: "var(--shadow-sm)",
              textAlign: "center",
            }}
          >
            <h1
              id="section-error-heading"
              style={{
                margin: 0,
                fontFamily: "var(--font-kr-headline)",
                fontSize: "clamp(26px, 5vw, 36px)",
                letterSpacing: 0,
                color: "var(--color-text-primary)",
              }}
            >
              이 페이지를 불러오는 데 문제가 발생했습니다
            </h1>
            <a
              href="/"
              className="gc-focus"
              style={{
                display: "inline-flex",
                justifySelf: "center",
                minHeight: 44,
                alignItems: "center",
                justifyContent: "center",
                padding: "12px 20px",
                borderRadius: "var(--radius-full)",
                background: "var(--color-primary)",
                color: "var(--color-text-on-primary)",
                fontFamily: "var(--font-kr-body)",
                fontWeight: 800,
                textDecoration: "none",
              }}
            >
              홈으로 돌아가기
            </a>
          </section>
        </main>
      </div>
    );
  }
}
