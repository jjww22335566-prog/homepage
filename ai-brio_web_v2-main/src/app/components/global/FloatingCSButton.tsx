/* ============================================================
   AiBrio — FloatingCSButton
   - 우하단 고정 플로팅 버튼 (z-index: 900, 헤더보다 낮음)
   - Desktop: 아이콘 + '문의' 텍스트 라벨 (pill 형태)
   - Mobile : 아이콘만 (원형, 44×44px 이상)
   - section-aware routing (DTx vs 공산품 분리)
   - IntersectionObserver: footer 감지 시 숨김 (footer와 겹침 방지)
   - 페이지 로드 완료 후 fade-in (non-blocking)
   - :focus-visible 포함
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import type { SectionType } from "./types";
import { resolveContactUrl, resolveContactLabel } from "./types";

export interface FloatingCSButtonProps {
  currentSection?: SectionType;
  currentPath?: string;
  /** GlobalFooter의 ref. footer가 viewport에 들어오면 버튼을 숨깁니다 */
  footerRef?: React.RefObject<HTMLElement | null>;
  /** DS 프리뷰용: position: fixed 대신 static. 기본 false */
  staticPosition?: boolean;
}

export function FloatingCSButton({
  currentSection = "landing",
  currentPath = "/",
  footerRef,
  staticPosition = false,
}: FloatingCSButtonProps) {
  const [visible, setVisible] = useState(false);
  const [hiddenByFooter, setHiddenByFooter] = useState(false);
  const [pastFirstViewport, setPastFirstViewport] = useState(staticPosition);

  /* ── 로드 완료 후 fade-in (non-blocking) ─────────────────── */
  useEffect(() => {
    // requestIdleCallback이 없는 환경 대비
    if (typeof window === "undefined") return;
    const show = () => setVisible(true);
    if ("requestIdleCallback" in window) {
      (window as Window & { requestIdleCallback: (cb: () => void) => void })
        .requestIdleCallback(show);
    } else {
      const t = setTimeout(show, 200);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    if (staticPosition || typeof window === "undefined") return undefined;

    const syncScrollGate = () => {
      const threshold = Math.min(560, window.innerHeight * 0.72);
      setPastFirstViewport(window.scrollY > threshold);
    };

    syncScrollGate();
    window.addEventListener("scroll", syncScrollGate, { passive: true });
    window.addEventListener("resize", syncScrollGate);

    return () => {
      window.removeEventListener("scroll", syncScrollGate);
      window.removeEventListener("resize", syncScrollGate);
    };
  }, [staticPosition]);

  /* ── IntersectionObserver: footer 감지 시 숨김 ───────────── */
  useEffect(() => {
    if (!footerRef?.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHiddenByFooter(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(footerRef.current);
    return () => obs.disconnect();
  }, [footerRef]);

  const contactUrl   = resolveContactUrl(currentSection, currentPath);
  const contactLabel = resolveContactLabel(currentSection, currentPath);

  const isVisible = visible && pastFirstViewport && !hiddenByFooter;

  return (
    <a
      href={contactUrl}
      role="link"
      aria-label={contactLabel}
      className={[
        "aibrio",
        "gc-floating-cs",
        isVisible ? "gc-floating-cs--visible" : "gc-floating-cs--hidden",
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        staticPosition
          ? {
              position: "static",
              bottom: "auto",
              right: "auto",
              opacity: 1,
              transform: "none",
              pointer_events: "auto",
            }
          : undefined
      }
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span className="gc-floating-cs-label">{contactLabel}</span>
    </a>
  );
}
