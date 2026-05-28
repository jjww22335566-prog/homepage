import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const siteOrigin = process.env.SITE_ORIGIN || "https://aibrio.pages.dev";
const routesSource = fs.readFileSync(path.join(root, "src/site/routes.ts"), "utf8");

const routeValuePattern = /^\s*[a-zA-Z0-9]+:\s*"([^"]+)"/gm;
const aliasPattern = /^\s*"([^"]+)":\s*\{\s*canonical:/gm;

const implementedPaths = new Set();
const aliasPaths = new Set();

const implementedBlockMatch = routesSource.match(/export const IMPLEMENTED_PATHS = \[([\s\S]*?)\] as const;/);
if (!implementedBlockMatch) {
  throw new Error("Could not find IMPLEMENTED_PATHS in src/site/routes.ts");
}

const routeValues = new Map();
for (const match of routesSource.matchAll(routeValuePattern)) {
  routeValues.set(match[0].trim().split(":")[0], match[1]);
}

for (const match of routesSource.matchAll(aliasPattern)) {
  aliasPaths.add(match[1]);
}

for (const line of implementedBlockMatch[1].split("\n")) {
  const pathMatch = line.match(/SITE_ROUTES\.([a-zA-Z0-9]+)(?:\.([a-zA-Z0-9]+))?/);
  if (!pathMatch) continue;

  const [, section, key] = pathMatch;
  const objectPattern = key
    ? new RegExp(`${section}:\\s*\\{[\\s\\S]*?${key}:\\s*"([^"]+)"`)
    : new RegExp(`${section}:\\s*"([^"]+)"`);
  const objectMatch = routesSource.match(objectPattern);
  if (!objectMatch) {
    throw new Error(`Could not resolve route for ${line.trim()}`);
  }
  implementedPaths.add(objectMatch[1]);
}

const canonicalPaths = [...implementedPaths]
  .filter((routePath) => !aliasPaths.has(routePath))
  .sort((a, b) => a.localeCompare(b));

function lastModifiedIso() {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cI"], {
      cwd: root,
      encoding: "utf8",
    }).trim();
  } catch {
    return new Date().toISOString();
  }
}

const lastmod = lastModifiedIso();
const entries = canonicalPaths
  .map((routePath) => {
    const loc = `${siteOrigin}${routePath === "/" ? "/" : routePath}`;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

fs.writeFileSync(path.join(root, "public/sitemap.xml"), xml);
