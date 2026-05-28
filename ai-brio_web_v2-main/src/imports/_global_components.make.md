# 공통 글로벌 컴포넌트

> 업로드용 Markdown 미러입니다.
> canonical source: `front_plan_draft_pack/06_wireframes/_global_components.yaml`
> Figma Make에는 이 `.md` 파일을 업로드하고, 수정은 원본 YAML에서 먼저 반영합니다.

```yaml
# _global_components.yaml
# 모든 페이지에 공통 적용되는 글로벌 컴포넌트 사양
# 각 페이지 와이어프레임은 이 파일을 참조하며 개별 오버라이드하지 않는다

## ============================================================
## 1. HEADER
## ============================================================
header:
  id: global_header
  type: global_header
  objective: "네비게이션, 문의, 브랜드 식별, 장바구니 접근"
  accessibility:
    skip_to_content:
      requirement: "header 내 첫 번째 DOM 요소"
      label: "본문으로 건너뛰기"
      behavior: "기본적으로 화면에 보이지 않음. Tab 키 첫 포커스 시에만 노출. 포커스 시 상단 고정 바 형태로 표시"
      target: "#main-content"
      contrast: "활성 시 주변 배경과 충분한 대비"
  sticky:
    enabled: true
    scroll_threshold: "100px"
    desktop:
      initial: "로고 + 내비게이션 + 아이콘 영역 전체 표시"
      shrunk: "로고 축소, 내비게이션 유지, 패딩 감소"
    mobile:
      initial: "로고 중앙 + 햄버거 + 장바구니 뱃지"
      shrunk: "로고 축소 + 장바구니 뱃지만 유지 (햄버거 아이콘은 작게 유지)"
  layout:
    desktop:
      position: "로고 좌측 | 내비게이션 중앙 | 문의 + 검색 + 장바구니 아이콘 우측"
      max_width: "1440px (desktop_l 브레이크포인트에 맞춤)"
      height_initial: "80px"
      height_shrunk: "56px"
      padding: "0 24px"
    mobile:
      position: "로고 중앙 | 문의 + 햄버거 + 장바구니 우측"
      height_initial: "56px"
      height_shrunk: "48px"
      padding: "0 16px"
  elements:
    logo:
      type: "brand_logo"
      url: "/"
      alt: "아이브리오 홈"
      desktop_width: "120px"
      mobile_width: "90px"
      interaction_states:
        hover: "opacity 0.8, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "opacity 0.6, 100ms transition"
        tap: "터치 시 홈으로 이동"
    contact_icon:
      type: "icon_button"
      icon: "message-circle"
      aria_label: "문의"
      url_mode: "section_aware"
      routing:
        dtx: "/dtx/contact"
        product: "/contact"
        landing: "/contact"
        brand: "/contact"
      desktop_only: false
      touch_target: "44x44px"
      interaction_states:
        hover: "배경색 미세 변화, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "색상 반전, 100ms transition"
        tap: "현재 섹션에 맞는 문의 페이지로 이동"
    search_icon:
      type: "icon_button"
      icon: "search"
      desktop_only: true
      aria_label: "검색"
      action: "검색 오버레이 열기"
      touch_target: "44x44px"
      interaction_states:
        hover: "배경색 미세 변화, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "색상 반전, 100ms transition"
    cart_icon:
      type: "icon_button_with_badge"
      icon: "cart"
      aria_label: "장바구니"
      url: "/cart"
      badge:
        show: "장바구니에 상품이 있을 때"
        hide: "장바구니가 비어 있을 때"
        position: "아이콘 우측 상단"
        content: "상품 수 (정수)"
        max_display: "99+ 초과 시 '99+' 표시"
      touch_target: "44x44px"
      interaction_states:
        hover: "배경색 미세 변화, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "색상 반전, 100ms transition"
        tap: "터치 시 장바구니 페이지로 이동"
        loading: "뱃지 업데이트 시 skeleton 원형 placeholder"
    hamburger:
      type: "icon_button"
      icon: "menu"
      mobile_only: true
      aria_label: "메뉴 열기"
      action: "모바일 드로어 열기"
      touch_target: "44x44px"
      interaction_states:
        hover: "배경색 미세 변화, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "색상 반전, 100ms transition"
        tap: "터치 시 드로어 슬라이드 인"
  primary_nav:
    source: "03_sitemap_ia.yaml global_header + section navigation"
    desktop_display: "DTx / 제품 / 브랜드 3개 섹션 탭 중심"
    dropdown:
      trigger: "hover (데스크톱)"
      trigger_mobile: "tap (모바일 드로어 내)"
      open_delay: "150ms (의도치 않은 호버 방지)"
      close_delay: "200ms"
      animation: "fade-in + translateY, 200ms"
    items:
      - id: dtx
        label: "DTx"
        url: "/dtx"
        children:
          - id: dtx_overview
            label: "개요"
            url: "/dtx"
          - id: dtx_torticollis
            label: "사경재활"
            url: "/dtx/torticollis"
          - id: dtx_respiratory
            label: "호흡재활"
            url: "/dtx/respiratory"
          - id: dtx_aiortho
            label: "AIOrtho 앱"
            url: "/dtx/aiortho-app"
          - id: dtx_clinical
            label: "연구·임상"
            url: "/dtx/clinical"
          - id: dtx_resources
            label: "자료실"
            url: "/dtx/resources"
          - id: dtx_contact
            label: "문의"
            url: "/dtx/contact"
      - id: product
        label: "제품"
        url: "/product"
        children:
          - id: product_landing
            label: "제품 랜딩"
            url: "/product"
          - id: product_all
            label: "전체 제품"
            url: "/product#all"
          - id: product_detail_body_mattress
            label: "아이브레인 바디매트리스"
            url: "/product/ibody-mattress"
          - id: product_detail_carry_bag
            label: "전용 휴대용 방수 가방"
            url: "/product/carry-bag"
          - id: product_support
            label: "고객지원"
            url: "/support/faq"
          - id: product_review
            label: "고객후기"
            url: "/review"
            activation_policy: "후기 5건 이상 확보 후 활성화. 미만 시 상품상세 내 리뷰 섹션으로만 운영"
      - id: brand
        label: "브랜드"
        url: "/brand/about"
        children:
          - id: company_about
            label: "회사소개"
            url: "/brand/about"
          - id: research
            label: "연구/특허"
            url: "/brand/research"
            phase: "Phase 2"
            visibility: "hidden"
            note: "Phase 1에서는 company_about 내 research_patent_summary로 흡수"
    interaction_states:
      nav_link:
        hover: "underline 표시 + 배경색 미세 변화, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "색상 반전, 100ms transition"
        tap: "터치 시 페이지 이동"
      dropdown_item:
        hover: "배경색 미세 변화, 200ms transition"
        focus: "2px solid outline, 2px offset"
        active: "색상 반전, 100ms transition"
        tap: "터치 시 페이지 이동"
      dropdown_container:
        loading: "skeleton 메뉴 항목"
  mobile_drawer:
    type: "slide_out_drawer"
    position: "우측에서 슬라이드 인"
    width: "85vw (최대 360px)"
    behavior: "전체 화면 오버레이가 아닌 패널. 배경에 dim overlay(50% 불투명) 적용"
    close:
      - "X 버튼 (우측 상단)"
      - "배경 dim 영역 터치"
      - "ESC 키"
    content:
      - "로고 (상단, 축소)"
      - "1차 내비게이션 전체 항목"
      - "하위 메뉴: 탭 시 확장 (아코디언 아님, 단일 확장)"
      - "하단: 고객센터 번호/링크"
    interaction_states:
      open: "우측에서 translateX(100%) → translateX(0), 300ms ease-out"
      close: "translateX(0) → translateX(100%), 250ms ease-in"
      backdrop: "opacity 0 → 0.5, 300ms"
      menu_item_tap: "탭 시 하위 메뉴 확장 또는 페이지 이동"
    accessibility:
      trap_focus: "드로어 열려 있는 동안 포커스 트랩"
      aria_label: "aria-label='주 메뉴'"
      role: "role='dialog'"
      close_button_aria: "aria-label='메뉴 닫기'"

## ============================================================
## 2. FOOTER
## ============================================================
footer:
  id: global_footer
  type: global_footer
  objective: "브랜드 정보, 사이트 탐색, 법적 고지, 연락처"
  layout:
    desktop:
      columns: 4
      arrangement: "브랜드 소개 | 사이트 내비게이션 | 고객센터 | 연락처"
      max_width: "1440px"
      padding: "48px 24px 32px"
    mobile:
      columns: 1
      arrangement: "단일 열 스택 (브랜드 소개 → 내비게이션 → 고객센터 → 연락처 → 저작권)"
      padding: "32px 16px 24px"
  columns:
    brand_intro:
      heading: "아이브리오"
      content_source_required: true
      note: "실제 브랜드 소개 문안 필요. AI 임의 생성 금지"
      placeholder: "브랜드 철학을 담은 짧은 소개 문구 (2~3문장)"
      logo: true
    navigation:
      heading: "사이트"
      links:
        - label: "홈"
          url: "/"
        - label: "DTx"
          url: "/dtx"
        - label: "제품"
          url: "/product"
        - label: "브랜드 소개"
          url: "/brand/about"
        - label: "고객후기"
          url: "/review"
          activation_policy: "후기 5건 이상 확보 후 활성화. 미만 시 상품상세 내 리뷰 섹션으로만 운영"
    customer_center:
      heading: "고객센터"
      links:
        - label: "사용 방법"
          url: "/support/how-to-use"
        - label: "세탁/관리"
          url: "/support/care"
        - label: "FAQ"
          url: "/support/faq"
        - label: "공지사항"
          url: "/notice"
        - label: "상품 Q&A"
          url: "/qna"
        - label: "1:1 문의"
          url: "/contact"
        - label: "기술도입·제휴 문의"
          url: "/dtx/contact"
    contact_info:
      heading: "연락처"
      content_source_required: true
      items:
        - type: "phone"
          label: "전화번호"
          content_source_required: true
          note: "실제 전화번호 필요"
        - type: "email"
          label: "이메일"
          content_source_required: true
          note: "실제 이메일 주소 필요"
        - type: "address"
          label: "주소"
          content_source_required: true
          note: "실제 사업장 주소 필요"
        - type: "business_info"
          label: "사업자 정보"
          content_source_required: true
          note: "사업자등록번호, 통신판매업 신고번호 등 법적 필수 정보"
  legal:
    links:
      - label: "이용약관"
        url: "/terms"
      - label: "개인정보처리방침"
        url: "/privacy"
  copyright:
    text: "© {year} 아이브리오. All rights reserved."
    dynamic_year: true
  interaction_states:
    links:
      hover: "underline 표시, 200ms transition"
      focus: "2px solid outline, 2px offset"
      active: "색상 반전, 100ms transition"
      tap: "터치 시 페이지 이동"
    loading: "skeleton 텍스트 라인"

## ============================================================
## 3. BREADCRUMB
## ============================================================
breadcrumb:
  id: global_breadcrumb
  type: breadcrumb
  objective: "현재 페이지 위치 표시 및 상위 페이지 탐색"
  visibility:
    rule: "depth 2 이상에서만 표시"
    hide_on:
      - "홈 (/)"
      - "PDP 직접 접근 시 (URL에 referrer 없고 depth 1인 경우)"
  format:
    separator: " > "
    template: "홈 > {Category} > {Page}"
    home_label: "홈"
    home_url: "/"
  items_source: "각 페이지 wireframe의 breadcrumb 필드에서 정의. 이 컴포넌트는 렌더링 규칙만 정의"
  seo:
    structured_data: "JSON-LD BreadcrumbList 스키마"
    example: |
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "홈", "item": "/" },
          { "@type": "ListItem", "position": 2, "name": "{Category}", "item": "/category" },
          { "@type": "ListItem", "position": 3, "name": "{Page}", "item": "/category/page" }
        ]
      }
  responsive:
    desktop:
      display: "전체 경로 표시"
      position: "페이지 타이틀 상단, 헤더 하단"
      max_width: "1440px"
      padding: "12px 24px"
    mobile:
      display: "4단계 이상 시 중간 항목 '...'로 축약"
      truncation_rule: "홈 > ... > {마지막 상위} > {현재 페이지}"
      padding: "8px 16px"
  interaction_states:
    link:
      hover: "underline 표시, 200ms transition"
      focus: "2px solid outline, 2px offset"
      active: "색상 반전, 100ms transition"
      tap: "터치 시 해당 페이지로 이동"
    current_page:
      style: "비활성 텍스트 (링크 아님)"
      aria_current: "aria-current='page'"
  accessibility:
    nav_aria_label: "aria-label='브레드크럼'"
    list_role: "role='navigation'"

## ============================================================
## 4. FLOATING CS BUTTON
## ============================================================
floating_cs:
  id: global_floating_cs
  type: floating_button
  objective: "페이지 하단에서 섹션 인지형 빠른 문의 경로 제공"
  url_mode: "section_aware"
  routing:
    dtx: "/dtx/contact"
    product: "/contact"
    landing: "/contact"
    brand: "/contact"
  note: "DTx 상세/랜딩에서는 기술도입·제휴 문의로, 그 외 섹션에서는 공산품 문의로 연결"
  position:
    horizontal: "right"
    vertical: "bottom"
    offset_from_edge: "24px (데스크톱), 16px (모바일)"
    offset_from_bottom: "24px (데스크톱), 16px (모바일)"
    stacking: "z-index 900 (헤더 1000보다 낮음)"
  visibility:
    loading_defer: "페이지 로드 완료 후 표시. non-blocking. defer 속성 또는 lazy mount"
    hide_when_footer_visible: "IntersectionObserver로 footer 감지 시 숨김 (footer와 겹침 방지)"
    hide_animation: "opacity 1 → 0, translateY 0 → 10px, 200ms ease-out"
    show_animation: "opacity 0 → 1, translateY 10px → 0, 300ms ease-out"
  layout:
    desktop:
      display: "아이콘 + '문의' 텍스트 라벨"
      height: "48px"
      padding: "0 16px"
      border_radius: "24px"
    mobile:
      display: "아이콘만 (44x44px 터치 타겟)"
      border_radius: "50%"
  interaction_states:
    idle:
      description: "기본 상태"
    hover:
      description: "데스크톱에서만"
      pattern: "그림자 증가 + 미세 확대(scale 1.05), 200ms transition"
    tap:
      description: "모바일/데스크톱 터치"
      pattern: "scale 0.95, 100ms transition 후 현재 섹션에 맞는 문의 페이지로 이동"
    focus:
      description: "키보드 포커스"
      pattern: "2px solid outline, 2px offset"
    loading:
      description: "페이지 로드 전 (deferred)"
      pattern: "버튼 미표시. 로드 완료 후 fade-in"
  accessibility:
    aria_label: "aria-label='문의'"
    role: "link"
    keyboard: "Tab으로 접근 가능, Enter/Space로 활성화"
```
