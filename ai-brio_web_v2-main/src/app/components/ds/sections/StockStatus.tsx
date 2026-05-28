import { Package, PackageMinus, PackageX } from "lucide-react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

export function StockStatusSection() {
  return (
    <SectionWrapper
      id="stock"
      title="Stock Status"
      description="in-stock: primary-subtle/primary. low-stock: warning-bg/warning. sold-out: error surface/error. radius-full pill."
    >
      <SubSection title="Status Pills">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-4)" }}>
          {[
            {
              label: "재고 있음",
              bg: "rgba(60,143,102,0.12)",
              color: "var(--color-success)",
              icon: <Package size={14} />,
              token: "in_stock",
            },
            {
              label: "재고 소진 임박",
              bg: "var(--color-warning-bg)",
              color: "var(--color-warning)",
              icon: <PackageMinus size={14} />,
              token: "low_stock",
            },
            {
              label: "품절",
              bg: "rgba(193,41,46,0.08)",
              color: "var(--color-error)",
              icon: <PackageX size={14} />,
              token: "sold_out",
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

      <SubSection title="Inline Stock + Notice Combination (Warning Pattern)">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)", maxWidth: 480 }}>
          {/* In-stock */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "var(--space-3)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
            }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-kr-body)", fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>
                AiBrio 바디매트리스 S
              </div>
              <div style={{ fontFamily: "var(--font-kr-body)", fontSize: 12, color: "var(--color-text-muted)" }}>신생아~12개월</div>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                padding: "4px 10px",
                borderRadius: "var(--radius-full)",
                background: "rgba(60,143,102,0.12)",
                color: "var(--color-success)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <Package size={13} />
              재고 있음
            </div>
          </div>

          {/* Low stock + warning notice */}
          <div
            style={{
              padding: "var(--space-3)",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-light)",
              borderRadius: "var(--radius-xl)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "var(--space-2)",
              }}
            >
              <div>
                <div style={{ fontFamily: "var(--font-kr-body)", fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>
                  AiBrio 바디매트리스 M
                </div>
                <div style={{ fontFamily: "var(--font-kr-body)", fontSize: 12, color: "var(--color-text-muted)" }}>12~24개월</div>
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "4px 10px",
                  borderRadius: "var(--radius-full)",
                  background: "var(--color-warning-bg)",
                  color: "var(--color-warning)",
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                }}
              >
                <PackageMinus size={13} />
                재고 소진 임박
              </div>
            </div>

            {/* Warning inline notice */}
            <div
              style={{
                display: "flex",
                gap: "var(--space-2)",
                padding: "var(--space-2) var(--space-3)",
                borderRadius: "var(--radius-lg)",
                background: "var(--color-warning-bg)",
                border: "1px solid rgba(142,90,32,0.14)",
              }}
            >
              <PackageMinus
                size={16}
                style={{ color: "var(--color-warning)", flexShrink: 0, marginTop: 1 }}
              />
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: "var(--color-warning)", fontWeight: 600 }}>재고 소진 임박</span> — 현재 5개 남아있습니다. 서두르세요.
              </div>
            </div>
          </div>
        </div>
      </SubSection>

      <SubSection title="Token Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { state: "In Stock",    bg: "rgba(60,143,102,0.12)",   text: "--color-success (#3C8F66)",    token: "in_stock" },
            { state: "Low Stock",   bg: "--color-warning-bg",      text: "--color-warning (#8E5A20)",    token: "low_stock" },
            { state: "Sold Out",    bg: "rgba(193,41,46,0.08)",    text: "--color-error (#C1292E)",       token: "sold_out" },
          ].map((row, i, arr) => (
            <div
              key={row.state}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-4)",
                padding: "10px var(--space-4)",
                borderBottom:
                  i < arr.length - 1 ? "1px solid var(--color-border-light)" : "none",
              }}
            >
              <div
                style={{
                  width: 90,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.state}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  flex: 1,
                }}
              >
                bg: {row.bg} · color: {row.text}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
