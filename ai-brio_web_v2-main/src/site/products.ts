export interface ProductFact {
  label: string;
  value: string;
  state: "confirmed" | "needs_review" | "not_available";
}

export interface ProductCommerceData {
  slug: string;
  name: string;
  saleState: "ready" | "coming_soon" | "needs_review";
  price: ProductFact;
  options: ProductFact;
  delivery: ProductFact;
  returns: ProductFact;
  care: ProductFact[];
  shopUrl?: string;
  shopUrlKind?: "store_home" | "product" | "external_store";
}

export const AIBRIO_STORE_URL = "https://shop.aibrio.net/";

export const AIBRIO_STORE_PRODUCT_URLS = {
  bodyMattress: `${AIBRIO_STORE_URL}products/ibrain-mattress`,
  carryBag: `${AIBRIO_STORE_URL}products/carry-bag`,
} as const;

export const AIBRIO_STORE_GUIDE_URL = `${AIBRIO_STORE_PRODUCT_URLS.bodyMattress}#usage-guide`;

export const BODY_MATTRESS_PRODUCT: ProductCommerceData = {
  slug: "ibrain-mattress",
  name: "아이브레인 바디매트리스",
  saleState: "ready",
  price: { label: "판매가", value: "250,000원", state: "confirmed" },
  options: {
    label: "구성",
    value: "1 set 구매 시 전용 휴대용 방수 가방 증정",
    state: "confirmed",
  },
  delivery: {
    label: "배송",
    value: "평균 3~5일 · 1 set 구매 시 배송비 무료 (이후 추가 구매도 무료)",
    state: "confirmed",
  },
  returns: {
    label: "교환/환불",
    value: "단순 변심 시 왕복 배송비 구매자 부담",
    state: "confirmed",
  },
  care: [
    {
      label: "소재",
      value: "겉커버 100% 오가닉 코튼 (GOTS/OCS), 속커버 100% 마이크로화이버",
      state: "confirmed",
    },
    {
      label: "세탁",
      value: "세탁망에 넣어 세탁기 사용, 그늘 자연 건조 (건조기 사용 금지)",
      state: "confirmed",
    },
  ],
  shopUrl: AIBRIO_STORE_PRODUCT_URLS.bodyMattress,
  shopUrlKind: "product",
};

export const CARRY_BAG_PRODUCT: ProductCommerceData = {
  slug: "carry-bag",
  name: "아이브레인 바디매트리스 전용 휴대용 방수 가방",
  saleState: "ready",
  price: { label: "판매가", value: "79,000원", state: "confirmed" },
  options: {
    label: "구성",
    value: "단품 (1 set 구매 시 증정)",
    state: "confirmed",
  },
  delivery: {
    label: "배송",
    value: "평균 3~5일 · 배송비 8,000원 (1 set 구매 후 추가 구매 시 무료)",
    state: "confirmed",
  },
  returns: {
    label: "교환/환불",
    value: "단순 변심 시 왕복 배송비 구매자 부담",
    state: "confirmed",
  },
  care: [
    {
      label: "소재",
      value: "방수 원단",
      state: "confirmed",
    },
    {
      label: "관리",
      value: "젖은 천으로 닦고 그늘에서 자연 건조",
      state: "confirmed",
    },
  ],
  shopUrl: AIBRIO_STORE_PRODUCT_URLS.carryBag,
  shopUrlKind: "product",
};
