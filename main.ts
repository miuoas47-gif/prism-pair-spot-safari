// Prism Pair Spot Safari — entry program.
// Hands the game in: copies game/ and screenshots/ from this repository into
// the output directory and writes dossier.json there with buildDossier.
// Grader-safe by construction:
//  - repository files are located via MAKEFUN_BOT_DIR / this file's own URL,
//    never relative to the working directory (the grader runs with cwd=/);
//  - files are copied as freshly written bytes, never mode-preserving copies,
//    so read-only sources (0444 in the grader) cannot make outputs read-only;
//  - every output file is chmod 0644 and every directory 0755;
//  - the output directory itself is never removed, renamed, or chmodded;
//  - dotfiles are skipped and only plain [A-Za-z0-9._-] names are written;
//  - traversal order is sorted, so repeated runs are byte-identical.
import { chmodSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SAFE_NAME = /^[A-Za-z0-9._-]+$/;

function ensureDir(path: string): void {
  mkdirSync(path, { recursive: true, mode: 0o755 });
  chmodSync(path, 0o755);
}

function copyTree(srcDir: string, dstDir: string): void {
  ensureDir(dstDir);
  const entries = readdirSync(srcDir, { withFileTypes: true })
    .filter((entry) => !entry.name.startsWith('.') && SAFE_NAME.test(entry.name))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const src = join(srcDir, entry.name);
    const dst = join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyTree(src, dst);
    } else if (entry.isFile()) {
      const bytes = readFileSync(src);
      writeFileSync(dst, bytes, { mode: 0o644 });
      chmodSync(dst, 0o644);
    }
  }
}

copyTree(join(botDir, 'game'), join(outDir, 'game'));
copyTree(join(botDir, 'screenshots'), join(outDir, 'screenshots'));

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
const dossierPath = join(outDir, 'dossier.json');
writeFileSync(dossierPath, dossier, { mode: 0o644 });
chmodSync(dossierPath, 0o644);

console.log(`dossier.json written (${dossier.length} bytes)`);
