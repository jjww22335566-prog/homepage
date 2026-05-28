# 공통 디자인 토큰

> 업로드용 Markdown 미러입니다.
> canonical source: `front_plan_draft_pack/06_wireframes/_design_tokens.yaml`
> Figma Make에는 이 `.md` 파일을 업로드하고, 수정은 원본 YAML에서 먼저 반영합니다.

```yaml
# _design_tokens.yaml
# 와이어프레임 공통 디자인 토큰
# 각 와이어프레임은 이 파일의 값을 기본값으로 참조하며, 페이지별 오버라이드 가능

# D1 섹션은 DESIGN.md v1.2와 동기화됨. 변경 시 DESIGN.md도 업데이트 필요
## D1: AiBrio Design System v1.2 — Organic Warmth + Serif Authority (A+C Hybrid)
d1_design_system:
  direction: "Organic Warmth + Serif Authority (A+C Hybrid)"
  version: "1.2"
  source: "DESIGN.md"

  colors:
    primary:
      primary: "#2D6A4F"          # Sage Green — 기본 액션, 신뢰, 브랜드 아이덴티티
      primary_light: "#40916C"    # Sage Green Light — hover 상태, 보조 요소
      primary_dark: "#1B4332"     # Sage Green Dark — pressed 상태, 강조
      primary_subtle: "#E8F0EB"   # Sage Green Ghost — 배지, 태그, 미세 배경
    accent:
      accent: "#DDA15E"           # Warm Amber — CTA, 하이라이트, 프리미엄 표시
      accent_light: "#E8BD85"     # Amber Light — hover 상태
      accent_dark: "#BC8A5F"      # Amber Dark — pressed 상태
      accent_subtle: "#FDF3E4"    # Amber Ghost — 프로모션 배너, 선물 태그
    neutral:
      bg: "#FDFCF8"               # Warm White — 페이지 배경
      surface: "#FFFFFF"          # Pure White — 카드 배경, 떠 있는 요소
      surface_warm: "#F0EDE5"     # Warm Gray — 섹션 배경, 교대 행
      border: "#E2DED5"           # Warm Border — 구분선, 카드 테두리
      border_light: "#EDE9DF"     # Light Border — 미세 구분선
    text:
      text_primary: "#1A1A1A"     # Near Black — 헤드라인, 본문
      text_secondary: "#4A4A4A"   # Dark Gray — 부제, 설명
      text_muted: "#6B6B6B"       # Medium Gray — 캡션, 메타데이터, 타임스탬프
      text_inverse: "#FFFFFF"     # White — 어두운 배경 위 텍스트
      text_on_primary: "#FFFFFF"  # White on Sage — primary 위 텍스트
      text_on_accent: "#1A1A1A"   # Dark on Amber — accent 위 텍스트
    semantic:
      success: "#3C8F66"          # Success Green — 확인, 완료 상태
      warning: "#3D2E0A"          # Warning Brown — 주의, 대기 상태의 텍스트/아이콘 (WCAG AAA)
      warning_bg: "#FDF3E4"       # Warning Surface — 경고/대기 상태 배경
      error: "#C1292E"            # Alert Red — 오류, 품절, 필수 필드
      info: "#3A7CA5"             # Muted Blue — 도움말, 툴팁, 링크
    aliases:
      focus_ring: "#2D6A4F"
      focus_ring_soft: "#E8F0EB"
      button_primary_bg: "#2D6A4F"
      button_primary_bg_hover: "#1B4332"
      button_primary_bg_active: "#1B4332"
      button_accent_bg: "#BC8A5F"
      button_accent_bg_hover: "#DDA15E"
      button_accent_bg_active: "#BC8A5F"
    trust_indicators:
      kc_active: { bg: "#2D6A4F", text: "#FFFFFF" }
      kc_pending: { bg: "#E2DED5", text: "#6B6B6B" }
      doctor: { bg: "#E8F0EB", text: "#1B4332" }
      patent: { bg: "#FDF3E4", text: "#8E5A20" }

  typography:
    font_families:
      kr_headline: "'MaruBuri', 'Noto Serif KR', serif"
      kr_body: "'Pretendard', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif"
      en_display: "'Cabinet Grotesk', 'Plus Jakarta Sans', sans-serif"
      en_body: "'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif"
      mono: "'JetBrains Mono', 'Menlo', monospace"
    font_loading:
      kr_headline_source: "Naver Hangeul (MaruBuri 400;600;700)"
      kr_body_source: "CDN (Pretendard)"
      en_fonts_source: "Fontshare (Cabinet Grotesk + Plus Jakarta Sans)"
    type_scale:
      display:   { mobile: "28px", desktop: "40px", weight: 700, font: "MaruBuri",    line_height: 1.3,  letter_spacing: "-0.02em" }
      h1:        { mobile: "24px", desktop: "36px", weight: 600, font: "MaruBuri",    line_height: 1.35, letter_spacing: "-0.01em" }
      h2:        { mobile: "20px", desktop: "28px", weight: 600, font: "MaruBuri",    line_height: 1.4,  letter_spacing: "0" }
      h3:        { mobile: "18px", desktop: "22px", weight: 600, font: "MaruBuri",    line_height: 1.4,  letter_spacing: "0" }
      h4:        { mobile: "16px", desktop: "18px", weight: 600, font: "Pretendard",  line_height: 1.5,  letter_spacing: "0" }
      body:      { mobile: "15px", desktop: "16px", weight: 400, font: "Pretendard",  line_height: 1.7,  letter_spacing: "0.01em" }
      body_bold: { mobile: "15px", desktop: "16px", weight: 600, font: "Pretendard",  line_height: 1.7,  letter_spacing: "0.01em" }
      small:     { mobile: "13px", desktop: "14px", weight: 400, font: "Pretendard",  line_height: 1.6,  letter_spacing: "0.02em" }
      caption:   { mobile: "12px", desktop: "12px", weight: 400, font: "Pretendard",  line_height: 1.5,  letter_spacing: "0.03em" }
      overline:  { mobile: "11px", desktop: "11px", weight: 600, font: "Cabinet Grotesk", line_height: 1.5, letter_spacing: "0.08em" }
    rules:
      - "h1~h3은 항상 MaruBuri SemiBold. h4 이하는 Pretendard"
      - "KR/EN 혼합 시 별도 마크업 불필요, 자동 폴백"
      - "영어 전용 섹션: Cabinet Grotesk 헤드라인, Plus Jakarta Sans 본문"
      - "숫자 강조(가격, 수치): Cabinet Grotesk 600, tabular-nums. 가격에 MaruBuri 사용 불가"

  spacing:
    base_unit: "8px"
    scale:
      space_0: "0"
      space_1: "4px"     # Optical: 인라인 아이콘 갭, 타이트 배지 패딩
      space_2: "8px"     # Base: 컴팩트 요소 패딩, 리스트 항목 갭
      space_3: "16px"    # Standard: 컴포넌트 패딩, 카드 갭
      space_4: "24px"    # Comfortable: 섹션 내부 패딩
      space_5: "32px"    # Section: 관련 섹션 사이
      space_6: "48px"    # Section: 구분되는 섹션 사이
      space_7: "64px"    # Major: hero 패딩, 페이지 수준 간격
      space_8: "80px"    # Generous: 홈페이지 섹션 갭 (데스크톱)
      space_9: "96px"    # Maximum: 최상위 페이지 섹션
    section_gap:
      mobile: "40px"
      desktop: "64px"
    card_padding:
      mobile: "16px"
      desktop: "24px"
    container:
      max_width: "1200px"
      padding_mobile: "16px"
      padding_desktop: "24px"

  components:
    radius:
      xs: "2px"
      sm: "4px"
      md: "6px"
      lg: "8px"
      xl: "12px"
      "2xl": "16px"
      full: "9999px"
    shadows:
      sm: "0 1px 3px rgba(0,0,0,0.04)"
      md: "0 2px 8px rgba(0,0,0,0.06)"
      lg: "0 4px 16px rgba(0,0,0,0.1)"
      xl: "0 8px 32px rgba(0,0,0,0.12)"
    buttons:
      transition: "200ms ease background-color, color, border-color, box-shadow + 100ms ease transform"
      variants:
        primary:         { bg: "#2D6A4F",  text: "#FFFFFF", border: "none",       radius: "--radius-lg" }
        primary_hover:   { bg: "#1B4332",  text: "#FFFFFF", border: "none",       radius: "--radius-lg" }
        primary_active:  { bg: "#1B4332",  text: "#FFFFFF", border: "none",       radius: "--radius-lg" }
        secondary:       { bg: "transparent", text: "#2D6A4F", border: "1.5px solid #2D6A4F", radius: "--radius-lg" }
        accent_cta:      { bg: "#BC8A5F",  text: "#1A1A1A", border: "none",       radius: "--radius-lg" }
        accent_cta_hover: { bg: "#DDA15E", text: "#1A1A1A", border: "none",       radius: "--radius-lg" }
        accent_cta_active: { bg: "#BC8A5F", text: "#1A1A1A", border: "none",      radius: "--radius-lg" }
        ghost:           { bg: "transparent", text: "#4A4A4A", border: "none",    radius: "--radius-lg" }
        disabled:        { bg: "#E2DED5",  text: "#6B6B6B", border: "none",       radius: "--radius-lg" }
      sizes:
        large:  { height: "48px", padding: "16px 24px", weight: 500 }
        medium: { height: "40px", padding: "12px 20px", weight: 500 }
        small:  { height: "32px", padding: "8px 16px",  weight: 500 }
        icon_only: { visual: "24px", touch_target: "44px" }
    cards:
      bg: "#FFFFFF"
      border: "1px solid #EDE9DF"
      radius: "--radius-xl"
      padding_mobile: "16px"
      padding_desktop: "24px"
      shadow_elevated: "0 2px 8px rgba(0,0,0,0.06)"
      shadow_hover: "0 4px 16px rgba(0,0,0,0.1)"
      hover_transition: "200ms ease"
    inputs:
      height: "48px"
      border: "1px solid #E2DED5"
      radius: "--radius-lg"
      padding: "0 16px"
      focus_border: "keep 1px border, border-color: #2D6A4F"
      focus_ring: "0 0 0 2px #2D6A4F, 0 0 0 5px #E8F0EB"
      error_border: "2px solid #C1292E"
      font: "Pretendard 400, 15px"
    tags_badges:
      primary_tag:   { bg: "#E8F0EB", text: "#2D6A4F", radius: "--radius-sm" }
      accent_tag:    { bg: "#FDF3E4", text: "#8E5A20", radius: "--radius-sm" }
      status_active: { bg: "#2D6A4F", text: "#FFFFFF", radius: "--radius-sm" }
      status_pending: { bg: "#E2DED5", text: "#6B6B6B", radius: "--radius-sm" }
      trust_badge:   { bg: "#E8F0EB", text: "#1B4332", radius: "--radius-md" }
    accordion:
      default_bg: "transparent"
      default_border: "1px solid #EDE9DF"
      hover_bg: "#F0EDE5"
      hover_border: "1px solid #E2DED5"
      expanded_bg: "#FFFFFF"
      expanded_border: "1px solid #E2DED5"
      chevron_rotation: "90deg"
      chevron_transition: "200ms ease"
    dividers:
      standard: "1px solid #EDE9DF"
      section: "1px solid #E2DED5 (with 48px vertical margin)"
    modal_dialog:
      overlay: "rgba(0,0,0,0.5)"
      z_index: "--z-modal (2000)"
      container_bg: "--color-surface"
      container_radius: "--radius-xl (12px)"
      container_max_width: { mobile: "480px", desktop: "560px" }
      container_padding: "--space-4 (24px)"
      close_button: "44×44px icon button, top-right, --color-text-muted"
      animation_open: "--duration-normal, --ease-out, opacity 0→1, translateY 16px→0"
      animation_close: "--duration-fast, --ease-in, opacity 1→0, translateY 0→8px"
      focus_trap: "Tab cycles within, focus first interactive on open"
      aria: "role=dialog, aria-modal=true, aria-labelledby→modal title"
      mobile_variant: "bottom sheet, anchored bottom, rounded top corners, swipe-to-dismiss"
    toast_notification:
      position: "top-center, below header"
      max_width: { desktop: "400px", mobile: "calc(100% - 32px)" }
      padding: "--space-3 (16px) vertical, --space-4 (24px) horizontal"
      radius: "--radius-lg (8px)"
      shadow: "--shadow-xl"
      bg: "--color-surface"
      border_left: "4px solid (success: --color-success, error: --color-error, info: --color-info)"
      auto_dismiss: "5s (success/info), manual (error)"
      stacking: "max 3 visible, newest on top"
      animation_appear: "--duration-normal, --ease-out, opacity 0→1, translateY -8px→0"
      animation_dismiss: "--duration-fast, --ease-in, opacity 1→0"
      aria: "role=alert, aria-live=polite"
      z_index: "--z-toast (2100)"
    tabs:
      tab_bar: "border-bottom: 2px solid --color-border-light"
      tab_item: "Pretendard 500, 15px, padding 12px 16px"
      tab_active: "color: --color-primary, border-bottom: 2px solid --color-primary"
      tab_hover: "color: --color-text-primary, bg: --color-surface-warm"
      tab_disabled: "color: --color-text-muted, cursor: not-allowed"
      content_panel_padding: "--space-4 (24px) top, --space-3 (16px) sides"
      animation: "content fade-in --duration-fast, no height animation"
      mobile: "full-width tabs, scrollable if >4"
      aria: "role=tablist, role=tab with aria-selected, role=tabpanel"
    dropdown_select:
      trigger: "same as Input (§5.3) + chevron-down icon right"
      dropdown_bg: "--color-surface"
      dropdown_shadow: "--shadow-lg"
      dropdown_radius: "--radius-lg (8px)"
      option_height: "44px"
      option_padding: "0 --space-3 (16px)"
      option_hover_bg: "--color-surface-warm"
      option_selected: "bg: --color-primary-subtle, color: --color-primary-dark"
      option_disabled: "color: --color-text-muted, pointer-events: none"
      max_visible: "5 options before scroll (220px max-height)"
      animation: "--duration-fast, --ease-out, opacity + translateY(-4px→0)"
      mobile: "bottom sheet (same as modal mobile variant)"
      aria: "role=listbox, role=option with aria-selected"
    checkbox_radio:
      size: "20px × 20px"
      border: "2px solid --color-border"
      radius: { checkbox: "--radius-sm (4px)", radio: "--radius-full" }
      checked_bg: "--color-primary"
      checked_icon: "white checkmark (checkbox) / white dot 8px (radio)"
      focus_ring: "hidden control :focus-visible → custom box 0 0 0 2px --color-focus-ring, 0 0 0 5px --color-focus-ring-soft"
      label: "Pretendard 400, 15px, padding-left --space-2 (8px)"
      touch_target: "44×44px (includes label padding)"
      error_state: "border-color: --color-error"
      disabled: "opacity 0.5, cursor: not-allowed"
    textarea:
      min_height: "120px"
      border: "1px solid --color-border"
      radius: "--radius-lg (8px)"
      padding: "--space-3 (16px)"
      font: "Pretendard 400, 15px"
      resize: "vertical only"
      focus_border: "keep 1px border, border-color: --color-primary"
      focus_ring: ":focus-visible + 0 0 0 2px --color-focus-ring, 0 0 0 5px --color-focus-ring-soft"
      error_border: "2px solid --color-error"
      char_count: "--color-text-muted, right-aligned below, 13px"
      char_count_warning: "color shifts to --color-error at 90% capacity"
    breadcrumb:
      visibility: "depth 2 이상에서만 표시"
      link_default: "--color-text-muted"
      link_hover: "--color-text-primary"
      current_page: "--color-text-primary + aria-current=page"
      separator: "chevron 16px, --color-text-muted"
    inline_notice:
      warning: "bg: --color-warning-bg, text: --color-text-primary, border-left: 4px solid --color-warning"
      info: "tinted surface + info icon + body copy"
      error: "soft red surface + error icon + concise recovery action"
    empty_state:
      layout: "icon/illustration + headline + body + optional CTA"
      icon_color: "--color-text-muted"
      body_color: "--color-text-secondary"
      cta: "ghost or secondary button"
    tooltip_help:
      bg: "--color-text-primary"
      text: "--color-text-inverse"
      radius: "--radius-md (6px)"
      max_width: "240px"
      z_index: "--z-tooltip (1900)"
    stock_status:
      in_stock: "bg: --color-primary-subtle, text: --color-primary"
      low_stock: "bg: --color-warning-bg, text: --color-warning"
      sold_out: "soft red surface, text: --color-error"
    pagination:
      button_size: "40px × 40px"
      radius: "--radius-lg (8px)"
      font: "Cabinet Grotesk 500, 14px"
      default: "bg: transparent, color: --color-text-secondary"
      current: "bg: --color-primary, color: --color-text-on-primary"
      hover: "bg: --color-surface-warm"
      disabled_prev_next: "opacity 0.3"
      gap: "--space-1 (4px)"
      max_page_buttons: "7 (with ellipsis pattern)"
      mobile: "simplified: prev/next + '6/20' text"
      aria: "nav aria-label=페이지네이션, aria-current=page on active"
    quantity_selector:
      layout: "[-] [number] [+] horizontal, border: 1px solid --color-border"
      button_size: "40px × 40px"
      number_area_width: "48px, centered text"
      font: "Cabinet Grotesk 500, 16px"
      radius: "--radius-lg (8px) overall"
      minus_at_1: "disabled, opacity 0.3"
      plus_at_max: "disabled"
      touch_target: "entire control area ≥ 44px height"
      buttons: "icon-only style, no text"
    rating_stars:
      star_size: { inline: "20px", review_card: "24px", review_write: "32px" }
      filled_color: "--color-accent (#DDA15E)"
      empty_color: "--color-border (#E2DED5)"
      half_star: "clip-path or gradient fill"
      numeric_display: "Cabinet Grotesk 600, next to stars"
      review_count: "--color-text-muted, 13px, '(리뷰 N개)'"
      interactive: "hover highlights up to cursor, click to select"
      aria: "role=slider, aria-valuemin=1, aria-valuemax=5, aria-valuenow=N"
    carousel_gallery:
      main_image_ratio: { mobile: "1:1 (square)", desktop: "4:3" }
      thumbnail_size: { mobile: "64px × 64px", desktop: "80px × 80px" }
      thumbnail_gap: "--space-2 (8px)"
      thumbnail_active: "border: 2px solid --color-primary"
      thumbnail_radius: "--radius-lg (8px)"
      dot_indicators: "8px circles, --color-border empty, --color-primary active"
      swipe_threshold: "30px"
      animation: "--duration-normal, --ease-out"
      lightbox_desktop: "full-screen overlay, z-index: --z-modal, pinch-to-zoom"
      aria: "role=region, aria-label=제품 이미지 갤러리, roving tabindex on thumbnails"
    iconography:
      library: "Lucide Icons"
      stroke_width_default: "1.5px"
      stroke_width_emphasis: "2px"
      sizes: ["16px", "20px", "24px", "32px"]
      color_rule: "부모 텍스트 색상 상속"
    component_sizing:
      cta_button_height: { mobile: "48px", desktop: "48px" }
      touch_target_min: { mobile: "44x44px", desktop: null }
      input_height: { mobile: "48px", desktop: "48px" }
      header_height: { mobile: "56px", mobile_shrunk: "48px", desktop: "80px", desktop_shrunk: "56px" }
      floating_cs_button: { mobile: "56x56px", desktop: "48x48px" }
      trust_strip_item_gap: { mobile: "8px", desktop: "24px" }

  motion:
    principles:
      - "의미 있는 모션만. 장식용 애니메이션 없음"
      - "빠르고 미세하게. 200ms 기본. 300ms 이상은 전환만. 500ms 이상 없음"
      - "자연스러운 이징. ease-out 기본. entrance=ease-out, exit=ease-in"
      - "prefers-reduced-motion: reduce에서는 애니메이션과 전환을 사실상 제거"
    durations:
      instant: "100ms"   # Press, active states
      fast: "200ms"      # Hover, focus, small transitions
      normal: "300ms"    # Accordion expand, dropdown, modal enter
      slow: "400ms"      # Page transitions, major layout shifts
    easings:
      ease_out: "cubic-bezier(0.25, 0.46, 0.45, 0.94)"    # Entrance, expand
      ease_in: "cubic-bezier(0.55, 0.085, 0.68, 0.53)"     # Exit, collapse
      ease_in_out: "cubic-bezier(0.42, 0, 0.58, 1)"        # Toggle, transform
    animation_patterns:
      button_hover:         { duration: "200ms", easing: "ease-out", what: "background-color shift" }
      card_hover_desktop:   { duration: "200ms", easing: "ease-out", what: "shadow elevation" }
      accordion_expand:     { duration: "300ms", easing: "ease-out", what: "max-height, chevron rotate 90deg" }
      modal_open:           { duration: "300ms", easing: "ease-out", what: "opacity 0→1, translateY 16px→0" }
      modal_close:          { duration: "200ms", easing: "ease-in",  what: "opacity 1→0, translateY 0→8px" }
      toast_appear:         { duration: "300ms", easing: "ease-out", what: "opacity 0→1, translateY -8px→0" }
      toast_dismiss:        { duration: "200ms", easing: "ease-in",  what: "opacity 1→0" }
      skeleton_shimmer:     { duration: "1.5s",  easing: "linear (loop)", what: "background-position" }
      trust_strip_snap:     { duration: "300ms", easing: "ease-out", what: "scroll-snap-align" }
    scroll_effects_desktop:
      section_entrance: "opacity 0→1, translateY 24px→0. Intersection observer threshold 0.15"
      counter_animation: "숫자 카운트업. Intersection observer. Duration 1s"
      parallax: "사용하지 않음 (성능 + 모바일 일관성)"
    reduced_motion: "prefers-reduced-motion: reduce → animation-duration/transition-duration 0.01ms, scroll-behavior auto"

  link_styles:
    text_links:
      default: { color: "--color-primary", decoration: "underline offset 2px, --color-primary at 40% opacity" }
      hover: { color: "--color-primary-dark", decoration: "underline solid, full opacity" }
      active: { color: "--color-primary-dark", decoration: "underline solid" }
      visited: { color: "--color-primary-dark", decoration: "underline offset 2px" }
      focus: { color: "same as default", outline: "2px solid --color-focus-ring, 2px offset" }
      disabled: { color: "--color-text-muted", decoration: "none", pointer_events: "none" }
    nav_links:
      header: "no underline, hover → underline + --color-primary text"
      footer: "--color-text-secondary default, hover → --color-primary"
      breadcrumb: "--color-text-muted default, hover → --color-text-primary"
    rules:
      - "링크는 항상 색상 + 밑줄(또는 명확한 시각적 구분)로 식별 가능"
      - "본문 내 링크는 주변 텍스트와 구분 (최소 3:1 contrast ratio)"
      - "아이콘 전용 링크는 aria-label 필수"
      - "'여기', '이곳', '클릭' 등의 링크 텍스트 금지. 링크 목적이 텍스트에 포함"

  accessibility:
    color_contrast:
      normal_text_lt18: "WCAG AA ≥ 4.5:1"
      large_text_ge18_bold_or_ge24: "WCAG AA ≥ 3:1"
      ui_components: "WCAG AA ≥ 3:1"
      focus_indicators: "≥ 3:1 against adjacent colors"
    verified_ratios_on_bg:
      text_primary: "16.2:1 ✓ AAA"
      text_secondary: "8.5:1 ✓ AAA"
      text_muted: "5.1:1 ✓ AA"
      color_primary: "5.8:1 ✓ AA (normal), 7.2:1 ✓ AAA (large)"
      accent_on_bg: "2.4:1 ✗ (large text only, use amber as bg with dark text only)"
      accent_with_text_on_accent: "4.1:1 ✓ AA large text"
      accent_dark_cta_fill: "normal-size accent CTA fill은 --color-accent-dark 사용"
      error_on_bg: "5.4:1 ✓ AA"
      info_on_bg: "4.8:1 ✓ AA"
    focus_management:
      all_interactive: ":focus-visible + 2px solid outline, 2px offset, color: --color-focus-ring"
      skip_to_content: "clip hidden default, visible on focus with high-contrast bg"
      modal: "focus trap, focus first interactive on open, restore on close"
      mobile_drawer: "focus trap while open, restore on close"
      accordion: "roving tabindex on triggers"
      carousel: "roving tabindex on thumbnails"
    keyboard_navigation:
      - "Tab order follows visual reading order"
      - "Enter/Space activates buttons, links, checkboxes, radios"
      - "Escape closes modals, drawers, dropdowns"
      - "Arrow keys navigate tabs, radios, carousel thumbnails"
      - "All functionality accessible without mouse"
    screen_reader:
      - "all images have descriptive alt text"
      - "decorative images use alt=''"
      - "icon-only buttons have aria-label"
      - "dynamic content uses aria-live regions"
      - "form inputs have associated labels (not placeholder-only)"
      - "error messages linked via aria-describedby"
      - "loading states via aria-busy"
      - "page landmarks: header, nav, main, footer, aside"

  z_index_note: "z-index 레이어는 I7 섹션을 참조. D1과 I7은 동일한 값 사용"

## I1: 브레이크포인트 정의
breakpoints:
  mobile: 375    # iPhone SE ~ standard mobile
  mobile_l: 428  # iPhone Pro Max / large mobile
  tablet: 768    # iPad portrait
  desktop: 1024  # Desktop baseline
  desktop_l: 1440 # Large desktop (Cafe24 max-width container)

## I6: 제목 계층 구조
heading_hierarchy:
  h1: "페이지 타이틀 — 페이지당 1개만"
  h2: "섹션 타이틀 — 각 section.id에 대응"
  h3: "서브섹션 / 카드 제목"
  h4: "상세 항목 / 아코디언 질문"
  rule: "h1 > h2 > h3 순서를 건너뛰지 않는다. 스타일 목적으로 계층을 무시하지 않는다."

## C1: 기본 인터랙션 상태
interaction_defaults:
  loading:
    pattern: "skeleton"
    description: "이미지/콘텐츠 영역에 대해 skeleton placeholder 사용. 회색 박스 + shimmer 애니메이션"
    applies_to: ["hero", "image_gallery", "product_images", "screen_gallery", "metric_cards"]
  empty:
    description: "데이터가 없을 때 표시할 상태"
    pattern: "illustration + 안내 문구 + CTA (해당 시)"
  error:
    description: "로딩 실패 시 표시할 상태"
    pattern: "아이콘 + '다시 시도' 버튼"
  hover:
    description: "데스크톱에서만 적용"
    pattern: "opacity 변화, 그림자, 또는 미세 이동. 200ms transition"
  active:
    description: "터치/클릭 순간"
    pattern: "색상 반전 또는 press-down 효과. 100ms transition"
  focus:
    description: "키보드 포커스"
    pattern: "2px solid outline, 2px offset. 접근성 필수"
  completed:
    description: "단계 완료 상태"
    pattern: "체크마크 + 완료 스타일"
  tap:
    description: "모바일 탭 액션"
    pattern: "탭 시 확대/전환/열기"
  typing:
    description: "입력 중 상태"
    pattern: "debounced filtering 또는 실시간 피드백"
  search_empty:
    description: "검색 결과 없음"
    pattern: "검색어 포함 안내 문구 + 대체 CTA"

## 모바일 기본값
mobile_defaults:
  touch_target_min: "44x44px"
  section_spacing: "40px vertical between sections"
  cta_height: "48px minimum"
  font_scale:
    mobile_h1: "24px"
    mobile_h2: "20px"
    mobile_body: "15px"
    desktop_h1: "36px"
    desktop_h2: "28px"
    desktop_body: "16px"

## 이미지/갤러리 성능 기본값
gallery_defaults:
  loading_strategy:
    first_image: "eager"
    remaining_images: "lazy"
    decoding: "async"
    fetchpriority: "high on first image only"
  format: "WebP 우선, JPEG fallback"
  performance_rule: "LCP 후보 이미지는 1개만 high priority"

## 아코디언 접근성 기본값
accordion_accessibility_defaults:
  trigger: "button element"
  button_aria: "aria-expanded + aria-controls"
  panel_aria: "role=region + aria-labelledby + hidden when collapsed"
  keyboard: "Enter/Space toggle, Tab navigation"

## C1: 섹션 타입별 기본 인터랙션 상태 매핑
section_type_states:
  hero_visual_cta:
    loading: "skeleton — hero 이미지 영역 + 텍스트 라인"
    error: "배경색 fallback + 텍스트만 노출"
  icon_feature_row:
    loading: "3개 skeleton 카드"
  product_highlight:
    loading: "이미지 skeleton + 텍스트 라인 3개"
  product_purchase_header:
    loading: "가격/옵션 skeleton"
    error: "품절 안내 문구 (재입고 알림 CTA)"
  review_preview:
    empty: "후기가 아직 없습니다 — 곧 후기를 만나보세요"
    loading: "skeleton 카드 2개"
  review_module:
    empty: "첫 후기를 작성해주세요 CTA"
    loading: "skeleton 카드 3개"
  accordion:
    hover: "배경색 미세 변화 (전개 화살표 회전은 없음)"
  step_flow:
    active: "현재 단계 하이라이트, 완료 단계 체크마크"
  screen_grid:
    loading: "skeleton 그리드"
    empty: "화면 준비 중 안내"
  spec_table:
    loading: "테이블 skeleton"
  image_gallery:
    loading: "메인 이미지 skeleton + 썸네일 skeleton 4개"
    interaction: "스와이프(모바일), 썸네일 클릭(공통), 핀치줌(모바일), 라이트박스(데스크톱)"

## I4: 티저↔전체페이지 중복 방지 규칙
teaser_fullpage_dedup:
  rule: "티저 = 최대 2줄 카피 + CTA. 전체페이지 = 완전 콘텐츠. 문장 수준 중복 금지"
  pairs:
    - teaser: "home.brand_story_teaser"
      full: "company_about"
      teaser_max: "headline 1줄 + body 1줄 + CTA 1개"
    - teaser: "home.solution_teaser"
      full: "solution_intro"
      teaser_max: "headline 1줄 + body 1줄 + CTA 1개"
    - teaser: "home.featured_product"
      full: "product_detail_body_mattress"
      teaser_max: "핵심 특징 3개 bullet + CTA 1개"

## I5: AI 생성 금지 마커
content_source_required:
  description: "이 마커가 있는 섹션은 실제 데이터 없이 AI가 임의 콘텐츠를 생성하지 않는다"
  marker: "content_source_required: true"
  applies_to:
    - "product feature cards — 실제 스펙 필요"
    - "founder bio — 실제 이력/공개용 문안 필요"
    - "use case stories — 실제 시나리오 필요"
    - "domain cards — 실제 프로젝트명/기능명 필요"
    - "spec tables — 실제 규격/소재 데이터 필요"
    - "footer brand intro — 실제 브랜드 소개 문안 필요"
    - "footer contact info — 실제 전화번호/이메일/주소/사업자 정보 필요"

## I7: z-index 레이어링
z_index_layers:
  description: "모든 글로벌 컴포넌트와 오버레이의 z-index 단일 소스"
  layers:
    skeleton_shimmer: 1
    floating_cs: 900
    header: 1000
    header_dropdown: 1100
    mobile_drawer: 1500
    overlay_backdrop: 1800
    tooltip: 1900
    modal: 2000
    toast_notification: 2100
  rule: "임의 z-index 값 사용 금지. 이 테이블의 값만 사용"

## I8: skip-to-content 링크
skip_to_content:
  requirement: "모든 페이지의 첫 번째 탭 정지점이어야 함"
  label: "본문으로 건너뛰기"
  behavior: "기본적으로 시각적으로 숨김. Tab 키로 포커스 시에만 상단에 노출"
  target: "#main-content"
  position: "header 내 첫 번째 DOM 요소"
  implementation:
    - "clip: rect(0 0 0 0) 기본 숨김"
    - "focus 시 clip 해제, position fixed, top 0, 전체 너비 배경"
    - "고대비 배경/텍스트 색상으로 주변 콘텐츠와 구분"
  source: "_global_components.yaml → header.accessibility.skip_to_content"

## I9: trust_strip 단일 소스
trust_strip_source:
  description: "home.yaml trust_strip과 모든 신뢰 표시의 단일 소스. 이 항목 외에 trust 항목을 별도 정의하지 않는다"
  items:
    # 아이콘명은 Lucide Icons 공식 kebab-case 기준. YAML 문자열이므로 하이픈 그대로 사용.
    - id: trust_doctor
      label: "소아재활 전문의 개발 배경"
      icon: "stethoscope"
      aria_label: "소아재활 전문의가 개발했습니다"
      source: "참고자료.pdf 3, 17쪽"
    - id: trust_patent
      label: "연구·특허 기반"
      icon: "award"             # Lucide 공식. certificate는 Lucide에 없음
      content_source_required: true
      note: "실제 특허 청구항/등록번호 필요"
      aria_label: "연구와 특허를 기반으로 합니다"
      status: "pending"
      source: "참고자료.pdf 17~18쪽"
    - id: trust_design
      label: "실제 돌봄 환경을 고려한 설계"
      icon: "home"              # Lucide 공식. home_heart는 Lucide에 없음
      aria_label: "실제 돌봄 환경을 고려하여 설계되었습니다"
      source: "참고자료.pdf 15~16쪽"
    - id: trust_kc
      label: "KC 안전 인증"
      icon: "shield-check"      # Lucide 공식 kebab-case
      aria_label: "KC 안전 인증 준비 중입니다"
      status: "pending"
      status_note: "인증 획득 후 active로 전환. pending/active 듀얼 스테이트 디자인 필요"
      dual_state_design:
        pending:
          display: "KC 안전 인증 (준비 중)"
          style: "아이콘 + 텍스트에 pending 시각 표시 (예: 회조 처리 또는 배지)"
        active:
          display: "KC 안전 인증"
          style: "정상 스타일"
      source: "인증 획득 후 실제 인증 번호 필요"
  rule: "home.yaml trust_strip은 이 항목을 참조. 개별 wireframe에 trust 항목을 중복 정의하지 않음"

## I10: aria-label 요구사항
aria_label_requirements:
  description: "글로벌 컴포넌트 및 공통 요소의 aria-label 의무 규칙"
  rules:
    - target: "trust_strip 아이콘"
      requirement: "각 아이콘에 aria-label 필수 (trust_strip_source의 aria_label 값 사용)"
    - target: "아이콘 버튼 (검색, 장바구니, 햄버거, CS 등)"
      requirement: "텍스트 라벨이 없는 모든 아이콘 버튼에 aria-label 필수"
    - target: "모바일 드로어"
      requirement: "role='dialog' + aria-label='주 메뉴'"
    - target: "브레드크럼"
      requirement: "nav 요소에 aria-label='브레드크럼'"
    - target: "현재 페이지 브레드크럼 항목"
      requirement: "aria-current='page'"
    - target: "skip-to-content 링크"
      requirement: "헤더 내 첫 DOM 요소, '본문으로 건너뛰기' 텍스트 포함"
    - target: "장바구니 뱃지"
      requirement: "aria-label='장바구니' + 카운트 live region (aria-live='polite')"
    - target: "드롭다운 메뉴"
      requirement: "aria-expanded + aria-controls 속성 필수"

## I11: status 컨벤션
status_convention:
  description: "모든 pending/active 상태 항목의 일관된 표기 규칙"
  rule: "괄호 메모가 아닌 status 키를 사용하여 상태를 표시"
  format:
    pending:
      key: "status: 'pending'"
      description: "아직 준비되지 않았거나 확정 전인 항목"
    active:
      key: "status: 'active'"
      description: "확정되어 적용 가능한 항목"
  examples:
    wrong: "KC 안전 인증 (준비 중)"
    correct: |
      label: "KC 안전 인증"
      status: "pending"
  applies_to:
    - "trust_strip 항목"
    - "review 섹션 활성화"
    - "제품 인증/수치"
    - "콘텐츠 확정 상태"
```
