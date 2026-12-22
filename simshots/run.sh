#!/bin/bash
# A fresh Simulator install. This test only navigates by clicking the game's own offline buttons.
set -eu -o pipefail
if [ -d /Applications/Xcode_16.4.app ]; then export DEVELOPER_DIR=/Applications/Xcode_16.4.app/Contents/Developer; fi
xcodebuild -version
xcrun simctl list runtimes
bash iphone/build.sh check
udid="$(xcrun simctl list devices available -j | python3 -c '
import json,sys,re
rows=[(d["name"].endswith("Pro Max"),"18-5" in k,list(map(int,re.findall(r"[0-9]+",k))),d["name"],d["udid"]) for k,ds in json.load(sys.stdin)["devices"].items() if "iOS-" in k and "26-" not in k for d in ds if d["name"].startswith("iPhone")]
print(max(rows)[-1])')"
xcrun simctl list devices | grep "$udid"
# The test is inserted only in this temporary checkout for the simulator.
python3 - <<'PY'
from pathlib import Path
p=Path('iphone/ios/NightPass/main.m')
s=p.read_text()
needle='    if (!code.length)'
assert s.count(needle)==1
p.write_text(s.replace(needle,'''#if TARGET_OS_SIMULATOR
    NSString *action = NSProcessInfo.processInfo.environment[@"CAPTURE_MENU"];
    if ([@[@"story",@"clock",@"garage",@"race",@"school65"] containsObject:action]) {
        NSString *test = @"\\n;(() => { const ready = setInterval(()=>{const a=k=>document.querySelector('[data-a='+k+']');if(!a('story')?.offsetWidth)return;clearInterval(ready);const tap=k=>a(k)?.click();setTimeout(()=>{const k='%@';if(k==='garage'){tap('motor65');setTimeout(()=>tap('garage'),850)} else if(k==='race'){tap('clock');setTimeout(()=>tap('rain1'),700);setTimeout(()=>tap('start'),1400)}else tap(k);},900)},250)})();";
        code = [code stringByAppendingFormat:test, action];
    }
#endif
'''+needle))
PY
work="$(mktemp -d "${RUNNER_TEMP:-/tmp}/snap.XXXXXXXX")"
xcodebuild -project iphone/ios/NightPass.xcodeproj -scheme NightPass -derivedDataPath "$work/DD" \
  -configuration Debug -sdk iphonesimulator -destination "platform=iOS Simulator,id=$udid" \
  ONLY_ACTIVE_ARCH=YES COMPRESS_PNG_FILES=NO CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO -quiet build
app="$work/DD/Build/Products/Debug-iphonesimulator/NightPass.app"
python3 iphone/ios/tests/verify.py "$app"
xcrun simctl bootstatus "$udid" -b
xcrun simctl install "$udid" "$app"
mkdir -p captures
for item in home story clock garage race school65; do
  echo "Launching $item"
  SIMCTL_CHILD_CAPTURE_MENU="$item" xcrun simctl launch --terminate-running-process "$udid" hk.nightpass.game
  sleep 14
  xcrun simctl io "$udid" screenshot "captures/$item.png"
  sips -g pixelHeight -g pixelWidth "captures/$item.png"
  if [ "$item" = race ]; then sleep 7; xcrun simctl io "$udid" screenshot "captures/race2.png"; fi
done
