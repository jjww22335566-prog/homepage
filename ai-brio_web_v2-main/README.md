# AiBrio 웹 포털 v2

AiBrio 브랜드 포털 + 쇼핑몰 프로토타입. Vite + React + TypeScript + Tailwind CSS.

## 개발 환경

```bash
pnpm install
pnpm dev          # 개발 서버 (localhost:5173)
pnpm build        # 프로덕션 빌드 (dist/)
pnpm preview      # 빌드 결과 미리보기
```

## QA 스크립트

```bash
pnpm qa:v2.1     # v2.1 route/static contract checks
pnpm qa:v2.2     # v2.2 navigation/route/content contract checks
pnpm qa:copy     # public copy guardrails (금지어 + 내부 용어)
pnpm qa:aibrio   # Playwright browser QA (브라우저 필요, dev/preview 서버 실행 후 사용)
```

## 주요 구조

```
src/
├── app/
│   ├── App.tsx                    # 라우터 + SEO 통합
│   ├── components/
│   │   ├── pages/                 # 페이지 컴포넌트
│   │   ├── global/                # 헤더, 푸터, 네비게이션
│   │   └── ds/                    # 디자인 시스템 문서 페이지
├── site/
│   ├── routes.ts                  # 구현 경로 + 레거시 리다이렉트
│   ├── seo.ts                     # 라우트별 SEO 메타데이터
│   ├── products.ts                # 상품 커머스 데이터
│   ├── navigation.ts              # 네비게이션 구조
│   └── operational-pages.ts       # 운영 페이지 카피
└── styles/
    ├── aibrio.css                 # CSS 커스텀 프로퍼티
    ├── global-components.css      # 글로벌 컴포넌트 스타일
    └── theme.css                  # Tailwind 테마 변수
```

## 디자인 시스템

DESIGN.md(상위 저장소)에 전체 토큰 정의. CSS 변수는 `aibrio.css`에서 관리.

- Primary: Sage Green `#2D6A4F`
- Accent: Warm Amber `#DDA15E`
- KR Headline: MaruBuri / KR Body: Pretendard / EN: Cabinet Grotesk

## 배포

Cloudflare Pages 연동. `pnpm build` 결과물 자동 배포.

## 리뷰용 테스트 경로

- `/` — 기존 브랜드 랜딩
- `/landing-dynamic` — 부드러운 모션을 적용한 대안 랜딩
