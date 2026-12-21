const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const html=read('index.html'),manifest=JSON.parse(read('manifest.webmanifest')),sw=read('sw.js'),pwa=read('pwa.js');

assert.match(html,/rel="manifest" href="\.\/manifest\.webmanifest"/);
assert.match(html,/apple-touch-icon/);
const guestOrigin=new URL(read('guest.js').match(/https:\/\/[\w.-]+\.supabase\.co\//)[0]).origin;
for(const file of ['index.html','race.html','world.html']){
 const page=read(file),policy=page.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
 const allowed=policy.match(/connect-src\s+([^;]+)/)[1].trim().split(/\s+/);
 assert(allowed.every(url=>["'self'",'stun:',guestOrigin].includes(url)),file);
 if(file!=='index.html')assert(allowed.includes(guestOrigin),file);
 assert.match(page,/name="referrer" content="no-referrer"/);
 assert.doesNotMatch(page,/<script[^>]*src="https?:/i);
}
assert.match(html,/R92\.5/);
assert.match(html,/id="modules925"[^>]+href="\.\/kit925\.js\?v=92\.5"/);
assert.match(html,/id="skin925"[^>]+href="\.\/kit925\.css\?v=92\.5"/);
for(const [bundle,a,b] of [['kit925.js','tandem.js','start.js'],['kit925.css','screens.css','tandem.css']]){
 const data=read(bundle);
 assert(data.includes(read(a))&&data.includes(read(b)));
 assert(data.indexOf(read(a))<data.indexOf(read(b)));
}
assert.equal(manifest.start_url,'./?source=pwa');
assert.equal(manifest.scope,'./');
assert.equal(manifest.display,'standalone');
assert.equal(manifest.orientation,'landscape');
assert(manifest.icons.some(icon=>icon.sizes==='192x192'&&icon.purpose==='any'));
assert(manifest.icons.some(icon=>icon.sizes==='512x512'&&icon.purpose==='maskable'));
for(const icon of manifest.icons)assert(fs.existsSync(path.join(root,icon.src)));
assert.match(sw,/request\.mode==='navigate'/);
for(const asset of ['logo.webp','np80/cg07.webp','np80/','sho','ting'])assert(sw.includes(asset),asset);
assert.match(sw,/currentCache\('\.\/index\.html'\)/);
assert.match(sw,/caches\.match\(key,\{cacheName:SHELL\}\)/);
assert.match(sw,/caches\.match\(key,\{cacheName:RUNTIME\}\)/);
assert.match(sw,/url\.origin!==location\.origin/);
assert.doesNotMatch(sw+pwa,/matchmaking|leaderboard|fetch\([^)]*(invite|room)/i);
assert.match(pwa,/updateViaCache:'none'/);
assert.match(pwa,/version:'92\.5'/);
assert.match(pwa,/register\('\.\/sw\.js\?v=92\.5'/);
assert.doesNotMatch(pwa,/location\.reload/);
console.log('PASS: install manifest, safe update, landscape icons and offline shell');
