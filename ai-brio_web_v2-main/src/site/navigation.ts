import type { FooterLink, NavItem, SubNavItem } from "./types";
import { SITE_ROUTES } from "./routes";
import { SHOP_DRAFT_URL } from "./shop";
import { CONTACT_TOPIC_URLS } from "./contact";

export const DTX_NAV_ITEMS: SubNavItem[] = [
  { id: "dtx_overview", label: "개요", url: "/dtx#dtx-overview" },
  { id: "dtx_torticollis", label: "사경재활", url: "/dtx#dtx-torticollis" },
  { id: "dtx_evidence", label: "연구·임상", url: "/dtx#dtx-evidence" },
  { id: "dtx_resources", label: "자료실·문의", url: "/dtx#dtx-resources" },
];

export const PRODUCT_GLOBAL_NAV_ITEMS: SubNavItem[] = [
  { id: "product_all", label: "전체 제품", url: "/products#products-overview" },
  { id: "product_ibrain", label: "아이브레인 바디매트리스", url: "/products#product-ibrain" },
  { id: "product_bag", label: "전용 휴대용 방수 가방", url: "/products#product-bag" },
  { id: "product_support", label: "고객지원", url: SITE_ROUTES.support.faq },
  {
    id: "product_review",
    label: "고객후기",
    url: SITE_ROUTES.review,
    activationPolicy: "후기 5건 이상 확보 후 활성화",
    hidden: true,
  },
];

export const PRODUCT_OVERVIEW_NAV_ITEMS: SubNavItem[] = [
  { id: "products_overview", label: "개요", url: "/products#products-overview" },
  { id: "product_ibrain", label: "아이브레인 바디매트리스", url: "/products#product-ibrain" },
  { id: "product_buying_guide", label: "구매 전 확인", url: "/products#product-buying-guide" },
];

export const EVIDENCE_NAV_ITEMS: SubNavItem[] = [
  { id: "evidence_overview", label: "개요", url: "/evidence#evidence-overview" },
  { id: "evidence_research", label: "연구·특허", url: "/evidence#evidence-research" },
  { id: "evidence_clinical", label: "임상 검증", url: "/evidence#evidence-clinical" },
];

export const BRAND_NAV_ITEMS: SubNavItem[] = [
  { id: "brand_about", label: "회사소개", url: SITE_ROUTES.brand.about },
];

export const GLOBAL_NAV_ITEMS: NavItem[] = [
  {
    id: "dtx",
    label: "DTx",
    url: SITE_ROUTES.dtx.landing,
    section: "dtx",
    children: DTX_NAV_ITEMS,
  },
  {
    id: "product",
    label: "Products",
    url: SITE_ROUTES.product.landing,
    section: "product",
    children: PRODUCT_GLOBAL_NAV_ITEMS,
  },
  {
    id: "evidence",
    label: "Evidence",
    url: SITE_ROUTES.evidence.landing,
    section: "evidence",
    children: EVIDENCE_NAV_ITEMS,
  },
  {
    id: "brand",
    label: "About",
    url: SITE_ROUTES.brand.about,
    section: "brand",
    children: [],
  },
  {
    id: "contact",
    label: "Contact",
    url: SITE_ROUTES.contact,
    section: "contact",
    children: [],
  },
];

export const DTX_SUBNAV: SubNavItem[] = DTX_NAV_ITEMS;

export const EVIDENCE_SUBNAV: SubNavItem[] = EVIDENCE_NAV_ITEMS;

export const PRODUCT_SUBNAV: SubNavItem[] = PRODUCT_OVERVIEW_NAV_ITEMS;

export const SUPPORT_SUBNAV: SubNavItem[] = [
  { id: "support_how_to_use", label: "사용 방법", url: SITE_ROUTES.support.howToUse },
  { id: "support_care", label: "세탁/관리", url: SITE_ROUTES.support.care },
  { id: "support_faq", label: "FAQ", url: SITE_ROUTES.support.faq },
  { id: "support_notice", label: "공지사항", url: SITE_ROUTES.notice },
  { id: "support_qna", label: "상품 Q&A", url: SITE_ROUTES.qna },
  { id: "support_contact", label: "1:1 문의", url: CONTACT_TOPIC_URLS.general },
];

export const BRAND_SUBNAV: SubNavItem[] = BRAND_NAV_ITEMS;

export const FOOTER_SITE_LINKS: FooterLink[] = [
  { label: "DTx", url: SITE_ROUTES.dtx.landing },
  { label: "Products", url: SITE_ROUTES.product.landing },
  { label: "Evidence", url: SITE_ROUTES.evidence.landing },
  { label: "About", url: SITE_ROUTES.brand.about },
  { label: "Contact", url: SITE_ROUTES.contact },
  { label: "Store", url: SHOP_DRAFT_URL },
  { label: "고객후기", url: SITE_ROUTES.review, activationPolicy: "후기 5건 이상", hidden: true },
];

export const FOOTER_CS_LINKS: FooterLink[] = [
  { label: "사용 방법", url: SITE_ROUTES.support.howToUse },
  { label: "세탁/관리", url: SITE_ROUTES.support.care },
  { label: "FAQ", url: SITE_ROUTES.support.faq },
  { label: "공지사항", url: SITE_ROUTES.notice },
  { label: "상품 Q&A", url: SITE_ROUTES.qna },
  { label: "1:1 문의", url: CONTACT_TOPIC_URLS.general },
  { label: "기술도입·제휴 문의", url: CONTACT_TOPIC_URLS.professional },
];
