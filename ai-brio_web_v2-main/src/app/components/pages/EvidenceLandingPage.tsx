import { useEffect } from "react";
import { ArrowRight, FileText, FlaskConical, Stethoscope } from "lucide-react";
import {
  EVIDENCE_CLINICAL_ITEMS,
  EVIDENCE_PATENTS,
  EVIDENCE_RESEARCH_ITEMS,
} from "../../../site/evidence";
import {
  EvidenceLinkButton,
  EvidencePageLayout,
  EvidenceSection,
} from "./EvidencePageLayout";
import { EVIDENCE_NAV_ITEMS } from "../../../site/navigation";

export function EvidenceLandingPage({
  initialAnchor,
  currentPath = "/evidence",
}: {
  initialAnchor?: string;
  currentPath?: string;
} = {}) {
  const subNavCurrentPath = initialAnchor ? `/evidence#${initialAnchor}` : "/evidence";

  useInitialAnchorFocus(initialAnchor);

  return (
    <EvidencePageLayout
      currentPath={currentPath}
      subNavCurrentPath={subNavCurrentPath}
      subNavItems={EVIDENCE_NAV_ITEMS}
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "Evidence" },
      ]}
    >
      <section
        id="evidence-overview"
        aria-labelledby="evidence-hero-heading"
        className="aibrio-scroll-anchor"
        style={{
          padding: "var(--space-5) var(--space-4) var(--space-6)",
          background:
            "radial-gradient(circle at top left, rgba(45, 106, 79, 0.14) 0%, rgba(45, 106, 79, 0) 34%), radial-gradient(circle at top right, rgba(221, 161, 94, 0.16) 0%, rgba(221, 161, 94, 0) 36%), linear-gradient(180deg, #f4f0e7 0%, var(--color-bg) 100%)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        <div className="evidence-shell" style={{ display: "grid", gap: "var(--space-4)" }}>
          <div style={{ display: "grid", gap: "var(--space-3)", maxWidth: 820 }}>
            <span className="evidence-eyebrow">Evidence</span>
            <h1
              id="evidence-hero-heading"
              className="evidence-title evidence-hero-title"
            >
              <span>재활의학과 전문의의 연구와 임상이</span>{" "}
              <br aria-hidden="true" />
              <span>제품을 뒷받침합니다</span>
            </h1>
            <p className="evidence-copy" style={{ fontSize: "clamp(16px, 3.6vw, 19px)" }}>
              아이브리오의 제품은 임상 현장에서 출발했습니다. 전문의의 연구
              과제와 출원 특허, 가톨릭대학교 인천성모병원에서 진행하는 임상시험을 한 곳에서
              확인하실 수 있습니다.
            </p>
          </div>

          <div className="evidence-grid-3">
            <article className="evidence-card">
              <span className="evidence-chip" aria-hidden="true">
                <Stethoscope size={18} />
              </span>
              <h2 className="evidence-title" style={{ fontSize: 22 }}>임상 전문의 주도</h2>
              <p className="evidence-copy">
                재활의학과 전문의가 임상 현장의 사례를 바탕으로 제품을 직접
                설계하고 검증합니다.
              </p>
            </article>
            <article className="evidence-card">
              <span className="evidence-chip" aria-hidden="true">
                <FileText size={18} />
              </span>
              <h2 className="evidence-title" style={{ fontSize: 22 }}>연구·특허 실적</h2>
              <p className="evidence-copy">
                국가 연구 과제 수행 경험과 출원 특허를 기반으로 제품을
                개발합니다.
              </p>
            </article>
            <article className="evidence-card">
              <span className="evidence-chip" aria-hidden="true">
                <FlaskConical size={18} />
              </span>
              <h2 className="evidence-title" style={{ fontSize: 22 }}>임상시험 진행</h2>
              <p className="evidence-copy">
                가톨릭대학교 인천성모병원 IRB 승인 하에 제품의 안전성과 사용성을 검증하고
                있습니다.
              </p>
            </article>
          </div>
        </div>
      </section>

      <EvidenceSection
        sectionId="evidence-research"
        eyebrow="Research & Patents"
        title="출원 특허와 진행 연구 과제"
        background="linear-gradient(180deg, rgba(232, 240, 235, 0.45) 0%, rgba(253, 252, 248, 1) 100%)"
        borderTop
      >
        <div className="evidence-grid-2">
          <article className="evidence-card evidence-card--featured">
            <span className="evidence-chip">특허 출원</span>
            <div className="evidence-scroll-stack">
              {EVIDENCE_PATENTS.map((item) => (
                <div key={item.number} className="evidence-card evidence-card--compact">
                  <h3 className="evidence-title" style={{ fontSize: 20 }}>{item.title}</h3>
                  <p className="evidence-copy">{item.number} · {item.filedAt} · {item.status}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="evidence-card">
            <span className="evidence-chip">연구 과제</span>
            <div className="evidence-scroll-stack">
              {EVIDENCE_RESEARCH_ITEMS.map((item) => (
                <div key={`${item.title}-${item.period}`} className="evidence-card evidence-card--compact">
                  <h3 className="evidence-title" style={{ fontSize: 20 }}>{item.title}</h3>
                  <p className="evidence-copy">{item.organization} · {item.period}</p>
                  <p className="evidence-note">{item.role}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </EvidenceSection>

      <EvidenceSection
        sectionId="evidence-clinical"
        eyebrow="Clinical Validation"
        title="임상시험 진행 상황"
        background="var(--color-bg)"
        borderTop
      >
        <div className="evidence-grid-2">
          {EVIDENCE_CLINICAL_ITEMS.map((item) => (
            <article key={item.product} className="evidence-card">
              <span className="evidence-chip">{item.status}</span>
              <h3 className="evidence-title" style={{ fontSize: 22 }}>{item.product}</h3>
              <p className="evidence-copy">{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="evidence-link-row" style={{ marginTop: "var(--space-4)" }}>
          <EvidenceLinkButton href="/contact?topic=professional" variant="secondary">
            임상·기술도입 문의
            <ArrowRight size={16} aria-hidden="true" />
          </EvidenceLinkButton>
        </div>
      </EvidenceSection>
    </EvidencePageLayout>
  );
}

function useInitialAnchorFocus(initialAnchor?: string) {
  useEffect(() => {
    if (!initialAnchor || typeof window === "undefined") return undefined;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(initialAnchor);
      if (!target) return;

      target.scrollIntoView({ behavior: "instant", block: "start" });
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [initialAnchor]);
}
