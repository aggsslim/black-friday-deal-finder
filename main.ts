// DealBeacon — a Black Friday deal finder, entered in make.fun's
// black-friday-deal-finder-01 bounty (Node 22, standard library only).
//
// The site is plain static files in app/ (index.html, CSS, ES modules and the
// deal data), so it opens in any browser with no build step and loads nothing
// over the network: every deal links out to its store, but nothing it runs,
// styles or shows is fetched from another origin.
//
// This program hands the site in: it copies app/ and screenshots/ from beside
// this file into the output directory and writes dossier.json there with the
// vendored make.fun library, exactly as the kit's starter does. The output
// directory itself is never removed (removing it while the grader holds it
// open fails with EBUSY): it is created if missing and only its contents are
// cleared, entry by entry, each removal best-effort. Both grader runs then
// write the same bytes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Clear a directory's contents without removing the directory itself.
function clearContents(dir: string): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    try {
      rmSync(join(dir, entry), { recursive: true, force: true });
    } catch {
      // Best effort: a locked entry is left in place and overwritten below.
    }
  }
}

mkdirSync(out, { recursive: true });
mkdirSync(join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
clearContents(join(out, "app"));
clearContents(join(out, "screenshots"));

cpSync(join(here, "app"), join(out, "app"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in app/
// or 16 MiB of app files: app/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
