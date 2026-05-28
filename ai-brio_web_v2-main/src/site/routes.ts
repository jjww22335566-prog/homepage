import type { SectionType } from "./types";

export const SITE_ROUTES = {
  landing: "/",
  landingDynamic: "/landing-dynamic",
  contact: "/contact",
  review: "/review",
  notice: "/notice",
  qna: "/qna",
  dtx: {
    landing: "/dtx",
    torticollis: "/dtx/torticollis",
    aiorthoApp: "/dtx/aiortho-app",
    resources: "/dtx/resources",
    pendingPrefix: "/dtx/",
  },
  product: {
    landing: "/products",
    bodyMattress: "/products/ibrain-mattress",
    carryBag: "/products/carry-bag",
    pendingPrefix: "/products/",
  },
  shop: {
    landing: "/shop",
    products: "/shop/products",
    bodyMattress: "/shop/products/ibrain-mattress",
    carryBag: "/shop/products/carry-bag",
    cart: "/shop/cart",
    checkout: "/shop/checkout",
    orderDemoComplete: "/shop/order-demo-complete",
    ordersLookup: "/shop/orders/lookup",
    support: "/shop/support",
    legal: "/shop/legal",
    pendingPrefix: "/shop/",
  },
  evidence: {
    landing: "/evidence",
    research: "/evidence/research",
    clinical: "/evidence/clinical",
    pendingPrefix: "/evidence/",
  },
  support: {
    faq: "/support/faq",
    howToUse: "/support/how-to-use",
    care: "/support/care",
    notice: "/notice",
    qna: "/qna",
    contact: "/support/contact",
    pendingPrefix: "/support/",
  },
  legal: {
    terms: "/terms",
    privacy: "/privacy",
  },
  brand: {
    about: "/brand/about",
    pendingPrefix: "/brand/",
  },
} as const;

export const MAX_REDIRECTS = 1;

export const DEPRECATED_ROUTE_REDIRECTS: Record<string, string> = {
  "/solution": SITE_ROUTES.dtx.landing,
  "/solution/aiortho-app": SITE_ROUTES.dtx.aiorthoApp,
  "/partnership": "/contact?topic=professional",
  "/product": SITE_ROUTES.product.landing,
  "/product/ibody-mattress": SITE_ROUTES.product.bodyMattress,
  "/product/carry-bag": SITE_ROUTES.product.carryBag,
  "/dtx/clinical": SITE_ROUTES.evidence.clinical,
  "/brand/research": SITE_ROUTES.evidence.landing,
  "/dtx/contact": "/contact?topic=professional",
  "/partners": "/contact?topic=professional",
  "/products/contact": "/contact?topic=general",
  "/support/contact": "/contact?topic=general",
  "/support/notice": SITE_ROUTES.notice,
  "/support/qna": SITE_ROUTES.qna,
  "/store": SITE_ROUTES.shop.landing,
  "/evidence/patents": SITE_ROUTES.evidence.research,
  "/evidence/certifications": SITE_ROUTES.evidence.clinical,
  "/evidence/claims-faq": SITE_ROUTES.evidence.landing,
  "/evidence/safety": SITE_ROUTES.evidence.landing,
};

export const ROUTE_ALIAS_ANCHORS: Record<string, { canonical: string; anchor: string }> = {
  "/dtx/torticollis": { canonical: SITE_ROUTES.dtx.landing, anchor: "dtx-torticollis" },
  "/dtx/aiortho-app": { canonical: SITE_ROUTES.dtx.landing, anchor: "dtx-torticollis-aiortho" },
  "/dtx/resources": { canonical: SITE_ROUTES.dtx.landing, anchor: "dtx-resources" },
  "/products/ibrain-mattress": { canonical: SITE_ROUTES.product.landing, anchor: "product-ibrain" },
  "/products/carry-bag": { canonical: SITE_ROUTES.product.landing, anchor: "product-bag" },
  "/evidence/research": { canonical: SITE_ROUTES.evidence.landing, anchor: "evidence-research" },
  "/evidence/clinical": { canonical: SITE_ROUTES.evidence.landing, anchor: "evidence-clinical" },
};

export const IMPLEMENTED_PATHS = [
  SITE_ROUTES.landing,
  SITE_ROUTES.landingDynamic,
  SITE_ROUTES.contact,
  SITE_ROUTES.review,
  SITE_ROUTES.notice,
  SITE_ROUTES.qna,
  SITE_ROUTES.dtx.landing,
  SITE_ROUTES.dtx.torticollis,
  SITE_ROUTES.dtx.aiorthoApp,
  SITE_ROUTES.dtx.resources,
  SITE_ROUTES.product.landing,
  SITE_ROUTES.product.bodyMattress,
  SITE_ROUTES.product.carryBag,
  SITE_ROUTES.shop.landing,
  SITE_ROUTES.shop.products,
  SITE_ROUTES.shop.bodyMattress,
  SITE_ROUTES.shop.carryBag,
  SITE_ROUTES.shop.cart,
  SITE_ROUTES.shop.checkout,
  SITE_ROUTES.shop.orderDemoComplete,
  SITE_ROUTES.shop.ordersLookup,
  SITE_ROUTES.shop.support,
  SITE_ROUTES.shop.legal,
  SITE_ROUTES.evidence.landing,
  SITE_ROUTES.evidence.research,
  SITE_ROUTES.evidence.clinical,
  SITE_ROUTES.support.faq,
  SITE_ROUTES.support.howToUse,
  SITE_ROUTES.support.care,
  SITE_ROUTES.legal.terms,
  SITE_ROUTES.legal.privacy,
  SITE_ROUTES.brand.about,
] as const;

export type ImplementedPath = (typeof IMPLEMENTED_PATHS)[number];

export const DTX_IMPLEMENTED_PATHS = [
  SITE_ROUTES.dtx.landing,
  SITE_ROUTES.dtx.torticollis,
  SITE_ROUTES.dtx.aiorthoApp,
  SITE_ROUTES.dtx.resources,
] as const;

export type DtxImplementedPath = (typeof DTX_IMPLEMENTED_PATHS)[number];

export const ROUTE_PENDING_COPY = {
  dtx: {
    title: "준비 중인 페이지입니다",
    description:
      "DTx 안내는 /dtx 페이지에서 확인하실 수 있습니다. 기술도입과 공동연구 등 협력 문의는 별도 경로로 안내드립니다.",
    backHref: SITE_ROUTES.dtx.landing,
  },
  product: {
    title: "준비 중인 페이지입니다",
    description:
      "제품 안내는 /products 페이지에서 확인하실 수 있습니다.",
    backHref: SITE_ROUTES.product.landing,
  },
  evidence: {
    title: "준비 중인 페이지입니다",
    description:
      "연구·특허 및 임상 검증 자료는 /evidence 페이지에서 안내드립니다.",
    backHref: SITE_ROUTES.evidence.landing,
  },
  support: {
    title: "준비 중인 페이지입니다",
    description:
      "고객지원은 FAQ, 사용 방법, 세탁·관리, 공지사항, 1:1 문의로 안내드리고 있습니다.",
    backHref: SITE_ROUTES.support.faq,
  },
  brand: {
    title: "준비 중인 페이지입니다",
    description:
      "회사 소개는 /brand/about 페이지에서 확인하실 수 있습니다.",
    backHref: SITE_ROUTES.brand.about,
  },
} as const;

export const DTX_PENDING_ROUTE_COPY = ROUTE_PENDING_COPY.dtx;
export const PRODUCT_PENDING_ROUTE_COPY = ROUTE_PENDING_COPY.product;
export const EVIDENCE_PENDING_ROUTE_COPY = ROUTE_PENDING_COPY.evidence;
export const SUPPORT_PENDING_ROUTE_COPY = ROUTE_PENDING_COPY.support;
export const BRAND_PENDING_ROUTE_COPY = ROUTE_PENDING_COPY.brand;

export function getPathnameFromRouteTarget(target: string): string {
  return new URL(target, "https://aibrio.local").pathname;
}

export function resolveSectionFromPath(targetPath: string): SectionType {
  const pathname = getPathnameFromRouteTarget(targetPath);
  if (pathname.startsWith("/evidence")) return "evidence";
  if (pathname.startsWith("/dtx")) return "dtx";
  if (pathname.startsWith("/products") || pathname.startsWith("/shop") || pathname === "/review") {
    return "product";
  }
  if (pathname.startsWith("/support")) return "support";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/brand")) return "brand";
  return "landing";
}
