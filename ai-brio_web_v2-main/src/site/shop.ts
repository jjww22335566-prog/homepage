import {
  BODY_MATTRESS_PRODUCT,
  CARRY_BAG_PRODUCT,
  type ProductCommerceData,
} from "./products";

export const SHOP_DRAFT_URL = "/shop";

export const SHOP_DRAFT_ROUTES = {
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
} as const;

export const SHOP_DRAFT_PRODUCT_URLS = {
  bodyMattress: SHOP_DRAFT_ROUTES.bodyMattress,
  carryBag: SHOP_DRAFT_ROUTES.carryBag,
} as const;

export const SHOP_DRAFT_GUIDE_URL = `${SHOP_DRAFT_PRODUCT_URLS.bodyMattress}#usage-guide`;

export const SHOP_HOSTNAMES = ["shop.aibrio.net"] as const;

export const SHOP_HOST_PATH_ALIASES: Record<string, string> = {
  "/": SHOP_DRAFT_ROUTES.landing,
  "/products": SHOP_DRAFT_ROUTES.landing,
  "/products/ibrain-mattress": SHOP_DRAFT_ROUTES.bodyMattress,
  "/products/carry-bag": SHOP_DRAFT_ROUTES.carryBag,
  "/cart": SHOP_DRAFT_ROUTES.cart,
  "/checkout": SHOP_DRAFT_ROUTES.checkout,
  "/order-demo-complete": SHOP_DRAFT_ROUTES.orderDemoComplete,
  "/orders/lookup": SHOP_DRAFT_ROUTES.ordersLookup,
  "/support": SHOP_DRAFT_ROUTES.support,
  "/legal": SHOP_DRAFT_ROUTES.legal,
  "/terms": SHOP_DRAFT_ROUTES.legal,
  "/privacy": SHOP_DRAFT_ROUTES.legal,
};

export function isShopHostname(hostname: string): boolean {
  return SHOP_HOSTNAMES.includes(hostname.toLowerCase() as (typeof SHOP_HOSTNAMES)[number]);
}

export interface ShopDraftProduct {
  anchorId: string;
  href: string;
  product: ProductCommerceData;
  summary: string;
  note: string;
}

export const SHOP_DRAFT_PRODUCTS: ShopDraftProduct[] = [
  {
    anchorId: "shop-product-ibrain-mattress",
    href: SHOP_DRAFT_PRODUCT_URLS.bodyMattress,
    product: BODY_MATTRESS_PRODUCT,
    summary:
      "아이브레인 바디매트리스는 대표 상품으로, 수면·휴식 환경에서 보호자가 제품 정보를 먼저 확인한 뒤 구매 여부를 판단하도록 구성합니다.",
    note: "전용 휴대용 방수 가방은 이동, 보관, 외출 준비를 돕는 호환 액세서리로 함께 안내합니다.",
  },
  {
    anchorId: "shop-product-carry-bag",
    href: SHOP_DRAFT_PRODUCT_URLS.carryBag,
    product: CARRY_BAG_PRODUCT,
    summary:
      "전용 휴대용 방수 가방은 바디매트리스와 함께 쓰는 액세서리입니다. 포함·별매 정책과 디자인별 재고는 확정 전 문구로 유지합니다.",
    note: "초안 단계에서는 별도 하위탭 대신 상품 정보 카드로만 노출합니다.",
  },
];
