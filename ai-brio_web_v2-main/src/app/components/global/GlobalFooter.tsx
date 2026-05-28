/* ============================================================
   AiBrio — GlobalFooter
   Desktop: 4열 그리드 (브랜드 소개 | 사이트 | 고객센터 | 연락처)
   Mobile : 1열 스택
   - 법적 정보 및 저작권 하단 표시
   - 연락처·사업자 정보: content_source_required placeholder
   - 모든 링크: :focus-visible 포함
   ============================================================ */
import { type ReactNode, type RefObject, Fragment } from "react";
import { Phone, Mail, MapPin, FileText } from "lucide-react";
import { FOOTER_SITE_LINKS, FOOTER_CS_LINKS } from "./navData";
import {
  FOOTER_BRAND,
  FOOTER_CONTACT_ITEMS,
  FOOTER_LEGAL_LINKS,
} from "../../../site/ops";

export interface GlobalFooterProps {
  /** Footer ref를 외부에서 전달받아 FloatingCS 의 IntersectionObserver에 활용 */
  footerRef?: RefObject<HTMLElement>;
}

const CURRENT_YEAR = new Date().getFullYear();
const isExternalUrl = (url: string) => /^https?:\/\//.test(url);

export function GlobalFooter({ footerRef }: GlobalFooterProps) {
  return (
    <footer
      ref={footerRef}
      className="aibrio"
      role="contentinfo"
      style={{
        background: "var(--color-surface-warm)",
        borderTop: "1px solid var(--color-border)",
        padding: "48px 24px 32px",
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: "0 auto",
        }}
      >
        {/* ── 4-column grid (desktop) / 1-column stack (mobile) ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "var(--space-6)",
          }}
          className="gc-footer-grid"
        >
          {/* ── Col 1: 브랜드 소개 ──────────────────────────── */}
          <div>
            <a
              href={FOOTER_BRAND.href}
              className="gc-focus"
              aria-label={`${FOOTER_BRAND.name} 홈`}
              style={{
                display: "inline-block",
                textDecoration: "none",
                fontFamily: "var(--font-en-display)",
                fontSize: 20,
                fontWeight: 700,
                color: "var(--color-primary)",
                letterSpacing: "-0.03em",
                marginBottom: "var(--space-3)",
              }}
            >
              {FOOTER_BRAND.name}
            </a>
            <p
              style={{
                fontFamily: "var(--font-kr-body)",
                fontSize: 13,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
                marginBottom: "var(--space-3)",
                padding: "10px 12px",
                background: "var(--color-warning-bg)",
                borderRadius: "var(--radius-md)",
                border: "1px dashed var(--color-accent-dark)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 10,
                  color: "var(--color-warning)",
                  display: "block",
                  marginBottom: 4,
                }}
              >
                {FOOTER_BRAND.eyebrow}
              </span>
              {FOOTER_BRAND.description}
            </p>
          </div>

          {/* ── Col 2: 사이트 내비게이션 ──────────────────── */}
          <div>
            <FooterHeading>사이트</FooterHeading>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {FOOTER_SITE_LINKS.filter((link) => !link.hidden).map((link) => (
                <li key={link.url} style={{ marginBottom: 2 }}>
                  <a
                    href={link.url}
                    className="gc-footer-link"
                    target={isExternalUrl(link.url) ? "_blank" : undefined}
                    rel={isExternalUrl(link.url) ? "noreferrer" : undefined}
                  >
                    {link.label}
                    {link.activationPolicy && (
                      <span
                        style={{
                          fontFamily: "var(--font-kr-body)",
                          fontSize: 10,
                          color: "var(--color-text-muted)",
                          marginLeft: 6,
                        }}
                      >
                        (조건부)
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: 고객센터 ────────────────────────────── */}
          <div>
            <FooterHeading>고객센터</FooterHeading>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {FOOTER_CS_LINKS.map((link) => (
                <li key={link.url} style={{ marginBottom: 2 }}>
                  <a href={link.url} className="gc-footer-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 4: 연락처 ──────────────────────────────── */}
          <div>
            <FooterHeading>연락처</FooterHeading>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
              {FOOTER_CONTACT_ITEMS.map((item) => (
                <ContactItem
                  key={item.id}
                  icon={
                    item.id === "phone" ? (
                      <Phone size={13} />
                    ) : item.id === "email" ? (
                      <Mail size={13} />
                    ) : item.id === "address" ? (
                      <MapPin size={13} />
                    ) : (
                      <FileText size={13} />
                    )
                  }
                >
                  <span
                    style={{
                      fontFamily: "var(--font-kr-body)",
                      fontSize: item.id === "business" ? 12 : 13,
                      color: "var(--color-text-muted)",
                      fontStyle: "italic",
                      lineHeight: item.id === "business" ? 1.6 : 1.5,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {item.value}
                  </span>
                </ContactItem>
              ))}
            </ul>
          </div>
        </div>

        {/* ── 법적 고지 + 저작권 ─────────────────────────────── */}
        <div
          className="gc-footer-bottom"
          style={{
            marginTop: "var(--space-6)",
            paddingTop: "var(--space-4)",
            borderTop: "1px solid var(--color-border-light)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "var(--space-2)",
          }}
        >
          <div className="gc-footer-legal-row" style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
            {FOOTER_LEGAL_LINKS.map((link, index) => (
              <Fragment key={link.url}>
                {index > 0 ? (
                  <span style={{ color: "var(--color-border)", userSelect: "none" }}>|</span>
                ) : null}
                <a
                  href={link.url}
                  className="gc-footer-legal-link"
                  style={link.emphasized ? { fontWeight: 600 } : undefined}
                >
                  {link.label}
                </a>
              </Fragment>
            ))}
          </div>
          <p
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 12,
              color: "var(--color-text-muted)",
              margin: 0,
            }}
          >
            © {CURRENT_YEAR} 아이브리오. All rights reserved.
          </p>
        </div>
      </div>

      {/* ── Responsive CSS (inline style block) ──────────────── */}
      <style>{`
        @media (max-width: 1023px) {
          .gc-footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 599px) {
          .gc-footer-grid {
            grid-template-columns: 1fr !important;
            gap: var(--space-4) !important;
          }
          footer.aibrio {
            padding: 28px 16px 22px !important;
          }
          .gc-footer-link {
            line-height: 1.65;
          }
          .gc-footer-bottom {
            margin-top: var(--space-4) !important;
            padding-top: var(--space-3) !important;
            gap: var(--space-2) !important;
          }
          .gc-footer-legal-row {
            gap: 8px !important;
          }
        }
      `}</style>
    </footer>
  );
}

/* ── Sub-components ──────────────────────────────────────────── */
function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3
      style={{
        fontFamily: "var(--font-kr-body)",
        fontSize: 12,
        fontWeight: 700,
        color: "var(--color-text-primary)",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        marginBottom: "var(--space-3)",
        margin: "0 0 var(--space-3) 0",
      }}
    >
      {children}
    </h3>
  );
}

function ContactItem({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
      <span
        style={{
          color: "var(--color-text-muted)",
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        {icon}
      </span>
      {children}
    </li>
  );
}
