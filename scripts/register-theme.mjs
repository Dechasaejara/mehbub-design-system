#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig, packageName } from "./lib/config.mjs";

const { root } = loadConfig();
const slug = (process.argv[2] ?? "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
if (!slug) {
  console.error("Usage: pnpm register:theme client-name");
  process.exit(1);
}
const brandDir = path.join(root, "packages", `brand-${slug}`);
if (!fs.existsSync(brandDir)) {
  console.error(
    `Missing ${brandDir}. Create it with pnpm create-client --name=${slug} first.`,
  );
  process.exit(1);
}
const pascal = slug
  .replace(/^client-/, "")
  .split("-")
  .map((s) => s[0].toUpperCase() + s.slice(1))
  .join("");
const themeExport = `Client${pascal}Theme`;
const pkgName = packageName(`brand-${slug}`);

const notes = [];
const dashboardPkg = path.join(root, "apps/dashboard/package.json");
if (fs.existsSync(dashboardPkg)) {
  const pkg = JSON.parse(fs.readFileSync(dashboardPkg, "utf8"));
  pkg.dependencies = pkg.dependencies ?? {};
  if (!pkg.dependencies[pkgName]) {
    pkg.dependencies[pkgName] = "workspace:*";
    fs.writeFileSync(dashboardPkg, JSON.stringify(pkg, null, 2) + "\n");
    notes.push(`Added ${pkgName} to apps/dashboard dependencies`);
  }
}

const example = path.join(root, "examples/client-app-usage.md");
if (fs.existsSync(example)) {
  const block = `\n## ${pascal}\n\n\`\`\`tsx\nimport { ${themeExport} } from "${pkgName}";\n\`\`\`\n`;
  const current = fs.readFileSync(example, "utf8");
  if (!current.includes(pkgName)) {
    fs.writeFileSync(example, current.trimEnd() + "\n" + block);
    notes.push(`Documented ${pkgName} in examples/client-app-usage.md`);
  }
}

console.log(
  notes.length
    ? notes.join("\n")
    : `Theme ${pkgName} already registered in known consumers.`,
);
console.log(
  `Import ${themeExport} from "${pkgName}" in consumer apps and the dashboard studio as needed.`,
);
