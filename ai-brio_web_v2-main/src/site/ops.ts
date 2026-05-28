import type { FooterContactItem, FooterLegalLink, InquiryOption } from "./types";
import { PLACEHOLDER_COPY } from "./placeholders";
import { CONTACT_EMAIL, CONTACT_PHONE } from "./contact";

export interface SiteBreadcrumbItem {
  label: string;
  url?: string;
}

export interface CopyCard {
  title: string;
  body: string;
}

export const DTX_CONTACT_BREADCRUMB_ITEMS: SiteBreadcrumbItem[] = [
  { label: "홈", url: "/" },
  { label: "DTx", url: "/dtx" },
  { label: "기술도입·제휴 문의" },
];

export const DTX_INQUIRY_OPTIONS: InquiryOption[] = [
  {
    id: "technology",
    label: "기술도입",
    description: "병원·기관에서 기술 검토와 도입 가능성을 논의하는 문의",
  },
  {
    id: "research",
    label: "연구제휴",
    description: "공동연구, 임상 협력, 연구 파트너십 관련 문의",
  },
  {
    id: "hospital",
    label: "병원파트너십",
    description: "병원 운영 관점의 협업, 파일럿, 도입 검토 문의",
  },
  {
    id: "other",
    label: "기타",
    description: "위 범주에 바로 들어가지 않는 기관·기업 문의",
  },
];

export const DTX_CONTACT_COPY = {
  hero: {
    badge: "B2B Only",
    title: "기술도입·제휴 문의",
    body:
      "병원, 기관, 기업의 기술도입·연구 협력 문의를 받습니다. 이 폼은 DTx 전용이며 공산품 구매, 배송, 교환 문의는 `/contact`에서 별도로 안내합니다.",
    notice:
      "효능, 상용화, 허가 완료를 암시하는 안내 문구는 사용하지 않습니다. 문의 접수 후에도 공개 가능한 범위에서 검토·회신하는 보수적 톤을 유지합니다.",
  },
  routingRules: {
    eyebrow: "Routing Rules",
    title: "DTx 문의와\n공산품 문의를 분리합니다",
    target: "병원, 기관, 기업 담당자의 기술도입·제휴·연구 협력 문의",
    exclude: "구매, 배송, 교환, 제품 일반 고객 문의는 `/contact` 경로에서 처리",
    state: "필수값 검증, 스팸 보류, 제출 성공·실패, 대체 연락 경로 미확정을 함께 안내",
    sla: "영업일 3일 내 검토 후 회신",
  },
  consent: {
    title: "문의 검토 및 회신을 위한 개인정보 수집·이용에 동의합니다.",
    badge: "필수",
    note:
      "수집 항목과 보관 기간을 포함한 상세 동의 문구는 대표 확인 후 확정합니다. 현재 프로토타입에서는 법적 필수 동의가 필요한 구조와 위치만 먼저 반영했습니다.",
  },
  submit: {
    currentInquiryLabel: "현재 문의 유형",
    spamLabel: "스팸 방지",
    spamBody:
      "링크 과다 입력이나 비정상 입력 패턴은 자동 검증 단계에서 보류될 수 있습니다.",
    productLabel: "공산품 문의",
    productBody: "구매·배송 문의는 이 폼이 아니라 `/contact` 경로를 이용해 주세요.",
    buttonIdle: "문의 보내기",
    buttonLoading: "문의 전송 중",
    helperText: "textarea에서는 Enter로 줄바꿈하고, Cmd/Ctrl + Enter 또는 제출 버튼으로 전송합니다.",
    status: {
      loading: {
        background: "rgba(45, 106, 79, 0.08)",
        border: "1px solid rgba(45, 106, 79, 0.16)",
        color: "var(--color-primary-dark)",
        title: "문의 내용을 확인하고 있습니다.",
        body: "필수값과 자동 검증 항목을 점검한 뒤 접수 상태를 업데이트합니다.",
      },
      success: {
        background: "rgba(45, 106, 79, 0.10)",
        border: "1px solid rgba(45, 106, 79, 0.18)",
        color: "var(--color-primary-dark)",
        title: "문의가 접수되었습니다.",
        body: "공개 가능한 범위에서 검토 후 회신드립니다.",
      },
      error: {
        background: "rgba(177, 64, 45, 0.06)",
        border: "1px solid rgba(177, 64, 45, 0.22)",
        color: "#8f3f33",
        title: "전송에 실패했습니다.",
        body: "잠시 후 다시 시도하거나 대체 연락처 공개 여부를 확인해 주세요.",
      },
      captcha_or_spam_guard: {
        background: "var(--color-warning-bg)",
        border: "1px dashed rgba(221, 161, 94, 0.7)",
        color: "var(--color-warning)",
        title: "자동 검증 단계에서 보류되었습니다.",
        body: "링크 수를 줄이고 조직·담당자 중심 정보만 남긴 뒤 다시 시도해 주세요.",
      },
    },
  },
  previewCards: [
    {
      title: "접수 완료",
      body: "문의가 접수되면 공개 가능한 범위에서 검토 후 회신한다는 점을 명확히 안내합니다.",
    },
    {
      title: "전송 실패",
      body: "재시도 안내와 함께, 대체 연락처가 아직 미확정일 수 있다는 사실도 함께 보여줍니다.",
    },
    {
      title: "자동 검증",
      body: "홍보성 링크나 비정상 입력은 자동 검증에서 보류될 수 있도록 별도 상태를 둡니다.",
    },
  ] satisfies CopyCard[],
  altContact: {
    title: "대표 확인 필요",
    body: "수신 이메일, 전화번호, 응답 예상 시간은 대표 확인 후 공개합니다. 현재는 폼 접수 경로를 우선 사용합니다.",
    productBody:
      "공산품 관련 일반 문의는 DTx 전용 경로와 분리해 운영합니다. 고객 문의가 목적이면 `/contact` 경로 기준으로 별도 운영한다는 점만 먼저 확인해 주세요.",
  },
  formFields: {
    organization: "소속/기관명",
    jobTitle: "직급/직책",
    contactName: "담당자명",
    email: "이메일",
    phone: "연락처",
    message: "문의 내용",
  },
  labels: {
    required: "필수",
  },
} as const;

export const FOOTER_BRAND = {
  name: "AiBrio",
  href: "/",
  eyebrow: "재활 과학을 일상의 돌봄으로",
  description: "소아재활 전문의가 설립한 디지털 치료기기 기업. DTx 연구·개발과 아이브레인 생활용 제품을 운영합니다.",
} as const;

export const FOOTER_CONTACT_ITEMS: FooterContactItem[] = [
  {
    id: "phone",
    label: "전화번호",
    value: CONTACT_PHONE,
  },
  {
    id: "email",
    label: "이메일",
    value: CONTACT_EMAIL,
  },
  {
    id: "address",
    label: "주소",
    value: PLACEHOLDER_COPY.public_scope_pending,
    pendingReason: "public_scope_pending",
  },
  {
    id: "business",
    label: "사업자 정보",
    value: `사업자등록번호 · 통신판매업 신고번호\n${PLACEHOLDER_COPY.owner_signoff_pending}`,
    pendingReason: "owner_signoff_pending",
  },
];

export const FOOTER_LEGAL_LINKS: FooterLegalLink[] = [
  { label: "이용약관", url: "/terms" },
  { label: "개인정보처리방침", url: "/privacy", emphasized: true },
];
