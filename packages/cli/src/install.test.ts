import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import { shouldInstallPackage } from "./install.js";

const dirs: string[] = [];

afterEach(async () => {
  for (const dir of dirs) await rm(dir, { recursive: true, force: true });
  dirs.length = 0;
});

describe("shouldInstallPackage", () => {
  it("installs when version bump requested", async () => {
    const root = join(tmpdir(), `agency-install-${Date.now()}`);
    dirs.push(root);
    await mkdir(root);
    await mkdir(join(root, "node_modules", "@dechasaejara", "react"), {
      recursive: true,
    });
    const needs = await shouldInstallPackage({
      name: "@dechasaejara/react",
      root,
      currentDeps: { "@dechasaejara/react": "^0.1.0" },
      targetVersion: "0.2.0",
      forceInstall: false,
    });
    expect(needs).toBe(true);
  });

  it("skips when latest and already declared", async () => {
    const root = join(tmpdir(), `agency-install-skip-${Date.now()}`);
    dirs.push(root);
    await mkdir(root);
    await mkdir(join(root, "node_modules", "@dechasaejara", "react"), {
      recursive: true,
    });
    await writeFile(
      join(root, "node_modules", "@dechasaejara", "react", "package.json"),
      "{}",
    );
    const needs = await shouldInstallPackage({
      name: "@dechasaejara/react",
      root,
      currentDeps: { "@dechasaejara/react": "^0.2.0" },
      targetVersion: "latest",
      forceInstall: false,
    });
    expect(needs).toBe(false);
  });
});
