// Prism Pair entrypoint: hands the static game to the grader.
// Copies game/ and screenshots/ from this repository into the output
// directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it)
// and writes dossier.json with the kit library. No arguments, no network,
// byte-identical output on every run: files are copied in sorted order
// and the dossier is a pure function of the copied tree.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

if (outDir === "/" || outDir === resolve(repoDir)) {
  throw new Error(`refusing to use ${outDir} as the output directory`);
}
for (const name of ["game", "screenshots"]) {
  if (!existsSync(join(repoDir, name))) {
    throw new Error(`missing ${name}/ beside main.ts`);
  }
}

// Start from a clean output tree so reruns cannot accumulate stale files.
if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let files = 0;
  for (const name of readdirSync(from).sort()) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) files += copyTree(src, dst);
    else { cpSync(src, dst); files++; }
  }
  return files;
}

const gameFiles = copyTree(join(repoDir, "game"), join(outDir, "game"));
const shotFiles = copyTree(join(repoDir, "screenshots"), join(outDir, "screenshots"));

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(
  `prism-pair: copied ${gameFiles} game files and ${shotFiles} screenshots, ` +
  `dossier.json is ${dossier.length} bytes -> ${outDir}`,
);
