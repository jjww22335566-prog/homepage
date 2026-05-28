import { useState } from "react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

/* ─── Pagination ───────────────────────────────────────────── */
interface PaginationProps {
  total: number;
  pageSize?: number;
}

function Pagination({ total, pageSize = 8 }: PaginationProps) {
  const [current, setCurrent] = useState(1);
  const totalPages = Math.ceil(total / pageSize);

  // Ellipsis page array
  const getPages = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (current <= 4) return [1, 2, 3, 4, 5, "…", totalPages];
    if (current >= totalPages - 3) return [1, "…", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "…", current - 1, current, current + 1, "…", totalPages];
  };

  const pages = getPages();

  const PageBtn = ({ page, children }: { page: number; children: React.ReactNode }) => {
    const isActive = page === current;
    return (
      <button
        aria-current={isActive ? "page" : undefined}
        onClick={() => setCurrent(page)}
        style={{
          width: 40,
          height: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-en-display)",
          fontSize: 14,
          fontWeight: 500,
          color: isActive ? "var(--color-text-on-primary)" : "var(--color-text-secondary)",
          background: isActive ? "var(--color-primary)" : "transparent",
          border: "none",
          borderRadius: "var(--radius-lg)",
          cursor: "pointer",
          transition: "background 150ms ease-out, color 150ms ease-out",
          outline: "none",
        }}
        onMouseEnter={(e) => {
          if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-warm)";
        }}
        onMouseLeave={(e) => {
          if (!isActive) (e.currentTarget as HTMLButtonElement).style.background = "transparent";
        }}
      >
        {children}
      </button>
    );
  };

  const NavBtn = ({ dir, disabled }: { dir: "prev" | "next"; disabled: boolean }) => (
    <button
      aria-label={dir === "prev" ? "이전 페이지" : "다음 페이지"}
      onClick={() => dir === "prev" ? setCurrent((v) => Math.max(1, v - 1)) : setCurrent((v) => Math.min(totalPages, v + 1))}
      disabled={disabled}
      style={{
        width: 40,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "transparent",
        border: "none",
        borderRadius: "var(--radius-lg)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.3 : 1,
        color: "var(--color-text-secondary)",
        transition: "background 150ms ease-out",
        outline: "none",
      }}
      onMouseEnter={(e) => {
        if (!disabled) (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-warm)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = "transparent";
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        {dir === "prev"
          ? <path d="M10 3L6 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          : <path d="M6 3L10 8L6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        }
      </svg>
    </button>
  );

  return (
    <div>
      {/* Desktop pagination */}
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-1)", flexWrap: "wrap" }}>
        <NavBtn dir="prev" disabled={current === 1} />
        {pages.map((p, idx) =>
          typeof p === "number" ? (
            <PageBtn key={idx} page={p}>{p}</PageBtn>
          ) : (
            <span
              key={idx}
              style={{
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-en-display)",
                fontSize: 14,
                color: "var(--color-text-muted)",
              }}
            >
              {p}
            </span>
          )
        )}
        <NavBtn dir="next" disabled={current === totalPages} />
      </div>

      {/* Mobile simplified */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-3)",
          marginTop: "var(--space-4)",
          paddingTop: "var(--space-3)",
          borderTop: "1px solid var(--color-border-light)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            color: "var(--color-text-muted)",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          Mobile
        </span>
        <NavBtn dir="prev" disabled={current === 1} />
        <span
          style={{
            fontFamily: "var(--font-en-display)",
            fontSize: 14,
            fontWeight: 500,
            color: "var(--color-text-primary)",
          }}
        >
          {current} / {totalPages}
        </span>
        <NavBtn dir="next" disabled={current === totalPages} />
      </div>
    </div>
  );
}

/* ─── Quantity Selector ────────────────────────────────────── */
function QuantitySelector({ min = 1, max = 10, initial = 1 }: { min?: number; max?: number; initial?: number }) {
  const [qty, setQty] = useState(initial);

  const btnStyle = (disabled: boolean): React.CSSProperties => ({
    width: 40,
    height: 40,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.3 : 1,
    color: "var(--color-text-secondary)",
    transition: "color 150ms ease-out",
    outline: "none",
    borderRadius: 0,
    flexShrink: 0,
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        height: 44,
        minHeight: 44,
      }}
    >
      <button
        aria-label="수량 줄이기"
        disabled={qty <= min}
        onClick={() => setQty((v) => Math.max(min, v - 1))}
        style={btnStyle(qty <= min)}
        onMouseEnter={(e) => {
          if (qty > min) (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-primary)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Number */}
      <div
        style={{
          width: 48,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderLeft: "1px solid var(--color-border-light)",
          borderRight: "1px solid var(--color-border-light)",
          fontFamily: "var(--font-en-display)",
          fontSize: 16,
          fontWeight: 500,
          color: "var(--color-text-primary)",
          userSelect: "none",
          fontVariantNumeric: "tabular-nums",
        }}
        aria-live="polite"
        aria-atomic
      >
        {qty}
      </div>

      <button
        aria-label="수량 늘리기"
        disabled={qty >= max}
        onClick={() => setQty((v) => Math.min(max, v + 1))}
        style={btnStyle(qty >= max)}
        onMouseEnter={(e) => {
          if (qty < max) (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-primary)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--color-text-secondary)";
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

/* ─── Rating Stars ──────────────────────────────────────────── */
interface StarRatingProps {
  value?: number;
  interactive?: boolean;
  size?: number;
  reviewCount?: number;
}

function StarRating({ value = 0, interactive = false, size = 20, reviewCount }: StarRatingProps) {
  const [rating, setRating] = useState(value);
  const [hover, setHover] = useState(0);

  const display = interactive ? (hover || rating) : rating;

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
      <div
        role={interactive ? "slider" : "img"}
        aria-valuemin={interactive ? 1 : undefined}
        aria-valuemax={interactive ? 5 : undefined}
        aria-valuenow={interactive ? rating : undefined}
        aria-label={`별점 ${rating}점${interactive ? " (선택 가능)" : ""}`}
        style={{ display: "flex", gap: 2 }}
        onMouseLeave={() => interactive && setHover(0)}
      >
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = display >= star;
          const halfFilled = !filled && display >= star - 0.5;
          return (
            <button
              key={star}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && setRating(star)}
              onMouseEnter={() => interactive && setHover(star)}
              aria-label={`${star}점`}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: interactive ? "pointer" : "default",
                display: "flex",
                alignItems: "center",
              }}
            >
              <svg
                width={size}
                height={size}
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {halfFilled ? (
                  <>
                    <defs>
                      <linearGradient id={`half-${star}`} x1="0" x2="1" y1="0" y2="0">
                        <stop offset="50%" stopColor="var(--color-accent)" />
                        <stop offset="50%" stopColor="var(--color-border)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 1.5L12.59 6.83L18.5 7.64L14.25 11.77L15.27 17.67L10 14.9L4.73 17.67L5.75 11.77L1.5 7.64L7.41 6.83L10 1.5Z"
                      fill={`url(#half-${star})`}
                    />
                  </>
                ) : (
                  <path
                    d="M10 1.5L12.59 6.83L18.5 7.64L14.25 11.77L15.27 17.67L10 14.9L4.73 17.67L5.75 11.77L1.5 7.64L7.41 6.83L10 1.5Z"
                    fill={filled ? "var(--color-accent)" : "var(--color-border)"}
                    style={{ transition: interactive ? "fill 100ms ease-out" : undefined }}
                  />
                )}
              </svg>
            </button>
          );
        })}
      </div>

      {rating > 0 && (
        <span
          style={{
            fontFamily: "var(--font-en-display)",
            fontSize: size === 20 ? 13 : size === 24 ? 15 : 17,
            fontWeight: 600,
            color: "var(--color-text-primary)",
            marginLeft: 2,
          }}
        >
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 12,
            color: "var(--color-text-muted)",
          }}
        >
          (리뷰 {reviewCount}개)
        </span>
      )}
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────── */
export function ProductControlsSection() {
  return (
    <SectionWrapper
      id="productcontrols"
      title="Pagination · Quantity · Rating"
      description="Pagination (7-up desktop + simplified mobile) · Quantity Selector [-][n][+] · Rating Stars (read-only + interactive)."
    >
      {/* Pagination */}
      <SubSection title="Pagination">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-4)",
          }}
        >
          <Pagination total={160} pageSize={8} />
          <div
            style={{
              marginTop: "var(--space-4)",
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
              lineHeight: 1.7,
            }}
          >
            40×40px buttons · radius-lg · Cabinet Grotesk 500 14px<br />
            active: color-primary bg + text-on-primary · hover: surface-warm<br />
            disabled prev/next: opacity 0.3 · 7-page max (ellipsis pattern)
          </div>
        </div>
      </SubSection>

      {/* Quantity + Rating side by side */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-5)" }}>
        {/* Quantity Selector */}
        <SubSection title="Quantity Selector">
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-4)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)",
            }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 10 }}>Min qty (1)</div>
              <QuantitySelector min={1} max={10} initial={1} />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 10 }}>Mid-range</div>
              <QuantitySelector min={1} max={10} initial={3} />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 10 }}>Max qty (10)</div>
              <QuantitySelector min={1} max={10} initial={10} />
            </div>
            <div
              style={{
                borderTop: "1px solid var(--color-border-light)",
                paddingTop: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              [-] · [n] · [+] horizontal<br />
              border: 1px solid --color-border<br />
              h 44px · number area 48px<br />
              Cabinet Grotesk 500 16px tabular<br />
              minus@1 disabled (opacity 0.3)
            </div>
          </div>
        </SubSection>

        {/* Rating Stars */}
        <SubSection title="Rating Stars">
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
              padding: "var(--space-4)",
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-4)",
            }}
          >
            {/* Read-only sizes */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 6 }}>
                  Inline (20px) — with review count
                </div>
                <StarRating value={4.5} size={20} reviewCount={24} />
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 6 }}>
                  Review card (24px)
                </div>
                <StarRating value={5} size={24} />
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 6 }}>
                  Write review (32px) — interactive
                </div>
                <StarRating value={0} size={32} interactive={true} />
                <div style={{ fontFamily: "var(--font-kr-body)", fontSize: 11, color: "var(--color-text-muted)", marginTop: 4 }}>
                  ↑ 마우스를 올려 별점을 선택하세요
                </div>
              </div>
            </div>

            <div
              style={{
                borderTop: "1px solid var(--color-border-light)",
                paddingTop: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              filled: --color-accent (#DDA15E)<br />
              empty: --color-border (#E2DED5)<br />
              numeric: Cabinet Grotesk 600<br />
              count: text-muted 12px<br />
              interactive: hover + click
            </div>
          </div>
        </SubSection>
      </div>
    </SectionWrapper>
  );
}
