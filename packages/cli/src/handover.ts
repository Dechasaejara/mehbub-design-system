import { execFile } from "node:child_process";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join, relative, resolve } from "node:path";
import { promisify } from "node:util";
import { exists } from "./utils.js";

const execFileAsync = promisify(execFile);

export type HandoverOptions = {
  outDir?: string;
  includeSource?: boolean;
  dryRun?: boolean;
  /** Optional custom packer (used in tests or offline environments). */
  packPackage?: (pkgDir: string, destDir: string) => Promise<string>;
};

export type HandoverResult = {
  vendored: Array<{ name: string; version: string; tarball: string }>;
  sourceCopied: string[];
  npmrcCleaned: boolean;
  handoverDocPath: string;
};

const MIT_LICENSE = `MIT License

Copyright (c) ${new Date().getFullYear()} Mehbub Design System

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;

async function defaultPackPackage(
  pkgDir: string,
  destDir: string,
): Promise<string> {
  const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
  const { stdout } = await execFileAsync(
    npmCmd,
    ["pack", "--pack-destination", destDir, "--silent"],
    { cwd: pkgDir },
  );
  const filename = stdout
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .pop();
  if (!filename) {
    throw new Error(`npm pack produced no tarball for ${pkgDir}`);
  }
  return join(destDir, basename(filename));
}

function toPosix(p: string) {
  return p.replace(/\\/g, "/");
}

function collectScopedDeps(
  pkgJson: Record<string, unknown>,
  scope: string,
): string[] {
  const prefix = `${scope}/`;
  const found = new Set<string>();
  for (const field of [
    "dependencies",
    "devDependencies",
    "optionalDependencies",
  ]) {
    const map = pkgJson[field];
    if (map && typeof map === "object") {
      for (const name of Object.keys(map as Record<string, string>)) {
        if (name.startsWith(prefix)) found.add(name);
      }
    }
  }
  return Array.from(found);
}

async function resolveInstalledPackages(
  appRoot: string,
  initialNames: string[],
  scope: string,
): Promise<Map<string, { dir: string; pkg: Record<string, unknown> }>> {
  const resolved = new Map<
    string,
    { dir: string; pkg: Record<string, unknown> }
  >();
  const queue = [...initialNames];

  while (queue.length > 0) {
    const name = queue.shift()!;
    if (resolved.has(name)) continue;
    const pkgDir = join(appRoot, "node_modules", ...name.split("/"));
    const pkgJsonPath = join(pkgDir, "package.json");
    if (!(await exists(pkgJsonPath))) continue;
    const pkg = JSON.parse(await readFile(pkgJsonPath, "utf8")) as Record<
      string,
      unknown
    >;
    resolved.set(name, { dir: pkgDir, pkg });

    for (const dep of collectScopedDeps(pkg, scope)) {
      if (!resolved.has(dep)) queue.push(dep);
    }
  }

  return resolved;
}

async function cleanNpmrc(
  appRoot: string,
  scope: string,
  dryRun: boolean,
): Promise<boolean> {
  const npmrcPath = join(appRoot, ".npmrc");
  if (!(await exists(npmrcPath))) return false;
  const original = await readFile(npmrcPath, "utf8");
  const lines = original.split(/\r?\n/);
  const filtered = lines.filter((line) => {
    const trimmed = line.trim();
    if (!trimmed) return true;
    if (trimmed.startsWith(`${scope}:registry=`)) return false;
    if (
      trimmed.includes("npm.pkg.github.com") &&
      trimmed.includes("_authToken")
    )
      return false;
    return true;
  });

  const next = filtered.join("\n").trim();
  if (next === original.trim()) return false;

  if (!dryRun) {
    if (!next) {
      await rm(npmrcPath, { force: true });
    } else {
      await writeFile(npmrcPath, next + "\n", "utf8");
    }
  }
  return true;
}

function buildHandoverMarkdown(
  scope: string,
  outRel: string,
  vendored: Array<{ name: string; version: string; tarball: string }>,
  includeSource: boolean,
): string {
  const rows = vendored
    .map(
      (item) =>
        `| \`${item.name}\` | \`${item.version}\` | \`${item.tarball}\` |`,
    )
    .join("\n");

  return `# Design System Handover

This project is fully self-contained and no longer depends on the agency's private GitHub Packages registry or \`NODE_AUTH_TOKEN\`.

## Vendored Packages

All \`${scope}/*\` packages are vendored as local tarballs in \`${outRel}/tarballs/\` and referenced via \`file:\` entries in \`package.json\`.

| Package | Version | Tarball |
| --- | --- | --- |
${rows}

### Installing dependencies
Run your normal package manager command (\`pnpm install\` or \`npm install\`). No private registry token is required.
${
  includeSource
    ? `
## MIT Source Snapshot

Readable source files (TypeScript, CSS, style presets, and locale JSON) are included under \`${outRel}/source/\` under the MIT License (\`${outRel}/LICENSE\`).

### Customizing or forking a component
1. Edit the files under \`${outRel}/source/<package>/\`.
2. Build and repack the tarball into \`${outRel}/tarballs/\` (or copy the edited component directly into your application's \`src/\`).
3. Re-run your package manager install.
`
    : ""
}
## Theme & Design Style Customization

- Brand colors and typography are configured via \`AgencyProvider\` (\`theme\` and \`mode\` props).
- Geometry presets (\`modern\`, \`minimalist\`, \`flat\`, \`glassmorphism\`) are controlled via \`designStyle\` and optional CSS imports from \`@dechasaejara/react/styles/presets/<style>.css\`.
- All styles use \`--agency-*\` CSS custom properties and can be overridden in your app stylesheet.
`;
}

export async function runHandover(
  appRoot: string,
  scope: string,
  options: HandoverOptions = {},
): Promise<HandoverResult> {
  const pkgJsonPath = join(appRoot, "package.json");
  if (!(await exists(pkgJsonPath))) {
    throw new Error(`No package.json found in ${appRoot}.`);
  }

  const outRel = toPosix(options.outDir || "vendor/design-system");
  const outRoot = resolve(appRoot, outRel);
  const tarballsDir = join(outRoot, "tarballs");
  const sourceDir = join(outRoot, "source");
  const includeSource = options.includeSource !== false;
  const dryRun = Boolean(options.dryRun);
  const packer = options.packPackage ?? defaultPackPackage;

  const appPkg = JSON.parse(await readFile(pkgJsonPath, "utf8")) as Record<
    string,
    unknown
  >;
  const directScoped = collectScopedDeps(appPkg, scope);
  if (directScoped.length === 0) {
    throw new Error(
      `No ${scope}/* dependencies found in ${pkgJsonPath}. Nothing to hand over.`,
    );
  }

  const installed = await resolveInstalledPackages(
    appRoot,
    directScoped,
    scope,
  );
  if (installed.size === 0) {
    throw new Error(
      `None of [${directScoped.join(", ")}] are installed in node_modules. Run install first.`,
    );
  }

  const vendored: Array<{ name: string; version: string; tarball: string }> =
    [];
  const sourceCopied: string[] = [];

  if (!dryRun) {
    await mkdir(tarballsDir, { recursive: true });
    if (includeSource) {
      await mkdir(sourceDir, { recursive: true });
      await writeFile(join(outRoot, "LICENSE"), MIT_LICENSE, "utf8");
    }
  }

  for (const [name, { dir, pkg }] of installed.entries()) {
    const version = String(pkg.version ?? "0.0.0");
    const shortName = name.replace(`${scope}/`, "");
    const expectedRel = toPosix(
      `${outRel}/tarballs/${shortName}-${version}.tgz`,
    );

    if (dryRun) {
      vendored.push({ name, version, tarball: expectedRel });
      if (includeSource) sourceCopied.push(name);
      continue;
    }

    const packedPath = await packer(dir, tarballsDir);
    const relTarball = toPosix(relative(appRoot, packedPath));
    vendored.push({ name, version, tarball: relTarball });

    if (includeSource) {
      const targetSrc = join(sourceDir, shortName);
      await mkdir(targetSrc, { recursive: true });
      const entries = await readdir(dir);
      for (const entry of entries) {
        if (entry === "node_modules" || entry === ".git") continue;
        if (
          [
            "src",
            "styles",
            "messages",
            "styles.css",
            "package.json",
            "README.md",
            "LICENSE",
          ].includes(entry)
        ) {
          await cp(join(dir, entry), join(targetSrc, entry), {
            recursive: true,
          });
        }
      }
      sourceCopied.push(name);
    }
  }

  // Rewrite package.json scoped deps to file: tarballs
  const tarballByName = new Map(vendored.map((v) => [v.name, v.tarball]));
  for (const field of [
    "dependencies",
    "devDependencies",
    "optionalDependencies",
  ]) {
    const map = appPkg[field] as Record<string, string> | undefined;
    if (!map) continue;
    for (const [depName] of Object.entries(map)) {
      const relTarball = tarballByName.get(depName);
      if (relTarball) {
        map[depName] = `file:./${relTarball}`;
      }
    }
  }

  // Add pnpm overrides so transitive @dechasaejara/* deps also resolve locally
  const pnpmConfig = (appPkg.pnpm as Record<string, unknown> | undefined) ?? {};
  const overrides =
    (pnpmConfig.overrides as Record<string, string> | undefined) ?? {};
  for (const item of vendored) {
    overrides[item.name] = `file:./${item.tarball}`;
  }
  pnpmConfig.overrides = overrides;
  appPkg.pnpm = pnpmConfig;

  const handoverDocPath = join(appRoot, "HANDOVER.md");
  const npmrcCleaned = await cleanNpmrc(appRoot, scope, dryRun);

  if (!dryRun) {
    await writeFile(
      pkgJsonPath,
      JSON.stringify(appPkg, null, 2) + "\n",
      "utf8",
    );
    await writeFile(
      handoverDocPath,
      buildHandoverMarkdown(scope, outRel, vendored, includeSource),
      "utf8",
    );
  }

  return { vendored, sourceCopied, npmrcCleaned, handoverDocPath };
}
