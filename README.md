# Breathe

A simple breathing app (steady + box breathing, timer, stopwatch), packaged for Android with [Capacitor](https://capacitorjs.com).

- App name: **Breathe**, package ID: **com.ripsulli.breathe**
- Fully offline: the font is bundled, there are no network calls.
- Text selection, copy/paste, context menus and tap highlights are disabled everywhere.

## Project layout

```
index.html              the whole app (HTML + CSS + JS)
assets/icon.png         app icon (replace with yours; optional splash.png etc.)
capacitor.config.json   app name, package ID, colours
package.json            dependencies, npm scripts, app version
build-web.mjs           builds www/ (index.html + bundled font) for Capacitor
android-setup.mjs       creates/refreshes android/, applies icons, syncs, sets version
.github/workflows/android.yml   automatic APK build
```

`www/` and `android/` are generated and not committed.

## Get the APK from GitHub

1. Push these files to the `main` branch.
2. Open **Actions** → **Build Android APK** (runs on every push; or click *Run workflow*).
3. Download the **Breathe-apk** artifact, unzip it, and install `Breathe.apk` on your phone.

Push a tag (`git tag v1.0.0 && git push --tags`) to also attach the APK to a GitHub Release. The APK is debug-signed: fine for your own devices, not for the Play Store.

## Build locally (optional)

Needs Node 22+, JDK 21 and the Android SDK.

```bash
npm install
npm run build:apk   # APK: android/app/build/outputs/apk/debug/app-debug.apk
```

Also: `npm run android` (just create/refresh the project), `npm run open` (Android Studio), `npm run run:android` (run on a device).

## Updating

Edit `index.html`, push, and a new APK is built. Raise `"version"` in `package.json` for a new version name; the build number comes from the CI run number. If Android refuses to install over an old build (different debug key), uninstall the old one first.

## Icon and splash screen

Replace `assets/icon.png` (1024x1024). For more control add any of `icon-foreground.png`, `icon-background.png`, `splash.png`, `splash-dark.png` (2732x2732) in `assets/`, then push. See the [@capacitor/assets docs](https://github.com/ionic-team/capacitor-assets) for details.

## Customising

- **Name / package ID**: `capacitor.config.json` (changing the ID makes Android treat it as a new app).
- **Colours, fonts, layout, no-selection rules**: `index.html`.
- **Capacitor version**: `package.json`; keep all `@capacitor/*` on the same major version.
