#!/bin/bash
# A fresh Simulator install. This test only navigates by clicking the game's own offline buttons.
set -eu -o pipefail
xcodebuild -version
xcrun simctl list runtimes
bash iphone/build.sh check
udid="$(xcrun simctl list devices available -j | python3 -c '
import json,sys,re
rows=[(d["name"].endswith("Pro Max"),list(map(int,re.findall(r"[0-9]+",k))),d["name"],d["udid"]) for k,ds in json.load(sys.stdin)["devices"].items() if "iOS-26-" in k for d in ds if d["name"].startswith("iPhone")]
print(max(rows)[-1])')"
xcrun simctl list devices | grep "$udid"
xcrun simctl bootstatus "$udid" -b >"$RUNNER_TEMP/sim-boot.log" &
boot=$!
# The test is inserted only in this temporary checkout for the simulator.
python3 - <<'PY'
from pathlib import Path
p=Path('iphone/ios/NightPass/main.m')
s=p.read_text()
methods=Path('simshots/inspect.m.inc').read_text()
assert s.count('@implementation NPGame')==1
s=s.replace('@implementation NPGame', '@implementation NPGame'+chr(10)+methods)
s=s.replace('    [self loadGame];','    [self loadGame];'+chr(10)+'    [self event:@"Starting"]; [self watchMenu:0];',1)
p.write_text(s)
PY
work="$(mktemp -d "${RUNNER_TEMP:-/tmp}/snap.XXXXXXXX")"
xcodebuild -project iphone/ios/NightPass.xcodeproj -scheme NightPass -derivedDataPath "$work/DD" \
  -configuration Debug -sdk iphonesimulator -destination "platform=iOS Simulator,id=$udid" \
  ONLY_ACTIVE_ARCH=YES COMPRESS_PNG_FILES=NO CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO -quiet build
app="$work/DD/Build/Products/Debug-iphonesimulator/NightPass.app"
python3 iphone/ios/tests/verify.py "$app"
wait "$boot"
xcrun simctl install "$udid" "$app"
mkdir -p captures
data="$(xcrun simctl get_app_container "$udid" hk.nightpass.game data)/Documents"
xcrun simctl launch "$udid" hk.nightpass.game
for i in {1..90}; do
  sleep 5
  if [ -f "$data/R99-progress.txt" ]; then
    note="$(cat "$data/R99-progress.txt")"
    echo "$note"
    cp "$data/R99-progress.txt" captures/
    for f in "$data"/0*.png; do
      [ ! -f "$f" ] || [ -f "captures/$(basename "$f")" ] || cp "$f" captures/
    done
    if [ "$note" = Finished ]; then break; fi
    if [[ "$note" == *"timed out"* ]]; then break; fi
  fi
  if [ "$i" = 28 ] || [ "$i" = 56 ]; then
    xcrun simctl io "$udid" screenshot "captures/boot-$i.png" || true
  fi
done
ls -lh captures
test -s captures/01-Home.png
test -s captures/03-Clock.png
test -s captures/05-Race.png
grep -q Finished captures/R99-progress.txt
