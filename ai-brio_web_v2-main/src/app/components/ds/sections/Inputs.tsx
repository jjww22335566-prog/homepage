import { SectionWrapper, SubSection } from "../SectionWrapper";

export function InputsSection() {
  return (
    <SectionWrapper
      id="inputs"
      title="Input / Form"
      description="48px height, Pretendard 400/15px. focus-visible: 2px ring + 5px halo. error: 2px solid --color-error."
    >
      <SubSection title="Input States">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--space-4)",
          }}
        >
          {/* Default */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
            <label style={{ fontFamily: "var(--font-kr-body)", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
              이름
            </label>
            <input
              type="text"
              placeholder="홍길동"
              style={{
                height: 48,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-lg)",
                padding: "0 var(--space-3)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                color: "var(--color-text-primary)",
                background: "var(--color-surface)",
                outline: "none",
                transition: "border-color 200ms ease-out, box-shadow 200ms ease-out",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "var(--color-primary)";
                e.currentTarget.style.boxShadow =
                  "0 0 0 2px var(--color-focus-ring), 0 0 0 5px var(--color-focus-ring-soft)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 11, color: "var(--color-text-muted)" }}>
              Default state
            </span>
          </div>

          {/* Focused (simulated) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
            <label style={{ fontFamily: "var(--font-kr-body)", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
              이메일
            </label>
            <input
              type="email"
              defaultValue="user@example.com"
              style={{
                height: 48,
                border: "1px solid var(--color-primary)",
                borderRadius: "var(--radius-lg)",
                padding: "0 var(--space-3)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                color: "var(--color-text-primary)",
                background: "var(--color-surface)",
                outline: "none",
                boxShadow:
                  "0 0 0 2px var(--color-focus-ring), 0 0 0 5px var(--color-focus-ring-soft)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 0 0 2px var(--color-focus-ring), 0 0 0 5px var(--color-focus-ring-soft)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 11, color: "var(--color-text-muted)" }}>
              Focus state — 2px ring + 5px soft halo
            </span>
          </div>

          {/* Error state */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
            <label style={{ fontFamily: "var(--font-kr-body)", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
              전화번호
            </label>
            <input
              type="tel"
              defaultValue="010-abcd-1234"
              style={{
                height: 48,
                border: "2px solid var(--color-error)",
                borderRadius: "var(--radius-lg)",
                padding: "0 var(--space-3)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                color: "var(--color-text-primary)",
                background: "var(--color-surface)",
                outline: "none",
              }}
            />
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 11, color: "var(--color-error)" }}>
              올바른 형식으로 입력해주세요
            </span>
          </div>

          {/* Filled state */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
            <label style={{ fontFamily: "var(--font-kr-body)", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>
              배송 메모
            </label>
            <textarea
              defaultValue="문 앞에 놓아주세요"
              style={{
                minHeight: 96,
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-lg)",
                padding: "var(--space-2) var(--space-3)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                color: "var(--color-text-primary)",
                background: "var(--color-surface)",
                outline: "none",
                resize: "vertical",
                lineHeight: 1.6,
                transition: "border-color 200ms ease-out, box-shadow 200ms ease-out",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "var(--color-primary)";
                e.currentTarget.style.boxShadow =
                  "0 0 0 2px var(--color-focus-ring), 0 0 0 5px var(--color-focus-ring-soft)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 11, color: "var(--color-text-muted)", textAlign: "right" }}>
              {/* character count placeholder */}
              9 / 200
            </span>
          </div>

          {/* Disabled state */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
            <label style={{ fontFamily: "var(--font-kr-body)", fontSize: 13, fontWeight: 500, color: "var(--color-text-muted)" }}>
              주문번호 (수정 불가)
            </label>
            <input
              type="text"
              value="AB-2026-00123"
              disabled
              style={{
                height: 48,
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-lg)",
                padding: "0 var(--space-3)",
                fontFamily: "var(--font-kr-body)",
                fontSize: 15,
                color: "var(--color-text-muted)",
                background: "var(--color-surface-warm)",
                outline: "none",
                cursor: "not-allowed",
                opacity: 0.6,
              }}
            />
            <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 11, color: "var(--color-text-muted)" }}>
              Disabled state
            </span>
          </div>

          {/* Checkbox + Radio */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 4 }}>
              Checkbox / Radio
            </div>
            {[
              { id: "cb1", label: "배송 알림 수신 동의", checked: true,  type: "checkbox" },
              { id: "cb2", label: "마케팅 정보 수신 동의", checked: false, type: "checkbox" },
              { id: "r1",  label: "일반 배송 (3–5일)",    checked: true,  type: "radio" },
              { id: "r2",  label: "빠른 배송 (+₩3,000)", checked: false, type: "radio" },
            ].map((item) => (
              <label
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--space-2)",
                  cursor: "pointer",
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 14,
                  color: "var(--color-text-primary)",
                  minHeight: 32,
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    border: item.checked
                      ? "none"
                      : "2px solid var(--color-border)",
                    borderRadius:
                      item.type === "radio"
                        ? "var(--radius-full)"
                        : "var(--radius-sm)",
                    background: item.checked
                      ? "var(--color-primary)"
                      : "var(--color-surface)",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.checked && item.type === "checkbox" && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {item.checked && item.type === "radio" && (
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "var(--radius-full)",
                        background: "white",
                      }}
                    />
                  )}
                </div>
                {item.label}
              </label>
            ))}
          </div>
        </div>
      </SubSection>

      <SubSection title="Input Token Reference">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {[
            { prop: "Height",          value: "48px" },
            { prop: "Border",          value: "1px solid --color-border (#E2DED5)" },
            { prop: "Radius",          value: "--radius-lg (8px)" },
            { prop: "Padding",         value: "0 16px (--space-3)" },
            { prop: "Font",            value: "Pretendard 400, 15px" },
            { prop: "Focus border",    value: "keep 1px, border-color → --color-primary" },
            { prop: "Focus ring",      value: "0 0 0 2px --color-focus-ring, 0 0 0 5px --color-focus-ring-soft" },
            { prop: "Error border",    value: "2px solid --color-error (#C1292E)" },
            { prop: "Placeholder",     value: "--color-text-muted (#6B6B6B)" },
            { prop: "Checkbox size",   value: "20×20px, radius-sm (checkbox) / radius-full (radio)" },
            { prop: "Touch target",    value: "44×44px minimum (includes label)" },
          ].map((row, i, arr) => (
            <div
              key={row.prop}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-4)",
                padding: "10px var(--space-4)",
                borderBottom:
                  i < arr.length - 1
                    ? "1px solid var(--color-border-light)"
                    : "none",
              }}
            >
              <div
                style={{
                  width: 130,
                  minWidth: 130,
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "var(--color-text-secondary)",
                }}
              >
                {row.prop}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--color-text-muted)",
                }}
              >
                {row.value}
              </div>
            </div>
          ))}
        </div>
      </SubSection>
    </SectionWrapper>
  );
}