import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { cleanScopedPatches, listScopedPatchKeys } from "./patches.js";

const dirs: string[] = [];

afterEach(async () => {
  for (const dir of dirs) await rm(dir, { recursive: true, force: true });
  dirs.length = 0;
});

describe("cleanScopedPatches", () => {
  it("removes scoped patchedDependencies and patch files", async () => {
    const root = join(tmpdir(), `agency-patches-${Date.now()}`);
    dirs.push(root);
    await mkdir(join(root, "patches"), { recursive: true });
    await writeFile(
      join(root, "package.json"),
      JSON.stringify(
        {
          name: "app",
          pnpm: {
            patchedDependencies: {
              "@dechasaejara/react@0.5.0":
                "patches/@dechasaejara__react@patch.patch",
              "lodash@4.17.21": "patches/lodash.patch",
            },
          },
        },
        null,
        2,
      ),
    );
    await writeFile(
      join(root, "patches/@dechasaejara__react@patch.patch"),
      "diff",
    );
    await writeFile(join(root, "patches/lodash.patch"), "diff");
    await writeFile(
      join(root, "pnpm-lock.yaml"),
      `lockfileVersion: '9.0'\n\npatchedDependencies:\n  '@dechasaejara/react@0.5.0':\n    hash: abc\n    path: patches/@dechasaejara__react@patch.patch\n  lodash@4.17.21:\n    hash: def\n    path: patches/lodash.patch\n`,
    );

    const before = await listScopedPatchKeys(root, "@dechasaejara");
    expect(before).toEqual(["@dechasaejara/react@0.5.0"]);

    const result = await cleanScopedPatches(root, "@dechasaejara", false);
    expect(result.removedKeys).toContain("@dechasaejara/react@0.5.0");

    const pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
    expect(pkg.pnpm.patchedDependencies).toEqual({
      "lodash@4.17.21": "patches/lodash.patch",
    });
    const lock = await readFile(join(root, "pnpm-lock.yaml"), "utf8");
    expect(lock).not.toContain("@dechasaejara/react@0.5.0");
    expect(lock).toContain("lodash@4.17.21");
  });
});
