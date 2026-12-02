import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { loadInstallEnvironment } from "./env.js";
import { exists } from "./utils.js";

export async function collectDoctorIssues(
  root: string,
  scope: string,
  registry: string,
): Promise<string[]> {
  const problems: string[] = [];
  let pkg: Record<string, any> = {};
  try {
    pkg = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  } catch {
    problems.push(
      "No readable package.json found. Run this from the project root.",
    );
    return problems;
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
      ) {
        found = true;
      }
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
  else {
    const npmrc = await readFile(join(root, ".npmrc"), "utf8");
    if (!npmrc.includes(`${scope}:registry=`))
      problems.push(`Add ${scope}:registry=${registry} to .npmrc.`);
    if (npmrc.includes("${GITHUB_TOKEN}"))
      problems.push(
        "Use NODE_AUTH_TOKEN in .npmrc (not GITHUB_TOKEN) for GitHub Packages.",
      );
  }
  if (!(await loadInstallEnvironment(root)).NODE_AUTH_TOKEN) {
    problems.push(
      "NODE_AUTH_TOKEN is not set in the environment or .env.local/.env.",
    );
  }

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

  return problems;
}

export const INIT_OPERATOR_HINT = `For npm/pnpm registry commands, export the token in your shell (source .env does not apply to .npmrc alone). Next.js loads .env at dev/build time.`;
