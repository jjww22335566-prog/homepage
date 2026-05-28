export const PRODUCT_CONTACT_COPY = {
  title: "1:1 문의",
  description:
    "아이브레인 바디매트리스의 사용, 관리, 배송, 교환 관련 문의를 받습니다.",
  sla: "영업일 24시간 내 1차 답변",
  dtxNotice:
    "기술도입·공동연구 등 전문 분야 문의는 별도 경로로 접수해 주세요.",
  submitNotice: "작성하신 내용은 메일로 전달드립니다.",
} as const;

export const SUPPORT_GUIDE_COPY = {
  title: "사용 방법",
  description:
    "아이브레인은 수면, 휴식, 외출까지 다양한 상황에서 사용하실 수 있습니다. 사용 시 보호자가 함께 살펴봐 주세요.",
  steps: [
    "수면 모드: 평평한 곳에 매트리스를 두고, 머리가 베개 중앙에 오도록 바르게 눕혀 주세요.",
    "경사 모드: 삼각 블럭을 결합해 약 10~20도 경사로 자세를 잡아 줍니다.",
    "터미타임 모드: 가슴이 블럭의 높은 쪽에 오도록 엎드려 목과 등 근육 발달을 도와 줍니다.",
    "외출 모드: 전용 방수 가방에 넣어 어디서나 익숙한 잠자리를 만들 수 있습니다.",
  ],
} as const;

export const SUPPORT_CARE_COPY = {
  title: "세탁 및 관리",
  description:
    "겉커버와 속커버는 분리해서 세탁하실 수 있습니다. 매트리스와 블럭은 물에 직접 담그지 말아 주세요.",
  items: [
    "커버 세탁: 분리 후 세탁망에 넣어 미지근한 물과 중성세제로 약한 코스 세탁",
    "건조: 형태를 잡아 그늘에서 자연 건조 (건조기, 표백제, 섬유유연제 사용 금지)",
    "매트리스·블럭: 오염 시 미지근한 물에 적신 천으로 닦고 그늘에서 충분히 건조",
    "보관: 직사광선을 피해 그늘에 보관하고, 주기적으로 햇볕에 말려 주세요",
  ],
} as const;

export const BOARD_PAGE_COPY = {
  review: {
    title: "고객후기",
    description:
      "후기는 일정 수 확보 후 별도 메뉴로 안내드릴 예정입니다.",
  },
  notice: {
    title: "공지사항",
    description: "배송, 운영, 제품 관련 공지를 안내드립니다.",
  },
  qna: {
    title: "상품 Q&A",
    description: "상품 관련 문의는 1:1 문의로 안내드립니다.",
  },
} as const;

export const LEGAL_PAGE_COPY = {
  terms: {
    title: "이용약관",
    description: "이용약관은 법무 검토 후 안내드립니다.",
  },
  privacy: {
    title: "개인정보처리방침",
    description: "개인정보처리방침은 운영 기준 확정 후 안내드립니다.",
  },
} as const;
