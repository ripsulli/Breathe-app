// Builds the generated www/ folder that Capacitor packages into the app:
//   index.html (from the repo root) + the bundled font files.
// Run automatically by android-setup.mjs. Never edit www/ by hand.
import { copyFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';

const files = [
  'cormorant-garamond-latin-500-normal.woff2',
  'cormorant-garamond-latin-700-normal.woff2',
  'cormorant-garamond-latin-500-italic.woff2',
];
const from = 'node_modules/@fontsource/cormorant-garamond/files/';

rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
copyFileSync('index.html', 'www/index.html');
for (const f of files) {
  if (!existsSync(from + f)) {
    console.error(`Missing ${from + f} - did you run "npm install"?`);
    process.exit(1);
  }
  copyFileSync(from + f, 'www/fonts/' + f);
}
console.log('www/ ready (index.html + fonts)');
