#!/usr/bin/env bash
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
SDK=${ANDROID_HOME:-${SDK:-/workspace/andtools/sdk}}
GRADLE=${GRADLE:-gradle}
OUT=${OUT:-/downloads/OMH-APEX.apk}
# the signing key: the release keystore by default
KS=${KS:-$HERE/apex-release.keystore}
KS_PASS=${KS_PASS:-}
KEY_PASS=${KEY_PASS:-$KS_PASS}
KEY_ALIAS=${KEY_ALIAS:-apex}
BT="$SDK/build-tools/35.0.0"
: "${FIREBASE_WEB_API_KEY:?Set the Firebase-only public web client configuration}"
: "${GOOGLE_WEB_CLIENT_ID:?Set the Web OAuth client ID from the same Firebase project}"
export ANDROID_HOME="$SDK"
cd "$HERE"
"$GRADLE" --console=plain --max-workers=3 assembleRelease
VN=$(grep -oE "versionName '[^']+'" "$HERE/build.gradle" | head -1 | sed "s/versionName '//; s/'//")
FB=$(grep -oE "FALLBACK_VERSION = '[^']+'" "$HERE/../app/js/app.js" | head -1 | sed "s/.*= '//; s/'//")
if [[ "$VN" != "$FB" ]]; then
  echo "Version drift: build.gradle versionName=$VN but app/js/app.js FALLBACK_VERSION=$FB" >&2
  exit 1
fi
unsigned=$(find "$HERE/build/outputs/apk/release" -maxdepth 1 -name '*-release-unsigned.apk' -type f -print)
[[ -f "$unsigned" ]] || { echo 'Exactly one unsigned release APK required' >&2; exit 1; }
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
"$BT/zipalign" -f -p 4 "$unsigned" "$work/aligned.apk"
[[ -f "$KS" ]] || { echo "Signing keystore not found: $KS" >&2; exit 1; }
[[ -n "$KS_PASS" ]] || { echo "Set KS_PASS for the signing key" >&2; exit 1; }
"$BT/apksigner" sign --ks "$KS" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KEY_PASS" \
  --ks-key-alias "$KEY_ALIAS" --out "$OUT" "$work/aligned.apk"
"$BT/apksigner" verify --verbose "$OUT"
"$BT/zipalign" -c -p 4 "$OUT"
echo "built $OUT"
