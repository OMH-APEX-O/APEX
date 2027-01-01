# APEX source

Real source tree for the APK in the releases, as of 0.3.62.

- `app/` — the WebView layer (html, css, js, assets) exactly as it ships inside the APK's `assets/www`.
- `android/` — the native shell: `AndroidManifest.xml`, Gradle files, `java/`, `res/`.

Build: set `FIREBASE_WEB_API_KEY` and `GOOGLE_WEB_CLIENT_ID` in the environment, put the release keystore
beside `build.sh` as `apex-release.keystore` and its store password in `KS_PASS`, then run `android/build.sh`.
The keystore and its password are deliberately not in this repository.
