#!/bin/bash
set -eu -o pipefail
cd "$(dirname "$0")/.."
test -s r99/index.html && test -s r99/night.js && test -s r99/kit925.js
case "$1" in
 device) sdk=iphoneos; arch=arm64-apple-ios16.4; platform=iPhoneOS ;;
 simulator) sdk=iphonesimulator; arch=arm64-apple-ios16.4-simulator; platform=iPhoneSimulator ;;
 *) exit 2 ;;
esac
scratch="$(mktemp -d "${RUNNER_TEMP:-/tmp}/night.XXXXXXXX")"
app="$scratch/Payload/Preview.app"
mkdir -p "$app"
cp -R r99 "$app/r99"
cp r99/icons/apple-touch-icon.png "$app/Icon60@3x.png"
python3 - "$app" "$platform" <<'PY'
import plistlib,sys,pathlib
root=pathlib.Path(sys.argv[1])
config=dict(CFBundleDevelopmentRegion="zh-Hant",CFBundleName="Night Pass Preview",CFBundleDisplayName="港山夜行 試玩",
  CFBundleIdentifier="hk.nightpass.preview",CFBundleExecutable="Preview",CFBundlePackageType="APPL",
  CFBundleShortVersionString="1.0",CFBundleVersion="9900",CFBundleInfoDictionaryVersion="6.0",
  CFBundleSupportedPlatforms=[sys.argv[2]],MinimumOSVersion="16.4",LSRequiresIPhoneOS=True,UIDeviceFamily=[1],
  CFBundleIcons={"CFBundlePrimaryIcon":{"CFBundleIconFiles":["Icon60"]}},UILaunchScreen={},
  UISupportedInterfaceOrientations=["UIInterfaceOrientationLandscapeRight","UIInterfaceOrientationLandscapeLeft"],
  UIApplicationSceneManifest={"UIApplicationSupportsMultipleScenes":False,"UISceneConfigurations":{
    "UIWindowSceneSessionRoleApplication":[{"UISceneConfigurationName":"Default","UISceneDelegateClassName":"PreviewScene"}]}})
(root/'Info.plist').write_bytes(plistlib.dumps(config))
# The public release normally downloads assets using a browser service worker.
# All files are already inside the preview, so advertise bundled media locally.
(root/'r99/pwa.js').write_text("""window.NightLocal75 = {};
window.NightPWA55 = {version:"99.0",supported:false,registration:null,async checkOffline(){
const node=document.getElementById("mxOffline63");
if(node){node.textContent="已內置單機內容"; node.dataset.state="ready";}
}};""",encoding='utf-8')
assert len(list((root/'r99/assets/music').glob('*.mp3')))==3
assert not any(p.is_symlink() for p in root.rglob('*'))
PY
plutil -lint "$app/Info.plist"
xcrun --sdk "$sdk" clang -isysroot "$(xcrun --sdk "$sdk" --show-sdk-path)" -target "$arch" -O2 -fobjc-arc -fblocks iphone/Preview.m -framework UIKit -framework WebKit -framework Foundation -o "$app/Preview"
xcrun lipo -verify_arch arm64 "$app/Preview"
if [ "$1" = device ]; then
  mkdir -p out
  (cd "$scratch" && /usr/bin/zip -rq -X unsigned.ipa Payload)
  mv "$scratch/unsigned.ipa" out/NightPass-R99-Preview-Unsigned.ipa
  (cd out && unzip -tq NightPass-R99-Preview-Unsigned.ipa && shasum -a 256 NightPass-R99-Preview-Unsigned.ipa >SHA256.txt && cat SHA256.txt)
else
  mkdir -p captures
  codesign --force --sign - "$app"
  id="$(xcrun simctl list devices available -j | python3 -c '
import json,sys,re
selected=max((x["name"].endswith("Pro Max"),list(map(int,re.findall(r"[0-9]+",k))),x["name"],x["udid"]) for k,group in json.load(sys.stdin)["devices"].items() if "iOS-" in k for x in group if x["name"].startswith("iPhone"))
print(selected[-1])')"
  xcrun simctl bootstatus "$id" -b
  xcrun simctl install "$id" "$app"
  xcrun simctl launch "$id" hk.nightpass.preview
  sleep 15
  xcrun simctl io "$id" screenshot captures/NightPass-R99-Preview.png
  sips -g pixelHeight -g pixelWidth captures/NightPass-R99-Preview.png
  xcrun simctl spawn "$id" launchctl list | grep -F hk.nightpass.preview
fi
