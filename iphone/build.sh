#!/bin/bash
# Standard macOS runner only. No developer account, uploaded key or signing profile.
set -euo pipefail
cd "$(dirname "$0")"
python3 pack.py
python3 ios/tests/verify.py
node ios/tests/bridge.cjs
if [ "${1:-}" = check ]; then exit 0; fi
work="$(mktemp -d "${RUNNER_TEMP:-/tmp}/np.XXXXXXXX")"
target="NightPass"
common=(-project "ios/$target.xcodeproj" -scheme "$target" -derivedDataPath "$work/DD" COMPRESS_PNG_FILES=NO CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO)
case "$1" in
  device)
    xcodebuild "${common[@]}" -configuration Release -destination 'generic/platform=iOS' -sdk iphoneos -quiet build
    app="$work/DD/Build/Products/Release-iphoneos/$target.app"
    python3 ios/tests/verify.py "$app"
    xcrun lipo -verify_arch arm64 "$app/$target"
    test ! -e "$app/embedded.mobileprovision"
    test ! -d "$app/_CodeSignature"
    mkdir -p "$work/Payload" ../out
    ditto "$app" "$work/Payload/$target.app"
    /usr/bin/ditto -c -k --norsrc --keepParent "$work/Payload" ../out/NightPass-R99-iPhone-Unsigned.ipa
    cd ../out
    unzip -tq *.ipa
    shasum -a 256 *.ipa > SHA256.txt
    cat SHA256.txt
    ;;
  simulator)
    udid="$(xcrun simctl list devices available -j | python3 -c '
import json,sys,re
phones=[(d["name"].endswith("Pro Max"),tuple(map(int,re.findall(r"[0-9]+",runtime))),d["name"],d["udid"]) for runtime,ds in json.load(sys.stdin)["devices"].items() if "iOS-" in runtime for d in ds if d["name"].startswith("iPhone") and d.get("isAvailable",True)]
print(max(phones)[-1])')"
    xcrun simctl list devices available | grep "$udid"
    xcrun simctl bootstatus "$udid" -b > "$work/boot.log" &
    bootpid=$!
    xcodebuild "${common[@]}" -configuration Debug -destination "platform=iOS Simulator,id=$udid" -sdk iphonesimulator -quiet build
    app="$work/DD/Build/Products/Debug-iphonesimulator/$target.app"
    python3 ios/tests/verify.py "$app"
    wait "$bootpid"
    xcrun simctl install "$udid" "$app"
    xcrun simctl launch "$udid" hk.nightpass.game
    mkdir -p ../captures
    sleep 18
    xcrun simctl io "$udid" screenshot ../captures/NightPass-R99-Simulator.png
    sips -g pixelHeight -g pixelWidth ../captures/NightPass-R99-Simulator.png
    xcrun simctl spawn "$udid" launchctl list | grep -F hk.nightpass.game
    ;;
  *) exit 2 ;;
esac
