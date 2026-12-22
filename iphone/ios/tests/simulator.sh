#!/bin/bash
# Build locally, validate the sealed-in web folder and launch a simulator.
# This does not sign or submit a store archive.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ "$(uname -s)" != "Darwin" ] || ! command -v xcodebuild >/dev/null; then
    printf '%s\n' '需要安裝 Xcode 及 iPhone 模擬器的 macOS。' >&2
    exit 2
fi
python3 tests/verify.py
if command -v node >/dev/null; then node tests/bridge.cjs; fi
udid="${1:-}"
if [ -z "$udid" ]; then
  udid=$(xcrun simctl list devices available -j | python3 -c '
import json,sys
phones=[d for k,a in json.load(sys.stdin)["devices"].items() if "iOS-" in k and int(k.split("iOS-")[-1].split("-")[0])>=17 for d in a if d["name"].startswith("iPhone") and d.get("isAvailable",True)]
phones.sort(key=lambda d:d.get("state")!="Booted")
print(phones[0]["udid"] if phones else "")
')
fi
if [ -z "$udid" ]; then echo '請在 Xcode 安裝 iPhone 模擬器，或指定可用的模擬器 UDID。' >&2; exit 2; fi
build=$(mktemp -d "${TMPDIR:-/tmp}/NightPass.XXXXXXXX")
xcodebuild -project NightPass.xcodeproj -scheme NightPass -configuration Debug \
    -destination "platform=iOS Simulator,id=$udid" -derivedDataPath "$build" \
    CODE_SIGNING_ALLOWED=NO build
app="$build/Build/Products/Debug-iphonesimulator/NightPass.app"
python3 tests/verify.py "$app"
xcrun simctl bootstatus "$udid" -b
xcrun simctl install "$udid" "$app"
xcrun simctl launch "$udid" hk.nightpass.game
printf '本機建置目錄 %s\n' "$build"
