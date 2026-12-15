import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { runHandover } from "./handover.js";

const tempDirs: string[] = [];

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    await rm(dir, { recursive: true, force: true });
  }
});

async function createMockApp() {
  const root = await mkdtemp(join(tmpdir(), "agency-handover-"));
  tempDirs.push(root);

  await writeFile(
    join(root, "package.json"),
    JSON.stringify(
      {
        name: "client-app",
        private: true,
        dependencies: {
          "@dechasaejara/react": "^0.8.0",
        },
      },
      null,
      2,
    ),
  );

  await writeFile(
    join(root, ".npmrc"),
    "@dechasaejara:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}\n",
  );

  const reactDir = join(root, "node_modules", "@dechasaejara", "react");
  const themesDir = join(root, "node_modules", "@dechasaejara", "themes");
  await mkdir(join(reactDir, "src"), { recursive: true });
  await mkdir(join(themesDir, "src"), { recursive: true });

  await writeFile(
    join(reactDir, "package.json"),
    JSON.stringify({
      name: "@dechasaejara/react",
      version: "0.8.0",
      dependencies: { "@dechasaejara/themes": "^0.8.0" },
    }),
  );
  await writeFile(join(reactDir, "styles.css"), ".agency-button {}");
  await writeFile(join(reactDir, "src", "index.ts"), "export const x = 1;");

  await writeFile(
    join(themesDir, "package.json"),
    JSON.stringify({ name: "@dechasaejara/themes", version: "0.8.0" }),
  );
  await writeFile(join(themesDir, "src", "index.ts"), "export const t = 1;");

  return root;
}

describe("runHandover", () => {
  it("vendors tarballs, snapshots MIT source, cleans .npmrc, and writes HANDOVER.md", async () => {
    const root = await createMockApp();
    const result = await runHandover(root, "@dechasaejara", {
      packPackage: async (pkgDir, destDir) => {
        const pkg = JSON.parse(
          await readFile(join(pkgDir, "package.json"), "utf8"),
        );
        const file = join(
          destDir,
          `${pkg.name.replace("@dechasaejara/", "")}-${pkg.version}.tgz`,
        );
        await writeFile(file, "mock-tgz");
        return file;
      },
    });

    expect(result.vendored.map((v) => v.name).sort()).toEqual([
      "@dechasaejara/react",
      "@dechasaejara/themes",
    ]);
    expect(result.sourceCopied.sort()).toEqual([
      "@dechasaejara/react",
      "@dechasaejara/themes",
    ]);
    expect(result.npmrcCleaned).toBe(true);

    const updatedPkg = JSON.parse(
      await readFile(join(root, "package.json"), "utf8"),
    );
    expect(updatedPkg.dependencies["@dechasaejara/react"]).toBe(
      "file:./vendor/design-system/tarballs/react-0.8.0.tgz",
    );
    expect(updatedPkg.pnpm.overrides["@dechasaejara/themes"]).toBe(
      "file:./vendor/design-system/tarballs/themes-0.8.0.tgz",
    );

    const doc = await readFile(join(root, "HANDOVER.md"), "utf8");
    expect(doc).toContain("MIT Source Snapshot");
    expect(doc).toContain("@dechasaejara/react");

    const license = await readFile(
      join(root, "vendor/design-system/LICENSE"),
      "utf8",
    );
    expect(license).toContain("MIT License");
  });

  it("supports dry-run without modifying files", async () => {
    const root = await createMockApp();
    const before = await readFile(join(root, "package.json"), "utf8");
    const result = await runHandover(root, "@dechasaejara", { dryRun: true });
    expect(result.vendored).toHaveLength(2);
    expect(await readFile(join(root, "package.json"), "utf8")).toBe(before);
  });
});
