import { SectionWrapper, SubSection } from "../SectionWrapper";
import { Info, AlertTriangle, AlertCircle, Package, PackageX, PackageMinus } from "lucide-react";

export function NoticesSection() {
  return (
    <SectionWrapper
      id="notices"
      title="Inline Notice"
      description="Warning: warning-bg + warning text. Info: rgba(info,0.08). Error: rgba(error,0.08). 배송 지연, 인증 상태, 운영 공지 등."
    >
      <SubSection title="Notice Variants">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-3)",
          }}
        >
          {/* Info notice */}
          <div
            style={{
              display: "flex",
              gap: "var(--space-2)",
              padding: "var(--space-3)",
              borderRadius: "var(--radius-xl)",
              background: "rgba(58, 124, 165, 0.08)",
              border: "1px solid rgba(58, 124, 165, 0.18)",
            }}
          >
            <Info
              size={20}
              style={{
                color: "var(--color-info)",
                flexShrink: 0,
                marginTop: 2,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: 2,
                }}
              >
                배송 안내
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                현재 주문 건은 영업일 기준 3–5일 내 출고됩니다. 도서산간 지역은 추가 2일이 소요될 수 있습니다.
              </div>
            </div>
          </div>

          {/* Warning notice */}
          <div
            style={{
              display: "flex",
              gap: "var(--space-2)",
              padding: "var(--space-3)",
              borderRadius: "var(--radius-xl)",
              background: "var(--color-warning-bg)",
              border: "1px solid rgba(142, 90, 32, 0.18)",
            }}
          >
            <AlertTriangle
              size={20}
              style={{
                color: "var(--color-warning)",
                flexShrink: 0,
                marginTop: 2,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: 2,
                }}
              >
                KC 안전 인증 준비 중
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                KC 안전 인증 취득 절차가 진행 중입니다. 인증 완료 후 배지가 활성화됩니다.
              </div>
            </div>
          </div>

          {/* Error notice */}
          <div
            style={{
              display: "flex",
              gap: "var(--space-2)",
              padding: "var(--space-3)",
              borderRadius: "var(--radius-xl)",
              background: "rgba(193, 41, 46, 0.08)",
              border: "1px solid rgba(193, 41, 46, 0.18)",
            }}
          >
            <AlertCircle
              size={20}
              style={{
                color: "var(--color-error)",
                flexShrink: 0,
                marginTop: 2,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: 2,
                }}
              >
                품절 안내
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                해당 옵션은 현재 품절 상태입니다. 재입고 알림을 신청하시면 입고 즉시 알려드립니다.
              </div>
            </div>
          </div>
        </div>
      </SubSection>

      <SubSection title="Notice Token Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { variant: "Info",    bg: "rgba(58,124,165,0.08)",   text: "--color-text-primary", icon: "--color-info (#3A7CA5)" },
            { variant: "Warning", bg: "--color-warning-bg",       text: "--color-text-primary", icon: "--color-warning (#8E5A20)" },
            { variant: "Error",   bg: "rgba(193,41,46,0.08)",     text: "--color-text-primary", icon: "--color-error (#C1292E)" },
          ].map((row, i, arr) => (
            <div
              key={row.variant}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "var(--space-4)",
                padding: "12px var(--space-4)",
                borderBottom:
                  i < arr.length - 1
                    ? "1px solid var(--color-border-light)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 70,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.variant}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  lineHeight: 1.6,
                }}
              >
                bg: {row.bg}<br />
                text: {row.text}<br />
                icon: {row.icon}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}

export function EmptyStateSection() {
  return (
    <SectionWrapper
      id="emptystate"
      title="Empty State"
      description="icon(32px) + headline(H4/600) + body(14px secondary) + optional CTA. centered layout."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "var(--space-4)",
        }}
      >
        {/* Reviews empty */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "var(--space-2)",
            padding: "var(--space-5)",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "var(--radius-full)",
              background: "var(--color-primary-subtle)",
              color: "var(--color-primary)",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 16,
              fontWeight: 600,
              color: "var(--color-text-primary)",
            }}
          >
            아직 후기가 없습니다
          </div>
          <div
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 13,
              color: "var(--color-text-secondary)",
              lineHeight: 1.6,
              maxWidth: 260,
            }}
          >
            첫 번째 후기를 작성해주세요. 다른 부모님들에게 큰 도움이 됩니다.
          </div>
          <button
            style={{
              marginTop: "var(--space-1)",
              height: 40,
              padding: "0 20px",
              background: "transparent",
              color: "var(--color-primary)",
              border: "1.5px solid var(--color-primary)",
              borderRadius: "var(--radius-lg)",
              fontFamily: "var(--font-kr-body)",
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            후기 작성하기
          </button>
        </div>

        {/* Search empty */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "var(--space-2)",
            padding: "var(--space-5)",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "var(--radius-full)",
              background: "var(--color-surface-warm)",
              color: "var(--color-text-muted)",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
          <div
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 16,
              fontWeight: 600,
              color: "var(--color-text-primary)",
            }}
          >
            검색 결과가 없습니다
          </div>
          <div
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 13,
              color: "var(--color-text-secondary)",
              lineHeight: 1.6,
              maxWidth: 260,
            }}
          >
            다른 검색어를 사용하거나 필터를 조정해보세요.
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

export function TooltipSection() {
  return (
    <SectionWrapper
      id="tooltip"
      title="Tooltip"
      description="bg: --color-text-primary. text: --color-text-inverse. radius: --radius-sm(4px). 12px Pretendard. z-index: --z-tooltip(1900)."
    >
      <SubSection title="Tooltip Demo">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-5)",
            alignItems: "flex-start",
            padding: "var(--space-6) var(--space-4)",
          }}
        >
          {/* Static tooltip above */}
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: "var(--space-1)" }}>
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 14, color: "var(--color-text-secondary)" }}>
              KC 안전 인증
            </span>
            <div style={{ position: "relative", display: "inline-block" }}>
              <button
                style={{
                  width: 20,
                  height: 20,
                  border: "none",
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-primary-subtle)",
                  color: "var(--color-primary)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "help",
                  fontSize: 11,
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                ?
              </button>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: "calc(100% + 8px)",
                  transform: "translateX(-50%)",
                  background: "var(--color-text-primary)",
                  color: "var(--color-text-inverse)",
                  fontSize: 12,
                  lineHeight: 1.5,
                  padding: "6px 8px",
                  borderRadius: "var(--radius-sm)",
                  whiteSpace: "nowrap",
                  boxShadow: "var(--shadow-md)",
                  fontFamily: "var(--font-kr-body)",
                  zIndex: 10,
                }}
              >
                어린이 제품 안전 인증 기준
              </div>
            </div>
          </div>

          {/* Tooltip with longer text */}
          <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: "var(--space-1)" }}>
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 14, color: "var(--color-text-secondary)" }}>
              소아재활 전문의
            </span>
            <div style={{ position: "relative", display: "inline-block" }}>
              <button
                style={{
                  width: 20,
                  height: 20,
                  border: "none",
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-primary-subtle)",
                  color: "var(--color-primary)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "help",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                i
              </button>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: "calc(100% + 8px)",
                  transform: "translateX(-50%)",
                  background: "var(--color-text-primary)",
                  color: "var(--color-text-inverse)",
                  fontSize: 12,
                  lineHeight: 1.5,
                  padding: "6px 10px",
                  borderRadius: "var(--radius-sm)",
                  maxWidth: 200,
                  boxShadow: "var(--shadow-md)",
                  fontFamily: "var(--font-kr-body)",
                  zIndex: 10,
                  textAlign: "center",
                }}
              >
                소아재활 전문의가 직접 설계한 제품입니다
              </div>
            </div>
          </div>
        </div>
      </SubSection>

      <SubSection title="Stock Status">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
          {[
            {
              label: "재고 있음",
              bg: "rgba(60,143,102,0.12)",
              color: "var(--color-success)",
              icon: <Package size={14} />,
            },
            {
              label: "재고 소진 임박",
              bg: "var(--color-warning-bg)",
              color: "var(--color-warning)",
              icon: <PackageMinus size={14} />,
            },
            {
              label: "품절",
              bg: "rgba(193,41,46,0.08)",
              color: "var(--color-error)",
              icon: <PackageX size={14} />,
            },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: "var(--radius-full)",
                background: s.bg,
                color: s.color,
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {s.icon}
              {s.label}
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}