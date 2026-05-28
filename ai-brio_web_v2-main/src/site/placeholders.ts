import type { PendingReason } from "./types";

export const PLACEHOLDER_COPY: Record<PendingReason, string> = {
  owner_signoff_pending: "대표 확인 필요",
  curation_in_progress: "정리 중입니다",
  public_scope_pending: "공개 가능한 범위 확정 후 안내",
  future_notice_planned: "추가 안내 예정",
};

export const DTX_STATUS_LABELS = {
  launchingSoon: "곧 출시 예정",
  developing: "개발 중",
  researching: "연구 중",
  clinicalPlanned: "임상 예정",
} as const;
