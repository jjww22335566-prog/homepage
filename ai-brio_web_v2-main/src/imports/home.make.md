# 랜딩 페이지 구조

> 업로드용 Markdown 미러입니다.
> canonical source: `home.yaml`
> Figma Make에는 이 `.md` 파일을 업로드하고, 수정은 원본 YAML에서 먼저 반영합니다.

```yaml
page:
  id: landing
  type: brand_landing
  version: "v2.0"
  goal: "기업 비전·신뢰 전달 → DTx / 공산품 투트랙 분기"
  tone: "기업 포털. 전문적이면서 따뜻한. 비전과 신뢰 중심"
  change_note: "v1.0(쇼핑몰 홈) → v2.0(브랜드 랜딩). 대표자 피드백 반영: '매트리스 위주보다 회사 소개 홍보자료가 들어가는 게 더 좋다'"
  rules:
    - "이 페이지는 제품 판매 페이지가 아니다. 기업 소개·비전이 우선이다"
    - "DTx와 공산품을 동등한 비중으로 소개한다 (어느 한쪽에 치우치지 않음)"
    - "의료기기법 준수: 치료 효과 단정 표현 금지"
    - "모바일 우선 설계 (타깃 모바일 비중 70~80%)"
  mobile_priority:
    note: "영유아 보호자 + 의료진/기관 담당자 모두 모바일 접근 비중 높음"
    hero: "비전 카피를 이미지 위 오버레이. 스크롤 없이 두 배너까지 가시성 확보"
    dual_banner: "두 배너를 세로 스택으로 배치. 각 배너 탭 영역 충분히 확보"

  sections:
    - id: hero
      type: hero_visual
      objective: "AiBrio의 정체성과 비전을 첫인상으로 전달"
      content:
        headline: "재활 과학의 증거를 일상의 돌봄으로 연결합니다"
        subcopy: "소아재활 전문의가 설립한 AiBrio. 의학적 근거 기반의 디지털 치료기기와 제품을 연구·개발합니다."
      source:
        - "참고자료.pdf 3쪽 (창업 배경)"
        - "docs/2026-04-16-gemini-logo-copy-prompt.md (브랜드 정체성)"
      needs:
        - "랜딩 hero 이미지"
        - "확정 비전 카피"

    - id: company_intro
      type: split_story
      objective: "회사 소개·비전을 간결히 전달"
      content:
        - "설립 배경: 소아재활 현장의 미충족 수요에서 출발"
        - "대표자: 가톨릭대 인천성모병원 재활의학과 교수 (소아재활·호흡재활)"
        - "사업 영역: 디지털 치료기기 + 물리 제품 (바디매트리스 등)"
        - "비전: 재활치료 분야의 디지털 치료기기 개발로 병원 밖에서도 보조적 치료 가능하게"
      source:
        - "참고자료.pdf 3, 17~18쪽"
        - "docs/아이브리오_대표자_및_회사소개.md"
      needs:
        - "공개용 회사소개 문안"
        - "대표자 사진"

    - id: dual_banner
      type: dual_cta_banner
      objective: "DTx / 공산품 투트랙 분기. 랜딩의 핵심 전환 포인트"
      content:
        banner_dtx:
          label: "디지털 치료기기 (DTx)"
          headline: "AI 기반 재활치료 솔루션"
          body: "소아 사경재활 및 호흡재활을 위한 디지털 치료기기를 연구·개발합니다. 기술 소개, 임상 현황, 자료를 확인하세요."
          cta: "DTx 알아보기"
          url: "/dtx"
          icon: "tech/medical"
        banner_product:
          label: "제품 (공산품)"
          headline: "영유아 수면·자세 바디매트리스"
          body: "아이브레인 바디매트리스와 전용 액세서리. 전문의의 문제의식에서 출발한 제품을 공식몰에서 만나보세요."
          cta: "제품 둘러보기"
          url: "/product"
          icon: "product/mattress"
      note: "두 배너는 동등한 비중(50:50). 데스크톱은 나란히, 모바일은 세로 스택"
      source:
        - "대표자 피드백 (2026.04.22): '2개의 베너(큰 박스)를 클릭하면 DTx / 공산품 판매 페이지로 각각 연결'"
      needs:
        - "배너 이미지 또는 일러스트레이션"
        - "배너 카피 확정"

    - id: trust_strip
      type: icon_feature_row
      objective: "전문의/연구/특허 배경 신뢰 확보"
      items:
        - "소아재활·호흡재활 전문의가 직접 설립"
        - "공개 가능한 범위의 연구·개발 이력 보유"
        - "지식재산 및 특허 관련 정보는 확인된 범위에서 안내"
        - "학술·규제 관련 정보는 공개 가능한 범위에서 별도 안내"
      source:
        - "참고자료.pdf 3, 15~18쪽"
        - "docs/사업영역_MECE_통합분석.md C2 (특허 5건)"
      needs:
        - "홈페이지 공개 가능한 연구/특허/학술/규제 표현 범위 확인"
      note: "연구비 규모, 특허 건수, SCI, 규제 분류의 세부 표현은 G2 공개 가능 범위 확정 전 일반화 유지"

    - id: tech_highlight
      type: split_teaser
      objective: "DTx 기술력을 간결히 어필 (상세은 DTx 섹션에서)"
      content:
        - "AI 기반 관찰·분석 방향 검토"
        - "보호자 이해를 돕는 가이드형 구조 연구"
        - "디지털 치료기기 적용 가능성 검토"
        - "사경·호흡재활 2개 영역 연구·개발"
      cta: "기술 상세 보기 →"
      url: "/dtx"
      source:
        - "참고자료.pdf 4~10, 12~14쪽"
      note: "티저 수준. 기술 설명 장문화 금지. 규제/허가/임상 결과 문구는 비노출"

    - id: product_teaser
      type: product_preview
      objective: "대표상품 간략 소개 (상세은 제품 섹션에서)"
      content:
        product_name: "아이브레인 바디매트리스"
        key_points:
          - "아기의 자세를 고려한 설계"
          - "수면 + 수유 + 터미타임 겸용"
          - "안심 소재로 제작"
        cta: "상품 상세 보기 →"
        url: "/product/ibody-mattress"
      source:
        - "참고자료.pdf 15~16쪽"
      needs:
        - "제품 메인컷"
      note: "제품 판매 CTA보다는 정보 제공 중심. 랜딩은 기업 소개가 우선"

    - id: news_update
      type: slim_notice
      objective: "최신 소식·연구 업데이트 자리 (초기에는 최소화)"
      content:
        - "placeholder: '최신 소식이 여기에 표시됩니다'"
      note: "Phase 1에서는 최소 노출. 학회 발표, 임상 진행 소식 등 채울 때 활성화"

    - id: footer
      type: global_footer
      objective: "공통 푸터. 법적 필수 페이지 + 연락처"
      links:
        - "회사소개"
        - "이용약관"
        - "개인정보처리방침"
        - "기술도입 문의"
        - "1:1 문의"
```
