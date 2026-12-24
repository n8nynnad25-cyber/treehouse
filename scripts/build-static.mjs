// Builds the static version of the site into "out". Used by GitHub Pages.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const env = { ...process.env, STATIC_EXPORT: "1" };
execFileSync(process.execPath, [next, "build"], { stdio: "inherit", env });
await import("./finish-static.mjs");
