import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it } from "vitest";
import { loadInstallEnvironment } from "./env.js";

const dirs: string[] = [];

afterEach(async () => {
  const prev = process.env.NODE_AUTH_TOKEN;
  delete process.env.NODE_AUTH_TOKEN;
  if (prev !== undefined) process.env.NODE_AUTH_TOKEN = prev;
  for (const dir of dirs) await rm(dir, { recursive: true, force: true });
  dirs.length = 0;
});

describe("loadInstallEnvironment", () => {
  it("reads NODE_AUTH_TOKEN from .env", async () => {
    const root = join(tmpdir(), `agency-env-${Date.now()}`);
    dirs.push(root);
    await mkdir(root);
    await writeFile(
      join(root, ".env"),
      "NODE_AUTH_TOKEN=test-token-from-file\n",
    );
    const env = await loadInstallEnvironment(root);
    expect(env.NODE_AUTH_TOKEN).toBe("test-token-from-file");
  });

  it("maps GITHUB_TOKEN to NODE_AUTH_TOKEN", async () => {
    const root = join(tmpdir(), `agency-env-gh-${Date.now()}`);
    dirs.push(root);
    await mkdir(root);
    await writeFile(join(root, ".env"), 'GITHUB_TOKEN="alias-token"\n');
    const env = await loadInstallEnvironment(root);
    expect(env.NODE_AUTH_TOKEN).toBe("alias-token");
  });

  it("maps process.env GITHUB_TOKEN when NODE_AUTH_TOKEN is unset", async () => {
    const root = join(tmpdir(), `agency-env-gho-${Date.now()}`);
    dirs.push(root);
    await mkdir(root);
    const prevGithub = process.env.GITHUB_TOKEN;
    delete process.env.NODE_AUTH_TOKEN;
    process.env.GITHUB_TOKEN = "from-process";
    try {
      const env = await loadInstallEnvironment(root);
      expect(env.NODE_AUTH_TOKEN).toBe("from-process");
    } finally {
      if (prevGithub === undefined) delete process.env.GITHUB_TOKEN;
      else process.env.GITHUB_TOKEN = prevGithub;
    }
  });
});
