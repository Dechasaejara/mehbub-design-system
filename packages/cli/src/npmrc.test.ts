import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import { ensureNpmrc } from "./npmrc.js";

const dirs: string[] = [];

afterEach(async () => {
  for (const dir of dirs) await rm(dir, { recursive: true, force: true });
  dirs.length = 0;
});

describe("ensureNpmrc", () => {
  it("migrates GITHUB_TOKEN placeholder to NODE_AUTH_TOKEN", async () => {
    const root = join(tmpdir(), `agency-npmrc-${Date.now()}`);
    dirs.push(root);
    await mkdir(root);
    await writeFile(
      join(root, ".npmrc"),
      "@dechasaejara:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}\n",
    );
    await ensureNpmrc(
      root,
      "@dechasaejara",
      "https://npm.pkg.github.com",
      false,
    );
    const content = await readFile(join(root, ".npmrc"), "utf8");
    expect(content).toContain("${NODE_AUTH_TOKEN}");
    expect(content).not.toContain("${GITHUB_TOKEN}");
  });
});
