const {test}=require('node:test');
const assert=require('node:assert/strict');
const read=name=>require('node:fs').readFileSync(require('node:path').resolve(__dirname,'..',name),'utf8');
const src=read('night.js');
function part(a,b){
 const start=src.indexOf(a),end=src.indexOf(b,start);
 assert(start>=0&&end>start,a);
 return src.slice(start,end)
}
// Exercise the shipped price formula, part catalogue, garage normalizer,
// quote actions, history and commit. Stand in only for screen and I/O calls.
const setup=new Function('cash','goals','cars',read('garage-book.js')+';const work603=NightGarage603;'+
 'const '+part('Ai=[["engine"', ';for(const[A,e]of XA.entries())')+';'+
 part('function J9(A)','function Eh(A,e)')+
 part('const z5=[2,2,2,2,2,0]','function Ih(A,e,t)')+
 part('function g3(A={})','function ei(')+part('function U3(A={})','function Mo(')+
 part('function fitValue66(','function confirm603(')+
 part('function Xi(A){','function Np(')+part('function he(A)','function rt(')+
 part('function kB(draft=z0)','function e9(A)')+`
 const p0=[['T24'],['T24 S'],['R32']],X6=id=>id===0,ho=[0,1],rules603=[],eA=String;
 const OA={crew:0,cash,cars,c26:{goals},garage:z3({})};
 const z0=z3(OA.garage),UA={},state={writes:0,stale:false},Sound={fx(){},stopRev(){}};
 const F5=()=>state.writes++,i6=()=>{},ie=()=>{},Wi=()=>state.stale,SB=()=>state.reload=true;
 const i0=name=>name,i2=i0,L9=()=>({grip:10,brakes:12}),im=a=>state.last=a,Et=a=>state.notice=a;
 let q0="",t3="club",e0="garage";
 const v5=()=>{q0="";UA.innerHTML=""},P2=v5;
 return {OA,z0,UA,state,N2,proposal66,kB,open:openWork66,click:actWork66}
`);
const copy=a=>JSON.parse(JSON.stringify(a));

test('Dry and wet proposals use only the current car and slot, preserving all other edits',()=>{
 const w=setup(8000,[0],[0,1]),s=w.z0;
 s.slots[0]=1;
 s.bank[0][0].tune={gears:1};
 s.bank[1][0].tune={engine:2};
 const tune={engine:1,tyres:0,gears:2,brakes:0,geo15:[3,2,2,2,2,0],p25:[1,0,1]};
 w.N2(s).tune=tune;
 w.N2(s).look.paint=0xb60000;
 const saved=copy(w.OA),draft=copy(s);
 w.open();
 const dry=w.proposal66(false),wet=w.proposal66(true);
 assert.equal(dry.total,360+720+360+720+180+680+620+300+1080);
 assert.deepEqual(s,draft);
 assert.deepEqual(dry.tune,{...tune,tyres:1,brakes:2});
 assert.deepEqual(wet.tune,{...tune,tyres:2,brakes:1});
 w.click('fitWet');
 assert.deepEqual(w.N2(s).tune,wet.tune);
 assert.equal(s.rain,true);
 assert.deepEqual(s.bank[0][0],draft.bank[0][0]);
 assert.deepEqual(s.bank[1],draft.bank[1]);
 assert.equal(w.kB(),wet.total);
 w.open();w.click('fitTest');
 assert.equal(w.state.last,'test');
 assert.deepEqual(w.OA,saved);
 assert.equal(w.state.writes,0)
});

test('The exact rounded invoice covers edited A/B slots of all owned cars and commits once',()=>{
 const w=setup(500,[3],[0,1]),s=w.z0;
 for(const [id,slot] of [[0,0],[0,1],[1,1]])s.bank[id][slot].tune={geo15:[1,2,2,2,2,0]};
 s.bank[2][1].tune={engine:2};
 w.open();assert.equal(w.kB(),475);
 assert.match(w.UA.innerHTML,/已減 12%/);
 assert.match(w.UA.innerHTML,/餘額<b>25 CR/);
 assert.match(w.UA.innerHTML,/158 CR/);
 w.click('fitNext');assert.match(w.UA.innerHTML,/159 CR/);
 w.click('fitNext');assert.match(w.UA.innerHTML,/T24 S · B/);
 w.click('fitApply');w.click('fitApply');
 assert.equal(w.OA.cash,25);assert.equal(w.state.writes,1);
 const r=w.OA.history603.cars;
 assert.deepEqual(r[0].log.map(e=>[e.slot,e.cost]),[[1,159],[0,158]]);
 assert.equal(r[1].spent,158);
 assert.equal(r[2],undefined);
 assert.equal(w.OA.garage.bank[2][1].tune.engine,0)
});

test('Insufficient budget shows the exact gap and permits testing or dropping one job',()=>{
 const w=setup(720,[0],[0]),s=w.z0,saved=copy(w.OA);
 s.bank[0][0].tune={engine:2};
 s.bank[0][1].tune={tyres:2};
 w.open();assert.match(w.UA.innerHTML,/尚欠<b>720 CR/);
 assert.match(w.UA.innerHTML,/data-a="fitApply" disabled/);
 w.click('fitApply');assert.deepEqual(w.OA,saved);
 w.click('fitPrev');w.click('fitUndo');
 assert.equal(s.bank[0][0].tune.engine,2);
 assert.equal(s.bank[0][1].tune.tyres,0);
 assert.deepEqual(w.OA,saved);
 assert.match(w.UA.innerHTML,/餘額<b>0 CR/);
 w.click('fitApply');
 assert.equal(w.OA.cash,0);assert.equal(w.OA.history603.cars[0].mods,1)
});

test('Read-only views, unowned cars, cancelled quotes and changes in another tab never spend',()=>{
 const w=setup(8000,[0],[0]),saved=copy(w.OA);
 w.z0.car=1;w.open();assert.match(w.state.notice,/未購入/);
 w.z0.car=0;w.N2(w.z0).tune={brakes:1};
 w.open();w.click('fitBack');w.click('fitApply');
 assert.equal(w.kB(),360);assert.deepEqual(w.OA,saved);
 w.open();w.state.stale=true;w.click('fitApply');
 assert.equal(w.state.reload,true);assert.equal(w.state.writes,0);
 assert.deepEqual(w.OA,saved);
 assert.ok(src.includes('case"equip":if(t3==="club"){openWork66();break}confirm603();break;'))
});

test('Plate whitespace is free and paint, rims and plate changes share one body fee',()=>{
 const w=setup(300,[0],[0]);
 w.N2(w.OA.garage).look.plate='HK 123';
 const look=w.N2(w.z0).look;
 look.plate='HK 123 ';
 assert.equal(w.kB(),0);
 look.plate='AB 123';look.paint=0;look.rims=1;
 w.open();
 for(const item of ['車漆','輪圈','車牌','HK 123','AB 123'])assert.ok(w.UA.innerHTML.includes(item));
 assert.equal(w.kB(),300);w.click('fitApply');
 const {spent,log}=w.OA.history603.cars[0];
 assert.equal(spent,300);assert.equal(log.length,1);
 assert.equal(log[0].mask,(1<<6)|(1<<8)|(1<<11));
 assert(!JSON.stringify(log).includes('AB 123'))
});
