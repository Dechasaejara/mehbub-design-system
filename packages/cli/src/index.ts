#!/usr/bin/env node
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadCliConfig } from "./config.js";
import {
  applyDoctorFixes,
  collectDoctorIssueDetails,
  collectDoctorIssues,
} from "./doctor-checks.js";
import { initSmart } from "./init-smart.js";
import { runHandover } from "./handover.js";
import { runUpdate } from "./update.js";
import { exists, slugify, title } from "./utils.js";

const { scope, registry, packageMetadata, packageRoot } = await loadCliConfig(
  import.meta.url,
);

const componentCatalog = [
  "Button",
  "Card",
  "Input",
  "TextArea",
  "Select",
  "Combobox",
  "DateField",
  "Checkbox",
  "RadioGroup",
  "Switch",
  "DropdownMenu",
  "Dialog",
  "FormModal",
  "ToastProvider",
  "Tabs",
  "Accordion",
  "Breadcrumb",
  "BentoGrid",
  "ProgressIndicator",
  "Tooltip",
  "Avatar",
  "Badge",
  "Tag",
  "InlineMessage",
  "Stack",
  "Inline",
];

const argv = process.argv.slice(2);
const command = argv[0] ?? "help";
const positional = argv.slice(1).filter((value) => !value.startsWith("--"));
const flags = new Map<string, string | true>();
for (let i = 1; i < argv.length; i++) {
  const arg = argv[i];
  if (!arg.startsWith("--")) continue;
  const [key, ...rest] = arg.slice(2).split("=");
  const value = rest.length
    ? rest.join("=")
    : argv[i + 1] && !argv[i + 1].startsWith("--")
      ? argv[++i]
      : true;
  flags.set(key, value);
}
const flag = (key: string, fallback = "") => String(flags.get(key) ?? fallback);
const enabled = (key: string) => flags.has(key) && flags.get(key) !== "false";

function initFlags() {
  return {
    framework: flag("framework", "").toLowerCase(),
    brand: flag("brand", ""),
    version: flag("version", "latest"),
    dryRun: enabled("dry-run"),
    skipInstall: enabled("skip-install"),
    forceInstall: enabled("force-install"),
    noCli: enabled("no-cli"),
  };
}

function help() {
  console.log(`Mehbub Design CLI (${packageMetadata.name})

Commands:
  agency create <dir> --template next|react|expo [--brand client-alpha] [--dry-run] [--skip-install]
  agency init [--framework next|react|expo] [--brand client-alpha] [--version latest] [--dry-run] [--skip-install] [--force-install] [--no-cli]
  agency update [--framework next|react|expo] [--brand client-alpha] [--dry-run] [--skip-install] [--no-cli]
  agency doctor [--json] [--fix]
  agency components [--json]
  agency add <component> [--out path]
  agency handover [--out vendor/design-system] [--no-source] [--dry-run]
  agency create-client --name <slug> [--dir path] [--force]
  agency --version

Examples:
  agency create my-app --template next --brand client-alpha --dry-run
  agency init --framework next --brand client-alpha --version 0.2.0
  agency init --force-install
  pnpm exec agency update
  agency doctor
  agency doctor --fix
  agency doctor --json`);
}

async function createApp() {
  const dir = positional[0];
  if (!dir)
    throw new Error(
      "Usage: agency create <dir> --template next|react|expo [--brand client-alpha]",
    );
  const template = flag("template", "next").toLowerCase();
  if (!["next", "react", "expo"].includes(template))
    throw new Error("--template must be next, react, or expo.");
  const brand = slugify(flag("brand", "client-alpha"));
  const target = resolve(process.cwd(), dir);
  if ((await exists(target)) && !enabled("force"))
    throw new Error(`${target} already exists. Pass --force to overwrite.`);
  const dryRun = enabled("dry-run");
  const templateDir = join(packageRoot, "templates", template);
  if (!(await exists(templateDir))) {
    if (dryRun) {
      console.log(`Would create ${target} from built-in ${template} template`);
      return;
    }
    await mkdir(target, { recursive: true });
    const pkg = {
      name: slugify(dir) || "mehbub-app",
      private: true,
      type: "module",
      scripts:
        template === "next"
          ? { dev: "next dev", build: "next build", start: "next start" }
          : { dev: "vite", build: "vite build" },
      dependencies: {},
    };
    await writeFile(
      join(target, "package.json"),
      JSON.stringify(pkg, null, 2) + "\n",
    );
    await writeFile(
      join(target, ".npmrc"),
      `${scope}:registry=${registry}\n//npm.pkg.github.com/:_authToken=\${NODE_AUTH_TOKEN}\n`,
    );
    await writeFile(
      join(target, "README.md"),
      `# ${pkg.name}\n\nCreated with ${packageMetadata.name}. Brand: ${brand}.\n`,
    );
  } else {
    if (!dryRun) {
      await mkdir(target, { recursive: true });
      await cp(templateDir, target, { recursive: true });
    }
    console.log(
      `${dryRun ? "Would copy" : "Copied"} template ${template} to ${target}`,
    );
  }
  if (!dryRun) {
    const prev = process.cwd();
    process.chdir(target);
    try {
      await initSmart(
        target,
        scope,
        registry,
        packageMetadata.name,
        initFlags(),
      );
    } finally {
      process.chdir(prev);
    }
  }
  console.log(dryRun ? "Dry run complete." : `Created app at ${target}`);
}

async function doctor() {
  const root = process.cwd();
  const details = await collectDoctorIssueDetails(root, scope, registry);
  const problems = details.map((item) => item.message);
  if (enabled("fix") && !enabled("json")) {
    const actions = await applyDoctorFixes(root, scope, registry, details);
    if (actions.length) {
      console.log("Applied safe fixes:");
      actions.forEach((action, i) => console.log(`  ${i + 1}. ${action}`));
    } else {
      console.log("No safe auto-fixes available.");
    }
    const after = await collectDoctorIssues(root, scope, registry);
    if (after.length) {
      console.log(
        `\nRemaining ${after.length} item${after.length === 1 ? "" : "s"}:`,
      );
      after.forEach((problem, i) => console.log(`  ${i + 1}. ${problem}`));
      process.exitCode = 1;
    } else {
      console.log("\nAll integration checks passed.");
    }
    return;
  }
  if (enabled("json")) {
    console.log(
      JSON.stringify(
        {
          ok: details.length === 0,
          problems,
          issues: details,
        },
        null,
        2,
      ),
    );
  } else if (problems.length) {
    console.log(
      `Found ${problems.length} setup item${problems.length === 1 ? "" : "s"}:`,
    );
    problems.forEach((problem, i) => console.log(`  ${i + 1}. ${problem}`));
  } else console.log("All integration checks passed.");
  if (problems.length) process.exitCode = 1;
}

async function addComponent() {
  const rawName = positional[0];
  const component = componentCatalog.find(
    (name) => name.toLowerCase() === rawName?.toLowerCase(),
  );
  if (!component)
    throw new Error(`Choose a component: ${componentCatalog.join(", ")}.`);
  const output = resolve(
    process.cwd(),
    flag("out", `src/components/${component}.example.tsx`),
  );
  if ((await exists(output)) && !enabled("force"))
    throw new Error(`${output} already exists. Choose --out or pass --force.`);
  const examples: Record<string, string> = {
    Button: '<Button variant="primary">Save changes</Button>',
    Card: "<Card><h2>Account details</h2><p>Manage your profile.</p></Card>",
    Input:
      '<Input id="email" label="Email address" type="email" autoComplete="email" />',
    Avatar: '<Avatar name="Amina Yusuf" />',
    Badge: '<Badge value={3} tone="info" />',
    Tag: '<Tag tone="green">Active</Tag>',
    InlineMessage:
      '<InlineMessage title="Changes saved" tone="success">Your profile is up to date.</InlineMessage>',
    Stack:
      "<Stack gap={4}><h2>Section title</h2><p>Related content.</p></Stack>",
    Inline:
      '<Inline gap={2}><Button>Cancel</Button><Button variant="primary">Save</Button></Inline>',
  };
  const snippet = `import { ${component} } from "${scope}/react";\n\nexport function Example() {\n  return ${examples[component]};\n}\n`;
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, snippet);
  console.log(`Created ${output}`);
}

async function createClient() {
  const name = slugify(flag("name", positional[0] ?? ""));
  if (!name)
    throw new Error(
      "Usage: agency create-client --name client-name [--dir packages] [--force]",
    );
  const target = resolve(
    process.cwd(),
    flag("dir", "packages"),
    `brand-${name}`,
  );
  if ((await exists(target)) && !enabled("force"))
    throw new Error(`Refusing to overwrite ${target}; pass --force.`);
  const pascal = title(name.replace(/^client-/, ""));
  const tokens = {
    name: pascal,
    colors: {
      primary: "#245B8F",
      onPrimary: "#FFFFFF",
      background: "#FFFFFF",
      surface: "#F5F7FA",
      text: "#142235",
      muted: "#64748B",
      border: "#DCE3EA",
    },
    typography: { fontFamily: "Inter, system-ui, sans-serif" },
    radius: { sm: "4px", md: "8px", lg: "12px", pill: "9999px" },
  };
  const files: Array<[string, string]> = [
    ["brand.tokens.json", JSON.stringify(tokens, null, 2) + "\n"],
    [
      "package.json",
      JSON.stringify(
        {
          name: `${scope}/brand-${name}`,
          version: "0.1.0",
          type: "module",
          main: "./dist/esm/index.js",
          types: "./dist/esm/index.d.ts",
          exports: {
            ".": {
              types: "./dist/esm/index.d.ts",
              import: "./dist/esm/index.js",
            },
            "./native": {
              types: "./dist/esm/native.d.ts",
              import: "./dist/esm/native.js",
            },
          },
          scripts: {
            build: "tsc -p tsconfig.json",
            typecheck: "tsc -p tsconfig.json --noEmit",
          },
          dependencies: { [`${scope}/themes`]: "workspace:*" },
          devDependencies: { typescript: "^5.7.2" },
          publishConfig: { registry },
        },
        null,
        2,
      ) + "\n",
    ],
    [
      "tsconfig.json",
      JSON.stringify(
        {
          extends: "../../tsconfig.base.json",
          compilerOptions: { outDir: "dist/esm", rootDir: "src" },
          include: ["src"],
        },
        null,
        2,
      ) + "\n",
    ],
    [
      "src/index.ts",
      `import type { AgencyTheme } from "${scope}/themes";\n\nexport const Client${pascal}Theme: AgencyTheme = ${JSON.stringify(tokens, null, 2)};\n`,
    ],
    [
      "src/native.ts",
      `export { Client${pascal}Theme as Client${pascal}NativeTheme } from "./index.js";\n`,
    ],
  ];
  for (const [relative, content] of files) {
    const path = join(target, relative);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
  console.log(
    `Created ${target}. Run pnpm install and build before publishing.`,
  );
}

try {
  if (command === "--version" || command === "-v")
    console.log(packageMetadata.version);
  else if (command === "help" || command === "--help" || command === "-h")
    help();
  else if (command === "create") await createApp();
  else if (command === "init")
    await initSmart(
      process.cwd(),
      scope,
      registry,
      packageMetadata.name,
      initFlags(),
    );
  else if (command === "update")
    await runUpdate(process.cwd(), scope, registry, packageMetadata.name, {
      brand: flag("brand", ""),
      dryRun: enabled("dry-run"),
      skipInstall: enabled("skip-install"),
      noCli: enabled("no-cli"),
      framework: flag("framework", "").toLowerCase(),
    });
  else if (command === "doctor") await doctor();
  else if (command === "components") {
    if (enabled("json")) console.log(JSON.stringify(componentCatalog, null, 2));
    else
      console.log(
        `Available components:\n${componentCatalog.map((name) => `  ${name}`).join("\n")}`,
      );
  } else if (command === "add") await addComponent();
  else if (command === "handover") {
    const dryRun = enabled("dry-run");
    const result = await runHandover(process.cwd(), scope, {
      outDir: flag("out", "vendor/design-system"),
      includeSource: !enabled("no-source"),
      dryRun,
    });
    console.log(
      `${dryRun ? "Dry run — would vendor" : "Vendored"} ${result.vendored.length} package(s):`,
    );
    for (const item of result.vendored) {
      console.log(`  - ${item.name}@${item.version} -> ${item.tarball}`);
    }
    if (result.sourceCopied.length > 0) {
      console.log(
        `${dryRun ? "Would snapshot" : "Snapshotted"} MIT source for ${result.sourceCopied.length} package(s).`,
      );
    }
    if (result.npmrcCleaned) {
      console.log(
        `${dryRun ? "Would remove" : "Removed"} private registry token entries from .npmrc.`,
      );
    }
    if (!dryRun) console.log(`Wrote ${result.handoverDocPath}`);
  } else if (command === "create-client") await createClient();
  else
    throw new Error(
      `Unknown command "${command}". Run agency --help for usage.`,
    );
} catch (error) {
  console.error(
    `Error: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
}
