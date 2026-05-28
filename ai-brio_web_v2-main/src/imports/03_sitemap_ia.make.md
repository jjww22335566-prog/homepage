# 사이트맵 / IA

> 업로드용 Markdown 미러입니다.
> canonical source: `03_sitemap_ia.yaml`
> Figma Make에는 이 `.md` 파일을 업로드하고, 수정은 원본 YAML에서 먼저 반영합니다.

```yaml
site:
  version: "v2.3.1"
  changelog:
    - "v2.0: 대표자 피드백 반영 — 쇼핑몰 중심 → 브랜드 포털 + 투트랙 독립 섹션으로 전면 재구조화"
    - "v2.1 (2026-04-29): Brand architecture 3-tier 확정, /evidence 단일 허브 신설"
    - "v2.1: /product → /products 복수형 변경, /dtx/clinical → /evidence/clinical 이동"
    - "v2.1.2 (2026-04-30): Contact 단일 허브 확정, /partners와 /dtx/contact는 /contact topic redirect로 전환"
    - "v2.2 (2026-05-01): Slim IA 확정. 글로벌 헤더 고정, DTx 자료실 비노출, Evidence 3그룹 축소, 랜딩/회사소개 역할 재분리"
    - "v2.3 (2026-05-14): 클릭 의존을 줄이기 위해 랜딩을 빠른 분기판에서 스크롤 내러티브로 전환"
    - "v2.3.1 (2026-05-17): DTx·제품·Evidence 세부 URL을 독립 상세 페이지가 아니라 canonical 섹션 앵커 alias로 운영"
  positioning: "얇은 브랜드 포털 + 스크롤 내러티브 진입 구조 (DTx | 제품 | Evidence)"
  principle:
    - "랜딩은 DTx·제품·Evidence를 선택하게 하는 분기판이 아니라, 핵심 정보를 한 흐름으로 먼저 읽히는 스크롤 내러티브로 둔다"
    - "회사소개는 설립 배경·대표자/임상 배경·브랜드 운영 원칙을 설명하는 신뢰 서사 페이지로 둔다"
    - "DTx는 기술 방향과 현재 상태만 소개하고, 근거·안전 상세는 /evidence로 보낸다"
    - "공산품은 구매 전 확인과 쇼핑몰 연결 중심으로 두고 DTx 설명을 끌어오지 않는다"
    - "Evidence는 연구·특허, 임상·인증, 안전·표현의 3그룹만 유지한다"
    - "DTx 자료실(Resources)은 Phase 1에서 독립 상세 페이지가 아니라 /dtx#dtx-resources 앵커 alias로 운영하고, 자료 요청은 /contact topic으로 처리한다"
    - "DTx·제품·Evidence 세부 URL은 기존 외부 링크 호환을 위한 route alias이며 canonical URL은 각 섹션 랜딩이다"
    - "모든 내부 페이지의 최상단 글로벌 헤더는 고정한다. 하위 선택지는 빠른 이동 보조 장치이며 핵심 콘텐츠를 숨기는 탭으로 쓰지 않는다"
    - "의료기기법을 준수하여 DTx 영역의 효능·치료 단정 표현을 금지한다"
    - "Phase 1 문의 정책: /contact 단일 허브 + topic query prefill. 별도 문의 페이지를 만들지 않는다"

navigation:
  global_header:
    description: >-
      Phase 1의 모든 내부 페이지에서 동일한 글로벌 헤더를 사용한다.
      제품·지원·문의 페이지로 이동해도 최상단 메뉴는 바뀌지 않는다.
      섹션별 선택지는 필요할 때만 빠른 이동 보조 장치로 제공하며,
      핵심 정보를 보기 위한 필수 클릭 경로로 만들지 않는다.
    policy:
      main_menu: "DTx · 제품 · Evidence · 회사소개 · Contact"
      right_area: "Store"
      cart_visible: false
      store_target: "Cafe24 또는 shop.aibrio.net"
      contact_behavior: >-
        Contact는 항상 /contact로 진입한다. /contact?topic=...은 상단 네비를
        바꾸지 않고 본문 문의 유형, SLA, 메일 제목만 바꾼다.
    items:
      - id: logo
        label: "AiBrio"
        url: "/"
        type: "logo"
      - id: nav_dtx
        label: "DTx"
        url: "/dtx"
        type: "global_tab"
      - id: nav_product
        label: "제품"
        url: "/products"
        type: "global_tab"
      - id: nav_evidence
        label: "Evidence"
        url: "/evidence"
        type: "global_tab"
      - id: nav_brand
        label: "회사소개"
        url: "/brand/about"
        type: "global_tab"
      - id: nav_contact
        label: "Contact"
        url: "/contact"
        type: "global_tab"
      - id: nav_store
        label: "Store"
        url: "/products"
        type: "utility_cta"
        note: "Phase 1에서는 제품 게이트웨이를 거쳐 Cafe24 또는 shop.aibrio.net으로 연결한다"

  sections:
    landing:
      description: "스크롤 내러티브 랜딩. AiBrio 한 문장 정의 후 DTx·제품·Evidence·문의 경로를 한 흐름으로 먼저 보여준다."
      url: "/"
      page_type: "landing"
      wireframe: "06_wireframes/home.yaml"
      header_context: "global"
      sub_nav: none
      page_role:
        question: "여기가 무엇을 하는 곳인가?"
        answer: "소아재활 문제를 DTx와 제품으로 풀어가는 브랜드이며, 주요 정보를 스크롤만으로 먼저 이해하게 한다."
      content_order:
        - "Hero: AiBrio 한 문장 정의"
        - "Problem context: 왜 DTx와 제품을 함께 다루는지"
        - "DTx summary: 사경재활 / 호흡재활 / AIOrtho 현재 상태"
        - "Product summary: 아이브레인 바디매트리스(전용 휴대용 방수 가방 포함 안내) / 구매 전 확인"
        - "Evidence summary: 연구·특허 / 임상·인증 / 안전·표현"
        - "Trust strip: 전문의 배경 / 연구 중 / 안전 우선"
        - "Current scope: 공개 가능 범위와 개발 상태"
        - "Support/contact routes: 제품 문의 / DTx 제휴 / Evidence 자료 알림"
      exclude:
        - "탭을 눌러야만 다음 주요 내용을 볼 수 있는 구조"
        - "대표자 서사 상세"
        - "연구·특허·임상 상세"

    dtx:
      description: "DTx 섹션. 개발 중인 디지털 치료기기의 방향과 현재 상태만 짧게 안내한다."
      url_prefix: "/dtx"
      header_context: "global"
      sub_nav:
        mode: "optional_quick_jump"
        note: "하위 상세 URL은 route alias이고, 서브네비는 `/dtx` 본문 앵커로 이동한다. AIOrtho는 사경재활 섹션 내부 하위 앵커로 둔다."
        items:
          - id: dtx_overview
            label: "개요"
            url: "/dtx#dtx-overview"
          - id: dtx_torticollis
            label: "사경재활"
            url: "/dtx#dtx-torticollis"
          - id: dtx_respiratory
            label: "호흡재활"
            url: "/dtx#dtx-respiratory"
          - id: dtx_evidence
            label: "연구·임상"
            url: "/dtx#dtx-evidence"
          - id: dtx_resources
            label: "자료실·문의"
            url: "/dtx#dtx-resources"
      pages:
        - id: dtx_landing
          label: "DTx 개요"
          url: "/dtx"
          page_type: "section_landing"
          wireframe: "06_wireframes/dtx_landing.yaml"
          note: "사경재활·호흡재활·AIOrtho의 현재 상태, Evidence bridge, 문의 CTA를 본문 스크롤로 먼저 제공하고 상세 페이지 진입은 선택형으로 둔다."
        - id: dtx_torticollis
          label: "사경재활 DTx"
          url: "/dtx/torticollis"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/dtx"
          anchor: "dtx-torticollis"
          wireframe: "06_wireframes/dtx_torticollis.yaml"
          note: "독립 페이지를 렌더링하지 않고 /dtx 본문의 사경재활 섹션으로 이동한다."
        - id: dtx_respiratory
          label: "호흡재활 DTx"
          url: "/dtx/respiratory"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/dtx"
          anchor: "dtx-respiratory"
          wireframe: "06_wireframes/dtx_respiratory.yaml"
          note: "독립 페이지를 렌더링하지 않고 /dtx 본문의 호흡재활 섹션으로 이동한다."
        - id: dtx_aiortho_app
          label: "AIOrtho 앱 소개"
          url: "/dtx/aiortho-app"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/dtx"
          anchor: "dtx-torticollis-aiortho"
          wireframe: "06_wireframes/app_feature.yaml"
          note: "독립 페이지를 렌더링하지 않고 /dtx 본문의 사경재활 섹션 내부 AIOrtho 블록으로 이동한다."
        - id: dtx_resources
          label: "자료실·문의"
          url: "/dtx/resources"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/dtx"
          anchor: "dtx-resources"
          note: "독립 자료실이나 contact redirect가 아니라 /dtx 본문의 자료실·문의 섹션으로 이동한다."
      dormant_pages:
        - id: dtx_contact_redirect
          label: "기술도입·제휴 문의"
          url: "/dtx/contact"
          page_type: "redirect"
          redirect_to: "/contact?topic=dtx-partnership"
          note: "독립 DTx 문의 페이지는 만들지 않는다."

    products:
      description: "공산품 섹션. 제품 확인과 쇼핑몰 연결에 집중한다."
      url_prefix: "/products"
      header_context: "global"
      sub_nav:
        mode: "overview_quick_jump"
        items:
          - id: product_overview
            label: "개요"
            url: "/products#products-overview"
          - id: product_body_mattress
            label: "아이브레인 바디매트리스"
            url: "/products#product-ibrain"
          - id: product_buying_guide
            label: "구매 전 확인"
            url: "/products#product-buying-guide"
        note: "제품 글로벌 드롭다운은 세부 URL과 고객지원으로 이동하고, `/products` 페이지 서브네비는 개요·아이브레인 바디매트리스·구매 전 확인만 노출한다. 전용 방수 가방은 하위탭으로 분리하지 않는다."
        content_policy: "아이브레인 바디매트리스 설명은 전용 휴대용 방수 가방의 이동·보관·방수 보조 맥락을 함께 포함한다. 제품, 사용·관리, FAQ, 제품 문의는 `/products` 본문에서 먼저 요약하고, 상품 상세 CTA와 사용 가이드는 shop.aibrio.net으로 연결한다. 세부 제품 URL은 route alias로 해당 본문 섹션에 진입한다."
      pages:
        - id: product_landing
          label: "제품"
          url: "/products"
          page_type: "section_landing"
          wireframe: "06_wireframes/product_landing.yaml"
          note: "대표상품과 전용 방수 가방을 한 스크롤 흐름에서 요약하고, 상품 상세 CTA와 사용 가이드는 쇼핑몰로 보낸다."
        - id: product_detail_body_mattress
          label: "아이브레인 바디매트리스"
          url: "/products/ibrain-mattress"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/products"
          anchor: "product-ibrain"
          wireframe: "06_wireframes/product_detail_body_mattress.yaml"
          note: "독립 PDP를 렌더링하지 않고 /products 본문의 아이브레인 바디매트리스 섹션으로 이동한다."
        - id: product_detail_carry_bag
          label: "전용 휴대용 방수 가방"
          url: "/products/carry-bag"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/products"
          anchor: "product-bag"
          wireframe: "06_wireframes/product_detail_carry_bag.yaml"
          note: "독립 PDP를 렌더링하지 않는다. 하위탭에는 노출하지 않고 /products 본문의 전용 휴대용 방수 가방 섹션으로만 이동한다."

    support:
      description: "공산품 고객지원. 사용 방법, 세탁/관리, FAQ, 공지, Q&A만 다룬다."
      url_prefix: "/support"
      header_context: "global"
      pages:
        - id: support_how_to_use
          label: "사용 방법"
          url: "/support/how-to-use"
          page_type: "custom_page"
          wireframe: "06_wireframes/support_how_to_use.yaml"
        - id: support_care
          label: "세탁/관리"
          url: "/support/care"
          page_type: "custom_page"
          wireframe: "06_wireframes/support_care.yaml"
        - id: support_faq
          label: "FAQ"
          url: "/support/faq"
          page_type: "custom_page"
          wireframe: "06_wireframes/faq.yaml"
        - id: support_notice
          label: "공지사항"
          url: "/notice"
          page_type: "board"
        - id: support_qna
          label: "상품 Q&A"
          url: "/qna"
          page_type: "board"
        - id: support_contact_redirect
          label: "1:1 문의"
          url: "/support/contact"
          page_type: "redirect"
          redirect_to: "/contact?topic=product"

    evidence:
      description: "Evidence & Safety 허브. 근거·안전 자료의 canonical 위치."
      url_prefix: "/evidence"
      header_context: "global"
      note: "v2.2: 6개 세부 메뉴를 3개 그룹으로 축소한다."
      sub_nav:
        mode: "optional_quick_jump"
        note: "Evidence 그룹 세부 URL은 route alias이고, 서브네비는 `/evidence` 본문 앵커로 이동한다."
        items:
          - id: evidence_overview
            label: "개요"
            url: "/evidence#evidence-overview"
          - id: evidence_research_patents
            label: "연구·특허"
            url: "/evidence#evidence-research"
          - id: evidence_clinical_certifications
            label: "임상·인증"
            url: "/evidence#evidence-clinical"
          - id: evidence_safety_claims
            label: "안전·표현 기준"
            url: "/evidence#evidence-safety"
      pages:
        - id: evidence_landing
          label: "Evidence"
          url: "/evidence"
          page_type: "section_landing"
          wireframe: "06_wireframes/evidence_landing.yaml"
          note: "3개 근거 그룹을 탭 없이 스크롤 흐름에서 먼저 요약한다. 회사소개나 DTx 소개를 반복하지 않는다."
        - id: evidence_research_patents
          label: "연구·특허"
          url: "/evidence/research"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/evidence"
          anchor: "evidence-research"
          wireframe: "06_wireframes/evidence_research.yaml"
          includes: ["/evidence/patents"]
          note: "독립 페이지를 렌더링하지 않고 /evidence 본문의 연구·특허 섹션으로 이동한다."
        - id: evidence_clinical_certifications
          label: "임상·인증"
          url: "/evidence/clinical"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/evidence"
          anchor: "evidence-clinical"
          wireframe: "06_wireframes/evidence_clinical.yaml"
          includes: ["/evidence/certifications"]
          note: "독립 페이지를 렌더링하지 않고 /evidence 본문의 임상·인증 섹션으로 이동한다."
        - id: evidence_safety_claims
          label: "안전·표현 기준"
          url: "/evidence/safety"
          page_type: "route_alias"
          kind: "alias"
          canonical: "/evidence"
          anchor: "evidence-safety"
          wireframe: "06_wireframes/evidence_safety.yaml"
          includes: ["/evidence/claims-faq"]
          note: "독립 페이지를 렌더링하지 않고 /evidence 본문의 안전·표현 기준 섹션으로 이동한다."

    brand:
      description: "회사소개. 랜딩에서 덜어낸 설립 배경·대표자 배경·운영 원칙을 설명한다."
      url_prefix: "/brand"
      header_context: "global"
      sub_nav: none
      pages:
        - id: brand_about
          label: "회사소개"
          url: "/brand/about"
          page_type: "custom_page"
          wireframe: "06_wireframes/company_about.yaml"
          page_role:
            question: "누가 왜 이 브랜드를 시작했고, 어떤 원칙으로 운영하나?"
            answer: "전문의의 문제의식, 설립 배경, DTx/제품 투트랙, 공개 가능 범위를 설명한다."
          exclude:
            - "제품 상세"
            - "DTx 상세"
            - "연구·특허·임상 상세 목록"

    contact:
      description: "단일 Contact 허브. topic은 본문 선택 상태만 바꾼다."
      url: "/contact"
      header_context: "global"
      page_type: "form_or_mail_gateway"
      wireframe: "06_wireframes/contact.yaml"
      topics:
        - id: product
          label: "제품·일반 문의"
          query: "topic=product"
          sla: "영업일 24시간 내 1차 답변"
        - id: dtx_partnership
          label: "기술도입·공동연구 문의"
          query: "topic=dtx-partnership"
          sla: "영업일 3일 내 검토 후 회신"
        - id: partners
          label: "투자·유통·언론 문의"
          query: "topic=partners"
          sla: "공개 가능한 범위 확인 후 회신"
        - id: evidence_updates
          label: "Evidence 자료 알림 신청"
          query: "topic=evidence-updates"
          sla: "공개 가능한 범위 확정 후 안내"
      email: "hello@aibrio.net"
      backend_state_phase1: "backend_pending"
      note: "Phase 1은 메일 초안 생성 게이트웨이로 고정한다. 접수 완료, success toast, submit success state는 백엔드 확정 전까지 쓰지 않는다."

    partners:
      description: "파트너·투자·언론 — redirect-only legacy path"
      url: "/partners"
      header_context: "global"
      page_type: "redirect"
      redirect_to: "/contact?topic=partners"
      note: "독립 페이지/상단 탭으로 노출하지 않음. 기존 외부 링크 호환용."

    review:
      description: "리뷰"
      url: "/review"
      header_context: "global"
      page_type: "board"
      activation_policy: "후기 5건 이상 시 활성화. 미만 시 메뉴 비노출"

  future_slots:
    product_categories:
      - "NICU 바디필로우"
      - "환자용 베개·바디필로우"
      - "병원/기관용 확장 제품"
    dtx_categories:
      - "발달재활 DTx"
      - "난독증 DTx"
      - "성인 재활 DTx (뇌졸중, 파킨슨 등)"

  footer_links:
    - id: terms
      label: "이용약관"
      url: "/terms"
      page_type: "legal_page"
      required: true
      note: "전자상거래법상 Phase 1 오픈 전 필수"
    - id: privacy
      label: "개인정보처리방침"
      url: "/privacy"
      page_type: "legal_page"
      required: true
      note: "개인정보보호법상 필수"

  deprecated_urls:
    - old: "/solution"
      new: "/dtx"
      note: "솔루션 소개 → DTx 섹션 랜딩으로 흡수"
    - old: "/solution/aiortho-app"
      new: "/dtx/aiortho-app"
      note: "AIOrtho 앱 소개 → DTx 섹션으로 이동"
    - old: "/partnership"
      new: "/contact?topic=dtx-partnership"
      note: "제휴문의 → Contact 단일 허브의 기술도입·공동연구 topic으로 통합"
    - old: "/product"
      new: "/products"
      note: "단수형 → 복수형"
    - old: "/product/ibody-mattress"
      new: "/products/ibrain-mattress"
      note: "영문 제품명 iBrain 확정에 따른 slug 변경"
    - old: "/product/carry-bag"
      new: "/products/carry-bag"
      note: "복수형 products 경로로 이동"
    - old: "/dtx/clinical"
      new: "/evidence/clinical"
      note: "DTx 하위 임상 페이지 폐지 → Evidence의 임상·인증 그룹으로 이동"
    - old: "/dtx/contact"
      new: "/contact?topic=dtx-partnership"
      note: "DTx 문의 독립 페이지 폐지 → Contact 단일 허브로 이동"
    - old: "/partners"
      new: "/contact?topic=partners"
      note: "Partners 독립 페이지 폐지 → 투자·유통·언론 topic으로 이동"
    - old: "/support/contact"
      new: "/contact?topic=product"
      note: "Support 문의 독립 페이지 폐지 → 제품·일반 topic으로 이동"
    - old: "/support/notice"
      new: "/notice"
      note: "Cafe24 게시판 표준 URL을 canonical로 사용"
    - old: "/support/qna"
      new: "/qna"
      note: "Cafe24 게시판 표준 URL을 canonical로 사용"
    - old: "/brand/research"
      new: "/evidence"
      note: "회사소개 하위 연구 페이지 폐지 → Evidence 허브로 이동"
    - old: "/evidence/patents"
      new: "/evidence/research"
      note: "Evidence 3그룹 축소: 특허는 연구·특허 그룹으로 흡수"
    - old: "/evidence/certifications"
      new: "/evidence/clinical"
      note: "Evidence 3그룹 축소: 인증은 임상·인증 그룹으로 흡수"
    - old: "/evidence/claims-faq"
      new: "/evidence/safety"
      note: "Evidence 3그룹 축소: 표현 원칙은 안전·표현 그룹으로 흡수"
```
