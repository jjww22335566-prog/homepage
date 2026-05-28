/**
 * Content Blockers — fields that block launch or display unconfirmed copy.
 *
 * Each entry maps to a `needs_review` or `대표 확인 필요` value in the
 * site's source-of-truth files (products.ts, ops.ts, support.ts).
 *
 * Use this array to build:
 *   - admin dashboards showing what content is missing
 *   - CI checks that fail when `blocksLaunch` entries are still unresolved
 *   - handoff checklists for the content provider
 */

export interface ContentBlocker {
  /** Unique identifier, namespaced by source file */
  id: string;
  /** Human-readable field label being blocked */
  field: string;
  /** Source file where the unconfirmed value lives */
  source: "products.ts" | "ops.ts" | "support.ts" | string;
  /** Who needs to provide the content */
  provider: string;
  /** If true, this blocker prevents public launch */
  blocksLaunch: boolean;
  /** Current unconfirmed value shown to users */
  currentValue: string;
}

export const CONTENT_BLOCKERS: ContentBlocker[] = [
  // ── products.ts: BODY_MATTRESS (확정 완료) ───────────────────────────────
  {
    id: "products.body-mattress.price",
    field: "아이브레인 바디매트리스 — 판매가",
    source: "products.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "250,000원",
  },
  {
    id: "products.body-mattress.options",
    field: "아이브레인 바디매트리스 — 옵션",
    source: "products.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "1 set 구매 시 전용 휴대용 방수 가방 증정",
  },
  {
    id: "products.body-mattress.delivery",
    field: "아이브레인 바디매트리스 — 배송",
    source: "products.ts",
    provider: "운영팀",
    blocksLaunch: false,
    currentValue: "평균 3~5일 · 1 set 구매 시 배송비 무료",
  },
  {
    id: "products.body-mattress.returns",
    field: "아이브레인 바디매트리스 — 교환/반품",
    source: "products.ts",
    provider: "운영팀",
    blocksLaunch: false,
    currentValue: "단순 변심 시 왕복 배송비 구매자 부담",
  },
  {
    id: "products.body-mattress.material",
    field: "아이브레인 바디매트리스 — 소재",
    source: "products.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "겉커버 100% 오가닉 코튼 (GOTS/OCS), 속커버 100% 마이크로화이버",
  },
  {
    id: "products.body-mattress.wash",
    field: "아이브레인 바디매트리스 — 세탁",
    source: "products.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "세탁망에 넣어 세탁기 사용, 그늘 자연 건조",
  },

  // ── products.ts: CARRY_BAG (확정 완료) ──────────────────────────────────
  {
    id: "products.carry-bag.price",
    field: "전용 휴대용 방수 가방 — 판매가",
    source: "products.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "79,000원",
  },
  {
    id: "products.carry-bag.options",
    field: "전용 휴대용 방수 가방 — 옵션",
    source: "products.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "단품 (1 set 구매 시 증정)",
  },
  {
    id: "products.carry-bag.delivery",
    field: "전용 휴대용 방수 가방 — 배송",
    source: "products.ts",
    provider: "운영팀",
    blocksLaunch: false,
    currentValue: "평균 3~5일 · 배송비 8,000원",
  },
  {
    id: "products.carry-bag.returns",
    field: "전용 휴대용 방수 가방 — 교환/반품",
    source: "products.ts",
    provider: "운영팀",
    blocksLaunch: false,
    currentValue: "단순 변심 시 왕복 배송비 구매자 부담",
  },

  // ── ops.ts: Footer contact & brand ──────────────────────────────────────
  {
    id: "ops.footer.phone",
    field: "푸터 — 전화번호",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "010-2639-8237",
  },
  {
    id: "ops.footer.email",
    field: "푸터 — 이메일",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "contact@aibrio.net",
  },
  {
    id: "ops.footer.address",
    field: "푸터 — 주소",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: true,
    currentValue: "공개 가능한 범위 확정 후 안내",
  },
  {
    id: "ops.footer.business",
    field: "푸터 — 사업자 정보",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: true,
    currentValue: "사업자등록번호 · 통신판매업 신고번호 — 대표 확인 필요",
  },
  {
    id: "ops.footer.brand",
    field: "푸터 — 브랜드 소개 문안",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue:
      "브랜드 철학을 담은 짧은 소개 문구 2~3문장. 실제 문안으로 교체 필요합니다.",
  },
  {
    id: "ops.dtx.alt-contact",
    field: "DTx 문의 — 대체 연락처",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue:
      "수신 이메일, 전화번호, 응답 예상 시간은 대표 확인 후 공개합니다.",
  },
  {
    id: "ops.dtx.consent",
    field: "DTx 문의 — 개인정보 수집 동의 문구",
    source: "ops.ts",
    provider: "대표",
    blocksLaunch: true,
    currentValue:
      "수집 항목과 보관 기간을 포함한 상세 동의 문구는 대표 확인 후 확정합니다.",
  },

  // ── support.ts: FAQ items with 대표 확인 필요 ───────────────────────────
  {
    id: "support.faq.fit",
    field: "FAQ — 적합 대상 범위 (fit)",
    source: "support.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue:
      "구체적인 연령·체중·적합 대상 범위는 대표 확인 필요 항목이라 단정하지 않습니다.",
  },
  {
    id: "support.faq.wash",
    field: "FAQ — 세탁 기준 (wash)",
    source: "support.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue:
      "세탁 방식, 세제·건조 기준은 실제 운영 문안이 확정된 뒤 안내합니다.",
  },
  {
    id: "support.faq.cover",
    field: "FAQ — 커버 분리 가능 여부 (cover)",
    source: "support.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue: "커버 분리 가능 여부는 공개용 운영 문안이 아직 확정되지 않았습니다.",
  },
  {
    id: "support.faq.shipping",
    field: "FAQ — 배송 일정 (shipping)",
    source: "support.ts",
    provider: "운영팀",
    blocksLaunch: false,
    currentValue:
      "출고 일정과 평균 배송일은 실제 운영 정책 확정 후 안내합니다.",
  },
  {
    id: "support.faq.bag-composition",
    field: "FAQ — 전용 가방 포함/별도 구매 (bag)",
    source: "support.ts",
    provider: "대표",
    blocksLaunch: false,
    currentValue:
      "포함 구성인지 별도 구매인지 아직 확정된 공개 문구가 없습니다.",
  },
];

// ── Utility helpers ─────────────────────────────────────────────────────────

/** All blockers that prevent public launch */
export const LAUNCH_BLOCKERS = CONTENT_BLOCKERS.filter((b) => b.blocksLaunch);

/** Count of unresolved launch blockers */
export const LAUNCH_BLOCKER_COUNT = LAUNCH_BLOCKERS.length;

/** Group blockers by provider for handoff checklists */
export function blockersByProvider(
  provider: string,
): ContentBlocker[] {
  return CONTENT_BLOCKERS.filter(
    (b) => b.provider === provider,
  );
}

/** Group blockers by source file */
export function blockersBySource(
  source: string,
): ContentBlocker[] {
  return CONTENT_BLOCKERS.filter(
    (b) => b.source === source,
  );
}
