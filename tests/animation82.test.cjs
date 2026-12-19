const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const Acting82 = vm.runInNewContext(fs.readFileSync(path.join(root,'acting82.js'),'utf8') + '\nActing82');

function fixture() {
  const styles = new Map(), faces = new Set(), images = [];
  const ownerDocument = {
    head:{appendChild(el){styles.set(el.id,el.textContent)}},
    getElementById:id=>styles.get(id),
    createElement:()=>({}),
    createElementNS(ns,tag) {
      assert.equal(tag,'svg');
      return {setAttribute(key,value){this[key]=value},remove(){faces.delete(this)}};
    }
  };
  const actors = {ownerDocument,querySelectorAll:()=>images};
  function portrait(src,complete=true) {
    const listeners = new Map();
    const image = {
      src,complete,naturalWidth:540,naturalHeight:800,ownerDocument,listeners,
      addEventListener(type,fn){assert.ok(!listeners.has(type));listeners.set(type,fn)},
      removeEventListener(type,fn){assert.equal(listeners.get(type),fn);listeners.delete(type)},
      after(el){faces.add(el)}
    };
    images.push(image);
    return image;
  }
  return {actors,portrait,images,styles,faces};
}

test('All five poses and the matching hero have calibrated lips; closed eyes stay closed',()=>{
  const {actors,portrait,styles,faces} = fixture();
  const idList = fs.readdirSync(path.join(root,'assets/np80/dialogue'));
  for (const id of idList) {
    for (const mood of ['angry','serious','smile','worry','blink']) {
      const asset = 'assets/np85/mood/'+id+'-'+mood+'.webp';
      assert.ok(fs.existsSync(path.join(root,asset)),asset);
      portrait('./'+asset+'?v=85');
    }
    portrait('./assets/np80/dialogue/'+id+'/hero.webp');
  }
  Acting82.bind(actors,false);
  assert.equal(faces.size,6*idList.length);
  for (const [i,svg] of [...faces].entries()) {
    assert.equal(svg.viewBox,'0 0 675 1000');
    assert.equal(svg.preserveAspectRatio,'xMidYMin meet');
    assert.equal(svg['aria-hidden'],'true');
    assert.match(svg.innerHTML,/class="lip82"/);
    assert.equal(svg.innerHTML.includes('class="lid82"'),i%6!==4);
    assert.doesNotMatch(svg.innerHTML,/NaN|undefined/);
  }
  assert.equal(styles.size,1);
  assert.match(styles.get('acting82'),/\.s80actors\.talking82 \.s80person\.speaking \.lip82/);
  assert.match(styles.get('acting82'),/\.s80person\.flip \.face82/);
  Acting82.stop(actors);
  assert.equal(faces.size,0);
});

test('A reverse shot reuses its overlay, handles a late load and releases listeners on exit',()=>{
  const {actors,portrait,images,faces} = fixture();
  const person=portrait('assets/np85/mood/ting-smile.webp',false);
  Acting82.bind(actors,false);
  assert.equal(faces.size,0);
  person.listeners.get('load')();
  const first = [...faces][0];
  assert.ok(first);
  Acting82.bind(actors,false);
  assert.ok(faces.has(first));
  person.src = 'assets/np85/mood/ting-worry.webp';
  person.complete = true;
  Acting82.bind(actors,false);
  assert.equal(faces.size,1);
  assert.ok(!faces.has(first));
  person.listeners.get('error')();
  assert.equal(faces.size,0);
  images.pop();
  Acting82.bind(actors,false);
  assert.equal(person.listeners.size,0);
  const next = portrait('assets/np80/dialogue/sho/hero.webp');
  Acting82.bind(actors,false);
  assert.equal(faces.size,1);
  Acting82.bind(actors,true);
  assert.equal(faces.size,0);
  assert.equal(next.listeners.size,0);
  Acting82.stop(actors);
});

test('Static gallery shots, alternate costumes and missing files cannot inherit a face',()=>{
  const {actors,portrait,faces} = fixture();
  portrait('assets/np80/dialogue/sho/alt.webp');
  portrait('assets/np80/ting/hero.webp');
  portrait('assets/np85/mood/sho-unknown.webp');
  portrait('assets/np85/mood/unknown-serious.webp');
  portrait('assets/np85/mood/ting-worry.webp').naturalHeight=0;
  Acting82.bind(actors,false);
  assert.equal(faces.size,0);
  Acting82.stop(actors);
});
