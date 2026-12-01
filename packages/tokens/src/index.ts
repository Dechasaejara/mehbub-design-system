import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import primitiveJson from "./tokens/primitive.json" with { type: "json" };
import { loadTokenTrees, resolveTokens } from "./resolve.js";

export {
  applyOverrides,
  buildArtifacts,
  collectTokenLeaves,
  contrastCheck,
  emitCss,
  emitDeprecations,
  emitDtcgJson,
  emitManifest,
  emitNativeTypeScript,
  emitTypeScript,
  loadTokenTrees,
  resolveTokens,
  type DtcgLeaf,
  type EmitOptions,
  type ResolveOptions,
  type ResolveResult,
  type ResolvedToken,
  type TokenTier,
} from "./resolve.js";

export {
  contrastRatio,
  meetsContrastRequirement,
  parseHexColor,
  relativeLuminance,
  validateContrastPairs,
  type ContrastPair,
} from "./contrast.js";

const tokensDir = join(dirname(fileURLToPath(import.meta.url)), "tokens");

/** Resolved primitive tier values from the default DTCG tree. */
export function getResolvedPrimitives(): Record<string, string | number> {
  const trees = loadTokenTrees(tokensDir);
  const { tokens, errors } = resolveTokens(trees, { validateContrast: false });
  if (errors.length) throw new Error(errors.join("\n"));
  const out: Record<string, string | number> = {};
  for (const token of tokens.values()) {
    if (token.tier === "primitive") out[token.path] = token.light;
  }
  return out;
}

function slateKey(segment: string): string {
  return `slate${segment}`;
}

function chromaKey(hue: string, shade: string): string {
  return `${hue}${shade}`;
}

/** Maps flat DTCG primitive paths to the legacy nested `primitiveTokens` shape. */
export function primitiveTokensFromResolved(
  flat: Record<string, string | number>,
): {
  color: Record<string, string | number>;
  spacing: Record<string, string | number>;
  radius: Record<string, string | number>;
  typography: {
    fontFamily: string | number;
    fontSize: Record<string, string | number>;
  };
} {
  const color: Record<string, string | number> = {
    white: flat["color.white"] ?? "#FFFFFF",
    black: flat["color.black"] ?? "#111111",
    slate950: flat["color.slate.950"] ?? "#0B1220",
    slate900: flat["color.slate.900"] ?? "#111827",
    slate700: flat["color.slate.700"] ?? "#334155",
    slate500: flat["color.slate.500"] ?? "#64748B",
    slate200: flat["color.slate.200"] ?? "#E2E8F0",
    slate100: flat["color.slate.100"] ?? "#F1F5F9",
    blue600: flat["color.blue.600"] ?? "#2563EB",
    green600: flat["color.green.600"] ?? "#16A34A",
    amber600: flat["color.amber.600"] ?? "#D97706",
    red600: flat["color.red.600"] ?? "#DC2626",
  };

  const spacing: Record<string, string | number> = {};
  for (const key of ["0", "1", "2", "3", "4", "5", "6", "8", "10", "12"]) {
    spacing[key] = flat[`spacing.${key}`] ?? `${Number(key) * 4}px`;
  }

  const radius: Record<string, string | number> = {};
  for (const key of ["none", "sm", "md", "lg", "xl", "full"]) {
    radius[key] =
      flat[`radius.${key}`] ??
      ({ none: "0px", sm: "4px", md: "8px", lg: "12px", xl: "16px", full: "9999px" }[key] as string);
  }

  const fontSize: Record<string, string | number> = {};
  for (const key of ["sm", "md", "lg", "xl", "2xl"]) {
    fontSize[key] = flat[`typography.fontSize.${key}`] ?? "16px";
  }

  return {
    color,
    spacing,
    radius,
    typography: {
      fontFamily: flat["typography.fontFamily"] ?? "Inter, ui-sans-serif, system-ui, sans-serif",
      fontSize,
    },
  };
}

let _primitiveTokensCache: ReturnType<typeof primitiveTokensFromResolved> | undefined;

function getPrimitiveTokens() {
  if (!_primitiveTokensCache) {
    _primitiveTokensCache = primitiveTokensFromResolved(getResolvedPrimitives());
  }
  return _primitiveTokensCache;
}

/** @deprecated slate helpers — use flat resolved paths in new code. */
void slateKey;
void chromaKey;

/**
 * Legacy nested primitive palette (values derived from default DTCG primitives).
 */
export const primitiveTokens = new Proxy({} as ReturnType<typeof primitiveTokensFromResolved>, {
  get(_target, prop) {
    return getPrimitiveTokens()[prop as keyof ReturnType<typeof primitiveTokensFromResolved>];
  },
  ownKeys() {
    return Reflect.ownKeys(getPrimitiveTokens());
  },
  getOwnPropertyDescriptor(_target, prop) {
    const value = getPrimitiveTokens()[prop as keyof ReturnType<typeof primitiveTokensFromResolved>];
    if (value === undefined) return undefined;
    return { configurable: true, enumerable: true, value };
  },
}) as ReturnType<typeof primitiveTokensFromResolved>;

export type PrimitiveTokens = ReturnType<typeof primitiveTokensFromResolved>;

export const dtcgPrimitiveSource = primitiveJson;