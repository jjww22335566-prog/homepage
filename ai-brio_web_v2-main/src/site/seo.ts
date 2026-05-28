export interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle?: string;
  ogDescription?: string;
  schema?: Record<string, unknown>[];
}

export const ROUTE_SEO: Record<string, RouteSeo> = {
  "/": {
    title: "AiBrio - 재활 과학을 일상의 돌봄으로",
    description:
      "DTx 연구·개발, 아이브레인 바디매트리스 제품 정보",
    canonicalPath: "/",
  },
  "/dtx": {
    title: "DTx - AiBrio",
    description: "사경재활 DTx, AIOrtho 앱 연구·개발 현황",
    canonicalPath: "/dtx",
  },
  "/dtx/torticollis": {
    title: "사경재활 DTx - AiBrio",
    description: "소아 사경(기울목) 재활, 디지털 치료기기 연구",
    canonicalPath: "/dtx",
  },
  "/dtx/aiortho-app": {
    title: "AIOrtho 앱 - AiBrio",
    description: "AIOrtho 앱 사용 흐름, 화면 구조",
    canonicalPath: "/dtx",
  },
  "/dtx/resources": {
    title: "DTx 자료실·문의 - AiBrio",
    description: "DTx 자료 요청, 기술도입, 공동연구 문의",
    canonicalPath: "/dtx",
  },
  "/products": {
    title: "제품 - AiBrain by AiBrio",
    description: "아이브레인 바디매트리스, 전용 휴대용 방수 가방",
    canonicalPath: "/products",
  },
  "/products/ibrain-mattress": {
    title: "아이브레인 바디매트리스 - AiBrain by AiBrio",
    description:
      "아이브레인 바디매트리스 구성, 사용 방법, 안전 가이드, 배송·교환",
    canonicalPath: "/products",
  },
  "/products/carry-bag": {
    title: "전용 휴대용 방수 가방 - AiBrain by AiBrio",
    description: "아이브레인 바디매트리스 전용 휴대용 방수 가방",
    canonicalPath: "/products",
  },
  "/shop": {
    title: "AiBrain 스토어 - AiBrio",
    description: "아이브레인 제품 탐색, 장바구니, 주문",
    canonicalPath: "/shop",
  },
  "/shop/products": {
    title: "제품 목록 - AiBrain 스토어",
    description: "아이브레인 바디매트리스, 전용 휴대용 방수 가방",
    canonicalPath: "/shop",
  },
  "/shop/products/ibrain-mattress": {
    title: "아이브레인 바디매트리스 - AiBrain 스토어",
    description: "아이브레인 바디매트리스 상품 정보, 가격, 사용 가이드",
    canonicalPath: "/shop/products/ibrain-mattress",
  },
  "/shop/products/carry-bag": {
    title: "전용 휴대용 방수 가방 - AiBrain 스토어",
    description: "아이브레인 바디매트리스 전용 휴대용 방수 가방",
    canonicalPath: "/shop/products/carry-bag",
  },
  "/shop/cart": {
    title: "장바구니 - AiBrain 스토어",
    description: "장바구니, 예상 금액",
    canonicalPath: "/shop/cart",
  },
  "/shop/checkout": {
    title: "주문 정보 입력 - AiBrain 스토어",
    description: "배송 정보, 결제수단 선택",
    canonicalPath: "/shop/checkout",
  },
  "/shop/order-demo-complete": {
    title: "주문 완료 - AiBrain 스토어",
    description: "주문 완료 확인",
    canonicalPath: "/shop/order-demo-complete",
  },
  "/shop/orders/lookup": {
    title: "주문조회 - AiBrain 스토어",
    description: "비회원 주문조회",
    canonicalPath: "/shop/orders/lookup",
  },
  "/shop/support": {
    title: "고객지원 - AiBrain 스토어",
    description: "FAQ, 상품 Q&A, 1:1 문의",
    canonicalPath: "/shop/support",
  },
  "/shop/legal": {
    title: "정책 안내 - AiBrain 스토어",
    description: "이용약관, 개인정보, 교환·반품 정책",
    canonicalPath: "/shop/legal",
  },
  "/evidence": {
    title: "Evidence - AiBrio",
    description: "연구 과제, 출원 특허, 가톨릭대학교 인천성모병원 임상시험",
    canonicalPath: "/evidence",
  },
  "/evidence/research": {
    title: "연구·특허 - Evidence - AiBrio",
    description: "연구 과제, 출원 특허 목록",
    canonicalPath: "/evidence",
  },
  "/evidence/clinical": {
    title: "임상 검증 - Evidence - AiBrio",
    description: "아이브레인 임상시험, 아이올쏘 임상시험 준비 현황",
    canonicalPath: "/evidence",
  },
  "/support/faq": {
    title: "자주 묻는 질문 - AiBrio",
    description: "아이브레인 바디매트리스 제품, 사용, 배송, 교환 FAQ",
    canonicalPath: "/support/faq",
  },
  "/support/how-to-use": {
    title: "사용 방법 - AiBrio",
    description: "아이브레인 바디매트리스 사용 방법",
    canonicalPath: "/support/how-to-use",
  },
  "/support/care": {
    title: "세탁/관리 - AiBrio",
    description: "소재, 세탁, 건조, 보관",
    canonicalPath: "/support/care",
  },
  "/contact": {
    title: "Contact - AiBrio",
    description: "제품·일반 문의, 기술도입·공동연구, 투자·유통·언론",
    canonicalPath: "/contact",
  },
  "/review": {
    title: "고객후기 - AiBrio",
    description: "고객후기",
    canonicalPath: "/review",
  },
  "/notice": {
    title: "공지사항 - AiBrio",
    description: "배송, 운영, 제품 공지",
    canonicalPath: "/notice",
  },
  "/qna": {
    title: "상품 Q&A - AiBrio",
    description: "상품 문의, 1:1 문의",
    canonicalPath: "/qna",
  },
  "/terms": {
    title: "이용약관 - AiBrio",
    description: "이용약관",
    canonicalPath: "/terms",
  },
  "/privacy": {
    title: "개인정보처리방침 - AiBrio",
    description: "개인정보처리방침",
    canonicalPath: "/privacy",
  },
  "/brand/about": {
    title: "회사소개 - AiBrio",
    description: "소아재활 전문의 창업, DTx 연구·개발, 아이브레인 제품",
    canonicalPath: "/brand/about",
  },
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AiBrio",
    url: "/",
  };
}

export function breadcrumbSchema(items: { name: string; item?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}
