import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const readIfExists = (file) => {
  const fullPath = path.join(root, file);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
};
const files = [
  "src/site/routes.ts",
  "src/site/navigation.ts",
  "src/site/seo.ts",
  "src/site/products.ts",
  "src/site/analytics.ts",
  "src/site/contact.ts",
  "src/site/types.ts",
  "src/app/App.tsx",
  "src/app/components/global/GlobalHeader.tsx",
  "src/app/components/global/MobileDrawer.tsx",
  "src/app/components/global/types.ts",
  "src/app/components/pages/ContactPage.tsx",
];

const combined = files.map(readIfExists).join("\n");
const required = [
  "/products",
  "/products/ibrain-mattress",
  "/evidence",
  "/evidence/safety",
  "/contact?topic=partners",
  "/contact?topic=dtx-partnership",
  "/contact?topic=evidence-updates",
  "/contact?topic=product",
  "CONTACT_TOPICS",
  "메일 초안으로 보내기",
  "MAX_REDIRECTS",
  "SectionErrorBoundary",
  "contact_topic_select",
  "contact_mailto_click",
  "iBrain",
  "쇼핑몰에서 보기",
];
const forbidden = [
  'landing: "/product"',
  'bodyMattress: "/product/ibody-mattress"',
  'canonicalPath: "/product"',
  'partners: "/partners"',
  'contact: "/dtx/contact"',
  'section: "partners"',
  'currentSection="partners"',
  'PartnersPage',
  'DtxContactPage',
  'ProductContactPage',
  'partnersMailtoClick',
  "장바구니 연동 대기",
];

const failures = [];
for (const file of files) {
  if (!fs.existsSync(path.join(root, file))) {
    failures.push(`Missing required file: ${file}`);
  }
}

for (const token of required) {
  if (!combined.includes(token)) failures.push(`Missing required token: ${token}`);
}
for (const token of forbidden) {
  if (combined.includes(token)) failures.push(`Forbidden legacy token: ${token}`);
}

if (!fs.existsSync(path.join(root, "public/_redirects"))) {
  failures.push("Missing public/_redirects");
}

const deletedFiles = [
  "src/app/components/pages/DtxContactPage.tsx",
  "src/app/components/pages/DtxResourcesPage.tsx",
  "src/app/components/pages/DtxRespiratoryPage.tsx",
  "src/app/components/pages/DtxTorticollisPage.tsx",
  "src/app/components/pages/AiorthoAppPage.tsx",
  "src/app/components/pages/ProductBodyMattressPage.tsx",
  "src/app/components/pages/ProductCarryBagPage.tsx",
  "src/app/components/pages/EvidencePlaceholderPage.tsx",
  "src/app/components/pages/EvidenceSafetyPage.tsx",
  "src/app/components/pages/PartnersPage.tsx",
  "src/app/components/pages/ProductContactPage.tsx",
  "src/site/partners.ts",
];

for (const file of deletedFiles) {
  if (fs.existsSync(path.join(root, file))) {
    failures.push(`Deprecated file still present: ${file}`);
  }
}

const redirects = read("public/_redirects");
const requiredRedirects = [
  "/partnership /contact?topic=dtx-partnership 301",
  "/dtx/contact /contact?topic=dtx-partnership 301",
  "/partners /contact?topic=partners 301",
  "/support/contact /contact?topic=product 301",
  "/dtx/clinical /evidence/clinical 301",
];

for (const line of requiredRedirects) {
  if (!redirects.includes(line)) {
    failures.push(`Missing redirect: ${line}`);
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("v2.1 static route checks passed");
