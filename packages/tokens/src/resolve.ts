import fs from "node:fs";
import path from "node:path";
import {
  contrastRatio,
  validateContrastPairs,
  type ContrastPair,
} from "./contrast.js";

export type TokenTier = "primitive" | "semantic" | "component";

export type DtcgLeaf = {
  $value?: unknown;
  $type?: string;
  $description?: string;
  $deprecated?: boolean;
  $extensions?: Record<string, unknown>;
  [key: string]: unknown;
};

export type ResolvedToken = {
  path: string;
  tier: TokenTier;
  type: string;
  value: string | number;
  light: string | number;
  dark?: string | number;
  deprecated?: boolean;
  replacedBy?: string;
  description?: string;
};

const ALIAS = /^\{([^{}]+)\}$/;

const LEGACY_CSS_ALIASES: Record<string, string> = {
  "color.action.primary": "color-primary",
  "color.bg.surface": "color-surface",
  "color.text.primary": "color-text",
  "color.action.on-primary": "color-on-primary",
  "color.bg.background": "color-background",
  "color.text.muted": "color-muted",
  "color.border.default": "color-border",
  "color.danger": "color-danger",
  "color.success": "color-success",
};

const CONTRAST_PAIRS: Array<{ fg: string; bg: string; label: string }> = [
  {
    fg: "color.text.primary",
    bg: "color.bg.background",
    label: "text on background",
  },
  {
    fg: "color.text.primary",
    bg: "color.bg.surface",
    label: "text on surface",
  },
  {
    fg: "color.text.muted",
    bg: "color.bg.surface",
    label: "muted text on surface",
  },
  {
    fg: "color.action.on-primary",
    bg: "color.action.primary",
    label: "on-primary on primary",
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isTokenLeaf(node: unknown): node is DtcgLeaf {
  return isRecord(node) && ("$value" in node || "$type" in node);
}

function pathJoin(segments: string[]): string {
  return segments.join(".");
}

function cssVarName(
  namespace: string,
  tier: TokenTier,
  tokenPath: string,
): string {
  const slug = tokenPath.replace(/\./g, "-");
  if (tier === "primitive") return `--${namespace}-ref-${slug}`;
  return `--${namespace}-${slug}`;
}

function aliasTarget(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = ALIAS.exec(value.trim());
  return match ? match[1] : null;
}

function deepMerge(
  target: Record<string, unknown>,
  source: Record<string, unknown>,
): Record<string, unknown> {
  const out: Record<string, unknown> = { ...target };
  for (const [key, value] of Object.entries(source)) {
    if (key.startsWith("$")) {
      out[key] = value;
      continue;
    }
    const existing = out[key];
    if (isRecord(existing) && isRecord(value))
      out[key] = deepMerge(existing, value);
    else out[key] = value;
  }
  return out;
}

/** Walk a tier tree and collect token leaves with dot paths. */
export function collectTokenLeaves(
  node: Record<string, unknown>,
  tier: TokenTier,
  prefix: string[] = [],
): Map<string, DtcgLeaf & { tier: TokenTier }> {
  const out = new Map<string, DtcgLeaf & { tier: TokenTier }>();
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    const next = [...prefix, key];
    if (isRecord(child)) {
      if (isTokenLeaf(child)) out.set(pathJoin(next), { ...child, tier });
      else {
        for (const [path, leaf] of collectTokenLeaves(child, tier, next))
          out.set(path, leaf);
      }
    }
  }
  return out;
}

export function loadTokenTrees(
  tokensDir: string,
): Record<TokenTier, Record<string, unknown>> {
  const read = (name: string) =>
    JSON.parse(fs.readFileSync(path.join(tokensDir, name), "utf8")) as Record<
      string,
      unknown
    >;
  return {
    primitive: read("primitive.json"),
    semantic: read("semantic.json"),
    component: read("component.json"),
  };
}

export type ResolveOptions = {
  namespace?: string;
  validateContrast?: boolean;
};

export type ResolveResult = {
  tokens: Map<string, ResolvedToken>;
  deprecations: Array<{ path: string; replacedBy?: string }>;
  errors: string[];
};

function tokenTiers(
  trees: Record<TokenTier, Record<string, unknown>>,
): Map<string, DtcgLeaf & { tier: TokenTier }> {
  const merged = new Map<string, DtcgLeaf & { tier: TokenTier }>();
  for (const tier of ["primitive", "semantic", "component"] as const) {
    for (const [p, leaf] of collectTokenLeaves(trees[tier], tier))
      merged.set(p, leaf);
  }
  return merged;
}

function validateAliasTier(
  fromTier: TokenTier,
  toPath: string,
  registry: Map<string, DtcgLeaf & { tier: TokenTier }>,
): string | null {
  const target = registry.get(toPath);
  if (!target) return `Unknown alias target ${toPath}`;
  if (fromTier === "component" && target.tier !== "semantic") {
    return `Component token cannot alias ${toPath} (${target.tier}); semantic only`;
  }
  if (fromTier === "semantic" && target.tier !== "primitive") {
    return `Semantic token cannot alias ${toPath} (${target.tier}); primitive only`;
  }
  if (fromTier === "primitive" && target.tier !== "primitive") {
    return `Primitive token cannot alias non-primitive ${toPath}`;
  }
  return null;
}

export function resolveTokens(
  trees: Record<TokenTier, Record<string, unknown>>,
  options: ResolveOptions = {},
): ResolveResult {
  const registry = tokenTiers(trees);
  const resolved = new Map<string, ResolvedToken>();
  const errors: string[] = [];
  const deprecations: Array<{ path: string; replacedBy?: string }> = [];

  const resolveAt = (
    tokenPath: string,
    mode: "light" | "dark",
    stack: string[],
  ): string | number => {
    if (stack.includes(tokenPath)) {
      throw new Error(
        `Alias cycle detected: ${[...stack, tokenPath].join(" -> ")}`,
      );
    }
    const leaf = registry.get(tokenPath);
    if (!leaf) throw new Error(`Unknown token ${tokenPath}`);

    let raw: unknown = leaf.$value;
    if (mode === "dark" && isRecord(leaf.$extensions)) {
      const dark = leaf.$extensions["com.dechasaejara.mode.dark"];
      if (isRecord(dark) && dark.$value !== undefined) raw = dark.$value;
    }

    const ref = aliasTarget(raw);
    if (ref) {
      const tierError = validateAliasTier(leaf.tier, ref, registry);
      if (tierError) throw new Error(tierError);
      return resolveAt(ref, mode, [...stack, tokenPath]);
    }
    if (typeof raw === "number") return raw;
    if (typeof raw === "string") return raw;
    throw new Error(`Missing $value`);
  };

  for (const [tokenPath, leaf] of registry) {
    try {
      const light = resolveAt(tokenPath, "light", []);
      let dark: string | number | undefined;
      try {
        dark = resolveAt(tokenPath, "dark", []);
        if (dark === light) dark = undefined;
      } catch {
        dark = undefined;
      }
      let replacedBy: string | undefined;
      if (leaf.$deprecated) {
        const ext = isRecord(leaf.$extensions?.["com.dechasaejara"])
          ? (leaf.$extensions["com.dechasaejara"] as Record<string, unknown>)
          : undefined;
        if (typeof ext?.replacedBy === "string") replacedBy = ext.replacedBy;
        deprecations.push({ path: tokenPath, replacedBy });
      }
      resolved.set(tokenPath, {
        path: tokenPath,
        tier: leaf.tier,
        type: leaf.$type ?? "unknown",
        value: light,
        light,
        dark,
        deprecated: Boolean(leaf.$deprecated),
        replacedBy,
        description:
          typeof leaf.$description === "string" ? leaf.$description : undefined,
      });
    } catch (error) {
      errors.push(
        `${tokenPath}: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  if (options.validateContrast !== false) {
    for (const mode of ["light", "dark"] as const) {
      const pairs: ContrastPair[] = [];
      for (const pair of CONTRAST_PAIRS) {
        const fg = resolved.get(pair.fg);
        const bg = resolved.get(pair.bg);
        if (!fg || !bg) continue;
        const fgColor =
          mode === "dark" && fg.dark !== undefined
            ? String(fg.dark)
            : String(fg.light);
        const bgColor =
          mode === "dark" && bg.dark !== undefined
            ? String(bg.dark)
            : String(bg.light);
        if (!fgColor.startsWith("#") || !bgColor.startsWith("#")) continue;
        pairs.push({
          foreground: fgColor,
          background: bgColor,
          label: `${pair.label} (${mode})`,
        });
      }
      const result = validateContrastPairs(pairs);
      for (const failure of result.failures) {
        errors.push(
          `Contrast ${failure.pair.label}: ${failure.ratio?.toFixed(2) ?? "n/a"}:1 (minimum 4.5:1)`,
        );
      }
    }
  }

  return { tokens: resolved, deprecations, errors };
}

export function applyOverrides(
  trees: Record<TokenTier, Record<string, unknown>>,
  overrides: Partial<Record<TokenTier, Record<string, unknown>>>,
): Record<TokenTier, Record<string, unknown>> {
  return {
    primitive: deepMerge(trees.primitive, overrides.primitive ?? {}),
    semantic: deepMerge(trees.semantic, overrides.semantic ?? {}),
    component: deepMerge(trees.component, overrides.component ?? {}),
  };
}

export type EmitOptions = {
  namespace: string;
  name?: string;
};

function formatCssValue(value: string | number): string {
  return typeof value === "number" ? String(value) : value;
}

export function emitCss(result: ResolveResult, options: EmitOptions): string {
  const { namespace } = options;
  const lines: string[] = [":root {"];
  const sorted = [...result.tokens.values()].sort((a, b) =>
    a.path.localeCompare(b.path),
  );
  for (const token of sorted) {
    lines.push(
      `  ${cssVarName(namespace, token.tier, token.path)}: ${formatCssValue(token.light)};`,
    );
  }
  for (const [semanticPath, legacyName] of Object.entries(LEGACY_CSS_ALIASES)) {
    const token = result.tokens.get(semanticPath);
    if (!token) continue;
    lines.push(
      `  /* @deprecated use ${cssVarName(namespace, "semantic", semanticPath)} */`,
    );
    lines.push(
      `  --${namespace}-${legacyName}: var(${cssVarName(namespace, "semantic", semanticPath)});`,
    );
  }
  lines.push("}");
  if (sorted.some((t) => t.dark !== undefined)) {
    lines.push("");
    lines.push(`[data-agency-mode="dark"], .${namespace}-dark {`);
    for (const token of sorted) {
      if (token.dark === undefined) continue;
      lines.push(
        `  ${cssVarName(namespace, token.tier, token.path)}: ${formatCssValue(token.dark)};`,
      );
    }
    lines.push("}");
  }
  lines.push("");
  return lines.join("\n");
}

export function emitTypeScript(
  result: ResolveResult,
  options: EmitOptions,
): string {
  const entries = Object.fromEntries(
    [...result.tokens.entries()].map(([k, v]) => [k, v.light]),
  );
  const header = `// Generated token exports. Do not edit by hand.\n`;
  return (
    header +
    `export const tokenName = ${JSON.stringify(options.name ?? "default")} as const;\n` +
    `export const tokens = ${JSON.stringify(entries, null, 2)} as const;\n` +
    `export type TokenMap = typeof tokens;\n` +
    `export const tokensByTier = ${JSON.stringify(
      Object.fromEntries(
        ["primitive", "semantic", "component"].map((tier) => [
          tier,
          Object.fromEntries(
            [...result.tokens.values()]
              .filter((tok) => tok.tier === tier)
              .map((tok) => [tok.path, tok.light]),
          ),
        ]),
      ),
      null,
      2,
    )} as const;\n`
  );
}

export function emitNativeTypeScript(
  result: ResolveResult,
  options: EmitOptions,
): string {
  const colors: Record<string, string> = {};
  const spacing: Record<string, string> = {};
  const radius: Record<string, string> = {};
  for (const token of result.tokens.values()) {
    if (token.type !== "color") continue;
    if (token.tier !== "semantic" && token.tier !== "component") continue;
    colors[token.path.replace(/\./g, "_")] = String(token.light);
  }
  for (const token of result.tokens.values()) {
    if (token.tier !== "primitive") continue;
    if (token.path.startsWith("spacing."))
      spacing[token.path.split(".").slice(1).join("_")] = String(token.light);
    if (token.path.startsWith("radius."))
      radius[token.path.split(".").slice(1).join("_")] = String(token.light);
  }
  return `// Generated React Native token exports. Do not edit by hand.\nexport const tokenName = ${JSON.stringify(options.name ?? "default")} as const;\nexport const nativeColors = ${JSON.stringify(colors, null, 2)} as const;\nexport const nativeSpacing = ${JSON.stringify(spacing, null, 2)} as const;\nexport const nativeRadius = ${JSON.stringify(radius, null, 2)} as const;\n`;
}

export function emitDtcgJson(
  trees: Record<TokenTier, Record<string, unknown>>,
): string {
  return (
    JSON.stringify(
      {
        primitive: trees.primitive,
        semantic: trees.semantic,
        component: trees.component,
      },
      null,
      2,
    ) + "\n"
  );
}

export function emitManifest(
  result: ResolveResult,
  options: EmitOptions & { schemaVersion: string },
): string {
  const counts = { primitive: 0, semantic: 0, component: 0 };
  for (const token of result.tokens.values()) counts[token.tier] += 1;
  return (
    JSON.stringify(
      {
        name: options.name ?? "default",
        schemaVersion: options.schemaVersion,
        cssNamespace: options.namespace,
        generatedAt: new Date().toISOString(),
        tiers: counts,
        total: counts.primitive + counts.semantic + counts.component,
        contrastMinimum: 4.5,
      },
      null,
      2,
    ) + "\n"
  );
}

export function emitDeprecations(
  result: ResolveResult,
  namespace: string,
): string {
  const cssDeprecations = Object.entries(LEGACY_CSS_ALIASES).map(
    ([semanticPath, legacyName]) => ({
      cssVar: `--${namespace}-${legacyName}`,
      tokenPath: semanticPath,
      replacedBy: cssVarName(namespace, "semantic", semanticPath),
      kind: "css-alias",
    }),
  );
  return (
    JSON.stringify(
      { deprecations: [...result.deprecations, ...cssDeprecations] },
      null,
      2,
    ) + "\n"
  );
}

export function buildArtifacts(
  trees: Record<TokenTier, Record<string, unknown>>,
  outputDir: string,
  options: EmitOptions & { schemaVersion: string },
): ResolveResult {
  const result = resolveTokens(trees);
  if (result.errors.length) return result;
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(
    path.join(outputDir, "tokens.css"),
    emitCss(result, options),
  );
  fs.writeFileSync(
    path.join(outputDir, "tokens.ts"),
    emitTypeScript(result, options),
  );
  fs.writeFileSync(
    path.join(outputDir, "tokens.native.ts"),
    emitNativeTypeScript(result, options),
  );
  fs.writeFileSync(path.join(outputDir, "tokens.json"), emitDtcgJson(trees));
  fs.writeFileSync(
    path.join(outputDir, "tokens.manifest.json"),
    emitManifest(result, options),
  );
  fs.writeFileSync(
    path.join(outputDir, "deprecations.json"),
    emitDeprecations(result, options.namespace),
  );
  return result;
}

export function contrastCheck(
  foreground: string,
  background: string,
): number | null {
  return contrastRatio(foreground, background);
}
