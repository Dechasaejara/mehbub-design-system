const PREVIEW_SCOPE = ".studio-style-preview";

/**
 * Prefixes simple rule selectors so overrides apply only inside the studio preview.
 * Supports @media blocks by scoping selectors inside them.
 */
export function scopeStudioCss(css: string, scope = PREVIEW_SCOPE): string {
  const trimmed = css.trim();
  if (!trimmed) return "";

  const scopeSelectors = (selectorBlock: string) =>
    selectorBlock
      .split(",")
      .map((part) => {
        const sel = part.trim();
        if (!sel || sel.startsWith("@")) return sel;
        if (sel.startsWith(scope)) return sel;
        return `${scope} ${sel}`;
      })
      .join(", ");

  let out = "";
  let i = 0;
  while (i < trimmed.length) {
    const at = trimmed.indexOf("@", i);
    const brace = trimmed.indexOf("{", i);
    if (brace === -1) break;

    if (at !== -1 && at < brace) {
      const semi = trimmed.indexOf(";", at);
      const headerEnd = semi !== -1 && semi < brace ? semi + 1 : brace;
      const header = trimmed.slice(at, headerEnd);
      out += header;
      if (headerEnd === brace) {
        const close = findMatchingBrace(trimmed, brace);
        const inner = trimmed.slice(brace + 1, close);
        out += "{" + scopeStudioCss(inner, scope) + "}";
        i = close + 1;
        continue;
      }
      i = headerEnd;
      continue;
    }

    const selector = trimmed.slice(i, brace).trim();
    const close = findMatchingBrace(trimmed, brace);
    const body = trimmed.slice(brace + 1, close);
    if (selector && !selector.startsWith("@")) {
      out += `${scopeSelectors(selector)}{${body}}`;
    } else {
      out += `${selector}{${body}}`;
    }
    i = close + 1;
  }

  return out;
}

function findMatchingBrace(source: string, openIndex: number): number {
  let depth = 0;
  for (let j = openIndex; j < source.length; j++) {
    if (source[j] === "{") depth++;
    else if (source[j] === "}") {
      depth--;
      if (depth === 0) return j;
    }
  }
  return source.length - 1;
}

export const BUTTON_STUDIO_DEFAULT_CSS = `.agency-button {
  --agency-button-radius: 10px;
  --agency-button-font-weight: 650;
}

.agency-button--glass {
  box-shadow: 0 10px 40px rgba(15, 23, 42, 0.18);
}
`;
