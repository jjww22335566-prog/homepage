import type { FaqCategory, FaqCategoryOption, FaqItem } from "./types";

export const SUPPORT_FAQ_CATEGORY_LABELS: Record<FaqCategory, string> = {
  all: "전체",
  product: "제품",
  usage: "사용/관리",
  shipping: "배송/교환",
  etc: "기타",
};

export const SUPPORT_FAQ_CATEGORY_OPTIONS: FaqCategoryOption[] = [
  { id: "all", label: "전체" },
  { id: "product", label: "제품" },
  { id: "usage", label: "사용/관리" },
  { id: "shipping", label: "배송/교환" },
  { id: "etc", label: "기타" },
];

export const SUPPORT_FAQ_ITEMS: FaqItem[] = [
  {
    id: "fit",
    category: "product",
    question: "어떤 아기에게 적합한가요?",
    answer: "0~6개월, 뒤집기 전 아기를 위해 만들었습니다.",
  },
  {
    id: "use",
    category: "usage",
    question: "언제, 어떻게 사용하나요?",
    answer:
      "수면 시간과 휴식, 외출 시에 사용하실 수 있습니다. 자세한 사용법은 별도로 안내드릴 예정입니다.",
  },
  {
    id: "wash",
    category: "usage",
    question: "세탁은 어떻게 하나요?",
    answer:
      "세탁망에 넣어 세탁기로 세탁하시고, 그늘에서 자연 건조해 주세요. 건조기는 사용하지 말아 주세요.",
  },
  {
    id: "cover",
    category: "usage",
    question: "커버 분리가 가능한가요?",
    answer: "커버는 분리해서 세탁하실 수 있습니다.",
  },
  {
    id: "storage",
    category: "usage",
    question: "보관은 어떻게 하나요?",
    answer: "직사광선을 피해 그늘에 보관해 주세요.",
  },
  {
    id: "bag",
    category: "product",
    question: "전용 가방은 포함인가요?",
    answer:
      "1 set 구매 시 전용 휴대용 방수 가방이 함께 증정됩니다. 별도 구매는 79,000원입니다.",
  },
  {
    id: "shipping",
    category: "shipping",
    question: "배송은 얼마나 걸리나요?",
    answer: "평균 3~5일 내에 배송됩니다.",
  },
  {
    id: "returns",
    category: "shipping",
    question: "교환·환불은 어떻게 되나요?",
    answer:
      "배송비는 8,000원이며, 1 set 구매 시 무료입니다. 1 set 구매 후 추가 구매에도 배송비가 부과되지 않습니다. 단순 변심에 의한 교환·환불 시 왕복 배송비는 구매자 부담입니다.",
  },
  {
    id: "difference",
    category: "product",
    question: "다른 제품과 차이점은 무엇인가요?",
    answer:
      "재활의학과 전문의가 영유아의 수면과 자세를 함께 고려해 직접 설계한 매트리스입니다. 현재 가톨릭대학교 인천성모병원에서 임상시험을 진행하고 있습니다.",
  },
  {
    id: "app",
    category: "etc",
    question: "앱과 연결되는 제품인가요?",
    answer:
      "단독으로 사용하는 제품이며, 앱 연결은 필요하지 않습니다. 디지털 치료기기인 아이올쏘(AiOrtho)는 별도 영역에서 개발하고 있습니다.",
  },
];

export const SUPPORT_FAQ_COPY = {
  hero: {
    eyebrow: "FAQ",
    title: "자주 묻는 질문",
    description: "구매 전 자주 확인하시는 질문을 모았습니다.",
  },
  toolbar: {
    searchHint: "궁금한 점을 검색해 보세요",
    searchLabel: "FAQ 검색",
    categoryLabel: "FAQ 카테고리",
    note: "",
  },
  results: {
    allTitle: "자주 확인하시는 질문",
    filteredTitle: "선택하신 질문",
    allDescription: "구매 전 자주 묻는 질문을 정리했습니다.",
    filteredDescription(categoryLabel: string) {
      return `${categoryLabel} 카테고리의 질문입니다.`;
    },
  },
  emptyState: {
    searchResult(query: string) {
      return `"${query}"에 대한 결과가 없습니다`;
    },
    defaultTitle: "조건에 맞는 질문이 없습니다",
    description: "다른 키워드로 검색하시거나 카테고리를 변경해 보세요.",
  },
  contact: {
    eyebrow: "문의 안내",
    title: "원하는 답변을 찾지 못하셨나요?",
    description: "1:1 문의를 남겨 주시면 안내드리겠습니다.",
    primaryCta: "1:1 문의하기",
    secondaryCta: "제품 자세히 보기",
  },
} as const;
