export interface EvidenceSectionCard {
  id: string;
  title: string;
  body: string;
  href: string;
  status?: string;
}

export interface EvidencePatentItem {
  number: string;
  filedAt: string;
  title: string;
  status: string;
}

export interface EvidenceResearchItem {
  title: string;
  period: string;
  organization: string;
  role: string;
}

export interface EvidenceClinicalItem {
  product: string;
  status: string;
  detail: string;
}

export const EVIDENCE_SECTIONS: EvidenceSectionCard[] = [
  {
    id: "research",
    title: "연구·특허",
    body: "재활의학과 전문의가 진행한 연구 과제와 출원 특허를 안내드립니다.",
    href: "/evidence#evidence-research",
    status: "연구·특허",
  },
  {
    id: "clinical",
    title: "임상 검증",
    body: "가톨릭대학교 인천성모병원 임상시험 진행 상황을 안내드립니다.",
    href: "/evidence#evidence-clinical",
    status: "임상 검증",
  },
];

export const EVIDENCE_CLINICAL_ITEMS: EvidenceClinicalItem[] = [
  {
    product: "아이브레인 바디매트리스",
    status: "임상시험 진행 중",
    detail: "가톨릭대학교 인천성모병원 IRB 승인 완료, 2025년 11월부터 임상시험을 진행하고 있습니다.",
  },
  {
    product: "아이올쏘 (AiOrtho)",
    status: "임상시험 예정",
    detail: "영유아 사경재활 디지털 치료기기의 임상시험을 준비하고 있습니다.",
  },
];

export const EVIDENCE_PATENTS: EvidencePatentItem[] = [
  {
    number: "10-2024-0022604",
    filedAt: "2024.02.16",
    title: "영아의 사경 치료와 관련된 피드백 데이터 제공 장치 및 방법",
    status: "출원",
  },
  {
    number: "10-2024-0022605",
    filedAt: "2024.02.16",
    title: "영아의 자세 인식 결과를 기반으로 한 통계 데이터 제공 장치 및 방법",
    status: "출원",
  },
  {
    number: "10-2024-0022606",
    filedAt: "2024.02.16",
    title: "바디필로우",
    status: "출원",
  },
  {
    number: "10-2024-0104576",
    filedAt: "2024.08.06",
    title: "호흡 재활 치료 시스템 및 방법",
    status: "출원",
  },
  {
    number: "10-2024-0044972",
    filedAt: "2024.04.02",
    title: "인공지능 기반 강화폐활량계 이용을 통한 의료서비스 제공 장치, 시스템 및 방법",
    status: "출원",
  },
];

export const EVIDENCE_RESEARCH_ITEMS: EvidenceResearchItem[] = [
  {
    title: "기계학습 기반 뇌졸중 및 파킨슨 환자 맞춤형 하지 재활치료 로봇 시스템 개발",
    role: "공동연구자",
    period: "2017.04 ~ 2019.12",
    organization: "한국산업기술평가관리원",
  },
  {
    title: "AI기술을 이용한 조음음운 장애 진단 및 선별평가 프로그램 개발",
    role: "공동연구자",
    period: "2022.03 ~ 2025.02",
    organization: "한국연구재단",
  },
  {
    title: "뇌졸중 환자의 BDNF, PATJ 유전자의 단일염기다형성에 따른 기능적 예후 및 상지로봇재활치료 효과 연구",
    role: "책임연구자",
    period: "2021.05 ~ 2023.02",
    organization: "대한뇌신경재활학회",
  },
  {
    title: "소아 재활치료를 위한 AI머신러닝 기반 신체-모션인식 디지털 치료 프로그램 개발",
    role: "책임연구자",
    period: "2023.06 ~ 2026.05, 진행 중",
    organization: "한국연구재단",
  },
  {
    title: "올바르고 효과적인 강화폐활량계 훈련을 위한 디지털 기기 기반 치료 프로그램 개발",
    role: "책임연구자",
    period: "2024.03 ~ 2025.02, 진행 중",
    organization: "가톨릭대학교 동문회",
  },
  {
    title: "올바르고 효과적인 강화폐활량계 및 호흡재활을 위한 디지털 기기 기반 치료 프로그램 개발",
    role: "책임연구자",
    period: "2024.04 ~ 2025.03, 진행 중",
    organization: "가톨릭대학교 인천성모병원",
  },
];

