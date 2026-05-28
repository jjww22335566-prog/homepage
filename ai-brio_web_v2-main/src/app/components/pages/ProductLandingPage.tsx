import { useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  CircleHelp,
  ExternalLink,
  FlaskConical,
  Home,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import {
  ProductLinkButton,
  ProductPageLayout,
  ProductSection,
} from "./ProductPageLayout";
import {
  AIBRIO_STORE_GUIDE_URL,
  AIBRIO_STORE_PRODUCT_URLS,
  BODY_MATTRESS_PRODUCT,
  CARRY_BAG_PRODUCT,
} from "../../../site/products";
import { PRODUCT_OVERVIEW_NAV_ITEMS } from "../../../site/navigation";

const TRUST_ITEMS = [
  {
    icon: <Stethoscope size={18} aria-hidden="true" />,
    title: "재활의학과 전문의가 직접 설계",
    body: "임상 현장에서 만난 영유아의 사례를 바탕으로, 수면과 자세를 함께 고려해 제품을 만들었습니다.",
  },
  {
    icon: <FlaskConical size={18} aria-hidden="true" />,
    title: "임상시험 진행 중",
    body: "가톨릭대학교 인천성모병원 IRB 승인 하에 안전성과 사용성을 검증하는 임상시험을 진행하고 있습니다.",
  },
  {
    icon: <Home size={18} aria-hidden="true" />,
    title: "보호자의 일상에 맞춰",
    body: "수유, 휴식, 외출 등 매일의 흐름에서 보호자가 편하게 활용할 수 있도록 다듬었습니다.",
  },
] as const;

const USE_CASES = [
  {
    title: "편안한 수면 환경",
    body: "아이가 깊이 쉴 수 있도록 부드러운 지지감과 통기성을 함께 고려했습니다.",
  },
  {
    title: "자세를 살피는 시간",
    body: "한쪽으로 치우치기 쉬운 영유아의 자세를 자연스럽게 잡아 줍니다.",
  },
  {
    title: "외출과 이동",
    body: "전용 휴대용 방수 가방으로 외출 시에도 위생적으로 보관·이동할 수 있습니다.",
  },
] as const;

const PRODUCT_CARDS = [
  {
    anchorId: "product-ibrain",
    title: "아이브레인 바디매트리스",
    category: "대표 제품",
    body: "재활의학과 전문의가 영유아의 수면과 두상 관리를 함께 고려해 설계한 매트리스입니다. 일상에서 보호자가 편안하게 사용하실 수 있도록 만들었습니다.",
    price: BODY_MATTRESS_PRODUCT.price.value,
    href: AIBRIO_STORE_PRODUCT_URLS.bodyMattress,
    secondaryHref: AIBRIO_STORE_GUIDE_URL,
    secondaryLabel: "사용 가이드 보기",
    featured: true,
  },
  {
    anchorId: "product-bag",
    title: "전용 휴대용 방수 가방",
    category: "액세서리",
    body: "아이브레인 매트리스를 외출·여행 시 깨끗하게 휴대할 수 있도록 만든 방수 가방입니다. 위생적인 보관과 빠른 세팅에 도움이 됩니다.",
    price: CARRY_BAG_PRODUCT.price.value,
    href: AIBRIO_STORE_PRODUCT_URLS.carryBag,
    secondaryHref: AIBRIO_STORE_PRODUCT_URLS.bodyMattress,
    secondaryLabel: "바디매트리스 함께 보기",
    featured: false,
  },
] as const;

const GUIDE_LINKS = [
  {
    icon: <BookOpen size={18} aria-hidden="true" />,
    title: "사용 가이드",
    body: "구매 전후 확인하실 수 있는 사용 방법과 주의사항을 안내드립니다.",
    href: AIBRIO_STORE_GUIDE_URL,
    external: true,
  },
  {
    icon: <ShieldCheck size={18} aria-hidden="true" />,
    title: "세탁·관리",
    body: "소재 특성에 맞는 세탁과 관리 방법을 안내드립니다.",
    href: "/support/care",
    external: false,
  },
  {
    icon: <CircleHelp size={18} aria-hidden="true" />,
    title: "자주 묻는 질문",
    body: "구매 전 자주 묻는 질문을 정리해 두었습니다.",
    href: "/support/faq",
    external: false,
  },
] as const;

const SUPPORT_LINKS = [
  { icon: <BookOpen size={18} aria-hidden="true" />, label: "FAQ", href: "/support/faq" },
  { icon: <CircleHelp size={18} aria-hidden="true" />, label: "1:1 문의", href: "/contact?topic=general" },
  { icon: <MessageCircle size={18} aria-hidden="true" />, label: "상품 Q&A", href: "/qna" },
] as const;

export function ProductLandingPage({
  initialAnchor,
  currentPath = "/products",
}: {
  initialAnchor?: string;
  currentPath?: string;
} = {}) {
  const subNavAnchor = initialAnchor === "product-bag" ? "product-ibrain" : initialAnchor;
  const subNavCurrentPath = subNavAnchor ? `/products#${subNavAnchor}` : "/products";

  useInitialAnchorFocus(initialAnchor);

  return (
    <ProductPageLayout
      currentPath={currentPath}
      subNavCurrentPath={subNavCurrentPath}
      subNavItems={PRODUCT_OVERVIEW_NAV_ITEMS}
      hideBreadcrumbOnMobile
      breadcrumbItems={[
        { label: "홈", url: "/" },
        { label: "제품" },
      ]}
    >
      <section
        id="products-overview"
        aria-labelledby="product-hero-heading"
        className="aibrio-scroll-anchor"
        style={{
          padding: "var(--space-5) var(--space-4) var(--space-6)",
          background:
            "radial-gradient(circle at top left, rgba(45, 106, 79, 0.15) 0%, rgba(45, 106, 79, 0) 34%), radial-gradient(circle at top right, rgba(221, 161, 94, 0.16) 0%, rgba(221, 161, 94, 0) 36%), linear-gradient(180deg, #f4f0e7 0%, var(--color-bg) 100%)",
          borderBottom: "1px solid var(--color-border-light)",
        }}
      >
        <div
          className="product-shell product-grid-2"
          style={{ alignItems: "stretch", gap: "var(--space-4)" }}
        >
          <div style={{ display: "grid", gap: "var(--space-4)", alignContent: "start" }}>
            <span className="product-eyebrow">재활의학이 접목된 일상제품</span>

            <div style={{ display: "grid", gap: "var(--space-3)" }}>
              <h1
                id="product-hero-heading"
                className="product-title product-hero-title"
                style={{
                  lineHeight: 1.16,
                  letterSpacing: 0,
                  maxWidth: 720,
                }}
              >
                <span>아이브레인 바디매트리스</span>{" "}
                <br aria-hidden="true" />
                <span>재활의학과 전문의가 설계한 영유아 매트리스</span>
              </h1>

              <p
                className="product-copy"
                style={{ fontSize: "clamp(16px, 3.6vw, 19px)", maxWidth: 680 }}
              >
                영유아의 편안한 수면과 두상 관리를 함께 고려해 만들었습니다.
                가톨릭대학교 인천성모병원에서 임상시험을 진행하고 있으며, 공식 쇼핑몰에서
                바로 구매하실 수 있습니다.
              </p>
            </div>

            <div className="product-link-row">
              <ProductLinkButton
                href={AIBRIO_STORE_PRODUCT_URLS.bodyMattress}
                variant="accent"
                external
              >
                공식 쇼핑몰에서 구매하기
                <ArrowRight size={16} aria-hidden="true" />
              </ProductLinkButton>
              <ProductLinkButton href="#product-ibrain" variant="secondary">
                제품 자세히 보기
                <ArrowRight size={16} aria-hidden="true" />
              </ProductLinkButton>
            </div>
          </div>

          <aside
            className="product-media-slot product-media-slot--compact"
            aria-label="대표상품 이미지"
            style={{ minHeight: 0 }}
          >
            <div className="product-media-slot__frame product-media-slot__frame--silhouette" />
            <div style={{ display: "grid", gap: 8 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                <span className="product-chip" style={{ width: "fit-content" }}>
                  아이브레인 바디매트리스
                </span>
                <span className="product-chip product-chip--muted" style={{ width: "fit-content" }}>
                  {BODY_MATTRESS_PRODUCT.price.value}
                </span>
              </div>
              <p className="product-note">
                재활의학과 전문의가 임상 현장에서 마주한 사례를 바탕으로
                설계한 영유아 매트리스입니다.
              </p>
              <ProductLinkButton
                href={AIBRIO_STORE_GUIDE_URL}
                variant="ghost"
                external
              >
                사용 가이드 보기
                <ArrowRight size={14} aria-hidden="true" />
              </ProductLinkButton>
            </div>
          </aside>
        </div>
      </section>

      <ProductSection
        sectionId="product-trust"
        eyebrow="제품의 출발점"
        title="임상에서 출발한 제품, 일상에서 함께 합니다"
        background="var(--color-bg)"
      >
        <div className="product-grid-3">
          {TRUST_ITEMS.map((item) => (
            <article key={item.title} className="product-card">
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "var(--color-primary-subtle)",
                  color: "var(--color-primary-dark)",
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 20,
                  lineHeight: 1.4,
                  color: "var(--color-text-primary)",
                }}
              >
                {item.title}
              </h3>
              <p className="product-copy">{item.body}</p>
            </article>
          ))}
        </div>
      </ProductSection>

      <ProductSection
        sectionId="product-use-case"
        eyebrow="이렇게 사용합니다"
        title="수면, 자세, 외출까지 일상에 자연스럽게"
        background="linear-gradient(180deg, rgba(232, 240, 235, 0.42) 0%, rgba(253, 252, 248, 0.96) 100%)"
        borderTop
      >
        <div className="product-grid-3">
          {USE_CASES.map((item) => (
            <article key={item.title} className="product-card product-card--muted">
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 22,
                  lineHeight: 1.4,
                  color: "var(--color-text-primary)",
                }}
              >
                {item.title}
              </h3>
              <p className="product-copy">{item.body}</p>
            </article>
          ))}
        </div>
      </ProductSection>

      <ProductSection
        sectionId="products-list"
        eyebrow="제품 라인"
        title="아이브레인 바디매트리스와 전용 휴대용 방수 가방"
        background="var(--color-bg)"
        borderTop
      >
        <div className="product-grid-2" style={{ alignItems: "stretch" }}>
          {PRODUCT_CARDS.map((item) => (
            <article
              key={item.title}
              id={item.anchorId}
              className={`product-card${item.featured ? " product-card--featured" : ""}`}
              style={{ scrollMarginTop: 128 }}
            >
              <div style={{ display: "grid", gap: 12 }}>
                <span
                  className={`product-chip${item.featured ? "" : " product-chip--muted"}`}
                  style={{ width: "fit-content" }}
                >
                  {item.category}
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "var(--font-kr-headline)",
                    fontSize: item.featured ? 28 : 24,
                    lineHeight: 1.35,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {item.title}
                </h3>
              </div>

              <div
                className={`product-media-slot__frame${
                  item.featured ? " product-media-slot__frame--mattress-card" : ""
                }`}
                role="img"
                aria-label={`${item.title} 이미지`}
                style={{ minHeight: item.featured ? 260 : 220 }}
              />

              <p className="product-copy">{item.body}</p>
              <p
                className="product-note"
                style={{ fontWeight: 700, color: "var(--color-text-primary)" }}
              >
                {item.price}
              </p>

              <div className="product-link-row" style={{ marginTop: "auto" }}>
                <ProductLinkButton
                  href={item.href}
                  variant={item.featured ? "primary" : "secondary"}
                  external
                >
                  공식 쇼핑몰에서 보기
                  <ExternalLink size={14} aria-hidden="true" />
                </ProductLinkButton>
                <ProductLinkButton
                  href={item.secondaryHref}
                  variant="ghost"
                  external
                >
                  {item.secondaryLabel}
                </ProductLinkButton>
              </div>
            </article>
          ))}
        </div>
      </ProductSection>

      <ProductSection
        sectionId="product-buying-guide"
        eyebrow="구매 전 안내"
        title="사용 방법과 자주 묻는 질문을 함께 확인하세요"
        background="linear-gradient(180deg, rgba(240, 237, 229, 0.6) 0%, rgba(253, 252, 248, 0.96) 100%)"
        borderTop
      >
        <div className="product-grid-3">
          {GUIDE_LINKS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              className="product-card gc-focus"
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "rgba(221, 161, 94, 0.18)",
                  color: "var(--color-primary-dark)",
                }}
              >
                {item.icon}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: "var(--font-kr-headline)",
                  fontSize: 20,
                  lineHeight: 1.4,
                  color: "var(--color-text-primary)",
                }}
              >
                {item.title}
              </h3>
              <p className="product-copy">{item.body}</p>
            </a>
          ))}
        </div>
      </ProductSection>

      <ProductSection
        sectionId="product-support"
        eyebrow="고객 지원"
        title="궁금한 점은 언제든 문의해 주세요"
        background="var(--color-bg)"
        borderTop
      >
        <div className="product-grid-3">
          {SUPPORT_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="product-card gc-focus"
              style={{
                textDecoration: "none",
                gridTemplateColumns: "auto 1fr",
                alignItems: "center",
                gap: 12,
                minHeight: 0,
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  background: "var(--color-primary-subtle)",
                  color: "var(--color-primary-dark)",
                }}
              >
                {item.icon}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-kr-body)",
                  fontSize: 15,
                  fontWeight: 700,
                  color: "var(--color-text-primary)",
                }}
              >
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </ProductSection>
    </ProductPageLayout>
  );
}

function useInitialAnchorFocus(initialAnchor?: string) {
  useEffect(() => {
    if (!initialAnchor || typeof window === "undefined") return undefined;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(initialAnchor);
      if (!target) return;

      target.scrollIntoView({ behavior: "instant", block: "start" });
      if (!target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
      }
      target.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [initialAnchor]);
}
