import type { SectionType } from "../../../site/types";

export type {
  ApprovalState,
  BreadcrumbItem,
  ContentState,
  FaqCategory,
  FaqCategoryOption,
  FaqItem,
  FooterContactItem,
  FooterLegalLink,
  FooterLink,
  InquiryOption,
  NavItem,
  PendingReason,
  SectionType,
  SubNavItem,
} from "../../../site/types";

/** route-aware 문의 URL 결정 */
export function resolveContactUrl(section: SectionType, currentPath = "/"): string {
  if (currentPath.startsWith("/dtx") || section === "dtx") {
    return "/contact?topic=professional";
  }
  if (
    currentPath.startsWith("/products") ||
    currentPath.startsWith("/shop") ||
    currentPath.startsWith("/support") ||
    currentPath === "/review" ||
    section === "product" ||
    section === "support"
  ) {
    return "/contact?topic=general";
  }
  return "/contact";
}

export function isProductNavPath(currentPath = "/"): boolean {
  const pathname = currentPath.split(/[?#]/)[0];

  return (
    pathname.startsWith("/products") ||
    pathname.startsWith("/shop") ||
    isProductSupportNavPath(pathname) ||
    pathname === "/review"
  );
}

export function isProductSupportNavPath(currentPath = "/"): boolean {
  const pathname = currentPath.split(/[?#]/)[0];

  return (
    pathname.startsWith("/support") ||
    pathname === "/notice" ||
    pathname === "/qna"
  );
}

/** route-aware 문의 aria-label 결정 */
export function resolveContactLabel(section: SectionType, currentPath = "/"): string {
  if (currentPath.startsWith("/dtx") || section === "dtx") {
    return "기술도입·제휴 문의";
  }
  return "Contact";
}
