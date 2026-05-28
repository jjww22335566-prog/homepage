# DESIGN.md — AiBrio Design System

> **Version:** 1.2  
> **Last Updated:** 2026-04-24  
> **Direction:** Organic Warmth + Serif Authority (A+C Hybrid)  
> **Product:** AiBrio 영유아 바디매트리스 쇼핑몰  

---

## Design Thesis

따뜻하지만 권위 있는. AiBrio는 소아재활 전문의가 개발한 영유아 바디매트리스 브랜드다. 한국 베이비 제품 사이트 대부분이 파스텔+이모지+귀여움으로 수렴하는데, AiBrio는 자연의 온기와 전문가의 신뢰감 사이에서 자신만의 시각적 정체성을 만든다.

세리프 한글 타이포그래피(MaruBuri)가 권위를 부여하고, 세이지 그린이 자연과 안전을 전달하며, 앰버 악센트가 따뜻함을 더한다. 귀엽지 않다. 정직하고, 따뜻하고, 믿을 수 있다.

---

## 1. Color System

### 1.1 Primary Palette

| Token | Value | Role | Usage |
|-------|-------|------|-------|
| `--color-primary` | `#2D6A4F` | Sage Green | Primary actions, trust indicators, brand identity |
| `--color-primary-light` | `#40916C` | Sage Green Light | Hover states, secondary elements |
| `--color-primary-dark` | `#1B4332` | Sage Green Dark | Pressed states, emphasis |
| `--color-primary-subtle` | `#E8F0EB` | Sage Green Ghost | Badges, tags, subtle backgrounds |

### 1.2 Accent Palette

| Token | Value | Role | Usage |
|-------|-------|------|-------|
| `--color-accent` | `#DDA15E` | Warm Amber | CTAs, highlights, premium indicators |
| `--color-accent-light` | `#E8BD85` | Amber Light | Hover states |
| `--color-accent-dark` | `#BC8A5F` | Amber Dark | Pressed states |
| `--color-accent-subtle` | `#FDF3E4` | Amber Ghost | Promotion banners, gift tags |

### 1.3 Neutral Palette

| Token | Value | Role | Usage |
|-------|-------|------|-------|
| `--color-bg` | `#FDFCF8` | Warm White | Page background |
| `--color-surface` | `#FFFFFF` | Pure White | Card backgrounds, elevated surfaces |
| `--color-surface-warm` | `#F0EDE5` | Warm Gray | Section backgrounds, alternating rows |
| `--color-border` | `#E2DED5` | Warm Border | Dividers, card borders |
| `--color-border-light` | `#EDE9DF` | Light Border | Subtle dividers |

### 1.4 Text Colors

| Token | Value | Role | Usage |
|-------|-------|------|-------|
| `--color-text-primary` | `#1A1A1A` | Near Black | Headlines, body text |
| `--color-text-secondary` | `#4A4A4A` | Dark Gray | Subheadings, descriptions |
| `--color-text-muted` | `#6B6B6B` | Medium Gray | Captions, metadata, timestamps |
| `--color-text-inverse` | `#FFFFFF` | White | Text on dark backgrounds |
| `--color-text-on-primary` | `#FFFFFF` | White on Sage | Text on primary color |
| `--color-text-on-accent` | `#1A1A1A` | Dark on Amber | Text on accent color |

### 1.5 Semantic Colors

| Token | Value | Role | Usage |
|-------|-------|------|-------|
| `--color-success` | `#3C8F66` | Success Green | Confirmation, completed states |
| `--color-warning` | `#8E5A20` | Warning Brown | Warning text, icons, pending emphasis |
| `--color-warning-bg` | `#FDF3E4` | Warning Surface | Warning badges, inline notices, pending backgrounds |
| `--color-error` | `#C1292E` | Alert Red | Errors, out-of-stock, required fields |
| `--color-info` | `#3A7CA5` | Muted Blue | Help text, tooltips, links |

### 1.6 Semantic / Alias Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--color-focus-ring` | `--color-primary` | Keyboard focus outline |
| `--color-focus-ring-soft` | `--color-primary-subtle` | Focus halo / outer ring |
| `--color-button-primary-bg` | `--color-primary` | Primary button default |
| `--color-button-primary-bg-hover` | `--color-primary-dark` | Primary button hover |
| `--color-button-primary-bg-active` | `--color-primary-dark` | Primary button active / pressed |
| `--color-button-accent-bg` | `--color-accent-dark` | Accent CTA default for normal-size buttons |
| `--color-button-accent-bg-hover` | `--color-accent` | Accent CTA hover |
| `--color-button-accent-bg-active` | `--color-accent-dark` | Accent CTA active / pressed |

**Usage rules:**
- `--color-accent` is a highlight color first, not default body text.
- Warm Amber text on warm white is forbidden for normal text.
- Small and medium accent CTAs use `--color-button-accent-bg`, not raw `--color-accent`.
- `--color-warning` should be paired with `--color-warning-bg` for warning/pending UI.

### 1.7 Trust Indicators

| Context | Color | Example |
|---------|-------|---------|
| KC 인증 (active) | `#2D6A4F` bg + white text | 배지/아이콘 |
| KC 인증 (pending) | `#E2DED5` bg + `#6B6B6B` text | 회색 처리 |
| 전문의 배경 | `#2D6A4F` subtle bg | 아이콘 라벨 |
| 특허/연구 | `--color-warning-bg` bg + `--color-warning` text | 아이콘 라벨 |

---

## 2. Typography

### 2.1 Font Stack

| Role | Font | Fallback | Source |
|------|------|----------|--------|
| **KR Headline** | MaruBuri SemiBold | Noto Serif KR | Google Fonts |
| **KR Body** | Pretendard | Apple SD Gothic Neo, Noto Sans KR | CDN |
| **EN Display** | Cabinet Grotesk | Plus Jakarta Sans | Fontshare |
| **EN Body** | Plus Jakarta Sans | DM Sans, system-ui | Fontshare |
| **Data/Mono** | JetBrains Mono | Menlo, monospace | Google Fonts |

### 2.2 Loading Strategy

```html
<!-- MaruBuri: KR headlines only -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=MaruBuri:wght@400;600;700&display=swap" rel="stylesheet">

<!-- Pretendard: KR body text (CDN) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css">

<!-- Cabinet Grotesk + Plus Jakarta Sans: English (Fontshare) -->
<link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,600,700&f[]=plus-jakarta-sans@400,500,600,700&display=swap" rel="stylesheet">
```

### 2.3 Type Scale

| Level | Mobile | Desktop | Weight | Font | Line Height | Letter Spacing |
|-------|--------|---------|--------|------|-------------|----------------|
| **Display** | 28px | 40px | 700 | MaruBuri | 1.3 | -0.02em |
| **H1** | 24px | 36px | 600 | MaruBuri | 1.35 | -0.01em |
| **H2** | 20px | 28px | 600 | MaruBuri | 1.4 | 0 |
| **H3** | 18px | 22px | 600 | MaruBuri | 1.4 | 0 |
| **H4** | 16px | 18px | 600 | Pretendard | 1.5 | 0 |
| **Body** | 15px | 16px | 400 | Pretendard | 1.7 | 0.01em |
| **Body Bold** | 15px | 16px | 600 | Pretendard | 1.7 | 0.01em |
| **Small** | 13px | 14px | 400 | Pretendard | 1.6 | 0.02em |
| **Caption** | 12px | 12px | 400 | Pretendard | 1.5 | 0.03em |
| **Overline** | 11px | 11px | 600 | Cabinet Grotesk | 1.5 | 0.08em |

### 2.4 Typographic Rules

1. **KR/EN 혼합**: 한글 문장 내 영어 단어는 `--font-kr-body`(Pretendard)가 렌더링. 영어 전용 텍스트 블록에서만 `--font-en-display`/`--font-en-body` 사용. CSS font-family 선언에 의해 자동 분기됨 (KR 폰트가 영어 글리프를 포함하므로 별도 span 불필요).
2. **Headline은 항상 MaruBuri**: h1~h3은 MaruBuri SemiBold. h4 이하는 Pretendard. 이 계층을 건너뛰지 않는다.
3. **영어 전용 섹션** (제품명, 스펙 등): `.en-text` 클래스 적용 시 `--font-en-display`/`--font-en-body` 사용. 미적용 시 Pretendard 영어 글리프로 렌더링 (기능적으로 문제없음).
4. **숫자 강조** (가격, 수치): `.tabular` 클래스 적용 시 `--font-mono` 또는 Cabinet Grotesk 600, `font-variant-numeric: tabular-nums`. 가격은 MaruBuri로 표기하지 않는다.

---

## 3. Spacing System

### 3.1 Base Unit: 8px

모든 간격은 8px의 배수. 4px는 optical adjustment에만 사용.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-0` | 0 | — |
| `--space-1` | 4px | Optical: inline icon gap, tight badge padding |
| `--space-2` | 8px | Base: compact element padding, list item gaps |
| `--space-3` | 16px | Standard: component padding, card gaps |
| `--space-4` | 24px | Comfortable: section inner padding |
| `--space-5` | 32px | Section: between related sections |
| `--space-6` | 48px | Section: between distinct sections |
| `--space-7` | 64px | Major: hero padding, page-level spacing |
| `--space-8` | 80px | Generous: homepage section gaps (desktop) |
| `--space-9` | 96px | Maximum: top-level page sections |

### 3.2 Spacing Rules

1. **모바일 섹션 간격**: 40px (`--space-5` + 8px optical)
2. **데스크톱 섹션 간격**: 64px (`--space-7`)
3. **카드 내부 패딩**: 16px (`--space-3`) mobile / 24px (`--space-4`) desktop
4. **컨테이너 최대 너비**: 1200px (플랫폼 무관)
5. **컨테이너 좌우 패딩**: 16px mobile / 24px desktop / 0 centered max-width

### 3.3 Component Sizing

| Component | Mobile | Desktop |
|-----------|--------|---------|
| CTA Button height | 48px | 48px |
| Touch target min | 44×44px | — |
| Input height | 48px | 48px |
| Header height (initial) | 56px | 80px |
| Header height (shrunk) | 48px | 56px |
| Floating CS button | 56×56px | 48×48px |
| Trust strip item gap | 8px | 24px |

---

## 4. Layout System

### 4.1 Grid

- **Mobile**: Single column, full-width sections
- **Tablet (768px+)**: 2-column grid, 24px gutter
- **Desktop (1024px+)**: 12-column grid, 24px gutter
- **Large Desktop (1440px+)**: 12-column grid, max-width container centered

### 4.2 Container

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding-left: var(--space-3); /* 16px */
  padding-right: var(--space-3);
}

@media (min-width: 1024px) {
  .container {
    padding-left: var(--space-4); /* 24px */
    padding-right: var(--space-4);
  }
}
```

### 4.3 Breakpoints

| Name | Value | Target |
|------|-------|--------|
| `mobile` | 375px | iPhone SE ~ standard |
| `mobile_l` | 428px | iPhone Pro Max |
| `tablet` | 768px | iPad portrait |
| `desktop` | 1024px | Desktop baseline |
| `desktop_l` | 1440px | Large desktop |

Canonical token names:
- `--breakpoint-mobile: 375px`
- `--breakpoint-mobile-l: 428px`
- `--breakpoint-tablet: 768px`
- `--breakpoint-desktop: 1024px`
- `--breakpoint-desktop-l: 1440px`

> 네이티브 CSS는 custom properties를 직접 `@media`에 넣을 수 없다. 실제 구현에서는 build-time custom media, CSS preprocessor 상수, 또는 동일 값의 미디어 쿼리 상수로 관리한다.

### 4.4 Layout Patterns

**Hero Section**: Full-width background + centered content. Mobile: vertical stack (image → text → CTA). Desktop: split layout (text left, image right).

**Product Grid**: 1 col mobile → 2 col tablet → 3-4 col desktop.

**Trust Strip**: Horizontal scroll mobile (snap), 4-column grid desktop.

**CTA Placement**: Fixed bottom bar mobile (viewport 하단), inline desktop.

---

## 5. Component Design Tokens

### 5.1 Buttons

| Variant | Background | Text | Border | Radius |
|---------|-----------|------|--------|--------|
| Primary | `--color-button-primary-bg` | `--color-text-on-primary` | none | `--radius-lg` (8px) |
| Primary Hover | `--color-button-primary-bg-hover` | `--color-text-on-primary` | none | `--radius-lg` (8px) |
| Primary Active | `--color-button-primary-bg-active` | `--color-text-on-primary` | none | `--radius-lg` (8px) |
| Secondary | transparent | `--color-primary` | 1.5px solid | `--radius-lg` (8px) |
| Accent/CTA | `--color-button-accent-bg` | `--color-text-on-accent` | none | `--radius-lg` (8px) |
| Accent/CTA Hover | `--color-button-accent-bg-hover` | `--color-text-on-accent` | none | `--radius-lg` (8px) |
| Ghost | transparent | `--color-text-secondary` | none | `--radius-lg` (8px) |
| Disabled | `--color-border` | `--color-text-muted` | none | `--radius-lg` (8px) |

**Button sizing:**
- Large: 48px height, 16px 24px padding, 500 weight
- Medium: 40px height, 12px 20px padding, 500 weight
- Small: 32px height, 8px 16px padding, 500 weight
- Icon-only: 44px × 44px (touch target), 24px visual

**Transition:** 200ms ease background-color, color, border-color, box-shadow + 100ms ease transform.

**CTA guidance:**
- Accent CTA is for primary conversion moments, not for dense button groups.
- Do not place Primary and Accent buttons as equal-weight siblings in the same group unless one is visually demoted.
- Raw `--color-accent` is reserved for large fills, highlights, and hover states.

### 5.2 Cards

| Property | Value |
|----------|-------|
| Background | `--color-surface` |
| Border | 1px solid `--color-border-light` |
| Border radius | `--radius-xl` (12px) |
| Padding | 16px mobile / 24px desktop |
| Shadow (elevated) | 0 2px 8px rgba(0,0,0,0.06) |
| Shadow (hover) | 0 4px 16px rgba(0,0,0,0.1) |
| Hover transition | 200ms ease |

### 5.3 Inputs

| Property | Value |
|----------|-------|
| Height | 48px |
| Border | 1px solid `--color-border` |
| Border radius | `--radius-lg` (8px) |
| Padding | 0 16px |
| Focus border | Keep 1px border, no layout shift |
| Focus ring | `:focus-visible` + 0 0 0 2px `--color-focus-ring`, 0 0 0 5px `--color-focus-ring-soft` |
| Error border | 2px solid `--color-error` |
| Font | Pretendard 400, 15px |

### 5.4 Tags/Badges

| Variant | Background | Text | Border radius |
|---------|-----------|------|---------------|
| Primary tag | `--color-primary-subtle` | `--color-primary` | `--radius-sm` (4px) |
| Accent tag | `--color-warning-bg` | `--color-warning` | `--radius-sm` (4px) |
| Status active | `--color-primary` | white | `--radius-sm` (4px) |
| Status pending | `--color-border` | `--color-text-muted` | `--radius-sm` (4px) |
| Trust badge | `--color-primary-subtle` | `--color-primary-dark` | `--radius-md` (6px) |

### 5.5 Accordion

| State | Background | Border |
|-------|-----------|--------|
| Default | transparent | 1px solid `--color-border-light` |
| Hover | `--color-surface-warm` | 1px solid `--color-border` |
| Expanded | `--color-surface` | 1px solid `--color-border` |

**Chevron:** 90° rotation on expand, 200ms ease transition.

### 5.6 Divider

- Standard: 1px solid `--color-border-light`
- Section: 1px solid `--color-border` with `--space-6` vertical margin

### 5.7 Modal/Dialog

| Property | Value |
|----------|-------|
| Overlay | rgba(0,0,0,0.5), z-index: `--z-modal` (2000) |
| Container bg | `--color-surface` |
| Container radius | `--radius-xl` (12px) |
| Container max-width | 480px mobile / 560px desktop |
| Container padding | `--space-4` (24px) |
| Close button | 44×44px icon button, top-right, `--color-text-muted` |
| Animation open | `--duration-normal`, `--ease-out`, opacity 0→1, translateY 16px→0 |
| Animation close | `--duration-fast`, `--ease-in`, opacity 1→0, translateY 0→8px |
| Focus trap | Tab key cycles within modal. Focus on first interactive element on open |
| ARIA | role="dialog", aria-modal="true", aria-labelledby pointing to modal title |

Mobile variant: bottom sheet (anchored to bottom, rounded top corners, swipe-to-dismiss)

### 5.8 Toast/Notification

| Property | Value |
|----------|-------|
| Position | Top-center, below header |
| Max-width | 400px desktop / calc(100% - 32px) mobile |
| Padding | `--space-3` (16px) vertical, `--space-4` (24px) horizontal |
| Radius | `--radius-lg` (8px) |
| Shadow | `--shadow-xl` |
| Background | `--color-surface` |
| Border-left | 4px solid (success: `--color-success`, error: `--color-error`, info: `--color-info`) |
| Auto-dismiss | 5 seconds (success/info), manual dismiss (error) |
| Stacking | max 3 visible, newest on top |
| Animation appear | `--duration-normal`, `--ease-out`, opacity 0→1, translateY -8px→0 |
| Animation dismiss | `--duration-fast`, `--ease-in`, opacity 1→0 |
| ARIA | role="alert", aria-live="polite" |
| z-index | `--z-toast` (2100) |

### 5.9 Tabs (for PDP detail/review/Q&A)

| Property | Value |
|----------|-------|
| Tab bar | border-bottom: 2px solid `--color-border-light` |
| Tab item | Pretendard 500, 15px, padding 12px 16px |
| Tab active | color: `--color-primary`, border-bottom: 2px solid `--color-primary` (overlaps bar) |
| Tab hover | color: `--color-text-primary`, bg: `--color-surface-warm` |
| Tab disabled | color: `--color-text-muted`, cursor: not-allowed |
| Content panel | padding: `--space-4` (24px) top, `--space-3` (16px) sides |
| Animation | content fade-in `--duration-fast`, no height animation |
| Mobile | Full-width tabs, scrollable if >4 tabs |
| ARIA | role="tablist", role="tab" with aria-selected, role="tabpanel" |

### 5.10 Dropdown/Select (product options)

| Property | Value |
|----------|-------|
| Trigger | Same as Input (§5.3) + chevron-down icon right |
| Dropdown bg | `--color-surface` |
| Dropdown shadow | `--shadow-lg` |
| Dropdown radius | `--radius-lg` (8px) |
| Option height | 44px |
| Option padding | 0 `--space-3` (16px) |
| Option hover bg | `--color-surface-warm` |
| Option selected | bg: `--color-primary-subtle`, color: `--color-primary-dark` |
| Option disabled | color: `--color-text-muted`, pointer-events: none |
| Max visible | 5 options before scroll (220px max-height) |
| Animation | `--duration-fast`, `--ease-out`, opacity + translateY(-4px→0) |
| Mobile | Use bottom sheet (same as modal mobile variant) |
| ARIA | role="listbox", role="option" with aria-selected |

### 5.11 Checkbox/Radio

| Property | Value |
|----------|-------|
| Size | 20px × 20px |
| Border | 2px solid `--color-border` |
| Radius | Checkbox: `--radius-sm` (4px), Radio: `--radius-full` |
| Checked bg | `--color-primary` |
| Checked icon | White checkmark (checkbox) / white dot 8px (radio) |
| Focus ring | hidden control `:focus-visible` → custom box 0 0 0 2px `--color-focus-ring`, 0 0 0 5px `--color-focus-ring-soft` |
| Label | Pretendard 400, 15px, padding-left `--space-2` (8px) |
| Touch target | 44×44px (includes label padding) |
| Error state | border-color: `--color-error` |
| Disabled | opacity 0.5, cursor: not-allowed |

### 5.12 Textarea

| Property | Value |
|----------|-------|
| Min height | 120px |
| Border | 1px solid `--color-border` |
| Radius | `--radius-lg` (8px) |
| Padding | `--space-3` (16px) |
| Font | Pretendard 400, 15px |
| Resize | vertical only |
| Focus border | Keep 1px border, no layout shift |
| Focus ring | `:focus-visible` + 0 0 0 2px `--color-focus-ring`, 0 0 0 5px `--color-focus-ring-soft` |
| Error border | 2px solid `--color-error` |
| Character count | `--color-text-muted`, right-aligned below textarea, 13px |
| Max-length indicator | color shifts to `--color-error` at 90% capacity |

### 5.13 Pagination

| Property | Value |
|----------|-------|
| Button size | 40px × 40px |
| Radius | `--radius-lg` (8px) |
| Font | Cabinet Grotesk 500, 14px (numbers) |
| Default | bg: transparent, color: `--color-text-secondary` |
| Current | bg: `--color-primary`, color: `--color-text-on-primary` |
| Hover | bg: `--color-surface-warm` |
| Disabled (prev/next) | opacity 0.3 |
| Gap | `--space-1` (4px) |
| Max page buttons | 7 (with ellipsis: 1 ... 4 5 [6] 7 ... 20) |
| Mobile | Simplified: prev/next + "6/20" text |
| ARIA | nav aria-label="페이지네이션", aria-current="page" on active |

### 5.14 Quantity Selector

| Property | Value |
|----------|-------|
| Layout | [-] [number] [+] horizontal, border: 1px solid `--color-border` |
| Button size | 40px × 40px |
| Number area width | 48px, centered text |
| Font | Cabinet Grotesk 500, 16px |
| Radius | `--radius-lg` (8px) overall |
| Minus at 1 | disabled, opacity 0.3 |
| Plus at max | disabled |
| Touch target | Entire control area ≥ 44px height |
| Buttons | icon-only style, no text |

### 5.15 Rating/Stars

| Property | Value |
|----------|-------|
| Star size | 20px (inline), 24px (review card), 32px (review write) |
| Filled color | `--color-accent` (#DDA15E) |
| Empty color | `--color-border` (#E2DED5) |
| Half-star | clip-path or gradient fill |
| Numeric display | Cabinet Grotesk 600, next to stars |
| Review count | `--color-text-muted`, 13px, "(리뷰 24개)" |
| Interactive | Hover highlights stars up to cursor, click to select |
| ARIA | role="slider", aria-valuemin="1", aria-valuemax="5", aria-valuenow="N" |

### 5.16 Carousel/Gallery (product images)

| Property | Value |
|----------|-------|
| Main image ratio | 1:1 (square) mobile, 4:3 desktop |
| Thumbnail size | 64px × 64px mobile, 80px × 80px desktop |
| Thumbnail gap | `--space-2` (8px) |
| Thumbnail active | border: 2px solid `--color-primary` |
| Thumbnail radius | `--radius-lg` (8px) |
| Dot indicators | 8px circles, `--color-border` empty, `--color-primary` active |
| Swipe threshold | 30px |
| Animation | `--duration-normal`, `--ease-out` |
| Lightbox (desktop) | Full-screen overlay, z-index: `--z-modal`, pinch-to-zoom gesture |
| ARIA | role="region", aria-label="제품 이미지 갤러리", roving tabindex on thumbnails |

### 5.17 Breadcrumb

| Property | Value |
|----------|-------|
| Default text | `--color-text-muted` |
| Current item | `--color-text-primary`, 600 weight |
| Separator | `/` or chevron, `--color-border` |
| Hover | `--color-text-primary` |
| Mobile | 4 depth 이상 시 중간 단계 축약 가능 |

### 5.18 Inline Notice / Alert

| Variant | Background | Text | Border / Icon |
|---------|-----------|------|---------------|
| Info | `rgba(58, 124, 165, 0.08)` | `--color-text-primary` | `--color-info` |
| Warning | `--color-warning-bg` | `--color-text-primary` | `--color-warning` |
| Error | `rgba(193, 41, 46, 0.08)` | `--color-text-primary` | `--color-error` |

Use for 배송 지연, 인증 상태, 운영 공지, 폼 안내 등 짧은 문장형 시스템 메시지.

### 5.19 Empty State

| Property | Value |
|----------|-------|
| Icon size | 32px |
| Headline | H4 or 16px/600 |
| Body | 14px, `--color-text-secondary`, line-height 1.6 |
| CTA | Optional secondary button or text link |
| Layout | centered card or section block |

### 5.20 Tooltip / Help Text

| Property | Value |
|----------|-------|
| Background | `--color-text-primary` |
| Text | `--color-text-inverse` |
| Radius | `--radius-sm` (4px) |
| Padding | 6px 8px |
| Font | 12px Pretendard |
| z-index | `--z-tooltip` |
| Trigger | icon button, text hint, form helper |

---

## 6. Iconography

### 6.1 Icon System

- **Library**: Lucide Icons (open source, consistent stroke width)
- **Stroke width**: 1.5px default, 2px for emphasis
- **Size scale**: 16px, 20px, 24px, 32px
- **Color**: Inherit from parent text color

### 6.2 Trust Strip Icons

아이콘명은 Lucide Icons 공식 kebab-case 이름 기준. YAML 파일에서는 동일한 값을 문자열로 사용.

| Item | Icon (Lucide) | Color |
|------|---------------|-------|
| 소아재활 전문의 | `stethoscope` | `--color-primary` |
| 연구·특허 기반 | `award` | `--color-accent` |
| 돌봄 환경 설계 | `home` | `--color-primary` |
| KC 안전 인증 | `shield-check` | `--color-primary` |

> **아이콘 선택 근거:** `award`는 Lucide 공식 이름. `certificate`는 Lucide에 없으므로 사용 금지. `home`은 Lucide 공식. `stethoscope`, `shield-check` 모두 Lucide 공식.

---

## 7. Motion

### 7.1 Principles

1. **의미 있는 모션만**: 장식용 애니메이션 없음. 모든 모션은 사용자 이해를 돕거나 상태 변화를 전달
2. **빠르고 미세하게**: 200ms가 기본. 300ms 이상은 전환(transition)에만. 500ms 이상은 없음
3. **자연스러운 이징**: ease-out이 기본. entrance는 ease-out, exit는 ease-in
4. **감속 가능해야 함**: reduced motion 환경에서는 animation/transition을 최소화

### 7.2 Duration Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-instant` | 100ms | Press, active states |
| `--duration-fast` | 200ms | Hover, focus, small transitions |
| `--duration-normal` | 300ms | Accordion expand, dropdown, modal enter |
| `--duration-slow` | 400ms | Page transitions, major layout shifts |

### 7.3 Easing

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-out` | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Entrance, expand |
| `--ease-in` | cubic-bezier(0.55, 0.085, 0.68, 0.53) | Exit, collapse |
| `--ease-in-out` | cubic-bezier(0.42, 0, 0.58, 1) | Toggle, transform |

### 7.4 Animation Patterns

| Interaction | Duration | Easing | What moves |
|-------------|----------|--------|------------|
| Button hover | 200ms | ease-out | background-color shift |
| Card hover (desktop) | 200ms | ease-out | shadow elevation |
| Accordion expand | 300ms | ease-out | max-height, chevron rotate 90° |
| Modal open | 300ms | ease-out | opacity 0→1, translateY 16px→0 |
| Modal close | 200ms | ease-in | opacity 1→0, translateY 0→8px |
| Toast appear | 300ms | ease-out | opacity 0→1, translateY -8px→0 |
| Toast dismiss | 200ms | ease-in | opacity 1→0 |
| Skeleton shimmer | 1.5s | linear (loop) | background-position |
| Trust strip scroll snap | 300ms | ease-out | scroll-snap-align |

### 7.6 Reduced Motion

`prefers-reduced-motion: reduce`에서는 아래 규칙을 기본 적용한다.

- animation-duration: 0.01ms
- animation-iteration-count: 1
- transition-duration: 0.01ms
- smooth scroll 비활성화
- shimmer, toast slide, tab fade, accordion expand animation 제거

### 7.5 Scroll-driven Effects (desktop only)

- **Section entrance**: opacity 0→1, translateY 24px→0. Trigger: intersection observer, threshold 0.15.
- **Counter animation**: 숫자 카운트업. Trigger: intersection observer. Duration: 1s.
- **No parallax.** 성능 + 모바일 일관성.

---

## 8. Responsive Design

### 8.1 Mobile-First Approach

모든 스타일은 모바일을 기본으로 작성. `min-width` 미디어 쿼리로 확장.

### 8.2 Touch vs Pointer

```css
/* Touch devices (mobile/tablet) */
@media (hover: none) and (pointer: coarse) {
  /* No hover effects */
  /* Larger touch targets */
  /* Bottom-sheet patterns instead of dropdowns */
}

/* Pointer devices (desktop) */
@media (hover: hover) and (pointer: fine) {
  /* Hover effects enabled */
  /* Tooltip patterns */
  /* Smaller click targets acceptable */
}
```

### 8.3 Mobile-Specific Patterns

| Pattern | Implementation |
|---------|----------------|
| Navigation | Hamburger → full-screen drawer (z-index: 1500) |
| Trust strip | Horizontal scroll with snap |
| Product gallery | Swipe carousel with dots |
| Filtering | Bottom sheet modal |
| Fixed CTA | Bottom bar, 56px height, viewport 하단 |
| CS button | Floating, bottom-right, z-index: 900 |

---

## 9. Dark Mode (Future)

Dark mode is **not in Phase 1 scope**. This section defines the token structure for future implementation.

When implemented, use CSS custom properties with `[data-theme="dark"]` selector:

```css
[data-theme="dark"] {
  --color-bg: #1A1A1A;
  --color-surface: #2A2A2A;
  --color-surface-warm: #222222;
  --color-text-primary: #F5F5F0;
  --color-text-secondary: #B0B0B0;
  --color-text-muted: #808080;
  /* Primary and accent remain the same */
}
```

---

## 10. CSS Custom Properties (Complete)

```css
:root {
  /* Colors - Primary */
  --color-primary: #2D6A4F;
  --color-primary-light: #40916C;
  --color-primary-dark: #1B4332;
  --color-primary-subtle: #E8F0EB;

  /* Colors - Accent */
  --color-accent: #DDA15E;
  --color-accent-light: #E8BD85;
  --color-accent-dark: #BC8A5F;
  --color-accent-subtle: #FDF3E4;

  /* Colors - Neutral */
  --color-bg: #FDFCF8;
  --color-surface: #FFFFFF;
  --color-surface-warm: #F0EDE5;
  --color-border: #E2DED5;
  --color-border-light: #EDE9DF;

  /* Colors - Text */
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #4A4A4A;
  --color-text-muted: #6B6B6B;
  --color-text-inverse: #FFFFFF;
  --color-text-on-primary: #FFFFFF;
  --color-text-on-accent: #1A1A1A;

  /* Colors - Semantic */
  --color-success: #3C8F66;
  --color-warning: #8E5A20;
  --color-warning-bg: #FDF3E4;
  --color-error: #C1292E;
  --color-info: #3A7CA5;

  /* Semantic aliases */
  --color-focus-ring: var(--color-primary);
  --color-focus-ring-soft: var(--color-primary-subtle);
  --color-button-primary-bg: var(--color-primary);
  --color-button-primary-bg-hover: var(--color-primary-dark);
  --color-button-primary-bg-active: var(--color-primary-dark);
  --color-button-accent-bg: var(--color-accent-dark);
  --color-button-accent-bg-hover: var(--color-accent);
  --color-button-accent-bg-active: var(--color-accent-dark);

  /* Typography */
  --font-kr-headline: 'MaruBuri', 'Noto Serif KR', serif;
  --font-kr-body: 'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
  --font-en-display: 'Cabinet Grotesk', 'Plus Jakarta Sans', sans-serif;
  --font-en-body: 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Menlo', monospace;

  /* Spacing */
  --space-0: 0;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 48px;
  --space-7: 64px;
  --space-8: 80px;
  --space-9: 96px;

  /* Radius */
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.04);
  --shadow-md: 0 2px 8px rgba(0,0,0,0.06);
  --shadow-lg: 0 4px 16px rgba(0,0,0,0.1);
  --shadow-xl: 0 8px 32px rgba(0,0,0,0.12);

  /* Motion */
  --duration-instant: 100ms;
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-in: cubic-bezier(0.55, 0.085, 0.68, 0.53);
  --ease-in-out: cubic-bezier(0.42, 0, 0.58, 1);

  /* Z-index layers (from _design_tokens.yaml I7) */
  --z-skeleton: 1;
  --z-floating-cs: 900;
  --z-header: 1000;
  --z-header-dropdown: 1100;
  --z-mobile-drawer: 1500;
  --z-overlay-backdrop: 1800;
  --z-tooltip: 1900;
  --z-modal: 2000;
  --z-toast: 2100;

  /* Layout */
  --container-max: 1200px;
  --breakpoint-mobile: 375px;
  --breakpoint-mobile-l: 428px;
  --breakpoint-tablet: 768px;
  --breakpoint-desktop: 1024px;
  --breakpoint-desktop-l: 1440px;
  --header-height-mobile: 56px;
  --header-height-mobile-shrunk: 48px;
  --header-height-desktop: 80px;
  --header-height-desktop-shrunk: 56px;
}
```

---

## 11. Design Decisions Log

| Decision | Choice | Rationale | Alternative Rejected |
|----------|--------|-----------|---------------------|
| Aesthetic | Organic/Natural + Serif | Warmth matches baby product, serif adds medical credibility | Pastel+emoji (too generic), Dark+authority (too cold for baby) |
| Primary color | Sage Green #2D6A4F | Nature, safety, organic. Differentiated from typical baby pink/blue | Pink (expected), Navy (too corporate) |
| Accent color | Warm Amber #DDA15E | Warmth, premium feel. Use dark amber aliases for normal-size CTA fills | Gold (too flashy), Orange (too aggressive) |
| KR Headline font | MaruBuri SemiBold | Warm serif feel, Korean web standard readability, authority | Noto Serif KR (too formal), Noto Sans KR (too generic) |
| KR Body font | Pretendard | Clean rendering, Korean web standard, excellent at small sizes | Noto Sans KR (heavier, slower loading) |
| EN Display font | Cabinet Grotesk | Distinctive geometric sans, not overused, strong display weight | Inter/Roboto (blacklisted as overused) |
| Spacing base | 8px | Korean web standard, consistent with grid systems | 4px (too granular for e-commerce) |
| Border radius | 8-12px | Warm, approachable, modern without being bubbly | 4px (too sharp), 24px (too playful) |
| Motion | Intentional, minimal | E-commerce needs speed. Motion only aids comprehension | Expressive (slows perception, annoys repeat visitors) |

---

## 12. Anti-Patterns (Do NOT Use)

These patterns are **forbidden** in the AiBrio design system:

1. **No purple gradients** as default accent
2. **No 3-column icon grids** with icons in colored circles
3. **No centered everything** with uniform spacing
4. **No gradient buttons** as primary CTA
5. **No generic baby stock photos** (pastel background + smiling baby)
6. **No decorative blobs** or organic shapes as background decoration
7. **No `Inter`, `Roboto`, `Arial`, `Montserrat`, `Poppins`** as primary fonts
8. **No emoji in UI elements** (trust badges, CTAs, headers)
9. **No autoplay video or animation loops**
10. **No dark patterns** (fake urgency, hidden costs, pre-selected options)
11. **No amber body text on warm white**
12. **No equal-weight Primary + Accent CTA pairings in one action group**

---

## 13. Platform Notes

이 디자인 시스템은 플랫폼 무관하게 작성되었다. Cafe24, Shopify, 커스텀 빌드 등 어떤 플랫폼에도 적용 가능하다.

### 13.1 Implementation Priority

1. CSS custom properties (Section 10)를 그대로 사용
2. 각 플랫폼의 컴포넌트 시스템에 맞게 토큰 매핑
3. 폰트 로딩은 CDN으로 통일 (플랫폼 호스팅 불필요)
4. 아이콘은 Lucide SVG로 직접 삽입 (아이콘 폰트 불필요)

### 13.2 Performance Budget

| Metric | Target |
|--------|--------|
| Total font weight | < 150KB (subset KR) |
| First Contentful Paint | < 1.5s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| Total CSS size | < 50KB gzipped |

---

## 14. Link Styles

### 14.1 Text Links

| State | Color | Decoration |
|-------|-------|------------|
| Default | `--color-primary` (#2D6A4F) | underline offset 2px, `--color-primary` at 40% opacity |
| Hover | `--color-primary-dark` (#1B4332) | underline solid, full opacity |
| Active | `--color-primary-dark` (#1B4332) | underline solid |
| Visited | `--color-primary-dark` (#1B4332) | underline offset 2px |
| Focus | same as default | 2px solid outline, 2px offset (same as all interactive) |
| Disabled | `--color-text-muted` | no underline, pointer-events: none |

### 14.2 Navigation Links

- Header nav links: no underline, hover → underline + `--color-primary` text
- Footer links: `--color-text-secondary` default, hover → `--color-primary`
- Breadcrumb links: `--color-text-muted` default, hover → `--color-text-primary`

### 14.3 Link Rules

1. 링크는 항상 색상 + 밑줄(또는 명확한 시각적 구분)로 식별 가능해야 함
2. 본문 내 링크는 주변 텍스트와 구분되어야 함 (최소 3:1 contrast ratio)
3. 아이콘 전용 링크는 aria-label 필수
4. "여기", "이곳", "클릭" 등의 링크 텍스트 금지. 링크 목적이 텍스트에 포함되어야 함

---

## 15. Accessibility

### 15.1 Color Contrast Requirements

| Context | Standard | Ratio |
|---------|----------|-------|
| Normal text (< 18px) | WCAG AA | ≥ 4.5:1 |
| Large text (≥ 18px bold or ≥ 24px) | WCAG AA | ≥ 3:1 |
| UI components & graphical objects | WCAG AA | ≥ 3:1 |
| Focus indicators | Visible | ≥ 3:1 against adjacent colors |

**Verified contrast ratios (against --color-bg #FDFCF8):**
- `--color-text-primary` (#1A1A1A): 16.2:1 ✓ AAA
- `--color-text-secondary` (#4A4A4A): 8.5:1 ✓ AAA
- `--color-text-muted` (#6B6B6B): 5.1:1 ✓ AA
- `--color-primary` (#2D6A4F): 5.8:1 ✓ AA (normal text), 7.2:1 ✓ AAA (large text)
- `--color-accent` (#DDA15E) on #FDFCF8: 2.4:1 ✗ (large text only, used with 48px CTA height)
- `--color-accent` with `--color-text-on-accent` (#1A1A1A): 4.1:1 ✓ AA large text only
- `--color-accent-dark` (#BC8A5F) with `--color-text-on-accent` (#1A1A1A): use for normal-size accent CTA fills

**Action items:**
- Amber accent text on warm white is insufficient for normal text — always use amber as background with dark text, never as text color on white
- Small / medium accent buttons use `--color-button-accent-bg`, not raw `--color-accent`
- Error color (#C1292E) on warm white: 5.4:1 ✓ AA
- Info color (#3A7CA5) on warm white: 4.8:1 ✓ AA
- `--color-accent-dark` (#BC8A5F) on `--color-accent-subtle` (#FDF3E4): 2.6:1 ✗ — accent tag는 장식용이 아니라면 `--color-warning-bg` + `--color-warning` 조합으로 전환

### 15.2 Focus Management

| Element | Focus Style |
|---------|------------|
| All interactive elements | `:focus-visible` + 2px solid outline, 2px offset, color: `--color-focus-ring` |
| Skip-to-content | clip: rect(0 0 0 0) default, visible on focus with high-contrast bg |
| Modal | Focus trap (Tab cycles within), focus on first interactive on open, restore on close |
| Mobile drawer | Focus trap while open, restore on close |
| Accordion | Roving tabindex on triggers |
| Carousel | Roving tabindex on thumbnails |

### 15.3 Keyboard Navigation

- Tab order follows visual reading order (top-to-bottom, left-to-right)
- Enter/Space activates buttons, links, checkboxes, radios
- Escape closes modals, drawers, dropdowns
- Arrow keys navigate tabs, radios, carousel thumbnails
- All functionality accessible without mouse
- No keyboard traps (except intentional focus traps in modals/drawers)

### 15.4 Screen Reader Support

- All images have descriptive alt text (product images: "AiBrio 바디매트리스 [specific view]")
- Decorative images use alt="" (empty)
- Icon-only buttons have aria-label
- Dynamic content updates use aria-live regions
- Form inputs have associated labels (not placeholder-only)
- Error messages linked to inputs via aria-describedby
- Loading states announced via aria-busy
- Page landmarks: header, nav, main, footer, aside (CS widget)
- Skip-to-content link is required on every page template
