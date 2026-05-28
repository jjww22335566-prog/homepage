import { useState, useRef, useEffect } from "react";
import { SectionWrapper, SubSection } from "../SectionWrapper";

/* ─── Checkbox ──────────────────────────────────────────────── */
interface CheckboxProps {
  label: string;
  checked?: boolean;
  disabled?: boolean;
  error?: boolean;
  indeterminate?: boolean;
}

function Checkbox({ label, checked: initChecked = false, disabled = false, error = false, indeterminate = false }: CheckboxProps) {
  const [checked, setChecked] = useState(initChecked);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        minHeight: 44,
        padding: "0 4px",
      }}
    >
      <div style={{ position: "relative", flexShrink: 0 }}>
        <input
          ref={inputRef}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={() => !disabled && setChecked((v) => !v)}
          style={{
            position: "absolute",
            opacity: 0,
            width: "100%",
            height: "100%",
            margin: 0,
            cursor: "inherit",
          }}
          aria-label={label}
        />
        <div
          style={{
            width: 20,
            height: 20,
            border: error
              ? "2px solid var(--color-error)"
              : checked || indeterminate
              ? "2px solid var(--color-primary)"
              : "2px solid var(--color-border)",
            borderRadius: "var(--radius-sm)",
            background: checked || indeterminate ? "var(--color-primary)" : "var(--color-surface)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "border-color 150ms ease-out, background 150ms ease-out",
          }}
        >
          {checked && !indeterminate && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {indeterminate && (
            <div style={{ width: 10, height: 2, background: "white", borderRadius: 1 }} />
          )}
        </div>
      </div>
      <span
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 15,
          color: error ? "var(--color-error)" : "var(--color-text-primary)",
          lineHeight: 1.5,
        }}
      >
        {label}
      </span>
    </label>
  );
}

/* ─── Radio ─────────────────────────────────────────────────── */
interface RadioGroupProps {
  name: string;
  options: string[];
  disabled?: boolean;
}

function RadioGroup({ name, options, disabled = false }: RadioGroupProps) {
  const [selected, setSelected] = useState(options[0]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }} role="radiogroup">
      {options.map((opt) => (
        <label
          key={opt}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--space-2)",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.5 : 1,
            minHeight: 44,
            padding: "0 4px",
          }}
        >
          <div style={{ position: "relative", flexShrink: 0 }}>
            <input
              type="radio"
              name={name}
              value={opt}
              checked={selected === opt}
              disabled={disabled}
              onChange={() => !disabled && setSelected(opt)}
              style={{
                position: "absolute",
                opacity: 0,
                width: "100%",
                height: "100%",
                margin: 0,
                cursor: "inherit",
              }}
              aria-label={opt}
            />
            <div
              style={{
                width: 20,
                height: 20,
                border: selected === opt ? "2px solid var(--color-primary)" : "2px solid var(--color-border)",
                borderRadius: "9999px",
                background: "var(--color-surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "border-color 150ms ease-out",
              }}
            >
              {selected === opt && (
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "9999px",
                    background: "var(--color-primary)",
                  }}
                />
              )}
            </div>
          </div>
          <span
            style={{
              fontFamily: "var(--font-kr-body)",
              fontSize: 15,
              color: "var(--color-text-primary)",
              lineHeight: 1.5,
            }}
          >
            {opt}
          </span>
        </label>
      ))}
    </div>
  );
}

/* ─── Textarea ───────────────────────────────────────────────── */
interface TextareaProps {
  label: string;
  placeholder?: string;
  maxLength?: number;
  error?: boolean;
  errorMsg?: string;
}

function Textarea({ label, placeholder = "내용을 입력하세요", maxLength = 300, error = false, errorMsg }: TextareaProps) {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const ratio = value.length / maxLength;
  const nearLimit = ratio >= 0.9;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }}>
      <label
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          fontWeight: 500,
          color: "var(--color-text-primary)",
        }}
      >
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={4}
        style={{
          width: "100%",
          minHeight: 120,
          padding: "var(--space-3)",
          fontFamily: "var(--font-kr-body)",
          fontSize: 15,
          color: "var(--color-text-primary)",
          border: error
            ? "2px solid var(--color-error)"
            : focused
            ? "1px solid var(--color-primary)"
            : "1px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
          background: "var(--color-surface)",
          resize: "vertical",
          outline: "none",
          boxShadow: focused
            ? "0 0 0 2px var(--color-focus-ring), 0 0 0 5px var(--color-focus-ring-soft)"
            : "none",
          transition: "border-color 150ms ease-out, box-shadow 150ms ease-out",
          boxSizing: "border-box",
          lineHeight: 1.7,
        }}
        aria-label={label}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {error && errorMsg ? (
          <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 12, color: "var(--color-error)" }}>
            {errorMsg}
          </span>
        ) : (
          <span />
        )}
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 12,
            color: nearLimit ? "var(--color-error)" : "var(--color-text-muted)",
            marginLeft: "auto",
          }}
        >
          {value.length} / {maxLength}
        </span>
      </div>
    </div>
  );
}

/* ─── Select / Dropdown ─────────────────────────────────────── */
interface SelectProps {
  label: string;
  options: { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
  error?: boolean;
}

function Select({ label, options, placeholder = "선택하세요", error = false }: SelectProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedOption = options.find((o) => o.value === selected);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-1)" }} ref={containerRef}>
      <label
        style={{
          fontFamily: "var(--font-kr-body)",
          fontSize: 14,
          fontWeight: 500,
          color: "var(--color-text-primary)",
        }}
      >
        {label}
      </label>
      <div style={{ position: "relative" }}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-haspopup="listbox"
          aria-expanded={open}
          style={{
            width: "100%",
            height: 48,
            padding: "0 var(--space-3)",
            fontFamily: "var(--font-kr-body)",
            fontSize: 15,
            color: selectedOption ? "var(--color-text-primary)" : "var(--color-text-muted)",
            background: "var(--color-surface)",
            border: error
              ? "2px solid var(--color-error)"
              : focused || open
              ? "1px solid var(--color-primary)"
              : "1px solid var(--color-border)",
            borderRadius: open ? "var(--radius-lg) var(--radius-lg) 0 0" : "var(--radius-lg)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: focused
              ? "0 0 0 2px var(--color-focus-ring), 0 0 0 5px var(--color-focus-ring-soft)"
              : "none",
            transition: "border-color 150ms ease-out, box-shadow 150ms ease-out",
            outline: "none",
            textAlign: "left",
          }}
        >
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 200ms ease-out",
              flexShrink: 0,
              color: "var(--color-text-muted)",
            }}
          >
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {open && (
          <div
            role="listbox"
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              background: "var(--color-surface)",
              border: "1px solid var(--color-primary)",
              borderTop: "none",
              borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
              maxHeight: 220,
              overflowY: "auto",
              boxShadow: "var(--shadow-lg)",
              zIndex: 200,
            }}
          >
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selected === opt.value}
                disabled={opt.disabled}
                onClick={() => {
                  if (!opt.disabled) {
                    setSelected(opt.value);
                    setOpen(false);
                  }
                }}
                style={{
                  width: "100%",
                  height: 44,
                  padding: "0 var(--space-3)",
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 15,
                  color: opt.disabled
                    ? "var(--color-text-muted)"
                    : selected === opt.value
                    ? "var(--color-primary-dark)"
                    : "var(--color-text-primary)",
                  background: selected === opt.value ? "var(--color-primary-subtle)" : "transparent",
                  border: "none",
                  cursor: opt.disabled ? "not-allowed" : "pointer",
                  textAlign: "left",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "background 100ms ease-out",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  if (!opt.disabled && selected !== opt.value) {
                    (e.currentTarget as HTMLButtonElement).style.background = "var(--color-surface-warm)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!opt.disabled && selected !== opt.value) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }
                }}
              >
                {opt.label}
                {selected === opt.value && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7L5.5 10.5L12 3.5" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && (
        <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 12, color: "var(--color-error)" }}>
          필수 선택 항목입니다
        </span>
      )}
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────── */
export function FormElementsSection() {
  return (
    <SectionWrapper
      id="formelements"
      title="Form Elements"
      description="Checkbox · Radio · Textarea · Select. 모든 요소 :focus-visible 포커스 링 포함. 20px touch-safe control."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "var(--space-5)",
        }}
      >
        {/* Checkbox */}
        <div>
          <SubSection title="Checkbox">
            <div
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-4)",
                display: "flex",
                flexDirection: "column",
                gap: 0,
              }}
            >
              <Checkbox label="Default (unchecked)" />
              <Checkbox label="Checked 상태" checked={true} />
              <Checkbox label="Indeterminate (부분 선택)" indeterminate={true} />
              <Checkbox label="Disabled (unchecked)" disabled={true} />
              <Checkbox label="Disabled checked" checked={true} disabled={true} />
              <Checkbox label="Error 상태" error={true} />
            </div>
            <div
              style={{
                marginTop: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              20×20px · radius-sm · primary bg · white checkmark<br />
              :focus-visible: 0 0 0 2px focus-ring + 5px soft halo
            </div>
          </SubSection>
        </div>

        {/* Radio */}
        <div>
          <SubSection title="Radio">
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
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 4 }}>
                  사이즈 선택
                </div>
                <RadioGroup
                  name="size-demo"
                  options={["M (90×60cm)", "L (120×80cm)", "XL (150×100cm)"]}
                />
              </div>
              <div style={{ borderTop: "1px solid var(--color-border-light)", paddingTop: "var(--space-3)" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--color-text-muted)", marginBottom: 4 }}>
                  Disabled state
                </div>
                <RadioGroup name="size-disabled" options={["옵션 A", "옵션 B"]} disabled={true} />
              </div>
            </div>
            <div
              style={{
                marginTop: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              20×20px · radius-full · 8px white dot · touch 44px
            </div>
          </SubSection>
        </div>

        {/* Textarea */}
        <div>
          <SubSection title="Textarea">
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
              <Textarea
                label="제품 후기"
                placeholder="제품을 사용해 보신 솔직한 후기를 남겨주세요."
                maxLength={300}
              />
              <div style={{ borderTop: "1px solid var(--color-border-light)", paddingTop: "var(--space-3)" }}>
                <Textarea
                  label="문의 내용 (Error state)"
                  placeholder="문의하실 내용을 입력하세요."
                  maxLength={200}
                  error={true}
                  errorMsg="필수 입력 항목입니다"
                />
              </div>
            </div>
            <div
              style={{
                marginTop: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              min-h 120px · resize vertical · char count 우하단<br />
              90% 초과 시 count color → error
            </div>
          </SubSection>
        </div>

        {/* Select */}
        <div>
          <SubSection title="Select / Dropdown">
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
              <Select
                label="제품 사이즈"
                options={[
                  { value: "m",      label: "M — 영아 (0–6개월)" },
                  { value: "l",      label: "L — 유아 (6–18개월)" },
                  { value: "xl",     label: "XL — 걸음마기 (18개월+)" },
                  { value: "custom", label: "맞춤 제작 문의", disabled: true },
                ]}
              />
              <div style={{ borderTop: "1px solid var(--color-border-light)", paddingTop: "var(--space-3)" }}>
                <Select
                  label="배송 방법 (Error)"
                  options={[
                    { value: "normal", label: "일반 배송 (2–3일)" },
                    { value: "fast",   label: "빠른 배송 (+₩3,000)" },
                    { value: "pickup", label: "방문 수령" },
                  ]}
                  error={true}
                />
              </div>
            </div>
            <div
              style={{
                marginTop: "var(--space-2)",
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--color-text-muted)",
                lineHeight: 1.7,
              }}
            >
              h 48px trigger · max-h 220px panel · 44px options<br />
              option hover: surface-warm · selected: primary-subtle
            </div>
          </SubSection>
        </div>
      </div>

      {/* Focus demo row */}
      <SubSection title="Focus-visible Ring (All Form Elements)">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            padding: "var(--space-4)",
            display: "flex",
            gap: "var(--space-5)",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {/* Checkbox focused */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
            <div
              style={{
                width: 20,
                height: 20,
                border: "2px solid var(--color-primary)",
                borderRadius: "var(--radius-sm)",
                background: "var(--color-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                outline: "2px solid var(--color-focus-ring)",
                outlineOffset: 2,
                boxShadow: "0 0 0 5px var(--color-focus-ring-soft)",
              }}
            >
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--color-text-muted)" }}>Checkbox</span>
          </div>

          {/* Radio focused */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
            <div
              style={{
                width: 20,
                height: 20,
                border: "2px solid var(--color-primary)",
                borderRadius: "9999px",
                background: "var(--color-surface)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                outline: "2px solid var(--color-focus-ring)",
                outlineOffset: 2,
                boxShadow: "0 0 0 5px var(--color-focus-ring-soft)",
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: "9999px", background: "var(--color-primary)" }} />
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--color-text-muted)" }}>Radio</span>
          </div>

          {/* Input focused */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start" }}>
            <div
              style={{
                height: 48,
                width: 200,
                border: "1px solid var(--color-primary)",
                borderRadius: "var(--radius-lg)",
                background: "var(--color-surface)",
                outline: "2px solid var(--color-focus-ring)",
                outlineOffset: 2,
                boxShadow: "0 0 0 5px var(--color-focus-ring-soft)",
                display: "flex",
                alignItems: "center",
                padding: "0 var(--space-3)",
              }}
            >
              <span style={{ fontFamily: "var(--font-kr-body)", fontSize: 14, color: "var(--color-text-muted)" }}>
                포커스 예시
              </span>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "var(--color-text-muted)" }}>Input / Textarea / Select</span>
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--color-text-muted)",
              lineHeight: 1.7,
              marginLeft: "auto",
            }}
          >
            outline: 2px solid --color-focus-ring<br />
            offset: 2px<br />
            box-shadow: 0 0 0 5px --color-focus-ring-soft
          </div>
        </div>
      </SubSection>
    </SectionWrapper>
  );
}
