import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { exists } from "./utils.js";

export type PatchCleanupResult = {
  removedKeys: string[];
  removedFiles: string[];
  touchedPackageJson: boolean;
  touchedWorkspaceYaml: boolean;
  touchedLockfile: boolean;
};

function isScopedPatchKey(key: string, scope: string): boolean {
  return (
    key === scope || key.startsWith(`${scope}/`) || key.startsWith(`${scope}@`)
  );
}

/**
 * Remove consumer pnpm patches that target @scope/* so upgrades are not
 * blocked by ERR_PNPM_UNUSED_PATCH after package versions move.
 */
export async function cleanScopedPatches(
  root: string,
  scope: string,
  dryRun: boolean,
): Promise<PatchCleanupResult> {
  const result: PatchCleanupResult = {
    removedKeys: [],
    removedFiles: [],
    touchedPackageJson: false,
    touchedWorkspaceYaml: false,
    touchedLockfile: false,
  };

  const pkgPath = join(root, "package.json");
  if (await exists(pkgPath)) {
    const pkg = JSON.parse(await readFile(pkgPath, "utf8")) as {
      pnpm?: { patchedDependencies?: Record<string, string> };
    };
    const patched = pkg.pnpm?.patchedDependencies ?? {};
    const keep: Record<string, string> = {};
    for (const [key, value] of Object.entries(patched)) {
      if (isScopedPatchKey(key, scope)) {
        result.removedKeys.push(key);
        if (value) result.removedFiles.push(value);
      } else {
        keep[key] = value;
      }
    }
    if (result.removedKeys.length) {
      result.touchedPackageJson = true;
      if (!dryRun) {
        if (!pkg.pnpm) pkg.pnpm = {};
        if (Object.keys(keep).length === 0) {
          delete pkg.pnpm.patchedDependencies;
          if (Object.keys(pkg.pnpm).length === 0) delete pkg.pnpm;
        } else {
          pkg.pnpm.patchedDependencies = keep;
        }
        await writeFile(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
      }
    }
  }

  const workspacePath = join(root, "pnpm-workspace.yaml");
  if (await exists(workspacePath)) {
    const raw = await readFile(workspacePath, "utf8");
    const lines = raw.split(/\r?\n/);
    const next: string[] = [];
    let inPatched = false;
    let changed = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^patchedDependencies:\s*$/.test(line)) {
        inPatched = true;
        next.push(line);
        continue;
      }
      if (inPatched) {
        if (/^\S/.test(line) && !/^\s/.test(line)) {
          inPatched = false;
          next.push(line);
          continue;
        }
        const keyMatch = line.match(/^\s+['"]?([^'":]+)['"]?\s*:/);
        if (keyMatch && isScopedPatchKey(keyMatch[1], scope)) {
          changed = true;
          result.removedKeys.push(keyMatch[1]);
          const pathMatch = line.match(/:\s*['"]?([^'"]+)['"]?\s*$/);
          if (pathMatch?.[1] && !pathMatch[1].startsWith("{")) {
            result.removedFiles.push(pathMatch[1]);
          }
          // Skip indented continuation blocks for this key
          while (
            i + 1 < lines.length &&
            /^\s{4,}/.test(lines[i + 1]) &&
            !/^\s{2}['"]?[^'":]+['"]?\s*:/.test(lines[i + 1])
          ) {
            i++;
          }
          continue;
        }
      }
      next.push(line);
    }
    if (changed) {
      result.touchedWorkspaceYaml = true;
      // Drop empty patchedDependencies: section
      let cleaned = next.join("\n");
      cleaned = cleaned.replace(/\npatchedDependencies:\s*\n(?=\S|$)/g, "\n");
      if (!dryRun) await writeFile(workspacePath, cleaned);
    }
  }

  const patchesDir = join(root, "patches");
  if (await exists(patchesDir)) {
    const entries = await readdir(patchesDir);
    const scopeSlug = scope.replace(/^@/, "").replace("/", "__");
    for (const name of entries) {
      const scoped =
        name.includes(scope) ||
        name.includes(scopeSlug) ||
        name.startsWith(`${scope.replace(/^@/, "")}__`);
      if (!scoped) continue;
      const rel = join("patches", name);
      if (!result.removedFiles.includes(rel)) result.removedFiles.push(rel);
      if (!dryRun) await rm(join(patchesDir, name), { force: true });
    }
  }

  // Also delete patch files referenced from package.json even outside patches/
  for (const rel of [...result.removedFiles]) {
    const abs = join(root, rel);
    if (await exists(abs)) {
      if (!dryRun) await rm(abs, { force: true });
    }
  }

  const lockPath = join(root, "pnpm-lock.yaml");
  if ((await exists(lockPath)) && result.removedKeys.length) {
    const raw = await readFile(lockPath, "utf8");
    const lines = raw.split(/\r?\n/);
    const next: string[] = [];
    let inPatched = false;
    let changed = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^patchedDependencies:\s*$/.test(line)) {
        inPatched = true;
        next.push(line);
        continue;
      }
      if (inPatched) {
        if (/^\S/.test(line)) {
          inPatched = false;
          next.push(line);
          continue;
        }
        const keyMatch = line.match(/^\s+['"]?([^'":]+)['"]?\s*:/);
        if (keyMatch && isScopedPatchKey(keyMatch[1], scope)) {
          changed = true;
          // Skip the key and its indented hash/path children
          while (i + 1 < lines.length && /^\s{4,}/.test(lines[i + 1])) {
            i++;
          }
          continue;
        }
      }
      // Drop package patch_hash lines that reference removed patches
      if (
        /patch_hash:/.test(line) &&
        result.removedFiles.some((f) => line.includes(basename(f)))
      ) {
        changed = true;
        continue;
      }
      next.push(line);
    }
    if (changed) {
      result.touchedLockfile = true;
      let cleaned = next.join("\n");
      cleaned = cleaned.replace(/\npatchedDependencies:\s*\n(?=\S|$)/g, "\n");
      if (!dryRun) await writeFile(lockPath, cleaned);
    }
  }

  result.removedKeys = [...new Set(result.removedKeys)];
  result.removedFiles = [...new Set(result.removedFiles)];
  return result;
}

export async function listScopedPatchKeys(
  root: string,
  scope: string,
): Promise<string[]> {
  const keys: string[] = [];
  const pkgPath = join(root, "package.json");
  if (await exists(pkgPath)) {
    const pkg = JSON.parse(await readFile(pkgPath, "utf8")) as {
      pnpm?: { patchedDependencies?: Record<string, string> };
    };
    for (const key of Object.keys(pkg.pnpm?.patchedDependencies ?? {})) {
      if (isScopedPatchKey(key, scope)) keys.push(key);
    }
  }
  return keys;
}
