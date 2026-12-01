#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { loadConfig, packageName } from "./lib/config.mjs";

const { root, scope, registry, schemaVersion } = loadConfig();
const args = process.argv.slice(2);
const read = (name) => {
  const arg = args.find((x) => x.startsWith(`--${name}=`));
  return arg ? arg.split("=").slice(1).join("=") : undefined;
};
const force = args.includes("--force");
const slug = (read("name") || args.find((a) => !a.startsWith("--")) || "")
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
if (!slug) {
  console.error(
    `Usage: node scripts/create-client.mjs --name=client-name [--force]`,
  );
  process.exit(1);
}
const target = path.join(root, "packages", `brand-${slug}`);
if (fs.existsSync(target) && !force) {
  console.error(
    `Refusing to overwrite existing directory: ${target}. Pass --force to replace.`,
  );
  process.exit(1);
}
const pascal = slug
  .replace(/^client-/, "")
  .split("-")
  .map((s) => s[0].toUpperCase() + s.slice(1))
  .join("");
const tokens = {
  $schema: "../../packages/tokens/tokens.schema.json",
  name: { $value: pascal, $type: "string" },
  $extensions: {
    "com.dechasaejara": {
      schemaVersion,
      maturity: "alpha",
      since: "0.1.0",
    },
  },
  color: {
    action: {
      primary: {
        $value: "#245B8F",
        $type: "color",
        $description: "Brand primary action",
      },
      "on-primary": { $value: "#FFFFFF", $type: "color" },
    },
    bg: {
      background: { $value: "#FFFFFF", $type: "color" },
      surface: { $value: "#F5F7FA", $type: "color" },
    },
    text: {
      primary: { $value: "#142235", $type: "color" },
      muted: { $value: "#64748B", $type: "color" },
    },
    border: {
      default: { $value: "#DCE3EA", $type: "color" },
    },
  },
  typography: {
    fontFamily: { $value: "Inter, system-ui, sans-serif", $type: "fontFamily" },
  },
  radius: {
    sm: { $value: "4px", $type: "dimension" },
    md: { $value: "8px", $type: "dimension" },
    lg: { $value: "12px", $type: "dimension" },
    pill: { $value: "9999px", $type: "dimension" },
  },
};

fs.mkdirSync(path.join(target, "src"), { recursive: true });
fs.mkdirSync(path.join(target, "assets"), { recursive: true });
fs.writeFileSync(
  path.join(target, "brand.tokens.json"),
  JSON.stringify(tokens, null, 2) + "\n",
);
fs.writeFileSync(
  path.join(target, "package.json"),
  JSON.stringify(
    {
      name: packageName(`brand-${slug}`),
      version: "0.1.0",
      type: "module",
      license: "MIT",
      sideEffects: false,
      main: "./dist/esm/index.js",
      module: "./dist/esm/index.js",
      types: "./dist/esm/index.d.ts",
      exports: {
        ".": {
          types: "./dist/esm/index.d.ts",
          import: "./dist/esm/index.js",
          require: "./dist/cjs/index.js",
        },
        "./native": {
          types: "./dist/esm/native.d.ts",
          import: "./dist/esm/native.js",
          require: "./dist/cjs/native.js",
        },
        "./tokens.json": "./brand.tokens.json",
        "./assets/*": "./assets/*",
      },
      files: ["dist", "brand.tokens.json", "assets"],
      scripts: {
        build:
          "tsc -p tsconfig.esm.json && tsc -p tsconfig.cjs.json && node ../../scripts/write-cjs-package.mjs",
        typecheck: "tsc -p tsconfig.esm.json --noEmit",
        lint: "tsc -p tsconfig.esm.json --noEmit",
        test: "node -e \"console.log('no tests')\"",
      },
      dependencies: {
        [`${scope}/themes`]: "workspace:*",
      },
      devDependencies: {
        typescript: "^5.7.2",
      },
      repository: {
        type: "git",
        url: "https://github.com/Dechasaejara/mehbub-design-system.git",
        directory: `packages/brand-${slug}`,
      },
      publishConfig: {
        registry,
      },
    },
    null,
    2,
  ) + "\n",
);
fs.writeFileSync(
  path.join(target, "tsconfig.json"),
  JSON.stringify(
    {
      extends: "../../tsconfig.base.json",
      compilerOptions: { rootDir: "src", lib: ["ES2022"] },
      include: ["src"],
    },
    null,
    2,
  ) + "\n",
);
fs.writeFileSync(
  path.join(target, "tsconfig.esm.json"),
  JSON.stringify(
    {
      extends: "./tsconfig.json",
      compilerOptions: {
        outDir: "dist/esm",
        module: "ESNext",
        moduleResolution: "Bundler",
      },
    },
    null,
    2,
  ) + "\n",
);
fs.writeFileSync(
  path.join(target, "tsconfig.cjs.json"),
  JSON.stringify(
    {
      extends: "./tsconfig.json",
      compilerOptions: {
        outDir: "dist/cjs",
        module: "CommonJS",
        moduleResolution: "Node",
      },
    },
    null,
    2,
  ) + "\n",
);
fs.writeFileSync(
  path.join(target, "src/index.ts"),
  `import type { AgencyTheme } from "${scope}/themes";\nimport { createTheme } from "${scope}/themes";\n\nexport const Client${pascal}Theme: AgencyTheme = createTheme({\n  name: "${pascal}",\n  colors: {\n    primary: "#245B8F",\n    onPrimary: "#FFFFFF",\n    background: "#FFFFFF",\n    surface: "#F5F7FA",\n    text: "#142235",\n    muted: "#64748B",\n    border: "#DCE3EA"\n  },\n  typography: { fontFamily: "Inter, system-ui, sans-serif" },\n  radius: { sm: "4px", md: "8px", lg: "12px", pill: "9999px" }\n});\n`,
);
fs.writeFileSync(
  path.join(target, "src/native.ts"),
  `export { Client${pascal}Theme as Client${pascal}NativeTheme } from "./index.js";\n`,
);
fs.writeFileSync(
  path.join(target, "assets/README.md"),
  `# ${pascal} brand assets\n\nPlace approved logos and icons here. Export them via \`./assets/*\`.\n`,
);
console.log(
  `Created ${path.relative(root, target)}. Run pnpm install && pnpm tokens:build && pnpm --filter ${packageName(`brand-${slug}`)} build.`,
);
