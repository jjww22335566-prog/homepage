import { useState, useEffect, useRef, useCallback } from "react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

/* ─── Modal / Dialog ────────────────────────────────────────── */
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

function Modal({ open, onClose, title, children, footer }: ModalProps) {
  const firstFocusRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus trap + ESC
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement;
    closeRef.current?.focus();

    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const modal = document.getElementById("aibrio-modal-container");
        if (!modal) return;
        const focusable = modal.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { last.focus(); e.preventDefault(); }
        } else {
          if (document.activeElement === last) { first.focus(); e.preventDefault(); }
        }
      }
    };
    document.addEventListener("keydown", onKeydown);
    return () => {
      document.removeEventListener("keydown", onKeydown);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-3)",
      }}
      onClick={onClose}
      role="presentation"
    >
      {/* Backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
        }}
        aria-hidden
      />

      {/* Dialog */}
      <div
        id="aibrio-modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          background: "var(--color-surface)",
          borderRadius: "var(--radius-xl)",
          width: "100%",
          maxWidth: 480,
          maxHeight: "calc(100vh - 48px)",
          overflowY: "auto",
          boxShadow: "var(--shadow-xl)",
          padding: "var(--space-4)",
          animation: "modal-enter 300ms cubic-bezier(0.25,0.46,0.45,0.94) forwards",
        }}
      >
        {/* Close button */}
        <button
          ref={closeRef}
          aria-label="닫기"
          onClick={onClose}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            width: 44,
            height: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: "none",
            borderRadius: "var(--radius-lg)",
            cursor: "pointer",
            color: "var(--color-text-muted)",
            transition: "background 150ms ease-out",
            outline: "none",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-warm)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLButtonElement).style.background = "transparent")
          }
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/* Title */}
        <h2
          id="modal-title"
          style={{
            fontFamily: "var(--font-kr-headline)",
            fontSize: 20,
            fontWeight: 600,
            color: "var(--color-text-primary)",
            marginBottom: "var(--space-3)",
            paddingRight: 40,
            lineHeight: 1.4,
          }}
        >
          {title}
        </h2>

        {/* Body */}
        <div
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 15,
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            marginBottom: footer ? "var(--space-4)" : 0,
          }}
        >
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "var(--space-2)",
              paddingTop: "var(--space-3)",
              borderTop: "1px solid var(--color-border-light)",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Toast Notification ────────────────────────────────────── */
type ToastVariant = "success" | "error" | "info" | "warning";

interface ToastItem {
  id: number;
  variant: ToastVariant;
  message: string;
  dismissible?: boolean;
}

const TOAST_COLORS: Record<ToastVariant, string> = {
  success: "var(--color-success)",
  error:   "var(--color-error)",
  info:    "var(--color-info)",
  warning: "var(--color-warning)",
};

const TOAST_ICONS: Record<ToastVariant, React.ReactNode> = {
  success: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" fill="var(--color-success)" />
      <path d="M5 8L7 10L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  error: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" fill="var(--color-error)" />
      <path d="M5.5 5.5L10.5 10.5M10.5 5.5L5.5 10.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  info: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" fill="var(--color-info)" />
      <path d="M8 7V11M8 5.5V5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 2L14.5 13H1.5L8 2Z" fill="var(--color-warning)" />
      <path d="M8 7V9.5M8 11V11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

function ToastStack({ toasts, onDismiss }: { toasts: ToastItem[]; onDismiss: (id: number) => void }) {
  return (
    <div
      role="region"
      aria-live="polite"
      aria-label="알림"
      style={{
        position: "absolute",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 32px)",
        maxWidth: 400,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      {toasts.slice(-3).map((toast) => (
        <div
          key={toast.id}
          role="alert"
          style={{
            background: "var(--color-surface)",
            borderRadius: "var(--radius-lg)",
            borderLeft: `4px solid ${TOAST_COLORS[toast.variant]}`,
            padding: "var(--space-3) var(--space-4)",
            boxShadow: "var(--shadow-xl)",
            display: "flex",
            alignItems: "flex-start",
            gap: "var(--space-2)",
            pointerEvents: "all",
            animation: "toast-enter 300ms cubic-bezier(0.25,0.46,0.45,0.94) forwards",
          }}
        >
          <span style={{ flexShrink: 0, marginTop: 1 }}>{TOAST_ICONS[toast.variant]}</span>
          <span
            style={{
              flex: 1,
              fontFamily: "var(--font-kr-body)",
              fontSize: 14,
              color: "var(--color-text-primary)",
              lineHeight: 1.6,
            }}
          >
            {toast.message}
          </span>
          {toast.dismissible && (
            <button
              aria-label="닫기"
              onClick={() => onDismiss(toast.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--color-text-muted)",
                padding: "2px",
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Section ────────────────────────────────────────────────── */
export function OverlaySection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastId = useRef(0);

  const addToast = useCallback((variant: ToastVariant, message: string, dismissible = false, duration = 4000) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { id, variant, message, dismissible }]);
    if (duration > 0) {
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
    }
  }, []);

  const dismissToast = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const BtnPrimary = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      style={{
        height: 40,
        padding: "0 20px",
        background: "var(--color-primary)",
        color: "var(--color-text-on-primary)",
        border: "none",
        borderRadius: "var(--radius-lg)",
        fontFamily: "var(--font-kr-body)",
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        transition: "background 200ms ease-out",
        outline: "none",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.background = "var(--color-primary-dark)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.background = "var(--color-primary)")
      }
    >
      {label}
    </button>
  );

  const BtnSecondary = ({ label, onClick }: { label: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      style={{
        height: 40,
        padding: "0 20px",
        background: "transparent",
        color: "var(--color-primary)",
        border: "1.5px solid var(--color-primary)",
        borderRadius: "var(--radius-lg)",
        fontFamily: "var(--font-kr-body)",
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        transition: "background 200ms ease-out",
        outline: "none",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.background = "var(--color-primary-subtle)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.background = "transparent")
      }
    >
      {label}
    </button>
  );

  return (
    <>
      {/* Modal overlay */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="제품 구매 안내"
        footer={
          <>
            <BtnSecondary label="취소" onClick={() => setModalOpen(false)} />
            <BtnPrimary label="확인" onClick={() => { setModalOpen(false); addToast("success", "주문이 정상적으로 완료되었습니다."); }} />
          </>
        }
      >
        AiBrio 바디매트리스를 장바구니에 추가하시겠습니까? 무료 배송이 적용됩니다.
        <br /><br />
        <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 13, color: "var(--color-text-muted)" }}>
          ※ 배송 기간은 2–3 영업일입니다. 공휴일 및 주말은 제외됩니다.
        </span>
      </Modal>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="정말 삭제하시겠습니까?"
        footer={
          <>
            <BtnSecondary label="취소" onClick={() => setConfirmOpen(false)} />
            <button
              onClick={() => { setConfirmOpen(false); addToast("error", "후기가 삭제되었습니다.", true, 0); }}
              style={{
                height: 40,
                padding: "0 20px",
                background: "var(--color-error)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--radius-lg)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                outline: "none",
              }}
            >
              삭제
            </button>
          </>
        }
      >
        이 후기를 삭제하면 복구할 수 없습니다. 계속 진행하시겠습니까?
      </Modal>

      <SectionWrapper
        id="overlay"
        title="Modal · Toast"
        description="Modal: role=dialog, focus trap, ESC dismiss. Toast: role=alert, aria-live=polite, max 3 visible, top-center."
      >
        {/* Modal demos */}
        <SubSection title="Modal / Dialog">
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-4)",
              display: "flex",
              gap: "var(--space-3)",
              flexWrap: "wrap",
              alignItems: "flex-start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              <BtnPrimary label="모달 열기 →" onClick={() => setModalOpen(true)} />
              <BtnSecondary label="확인 모달 →" onClick={() => setConfirmOpen(true)} />
            </div>

            {/* Specs panel */}
            <div
              style={{
                flex: 1,
                minWidth: 240,
                background: "var(--color-bg)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-3)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.8,
              }}
            >
              overlay: rgba(0,0,0,0.5) · z-index: 2000<br />
              container: radius-xl · max-w 480px · padding 24px<br />
              close btn: 44×44px · top-right<br />
              animation: 300ms ease-out · opacity 0→1 · translateY 16px→0<br />
              focus trap: Tab cycles within · ESC closes<br />
              ARIA: role=dialog · aria-modal=true · aria-labelledby
            </div>

            {/* Static dialog preview */}
            <div
              style={{
                flex: "0 0 auto",
                width: 300,
                background: "var(--color-surface)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-4)",
                boxShadow: "var(--shadow-xl)",
                border: "1px solid var(--color-border-light)",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 32,
                  height: 32,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--color-text-muted)",
                  borderRadius: "var(--radius-lg)",
                  background: "var(--color-surface-warm)",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 3L11 11M11 3L3 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 18,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: 10,
                  paddingRight: 36,
                  lineHeight: 1.4,
                }}
              >
                제품 구매 안내
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.7,
                  marginBottom: 16,
                }}
              >
                AiBrio 바디매트리스를 장바구니에 추가하시겠습니까?
              </div>
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                <div
                  style={{
                    height: 36,
                    padding: "0 16px",
                    border: "1.5px solid var(--color-primary)",
                    borderRadius: "var(--radius-lg)",
                    display: "flex",
                    alignItems: "center",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    color: "var(--color-primary)",
                  }}
                >
                  취소
                </div>
                <div
                  style={{
                    height: 36,
                    padding: "0 16px",
                    background: "var(--color-primary)",
                    borderRadius: "var(--radius-lg)",
                    display: "flex",
                    alignItems: "center",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    color: "white",
                  }}
                >
                  확인
                </div>
              </div>
            </div>
          </div>
        </SubSection>

        {/* Toast demos */}
        <SubSection title="Toast / Notification">
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-4)",
            }}
          >
            {/* Toast trigger buttons */}
            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginBottom: "var(--space-4)" }}>
              {([
                { variant: "success" as const, label: "성공 알림", msg: "주문이 정상적으로 완료되었습니다.", dismissible: false },
                { variant: "error" as const, label: "오류 알림", msg: "결제 처리 중 문제가 발생했습니다. 다시 시도해주세요.", dismissible: true },
                { variant: "info" as const, label: "정보 알림", msg: "배송 안내: 도서 산간 지역은 추가 2일이 소요됩니다.", dismissible: false },
                { variant: "warning" as const, label: "경고 알림", msg: "재고가 3개 남았습니다. 서두르세요!", dismissible: false },
              ]).map((t) => (
                <button
                  key={t.variant}
                  onClick={() => addToast(t.variant, t.msg, t.dismissible)}
                  style={{
                    height: 36,
                    padding: "0 16px",
                    background: "transparent",
                    border: `1.5px solid ${TOAST_COLORS[t.variant]}`,
                    borderRadius: "var(--radius-lg)",
                    fontFamily: "var(--font-kr-body)",
                    fontSize: 13,
                    color: TOAST_COLORS[t.variant],
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    transition: "background 150ms ease-out",
                    outline: "none",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = `color-mix(in srgb, ${TOAST_COLORS[t.variant]} 8%, transparent)`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }}
                >
                  {TOAST_ICONS[t.variant]}
                  {t.label}
                </button>
              ))}
            </div>

            {/* Live toast preview area */}
            <div
              style={{
                position: "relative",
                height: 160,
                background: "var(--color-bg)",
                borderRadius: "var(--radius-lg)",
                border: "1px dashed var(--color-border)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  pointerEvents: "none",
                }}
              >
                {toasts.length === 0 ? "버튼을 눌러 Toast를 확인하세요" : ""}
              </div>
              <ToastStack toasts={toasts} onDismiss={dismissToast} />
            </div>

            <div
              style={{
                marginTop: "var(--space-3)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              position: top-center · max-w 400px · z-index 2100<br />
              border-left: 4px solid variant-color · radius-lg · shadow-xl<br />
              auto-dismiss: 4s (success/info/warning) · manual-dismiss: error<br />
              max 3 visible · role=alert · aria-live=polite
            </div>
          </div>
        </SubSection>
      </SectionWrapper>

      {/* CSS for animations */}
      <style>{`
        @keyframes modal-enter {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes toast-enter {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes modal-enter { from { opacity: 0; } to { opacity: 1; } }
          @keyframes toast-enter { from { opacity: 0; } to { opacity: 1; } }
        }
      `}</style>
    </>
  );
}
