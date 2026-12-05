# Breathe

A simple breathing app (steady + box breathing, timer, stopwatch), packaged for Android with [Capacitor](https://capacitorjs.com).

- App name: **Breathe** — Package ID: **com.ripsulli.breathe**
- Fully offline: the font is bundled, there are no network calls.
- Text selection, copy/paste, context menus and tap highlights are disabled everywhere.

## Project layout

```
index.html              the whole app (HTML + CSS + JS)
assets/                 your icon + splash PNGs (optional, see below)
capacitor.config.json   app name, package ID, colours
package.json            dependencies + npm scripts
prepare-web.mjs         builds www/ (index.html + bundled font) for Capacitor
generate-assets.mjs     turns assets/*.png into Android icons + splash
.github/workflows/      automatic APK build
```

The `www/` and `android/` folders are **generated** (never edit them, and they are not committed). `android/` is created by `npx cap add android`. This keeps the repo small and simple.

## Get the APK from GitHub (no local setup)

1. Create a GitHub repo and push these files to the `main` branch.
2. Open the **Actions** tab → **Build APK** (it runs on every push; you can also click *Run workflow*).
3. When it finishes (about 5–8 minutes the first time), open the run and download the **Breathe-apk** artifact. Unzip it to get `Breathe.apk`.
4. Copy it to your phone and open it. Android will ask you to allow installing from that source.

To publish a downloadable release, push a tag: `git tag v1.0.0 && git push --tags`. The APK is attached to a GitHub Release.

This builds a **debug-signed** APK, which is fine for installing on your own devices. A Play Store upload needs a signed release build (AAB) with your own keystore, which this project does not set up.

## Build locally (optional)

Requires Node 22+, JDK 21 and the Android SDK (Android Studio installs the SDK).

```bash
npm install
npm run setup        # one time: builds www/, creates android/, applies icons, syncs
npm run build:apk    # APK ends up in android/app/build/outputs/apk/debug/app-debug.apk
```

Other helpers: `npm run open` (open in Android Studio), `npm run run:android` (run on a connected phone/emulator).

## Updating the app

Edit `index.html`, then push to GitHub (a new APK is built) or locally run `npm run build:apk`.

To release an update that installs over the old one, raise `"version"` in `package.json`. The build number increases automatically in CI. Updates only install over an existing app if both APKs were signed with the same key; GitHub builds use a debug key that can differ between runners, so if Android refuses an update, uninstall the old app first.

## Custom icon and splash screen

1. Put PNGs in `assets/` using the names listed in `assets/README.txt`.
2. Push to GitHub, or locally run `npm run sync`.

If `assets/` has no PNGs, the Capacitor defaults are used. Background colours for the icon and splash are set in `generate-assets.mjs`.

## Customising

- **Name / package ID**: `capacitor.config.json`. Changing the package ID makes Android treat it as a different app. Delete a local `android/` folder and re-run `npm run setup` afterwards.
- **Colours / fonts / layout**: all in `index.html`.
- **No-selection rules**: the CSS block and small script at the top of `index.html`.
- **Capacitor version**: `package.json` (`@capacitor/*`). Keep all of them on the same major version.
