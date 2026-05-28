import { SectionWrapper, SubSection } from "../SectionWrapper";

interface TypeRow {
  level: string;
  mobilePx: number;
  desktopPx: number;
  weight: number;
  fontVar: string;
  fontName: string;
  lineHeight: number;
  letterSpacing: string;
  sample: string;
}

const TYPE_SCALE: TypeRow[] = [
  { level: "Display",    mobilePx: 28, desktopPx: 40, weight: 700, fontVar: "var(--font-kr-headline)", fontName: "MaruBuri",        lineHeight: 1.3,  letterSpacing: "-0.02em", sample: "아이의 건강한 성장" },
  { level: "H1",         mobilePx: 24, desktopPx: 36, weight: 600, fontVar: "var(--font-kr-headline)", fontName: "MaruBuri",        lineHeight: 1.35, letterSpacing: "-0.01em", sample: "전문가가 만든 바디매트리스" },
  { level: "H2",         mobilePx: 20, desktopPx: 28, weight: 600, fontVar: "var(--font-kr-headline)", fontName: "MaruBuri",        lineHeight: 1.4,  letterSpacing: "0",       sample: "소아재활 전문의 개발 배경" },
  { level: "H3",         mobilePx: 18, desktopPx: 22, weight: 600, fontVar: "var(--font-kr-headline)", fontName: "MaruBuri",        lineHeight: 1.4,  letterSpacing: "0",       sample: "과학적 설계, 자연의 소재" },
  { level: "H4",         mobilePx: 16, desktopPx: 18, weight: 600, fontVar: "var(--font-kr-body)",     fontName: "Pretendard",      lineHeight: 1.5,  letterSpacing: "0",       sample: "제품 상세 정보" },
  { level: "Body",       mobilePx: 15, desktopPx: 16, weight: 400, fontVar: "var(--font-kr-body)",     fontName: "Pretendard",      lineHeight: 1.7,  letterSpacing: "0.01em",  sample: "아이의 성장과 수면 건강을 위해 정직하게 만들었습니다." },
  { level: "Body Bold",  mobilePx: 15, desktopPx: 16, weight: 600, fontVar: "var(--font-kr-body)",     fontName: "Pretendard",      lineHeight: 1.7,  letterSpacing: "0.01em",  sample: "아이의 성장과 수면 건강을 위해 정직하게 만들었습니다." },
  { level: "Small",      mobilePx: 13, desktopPx: 14, weight: 400, fontVar: "var(--font-kr-body)",     fontName: "Pretendard",      lineHeight: 1.6,  letterSpacing: "0.02em",  sample: "배송 안내 · 교환 및 반품 정책" },
  { level: "Caption",    mobilePx: 12, desktopPx: 12, weight: 400, fontVar: "var(--font-kr-body)",     fontName: "Pretendard",      lineHeight: 1.5,  letterSpacing: "0.03em",  sample: "2026.04.24 · 리뷰 24개" },
  { level: "Overline",   mobilePx: 11, desktopPx: 11, weight: 600, fontVar: "var(--font-en-display)",  fontName: "Cabinet Grotesk", lineHeight: 1.5,  letterSpacing: "0.08em",  sample: "PEDIATRIC SPECIALIST" },
];

const FONT_SPECIMENS = [
  {
    role: "KR HEADLINE",
    name: "MaruBuri SemiBold",
    fontVar: "var(--font-kr-headline)",
    weight: 600,
    sample: "아이의 안전",
    fallback: "'Noto Serif KR', serif",
    accent: "var(--color-primary)",
    note: "h1–h3. 권위와 신뢰.",
  },
  {
    role: "KR BODY",
    name: "Pretendard Regular",
    fontVar: "var(--font-kr-body)",
    weight: 400,
    sample: "따뜻한 돌봄",
    fallback: "'Apple SD Gothic Neo', 'Noto Sans KR'",
    accent: "var(--color-primary)",
    note: "h4–caption, body copy.",
  },
  {
    role: "EN DISPLAY",
    name: "Cabinet Grotesk Bold",
    fontVar: "var(--font-en-display)",
    weight: 700,
    sample: "AiBrio",
    fallback: "'Plus Jakarta Sans', sans-serif",
    accent: "var(--color-primary)",
    note: "English headers, overline, prices.",
  },
  {
    role: "EN BODY",
    name: "Plus Jakarta Sans",
    fontVar: "var(--font-en-body)",
    weight: 400,
    sample: "Body Mattress",
    fallback: "'DM Sans', system-ui",
    accent: "var(--color-primary)",
    note: "English body text blocks.",
  },
  {
    role: "MONO",
    name: "JetBrains Mono",
    fontVar: "var(--font-mono)",
    weight: 400,
    sample: "₩ 298,000",
    fallback: "'Menlo', monospace",
    accent: "var(--color-primary)",
    note: "Prices, tabular data, tokens.",
  },
];

export function TypographySection() {
  return (
    <SectionWrapper
      id="typography"
      title="Typography"
      description="MaruBuri (h1–h3) + Pretendard (body) + Cabinet Grotesk (EN display). 모바일/데스크톱 스케일 명시."
    >
      <SubSection title="Font Specimens">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "var(--space-3)",
            marginBottom: "var(--space-5)",
          }}
        >
          {FONT_SPECIMENS.map((spec) => (
            <div
              key={spec.role}
              style={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border-light)",
                borderRadius: "var(--radius-xl)",
                padding: "var(--space-4)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: spec.accent,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  marginBottom: "var(--space-1)",
                }}
              >
                {spec.role}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: "var(--space-1)",
                }}
              >
                {spec.name}
              </div>
              <div
                style={{
                  fontFamily: spec.fontVar,
                  fontWeight: spec.weight,
                  fontSize: 32,
                  lineHeight: 1.3,
                  color: "var(--color-text-primary)",
                  marginBottom: "var(--space-2)",
                }}
              >
                {spec.sample}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  lineHeight: 1.5,
                }}
              >
                {spec.fontVar}<br />
                fallback: {spec.fallback}<br />
                <span style={{ color: "var(--color-primary)" }}>↪ {spec.note}</span>
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Type Scale (desktop values)">
        <div
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-light)",
            borderRadius: "var(--radius-xl)",
            overflow: "hidden",
          }}
        >
          {TYPE_SCALE.map((row, i) => (
            <div
              key={row.level}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "var(--space-4)",
                padding: "var(--space-3) var(--space-4)",
                borderBottom:
                  i < TYPE_SCALE.length - 1
                    ? "1px solid var(--color-border-light)"
                    : "none",
              }}
            >
              {/* Level label */}
              <div
                style={{
                  width: 90,
                  minWidth: 90,
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  letterSpacing: "0.02em",
                }}
              >
                {row.level}
              </div>
              {/* Sample text */}
              <div
                style={{
                  flex: 1,
                  fontFamily: row.fontVar,
                  fontSize: row.desktopPx,
                  fontWeight: row.weight,
                  lineHeight: row.lineHeight,
                  letterSpacing: row.letterSpacing,
                  color: "var(--color-text-primary)",
                  minWidth: 0,
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  ...(row.level === "Overline" ? { textTransform: "uppercase" as const } : {}),
                }}
              >
                {row.sample}
              </div>
              {/* Meta */}
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--color-text-muted)",
                  textAlign: "right",
                  minWidth: 200,
                  lineHeight: 1.6,
                }}
              >
                {row.mobilePx}px → {row.desktopPx}px · w{row.weight}<br />
                lh {row.lineHeight} · ls {row.letterSpacing}<br />
                {row.fontName}
              </div>
            </div>
          ))}
        </div>
      </SubSection>

      <SubSection title="Typography Rules">
        <ul
          style={{
            fontFamily: "var(--font-kr-body)",
            fontSize: 13,
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            margin: 0,
            padding: "0 0 0 var(--space-3)",
          }}
        >
          {[
            "h1–h3은 항상 MaruBuri SemiBold. h4 이하는 Pretendard.",
            "KR/EN 혼합 시 별도 span 마크업 불필요. CSS 폰트 폴백이 자동 분기.",
            "영어 전용 섹션(제품명, 스펙 등): Cabinet Grotesk 헤드라인, Plus Jakarta Sans 본문.",
            "가격·수치는 Cabinet Grotesk 600, tabular-nums. 가격에 MaruBuri 사용 금지.",
            "Inter, Roboto, Arial, Montserrat, Poppins 사용 금지.",
          ].map((rule) => (
            <li key={rule} style={{ marginBottom: 4 }}>
              {rule}
            </li>
          ))}
        </ul>
      </SubSection>
    </SectionWrapper>
  );
}
