export type SectionType =
  | "landing"
  | "corporate"
  | "dtx"
  | "product"
  | "support"
  | "brand"
  | "evidence"
  | "contact";

export type ApprovalState = "approved" | "needs_review" | "not_requested";

export type ContentState = "active" | "pending" | "draft" | "platform" | "disabled";

export type PendingReason =
  | "owner_signoff_pending"
  | "curation_in_progress"
  | "public_scope_pending"
  | "future_notice_planned";

export interface BreadcrumbItem {
  label: string;
  url?: string;
}

export interface SubNavItem {
  id: string;
  label: string;
  url: string;
  hidden?: boolean;
  activationPolicy?: string;
}

export interface NavItem {
  id: string;
  label: string;
  url: string;
  section: SectionType;
  children: SubNavItem[];
}

export interface FooterLink {
  label: string;
  url: string;
  activationPolicy?: string;
  hidden?: boolean;
  status?: ContentState;
}

export interface FooterContactItem {
  id: string;
  label: string;
  value: string;
  pendingReason?: PendingReason;
}

export interface FooterLegalLink {
  label: string;
  url: string;
  emphasized?: boolean;
}

export interface InquiryOption {
  id: string;
  label: string;
  description: string;
}

export type FaqCategory = "all" | "product" | "usage" | "shipping" | "etc";

export interface FaqCategoryOption {
  id: FaqCategory;
  label: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "all">;
  question: string;
  answer: string;
}
