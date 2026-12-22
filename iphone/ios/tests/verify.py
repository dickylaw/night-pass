"""Offline structural checks. No network, signing key or extra modules required."""
from pathlib import Path
import json
import plistlib
import re
import struct
from xml.etree import ElementTree as ET
import sys

base = Path(__file__).resolve().parents[1]
project = base / 'NightPass.xcodeproj'
web = base.parent / 'web'
src = base/'NightPass'
config = (project/'project.pbxproj').read_text()
handler = (src/'NPContent.m').read_text()
bridge = (src/'host.js').read_text()
main = (src/'main.m').read_text()
all_ids = set(re.findall(r'\b[A-F0-9]{24}\b', config))
defs = set(re.findall(r'(?m)^\s*([A-F0-9]{24}) (?:/\*.*?\*/ )?= \{', config))
assert all_ids == defs, sorted(all_ids-defs)
assert 'path = ../web; sourceTree = SOURCE_ROOT;' in config
assert 'web in Resources' in config
scheme = ET.parse(project/'xcshareddata/xcschemes/NightPass.xcscheme')
for ref in scheme.iter('BuildableReference'):
    assert ref.get('BlueprintIdentifier') in defs and ref.get('BuildableName')=='NightPass.app'
for file in ('Info.plist','LaunchScreen.storyboard','PrivacyInfo.xcprivacy','NPContent.h','main.m','NPContent.m','host.js','Assets.xcassets'):
    assert (src/file).exists() and ('path = '+file+';') in config, file
    if file not in ('Info.plist','NPContent.h'):
        assert file+' in ' in config, file
info=plistlib.loads((src/'Info.plist').read_bytes())
assert set(info['UISupportedInterfaceOrientations']) == {'UIInterfaceOrientationLandscapeRight','UIInterfaceOrientationLandscapeLeft'}
assert 'NSAppTransportSecurity' not in info
assert 'UIBackgroundModes' not in info
scene=info['UIApplicationSceneManifest']['UISceneConfigurations']['UIWindowSceneSessionRoleApplication'][0]
assert '@implementation '+scene['UISceneDelegateClassName'] in main
ET.parse(src/(info['UILaunchStoryboardName']+'.storyboard'))
privacy=plistlib.loads((src/'PrivacyInfo.xcprivacy').read_bytes())
assert privacy['NSPrivacyTracking'] is False
fields={d['NSPrivacyCollectedDataType'] for d in privacy['NSPrivacyCollectedDataTypes']}
assert {'NSPrivacyCollectedDataTypeUserID','NSPrivacyCollectedDataTypeGameplayContent'}<=fields
for f in (src/'Assets.xcassets').rglob('Contents.json'):
    for asset in json.loads(f.read_bytes()).get('images',[]):
        png=(f.parent / asset['filename']).read_bytes()
        assert png[:8]==b'\x89PNG\r\n\x1a\n'
        if f.parent.suffix=='.appiconset':
            assert struct.unpack('>II',png[16:24])==(1024,1024) and png[25]==2
for name in ('index.html','world.html','race.html','kit925.css','night.js','kit925.js','guest.js','pwa.js'):
    assert (web/name).is_file(), name
for page in web.glob('*.html'):
    assert '@"/'+page.name+'"' in handler, page
    page_text=page.read_text()
    assert 'Content-Security-Policy' in page_text and 'unsafe-eval' not in page_text, page
    for path in re.findall(r'<(?:script|link|img)\s[^>]*?(?:src|href)=["\']([^"\']+)',page_text):
        if path.startswith(('data:', '#')): continue
        assert '://' not in path, (page, path)
        assert (web/path.split('?')[0]).is_file(), (page,path)
for f in web.rglob('*'):
    assert not f.is_symlink(), f
    if not f.is_file(): continue
    name=f.relative_to(web).as_posix()
    assert re.fullmatch(r'[A-Za-z0-9_./+-]+',name) and not any(x.startswith('.') for x in Path(name).parts), name
    assert '@"'+f.suffix.lower()[1:]+'":' in handler, name
for f in ('index.ts','r93.ts'):
    cloud = web.parent/'cloud'/f
    if cloud.exists(): assert "'nightpass://localhost'" in cloud.read_text()
assert 'nightpass://localhost' in handler and 'contentWorld:WKContentWorld.pageWorld' in main
assert 'forMainFrameOnly:YES' in main and 'message.frameInfo.isMainFrame' in handler
for op in ('recovery','reset','delete','unshare','login','register','start','finish','save','state'):
    assert '@"'+op+'"' in handler
base_url=re.search(r'NPGateway = @"([^"]+)"',handler).group(1)
assert base_url in bridge and base_url in (web/'guest.js').read_text()
for entry in ('np99-account','np99-guest'):
    assert '@"'+entry+'"' in handler
    for f in ('guest.js','kit925.js'):
        assert entry+'/' in (web/f).read_text(), ('Run R99/build.py to sync the R99 service paths',f,entry)
if len(sys.argv)>1:
    bundle=Path(sys.argv[1])
    assert (bundle/'PrivacyInfo.xcprivacy').is_file() and (bundle/'host.js').is_file()
    for file in web.rglob('*'):
        if file.is_file():assert (bundle/'web'/file.relative_to(web)).read_bytes()==file.read_bytes(),file
print('PASS iOS project / metadata / native route list / local resources',sum(f.is_file() for f in web.rglob('*')))
