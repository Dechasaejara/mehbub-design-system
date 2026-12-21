/**
 * Copies locale catalogs from src into publishable `packages/react/messages/`.
 * Run from repo root via `pnpm --filter @dechasaejara/react build`.
 */
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const pkg = join(root, "packages", "react");
const locales = join(pkg, "src", "intl", "messages", "locales");
const out = join(pkg, "messages");

await mkdir(out, { recursive: true });

for (const locale of ["en", "am"]) {
  const src = join(locales, `${locale}.json`);
  const dest = join(out, `${locale}.json`);
  await copyFile(src, dest);
  console.log(`sync-react-messages: ${locale}.json`);
}
