// Hand-in program for the Kalandra national statistics site.
//
// Copies app/ and screenshots/ from this repository into the output
// directory, then writes /output/dossier.json with buildDossier from
// vendor/makefun-frontend.ts, so the dossier is exactly what the kit's
// library writes from those files.
//
// Run it as:  MAKEFUN_OUTPUT_DIR=out node main.ts
// Without MAKEFUN_OUTPUT_DIR it writes to /output, the grader's directory.
// Node 22, standard library only; no network, no randomness, no clock —
// two runs over the same repository write the same bytes.

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)));
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error("main.ts: " + message);
  process.exit(1);
}

function main(): void {
  const appDir = join(REPO_ROOT, "app");
  const shotsDir = join(REPO_ROOT, "screenshots");
  if (!existsSync(appDir)) {
    fail("app/ is missing from the repository");
  }
  if (!existsSync(join(appDir, "index.html"))) {
    fail("app/index.html is missing from the repository");
  }

  // Start from a clean output directory so a stale file can never leak in.
  // Do not remove OUTPUT_DIR itself: it may be a mount point (the grader's
  // /output), and removing it fails with EBUSY. Remove only known contents.
  rmSync(join(OUTPUT_DIR, "app"), { recursive: true, force: true });
  rmSync(join(OUTPUT_DIR, "screenshots"), { recursive: true, force: true });
  rmSync(join(OUTPUT_DIR, "dossier.json"), { force: true });
  mkdirSync(OUTPUT_DIR, { recursive: true });

  cpSync(appDir, join(OUTPUT_DIR, "app"), { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, join(OUTPUT_DIR, "screenshots"), { recursive: true });
  }

  const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
  writeFileSync(join(OUTPUT_DIR, "dossier.json"), dossier);

  const index = readFileSync(join(OUTPUT_DIR, "app", "index.html"), "utf8");
  if (index.indexOf("Kalandra") === -1) {
    fail("app/index.html does not look like the Kalandra site");
  }
  console.log("wrote " + OUTPUT_DIR + " (dossier.json: " + dossier.length + " bytes)");
}

main();
