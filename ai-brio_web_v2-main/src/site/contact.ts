export const CONTACT_EMAIL = "contact@aibrio.net";
export const CONTACT_PHONE = "010-2639-8237";
export const CONTACT_PHONE_HOURS = "평일 09:00 – 18:00 (주말·공휴일 휴무)";

export const CONTACT_TOPICS = {
  general: {
    label: "제품·일반 문의",
    sla: "영업일 24시간 내 1차 답변",
  },
  professional: {
    label: "전문 분야 문의",
    description: "기술도입, 공동연구, 투자, 유통, 언론",
    sla: "영업일 3일 내 검토 후 회신",
  },
} as const;

export const CONTACT_TOPIC_ORDER = ["general", "professional"] as const;

export type ContactTopicId = keyof typeof CONTACT_TOPICS;

export const CONTACT_TOPIC_URLS: Record<ContactTopicId, string> = {
  general: "/contact?topic=general",
  professional: "/contact?topic=professional",
};

export function isContactTopicId(value: string | null): value is ContactTopicId {
  return value !== null && value in CONTACT_TOPICS;
}
