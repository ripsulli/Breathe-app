// Generates Android icons + splash screens from PNGs in assets/ (if you added any).
// assets/icon-only.png        1024x1024  icon (used for legacy + as fallback)
// assets/icon-foreground.png  1024x1024  adaptive icon foreground (transparent bg, keep art in centre ~66%)
// assets/icon-background.png  1024x1024  adaptive icon background (or leave out and use the colour below)
// assets/splash.png           2732x2732  splash (light)
// assets/splash-dark.png      2732x2732  splash (dark, optional)
import { existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

const has = (f) => existsSync('assets/' + f);
if (!['icon-only.png', 'icon-foreground.png', 'splash.png'].some(has)) {
  console.log('No custom icon/splash in assets/ - using Capacitor defaults.');
  process.exit(0);
}
if (!existsSync('android')) {
  console.error('android/ folder not found - run "npx cap add android" first.');
  process.exit(1);
}
execSync(
  'npx capacitor-assets generate --android ' +
    '--iconBackgroundColor "#4f86c6" --iconBackgroundColorDark "#1d2f55" ' +
    '--splashBackgroundColor "#4f86c6" --splashBackgroundColorDark "#1d2f55"',
  { stdio: 'inherit' }
);
