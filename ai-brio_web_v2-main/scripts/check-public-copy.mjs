import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const scanRoots = ["src/app/components/pages", "src/site"];
const forbidden = [
  /치료\s*효과가\s*입증/g,
  /완치/g,
  /반드시\s*개선/g,
  /교정\s*효과\s*보장/g,
  /의료진\s*없이\s*충분/g,
  /식약처\s*허가\s*완료/g,
  /임상적으로\s*증명/g,
  /부작용\s*없음/g,
  /의학적으로\s*가장\s*우수/g,
];
const publicInternalWords = [
  /\bplaceholder\b/gi,
  /\bpending\b/gi,
  /\bTeaser\b/g,
  /\bPreview\b/g,
  /\bStep Later\b/g,
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    if (!/\.(ts|tsx)$/.test(entry.name)) return [];
    return [full];
  });
}

const findings = [];
for (const scanRoot of scanRoots) {
  const absRoot = path.join(root, scanRoot);
  if (!fs.existsSync(absRoot)) continue;
  for (const file of walk(absRoot)) {
    const raw = fs.readFileSync(file, "utf8");
    const text = raw
      .split("\n")
      .filter((line) => {
        const trimmed = line.trim();
        if (/^(export\s+)?type\s+/.test(trimmed)) return false;
        if (/^\/\//.test(trimmed)) return false;
        if (/type\s+\w+\s*=/.test(trimmed)) return false;
        if (/\b(interface|type)\s+\w+/.test(trimmed) && trimmed.endsWith("{")) return false;
        return true;
      })
      .join("\n");
    for (const pattern of forbidden) {
      if (pattern.test(text)) findings.push(`${file}: forbidden ${pattern}`);
      pattern.lastIndex = 0;
    }
    for (const pattern of publicInternalWords) {
      if (pattern.test(text)) findings.push(`${file}: public internal word ${pattern}`);
      pattern.lastIndex = 0;
    }
  }
}

if (findings.length) {
  console.error(findings.join("\n"));
  process.exit(1);
}
console.log("Public copy guardrails passed.");
