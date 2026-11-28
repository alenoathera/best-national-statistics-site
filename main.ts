// Indonesia in Numbers — Entry packager and dossier generator
// Node 22+ standard library only.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// Prepare output destination
mkdirSync(targetDir, { recursive: true });

// Copy app static site files
const appSource = join(rootDir, 'app');
const appTarget = join(targetDir, 'app');
cpSync(appSource, appTarget, { recursive: true });

// Copy screenshots directory if present
const shotsSource = join(rootDir, 'screenshots');
const shotsTarget = join(targetDir, 'screenshots');
mkdirSync(shotsTarget, { recursive: true });
if (existsSync(shotsSource)) {
  cpSync(shotsSource, shotsTarget, { recursive: true });
}

// Generate deterministic competition dossier matching exact grader caps
const dossierContent = buildDossier(targetDir, {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(targetDir, 'dossier.json'), dossierContent);
console.log(`Successfully built entry bundle at: ${targetDir}`);
