import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require("playwright"));
} catch {
  console.error("Install Playwright first: pnpm add -D playwright && pnpm exec playwright install chromium");
  process.exit(1);
}

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:5173";
const routes = [
  "/", "/landing-dynamic", "/dtx", "/dtx/torticollis", "/dtx/respiratory", "/dtx/aiortho-app",
  "/dtx/resources", "/products", "/products/ibrain-mattress",
  "/products/carry-bag", "/shop", "/shop/products/ibrain-mattress",
  "/shop/products/carry-bag", "/shop/cart", "/shop/checkout",
  "/shop/order-demo-complete", "/shop/orders/lookup", "/shop/support", "/shop/legal",
  "/support/faq", "/support/how-to-use", "/support/care",
  "/support/notice", "/support/qna", "/contact", "/review", "/terms", "/privacy",
  "/brand/about", "/evidence", "/evidence/research", "/evidence/clinical", "/evidence/safety",
  "/evidence/claims-faq",
];
const nonCommerceCartHiddenPaths = [
  "/",
  "/landing-dynamic",
  "/brand/about",
  "/dtx",
  "/dtx/torticollis",
  "/dtx/resources",
];
const prelaunchProductPaths = [
  "/products/ibrain-mattress",
  "/products/carry-bag",
];
const productSafetyChecks = [
  {
    path: "/products/ibrain-mattress",
    labels: ["아이브레인 바디매트리스"],
  },
  {
    path: "/products/carry-bag",
    labels: ["전용 휴대용 방수 가방"],
  },
];
const reviewNavLabel = /^(고객후기|후기)$/;
const forbiddenHeadingJoins = [
  "증거를일상의",
  "범위의재활",
  "확인하고공식",
];
const forbiddenVisibleAliasPaths = new Set([
  "/dtx/torticollis",
  "/dtx/respiratory",
  "/dtx/aiortho-app",
  "/dtx/resources",
  "/products/ibrain-mattress",
  "/products/carry-bag",
  "/evidence/research",
  "/evidence/clinical",
  "/evidence/safety",
]);

async function assertNoVisibleReviewNav(locator, context, findings) {
  const links = locator.getByRole("link", { name: reviewNavLabel });
  const visibleLabels = [];

  for (let index = 0; index < await links.count(); index += 1) {
    const link = links.nth(index);
    if (await link.isVisible()) {
      visibleLabels.push((await link.textContent())?.trim() || "unnamed link");
    }
  }

  if (visibleLabels.length) {
    findings.push(`${context}: review navigation should stay hidden (${visibleLabels.join(", ")})`);
  }
}

async function expectVisibleLink(page, label, expectedPath, findings, context = "/") {
  const link = page.getByRole("link", { name: new RegExp(label) }).first();
  if (await link.count() === 0) {
    findings.push(`${context}: missing ${label} link`);
    return;
  }

  if (!await link.isVisible()) {
    findings.push(`${context}: ${label} link should be visible`);
  }

  const href = await link.getAttribute("href");
  const actualPath = href ? new URL(href, baseUrl).pathname : "";
  if (actualPath !== expectedPath) {
    findings.push(`${context}: ${label} link should point to ${expectedPath}, got ${href || "missing href"}`);
  }
}

async function expectSubnavLinks(page, path, ariaLabel, expectedItems, findings) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });

  const actualItems = await page
    .locator(`nav[aria-label="${ariaLabel}"] a`)
    .evaluateAll((links) =>
      links.map((link) => ({
        label: link.textContent?.trim().replace(/\s+/g, " ") || "",
        path: new URL(link.getAttribute("href") || "", window.location.href).pathname,
      }))
    );

  const expected = JSON.stringify(expectedItems);
  const actual = JSON.stringify(actualItems);
  if (actual !== expected) {
    findings.push(`${path}: ${ariaLabel} should expose detail-page navigation ${expected}, got ${actual}`);
  }
}

async function expectOverviewScrollSubnav(page, path, ariaLabel, expectedItems, findings) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });

  const actualItems = await page
    .locator(`nav[aria-label="${ariaLabel}"] a`)
    .evaluateAll((links) =>
      links.map((link) => {
        const href = new URL(link.getAttribute("href") || "", window.location.href);
        return {
          label: link.textContent?.trim().replace(/\s+/g, " ") || "",
          path: href.pathname,
          hash: href.hash,
          targetExists: href.hash
            ? Boolean(document.getElementById(href.hash.slice(1)))
            : false,
        };
      })
    );

  const expected = JSON.stringify(
    expectedItems.map((item) => ({ ...item, targetExists: true }))
  );
  const actual = JSON.stringify(actualItems);
  if (actual !== expected) {
    findings.push(`${path}: ${ariaLabel} should be a one-page scroll nav ${expected}, got ${actual}`);
  }
}

async function expectActiveSubnav(page, path, ariaLabel, expectedLabel, findings) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });

  const activeLabels = await page
    .locator(`nav[aria-label="${ariaLabel}"] a[aria-current="page"], nav[aria-label="${ariaLabel}"] a[aria-current="location"]`)
    .evaluateAll((links) =>
      links.map((link) => link.textContent?.trim().replace(/\s+/g, " ") || "")
    );

  if (activeLabels.length !== 1 || activeLabels[0] !== expectedLabel) {
    findings.push(
      `${path}: ${ariaLabel} active item should be ${expectedLabel}, got ${activeLabels.join(", ") || "none"}`
    );
  }
}

async function expectTopNavState(page, path, label, { exact = false } = {}, findings) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });

  const link = page
    .locator('header[role="banner"] nav[aria-label="주 내비게이션"]')
    .getByRole("link", { name: label, exact: true });

  if (await link.count() !== 1) {
    findings.push(`${path}: top nav should expose one ${label} link`);
    return;
  }

  const className = await link.first().getAttribute("class") || "";
  if (!className.split(/\s+/).includes("gc-nav-link--active")) {
    findings.push(`${path}: top nav ${label} should have visual active class`);
  }

  const ariaCurrent = await link.first().getAttribute("aria-current");
  if (exact && ariaCurrent !== "page") {
    findings.push(`${path}: exact top nav ${label} should use aria-current=page, got ${ariaCurrent || "none"}`);
  }
  if (!exact && ariaCurrent === "page") {
    findings.push(`${path}: route-family top nav ${label} should not claim aria-current=page`);
  }
}

async function expectNoVisibleAliasLinks(page, path, findings) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });

  if (path === "/" || path === "/products") {
    const productNav = page
      .locator('header[role="banner"] nav[aria-label="주 내비게이션"]')
      .getByRole("link", { name: "Products", exact: true });
    if (await productNav.count()) {
      await productNav.first().hover();
      await page.waitForTimeout(200);
    }
  }

  const visibleAliasLinks = await page.locator("a").evaluateAll((links, forbiddenPaths) =>
    links
      .filter((link) => {
        const rect = link.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      })
      .map((link) => {
        const href = new URL(link.getAttribute("href") || "", window.location.href);
        return {
          label: link.textContent?.trim().replace(/\s+/g, " ") || "unnamed link",
          origin: href.origin,
          pathname: href.pathname,
          hash: href.hash,
        };
      })
      .filter((link) => link.origin === window.location.origin && forbiddenPaths.includes(link.pathname) && !link.hash),
    [...forbiddenVisibleAliasPaths],
  );

  if (visibleAliasLinks.length) {
    const labels = visibleAliasLinks
      .map((link) => `${link.label} -> ${link.pathname}`)
      .join(", ");
    findings.push(`${path}: visible UI must link to one-page hash anchors, not child alias URLs (${labels})`);
  }
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const findings = [];

for (const route of routes) {
  await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
  const info = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    meta: document.querySelector('meta[name="description"]')?.getAttribute("content") || "",
    h1: [...document.querySelectorAll("h1")].map((node) => node.textContent?.trim()),
    body: document.body.textContent || "",
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
  }));
  if (info.lang !== "ko") findings.push(`${route}: html lang must be ko`);
  if (!info.title || info.title === "Set Up Design System") findings.push(`${route}: route title missing`);
  if (!info.meta) findings.push(`${route}: meta description missing`);
  if (!info.h1.length) findings.push(`${route}: h1 missing`);
  if (info.overflow) findings.push(`${route}: mobile horizontal overflow`);
  const h1Joined = info.h1.join(" ").replace(/\s+/g, " ");
  for (const forbidden of forbiddenHeadingJoins) {
    if (h1Joined.includes(forbidden)) {
      findings.push(`${route}: h1 text should preserve spacing around line breaks (${forbidden})`);
    }
  }
  if (route !== "/" && info.h1.join(" ").includes("재활 과학의 증거를")) {
    findings.push(`${route}: likely home fallback`);
  }
}

for (const path of nonCommerceCartHiddenPaths) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
  const headerCartButtons = await page
    .locator('header[role="banner"]')
    .getByRole("button", { name: /장바구니|cart/i })
    .count();
  if (headerCartButtons !== 0) {
    findings.push(`${path}: should not expose header cart UI`);
  }
}

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await expectVisibleLink(page, "DTx 자세히 보기", "/dtx", findings);
await expectVisibleLink(page, "제품 자세히 보기", "/products", findings);
const splitMetrics = await page.evaluate(() => {
  const getLinkTop = (label) => {
    const link = [...document.querySelectorAll("a")].find((node) =>
      node.textContent?.includes(label)
    );
    const rect = link?.getBoundingClientRect();
    return rect ? rect.top + window.scrollY : null;
  };

  return {
    viewportHeight: window.innerHeight,
    dtxTop: getLinkTop("DTx 자세히 보기"),
    productTop: getLinkTop("제품 자세히 보기"),
  };
});
const latestSplitCtaTop = Math.max(
  splitMetrics.dtxTop ?? Number.POSITIVE_INFINITY,
  splitMetrics.productTop ?? Number.POSITIVE_INFINITY,
);
if (latestSplitCtaTop > splitMetrics.viewportHeight * 2.25) {
  findings.push("/: DTx/product split CTAs should appear by the early mobile decision point");
}

for (const path of prelaunchProductPaths) {
  await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
  const disabledCommerceControls = await page
    .getByRole("button", { name: /구매.*대기|장바구니.*대기|장바구니.*연동/i })
    .count();
  if (disabledCommerceControls !== 0) {
    findings.push(`${path}: should not expose disabled purchase/cart controls`);
  }
  await expectVisibleLink(page, "문의", "/contact", findings, path);
}

for (const check of productSafetyChecks) {
  await page.goto(`${baseUrl}${check.path}`, { waitUntil: "networkidle" });
  const aliasTarget = await page.evaluate((labels) => {
    const nodes = [...document.querySelectorAll("h1,h2,h3,p,strong")];
    const candidates = nodes
      .map((node) => ({
        text: node.textContent?.trim() || "",
        top: node.getBoundingClientRect().top,
        bottom: node.getBoundingClientRect().bottom,
      }))
      .filter((item) => labels.some((label) => item.text.includes(label)))
      .sort((a, b) => a.top - b.top);
    const match = candidates.find((item) => item.top >= 0) ?? candidates[0];

    return {
      top: match?.top ?? null,
      bottom: match?.bottom ?? null,
      viewportHeight: window.innerHeight,
    };
  }, check.labels);

  if (
    aliasTarget.top === null ||
    aliasTarget.bottom === null ||
    aliasTarget.top < 0 ||
    aliasTarget.top > aliasTarget.viewportHeight * 0.7
  ) {
    findings.push(`${check.path}: alias target heading should be visible after mount-time anchor scroll`);
  }
}

await page.setViewportSize({ width: 1280, height: 900 });
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
const desktopNav = page.locator('header[role="banner"] nav[aria-label="주 내비게이션"]');
const desktopNavLabels = await desktopNav.getByRole("link").evaluateAll((links) =>
  links.map((link) => link.textContent?.trim().replace(/\s+/g, " ") || "")
);
const expectedDesktopNavLabels = ["DTx", "Products", "Evidence", "About", "Contact"];
if (JSON.stringify(desktopNavLabels) !== JSON.stringify(expectedDesktopNavLabels)) {
  findings.push(`/: desktop global nav should be simplified to ${expectedDesktopNavLabels.join(" / ")}`);
}
if (desktopNavLabels.includes("Home") || desktopNavLabels.includes("회사소개")) {
  findings.push("/: desktop global nav should not expose Home or 회사소개 as top-level labels");
}
await desktopNav.getByRole("link", { name: /제품|Products/ }).first().hover();
await page.waitForTimeout(300);
await assertNoVisibleReviewNav(page.locator('header[role="banner"]'), "desktop global product nav", findings);
const footerLabels = await page.locator("footer a").evaluateAll((links) =>
  links.map((link) => link.textContent?.trim().replace(/\s+/g, " ") || "")
);
for (const label of ["About", "Store"]) {
  if (!footerLabels.includes(label)) {
    findings.push(`/: footer sitemap should include ${label}`);
  }
}
for (const label of ["홈", "브랜드 소개"]) {
  if (footerLabels.includes(label)) {
    findings.push(`/: footer sitemap should align with simplified top nav and omit ${label}`);
  }
}

for (const path of ["/", "/landing-dynamic", "/dtx", "/products", "/evidence", "/brand/about", "/support/faq"]) {
  await expectNoVisibleAliasLinks(page, path, findings);
}

await expectOverviewScrollSubnav(
  page,
  "/dtx/torticollis",
  "DTx 섹션 내비게이션",
  [
    { label: "개요", path: "/dtx", hash: "#dtx-overview" },
    { label: "사경재활", path: "/dtx", hash: "#dtx-torticollis" },
    { label: "호흡재활", path: "/dtx", hash: "#dtx-respiratory" },
    { label: "연구·임상", path: "/dtx", hash: "#dtx-evidence" },
    { label: "자료실·문의", path: "/dtx", hash: "#dtx-resources" },
  ],
  findings
);

await expectOverviewScrollSubnav(
  page,
  "/evidence/research",
  "Evidence 섹션 내비게이션",
  [
    { label: "개요", path: "/evidence", hash: "#evidence-overview" },
    { label: "연구·특허", path: "/evidence", hash: "#evidence-research" },
    { label: "임상·인증", path: "/evidence", hash: "#evidence-clinical" },
    { label: "안전·표현 기준", path: "/evidence", hash: "#evidence-safety" },
  ],
  findings
);

await expectOverviewScrollSubnav(
  page,
  "/products/ibrain-mattress",
  "제품 섹션 내비게이션",
  [
    { label: "개요", path: "/products", hash: "#products-overview" },
    { label: "아이브레인 바디매트리스", path: "/products", hash: "#product-ibrain" },
    { label: "구매 전 확인", path: "/products", hash: "#product-buying-guide" },
  ],
  findings
);

await expectOverviewScrollSubnav(
  page,
  "/dtx",
  "DTx 섹션 내비게이션",
  [
    { label: "개요", path: "/dtx", hash: "#dtx-overview" },
    { label: "사경재활", path: "/dtx", hash: "#dtx-torticollis" },
    { label: "호흡재활", path: "/dtx", hash: "#dtx-respiratory" },
    { label: "연구·임상", path: "/dtx", hash: "#dtx-evidence" },
    { label: "자료실·문의", path: "/dtx", hash: "#dtx-resources" },
  ],
  findings
);

await expectOverviewScrollSubnav(
  page,
  "/evidence",
  "Evidence 섹션 내비게이션",
  [
    { label: "개요", path: "/evidence", hash: "#evidence-overview" },
    { label: "연구·특허", path: "/evidence", hash: "#evidence-research" },
    { label: "임상·인증", path: "/evidence", hash: "#evidence-clinical" },
    { label: "안전·표현 기준", path: "/evidence", hash: "#evidence-safety" },
  ],
  findings
);

await expectOverviewScrollSubnav(
  page,
  "/products",
  "제품 섹션 내비게이션",
  [
    { label: "개요", path: "/products", hash: "#products-overview" },
    { label: "아이브레인 바디매트리스", path: "/products", hash: "#product-ibrain" },
    { label: "구매 전 확인", path: "/products", hash: "#product-buying-guide" },
  ],
  findings
);

for (const check of [
  { path: "/dtx/torticollis", ariaLabel: "DTx 섹션 내비게이션", label: "사경재활" },
  { path: "/dtx/respiratory", ariaLabel: "DTx 섹션 내비게이션", label: "호흡재활" },
  { path: "/dtx/aiortho-app", ariaLabel: "DTx 섹션 내비게이션", label: "사경재활" },
  { path: "/dtx/resources", ariaLabel: "DTx 섹션 내비게이션", label: "자료실·문의" },
  { path: "/evidence/research", ariaLabel: "Evidence 섹션 내비게이션", label: "연구·특허" },
  { path: "/evidence/clinical", ariaLabel: "Evidence 섹션 내비게이션", label: "임상·인증" },
  { path: "/evidence/safety", ariaLabel: "Evidence 섹션 내비게이션", label: "안전·표현 기준" },
  { path: "/products/ibrain-mattress", ariaLabel: "제품 섹션 내비게이션", label: "아이브레인 바디매트리스" },
  { path: "/products/carry-bag", ariaLabel: "제품 섹션 내비게이션", label: "아이브레인 바디매트리스" },
]) {
  await expectActiveSubnav(page, check.path, check.ariaLabel, check.label, findings);
}

for (const check of [
  { path: "/dtx", label: "DTx", exact: true },
  { path: "/dtx/torticollis", label: "DTx", exact: false },
  { path: "/evidence", label: "Evidence", exact: true },
  { path: "/evidence/research", label: "Evidence", exact: false },
  { path: "/products", label: "Products", exact: true },
  { path: "/products/ibrain-mattress", label: "Products", exact: false },
  { path: "/support/faq", label: "Products", exact: false },
]) {
  await expectTopNavState(page, check.path, check.label, { exact: check.exact }, findings);
}

await page.goto(`${baseUrl}/products`, { waitUntil: "networkidle" });
const productHeader = page.locator('header[role="banner"]');
const productHeaderText = ((await productHeader.textContent()) || "").replace(/\s+/g, "");
if (productHeaderText.includes("쇼핑몰에서보기쇼핑몰")) {
  findings.push("/products: product header CTA should not duplicate desktop/mobile Store labels");
}
const productStoreHref = await productHeader
  .getByRole("link", { name: /쇼핑몰로 이동|Store|쇼핑몰에서 보기|쇼핑몰/ })
  .first()
  .getAttribute("href");
if (productStoreHref !== "/shop") {
  findings.push(`/products: Store CTA should point to /shop draft, got ${productStoreHref || "missing href"}`);
}

const productDetailHrefs = await page
  .getByRole("link", { name: "상품 상세 보기" })
  .evaluateAll((links) => links.map((link) => link.getAttribute("href") || ""));
for (const expectedHref of [
  "/shop/products/ibrain-mattress",
  "/shop/products/carry-bag",
]) {
  if (!productDetailHrefs.includes(expectedHref)) {
    findings.push(`/products: 상품 상세 보기 should include shop target ${expectedHref}, got ${productDetailHrefs.join(", ") || "none"}`);
  }
}

const productGuideHrefs = await page
  .getByRole("link", { name: /사용 가이드 보기|쇼핑몰 사용 가이드/ })
  .evaluateAll((links) => links.map((link) => link.getAttribute("href") || ""));
if (!productGuideHrefs.includes("/shop/products/ibrain-mattress#usage-guide")) {
  findings.push(`/products: usage guide should point to shop product guide anchor, got ${productGuideHrefs.join(", ") || "none"}`);
}

await page.goto(`${baseUrl}/shop`, { waitUntil: "networkidle" });
const shopInfo = await page.evaluate(() => ({
  h1: [...document.querySelectorAll("h1")].map((node) => node.textContent?.trim()).join(" "),
  body: document.body.textContent || "",
  header: document.querySelector(".shop-store-header")?.textContent || "",
  portalNavCount: document.querySelectorAll('header[role="banner"] nav[aria-label="주 내비게이션"]').length,
  mattressTarget: Boolean(document.getElementById("shop-product-ibrain-mattress")),
  bagTarget: Boolean(document.getElementById("shop-product-carry-bag")),
  guideTarget: Boolean(document.getElementById("usage-guide")),
}));
for (const token of ["iBrain Shop Draft", "초안", "아이브레인 바디매트리스", "전용 휴대용 방수 가방", "결제·회원·PG 미연동", "장바구니", "데모 주문"]) {
  if (!shopInfo.body.includes(token) && !shopInfo.h1.includes(token)) {
    findings.push(`/shop: draft shop page should include ${token}`);
  }
}
for (const token of ["iBrain Store", "Store Home", "Cart", "Orders", "Support", "aibrio.net"]) {
  if (!shopInfo.header.includes(token)) {
    findings.push(`/shop: standalone store header should include ${token}`);
  }
}
for (const token of ["DTx", "Evidence", "About", "Contact"]) {
  if (shopInfo.header.includes(token)) {
    findings.push(`/shop: standalone store header should not reuse portal nav token ${token}`);
  }
}
if (shopInfo.portalNavCount !== 0) {
  findings.push("/shop: should not render portal global nav in store shell");
}
for (const [name, exists] of Object.entries({
  "body mattress anchor": shopInfo.mattressTarget,
  "carry bag anchor": shopInfo.bagTarget,
  "usage guide anchor": shopInfo.guideTarget,
})) {
  if (!exists) {
    findings.push(`/shop: missing ${name}`);
  }
}

for (const check of [
  { path: "/shop/cart", h1: "장바구니", body: "데모 주문 정보 입력" },
  { path: "/shop/checkout", h1: "데모 주문 정보 입력", body: "데모 주문 진행" },
  { path: "/shop/order-demo-complete", h1: "데모 주문 흐름이 완료되었습니다", body: "실제 승인 없음" },
  { path: "/shop/orders/lookup", h1: "주문조회", body: "입력한 정보로 조회되는 데모 주문이 없습니다" },
]) {
  await page.goto(`${baseUrl}${check.path}`, { waitUntil: "networkidle" });
  const routeInfo = await page.evaluate(() => ({
    h1: [...document.querySelectorAll("h1")].map((node) => node.textContent?.trim()).join(" "),
    body: document.body.textContent || "",
  }));
  if (!routeInfo.h1.includes(check.h1)) {
    findings.push(`${check.path}: expected h1 ${check.h1}`);
  }
  if (!routeInfo.body.includes(check.body)) {
    findings.push(`${check.path}: expected body token ${check.body}`);
  }
}

await page.goto(`${baseUrl}/dtx`, { waitUntil: "networkidle" });
const dtxBodyText = await page.locator("body").textContent();
if ((dtxBodyText || "").includes("더 자세히 보기")) {
  findings.push("/dtx: redundant 더 자세히 보기 CTA should be removed from one-page DTx cards");
}

await page.goto(`${baseUrl}/products`, { waitUntil: "networkidle" });
await assertNoVisibleReviewNav(page.locator('nav[aria-label="제품 섹션 내비게이션"]'), "product subnav", findings);
await assertNoVisibleReviewNav(page.locator("footer"), "footer nav", findings);

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "메뉴 열기" }).click();
const mobileDrawer = page.locator("#mobile-drawer");
const productLink = mobileDrawer.getByRole("link", { name: /제품|Products/ }).first();
if (await productLink.count() > 0) {
  await productLink.hover();
}
await assertNoVisibleReviewNav(mobileDrawer, "mobile drawer nav", findings);

await browser.close();
if (findings.length) {
  console.error(findings.join("\n"));
  process.exit(1);
}
console.log("AiBrio route QA passed.");
