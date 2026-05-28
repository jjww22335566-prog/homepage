import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const readOptional = (file) => {
  const fullPath = path.join(root, file);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
};

const routeSource = read("src/site/routes.ts");
const appSource = read("src/app/App.tsx");
const contactSource = read("src/app/components/pages/ContactPage.tsx");
const redirectsSource = read("public/_redirects");
const navSource = read("src/site/navigation.ts");
const seoSource = read("src/site/seo.ts");
const evidenceSource = read("src/site/evidence.ts");
const productsSource = read("src/site/products.ts");
const shopSource = readOptional("src/site/shop.ts");
const operationalPagesSource = read("src/site/operational-pages.ts");
const globalHeaderSource = read("src/app/components/global/GlobalHeader.tsx");
const mobileDrawerSource = read("src/app/components/global/MobileDrawer.tsx");
const contactTypesSource = read("src/app/components/global/types.ts");
const sectionSubnavSource = read("src/app/components/global/SectionSubNav.tsx");
const globalComponentsCssSource = read("src/styles/global-components.css");
const landingPageSource = read("src/app/components/pages/LandingPage.tsx");
const productLandingPageSource = read("src/app/components/pages/ProductLandingPage.tsx");
const shopDraftPageSource = readOptional("src/app/components/pages/ShopDraftPage.tsx");
const dtxLandingPageSource = read("src/app/components/pages/DtxLandingPage.tsx");
const planningSitemapSource = read("../03_sitemap_ia.yaml");
const sitemapImportSource = read("src/imports/03_sitemap_ia.make.md");
const dynamicLandingPagePath = "src/app/components/pages/DynamicLandingPage.tsx";
const dynamicLandingPageSource = fs.existsSync(path.join(root, dynamicLandingPagePath))
  ? read(dynamicLandingPagePath)
  : "";

const failures = [];

function recordFailure(message) {
  failures.push(message);
}

function assertEqualArray(name, actual, expected) {
  if (actual.length !== expected.length || actual.some((item, index) => item !== expected[index])) {
    recordFailure(`${name} mismatch. Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

function extractBalanced(source, openIndex, openChar, closeChar) {
  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let index = openIndex; index < source.length; index += 1) {
    const char = source[index];

    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }

    if (char === "\"" || char === "'" || char === "`") {
      quote = char;
      continue;
    }

    if (char === openChar) {
      depth += 1;
    } else if (char === closeChar) {
      depth -= 1;
      if (depth === 0) {
        return source.slice(openIndex, index + 1);
      }
    }
  }

  throw new Error(`Could not extract balanced ${openChar}${closeChar} block`);
}

function getExportArray(source, exportName) {
  const declarationIndex = source.indexOf(`export const ${exportName}`);
  if (declarationIndex === -1) {
    throw new Error(`Missing export: ${exportName}`);
  }

  const equalsIndex = source.indexOf("=", declarationIndex);
  if (equalsIndex === -1) {
    throw new Error(`Missing initializer for export: ${exportName}`);
  }

  const arrayIndex = source.indexOf("[", equalsIndex);
  if (arrayIndex === -1) {
    throw new Error(`Missing array initializer for export: ${exportName}`);
  }

  return extractBalanced(source, arrayIndex, "[", "]");
}

function splitTopLevelObjects(arraySource) {
  const objects = [];
  let quote = null;
  let escaped = false;
  let objectDepth = 0;
  let objectStart = -1;

  for (let index = 0; index < arraySource.length; index += 1) {
    const char = arraySource[index];

    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }

    if (char === "\"" || char === "'" || char === "`") {
      quote = char;
      continue;
    }

    if (char === "{") {
      if (objectDepth === 0) {
        objectStart = index;
      }
      objectDepth += 1;
    } else if (char === "}") {
      objectDepth -= 1;
      if (objectDepth === 0 && objectStart !== -1) {
        objects.push(arraySource.slice(objectStart, index + 1));
        objectStart = -1;
      }
    }
  }

  return objects;
}

function extractField(objectSource, fieldName) {
  const fieldIndex = objectSource.indexOf(`${fieldName}:`);
  if (fieldIndex === -1) return "";

  const valueStart = fieldIndex + fieldName.length + 1;
  let quote = null;
  let escaped = false;

  for (let index = valueStart; index < objectSource.length; index += 1) {
    const char = objectSource[index];

    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }

    if (char === "\"" || char === "'" || char === "`") {
      quote = char;
      continue;
    }

    if (char === "," || char === "\n" || char === "}") {
      const rawValue = objectSource.slice(valueStart, index).trim();
      const stringMatch = rawValue.match(/^["'`](.*)["'`]$/s);
      return (stringMatch ? stringMatch[1] : rawValue).replace(/\s+/g, " ");
    }
  }

  return "";
}

function getObjectFields(source, exportName, fields) {
  return splitTopLevelObjects(getExportArray(source, exportName)).map((objectSource) =>
    Object.fromEntries(fields.map((field) => [field, extractField(objectSource, field)]))
  );
}

function getArrayExpressions(source, exportName) {
  return getExportArray(source, exportName)
    .slice(1, -1)
    .split("\n")
    .map((line) => line.trim().replace(/,$/, ""))
    .filter(Boolean);
}

function findByLabel(items, label) {
  return items.find((item) => item.label === label);
}

function getYamlUrlBlock(source, url) {
  const urlIndex = source.indexOf(`url: "${url}"`);
  if (urlIndex === -1) return "";

  const entryStart = source.lastIndexOf("\n        - id:", urlIndex);
  const nextEntry = source.indexOf("\n        - id:", urlIndex + 1);
  return source.slice(entryStart === -1 ? urlIndex : entryStart, nextEntry === -1 ? source.length : nextEntry);
}

const expectedRedirects = {
  "/solution": "/dtx",
  "/solution/aiortho-app": "/dtx/aiortho-app",
  "/partnership": "/contact?topic=dtx-partnership",
  "/product": "/products",
  "/product/ibody-mattress": "/products/ibrain-mattress",
  "/product/carry-bag": "/products/carry-bag",
  "/dtx/clinical": "/evidence/clinical",
  "/dtx/contact": "/contact?topic=dtx-partnership",
  "/partners": "/contact?topic=partners",
  "/support/contact": "/contact?topic=product",
  "/support/notice": "/notice",
  "/support/qna": "/qna",
  "/store": "/shop",
  "/brand/research": "/evidence",
  "/evidence/patents": "/evidence/research",
  "/evidence/certifications": "/evidence/clinical",
  "/evidence/claims-faq": "/evidence/safety",
};

for (const [from, to] of Object.entries(expectedRedirects)) {
  const routePattern = JSON.stringify(from);
  if (!routeSource.includes(routePattern) || !routeSource.includes(to)) {
    recordFailure(`Missing route redirect contract: ${from} -> ${to}`);
  }

  const redirectLine = `${from} ${to} 301`;
  if (!redirectsSource.includes(redirectLine)) {
    recordFailure(`Missing public/_redirects line: ${redirectLine}`);
  }
}

const forbiddenRedirectLines = [
  "/partnership /dtx/contact 301",
  "/dtx/resources /contact?topic=dtx-partnership 301",
  "/notice /support/notice 301",
  "/qna /support/qna 301",
  "/contact /support/contact 301",
  "/evidence/research /evidence/patents 301",
  "/evidence/clinical /evidence/certifications 301",
  "/evidence/safety /evidence/claims-faq 301",
];

for (const line of forbiddenRedirectLines) {
  if (redirectsSource.includes(line)) {
    recordFailure(`Forbidden v2.1 redirect remains: ${line}`);
  }
}

const globalNavItems = getObjectFields(navSource, "GLOBAL_NAV_ITEMS", ["label", "url"]);
assertEqualArray(
  "GLOBAL_NAV_ITEMS labels",
  globalNavItems.map((item) => item.label),
  ["DTx", "Products", "Evidence", "About", "Contact"]
);
assertEqualArray(
  "GLOBAL_NAV_ITEMS urls",
  globalNavItems.map((item) => item.url),
  [
    "SITE_ROUTES.dtx.landing",
    "SITE_ROUTES.product.landing",
    "SITE_ROUTES.evidence.landing",
    "SITE_ROUTES.brand.about",
    "SITE_ROUTES.contact",
  ]
);

const productNavItems = getObjectFields(navSource, "PRODUCT_GLOBAL_NAV_ITEMS", ["label", "url"]);
assertEqualArray(
  "PRODUCT_GLOBAL_NAV_ITEMS labels",
  productNavItems.map((item) => item.label),
  ["전체 제품", "아이브레인 바디매트리스", "전용 휴대용 방수 가방", "고객지원", "고객후기"]
);
assertEqualArray(
  "PRODUCT_GLOBAL_NAV_ITEMS urls",
  productNavItems.map((item) => item.url),
  [
    "/products#products-overview",
    "/products#product-ibrain",
    "/products#product-bag",
    "SITE_ROUTES.support.faq",
    "SITE_ROUTES.review",
  ]
);
if (!navSource.includes("children: PRODUCT_GLOBAL_NAV_ITEMS")) {
  recordFailure("GLOBAL_NAV_ITEMS product children must use PRODUCT_GLOBAL_NAV_ITEMS");
}
const productOverviewItems = getObjectFields(navSource, "PRODUCT_OVERVIEW_NAV_ITEMS", ["label", "url"]);
assertEqualArray(
  "PRODUCT_OVERVIEW_NAV_ITEMS labels",
  productOverviewItems.map((item) => item.label),
  ["개요", "아이브레인 바디매트리스", "구매 전 확인"]
);
assertEqualArray(
  "PRODUCT_OVERVIEW_NAV_ITEMS urls",
  productOverviewItems.map((item) => item.url),
  [
    "/products#products-overview",
    "/products#product-ibrain",
    "/products#product-buying-guide",
  ]
);
if (!navSource.includes("export const PRODUCT_SUBNAV: SubNavItem[] = PRODUCT_OVERVIEW_NAV_ITEMS;")) {
  recordFailure("PRODUCT_SUBNAV must be the on-page PRODUCT_OVERVIEW_NAV_ITEMS alias");
}
for (const fragment of ["product_landing", "label: \"제품 랜딩\"", "product_evidence", "product_safety", "label: \"Evidence\"", "label: \"Safety\""]) {
  if (
    getExportArray(navSource, "PRODUCT_GLOBAL_NAV_ITEMS").includes(fragment) ||
    getExportArray(navSource, "PRODUCT_OVERVIEW_NAV_ITEMS").includes(fragment)
  ) {
    recordFailure(`Product nav must not include absorbed or Evidence-owned item: ${fragment}`);
  }
}

const dtxSubnav = getObjectFields(navSource, "DTX_NAV_ITEMS", ["label", "url"]);
assertEqualArray(
  "DTX_NAV_ITEMS labels",
  dtxSubnav.map((item) => item.label),
  ["개요", "사경재활", "호흡재활", "연구·임상", "자료실·문의"]
);
assertEqualArray(
  "DTX_NAV_ITEMS urls",
  dtxSubnav.map((item) => item.url),
  [
    "/dtx#dtx-overview",
    "/dtx#dtx-torticollis",
    "/dtx#dtx-respiratory",
    "/dtx#dtx-evidence",
    "/dtx#dtx-resources",
  ]
);
if (!navSource.includes("children: DTX_NAV_ITEMS")) {
  recordFailure("GLOBAL_NAV_ITEMS DTx children must use DTX_NAV_ITEMS");
}
if (!navSource.includes("export const DTX_SUBNAV: SubNavItem[] = DTX_NAV_ITEMS;")) {
  recordFailure("DTX_SUBNAV must share DTX_NAV_ITEMS with the DTx dropdown");
}

for (const fragment of ["AIBRIO_STORE_GUIDE_URL", "#usage-guide"]) {
  if (!productsSource.includes(fragment)) {
    recordFailure(`products.ts must expose the shop usage-guide target: ${fragment}`);
  }
}

for (const fragment of [
  "SHOP_DRAFT_URL",
  "\"/shop\"",
  "\"/shop/products/ibrain-mattress\"",
  "\"/shop/products/carry-bag\"",
  "SHOP_DRAFT_GUIDE_URL",
  "SHOP_HOSTNAMES",
  "shop.aibrio.net",
  "isShopHostname",
]) {
  if (!shopSource.includes(fragment)) {
    recordFailure(`shop.ts must expose Cloudflare draft shop contract: ${fragment}`);
  }
}

for (const fragment of [
  "ShopDraftPage",
  "초안",
  "아이브레인 바디매트리스",
  "전용 휴대용 방수 가방",
  "usage-guide",
  "결제·회원·PG 미연동",
]) {
  if (!shopDraftPageSource.includes(fragment)) {
    recordFailure(`ShopDraftPage must render a transparent draft shop page: ${fragment}`);
  }
}

for (const fragment of [
  "SHOP_DRAFT_PRODUCT_URLS.bodyMattress",
  "SHOP_DRAFT_PRODUCT_URLS.carryBag",
  "SHOP_DRAFT_GUIDE_URL",
  "secondaryExternal",
]) {
  if (!productLandingPageSource.includes(fragment)) {
    recordFailure(`ProductLandingPage must route product CTAs and usage guide to the draft shop: ${fragment}`);
  }
}
for (const fragment of ["MATTRESS_DETAIL_POINTS", "제품 역할", "방수 가방 연결", "product-media-slot__frame--mattress-card"]) {
  if (!productLandingPageSource.includes(fragment)) {
    recordFailure(`ProductLandingPage must give the body mattress enough one-page detail: ${fragment}`);
  }
}
if (productLandingPageSource.includes('secondaryHref: "/support/how-to-use"')) {
  recordFailure("ProductLandingPage usage guide CTA must not keep the portal support/how-to-use target");
}
if (dtxLandingPageSource.includes("더 자세히 보기")) {
  recordFailure("DtxLandingPage must remove redundant detail CTAs after child pages became one-page sections");
}
for (const fragment of ["보호자 관찰", "촬영·기록", "반복 훈련", "기관 협력"]) {
  if (!dtxLandingPageSource.includes(fragment)) {
    recordFailure(`DtxLandingPage must deepen one-page DTx content: ${fragment}`);
  }
}

const evidenceSubnav = getObjectFields(navSource, "EVIDENCE_NAV_ITEMS", ["label", "url"]);
assertEqualArray(
  "EVIDENCE_NAV_ITEMS labels",
  evidenceSubnav.map((item) => item.label),
  ["개요", "연구·특허", "임상·인증", "안전·표현 기준"]
);
assertEqualArray(
  "EVIDENCE_NAV_ITEMS urls",
  evidenceSubnav.map((item) => item.url),
  [
    "/evidence#evidence-overview",
    "/evidence#evidence-research",
    "/evidence#evidence-clinical",
    "/evidence#evidence-safety",
  ]
);
if (!navSource.includes("children: EVIDENCE_NAV_ITEMS")) {
  recordFailure("GLOBAL_NAV_ITEMS Evidence children must use EVIDENCE_NAV_ITEMS");
}
if (!navSource.includes("export const EVIDENCE_SUBNAV: SubNavItem[] = EVIDENCE_NAV_ITEMS;")) {
  recordFailure("EVIDENCE_SUBNAV must share EVIDENCE_NAV_ITEMS with the Evidence dropdown");
}

const brandSubnav = getObjectFields(navSource, "BRAND_NAV_ITEMS", ["label", "url"]);
assertEqualArray(
  "BRAND_NAV_ITEMS labels",
  brandSubnav.map((item) => item.label),
  ["회사소개"]
);
assertEqualArray(
  "BRAND_NAV_ITEMS urls",
  brandSubnav.map((item) => item.url),
  ["SITE_ROUTES.brand.about"]
);
if (!navSource.includes("id: \"brand\"") || !navSource.includes("label: \"About\"")) {
  recordFailure("GLOBAL_NAV_ITEMS brand item must be labeled About");
}
if (!getExportArray(navSource, "GLOBAL_NAV_ITEMS").includes("id: \"brand\"")) {
  recordFailure("GLOBAL_NAV_ITEMS must include brand/About item");
}
if (getExportArray(navSource, "GLOBAL_NAV_ITEMS").includes("label: \"회사소개\"")) {
  recordFailure("GLOBAL_NAV_ITEMS must not expose 회사소개 as the top-level label");
}
if (!navSource.includes("export const BRAND_SUBNAV: SubNavItem[] = BRAND_NAV_ITEMS;")) {
  recordFailure("BRAND_SUBNAV must share BRAND_NAV_ITEMS with the About section subnav");
}
for (const fragment of ["brand_evidence", "label: \"근거·안전\""]) {
  if (getExportArray(navSource, "BRAND_NAV_ITEMS").includes(fragment)) {
    recordFailure(`Company nav must not include Evidence-owned item: ${fragment}`);
  }
}

const supportSubnav = getObjectFields(navSource, "SUPPORT_SUBNAV", ["label", "url"]);
if (findByLabel(supportSubnav, "공지사항")?.url !== "SITE_ROUTES.notice") {
  recordFailure("SUPPORT_SUBNAV 공지사항 must use SITE_ROUTES.notice");
}
if (findByLabel(supportSubnav, "상품 Q&A")?.url !== "SITE_ROUTES.qna") {
  recordFailure("SUPPORT_SUBNAV 상품 Q&A must use SITE_ROUTES.qna");
}

const footerSiteLabels = getObjectFields(navSource, "FOOTER_SITE_LINKS", ["label", "url"]).map(
  (item) => item.label
);
assertEqualArray(
  "FOOTER_SITE_LINKS labels",
  footerSiteLabels,
  ["DTx", "Products", "Evidence", "About", "Contact", "Store", "고객후기"]
);
const footerSiteLinks = getObjectFields(navSource, "FOOTER_SITE_LINKS", ["label", "url"]);
if (findByLabel(footerSiteLinks, "Store")?.url !== "SHOP_DRAFT_URL") {
  recordFailure("FOOTER_SITE_LINKS Store must use SHOP_DRAFT_URL");
}
if (footerSiteLabels.includes("Partners")) {
  recordFailure("FOOTER_SITE_LINKS must not expose Partners as an active site link");
}

const footerCsLinks = getObjectFields(navSource, "FOOTER_CS_LINKS", ["label", "url"]);
if (findByLabel(footerCsLinks, "공지사항")?.url !== "SITE_ROUTES.notice") {
  recordFailure("FOOTER_CS_LINKS 공지사항 must use SITE_ROUTES.notice");
}
if (findByLabel(footerCsLinks, "상품 Q&A")?.url !== "SITE_ROUTES.qna") {
  recordFailure("FOOTER_CS_LINKS 상품 Q&A must use SITE_ROUTES.qna");
}
if (findByLabel(footerCsLinks, "기술도입·제휴 문의")?.url !== "/contact?topic=dtx-partnership") {
  recordFailure("FOOTER_CS_LINKS 기술도입·제휴 문의 must use /contact?topic=dtx-partnership");
}

const evidenceSections = getObjectFields(evidenceSource, "EVIDENCE_SECTIONS", ["title", "href"]);
assertEqualArray(
  "EVIDENCE_SECTIONS hrefs",
  evidenceSections.map((item) => item.href),
  ["/evidence#evidence-research", "/evidence#evidence-clinical", "/evidence#evidence-safety"]
);
assertEqualArray(
  "EVIDENCE_SECTIONS titles",
  evidenceSections.map((item) => item.title),
  ["연구·특허", "임상·인증", "안전·표현"]
);

const implementedPaths = getArrayExpressions(routeSource, "IMPLEMENTED_PATHS");
assertEqualArray("IMPLEMENTED_PATHS", implementedPaths, [
  "SITE_ROUTES.landing",
  "SITE_ROUTES.landingDynamic",
  "SITE_ROUTES.contact",
  "SITE_ROUTES.review",
  "SITE_ROUTES.notice",
  "SITE_ROUTES.qna",
  "SITE_ROUTES.dtx.landing",
  "SITE_ROUTES.dtx.torticollis",
  "SITE_ROUTES.dtx.respiratory",
  "SITE_ROUTES.dtx.aiorthoApp",
  "SITE_ROUTES.dtx.resources",
  "SITE_ROUTES.product.landing",
  "SITE_ROUTES.product.bodyMattress",
  "SITE_ROUTES.product.carryBag",
  "SITE_ROUTES.shop.landing",
  "SITE_ROUTES.shop.products",
  "SITE_ROUTES.shop.bodyMattress",
  "SITE_ROUTES.shop.carryBag",
  "SITE_ROUTES.shop.cart",
  "SITE_ROUTES.shop.checkout",
  "SITE_ROUTES.shop.orderDemoComplete",
  "SITE_ROUTES.shop.ordersLookup",
  "SITE_ROUTES.shop.support",
  "SITE_ROUTES.shop.legal",
  "SITE_ROUTES.evidence.landing",
  "SITE_ROUTES.evidence.research",
  "SITE_ROUTES.evidence.clinical",
  "SITE_ROUTES.evidence.safety",
  "SITE_ROUTES.support.faq",
  "SITE_ROUTES.support.howToUse",
  "SITE_ROUTES.support.care",
  "SITE_ROUTES.legal.terms",
  "SITE_ROUTES.legal.privacy",
  "SITE_ROUTES.brand.about",
]);

for (const fragment of [
  "shop: {",
  "landing: \"/shop\"",
  "products: \"/shop/products\"",
  "bodyMattress: \"/shop/products/ibrain-mattress\"",
  "carryBag: \"/shop/products/carry-bag\"",
  "cart: \"/shop/cart\"",
  "checkout: \"/shop/checkout\"",
  "orderDemoComplete: \"/shop/order-demo-complete\"",
  "ordersLookup: \"/shop/orders/lookup\"",
  "pendingPrefix: \"/shop/\"",
  "pathname.startsWith(\"/shop\")",
]) {
  if (!routeSource.includes(fragment)) {
    recordFailure(`routes.ts must expose draft shop routing: ${fragment}`);
  }
}

for (const fragment of [
  "ShopDraftPage",
  "isShopHostname",
  "getEffectivePath",
  "SITE_ROUTES.shop.landing",
  "SITE_ROUTES.shop.cart",
  "SITE_ROUTES.shop.checkout",
  "SITE_ROUTES.shop.orderDemoComplete",
  "SITE_ROUTES.shop.bodyMattress",
  "SITE_ROUTES.shop.carryBag",
]) {
  if (!appSource.includes(fragment)) {
    recordFailure(`App must route draft shop paths and hostnames: ${fragment}`);
  }
}

const expectedRouteAliases = {
  "/dtx/torticollis": ["SITE_ROUTES.dtx.landing", "dtx-torticollis"],
  "/dtx/respiratory": ["SITE_ROUTES.dtx.landing", "dtx-respiratory"],
  "/dtx/aiortho-app": ["SITE_ROUTES.dtx.landing", "dtx-torticollis-aiortho"],
  "/dtx/resources": ["SITE_ROUTES.dtx.landing", "dtx-resources"],
  "/products/ibrain-mattress": ["SITE_ROUTES.product.landing", "product-ibrain"],
  "/products/carry-bag": ["SITE_ROUTES.product.landing", "product-bag"],
  "/evidence/research": ["SITE_ROUTES.evidence.landing", "evidence-research"],
  "/evidence/clinical": ["SITE_ROUTES.evidence.landing", "evidence-clinical"],
  "/evidence/safety": ["SITE_ROUTES.evidence.landing", "evidence-safety"],
};
if (!routeSource.includes("export const ROUTE_ALIAS_ANCHORS")) {
  recordFailure("routes.ts must export ROUTE_ALIAS_ANCHORS");
}
for (const [aliasPath, [canonical, anchor]] of Object.entries(expectedRouteAliases)) {
  const entryPattern = `${JSON.stringify(aliasPath)}: { canonical: ${canonical}, anchor: ${JSON.stringify(anchor)} }`;
  if (!routeSource.includes(entryPattern)) {
    recordFailure(`ROUTE_ALIAS_ANCHORS missing ${entryPattern}`);
  }
}
const expectedRouteAliasDocs = {
  "/dtx/torticollis": ["/dtx", "dtx-torticollis"],
  "/dtx/respiratory": ["/dtx", "dtx-respiratory"],
  "/dtx/aiortho-app": ["/dtx", "dtx-torticollis-aiortho"],
  "/dtx/resources": ["/dtx", "dtx-resources"],
  "/products/ibrain-mattress": ["/products", "product-ibrain"],
  "/products/carry-bag": ["/products", "product-bag"],
  "/evidence/research": ["/evidence", "evidence-research"],
  "/evidence/clinical": ["/evidence", "evidence-clinical"],
  "/evidence/safety": ["/evidence", "evidence-safety"],
};
for (const [sourceName, source] of [
  ["03_sitemap_ia.yaml", planningSitemapSource],
  ["src/imports/03_sitemap_ia.make.md", sitemapImportSource],
]) {
  for (const fragment of [
    "version: \"v2.3.1\"",
    "url: \"/dtx#dtx-evidence\"",
    "url: \"/dtx#dtx-resources\"",
    "url: \"/products#product-ibrain\"",
    "url: \"/products#product-buying-guide\"",
    "url: \"/evidence#evidence-overview\"",
    "url: \"/evidence#evidence-research\"",
    "url: \"/evidence#evidence-clinical\"",
    "url: \"/evidence#evidence-safety\"",
    "label: \"안전·표현 기준\"",
  ]) {
    if (!source.includes(fragment)) {
      recordFailure(`${sourceName} must document section route aliases and anchors: ${fragment}`);
    }
  }

  for (const [aliasPath, [canonicalPath, anchor]] of Object.entries(expectedRouteAliasDocs)) {
    const block = getYamlUrlBlock(source, aliasPath);
    if (!block) {
      recordFailure(`${sourceName} missing alias URL block: ${aliasPath}`);
      continue;
    }

    for (const fragment of [
      "page_type: \"route_alias\"",
      "kind: \"alias\"",
      `canonical: "${canonicalPath}"`,
      `anchor: "${anchor}"`,
    ]) {
      if (!block.includes(fragment)) {
        recordFailure(`${sourceName} alias ${aliasPath} missing ${fragment}`);
      }
    }
  }

  for (const fragment of [
    "old: \"/dtx/resources\"",
    "redirect_recommendation: \"/contact?topic=dtx-partnership\"",
  ]) {
    if (source.includes(fragment)) {
      recordFailure(`${sourceName} must not document /dtx/resources as a contact redirect: ${fragment}`);
    }
  }
}
if (routeSource.includes("\"/evidence/claims-faq\": { canonical:")) {
  recordFailure("/evidence/claims-faq must remain a legacy redirect, not a route alias");
}

if (!routeSource.includes("landingDynamic: \"/landing-dynamic\"")) {
  recordFailure("SITE_ROUTES must expose /landing-dynamic as the alternate landing test route");
}

for (const fragment of [
  "import { DynamicLandingPage }",
  "[SITE_ROUTES.landingDynamic]: () => <DynamicLandingPage />",
]) {
  if (!appSource.includes(fragment)) {
    recordFailure(`App must render the alternate dynamic landing route: ${fragment}`);
  }
}

if (!seoSource.includes("\"/landing-dynamic\":")) {
  recordFailure("SEO metadata must include /landing-dynamic");
}

if (landingPageSource.includes("href=\"/landing-dynamic\"")) {
  recordFailure("Existing landing page should not expose the alternate dynamic landing variant in the primary scroll narrative");
}

if (!dynamicLandingPageSource) {
  recordFailure(`${dynamicLandingPagePath} must exist`);
} else {
  for (const fragment of [
    "export function DynamicLandingPage",
    "currentPath=\"/landing-dynamic\"",
    "기존 랜딩 보기",
    "prefers-reduced-motion",
    "data-landing-variant=\"dynamic-soft\"",
  ]) {
    if (!dynamicLandingPageSource.includes(fragment)) {
      recordFailure(`Dynamic landing must preserve soft-motion alternate landing behavior: ${fragment}`);
    }
  }
}

const forbiddenRouteRendererFragments = [
  "[SITE_ROUTES.partners]",
  "[SITE_ROUTES.dtx.contact]",
  "[SITE_ROUTES.evidence.patents]",
  "[SITE_ROUTES.evidence.certifications]",
  "[SITE_ROUTES.evidence.claimsFaq]",
];

for (const fragment of forbiddenRouteRendererFragments) {
  if (appSource.includes(fragment)) {
    recordFailure(`Redirect-only route still renders directly: ${fragment}`);
  }
}

const forbiddenSeoKeys = [
  "\"/dtx/resources\":",
  "\"/dtx/contact\":",
  "\"/evidence/patents\":",
  "\"/evidence/certifications\":",
  "\"/evidence/claims-faq\":",
  "\"/support/notice\":",
  "\"/support/qna\":",
  "\"/partners\":",
];

for (const fragment of forbiddenSeoKeys) {
  if (routeSource.includes(fragment) || appSource.includes(fragment)) continue;
  if (seoSource.includes(fragment)) {
    recordFailure(`Redirect-only SEO entry remains: ${fragment}`);
  }
}

const activeSurfaceFiles = [
  "src/site/evidence.ts",
  "src/site/navigation.ts",
  "src/app/components/global/types.ts",
  "src/app/components/global/GlobalHeader.tsx",
  "src/app/components/global/MobileDrawer.tsx",
  "src/app/components/pages/BrandAboutPage.tsx",
  "src/app/components/pages/DynamicLandingPage.tsx",
  "src/app/components/pages/EvidenceLandingPage.tsx",
  "src/app/components/pages/LandingPage.tsx",
  "src/app/components/pages/ProductLandingPage.tsx",
  "src/app/components/pages/ProductBoardPage.tsx",
  "src/app/components/pages/SupportFaqPage.tsx",
  "src/app/components/pages/SupportGuidePage.tsx",
  "src/app/components/pages/SupportCarePage.tsx",
  "src/app/components/pages/DtxLandingPage.tsx",
];

const forbiddenActiveLinks = [
  "href=\"/dtx/torticollis\"",
  "href=\"/dtx/respiratory\"",
  "href=\"/dtx/aiortho-app\"",
  "href=\"/dtx/contact\"",
  "href=\"/dtx/resources\"",
  "href=\"/products/ibrain-mattress\"",
  "href=\"/products/carry-bag\"",
  "href=\"/evidence/research\"",
  "href=\"/evidence/clinical\"",
  "href=\"/evidence/safety\"",
  "href: \"/dtx/torticollis\"",
  "href: \"/dtx/respiratory\"",
  "href: \"/dtx/aiortho-app\"",
  "href: \"/dtx/resources\"",
  "href: \"/products/ibrain-mattress\"",
  "href: \"/products/carry-bag\"",
  "href: \"/evidence/research\"",
  "href: \"/evidence/clinical\"",
  "href: \"/evidence/safety\"",
  "href=\"/support/notice\"",
  "href=\"/support/qna\"",
  "href=\"/partners\"",
  "SITE_ROUTES.dtx.contact",
  "SITE_ROUTES.dtx.resources",
  "SITE_ROUTES.partners",
];

for (const file of activeSurfaceFiles) {
  const source = read(file);
  for (const fragment of forbiddenActiveLinks) {
    if (source.includes(fragment)) {
      recordFailure(`${file} still exposes deprecated active link: ${fragment}`);
    }
  }
}

for (const file of [
  "src/app/components/pages/AiorthoAppPage.tsx",
  "src/app/components/pages/DtxTorticollisPage.tsx",
  "src/app/components/pages/DtxRespiratoryPage.tsx",
  "src/app/components/pages/DtxResourcesPage.tsx",
  "src/app/components/pages/ProductBodyMattressPage.tsx",
  "src/app/components/pages/ProductCarryBagPage.tsx",
  "src/app/components/pages/EvidencePlaceholderPage.tsx",
  "src/app/components/pages/EvidenceSafetyPage.tsx",
]) {
  if (fs.existsSync(path.join(root, file))) {
    recordFailure(`${file} should be removed; child routes render canonical one-page scroll sections`);
  }
}

if (!contactTypesSource.includes("return \"/contact?topic=dtx-partnership\"")) {
  recordFailure("resolveContactUrl must route DTx contexts to /contact?topic=dtx-partnership");
}
for (const fragment of ["isProductNavPath", "isProductSupportNavPath"]) {
  if (!contactTypesSource.includes(`export function ${fragment}`)) {
    recordFailure(`Global route helpers must expose ${fragment}`);
  }
}
for (const fragment of ["return \"/dtx/contact\"", "return \"mailto:hello@aibrio.net\""]) {
  if (contactTypesSource.includes(fragment)) {
    recordFailure(`Contact resolver still points at retired contact endpoint: ${fragment}`);
  }
}

const requiredHeaderFragments = [
  "resolveHeaderContext",
  "headerContext === \"product\"",
  "isProductNavPath(currentPath)",
  "SHOP_DRAFT_URL",
  "getTopNavAriaCurrent",
  "aria-current={getTopNavAriaCurrent(item, currentPath)}",
  "aria-label=\"쇼핑몰로 이동\"",
  "gc-header-cta-label",
  "<span>Store</span>",
];

for (const fragment of requiredHeaderFragments) {
  if (!globalHeaderSource.includes(fragment)) {
    recordFailure(`GlobalHeader must preserve v2.2/product CTA behavior: ${fragment}`);
  }
}

for (const fragment of ["PRODUCT_CONTEXT_NAV", "SUPPORT_SUBNAV", "renderSimpleNav"]) {
  if (globalHeaderSource.includes(fragment)) {
    recordFailure(`GlobalHeader desktop nav must use GLOBAL_NAV_ITEMS, not duplicate section tabs: ${fragment}`);
  }
}

for (const fragment of ["gc-header-cta-short\">쇼핑몰", "gc-header-cta-full\">쇼핑몰에서 보기"]) {
  if (globalHeaderSource.includes(fragment)) {
    recordFailure(`GlobalHeader product Store CTA must use a single DOM label, not duplicate responsive labels: ${fragment}`);
  }
}

for (const fragment of ["--aibrio-header-height-current", "document.documentElement.style.setProperty"]) {
  if (!globalHeaderSource.includes(fragment)) {
    recordFailure(`GlobalHeader must expose current sticky header height: ${fragment}`);
  }
}

for (const fragment of [
  "sticky = true",
  "gc-section-subnav-inner",
  "var(--aibrio-header-height-current, 80px)",
]) {
  if (!sectionSubnavSource.includes(fragment)) {
    recordFailure(`SectionSubNav must stay sticky and support content-aligned subnav: ${fragment}`);
  }
}

for (const fragment of [
  ".gc-section-subnav-inner",
  "max-width: 1200px",
  "mask-image",
  "scroll-snap-type: x proximity",
  ".gc-section-subnav-list::-webkit-scrollbar",
]) {
  if (!globalComponentsCssSource.includes(fragment)) {
    recordFailure(`Global component CSS must support content-aligned sticky subnav: ${fragment}`);
  }
}

for (const [file, fragments] of [
  [
    "src/app/components/pages/DtxLandingPage.tsx",
    ["initialAnchor?: string", "DTX_NAV_ITEMS", "dtx-evidence", "dtx-resources", "dtx-torticollis-aiortho"],
  ],
  [
    "src/app/components/pages/ProductLandingPage.tsx",
    ["initialAnchor?: string", "PRODUCT_OVERVIEW_NAV_ITEMS", "product-buying-guide"],
  ],
  [
    "src/app/components/pages/EvidenceLandingPage.tsx",
    ["initialAnchor?: string", "EVIDENCE_NAV_ITEMS", "evidence-research", "evidence-clinical", "evidence-safety"],
  ],
]) {
  const source = read(file);
  for (const fragment of fragments) {
    if (!source.includes(fragment)) {
      recordFailure(`${file} must keep overview subnav as one-page scroll narrative: ${fragment}`);
    }
  }
}

for (const fragment of [
  "aria-current={isActive ? (item.url.includes(\"#\") ? \"location\" : \"page\") : undefined}",
  "currentPath.split(\"#\")[0]",
]) {
  if (!sectionSubnavSource.includes(fragment)) {
    recordFailure(`SectionSubNav must support hash-location active state: ${fragment}`);
  }
}

for (const [aliasPath, canonicalPath] of [
  ["\"/dtx/torticollis\":", "canonicalPath: \"/dtx\""],
  ["\"/dtx/respiratory\":", "canonicalPath: \"/dtx\""],
  ["\"/dtx/aiortho-app\":", "canonicalPath: \"/dtx\""],
  ["\"/dtx/resources\":", "canonicalPath: \"/dtx\""],
  ["\"/products/ibrain-mattress\":", "canonicalPath: \"/products\""],
  ["\"/products/carry-bag\":", "canonicalPath: \"/products\""],
  ["\"/shop\":", "canonicalPath: \"/shop\""],
  ["\"/shop/products/ibrain-mattress\":", "canonicalPath: \"/shop/products/ibrain-mattress\""],
  ["\"/shop/products/carry-bag\":", "canonicalPath: \"/shop/products/carry-bag\""],
  ["\"/evidence/research\":", "canonicalPath: \"/evidence\""],
  ["\"/evidence/clinical\":", "canonicalPath: \"/evidence\""],
  ["\"/evidence/safety\":", "canonicalPath: \"/evidence\""],
]) {
  const keyIndex = seoSource.indexOf(aliasPath);
  if (keyIndex === -1) {
    recordFailure(`SEO metadata missing alias entry ${aliasPath}`);
    continue;
  }
  const nextEntryIndex = seoSource.indexOf("\n  \"", keyIndex + aliasPath.length);
  const block = seoSource.slice(keyIndex, nextEntryIndex === -1 ? seoSource.length : nextEntryIndex);
  if (!block.includes(canonicalPath)) {
    recordFailure(`SEO alias ${aliasPath} must use ${canonicalPath}`);
  }
}

for (const file of ["public/sitemap.xml", "public/robots.txt"]) {
  if (!fs.existsSync(path.join(root, file))) {
    recordFailure(`${file} must exist`);
  }
}

for (const fragment of ["productContext", "isProductNavPath", "isProductSupportNavPath", "SHOP_DRAFT_URL", "쇼핑몰에서 보기"]) {
  if (!mobileDrawerSource.includes(fragment)) {
    recordFailure(`MobileDrawer must preserve product CTA behavior: ${fragment}`);
  }
}

for (const [file, currentPath] of [
  ["src/app/components/pages/SupportGuidePage.tsx", "currentPath=\"/support/how-to-use\""],
  ["src/app/components/pages/SupportCarePage.tsx", "currentPath=\"/support/care\""],
]) {
  const source = read(file);
  if (!source.includes("ProductPageLayout") || !source.includes(currentPath)) {
    recordFailure(`${file} must render inside ProductPageLayout with ${currentPath}`);
  }
}

if (!appSource.includes("getPathnameFromRouteTarget") || !appSource.includes("window.history.replaceState(null, \"\", redirectState.target)")) {
  recordFailure("App redirect handling must preserve query-string redirects.");
}

if (!contactSource.includes("메일 초안으로 보내기")) {
  recordFailure("Contact backend gate must use mail draft CTA in Phase 1.");
}

if (contactSource.includes("문의 보내기")) {
  recordFailure("Contact page still exposes generic submit copy instead of mail draft gate.");
}

for (const fragment of ["접수 완료", "success toast", "backend_ready"]) {
  if (contactSource.includes(fragment) || operationalPagesSource.includes(fragment)) {
    recordFailure(`Contact page exposes backend-ready state too early: ${fragment}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("v2.2 contract checks passed");
