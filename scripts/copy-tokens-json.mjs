#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "packages",
  "tokens",
);
for (const out of ["dist/esm", "dist/cjs"]) {
  fs.cpSync(path.join(root, "src/tokens"), path.join(root, out, "tokens"), {
    recursive: true,
  });
}
