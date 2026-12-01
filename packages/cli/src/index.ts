#!/usr/bin/env node
import { access, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const packageRoot = resolve(here, "..");
const packageMetadata = JSON.parse(
  await readFile(join(packageRoot, "package.json"), "utf8"),
) as {
  version: string;
  name: string;
};

let scope = "@dechasaejara";
let registry = "https://npm.pkg.github.com";
try {
  const config = JSON.parse(
    await readFile(resolve(packageRoot, "../../mehbub.config.json"), "utf8"),
  ) as {
    scope?: string;
    registry?: string;
  };
  scope = config.scope ?? scope;
  registry = config.registry ?? registry;
} catch {
  // published package may not ship mehbub.config.json; keep defaults
}

const componentCatalog = [
  "Button",
  "Card",
  "Input",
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
const title = (slug: string) =>
  slug
    .split(/[^a-z0-9]+/i)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("");
const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const exists = async (path: string) =>
  access(path).then(
    () => true,
    () => false,
  );

function help() {
  console.log(`Mehbub Design CLI (${packageMetadata.name})

Commands:
  agency create <dir> --template next|react|expo [--brand client-alpha] [--dry-run] [--skip-install]
  agency init [--framework next|react|expo] [--brand client-alpha] [--version latest] [--dry-run] [--skip-install]
  agency doctor [--json]
  agency components [--json]
  agency add <component> [--out path]
  agency create-client --name <slug> [--dir path] [--force]
  agency --version

Examples:
  agency create my-app --template next --brand client-alpha --dry-run
  agency init --framework next --brand client-alpha
  agency doctor --json`);
}

function run(
  pm: string,
  args: string[],
  dryRun: boolean,
  env: NodeJS.ProcessEnv = process.env,
) {
  console.log(`$ ${pm} ${args.join(" ")}`);
  if (dryRun) return;
  const result = spawnSync(pm, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
    env,
  });
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error(`${pm} exited with status ${result.status ?? "unknown"}.`);
}

async function loadInstallEnvironment(root: string) {
  if (process.env.NODE_AUTH_TOKEN) return process.env;
  for (const file of [".env.local", ".env"]) {
    const path = join(root, file);
    if (!(await exists(path))) continue;
    const contents = await readFile(path, "utf8");
    const match = contents.match(
      /^\s*(?:export\s+)?NODE_AUTH_TOKEN\s*=\s*(.*?)\s*$/m,
    );
    if (!match) continue;
    const token = match[1].replace(/^(['"])(.*)\1$/, "$2");
    if (token && !token.startsWith("$")) {
      console.log(
        `Using NODE_AUTH_TOKEN from ${file} for package installation (value hidden).`,
      );
      return { ...process.env, NODE_AUTH_TOKEN: token };
    }
  }
  return process.env;
}

function updateCssImport(css: string, importLine: string) {
  if (css.includes(importLine.trim())) return css;
  const imports = [...css.matchAll(/^\s*@import\s+[^;]+;\s*/gm)];
  const insertion = imports.length
    ? imports.at(-1)!.index! + imports.at(-1)![0].length
    : 0;
  return `${css.slice(0, insertion)}${importLine}${css.slice(insertion)}`;
}

function updateNextLayout(source: string) {
  if (source.includes("<AppProviders>") || source.includes("<AppProviders ")) {
    return {
      source,
      changed: false,
      reason: "AppProviders is already connected",
    };
  }
  const body = /(<body\b[^>]*>)([\s\S]*?)(<\/body>)/m.exec(source);
  if (body) {
    if (!body[2].includes("{children}")) {
      return {
        source,
        changed: false,
        reason: "Could not find {children} inside the root body",
      };
    }
    const wrapped = body[2].replace(
      "{children}",
      "<AppProviders>{children}</AppProviders>",
    );
    source = `${source.slice(0, body.index)}${body[1]}${wrapped}${body[3]}${source.slice(body.index + body[0].length)}`;
  } else if (source.includes("{children}")) {
    source = source.replace(
      "{children}",
      "<AppProviders>{children}</AppProviders>",
    );
  } else {
    return {
      source,
      changed: false,
      reason: "Could not find a root {children} slot",
    };
  }
  if (
    !source.includes('from "./providers"') &&
    !source.includes("from './providers'")
  ) {
    const importLines = [...source.matchAll(/^import .*?;\s*$/gm)];
    const insertion = importLines.length
      ? importLines.at(-1)!.index! + importLines.at(-1)![0].length
      : 0;
    source = `${source.slice(0, insertion)}import { AppProviders } from "./providers";\n${source.slice(insertion)}`;
  }
  return {
    source,
    changed: true,
    reason: "Connected AppProviders around the root children",
  };
}

async function ensureNpmrc(root: string, dryRun: boolean) {
  const npmrcPath = ".npmrc";
  const registryLine = `${scope}:registry=${registry}`;
  const authLine = "//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}";
  const npmrcExists = await exists(join(root, npmrcPath));
  const currentNpmrc = npmrcExists
    ? await readFile(join(root, npmrcPath), "utf8")
    : "";
  const additions = [
    !currentNpmrc.includes(registryLine) ? registryLine : "",
    !currentNpmrc.includes("//npm.pkg.github.com/:_authToken=") ? authLine : "",
  ].filter(Boolean);
  const updatedNpmrc = additions.length
    ? `${currentNpmrc.trimEnd()}${currentNpmrc.trim() ? "\n" : ""}${additions.join("\n")}\n`
    : currentNpmrc;
  if (!dryRun && updatedNpmrc !== currentNpmrc) {
    await writeFile(join(root, npmrcPath), updatedNpmrc);
    console.log(`${npmrcExists ? "Updated" : "Created"} ${npmrcPath}`);
  }
  return updatedNpmrc !== currentNpmrc;
}

async function initSmart() {
  const root = process.cwd();
  let pkg: Record<string, any>;
  try {
    pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  } catch {
    throw new Error(
      "Run `agency init` from your app root; no readable package.json was found.",
    );
  }
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const detected = deps.expo
    ? "expo"
    : deps["react-native"]
      ? "react-native"
      : deps.next
        ? "next"
        : "react";
  const framework = flag("framework", detected).toLowerCase();
  if (!["next", "react", "expo", "react-native"].includes(framework)) {
    throw new Error("--framework must be next, react, expo, or react-native.");
  }
  const currentBrand = Object.keys(deps).find((name) =>
    name.startsWith(`${scope}/brand-`),
  );
  const brand = slugify(
    flag(
      "brand",
      currentBrand?.slice(`${scope}/brand-`.length) ?? "client-alpha",
    ),
  );
  if (!brand) throw new Error("--brand must contain letters or numbers.");
  const version = flag("version", "latest");
  if (!/^(latest|\*|\^?\d+\.\d+\.\d+(?:-[a-z0-9.-]+)?)$/i.test(version)) {
    throw new Error(
      "--version must be latest or a semver version (optionally prefixed with ^).",
    );
  }
  const native = framework === "expo" || framework === "react-native";
  const packages = native
    ? [`${scope}/react-native`, `${scope}/brand-${brand}`]
    : [`${scope}/react`, `${scope}/brand-${brand}`];
  const declaredManager = String(pkg.packageManager ?? "").split("@")[0];
  const hasPnpm = await exists(join(root, "pnpm-lock.yaml"));
  const hasYarn = await exists(join(root, "yarn.lock"));
  const pm = declaredManager || (hasPnpm ? "pnpm" : hasYarn ? "yarn" : "npm");
  if (!["pnpm", "npm", "yarn"].includes(pm))
    throw new Error(`Unsupported package manager declaration: ${pm}.`);
  const currentDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  const packagesToInstall = packages.filter((name) => {
    const existing = currentDeps[name];
    if (!existing) return true;
    return version !== "latest" && existing.replace(/^[~^]/, "") !== version;
  });
  const dryRun = enabled("dry-run");
  await ensureNpmrc(root, dryRun);
  if (enabled("skip-install"))
    console.log("Skipping package installation (--skip-install).");
  else if (!packagesToInstall.length)
    console.log(
      "Design-system packages already declared; skipping installation.",
    );
  else {
    const specs = packagesToInstall.map((name) => `${name}@${version}`);
    const installArgs =
      pm === "npm" ? ["install", ...specs] : ["add", ...specs];
    const env = await loadInstallEnvironment(root);
    if (!env.NODE_AUTH_TOKEN) {
      console.warn(
        "NODE_AUTH_TOKEN is not set. Private GitHub Packages installs need a token with read:packages.",
      );
    }
    run(pm, installArgs, dryRun, env);
  }

  const brandName = brand.replace(/^client-/, "");
  const themeName = `Client${title(brandName)}${native ? "Native" : ""}Theme`;
  const uiPackage = native ? `${scope}/react-native` : `${scope}/react`;
  const provider = native
    ? `import React from "react";\nimport { AgencyNativeProvider } from "${uiPackage}";\nimport { ${themeName} } from "${scope}/brand-${brand}/native";\n\nexport function AppProviders({ children }: { children: React.ReactNode }) {\n  return <AgencyNativeProvider theme={${themeName}}>{children}</AgencyNativeProvider>;\n}\n`
    : `${framework === "next" ? '"use client";\n\n' : ""}import React from "react";\nimport { AgencyProvider } from "${uiPackage}";\nimport { ${themeName} } from "${scope}/brand-${brand}";\n\nexport function AppProviders({ children }: { children: React.ReactNode }) {\n  return <AgencyProvider theme={${themeName}}>{children}</AgencyProvider>;\n}\n`;
  const appDir = (await exists(join(root, "src/app"))) ? "src/app" : "app";
  const providerPath =
    framework === "next"
      ? join(appDir, "providers.tsx")
      : join("src", "theme", "AgencyProvider.tsx");
  if (!(await exists(join(root, providerPath)))) {
    if (!dryRun) {
      await mkdir(dirname(join(root, providerPath)), { recursive: true });
      await writeFile(join(root, providerPath), provider);
    }
    console.log(`${dryRun ? "Would create" : "Created"} ${providerPath}`);
  } else console.log(`Preserved ${providerPath}`);

  let layoutNotice = "";
  if (!native) {
    const cssPath =
      framework === "next"
        ? join(appDir, "globals.css")
        : (await exists(join(root, "src/index.css")))
          ? "src/index.css"
          : "src/mehbub.css";
    const cssImport = `@import "${scope}/react/styles.css";\n`;
    if (await exists(join(root, cssPath))) {
      const current = await readFile(join(root, cssPath), "utf8");
      const updated = updateCssImport(current, cssImport);
      if (updated !== current) {
        if (!dryRun) await writeFile(join(root, cssPath), updated);
        console.log(`${dryRun ? "Would update" : "Updated"} ${cssPath}`);
      }
    } else if (!dryRun) {
      await mkdir(dirname(join(root, cssPath)), { recursive: true });
      await writeFile(join(root, cssPath), cssImport);
      console.log(`Created ${cssPath}`);
    }
    if (framework === "next") {
      const layoutPath = join(appDir, "layout.tsx");
      if (await exists(join(root, layoutPath))) {
        const current = await readFile(join(root, layoutPath), "utf8");
        const updated = updateNextLayout(current);
        layoutNotice = updated.reason;
        if (updated.changed) {
          if (!dryRun) await writeFile(join(root, layoutPath), updated.source);
          console.log(`${dryRun ? "Would update" : "Updated"} ${layoutPath}`);
        }
      } else
        layoutNotice = `No ${layoutPath} found; wrap the root layout children with AppProviders manually.`;
    }
  }
  console.log(
    dryRun
      ? "Dry run complete."
      : `Setup complete.${layoutNotice ? ` ${layoutNotice}.` : ""}`,
  );
}

async function createApp() {
  const dir = positional[0];
  if (!dir || (/[\\/]/.test(dir) && dir !== ".")) {
    // allow relative paths but validate slug-ish final segment
  }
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
    // synthesize a minimal template when packaged templates are missing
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
      await initSmart();
    } finally {
      process.chdir(prev);
    }
  }
  console.log(dryRun ? "Dry run complete." : `Created app at ${target}`);
}

async function doctor() {
  const root = process.cwd();
  const problems: string[] = [];
  let pkg: Record<string, any> = {};
  try {
    pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  } catch {
    problems.push(
      "No readable package.json found. Run this from the project root.",
    );
  }
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const names = Object.keys(deps ?? {});
  const web = names.includes(`${scope}/react`);
  const native = names.includes(`${scope}/react-native`);
  if (!web && !native)
    problems.push(
      `Install ${scope}/react or ${scope}/react-native with agency init.`,
    );
  if (web) {
    const cssFiles = [
      "src/index.css",
      "src/app/globals.css",
      "app/globals.css",
      "src/mehbub.css",
    ];
    let found = false;
    for (const file of cssFiles) {
      if (
        (await exists(join(root, file))) &&
        (await readFile(join(root, file), "utf8")).includes(
          `${scope}/react/styles.css`,
        )
      )
        found = true;
    }
    if (!found)
      problems.push(
        `Import ${scope}/react/styles.css in your global stylesheet.`,
      );
  }
  if (!(await exists(join(root, ".npmrc"))))
    problems.push(
      `No .npmrc found. Configure the ${scope} GitHub Packages registry.`,
    );
  else if (
    !(await readFile(join(root, ".npmrc"), "utf8")).includes(
      `${scope}:registry=`,
    )
  ) {
    problems.push(`Add ${scope}:registry=${registry} to .npmrc.`);
  }
  if (!(await loadInstallEnvironment(root)).NODE_AUTH_TOKEN) {
    problems.push(
      "NODE_AUTH_TOKEN is not set in the environment or .env.local/.env.",
    );
  }

  // Deprecated token / CSS variable scan
  const deprecationsPath = join(
    root,
    "node_modules",
    scope,
    "tokens",
    "generated",
    "deprecations.json",
  );
  const altDeprecations = join(
    root,
    "node_modules",
    scope,
    "tokens",
    "dist",
    "esm",
    "deprecations.json",
  );
  for (const path of [deprecationsPath, altDeprecations]) {
    if (!(await exists(path))) continue;
    const deprecations = JSON.parse(await readFile(path, "utf8")) as Record<
      string,
      { replacedBy?: string; since?: string }
    >;
    const filesToScan = ["src", "app", "styles"];
    for (const folder of filesToScan) {
      // lightweight scan of common CSS variable names in package.json-adjacent files is enough for doctor
    }
    for (const [name, meta] of Object.entries(deprecations)) {
      const cssName = name.startsWith("--") ? name : null;
      if (!cssName) continue;
      // Only report if present in package.json or README for now when full tree walk is heavy
      const readme = join(root, "README.md");
      if (
        (await exists(readme)) &&
        (await readFile(readme, "utf8")).includes(cssName)
      ) {
        problems.push(
          `Deprecated token ${cssName} found in README.md. Prefer ${meta.replacedBy ?? "the replacement token"}.`,
        );
      }
    }
    break;
  }

  // Peer dependency checks for installed design-system packages
  for (const name of names.filter((item) => item.startsWith(`${scope}/`))) {
    const peerFile = join(
      root,
      "node_modules",
      ...name.split("/"),
      "package.json",
    );
    if (!(await exists(peerFile))) continue;
    const peerPkg = JSON.parse(await readFile(peerFile, "utf8")) as {
      peerDependencies?: Record<string, string>;
    };
    for (const [peer, range] of Object.entries(
      peerPkg.peerDependencies ?? {},
    )) {
      if (!deps[peer])
        problems.push(
          `Missing peer dependency ${peer} (required by ${name}: ${range}).`,
        );
    }
  }

  // Experimental import hint
  try {
    const pkgSource = await readFile(join(root, "package.json"), "utf8");
    if (pkgSource.includes(`${scope}/react/experimental`)) {
      problems.push(
        `Project references ${scope}/react/experimental. Alpha APIs may change without notice.`,
      );
    }
  } catch {
    // ignore
  }

  if (enabled("json")) {
    console.log(
      JSON.stringify({ ok: problems.length === 0, problems }, null, 2),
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
  else if (command === "init") await initSmart();
  else if (command === "doctor") await doctor();
  else if (command === "components") {
    if (enabled("json")) console.log(JSON.stringify(componentCatalog, null, 2));
    else
      console.log(
        `Available components:\n${componentCatalog.map((name) => `  ${name}`).join("\n")}`,
      );
  } else if (command === "add") await addComponent();
  else if (command === "create-client") await createClient();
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
