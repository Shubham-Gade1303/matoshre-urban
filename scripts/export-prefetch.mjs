import { copyFileSync, readdirSync } from "node:fs";
import { basename, dirname, join } from "node:path";

// Next can export nested page segments on Windows while the router
// requests a dot-separated filename. Keep both paths available.
for (const file of readdirSync("out", { recursive: true })) {
  if (basename(file) !== "__PAGE__.txt") continue;
  const segment = dirname(file);
  if (!basename(segment).startsWith("__next.")) continue;
  copyFileSync(join("out", file), join("out", segment + ".__PAGE__.txt"));
}
