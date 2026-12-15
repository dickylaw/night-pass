const ART={"classics":"./assets/classics.webp?v=7.0","compare":"./assets/compare.webp?v=7.0","frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","model0":"./assets/model0.webp?v=7.0","model1":"./assets/model1.webp?v=7.0","model2":"./assets/model2.webp?v=7.0","model3":"./assets/model3.webp?v=7.0","model4":"./assets/model4.webp?v=7.0","model5":"./assets/model5.webp?v=7.0","model6":"./assets/model6.webp?v=7.0","model7":"./assets/model7.webp?v=7.0","model8":"./assets/model8.webp?v=7.0","model9":"./assets/model9.webp?v=7.0","race":"./assets/race.ttf","rival0":"./assets/rival0.webp?v=7.0","rival1":"./assets/rival1.webp?v=7.0","rival2":"./assets/rival2.webp?v=7.0","rival3":"./assets/rival3.webp?v=7.0","rival4":"./assets/rival4.webp?v=7.0","rival5":"./assets/rival5.webp?v=7.0","rival6":"./assets/rival6.webp?v=7.0","rival7":"./assets/rival7.webp?v=7.0","rival8":"./assets/rival8.webp?v=7.0","rival9":"./assets/rival9.webp?v=7.0","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp","workshop":"./assets/workshop.webp"};
(()=>{var{sin:lp,cos:cp,floor:Su,min:wu,max:mc,abs:Ha}=Math,Mu=new Path2D("M0-17 12 12 0 7-12 12Z");function op(n,e,t=0){let i=mc(0,wu(n.length-2,Su(.5*e))),s=.5*e-i,r=n[i],o=n[i+1],a=r.dir+s*(o.dir-r.dir);return{x:r.x+s*(o.x-r.x)+cp(a)*t,z:r.z+s*(o.z-r.z)+lp(a)*t,t:a}}var ap=new WeakMap;function Y2(n){let e=ap.get(n);if(!e){let t=n.createLinearGradient(120,0,120,280);t.addColorStop(0,"#dce9f472"),t.addColorStop(.51,"#f5fbff"),t.addColorStop(.772,"#f8fdff"),t.addColorStop(.78,"#ffffff76"),t.addColorStop(1,"#b6c4cb1a");let i=n.createRadialGradient(120,209,8,120,209,33);i.addColorStop(0,"#ff44268a"),i.addColorStop(1,"#ff361000");let s=n.createLinearGradient(0,-17,0,12);s.addColorStop(0,"#ffa157"),s.addColorStop(.64,"#ff3620"),s.addColorStop(1,"#fd120d"),e={road:t,arrow:s,halo:i},ap.set(n,e)}return e}function hp(n,e,t){let i=n.getContext("2d"),{p:s,bot:r}=t,o=e.points;i.save(),i.clearRect(0,0,n.width,n.height),i.scale(n.width/240,n.height/280);let{road:a,arrow:l,halo:c}=Y2(i),f=s.s,h=op(o,f),d=cp(h.t),m=lp(h.t),p=N=>(N.x-h.x)*d+(N.z-h.z)*m,v=N=>(N.z-h.z)*d-(N.x-h.x)*m,g=wu(e.length,f+235),u=mc(0,Su((f-52)/2)),b=wu(Su(g/2),o.length-1),_=N=>120+1.34*N/(1+.0073*Ha(N)),y=N=>209+1.3*N/(1+.00185*Ha(N)),D=(N,w)=>{i.lineWidth=N,i.strokeStyle=w,i.stroke()};i.lineJoin="round",i.lineCap="round",i.beginPath();for(let N=u-u%2;N<=b;N+=2){let w=o[N];i.lineTo(_(p(w)),y(v(w)))}i.lineTo(_(p(o[b])),y(v(o[b]))),D(18,"#06111e91"),D(10,a),i.lineCap="butt";for(let N=u+4-u%4;N<=b-2;N+=4){let w=o[N];if(Ha(w.k)<.012||N*2-f>170||N*2<f+7)continue;let F=o[N+2],P=_(p(w)),L=y(v(w)),C=_(p(F)),S=y(v(F)),R=(w.k>0?-1:1)*8/mc(.01,Math.hypot(S-L,C-P)),B=(L-S)*R,W=(C-P)*R;i.beginPath(),i.moveTo(P+B,L+W),i.lineTo(C+B,S+W),D(4,"#ff6f44")}if(e.length-f<215){let N=o[o.length-1];i.save(),i.translate(_(p(N)),y(v(N))),i.rotate(N.dir-h.t),i.fillStyle="#04111e",i.fillRect(-19,-7,38,14),i.fillStyle="white";for(let w=0;w<6;w++)i.fillRect(w*6-18,w%2*6-6,6,6);i.restore()}if(i.fillStyle=c,i.fillRect(64,161,112,103),r&&Ha(r.s-f)<180){let N=op(o,r.s,r.x),w=_(p(N)),F=y(v(N));if(F<=272&&F>=7){let P=w-120-1.34*s.x,L=F-209,C=24.5,S=Math.sqrt(mc(0,C*C-L*L)),R=r.x>=s.x?1:-1,B=Ha(P)<S?120+1.34*s.x+R*S:w;i.beginPath(),i.arc(B,F,9,0,7),D(5,"#16232f"),i.fillStyle="#ffca56",i.fill()}}i.translate(120+1.34*s.x,209),i.rotate(s.yaw),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#061322aa",i.stroke(Mu),i.fillStyle=l,i.fill(Mu),i.lineWidth=2.7,i.strokeStyle="#fff",i.stroke(Mu),i.restore()}var Bo=[{name:"\u539F\u88DD",accent:12830668},{name:"\u6731\u7D05",accent:16730943,trim:10688806,seat:3481383,dash:3743527,dial:16750971},{name:"\u51B0\u85CD",accent:6608639,trim:1990811,seat:1650246,dash:1848395,dial:8448767},{name:"\u7425\u73C0",accent:16237953,trim:11429943,seat:6832687,dash:4797741,dial:16764281},{name:"\u677E\u7DA0",accent:5369024,trim:1275233,seat:1259572,dash:1651248,dial:7929802},{name:"\u9226\u7070",accent:14147295,trim:6449521,seat:2633012,dash:2303536,dial:14938879}],hr=n=>n?.trim?Bo[n.trim]:void 0;var ii=(n,e,t)=>Math.max(e,Math.min(t,n)),Ci=n=>ii(n,0,1),Oo=(n,e,t)=>n+(e-n)*t,gi=n=>(1-Math.cos(Math.PI*Ci(n)))*.5,fr=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),{abs:Cn,min:Yn,max:Ln,sign:qa,sin:Cu,cos:mp,sqrt:Vo,PI:Z2}=Math,Bi=2,fp=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]},{length:3200,bends:[[46,148,-52],[164,286,48],[302,396,-22],[414,520,73],[552,682,-76],[702,792,-7],[806,912,-63],[936,1050,60],[1076,1166,-14],[1186,1296,78],[1310,1446,-75],[1476,1600,4],[1740,1842,-54],[1860,1948,34],[1962,2050,-22],[2076,2166,76],[2186,2312,-78],[2344,2476,74],[2496,2616,-70],[2654,2794,76],[2822,2926,-23],[2956,3032,36],[3048,3140,0]],profile:[[0,-2,5.35],[170,-6.2,4.55],[364,-5.8,4.4],[604,-9,4.35],[876,-7,4.55],[1090,-5.7,4.4],[1360,-8.9,4.4],[1590,-2.3,5.05],[1760,-3.4,4.9],[1960,-6.8,4.45],[2120,-8.5,4.3],[2360,-6,4.4],[2530,-7.4,4.35],[2720,-8.8,4.45],[2930,-4.7,4.5],[3200,-1.6,5.4]]},{length:3800,bends:[[74,218,24],[286,490,-40],[534,722,52],[746,870,-26],[922,1050,45],[1068,1214,-70],[1252,1384,6],[1450,1652,-36],[1730,1932,46],[1962,2100,-24],[2120,2228,66],[2254,2396,-64],[2428,2554,17],[2592,2754,-49],[2836,3004,8],[3260,3376,75],[3394,3516,-61],[3534,3650,35],[3670,3750,0]],profile:[[0,-.5,5.5],[344,-2.7,5],[632,1.4,5.15],[856,4.2,4.8],[1110,1.7,4.5],[1310,-3.6,4.7],[1630,-1.1,5.15],[1920,2.8,5],[2100,4.4,4.75],[2280,-1.6,4.45],[2560,-4.2,4.8],[2760,1.3,4.95],[3020,.8,5.2],[3240,-2,5.15],[3454,-2.3,4.5],[3620,1.7,4.65],[3800,-.8,5.45]]}];function Hr(n=0,e=!1){let{length:t,bends:i,profile:s}=fp[n]||fp[0],r=0,o=new Float64Array(t/Bi+1);for(let[p,v,g]of i){let u=Bi*Math.round((v-p)*.205/Bi),b=(g-r)*Z2/(180*(v-p-u));for(let _=p;_<v;_+=Bi)o[_/Bi]=b*gi(Yn(_-p,v-_)/u);r=g}let a=0,l=0,c=0,f=0,h=0,d=0,m=[];for(let p=0;p<o.length;p++){let v=e?o.length-1-p:p,g=v*Bi,u=e?-o[v]:o[v],b=1;for(;s[b][0]<g;)b++;let _=s[b-1],y=s[b],D=gi((g-_[0])/(y[0]-_[0])),N=Oo(_[1],y[1],D)*(e?-.01:.01),w=Oo(_[2],y[2],D);if(p){let F=(u+h)*Bi*.5,P=(N+d)*.5,L=Bi/Vo(1+P*P);a+=Cu(f+F*.5)*L,c-=mp(f+F*.5)*L,l+=P*L,f+=F}m.push({x:a,y:l,z:c,w,k:u}),h=u,d=N}return{length:t,points:m}}var xc=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95},{top:145,power:5.6,grip:11.36,agility:1.23},{top:181,power:5.47,grip:9.93,agility:.9},{top:149,power:5.49,grip:11.09,agility:1.15},{top:179,power:5.36,grip:10.23,agility:1.01},{top:159,power:5.86,grip:10.49,agility:.97},{top:153,power:5.18,grip:11.43,agility:1.18},{top:157,power:5.59,grip:11.02,agility:1.08}];function J2(n){let e=t=>t===2?2:t===1?1:0;return{engine:e(n?.engine),tyres:e(n?.tyres),gears:e(n?.gears),brakes:e(n?.brakes)}}function vc(n,e,t){let i=xc[n]||xc[0],{engine:s,tyres:r,gears:o,brakes:a}=J2(e),l=[1,.89,1.1][o],c=(t?[1,.89,1.16]:[1,1.105,.95])[r],f=(t?[1,.94,1.08]:[1,1.04,.97])[r],h=(t?[1,1.1,1.04]:[1,1.095,1.19])[a],d=n===7&&t;return{top:i.top/3.6*(t?.975:1)*l*[1,1.01,1.075][s],power:i.power*(e===2?1.115:1)*(t&&!d?.965:1)*[1,1.092,1.17][s]*[1,1.145,.9][o],grip:i.grip*(e===1?1.095:1)*(d?.873:t?.79:1)*c,agility:i.agility*(e===1?1.045:1)*(t?.944:1)*f,brakes:(t?9.5:11.5)*h*Vo(c),ratio:l,engine:s,compact:n===3,mid:n===4?.36:n===3?-.065:0,model:Number.isInteger(n)&&xc[n]?n:0}}function Ru(n=0,e=0,t=!1){let{top:i,power:s,grip:r,brakes:o,agility:a}=vc(n,e,t);return{top:i*3.6,power:s,grip:r,brakes:o,agility:a}}function gp(n,e=!1,t=0,i=0){let s=vc(t,i,e);return Math.round(3.6*Yn(s.top,Vo(s.grip*.91/Ln(1e-5,Cn(n)))))}function Tu(n,e){let t=ii(e/Bi,0,n.points.length-1),i=Yn(t|0,n.points.length-2),s=n.points[i],r=n.points[i+1];return{k:Oo(s.k,r.k,t-i),w:Oo(s.w,r.w,t-i),grade:(r.y-s.y)/Bi}}function up(n,e){return{x:n,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0,boost:0}}var $2=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16},{limit:205,grip:.949,power:1,brake:10.6,delay:.065,apex:1.24}];function K2(n,e,t,i){let s=$2[t],r=e.spec,o=n.points,a=o.length,l=new Float32Array(a),c=new Float32Array(a),f=s.brake*(i?.82:1),h=Yn(s.limit/3.6,r.top);for(let d=a-1;d>=0;d--){let m=o[d],p=Cn(m.k),v=Vo(r.grip*s.grip/Ln(1e-5,p)),g=d===a-1?h:Vo(l[d+1]**2+2*Bi*f);l[d]=Yn(h,v,g);let u=ii(m.k*82,-1,1),b=ii(o[Yn(a-1,d+26)].k*82,-1,1);c[d]=(u*1.12-b*.82)*s.apex}return{pace:s,speeds:l,lines:c,side:1}}function dp(n,e){let t=ii(e/Bi,0,n.length-1),i=Yn(t|0,n.length-2);return Oo(n[i],n[i+1],t-i)}function pp(n,e,t,i,s){let{pace:r,speeds:o,lines:a}=n,{v:l,s:c,x:f}=e,h=t?t.s-c:1/0,d=dp(o,c+1.8+l*.11),m=dp(a,c+l*.32+1)+Cu(c*.023)*.12,p=t?Ln(17,(l-t.v)*2+10):0;if(h>p||h<-12)n.side=0;else{(!n.side||h>6&&t.x*n.side>1.2)&&(n.side=Cn(t.x)>.6?-qa(t.x):qa(f-t.x)||1),Cn(h)<4.6&&Cn(f-t.x)>1.65&&(n.side=qa(f-t.x));let D=1-gi((Cn(h)-6)/((h>0?p:12)-6)),N=n.side*Ln(1.93,t.x*n.side+2.38);m=Oo(m,N,D)}m=ii(m,1.57-i.w,i.w-1.57);let v=m-f,g=i.k*l*l/e.spec.grip,u=ii(g+v*.51-e.lateral*.055,-1,1),b=d-l,_=ii(.64+b*.7,0,1)*r.power,y=ii(-b*.57,0,1);return h>0&&h<9&&Cn(f-t.x)<2.1&&l>t.v+.5&&(_=0,y=Ln(y,Ci((l-t.v)*.3-(h-4.5)*.1))),{steer:u,throttle:s<r.delay?0:_,brake:y,hand:!1}}function j2(n,e,t){let{model:i,engine:s}=n.spec;if(i===6||i===7){let o=i===6,a=s===2,l=s===1,c=n.rpm,f=o?.55*gi((c-2050)/1700)+.45*gi((c-4090)/1700):gi((c-1950)/2400),h=l?10:a?3.8:6.3;n.boost=fr(n.boost,f*e,e>.5?h:6,t);let d=l?.046:a?.22:.116,m=1-d+d*n.boost;return o?m*(1+.36*n.boost*gi((n.v-10)/13)):m*(1+.23*(1-gi((n.v-5)/14)))}s===2&&(n.boost=fr(n.boost,e*gi((n.v-7)/15),e>.5?3.9:5.2,t));let r=s===2?.74+.26*n.boost:1;return i===9?r*(.882+.214*gi((n.rpm-5250)/1050)):r}function gc(n,e,t,i,s,r,o){let a=n.spec,l=a.model,c=ii(+e.steer||0,-1,1),f=Ci(+e.brake||0),h=Ci(+e.throttle||0)*(1-f);n.throttle=h,n.steer=fr(n.steer,c,a.agility*(o?13:c===0?12:9.4),i),n.hand=fr(n.hand,e.hand?Ci((n.v-3)*.18):0,e.hand?9:5,i),n.brake=Ln(f,n.hand*.95),n.shift=Ln(0,n.shift-i),n.impact=Ln(0,n.impact-i);let d=n.v/a.top,m=j2(n,h,i),p=a.power*h*(n.shift>0?.56:1)*m,v=a.mid&&gi((d-.22)/.39)*(1-gi((d-.76)/.24)),g=p*(1-.47*d-.36*d**2)*(1+a.mid*v),u=.26+.69*d**2+(1-h)*.74,b=a.brakes*f+n.hand*4.4,_=-t.grade*8.25,y=t.k*n.v*n.v/a.grip,D=Yn(Cn(y)**2,4)*.5,N=Cn(n.steer)*.27+Ln(0,Cn(y)-1)*2.4,w=g-u-b+_-D-N;n.v=ii(n.v+w*i,0,a.top*1.016);let F=Ci(n.v/8),P=1+n.hand*.12*Cn(n.steer),L=y/P,C=Cn(L),S=qa(L),R=n.steer*S,B=n.steer-L,W=0,V=0;if(l>=5&&R>0){let Q=gi((C-.22)/.72)*R,_e=Q*gi((h-.28)/.72)*(n.shift>0?.56:1);if(l===5||l===6){let ae=l===5?.125:.031+.045*n.boost;V=S*_e*ae*(s?1.16:1),W=Cn(V)*2.7,B+=V*.81}else if(l===9){let ae=_e*(s?.158:.132);B-=S*ae,V=-S*ae*.27,W=ae*.65}else l===8&&(V=S*Q*.035)}if(r){let Q=Yn(.46,C*.51)*S;B+=Q*(1-Ln(0,R));let _e=Ci(Cn(t.k)*126)*Ci((n.v-7)/9);if(R>0&&B*S>0){let j=Ci((n.x*S+2.7)/5.25);B*=1-_e*(.39+.54*j)}let ae=Ci((Cn(n.x)-(t.w-2.25))/1.15);B*n.x>0&&C<1&&(B*=1-ae*.62)}C>1&&(B-=S*(C-1)*.68);let ee=a.agility*(o?7.8:6.35)*(1-n.hand*.39)*(l===8?1.32:1),z=Yn(n.v*.31,4.25+n.v*.041)*a.agility,se=ii(B,-1.48,1.48)*z;n.lateral=fr(n.lateral,se,ee,i),n.lateral=ii(n.lateral,-n.v*.36,n.v*.36),n.x+=n.lateral*i;let J=l>=5?Ln(0,(C-.86)*1.4):(C-.86)*1.4;n.slip=fr(n.slip,Ci(J+n.hand*.8+f*.08+W)*F,9,i);let te=n.hand*.3*n.steer,De=Math.atan2(n.lateral,Ln(6,n.v))*(1-.71*n.slip)+F*n.steer*(.048+.09*n.slip)+te+V;n.yaw=fr(n.yaw,ii(De,-.53,.53),l===8?19:11,i);let fe=Vo(Ln(0,n.v*n.v-n.lateral*n.lateral));n.distance=i*fe/(1-n.x*t.k),n.s+=n.distance,ng(n,t,i)}function Wa(n){n.impact<=0&&(n.hit++,n.impact=.72)}var Q2=[0,0,0,.235,0,0,.066,0,.191,.17],eg=[0,0,0,.335,0,0,.117,0,.24,.33],tg=[2.19,2.19,2.19,1.96,2.19,2.19,2.12,2.19,2,2.01];function Eu(n,e){return e.w-(.96*mp(n.yaw)+tg[n.spec.model]*Cn(Cu(n.yaw)))}function ng(n,e,t){let i=Eu(n,e),s=qa(n.x);if(Cn(n.x)<=i){Cn(n.x)<Yn(i-.25,e.w-1.65)&&(n.rail=0);return}if(n.rail!==s&&n.v>3){let r=Ci(Cn(n.lateral)*.2);Wa(n),n.v*=1-(.24+.34*r),n.lateral=-s*Yn(1.5,n.v*.18)}else n.lateral=s*Yn(0,n.lateral*s);n.rail=s,n.x=s*i,n.v=Ln(0,n.v-t*Ln(0,n.v-7)*1.12)}function ig(n,e,t,i){let s=Cn(n.s-e.s),r=Cn(n.x-e.x),o=n.s<e.s?n:e,a=o===n?e:n,l=4.52-Q2[o.spec.model]-eg[a.spec.model];if(s>=l||r>3.45)return;let c=Cn(n.yaw-e.yaw)*1.95+Cn(n.yaw+e.yaw)*.4*s,f=1.94+Yn(1.5,c);if(r>=f)return;if(l-s<f-r&&s>l-.82){let u=o,b=a,_=Ln(0,u.v-b.v);_>1.65&&(Wa(u),Wa(b)),u.v=Ln(0,Yn(u.v,b.v+_*.24-.15)),b.v=Yn(b.spec.top*1.016,b.v+_*.26),u.s=Ln(0,b.s-l);return}let h=n.x>e.x?n:e,d=h===n?e:n,m=Eu(h,h===n?t:i),p=Eu(d,d===n?t:i),v=ii((d.x+h.x)*.5,-p+f*.5,m-f*.5);d.x=v-f*.5,h.x=v+f*.5;let g=Ln(0,d.lateral-h.lateral);g>1.85&&(d.impact<=0&&(d.v*=.965),h.impact<=0&&(h.v*=.965),Wa(d),Wa(h)),d.lateral=Yn(d.lateral-g*.58,0),h.lateral=Ln(h.lateral+g*.58,0)}var sg=[0,52,84,114,143,178],rg={5:[0,44,71,98,127,155],6:[0,56,91,124,156,185],7:[0,48,79,106,136,164],8:[0,50,78,106,134,160],9:[0,48,73,101,130,161]};function Au(n,e){n.speed=n.v*3.6;let t=n.spec.model,i=rg[t]||sg,s=n.speed/n.spec.ratio,r=n.gear;n.shift<=0&&(r<5&&s>i[r]&&r++,r>1&&s<i[r-1]*.83&&r--,r!==n.gear&&(n.shift=t===6?.079:.115,n.gear=r));let o=925+n.throttle*1250,a=t===6?7890:t===9?7790:t===7?6960:7310,l=Ln(o,s/i[r]*a+n.throttle*310+n.hand*360);n.rpm=fr(n.rpm,Yn(8250,l),t===6?32:16,e)}function yc(n,{car:e=0,tune:t=0,ai:i=0,rain:s=!1,assist:r=!0,rival:o}={}){let a=ii(i|0,0,4),l=up(a?-1.95:0,vc(e,t,s)),c=Number.isInteger(o)&&xc[o]?o:e===1?0:1,h=a?up(1.95,vc(c,a===4?{engine:2,tyres:s?2:1,brakes:s?1:2}:a===3?1:0,s)):null,d=h?K2(n,h,a,s):null,m={p:l,bot:h,time:0,done:!1,won:!1,step:b,otherTime:u},p=0,v=null;function g(_,y,D,N){return _+y*Ci((n.length-D)/Ln(1e-6,N-D))}function u(){if(!h||!m.done)return null;if(h.finishTime!==null)return h.finishTime;if(v!==null)return v;let _={...h,spec:{...h.spec}},y={...d},D=1/120,N=p;for(;_.s<n.length;){let w=_.s,F=Tu(n,w),P=pp(y,_,null,F,N);if(gc(_,P,F,D,s,!1,!0),Au(_,D),_.s>=n.length)return v=g(N,D,w,_.s),v;N+=D}return null}function b(_,y={}){if(!(_>0)||!Number.isFinite(_)||m.done)return;let D=Math.ceil(_*120),N=_/D;for(let w=0;w<D&&!m.done;w++){let F=Tu(n,l.s),P=l.s;if(h&&h.finishTime===null){let L=Tu(n,h.s),C=h.s,S=pp(d,h,l,L,m.time);gc(h,S,L,N,s,!1,!0),gc(l,y,F,N,s,r,!1),ig(l,h,F,L),Au(h,N),h.s>=n.length&&(h.finishTime=g(m.time,N,C,h.s),h.s=n.length)}else gc(l,y,F,N,s,r,!1);Au(l,N),l.s>=n.length?(l.finishTime=g(m.time,N,P,l.s),l.s=n.length,m.done=!0,m.won=!h||h.finishTime===null||l.finishTime<=h.finishTime,p=m.time+N,h&&h.finishTime>l.finishTime&&(v=h.finishTime,h.finishTime=null),m.time=l.finishTime):m.time+=N}}return m}var on=[["T24","\u7DCB\u7D05","\u5168\u80FD\u8DD1\u8ECA",14942473,"NP 0024","\u5E73\u8861\u51FA\u5F4E\u52A0\u901F\u8207\u9AD8\u901F\u7A69\u5B9A\u6027\u3002"],["T24 S","\u66DC\u9ED1","\u8F15\u91CF\u8DD1\u8ECA",2568002,"NP 0025","\u8F49\u5411\u76F4\u63A5\uFF0C\u9069\u5408\u9023\u7E8C\u5F4E\u3002"],["R32","\u6708\u767D","\u9AD8\u901F\u96D9\u9580",15724524,"NP 0032","\u4E2D\u5F8C\u6BB5\u6709\u529B\uFF0C\u9069\u5408\u9577\u76F4\u8DEF\u3002"],["K16","\u7425\u73C0","\u77ED\u8EF8\u6380\u80CC",15907109,"NP 0016","\u8ECA\u8EAB\u8F15\u5DE7\uFF0C\u6700\u64C5\u9577\u7A84\u5F4E\u3002"],["S30","\u6DF1\u85CD","\u9577\u9014 GT",2119621,"NP 0030","\u9577\u76F4\u8DEF\u5C3E\u901F\u9AD8\uFF0C\u5165\u5F4E\u8981\u65E9\u715E\u8ECA\u3002"],["H16","\u6696\u74F7\u767D","\u8DF3\u71C8\u659C\u80CC",16117211,"NP 0085","\u5F4E\u4E2D\u88DC\u6CB9\uFF0C\u8ECA\u5C3E\u6703\u9010\u6B65\u5E36\u51FA\u3002"],["V13","\u70C8\u6A59","\u96D9\u8F49\u5B50\u8DD1\u8ECA",16738334,"NP 0013","\u96D9\u6E26\u8F2A\u5206\u6BB5\u767C\u529B\uFF0C\u64C5\u9577\u9AD8\u901F\u8DEF\u6BB5\u3002"],["X20","\u9237\u85CD","\u56DB\u9A45\u623F\u8ECA",2510779,"NP 0207","\u8D77\u6B65\u5FEB\uFF0C\u6FD5\u5730\u51FA\u5F4E\u6642\u5C24\u5176\u7A69\u5B9A\u3002"],["M20","\u78A7\u7DA0","\u4E2D\u7F6E\u96D9\u5EA7",432011,"NP 0020","\u8F49\u5411\u53CD\u61C9\u5FEB\uFF0C\u5165\u5F4E\u8F15\u9EDE\u65B9\u5411\u3002"],["F18","\u9752\u6AB8","\u9AD8\u8F49\u6380\u80CC",10143282,"NP 0018","\u9AD8\u8F49\u6709\u529B\uFF0C\u51FA\u5F4E\u592A\u65E9\u8E29\u76E1\u6703\u63A8\u982D\u3002"]],Go=[["FR","3.0 L \u76F4\u516D"],["FR","3.0 L \u76F4\u516D"],["AWD","2.6 L \u76F4\u516D"],["FF","1.6 L \u76F4\u56DB"],["FR","3.0 L \u516D\u7F38"],["FR","1.6 L \u76F4\u56DB"],["FR","1.3 L \u96D9\u8F49\u5B50"],["AWD","2.0 L \u6E26\u8F2A"],["MR","2.0 L \u76F4\u56DB"],["FF","1.8 L \u76F4\u56DB"]],vp=n=>[0,2,6,7].includes(n),ci=[{name:"\u963F\u6D1B",alias:"\u534A\u5C71\u901F\u905E",quote:"\u300C\u4F60\u67B6\u8ECA\u5FEB\u904E\u6211\u3002\u53EF\u60DC\u5462\u5EA6\u5187\u4E5C\u76F4\u8DEF\u3002\u300D",route:3,reverse:!1,day:!1,rain:!1,ai:1,rival:3,limit:154,rivalLook:{paint:16757530,wrap:4,wing:1,kit:1,rims:3,plate:"LOK 16"}},{name:"\u6674\u59D0",alias:"\u77F3\u6FB3\u96E8\u71D5",quote:"\u300C\u5481\u5927\u96E8\uFF0C\u4F60\u4EF2\u7528\u55F0\u5957\u80CE\u5440\uFF1F\u300D",route:1,reverse:!0,day:!1,rain:!0,ai:2,rival:1,limit:139,rivalLook:{paint:1293231,wrap:5,kit:1,wing:2,rims:2,plate:"RAIN 25"}},{name:"\u5353\u4ED4",alias:"\u6668\u5149\u8ECA\u6703",quote:"\u300C\u7B49\u9663\u904E\u5497\u500B\u9AEE\u593E\u5F4E\uFF0C\u4E00\u9F4A\u7747\u65E5\u51FA\u5416\u3002\u300D",route:2,reverse:!1,day:!0,rain:!1,ai:3,rival:2,limit:132,rivalLook:{paint:5387449,wrap:6,kit:1,wing:2,rims:1,plate:"DAWN 32"}},{name:"\u68EE\u54E5",alias:"\u6771\u5CB8\u5FEB\u7DDA",quote:"\u300C\u898B\u5230\u500B\u6D77\uFF0C\u671B\u4E0B\u5012\u5F8C\u93E1\u3002\u5230\u6642\u6211\u5C31\u904E\u4F60\u3002\u300D",route:4,reverse:!1,day:!0,rain:!1,ai:3,rival:4,limit:129,rivalLook:{paint:16733206,wrap:7,kit:1,rims:3,wing:1,plate:"EAST 30"}},{name:"\u963F\u5A77",alias:"\u5FB7\u8A18\u8ECA\u623F",quote:"\u300C\u67B6\u8ECA\u6539\u5230\u5481\uFF0C\u4EF2\u4F7F\u5514\u4F7F\u6211\u8B93\u4F60\u4E09\u79D2\uFF1F\u300D",route:0,reverse:!0,day:!1,rain:!0,ai:4,rival:0,limit:138,rivalLook:{paint:10423586,wrap:8,wing:2,rims:1,kit:1,plate:"TING 24"}},{name:"\u57F9\u53D4",alias:"\u8001\u53CB\u8A18",quote:"\u300C\u7576\u5E74\u6211\u63F8\u5462\u67B6\u8ECA\uFF0C\u4EF2\u672A\u6709\u4F60\u5440\u3002\u300D",route:0,reverse:!1,day:!0,rain:!1,ai:2,rival:5,limit:138,rivalLook:{paint:12067887,wrap:9,wing:0,rims:1,kit:1,plate:"PUI 85"}},{name:"\u963F\u7199",alias:"\u6771\u5CB8\u8F49\u5B50",quote:"\u300C\u6211\u4E00\u64BB\u8ECA\uFF0C\u6210\u689D\u8857\u90FD\u77E5\u6211\u51FA\u5497\u9580\u3002\u300D",route:4,reverse:!0,day:!1,rain:!1,ai:3,rival:6,limit:137,rivalLook:{paint:1385812,wrap:10,wing:2,rims:1,kit:1,plate:"HEI 13"}},{name:"\u5BB6\u742A",alias:"\u96E8\u591C\u5FEB\u8ECA",quote:"\u300C\u807D\u671D\u5148\u505C\u96E8\u558E\u3002\u4E0D\u5982\u4F9D\u5BB6\u8DD1\uFF1F\u300D",route:2,reverse:!0,day:!1,rain:!0,ai:3,rival:7,limit:155,rivalLook:{paint:15198181,wrap:11,wing:0,rims:2,kit:1,plate:"KAY 20"}},{name:"\u963F\u8B19",alias:"\u5C71\u9802\u591C\u66F4",quote:"\u300C\u982D\u5148\u55F0\u500B\u5F4E\uFF0C\u4F60\u65E9\u5497\u5C11\u5C11\u626D\u8EDA\u3002\u300D",route:3,reverse:!0,day:!1,rain:!1,ai:4,rival:8,limit:141,rivalLook:{paint:7022203,wrap:12,wing:0,rims:3,kit:1,plate:"HIM 2"}},{name:"\u5C0F\u55AC",alias:"\u5357\u5340\u9AD8\u8F49",quote:"\u300C\u4F60\u807D\u5230\u6211\u8F49\u6CE2\uFF0C\u5C31\u77E5\u6211\u8FFD\u5230\u569F\u5587\u3002\u300D",route:1,reverse:!1,day:!0,rain:!1,ai:4,rival:9,limit:115,rivalLook:{paint:11193638,wrap:13,wing:2,rims:3,kit:1,plate:"KIU 18"}}],xp=["\u539F\u5EE0","\u8CFD\u8ECA\u7D05","\u73CA\u745A\u6A59","\u7425\u73C0\u9EC3","\u677E\u8449\u7DA0","\u6E56\u6C34\u7DA0","\u51B0\u5DDD\u85CD","\u8CFD\u9053\u85CD","\u7D2B\u7F85\u862D","\u6AFB\u82B1\u7C89","\u73CD\u73E0\u767D","\u9226\u9280","\u66DC\u9ED1"],Pu=[null,15536406,16404753,16235796,946753,771754,6472951,1527772,8010708,16014999,15725291,8752535,1646124],_c=[["engine","\u5F15\u64CE",["\u539F\u88DD","\u9AD8\u8F49 NA","\u6E26\u8F2A"],["\u7DDA\u6027\u8F38\u51FA\uFF0C\u5BB9\u6613\u638C\u63E1\u6CB9\u9580\u3002","\u6CB9\u9580\u53CD\u61C9\u76F4\u63A5\uFF0C\u8D77\u6B65\u8F03\u5FEB\u3002","\u4E2D\u9AD8\u901F\u63A8\u529B\u5F37\uFF0C\u4F4E\u8F49\u6642\u6709\u9072\u6EEF\u3002"]],["tyres","\u8F2A\u80CE",["\u8857\u80CE","\u534A\u71B1\u7194","\u96E8\u80CE"],["\u517C\u9867\u4E7E\u5730\u53CA\u6FD5\u5730\u3002","\u4E7E\u5730\u54AC\u5730\u66F4\u597D\uFF0C\u96E8\u5730\u5BB9\u6613\u6253\u6ED1\u3002","\u96E8\u5730\u6293\u5730\u63D0\u5347\uFF0C\u4E7E\u5730\u7A0D\u5F31\u3002"]],["gears","\u9F52\u6BD4",["\u539F\u88DD","\u5BC6\u9F52","\u758F\u9F52"],["\u517C\u9867\u52A0\u901F\u8207\u5C3E\u901F\u3002","\u51FA\u5F4E\u52A0\u901F\u66F4\u5FEB\uFF0C\u72A7\u7272\u5C3E\u901F\u3002","\u76F4\u8DEF\u6975\u901F\u8F03\u9AD8\uFF0C\u8D77\u6B65\u8F03\u6162\u3002"]],["brakes","\u715E\u8ECA",["\u539F\u88DD","\u904B\u52D5","\u7AF6\u8CFD"],["\u539F\u88DD\u715E\u8ECA\u529B\u5EA6\u3002","\u4E7E\u6FD5\u5730\u8868\u73FE\u5747\u8861\uFF0C\u96E8\u5730\u5236\u52D5\u6700\u5F37\u3002","\u4E7E\u5730\u5236\u52D5\u6700\u5F37\uFF0C\u96E8\u5730\u5B9C\u9078\u904B\u52D5\u3002"]]],og=[["wrap","\u62C9\u82B1",["\u6DE8\u8272","\u96D9\u7DDA","\u78B3\u7E96","\u659C\u7D0B"]],["rims","\u8F2A\u5708",["\u539F\u88DD","\u9285\u516D\u5E45","\u767D\u5BC6\u5E45","\u9ED1\u6DF1\u5507"]],["wing","\u5C3E\u7FFC",["\u539F\u88DD","\u7121\u7FFC","GT \u7FFC"]],["kit","\u5305\u570D",["\u539F\u88DD","\u4E0B\u64FE\u6D41\u5957\u4EF6"]]],Wr=n=>"#"+(n>>>0).toString(16).padStart(6,"0"),ji=(n,e=2)=>Number.isInteger(n)&&n>0&&n<=e?n:0,bc=n=>typeof n=="string"?n.toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/  +/g," ").trimStart().slice(0,8):"";function Ho(n={}){return Object.fromEntries(_c.map(([e])=>[e,ji(n?.[e])]))}function Mc(n){if(typeof n=="number")return ji(n);let e=Object.values(Ho(n)).join("");return e==="0000"?0:"T"+e}function yp(n,e){let t=Mc(n);return typeof t=="number"?["STOCK","GRIP","POWER"][t]:(vp(e)?["BOOST","SPORT","BOOST+"]:["STREET","NA","TURBO"])[n.engine||0]+" \xB7 "+["ROAD","DRY","WET"][n.tyres||0]}function Xa(n={}){let e=n?.paint;return{...Number.isInteger(e)&&e>=0&&e<16777216?{paint:e}:{},...ji(n?.trim,Bo.length-1)?{trim:n.trim}:{},wrap:ji(n?.wrap,ci.length+3),rims:ji(n?.rims,3),wing:ji(n?.wing),kit:ji(n?.kit,1),plate:bc(n?.plate)}}function Sc(n){let e=ji(n.car,on.length-1),t={},i={};for(let s=0;s<on.length;s++)i[s]=ji(n.slots?.[s],1),t[s]=[0,1].map(r=>{let o=n.bank?.[s]?.[r]||(s===e&&r===i[s]?n:{});return{tune:typeof o.tune=="number"?ji(o.tune):Ho(o.tune),look:Xa(o.look)}});return{bank:t,slots:i,car:e,tab:0,rain:!1,focus:"engine"}}var Qi=n=>n.bank[n.car][n.slots[n.car]];function Lu(n,e){for(let i of Object.values(e.bank))for(let s of i)s.look.plate=s.look.plate.trim();let t=Qi(e);Object.assign(n,{car:e.car,bank:e.bank,slots:e.slots,tune:t.tune,look:t.look})}var qr=n=>on[n.car][0]+"  /  "+(n.slots?.[n.car]===1?"B":"A"),Du=n=>[1,2,4].map(e=>'<i class="'+(e&n?"lit":"")+'">\u2605</i>').join(""),Us=(n,e)=>ji(n.badges?.[e],7),Uu=n=>(n&1)+(n>>1&1)+(n>>2&1),ag=n=>("0"+n).slice(-2),Ri=(n,e,t=!1,i="",s="")=>'<button type="button" data-a="'+n+'" class="'+(t?"picked":"")+'" aria-pressed="'+!!t+'" '+(i?'aria-label="'+i+'" ':"")+s+">"+e+"</button>";function Iu(n,e,t){return'<div class="picks">'+e.map((i,s)=>Ri(n+s,i,s===t)).join("")+"</div>"}function _p(n,e,t,i){return'<div class="partRow"><b>'+e+"</b>"+Iu(n,t,i)+"</div>"}function Nu(n,e){return'<div class="divisions">'+["\u8857\u8DD1\u8ECA\u7CFB","\u5C71\u8DEF\u7D93\u5178"].map((t,i)=>Ri(e+i,"<span>"+t+"</span><b>"+(i?"06\u201310":"01\u201305")+"</b>",n===i)).join("")+"</div>"}function lg(n){let e=Math.floor(n.car/5);return'<div class="fleet">'+Nu(e,"fleet")+'<div class="catalogue">'+on.map(([t,i,s],r)=>{if(Math.floor(r/5)!==e)return"";let o=n.bank[r][n.slots[r]],a=r===n.car;return Ri("car"+r,"<em>"+ag(r+1)+'</em><img src="'+ART["model"+r]+'" alt=""><span><strong>'+t+" <sup>"+Go[r][0]+"</sup></strong><small>"+s+'</small></span><i style="--tone:'+Wr(o.look.paint??on[r][3])+'"></i>',a,t+" "+s)}).join("")+"</div></div>"}function cg(n){let e=Qi(n),t=typeof e.tune=="number"&&e.tune>0,i=_c.find(([s])=>s===n.focus)||_c[0];return'<div class="tuneBox">'+_c.map(([s,r,o])=>_p(s,r,s==="engine"&&vp(n.car)?["\u539F\u88DD","\u9748\u654F","\u9AD8\u589E\u58D3"]:o,t?-1:Ho(e.tune)[s])).join("")+'<div class="tipBand"><i></i>'+(t?"\u6CBF\u7528\u820A\u7248"+(e.tune===1?"\u6293\u5730":"\u52D5\u529B")+"\u5957\u88DD\u3002\u9078\u96F6\u4EF6\u5F8C\u6539\u70BA\u7368\u7ACB\u8A2D\u5B9A\u3002":i[3][Ho(e.tune)[i[0]]])+'</div><div class="presets"><b>\u5FEB\u9078</b>'+["\u5C71\u8DEF","\u96E8\u6230","\u9AD8\u901F"].map((s,r)=>Ri("preset"+r,s)).join("")+"</div></div>"}var bp=[{engine:1,tyres:1,gears:1,brakes:2},{engine:1,tyres:2,gears:0,brakes:1},{engine:2,tyres:1,gears:2,brakes:2}];function hg(n,e){let{look:t}=Qi(n),i=t.paint,s=i===void 0?0:Pu.indexOf(i),r=Wr(i??on[n.car][3]),o=ci.findIndex(l=>l.rival===n.car),a=Us(e,o)&1;return'<div class="looks"><div class="paintcap"><b>\u8ECA\u6F06\u3000<span>'+(xp[s]||r.toUpperCase())+"</span></b>"+(a?Ri("team",(t.wrap===o+4?"\u2713 ":"\u5957\u7528")+ci[o].name+"\u6B3E\u5F0F",t.wrap===o+4):"<span>\u8D0F"+ci[o].name+"\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F</span>")+'</div><div class="palette">'+Pu.map((l,c)=>Ri("paint"+c,'<i style="--tone:'+Wr(l??on[n.car][3])+'">'+(c===0?"\u539F":"")+"</i>",s===c,xp[c])).join("")+'<label class="paintMix" aria-label="\u81EA\u8A02\u984F\u8272"><input type="color" value="'+r+'" id="mixPaint" aria-label="\u81EA\u8A02\u984F\u8272"><b>\uFF0B</b></label></div>'+og.map(([l,c,f])=>_p(l,c,f,t[l])).join("")+"</div>"}function Mp(n,e){e?n.paint=Pu[e]:delete n.paint}function fg(n){let{look:e}=Qi(n);return'<div class="plateBox"><div class="plateTop"><div class="tagPlate">'+(e.plate||on[n.car][4])+"</div><em>"+e.plate.length+' / 8</em></div><div class="typePad">'+Array.from("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(t=>Ri("letter"+t,t)).join("")+Ri("plateSpace","\u7A7A\u683C")+Ri("eraseplate","\u6E05\u7A7A")+Ri("eraseOne","\u232B",!1,"\u522A\u9664\u4E00\u500B\u5B57\u5143")+"</div></div>"}function ug(n){let e=Qi(n),t=Ru(n.car,e.tune,n.rain),i=Ru(n.car,0,n.rain);return'<div class="meters">'+[["top","\u6975\u901F",225],["power","\u52A0\u901F",8],["grip","\u6293\u5730",14],["brakes","\u5236\u52D5",16]].map(([s,r,o])=>{let a=t[s],l=a-i[s],c=s==="top"?0:2;return'<div><div class="meterTop"><span>'+r+"</span><b>"+a.toFixed(c)+"</b><small>"+(s==="top"?"km/h":"m/s\xB2")+'</small><em class="'+(l>.001?"more":l<-.001?"less":"")+'">'+(Math.abs(l)<.001?"\u2014":(l>0?"+":"")+l.toFixed(c))+'</em></div><div class="meterLine"><i style="width:'+Math.min(100,100*a/o)+'%"></i><s style="left:'+Math.min(99.3,100*i[s]/o)+'%"></s></div></div>'}).join("")+"</div>"}function Sp(n,e,t){let i=on[n.car],s=n.slots[n.car];return'<div class="shop"><header class="shopHeader"><button data-a="back" class="round" aria-label="\u53D6\u6D88\u4E26\u8FD4\u56DE">'+t.left+'</button><strong>\u5FB7\u8A18\u8ECA\u623F</strong><div class="benches">'+["\u63C0\u8ECA","\u6027\u80FD","\u5916\u89C0","\u8ECA\u724C"].map((r,o)=>Ri("tab"+o,r,n.tab===o)).join("")+'</div><button class="resetCar" data-a="factory">'+t.replay+' \u539F\u88DD</button><button class="commitCar" data-a="equip">'+t.check+' \u5132\u5B58\u4E26\u4F7F\u7528</button></header><div class="bench">'+[lg,cg,hg,fg][n.tab](n,e)+'</div><div class="shopModel"><span class="en">'+i[0]+"</span><div><strong>"+i[2]+"<em>"+Go[n.car][0]+"</em><small>"+Go[n.car][1]+"</small></strong><span>"+i[5]+'</span></div></div><div class="slotBox"><span>\u65B9\u6848</span>'+Iu("slot",["A","B"],s)+'</div><div id="spin" aria-label="\u62D6\u52D5\u8ECA\u8F1B\u65CB\u8F49"></div><div class="inspect">'+Ri("rotateL",t.left,!1,"\u5411\u5DE6\u8F49")+"<span>\u62D6\u52D5\u65CB\u8F49</span>"+Ri("rotateR",t.right,!1,"\u5411\u53F3\u8F49")+'</div><button class="inspectBtn" data-a="inspect">'+t.inspect+' \u8CDE\u8ECA</button><button data-a="revSound" class="listen" aria-label="\u8A66\u807D\u5F15\u64CE\u8072">'+(e.muted?t.muted:t.sound)+'<span>\u8A66\u807D</span><i></i><i></i><i></i><i></i></button><div class="shopBottom"><div class="weatherBench"><div>\u5C0D\u6BD4\u539F\u88DD</div>'+Iu("surface",["\u4E7E\u5730","\u96E8\u5730"],+n.rain)+"</div>"+ug(n)+'<button data-a="test" class="trycar">'+t.duel+" \u8A66\u8ECA</button></div></div>"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ah="174";var Kp=0,b0=1,jp=2;var M0=1,Qp=2,Ss=3,Ws=0,ui=1,_n=2,Zs=0,jr=1,vi=2,S0=3,w0=4,e1=5,vr=100,t1=101,n1=102,i1=103,s1=104,r1=200,o1=201,a1=202,l1=203,Kc=204,jc=205,c1=206,h1=207,f1=208,u1=209,d1=210,p1=211,m1=212,g1=213,x1=214,Eh=0,Ch=1,Rh=2,Qr=3,Ph=4,Ih=5,Lh=6,Dh=7,Uh=0,v1=1,y1=2,Js=0,_1=1,b1=2,M1=3,S1=4,w1=5,T1=6,A1=7;var T0=300,fo=301,uo=302,Nh=303,Fh=304,Dl=306,Li=1e3,xs=1001,la=1002,Jn=1003,E1=1004;var Ul=1005;var Un=1006,kh=1007;var yi=1008;var Wi=1009,A0=1010,E0=1011,ga=1012,zh=1013,Sr=1014,ws=1015,xa=1016,Bh=1017,Oh=1018,po=1020,C0=35902,R0=1021,P0=1022,oi=1023,I0=1024,L0=1025,Kr=1026,eo=1027,D0=1028,Vh=1029,U0=1030,Gh=1031;var Hh=1033,Nl=33776,Fl=33777,kl=33778,zl=33779,Wh=35840,qh=35841,Xh=35842,Yh=35843,Zh=36196,Jh=37492,$h=37496,Kh=37808,jh=37809,Qh=37810,ef=37811,tf=37812,nf=37813,sf=37814,rf=37815,of=37816,af=37817,lf=37818,cf=37819,hf=37820,ff=37821,Bl=36492,uf=36494,df=36495,N0=36283,pf=36284,mf=36285,gf=36286;var nl=2300,Qc=2301,$c=2302,c0=2400,h0=2401,f0=2402;var C1=3200,R1=3201;var F0=0,P1=1,qi="",nn="srgb",to="srgb-linear",il="linear",ln="srgb";var $r=7680;var u0=519,I1=512,L1=513,D1=514,k0=515,U1=516,N1=517,F1=518,k1=519,eh=35044,xf=35048;var z0="300 es",vs=2e3,sl=2001;var qs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fu=Math.PI/180,th=180/Math.PI;function Vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function dg(n,e){return(n%e+e)%e}function ku(n,e,t){return(1-t)*n+t*e}function gs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var it=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],d=i[2],m=i[5],p=i[8],v=s[0],g=s[3],u=s[6],b=s[1],_=s[4],y=s[7],D=s[2],N=s[5],w=s[8];return r[0]=o*v+a*b+l*D,r[3]=o*g+a*_+l*N,r[6]=o*u+a*y+l*w,r[1]=c*v+f*b+h*D,r[4]=c*g+f*_+h*N,r[7]=c*u+f*y+h*w,r[2]=d*v+m*b+p*D,r[5]=d*g+m*_+p*N,r[8]=d*u+m*y+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,d=a*l-f*r,m=c*r-o*l,p=t*h+i*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-f*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(f*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zu.makeScale(e,t)),this}rotate(e){return this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zu=new Ut;function B0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function z1(){let n=ca("canvas");return n.style.display="block",n}var wp={};function wr(n){n in wp||(wp[n]=!0,console.warn(n))}function B1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function O1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function V1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Tp=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ap=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pg(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ln&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ln&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?il:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:e,whitePoint:i,transfer:il,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:i,transfer:ln,toXYZ:Tp,fromXYZ:Ap,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}var Jt=pg();function Gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wo,nh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wo===void 0&&(Wo=ca("canvas")),Wo.width=e.width,Wo.height=e.height;let i=Wo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Wo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gs(t[i]/255)*255):t[i]=Gs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mg=0,ha=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bu(s[o].image)):r.push(Bu(s[o]))}else r=Bu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Bu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gg=0,Qn=class n extends qs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xs,s=xs,r=Un,o=yi,a=oi,l=Wi,c=n.DEFAULT_ANISOTROPY,f=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Vs(),this.name="",this.source=new ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==T0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case xs:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case xs:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=T0;Qn.DEFAULT_ANISOTROPY=1;var jt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],d=l[1],m=l[5],p=l[9],v=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(m+1)/2,D=(u+1)/2,N=(f+d)/4,w=(h+v)/4,F=(p+g)/4;return _>y&&_>D?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=N/i,r=w/i):y>D?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=N/s,r=F/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=w/r,s=F/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(h-v)/b,this.z=(d-f)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this.w=Gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this.w=Gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ih=class extends qs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Qn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ha(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends ih{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},rl=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sh=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],m=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=p,e[t+3]=v;return}if(h!==v||l!==d||c!==m||f!==p){let g=1-a,u=l*d+c*m+f*p+h*v,b=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let D=Math.sqrt(_),N=Math.atan2(D,u*b);g=Math.sin(g*N)/D,a=Math.sin(a*N)/D}let y=a*b;if(l=l*g+d*y,c=c*g+m*y,f=f*g+p*y,h=h*g+v*y,g===1-a){let D=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=D,c*=D,f*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return e[t]=a*p+f*h+l*m-c*d,e[t+1]=l*p+f*d+c*h-a*m,e[t+2]=c*p+f*m+a*d-l*h,e[t+3]=f*p-a*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),h=a(r/2),d=l(i/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*f*h+c*m*p,this._y=c*m*h-d*f*p,this._z=c*f*p+d*m*h,this._w=c*f*h-d*m*p;break;case"YXZ":this._x=d*f*h+c*m*p,this._y=c*m*h-d*f*p,this._z=c*f*p-d*m*h,this._w=c*f*h+d*m*p;break;case"ZXY":this._x=d*f*h-c*m*p,this._y=c*m*h+d*f*p,this._z=c*f*p+d*m*h,this._w=c*f*h-d*m*p;break;case"ZYX":this._x=d*f*h-c*m*p,this._y=c*m*h+d*f*p,this._z=c*f*p-d*m*h,this._w=c*f*h+d*m*p;break;case"YZX":this._x=d*f*h+c*m*p,this._y=c*m*h+d*f*p,this._z=c*f*p-d*m*h,this._w=c*f*h-d*m*p;break;case"XZY":this._x=d*f*h-c*m*p,this._y=c*m*h-d*f*p,this._z=c*f*p+d*m*h,this._w=c*f*h+d*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(f-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ye=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),f=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-r*h,this.z=s+l*h+r*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new ye,Ep=new Xs,yr=class{constructor(e=new ye(1/0,1/0,1/0),t=new ye(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(es.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(es.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=es.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,es):es.fromBufferAttribute(r,o),es.applyMatrix4(e.matrixWorld),this.expandByPoint(es);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wc.copy(i.boundingBox)),wc.applyMatrix4(e.matrixWorld),this.union(wc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,es),es.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),Tc.subVectors(this.max,Ya),qo.subVectors(e.a,Ya),Xo.subVectors(e.b,Ya),Yo.subVectors(e.c,Ya),ur.subVectors(Xo,qo),dr.subVectors(Yo,Xo),Xr.subVectors(qo,Yo);let t=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-Xr.z,Xr.y,ur.z,0,-ur.x,dr.z,0,-dr.x,Xr.z,0,-Xr.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-Xr.y,Xr.x,0];return!Vu(t,qo,Xo,Yo,Tc)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,qo,Xo,Yo,Tc))?!1:(Ac.crossVectors(ur,dr),t=[Ac.x,Ac.y,Ac.z],Vu(t,qo,Xo,Yo,Tc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,es).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(es).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ns=[new ye,new ye,new ye,new ye,new ye,new ye,new ye,new ye],es=new ye,wc=new yr,qo=new ye,Xo=new ye,Yo=new ye,ur=new ye,dr=new ye,Xr=new ye,Ya=new ye,Tc=new ye,Ac=new ye,Yr=new ye;function Vu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yr.fromArray(n,r);let a=s.x*Math.abs(Yr.x)+s.y*Math.abs(Yr.y)+s.z*Math.abs(Yr.z),l=e.dot(Yr),c=t.dot(Yr),f=i.dot(Yr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var xg=new yr,Za=new ye,Gu=new ye,no=class{constructor(e=new ye,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Gu)),this.expandByPoint(Za.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fs=new ye,Hu=new ye,Ec=new ye,pr=new ye,Wu=new ye,Cc=new ye,qu=new ye,ol=class{constructor(e=new ye,t=new ye(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fs.copy(this.origin).addScaledVector(this.direction,t),Fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hu.copy(e).add(t).multiplyScalar(.5),Ec.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Hu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ec),a=pr.dot(this.direction),l=-pr.dot(Ec),c=pr.lengthSq(),f=Math.abs(1-o*o),h,d,m,p;if(f>0)if(h=o*l-a,d=o*a-l,p=r*f,h>=0)if(d>=-p)if(d<=p){let v=1/f;h*=v,d*=v,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hu).addScaledVector(Ec,d),m}intersectSphere(e,t){Fs.subVectors(e.center,this.origin);let i=Fs.dot(this.direction),s=Fs.dot(Fs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),f>=0?(r=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(r=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fs)!==null}intersectTriangle(e,t,i,s,r){Wu.subVectors(t,e),Cc.subVectors(i,e),qu.crossVectors(Wu,Cc);let o=this.direction.dot(qu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);let l=a*this.direction.dot(Cc.crossVectors(pr,Cc));if(l<0)return null;let c=a*this.direction.dot(Wu.cross(pr));if(c<0||l+c>o)return null;let f=-a*pr.dot(qu);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class n{constructor(e,t,i,s,r,o,a,l,c,f,h,d,m,p,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,f,h,d,m,p,v,g)}set(e,t,i,s,r,o,a,l,c,f,h,d,m,p,v,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=d,u[3]=m,u[7]=p,u[11]=v,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Zo.setFromMatrixColumn(e,0).length(),r=1/Zo.setFromMatrixColumn(e,1).length(),o=1/Zo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*f,m=o*h,p=a*f,v=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=m+p*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=p+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*f,m=l*h,p=c*f,v=c*h;t[0]=d+v*a,t[4]=p*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=m*a-p,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*f,m=l*h,p=c*f,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+m*a,t[1]=m+p*a,t[5]=o*f,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*f,m=o*h,p=a*f,v=a*h;t[0]=l*f,t[4]=p*c-m,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=m*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,p=a*l,v=a*c;t[0]=l*f,t[4]=v-d*h,t[8]=p*h+m,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=m*h+p,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,m=o*c,p=a*l,v=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=d*h+v,t[5]=o*f,t[9]=m*h-p,t[2]=p*h-m,t[6]=a*f,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vg,e,yg)}lookAt(e,t,i){let s=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),mr.crossVectors(i,Pi),mr.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),mr.crossVectors(i,Pi)),mr.normalize(),Rc.crossVectors(Pi,mr),s[0]=mr.x,s[4]=Rc.x,s[8]=Pi.x,s[1]=mr.y,s[5]=Rc.y,s[9]=Pi.y,s[2]=mr.z,s[6]=Rc.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],d=i[9],m=i[13],p=i[2],v=i[6],g=i[10],u=i[14],b=i[3],_=i[7],y=i[11],D=i[15],N=s[0],w=s[4],F=s[8],P=s[12],L=s[1],C=s[5],S=s[9],R=s[13],B=s[2],W=s[6],V=s[10],ee=s[14],z=s[3],se=s[7],J=s[11],te=s[15];return r[0]=o*N+a*L+l*B+c*z,r[4]=o*w+a*C+l*W+c*se,r[8]=o*F+a*S+l*V+c*J,r[12]=o*P+a*R+l*ee+c*te,r[1]=f*N+h*L+d*B+m*z,r[5]=f*w+h*C+d*W+m*se,r[9]=f*F+h*S+d*V+m*J,r[13]=f*P+h*R+d*ee+m*te,r[2]=p*N+v*L+g*B+u*z,r[6]=p*w+v*C+g*W+u*se,r[10]=p*F+v*S+g*V+u*J,r[14]=p*P+v*R+g*ee+u*te,r[3]=b*N+_*L+y*B+D*z,r[7]=b*w+_*C+y*W+D*se,r[11]=b*F+_*S+y*V+D*J,r[15]=b*P+_*R+y*ee+D*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],d=e[10],m=e[14],p=e[3],v=e[7],g=e[11],u=e[15];return p*(+r*l*h-s*c*h-r*a*d+i*c*d+s*a*m-i*l*m)+v*(+t*l*m-t*c*d+r*o*d-s*o*m+s*c*f-r*l*f)+g*(+t*c*h-t*a*m-r*o*h+i*o*m+r*a*f-i*c*f)+u*(-s*a*f-t*l*h+t*a*d+s*o*h-i*o*d+i*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],m=e[11],p=e[12],v=e[13],g=e[14],u=e[15],b=h*g*c-v*d*c+v*l*m-a*g*m-h*l*u+a*d*u,_=p*d*c-f*g*c-p*l*m+o*g*m+f*l*u-o*d*u,y=f*v*c-p*h*c+p*a*m-o*v*m-f*a*u+o*h*u,D=p*h*l-f*v*l-p*a*d+o*v*d+f*a*g-o*h*g,N=t*b+i*_+s*y+r*D;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/N;return e[0]=b*w,e[1]=(v*d*r-h*g*r-v*s*m+i*g*m+h*s*u-i*d*u)*w,e[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*u+i*l*u)*w,e[3]=(h*l*r-a*d*r-h*s*c+i*d*c+a*s*m-i*l*m)*w,e[4]=_*w,e[5]=(f*g*r-p*d*r+p*s*m-t*g*m-f*s*u+t*d*u)*w,e[6]=(p*l*r-o*g*r-p*s*c+t*g*c+o*s*u-t*l*u)*w,e[7]=(o*d*r-f*l*r+f*s*c-t*d*c-o*s*m+t*l*m)*w,e[8]=y*w,e[9]=(p*h*r-f*v*r-p*i*m+t*v*m+f*i*u-t*h*u)*w,e[10]=(o*v*r-p*a*r+p*i*c-t*v*c-o*i*u+t*a*u)*w,e[11]=(f*a*r-o*h*r-f*i*c+t*h*c+o*i*m-t*a*m)*w,e[12]=D*w,e[13]=(f*v*s-p*h*s+p*i*d-t*v*d-f*i*g+t*h*g)*w,e[14]=(p*a*s-o*v*s-p*i*l+t*v*l+o*i*g-t*a*g)*w,e[15]=(o*h*s-f*a*s+f*i*l-t*h*l-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,f=o+o,h=a+a,d=r*c,m=r*f,p=r*h,v=o*f,g=o*h,u=a*h,b=l*c,_=l*f,y=l*h,D=i.x,N=i.y,w=i.z;return s[0]=(1-(v+u))*D,s[1]=(m+y)*D,s[2]=(p-_)*D,s[3]=0,s[4]=(m-y)*N,s[5]=(1-(d+u))*N,s[6]=(g+b)*N,s[7]=0,s[8]=(p+_)*w,s[9]=(g-b)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Zo.set(s[0],s[1],s[2]).length(),o=Zo.set(s[4],s[5],s[6]).length(),a=Zo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ts.copy(this);let c=1/r,f=1/o,h=1/a;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=f,ts.elements[5]*=f,ts.elements[6]*=f,ts.elements[8]*=h,ts.elements[9]*=h,ts.elements[10]*=h,t.setFromRotationMatrix(ts),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=vs){let l=this.elements,c=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),m,p;if(a===vs)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===sl)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=vs){let l=this.elements,c=1/(t-e),f=1/(i-s),h=1/(o-r),d=(t+e)*c,m=(i+s)*f,p,v;if(a===vs)p=(o+r)*h,v=-2*h;else if(a===sl)p=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Zo=new ye,ts=new yn,vg=new ye(0,0,0),yg=new ye(1,1,1),mr=new ye,Rc=new ye,Pi=new ye,Cp=new yn,Rp=new Xs,is=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rp.setFromEuler(this),this.setFromQuaternion(Rp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var al=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_g=0,Pp=new ye,Jo=new Xs,ks=new yn,Pc=new ye,Ja=new ye,bg=new ye,Mg=new Xs,Ip=new ye(1,0,0),Lp=new ye(0,1,0),Dp=new ye(0,0,1),Up={type:"added"},Sg={type:"removed"},$o={type:"childadded",child:null},Xu={type:"childremoved",child:null},$n=class n extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ye,t=new is,i=new Xs,s=new ye(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yn},normalMatrix:{value:new Ut}}),this.matrix=new yn,this.matrixWorld=new yn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.premultiply(Jo),this}rotateX(e){return this.rotateOnAxis(Ip,e)}rotateY(e){return this.rotateOnAxis(Lp,e)}rotateZ(e){return this.rotateOnAxis(Dp,e)}translateOnAxis(e,t){return Pp.copy(e).applyQuaternion(this.quaternion),this.position.add(Pp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ip,e)}translateY(e){return this.translateOnAxis(Lp,e)}translateZ(e){return this.translateOnAxis(Dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pc.copy(e):Pc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(Ja,Pc,this.up):ks.lookAt(Pc,Ja,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),Jo.setFromRotationMatrix(ks),this.quaternion.premultiply(Jo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Up),$o.child=e,this.dispatchEvent($o),$o.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Up),$o.child=e,this.dispatchEvent($o),$o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};$n.DEFAULT_UP=new ye(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ns=new ye,zs=new ye,Yu=new ye,Bs=new ye,Ko=new ye,jo=new ye,Np=new ye,Zu=new ye,Ju=new ye,$u=new ye,Ku=new jt,ju=new jt,Qu=new jt,Os=class n{constructor(e=new ye,t=new ye,i=new ye){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ns.subVectors(e,t),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ns.subVectors(s,t),zs.subVectors(i,t),Yu.subVectors(e,t);let o=ns.dot(ns),a=ns.dot(zs),l=ns.dot(Yu),c=zs.dot(zs),f=zs.dot(Yu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*f)*d,p=(o*f-a*l)*d;return r.set(1-m-p,p,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ku.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ku.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ku,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,t,i,s){return ns.subVectors(i,t),zs.subVectors(e,t),ns.cross(zs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),zs.subVectors(this.a,this.b),ns.cross(zs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ko.subVectors(s,i),jo.subVectors(r,i),Zu.subVectors(e,i);let l=Ko.dot(Zu),c=jo.dot(Zu);if(l<=0&&c<=0)return t.copy(i);Ju.subVectors(e,s);let f=Ko.dot(Ju),h=jo.dot(Ju);if(f>=0&&h<=f)return t.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Ko,o);$u.subVectors(e,r);let m=Ko.dot($u),p=jo.dot($u);if(p>=0&&m<=p)return t.copy(r);let v=m*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(jo,a);let g=f*p-m*h;if(g<=0&&h-f>=0&&m-p>=0)return Np.subVectors(r,s),a=(h-f)/(h-f+(m-p)),t.copy(s).addScaledVector(Np,a);let u=1/(g+v+d);return o=v*u,a=d*u,t.copy(i).addScaledVector(Ko,o).addScaledVector(jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},G1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Ic={h:0,s:0,l:0};function e0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var It=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Jt.workingColorSpace){if(e=dg(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=e0(o,r,e+1/3),this.g=e0(o,r,e),this.b=e0(o,r,e-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=G1[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Jt.fromWorkingColorSpace(ri.copy(this),e),Math.round(Gt(ri.r*255,0,255))*65536+Math.round(Gt(ri.g*255,0,255))*256+Math.round(Gt(ri.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ri.copy(this),t);let i=ri.r,s=ri.g,r=ri.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=nn){Jt.fromWorkingColorSpace(ri.copy(this),e);let t=ri.r,i=ri.g,s=ri.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Ic);let i=ku(gr.h,Ic.h,t),s=ku(gr.s,Ic.s,t),r=ku(gr.l,Ic.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new It;It.NAMES=G1;var wg=0,ys=class extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=jr,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=jc,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Ws&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kc&&(i.blendSrc=this.blendSrc),this.blendDst!==jc&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},wn=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kn=new ye,Lc=new it,Tg=0,mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eh,this.updateRanges=[],this.gpuType=ws,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Lc.fromBufferAttribute(this,t),Lc.applyMatrix3(e),this.setXY(t,Lc.x,Lc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix3(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eh&&(e.usage=this.usage),e}};var ll=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ag=0,Oi=new yn,t0=new $n,Qo=new ye,Ii=new yr,$a=new yr,Zn=new ye,Bt=class n extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B0(e)?cl:ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,i){return Oi.makeTranslation(e,t,i),this.applyMatrix4(Oi),this}scale(e,t,i){return Oi.makeScale(e,t,i),this.applyMatrix4(Oi),this}lookAt(e){return t0.lookAt(e),t0.updateMatrix(),this.applyMatrix4(t0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ye(-1/0,-1/0,-1/0),new ye(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ye,1/0);return}if(e){let i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$a.setFromBufferAttribute(a),this.morphTargetsRelative?(Zn.addVectors(Ii.min,$a.min),Ii.expandByPoint(Zn),Zn.addVectors(Ii.max,$a.max),Ii.expandByPoint(Zn)):(Ii.expandByPoint($a.min),Ii.expandByPoint($a.max))}Ii.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Zn.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(e,c),Zn.add(Qo)),s=Math.max(s,i.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<i.count;F++)a[F]=new ye,l[F]=new ye;let c=new ye,f=new ye,h=new ye,d=new it,m=new it,p=new it,v=new ye,g=new ye;function u(F,P,L){c.fromBufferAttribute(i,F),f.fromBufferAttribute(i,P),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,F),m.fromBufferAttribute(r,P),p.fromBufferAttribute(r,L),f.sub(c),h.sub(c),m.sub(d),p.sub(d);let C=1/(m.x*p.y-p.x*m.y);isFinite(C)&&(v.copy(f).multiplyScalar(p.y).addScaledVector(h,-m.y).multiplyScalar(C),g.copy(h).multiplyScalar(m.x).addScaledVector(f,-p.x).multiplyScalar(C),a[F].add(v),a[P].add(v),a[L].add(v),l[F].add(g),l[P].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let F=0,P=b.length;F<P;++F){let L=b[F],C=L.start,S=L.count;for(let R=C,B=C+S;R<B;R+=3)u(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new ye,y=new ye,D=new ye,N=new ye;function w(F){D.fromBufferAttribute(s,F),N.copy(D);let P=a[F];_.copy(P),_.sub(D.multiplyScalar(D.dot(P))).normalize(),y.crossVectors(N,P);let C=y.dot(l[F])<0?-1:1;o.setXYZW(F,_.x,_.y,_.z,C)}for(let F=0,P=b.length;F<P;++F){let L=b[F],C=L.start,S=L.count;for(let R=C,B=C+S;R<B;R+=3)w(e.getX(R+0)),w(e.getX(R+1)),w(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new ye,r=new ye,o=new ye,a=new ye,l=new ye,c=new ye,f=new ye,h=new ye;if(e)for(let d=0,m=e.count;d<m;d+=3){let p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(f),l.add(f),c.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f),m=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*f;for(let u=0;u<f;u++)d[p++]=c[m++]}return new mn(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,h=c.length;f<h;f++){let d=c[f],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];f.push(m.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,m=h.length;d<m;d++)f.push(h[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fp=new yn,Zr=new ol,Dc=new no,kp=new ye,Uc=new ye,Nc=new ye,Fc=new ye,n0=new ye,kc=new ye,zp=new ye,zc=new ye,At=class extends $n{constructor(e=new Bt,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){kc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],h=r[l];f!==0&&(n0.fromBufferAttribute(h,e),o?kc.addScaledVector(n0,f):kc.addScaledVector(n0.sub(t),f))}t.add(kc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Zr.copy(e.ray).recast(e.near),!(Dc.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Dc,kp)===null||Zr.origin.distanceToSquared(kp)>(e.far-e.near)**2))&&(Fp.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(Fp),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],u=o[g.materialIndex],b=Math.max(g.start,m.start),_=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=b,D=_;y<D;y+=3){let N=a.getX(y),w=a.getX(y+1),F=a.getX(y+2);s=Bc(this,u,e,i,c,f,h,N,w,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=p,u=v;g<u;g+=3){let b=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Bc(this,o,e,i,c,f,h,b,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],u=o[g.materialIndex],b=Math.max(g.start,m.start),_=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=b,D=_;y<D;y+=3){let N=y,w=y+1,F=y+2;s=Bc(this,u,e,i,c,f,h,N,w,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=p,u=v;g<u;g+=3){let b=g,_=g+1,y=g+2;s=Bc(this,o,e,i,c,f,h,b,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Eg(n,e,t,i,s,r,o,a){let l;if(e.side===ui?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ws,a),l===null)return null;zc.copy(a),zc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zc);return c<t.near||c>t.far?null:{distance:c,point:zc.clone(),object:n}}function Bc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Uc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Fc);let f=Eg(n,e,t,i,Uc,Nc,Fc,zp);if(f){let h=new ye;Os.getBarycoord(zp,Uc,Nc,Fc,h),s&&(f.uv=Os.getInterpolatedAttribute(s,a,l,c,h,new it)),r&&(f.uv1=Os.getInterpolatedAttribute(r,a,l,c,h,new it)),o&&(f.normal=Os.getInterpolatedAttribute(o,a,l,c,h,new ye),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new ye,materialIndex:0};Os.getNormal(Uc,Nc,Fc,d.normal),f.face=d,f.barycoord=h}return f}var Vi=class n extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],h=[],d=0,m=0;p("z","y","x",-1,-1,i,t,e,o,r,0),p("z","y","x",1,-1,i,t,-e,o,r,1),p("x","z","y",1,1,e,i,t,s,o,2),p("x","z","y",1,-1,e,i,-t,s,o,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(h,2));function p(v,g,u,b,_,y,D,N,w,F,P){let L=y/w,C=D/F,S=y/2,R=D/2,B=N/2,W=w+1,V=F+1,ee=0,z=0,se=new ye;for(let J=0;J<V;J++){let te=J*C-R;for(let ne=0;ne<W;ne++){let De=ne*L-S;se[v]=De*b,se[g]=te*_,se[u]=B,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[u]=N>0?1:-1,f.push(se.x,se.y,se.z),h.push(ne/w),h.push(1-J/F),ee+=1}}for(let J=0;J<F;J++)for(let te=0;te<w;te++){let ne=d+te+W*J,De=d+te+W*(J+1),fe=d+(te+1)+W*(J+1),Q=d+(te+1)+W*J;l.push(ne,De,Q),l.push(De,fe,Q),z+=6}a.addGroup(m,z,P),m+=z,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ai(n){let e={};for(let t=0;t<n.length;t++){let i=mo(n[t]);for(let s in i)e[s]=i[s]}return e}function Cg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function O0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}var vf={clone:mo,merge:ai},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},hl=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yn,this.projectionMatrix=new yn,this.projectionMatrixInverse=new yn,this.coordinateSystem=vs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new ye,Bp=new it,Op=new it,Bn=class extends hl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=th*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return th*2*Math.atan(Math.tan(Fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,Op),t.subVectors(Op,Bp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ea=-90,ta=1,rh=class extends $n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new Bn(ea,ta,e,t);r.layers=this.layers,this.add(r);let o=new Bn(ea,ta,e,t);o.layers=this.layers,this.add(o);let a=new Bn(ea,ta,e,t);a.layers=this.layers,this.add(a);let l=new Bn(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new Bn(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vs)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,f),e.setRenderTarget(h,d,m),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fl=class extends Qn{constructor(e,t,i,s,r,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:fo,super(e,t,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oh=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Zs});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Un),new rh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},an=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ye,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ye),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ye,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ye),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),u=this._getHandJoint(c,v);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ss=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ah=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=Vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vs()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new ye,ul=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=gs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gs(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gs(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gs(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gs(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ua=class extends ys{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na,Ka=new ye,ia=new ye,sa=new ye,ra=new it,ja=new it,H1=new yn,Oc=new ye,Qa=new ye,Vc=new ye,Vp=new it,i0=new it,Gp=new it,dl=class extends $n{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ah(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new ul(i,3,0,!1)),na.setAttribute("uv",new ul(i,2,3,!1))}this.geometry=na,this.material=e,this.center=new it(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),H1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Gc(Oc.set(-.5,-.5,0),sa,o,ia,s,r),Gc(Qa.set(.5,-.5,0),sa,o,ia,s,r),Gc(Vc.set(.5,.5,0),sa,o,ia,s,r),Vp.set(0,0),i0.set(1,0),Gp.set(1,1);let a=e.ray.intersectTriangle(Oc,Qa,Vc,!1,Ka);if(a===null&&(Gc(Qa.set(-.5,.5,0),sa,o,ia,s,r),i0.set(0,1),a=e.ray.intersectTriangle(Oc,Vc,Qa,!1,Ka),a===null))return;let l=e.ray.origin.distanceTo(Ka);l<e.near||l>e.far||t.push({distance:l,point:Ka.clone(),uv:Os.getInterpolation(Ka,Oc,Qa,Vc,Vp,i0,Gp,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Gc(n,e,t,i,s,r){ra.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ja.x=r*ra.x-s*ra.y,ja.y=s*ra.x+r*ra.y):ja.copy(ra),n.copy(e),n.x+=ja.x,n.y+=ja.y,n.applyMatrix4(H1)}var io=class extends Qn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Jn,f=Jn,h,d){super(null,o,a,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pl=class extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var s0=new ye,Lg=new ye,Dg=new Ut,ms=class{constructor(e=new ye(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=s0.subVectors(i,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(s0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dg.getNormalMatrix(e),s=this.coplanarPoint(s0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jr=new no,Hc=new ye,da=class{constructor(e=new ms,t=new ms,i=new ms,s=new ms,r=new ms,o=new ms){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vs){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],f=s[5],h=s[6],d=s[7],m=s[8],p=s[9],v=s[10],g=s[11],u=s[12],b=s[13],_=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,g-m,y-u).normalize(),i[1].setComponents(l+r,d+c,g+m,y+u).normalize(),i[2].setComponents(l+o,d+f,g+p,y+b).normalize(),i[3].setComponents(l-o,d-f,g-p,y-b).normalize(),i[4].setComponents(l-a,d-h,g-v,y-_).normalize(),t===vs)i[5].setComponents(l+a,d+h,g+v,y+_).normalize();else if(t===sl)i[5].setComponents(a,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Hc.x=s.normal.x>0?e.max.x:e.min.x,Hc.y=s.normal.y>0?e.max.y:e.min.y,Hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lh=class extends ys{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hp=new yn,d0=new ol,Wc=new no,qc=new ye,ml=class extends $n{constructor(e=new Bt,t=new lh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;Hp.copy(s).invert(),d0.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=d,v=m;p<v;p++){let g=c.getX(p);qc.fromBufferAttribute(h,g),Wp(qc,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let p=d,v=m;p<v;p++)qc.fromBufferAttribute(h,p),Wp(qc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wp(n,e,t,i,s,r,o){let a=d0.distanceSqToPoint(n);if(a<t){let l=new ye;d0.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var gl=class extends Qn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Jn,this.minFilter=Jn,this.generateMipmaps=!1,this.needsUpdate=!0}};var xi=class extends Qn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xl=class extends Qn{constructor(e,t,i,s,r,o,a,l,c,f=Kr){if(f!==Kr&&f!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Kr&&(i=Sr),i===void 0&&f===eo&&(i=po),super(null,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jn,this.minFilter=l!==void 0?l:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,m=(o-f)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new it:new ye);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new ye,s=[],r=[],o=[],a=new ye,l=new yn;for(let m=0;m<=e;m++){let p=m/e;s[m]=this.getTangentAt(p,new ye)}r[0]=new ye,o[0]=new ye;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Gt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Gt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pa=class extends Di{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new it){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*f-m*h+this.aX,c=d*h+m*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ch=class extends pa{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function V0(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,h){let d=(o-r)/c-(a-r)/(c+f)+(a-o)/f,m=(a-o)/f-(l-o)/(f+h)+(l-a)/h;d*=f,m*=f,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Xc=new ye,r0=new V0,o0=new V0,a0=new V0,_r=class extends Di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ye){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Xc.subVectors(s[0],s[1]).add(s[0]),c=Xc);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Xc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(f),m);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),r0.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,v,g),o0.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,v,g),a0.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,v,g)}else this.curveType==="catmullrom"&&(r0.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),o0.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),a0.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return i.set(r0.calc(l),o0.calc(l),a0.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function Ug(n,e){let t=1-n;return t*t*e}function Ng(n,e){return 2*(1-n)*n*e}function Fg(n,e){return n*n*e}function el(n,e,t,i){return Ug(n,e)+Ng(n,t)+Fg(n,i)}function kg(n,e){let t=1-n;return t*t*t*e}function zg(n,e){let t=1-n;return 3*t*t*n*e}function Bg(n,e){return 3*(1-n)*n*n*e}function Og(n,e){return n*n*n*e}function tl(n,e,t,i,s){return kg(n,e)+zg(n,t)+Bg(n,i)+Og(n,s)}var vl=class extends Di{constructor(e=new it,t=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new it){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tl(e,s.x,r.x,o.x,a.x),tl(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends Di{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(tl(e,s.x,r.x,o.x,a.x),tl(e,s.y,r.y,o.y,a.y),tl(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Di{constructor(e=new it,t=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new it){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new it){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends Di{constructor(e=new ye,t=new ye){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Di{constructor(e=new it,t=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new it){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(el(e,s.x,r.x,o.x),el(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Di{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(el(e,s.x,r.x,o.x),el(e,s.y,r.y,o.y),el(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new it){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(qp(a,l.x,c.x,f.x,h.x),qp(a,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new it().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:ch,CatmullRomCurve3:_r,CubicBezierCurve:vl,CubicBezierCurve3:hh,EllipseCurve:pa,LineCurve:yl,LineCurve3:fh,QuadraticBezierCurve:_l,QuadraticBezierCurve3:bl,SplineCurve:Ml}),dh=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this}},so=class extends dh{constructor(e){super(),this.type="Path",this.currentPoint=new it,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yl(this.currentPoint.clone(),new it(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _l(this.currentPoint.clone(),new it(e,t),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new vl(this.currentPoint.clone(),new it(e,t),new it(i,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ml(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new pa(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Sl=class n extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new ye,f=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let m=i+h/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_s=class n extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],m=[],p=0,v=[],g=i/2,u=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(m,2));function b(){let y=new ye,D=new ye,N=0,w=(t-e)/i;for(let F=0;F<=r;F++){let P=[],L=F/r,C=L*(t-e)+e;for(let S=0;S<=s;S++){let R=S/s,B=R*l+a,W=Math.sin(B),V=Math.cos(B);D.x=C*W,D.y=-L*i+g,D.z=C*V,h.push(D.x,D.y,D.z),y.set(W,w,V).normalize(),d.push(y.x,y.y,y.z),m.push(R,1-L),P.push(p++)}v.push(P)}for(let F=0;F<s;F++)for(let P=0;P<r;P++){let L=v[P][F],C=v[P+1][F],S=v[P+1][F+1],R=v[P][F+1];(e>0||P!==0)&&(f.push(L,C,R),N+=3),(t>0||P!==r-1)&&(f.push(C,S,R),N+=3)}c.addGroup(u,N,0),u+=N}function _(y){let D=p,N=new it,w=new ye,F=0,P=y===!0?e:t,L=y===!0?1:-1;for(let S=1;S<=s;S++)h.push(0,g*L,0),d.push(0,L,0),m.push(.5,.5),p++;let C=p;for(let S=0;S<=s;S++){let B=S/s*l+a,W=Math.cos(B),V=Math.sin(B);w.x=P*V,w.y=g*L,w.z=P*W,h.push(w.x,w.y,w.z),d.push(0,L,0),N.x=W*.5+.5,N.y=V*.5*L+.5,m.push(N.x,N.y),p++}for(let S=0;S<s;S++){let R=D+S,B=C+S;y===!0?f.push(B,B+1,R):f.push(B+1,B,R),F+=3}c.addGroup(u,F,y===!0?1:2),u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ys=class extends so{constructor(e){super(e),this.uuid=Vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new so().fromJSON(s))}return this}},p0=class{static triangulate(e,t,i=2){let s=t&&t.length,r=s?t[0]*i:e.length,o=W1(e,0,r,i,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,f,h,d,m,p;if(s&&(o=qg(e,t,o,i)),e.length>80*i){l=f=e[0],c=h=e[1];for(let v=i;v<r;v+=i)d=e[v],m=e[v+1],d<l&&(l=d),m<c&&(c=m),d>f&&(f=d),m>h&&(h=m);p=Math.max(f-l,h-c),p=p!==0?32767/p:0}return wl(o,a,i,l,c,p,0),a}};function W1(n,e,t,i,s){let r,o;if(s===n3(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Xp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Xp(r,n[r],n[r+1],o);return o&&yf(o,o.next)&&(Al(o),o=o.next),o}function ro(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(yf(t,t.next)||Rn(t.prev,t,t.next)===0)){if(Al(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&$g(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Gg(n,i,s,r):Vg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Al(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Hg(ro(n),e,t),wl(n,e,t,i,s,r,2)):o===2&&Wg(n,e,t,i,s,r):wl(ro(n),e,t,i,s,r,1);break}}}function Vg(n){let e=n.prev,t=n,i=n.next;if(Rn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=d&&p.y>=h&&p.y<=m&&oa(s,a,r,l,o,c,p.x,p.y)&&Rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Rn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,h=r.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,p=f<h?f<d?f:d:h<d?h:d,v=a>l?a>c?a:c:l>c?l:c,g=f>h?f>d?f:d:h>d?h:d,u=m0(m,p,e,t,i),b=m0(v,g,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=u&&y&&y.z<=b;){if(_.x>=m&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&oa(a,f,l,h,c,d,_.x,_.y)&&Rn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&oa(a,f,l,h,c,d,y.x,y.y)&&Rn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=u;){if(_.x>=m&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&oa(a,f,l,h,c,d,_.x,_.y)&&Rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=m&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&oa(a,f,l,h,c,d,y.x,y.y)&&Rn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Hg(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!yf(s,r)&&q1(s,i,i.next,r)&&Tl(s,r)&&Tl(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Al(i),Al(i.next),i=n=r),i=i.next}while(i!==n);return ro(i)}function Wg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let l=X1(o,a);o=ro(o,o.next),l=ro(l,l.next),wl(o,e,t,i,s,r,0),wl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qg(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=W1(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(jg(c));for(s.sort(Xg),r=0;r<s.length;r++)t=Yg(s[r],t);return t}function Xg(n,e){return n.x-e.x}function Yg(n,e){let t=Zg(n,e);if(!t)return e;let i=X1(t,n);return ro(i,i.next),ro(t,t.next)}function Zg(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&oa(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Tl(t,n)&&(h<f||h===f&&(t.x>s.x||t.x===s.x&&Jg(s,t)))&&(s=t,f=h)),t=t.next;while(t!==a);return s}function Jg(n,e){return Rn(n.prev,n,e.prev)<0&&Rn(e.next,n,n.next)<0}function $g(n,e,t,i){let s=n;do s.z===0&&(s.z=m0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function m0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function jg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function oa(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Qg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!e3(n,e)&&(Tl(n,e)&&Tl(e,n)&&t3(n,e)&&(Rn(n.prev,n,e.prev)||Rn(n,e.prev,e))||yf(n,e)&&Rn(n.prev,n,n.next)>0&&Rn(e.prev,e,e.next)>0)}function Rn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function yf(n,e){return n.x===e.x&&n.y===e.y}function q1(n,e,t,i){let s=Zc(Rn(n,e,t)),r=Zc(Rn(n,e,i)),o=Zc(Rn(t,i,n)),a=Zc(Rn(t,i,e));return!!(s!==r&&o!==a||s===0&&Yc(n,t,e)||r===0&&Yc(n,i,e)||o===0&&Yc(t,n,i)||a===0&&Yc(t,e,i))}function Yc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zc(n){return n>0?1:n<0?-1:0}function e3(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&q1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Tl(n,e){return Rn(n.prev,n,n.next)<0?Rn(n,e,n.next)>=0&&Rn(n,n.prev,e)>=0:Rn(n,e,n.prev)<0||Rn(n,n.next,e)<0}function t3(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function X1(n,e){let t=new g0(n.i,n.x,n.y),i=new g0(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Xp(n,e,t,i){let s=new g0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Al(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function g0(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n3(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Hs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Yp(e),Zp(i,e);let o=e.length;t.forEach(Yp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zp(i,t[l]);let a=p0.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Zp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oo=class n extends Bt{constructor(e=new Ys([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:i3,_,y=!1,D,N,w,F;u&&(_=u.getSpacedPoints(f),y=!0,d=!1,D=u.computeFrenetFrames(f,!1),N=new ye,w=new ye,F=new ye),d||(g=0,m=0,p=0,v=0);let P=a.extractPoints(c),L=P.shape,C=P.holes;if(!Hs.isClockWise(L)){L=L.reverse();for(let pe=0,re=C.length;pe<re;pe++){let k=C[pe];Hs.isClockWise(k)&&(C[pe]=k.reverse())}}let R=Hs.triangulateShape(L,C),B=L;for(let pe=0,re=C.length;pe<re;pe++){let k=C[pe];L=L.concat(k)}function W(pe,re,k){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(re,k)}let V=L.length,ee=R.length;function z(pe,re,k){let we,Re,Oe,Ue=pe.x-re.x,Ye=pe.y-re.y,We=k.x-pe.x,U=k.y-pe.y,I=Ue*Ue+Ye*Ye,me=Ue*U-Ye*We;if(Math.abs(me)>Number.EPSILON){let ve=Math.sqrt(I),Se=Math.sqrt(We*We+U*U),Pe=re.x-Ye/ve,Xe=re.y+Ue/ve,ke=k.x-U/Se,He=k.y+We/Se,Qe=((ke-Pe)*U-(He-Xe)*We)/(Ue*U-Ye*We);we=Pe+Ue*Qe-pe.x,Re=Xe+Ye*Qe-pe.y;let Be=we*we+Re*Re;if(Be<=2)return new it(we,Re);Oe=Math.sqrt(Be/2)}else{let ve=!1;Ue>Number.EPSILON?We>Number.EPSILON&&(ve=!0):Ue<-Number.EPSILON?We<-Number.EPSILON&&(ve=!0):Math.sign(Ye)===Math.sign(U)&&(ve=!0),ve?(we=-Ye,Re=Ue,Oe=Math.sqrt(I)):(we=Ue,Re=Ye,Oe=Math.sqrt(I/2))}return new it(we/Oe,Re/Oe)}let se=[];for(let pe=0,re=B.length,k=re-1,we=pe+1;pe<re;pe++,k++,we++)k===re&&(k=0),we===re&&(we=0),se[pe]=z(B[pe],B[k],B[we]);let J=[],te,ne=se.concat();for(let pe=0,re=C.length;pe<re;pe++){let k=C[pe];te=[];for(let we=0,Re=k.length,Oe=Re-1,Ue=we+1;we<Re;we++,Oe++,Ue++)Oe===Re&&(Oe=0),Ue===Re&&(Ue=0),te[we]=z(k[we],k[Oe],k[Ue]);J.push(te),ne=ne.concat(te)}for(let pe=0;pe<g;pe++){let re=pe/g,k=m*Math.cos(re*Math.PI/2),we=p*Math.sin(re*Math.PI/2)+v;for(let Re=0,Oe=B.length;Re<Oe;Re++){let Ue=W(B[Re],se[Re],we);ae(Ue.x,Ue.y,-k)}for(let Re=0,Oe=C.length;Re<Oe;Re++){let Ue=C[Re];te=J[Re];for(let Ye=0,We=Ue.length;Ye<We;Ye++){let U=W(Ue[Ye],te[Ye],we);ae(U.x,U.y,-k)}}}let De=p+v;for(let pe=0;pe<V;pe++){let re=d?W(L[pe],ne[pe],De):L[pe];y?(w.copy(D.normals[0]).multiplyScalar(re.x),N.copy(D.binormals[0]).multiplyScalar(re.y),F.copy(_[0]).add(w).add(N),ae(F.x,F.y,F.z)):ae(re.x,re.y,0)}for(let pe=1;pe<=f;pe++)for(let re=0;re<V;re++){let k=d?W(L[re],ne[re],De):L[re];y?(w.copy(D.normals[pe]).multiplyScalar(k.x),N.copy(D.binormals[pe]).multiplyScalar(k.y),F.copy(_[pe]).add(w).add(N),ae(F.x,F.y,F.z)):ae(k.x,k.y,h/f*pe)}for(let pe=g-1;pe>=0;pe--){let re=pe/g,k=m*Math.cos(re*Math.PI/2),we=p*Math.sin(re*Math.PI/2)+v;for(let Re=0,Oe=B.length;Re<Oe;Re++){let Ue=W(B[Re],se[Re],we);ae(Ue.x,Ue.y,h+k)}for(let Re=0,Oe=C.length;Re<Oe;Re++){let Ue=C[Re];te=J[Re];for(let Ye=0,We=Ue.length;Ye<We;Ye++){let U=W(Ue[Ye],te[Ye],we);y?ae(U.x,U.y+_[f-1].y,_[f-1].x+k):ae(U.x,U.y,h+k)}}}fe(),Q();function fe(){let pe=s.length/3;if(d){let re=0,k=V*re;for(let we=0;we<ee;we++){let Re=R[we];j(Re[2]+k,Re[1]+k,Re[0]+k)}re=f+g*2,k=V*re;for(let we=0;we<ee;we++){let Re=R[we];j(Re[0]+k,Re[1]+k,Re[2]+k)}}else{for(let re=0;re<ee;re++){let k=R[re];j(k[2],k[1],k[0])}for(let re=0;re<ee;re++){let k=R[re];j(k[0]+V*f,k[1]+V*f,k[2]+V*f)}}i.addGroup(pe,s.length/3-pe,0)}function Q(){let pe=s.length/3,re=0;_e(B,re),re+=B.length;for(let k=0,we=C.length;k<we;k++){let Re=C[k];_e(Re,re),re+=Re.length}i.addGroup(pe,s.length/3-pe,1)}function _e(pe,re){let k=pe.length;for(;--k>=0;){let we=k,Re=k-1;Re<0&&(Re=pe.length-1);for(let Oe=0,Ue=f+g*2;Oe<Ue;Oe++){let Ye=V*Oe,We=V*(Oe+1),U=re+we+Ye,I=re+Re+Ye,me=re+Re+We,ve=re+we+We;Ae(U,I,me,ve)}}}function ae(pe,re,k){l.push(pe),l.push(re),l.push(k)}function j(pe,re,k){ue(pe),ue(re),ue(k);let we=s.length/3,Re=b.generateTopUV(i,s,we-3,we-2,we-1);Ce(Re[0]),Ce(Re[1]),Ce(Re[2])}function Ae(pe,re,k,we){ue(pe),ue(re),ue(we),ue(re),ue(k),ue(we);let Re=s.length/3,Oe=b.generateSideWallUV(i,s,Re-6,Re-3,Re-2,Re-1);Ce(Oe[0]),Ce(Oe[1]),Ce(Oe[3]),Ce(Oe[1]),Ce(Oe[2]),Ce(Oe[3])}function ue(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function Ce(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return s3(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uh[s.type]().fromJSON(s)),new n(i,e.options)}},i3={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new it(r,o),new it(a,l),new it(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],d=e[s*3],m=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],u=e[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-h),new it(d,1-p),new it(v,1-u)]:[new it(a,1-l),new it(f,1-h),new it(m,1-p),new it(g,1-u)]}};function s3(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sn=class n extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,h=e/a,d=t/l,m=[],p=[],v=[],g=[];for(let u=0;u<f;u++){let b=u*d-o;for(let _=0;_<c;_++){let y=_*h-r;p.push(y,-b,0),v.push(0,0,1),g.push(_/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let _=b+c*u,y=b+c*(u+1),D=b+1+c*(u+1),N=b+1+c*u;m.push(_,y,N),m.push(y,D,N)}this.setIndex(m),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var El=class n extends Bt{constructor(e=new Ys([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(o,2));function c(f){let h=s.length/3,d=f.extractPoints(t),m=d.shape,p=d.holes;Hs.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,u=p.length;g<u;g++){let b=p[g];Hs.isClockWise(b)===!0&&(p[g]=b.reverse())}let v=Hs.triangulateShape(m,p);for(let g=0,u=p.length;g<u;g++){let b=p[g];m=m.concat(b)}for(let g=0,u=m.length;g<u;g++){let b=m[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,u=v.length;g<u;g++){let b=v[g],_=b[0]+h,y=b[1]+h,D=b[2]+h;i.push(_,y,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r3(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function r3(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ao=class n extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],h=new ye,d=new ye,m=[],p=[],v=[],g=[];for(let u=0;u<=i;u++){let b=[],_=u/i,y=0;u===0&&o===0?y=.5/t:u===i&&l===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){let N=D/t;h.x=-e*Math.cos(s+N*r)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(s+N*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(N+y,1-_),b.push(c++)}f.push(b)}for(let u=0;u<i;u++)for(let b=0;b<t;b++){let _=f[u][b+1],y=f[u][b],D=f[u+1][b],N=f[u+1][b+1];(u!==0||o>0)&&m.push(_,y,N),(u!==i-1||l<Math.PI)&&m.push(y,D,N)}this.setIndex(m),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var lo=class n extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],f=new ye,h=new ye,d=new ye;for(let m=0;m<=i;m++)for(let p=0;p<=s;p++){let v=p/s*r,g=m/i*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let p=1;p<=s;p++){let v=(s+1)*m+p-1,g=(s+1)*(m-1)+p-1,u=(s+1)*(m-1)+p,b=(s+1)*m+p;o.push(v,g,b),o.push(g,u,b)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Cl=class n extends Bt{constructor(e=new bl(new ye(-1,-1,0),new ye(-1,1,0),new ye(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new ye,l=new ye,c=new it,f=new ye,h=[],d=[],m=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(m,2));function v(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),b(),u()}function g(_){f=e.getPointAt(_/t,f);let y=o.normals[_],D=o.binormals[_];for(let N=0;N<=s;N++){let w=N/s*Math.PI*2,F=Math.sin(w),P=-Math.cos(w);l.x=P*y.x+F*D.x,l.y=P*y.y+F*D.y,l.z=P*y.z+F*D.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let D=(s+1)*(_-1)+(y-1),N=(s+1)*_+(y-1),w=(s+1)*_+y,F=(s+1)*(_-1)+y;p.push(D,N,F),p.push(N,w,F)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new uh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Gi=class extends ys{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=F0,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ph=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mh=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function o3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var co=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends co{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:c0,endingEnd:c0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case h0:r=e,a=2*t-i;break;case f0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case h0:o=e,l=2*i-t;break;case f0:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(i-t)/(s-t),v=p*p,g=v*p,u=-d*g+2*d*v-d*p,b=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-m)*g+(1.5+m)*v+.5*p,y=m*g-m*v;for(let D=0;D!==a;++D)r[D]=u*o[f+D]+b*o[c+D]+_*o[l+D]+y*o[h+D];return r}},xh=class extends co{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,f=(i-t)/(s-t),h=1-f;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*f;return r}},vh=class extends co{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jc(t,this.TimeBufferType),this.values=Jc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jc(e.times,Array),values:Jc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nl:t=this.InterpolantFactoryMethodDiscrete;break;case Qc:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nl;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return $c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&o3(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$c,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],f=e[a+1];if(c!==f&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,d=h-i,m=h+i;for(let p=0;p!==i;++p){let v=t[h+p];if(v!==t[d+p]||v!==t[m+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Qc;var br=class extends Hi{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=nl;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends Hi{};yh.prototype.ValueTypeName="color";var _h=class extends Hi{};_h.prototype.ValueTypeName="number";var bh=class extends co{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let f=c+a;c!==f;c+=4)Xs.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rl=class extends Hi{InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};Rl.prototype.ValueTypeName="quaternion";Rl.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends Hi{constructor(e,t,i){super(e,t,i)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=nl;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends Hi{};Mh.prototype.ValueTypeName="vector";var x0={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Sh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],p=c[h+1];if(m.global&&(m.lastIndex=0),m.test(f))return p}return null}}},Y1=new Sh,ma=class{constructor(e){this.manager=e!==void 0?e:Y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var wh=class extends ma{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=x0.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ca("img");function l(){f(),x0.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Pl=class extends ma{constructor(e){super(e)}load(e,t,i,s){let r=new Qn,o=new wh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Il=class extends $n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new It(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ho=class extends Il{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},l0=new yn,Jp=new ye,$p=new ye,v0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new yn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new da,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Jp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jp),$p.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($p),t.updateMatrixWorld(),l0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(l0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(l0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bs=class extends hl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},y0=class extends v0{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends Il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new y0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ll=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Th=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var G0="\\[\\]\\.:\\/",a3=new RegExp("["+G0+"]","g"),H0="[^"+G0+"]",l3="[^"+G0.replace("\\.","")+"]",c3=/((?:WC+[\/:])*)/.source.replace("WC",H0),h3=/(WCOD+)?/.source.replace("WCOD",l3),f3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",H0),u3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",H0),d3=new RegExp("^"+c3+h3+f3+u3+"$"),p3=["material","materials","bones","map"],_0=class{constructor(e,t,i){let s=i||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a3,"")}static parseTrackName(e){let t=d3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=_0;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N4=new Float32Array(1);function W0(n,e,t,i){let s=m3(i);switch(t){case R0:return n*e;case I0:return n*e;case L0:return n*e*2;case D0:return n*e/s.components*s.byteLength;case Vh:return n*e/s.components*s.byteLength;case U0:return n*e*2/s.components*s.byteLength;case Gh:return n*e*2/s.components*s.byteLength;case P0:return n*e*3/s.components*s.byteLength;case oi:return n*e*4/s.components*s.byteLength;case Hh:return n*e*4/s.components*s.byteLength;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case kl:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:case Yh:return Math.max(n,16)*Math.max(e,8)/4;case Wh:case Xh:return Math.max(n,8)*Math.max(e,8)/2;case Zh:case Jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ef:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case of:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case af:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case lf:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ff:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Bl:case uf:case df:return Math.ceil(n/4)*Math.ceil(e/4)*16;case N0:case pf:return Math.ceil(n/4)*Math.ceil(e/4)*8;case mf:case gf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m3(n){switch(n){case Wi:case A0:return{byteLength:1,components:1};case ga:case E0:case xa:return{byteLength:2,components:1};case Bh:case Oh:return{byteLength:2,components:4};case Sr:case zh:case ws:return{byteLength:4,components:1};case C0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ah);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function g3(n){let e=new WeakMap;function t(a,l){let c=a.array,f=a.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,f),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,f);else{h.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<h.length;m++){let p=h[d],v=h[m];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let m=0,p=h.length;m<p;m++){let v=h[m];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,y3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,w3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,A3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,P3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,I3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,L3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,D3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,O3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,V3=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,G3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,H3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y3="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,$3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,j3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,cx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ax=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,tv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ot={alphahash_fragment:x3,alphahash_pars_fragment:v3,alphamap_fragment:y3,alphamap_pars_fragment:_3,alphatest_fragment:b3,alphatest_pars_fragment:M3,aomap_fragment:S3,aomap_pars_fragment:w3,batching_pars_vertex:T3,batching_vertex:A3,begin_vertex:E3,beginnormal_vertex:C3,bsdfs:R3,iridescence_fragment:P3,bumpmap_pars_fragment:I3,clipping_planes_fragment:L3,clipping_planes_pars_fragment:D3,clipping_planes_pars_vertex:U3,clipping_planes_vertex:N3,color_fragment:F3,color_pars_fragment:k3,color_pars_vertex:z3,color_vertex:B3,common:O3,cube_uv_reflection_fragment:V3,defaultnormal_vertex:G3,displacementmap_pars_vertex:H3,displacementmap_vertex:W3,emissivemap_fragment:q3,emissivemap_pars_fragment:X3,colorspace_fragment:Y3,colorspace_pars_fragment:Z3,envmap_fragment:J3,envmap_common_pars_fragment:$3,envmap_pars_fragment:K3,envmap_pars_vertex:j3,envmap_physical_pars_fragment:cx,envmap_vertex:Q3,fog_vertex:ex,fog_pars_vertex:tx,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:lx,lights_toon_fragment:hx,lights_toon_pars_fragment:fx,lights_phong_fragment:ux,lights_phong_pars_fragment:dx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:xx,lights_fragment_end:vx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:Mx,map_fragment:Sx,map_pars_fragment:wx,map_particle_fragment:Tx,map_particle_pars_fragment:Ax,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Rx,morphcolor_vertex:Px,morphnormal_vertex:Ix,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Ux,normal_fragment_maps:Nx,normal_pars_fragment:Fx,normal_pars_vertex:kx,normal_vertex:zx,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Vx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Hx,opaque_fragment:Wx,packing:qx,premultiplied_alpha_fragment:Xx,project_vertex:Yx,dithering_fragment:Zx,dithering_pars_fragment:Jx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:ev,shadowmask_pars_fragment:tv,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:ov,specularmap_pars_fragment:av,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:fv,uv_pars_fragment:uv,uv_pars_vertex:dv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:yv,cube_vert:_v,cube_frag:bv,depth_vert:Mv,depth_frag:Sv,distanceRGBA_vert:wv,distanceRGBA_frag:Tv,equirect_vert:Av,equirect_frag:Ev,linedashed_vert:Cv,linedashed_frag:Rv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Uv,meshmatcap_frag:Nv,meshnormal_vert:Fv,meshnormal_frag:kv,meshphong_vert:zv,meshphong_frag:Bv,meshphysical_vert:Ov,meshphysical_frag:Vv,meshtoon_vert:Gv,meshtoon_frag:Hv,points_vert:Wv,points_frag:qv,shadow_vert:Xv,shadow_frag:Yv,sprite_vert:Zv,sprite_frag:Jv},ut={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Ts={basic:{uniforms:ai([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ai([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ai([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ai([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ai([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new It(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ai([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ai([ut.points,ut.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ai([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ai([ut.common,ut.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ai([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ai([ut.sprite,ut.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:ai([ut.common,ut.displacementmap,{referencePosition:{value:new ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:ai([ut.lights,ut.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Ts.physical={uniforms:ai([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var _f={r:0,b:0,g:0},go=new is,$v=new yn;function Kv(n,e,t,i,s,r,o){let a=new It(0),l=r===!0?0:1,c,f,h=null,d=0,m=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,D=p(_);D===null?u(a,l):D&&D.isColor&&(u(D,1),y=!0);let N=n.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let D=p(y);D&&(D.isCubeTexture||D.mapping===Dl)?(f===void 0&&(f=new At(new Vi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:mo(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(N,w,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),go.copy(y.backgroundRotation),go.x*=-1,go.y*=-1,go.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),f.material.uniforms.envMap.value=D,f.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(go)),f.material.toneMapped=Jt.getTransfer(D.colorSpace)!==ln,(h!==D||d!==D.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,h=D,d=D.version,m=n.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new At(new sn(2,2),new hn({name:"BackgroundMaterial",uniforms:mo(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(D.colorSpace)!==ln,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||d!==D.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=D,d=D.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,y){_.getRGB(_f,O0(n)),i.buffers.color.setClear(_f.r,_f.g,_f.b,y,o)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:v,addToRenderList:g,dispose:b}}function jv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(L,C,S,R,B){let W=!1,V=h(R,S,C);r!==V&&(r=V,c(r.object)),W=m(L,R,S,B),W&&p(L,R,S,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(L,C,S,R),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function h(L,C,S){let R=S.wireframe===!0,B=i[L.id];B===void 0&&(B={},i[L.id]=B);let W=B[C.id];W===void 0&&(W={},B[C.id]=W);let V=W[R];return V===void 0&&(V=d(l()),W[R]=V),V}function d(L){let C=[],S=[],R=[];for(let B=0;B<t;B++)C[B]=0,S[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:S,attributeDivisors:R,object:L,attributes:{},index:null}}function m(L,C,S,R){let B=r.attributes,W=C.attributes,V=0,ee=S.getAttributes();for(let z in ee)if(ee[z].location>=0){let J=B[z],te=W[z];if(te===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),J===void 0||J.attribute!==te||te&&J.data!==te.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function p(L,C,S,R){let B={},W=C.attributes,V=0,ee=S.getAttributes();for(let z in ee)if(ee[z].location>=0){let J=W[z];J===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(J=L.instanceColor));let te={};te.attribute=J,J&&J.data&&(te.data=J.data),B[z]=te,V++}r.attributes=B,r.attributesNum=V,r.index=R}function v(){let L=r.newAttributes;for(let C=0,S=L.length;C<S;C++)L[C]=0}function g(L){u(L,0)}function u(L,C){let S=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;S[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),B[L]!==C&&(n.vertexAttribDivisor(L,C),B[L]=C)}function b(){let L=r.newAttributes,C=r.enabledAttributes;for(let S=0,R=C.length;S<R;S++)C[S]!==L[S]&&(n.disableVertexAttribArray(S),C[S]=0)}function _(L,C,S,R,B,W,V){V===!0?n.vertexAttribIPointer(L,C,S,B,W):n.vertexAttribPointer(L,C,S,R,B,W)}function y(L,C,S,R){v();let B=R.attributes,W=S.getAttributes(),V=C.defaultAttributeValues;for(let ee in W){let z=W[ee];if(z.location>=0){let se=B[ee];if(se===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),se!==void 0){let J=se.normalized,te=se.itemSize,ne=e.get(se);if(ne===void 0)continue;let De=ne.buffer,fe=ne.type,Q=ne.bytesPerElement,_e=fe===n.INT||fe===n.UNSIGNED_INT||se.gpuType===zh;if(se.isInterleavedBufferAttribute){let ae=se.data,j=ae.stride,Ae=se.offset;if(ae.isInstancedInterleavedBuffer){for(let ue=0;ue<z.locationSize;ue++)u(z.location+ue,ae.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ue=0;ue<z.locationSize;ue++)g(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ue=0;ue<z.locationSize;ue++)_(z.location+ue,te/z.locationSize,fe,J,j*Q,(Ae+te/z.locationSize*ue)*Q,_e)}else{if(se.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)u(z.location+ae,se.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ae=0;ae<z.locationSize;ae++)g(z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,De);for(let ae=0;ae<z.locationSize;ae++)_(z.location+ae,te/z.locationSize,fe,J,te*Q,te/z.locationSize*ae*Q,_e)}}else if(V!==void 0){let J=V[ee];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}b()}function D(){F();for(let L in i){let C=i[L];for(let S in C){let R=C[S];for(let B in R)f(R[B].object),delete R[B];delete C[S]}delete i[L]}}function N(L){if(i[L.id]===void 0)return;let C=i[L.id];for(let S in C){let R=C[S];for(let B in R)f(R[B].object),delete R[B];delete C[S]}delete i[L.id]}function w(L){for(let C in i){let S=i[C];if(S[L.id]===void 0)continue;let R=S[L.id];for(let B in R)f(R[B].object),delete R[B];delete S[L.id]}}function F(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:P,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Qv(n,e,t){let i;function s(c){i=c}function r(c,f){n.drawArrays(i,c,f),t.update(f,i,1)}function o(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),t.update(f,i,h))}function a(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let m=0;for(let p=0;p<h;p++)m+=f[p];t.update(m,i,1)}function l(c,f,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)o(c[p],f[p],d[p]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,f,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=f[v]*d[v];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ey(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==oi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let F=w===xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Wi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ws&&!F)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=p>0,N=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:D,maxSamples:N}}function ty(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ms,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,m){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,u=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let b=r?0:i,_=b*4,y=u.clippingState||null;l.value=y,y=f(p,d,_,m);for(let D=0;D!==_;++D)y[D]=t[D];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,m,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let u=m+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,y=m;_!==v;++_,y+=4)o.copy(h[_]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function ny(n){let e=new WeakMap;function t(o,a){return a===Nh?o.mapping=fo:a===Fh&&(o.mapping=uo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nh||a===Fh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ya=4,Z1=[.125,.215,.35,.446,.526,.582],yo=20,q0=new bs,J1=new It,X0=null,Y0=0,Z0=0,J0=!1,vo=(1+Math.sqrt(5))/2,va=1/vo,$1=[new ye(-vo,va,0),new ye(vo,va,0),new ye(-va,0,vo),new ye(va,0,vo),new ye(0,vo,-va),new ye(0,vo,va),new ye(-1,1,-1),new ye(1,1,-1),new ye(-1,1,1),new ye(1,1,1)],iy=new ye,Sf=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=iy}=r;X0=this._renderer.getRenderTarget(),Y0=this._renderer.getActiveCubeFace(),Z0=this._renderer.getActiveMipmapLevel(),J0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=j1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(X0,Y0,Z0),this._renderer.xr.enabled=J0,e.scissorTest=!1,bf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fo||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),X0=this._renderer.getRenderTarget(),Y0=this._renderer.getActiveCubeFace(),Z0=this._renderer.getActiveMipmapLevel(),J0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:xa,format:oi,colorSpace:to,depthBuffer:!1},s=K1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=K1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sy(r)),this._blurMaterial=ry(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,q0)}_sceneToCubeUV(e,t,i,s,r){let l=new Bn(90,1,t,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(J1),h.toneMapping=Js,h.autoClear=!1;let p=new wn({name:"PMREM.Background",side:ui,depthWrite:!1,depthTest:!1}),v=new At(new Vi,p),g=!1,u=e.background;u?u.isColor&&(p.color.copy(u),e.background=null,g=!0):(p.color.copy(J1),g=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[b]));let y=this._cubeSize;bf(s,_*y,b>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(v,l),h.render(e,l)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=u}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fo||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=j1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bf(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,q0)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$1[(s-r-1)%$1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new At(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*yo-1),v=r/p,g=isFinite(r)?1+Math.floor(f*v):yo;g>yo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${yo}`);let u=[],b=0;for(let w=0;w<yo;++w){let F=w/v,P=Math.exp(-F*F/2);u.push(P),w===0?b+=P:w<g&&(b+=2*P)}for(let w=0;w<u.length;w++)u[w]=u[w]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let y=this._sizeLods[s],D=3*y*(s>_-ya?s-_+ya:0),N=4*(this._cubeSize-y);bf(t,D,N,3*y,2*y),l.setRenderTarget(t),l.render(h,q0)}};function sy(n){let e=[],t=[],i=[],s=n,r=n-ya+1+Z1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ya?l=Z1[o-n+ya-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,p=6,v=3,g=2,u=1,b=new Float32Array(v*p*m),_=new Float32Array(g*p*m),y=new Float32Array(u*p*m);for(let N=0;N<m;N++){let w=N%3*2/3-1,F=N>2?0:-1,P=[w,F,0,w+2/3,F,0,w+2/3,F+1,0,w,F,0,w+2/3,F+1,0,w,F+1,0];b.set(P,v*p*N),_.set(d,g*p*N);let L=[N,N,N,N,N,N];y.set(L,u*p*N)}let D=new Bt;D.setAttribute("position",new mn(b,v)),D.setAttribute("uv",new mn(_,g)),D.setAttribute("faceIndex",new mn(y,u)),e.push(D),s>ya&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function K1(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bf(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ry(n,e,t){let i=new Float32Array(yo),s=new ye(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:yo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function j1(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function Q1(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function rd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function oy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nh||l===Fh,f=l===fo||l===uo;if(c||f){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sf(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return c&&m&&m.height>0||f&&m&&s(m)?(t===null&&(t=new Sf(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ay(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ly(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(h){let d=[],m=h.index,p=h.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let _=0,y=b.length;_<y;_+=3){let D=b[_+0],N=b[_+1],w=b[_+2];d.push(D,N,N,w,w,D)}}else if(p!==void 0){let b=p.array;v=p.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let D=_+0,N=_+1,w=_+2;d.push(D,N,N,w,w,D)}}else return;let g=new(B0(d)?cl:ll)(d,1);g.version=v;let u=r.get(h);u&&e.remove(u),r.set(h,g)}function f(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function cy(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function c(d,m,p){p!==0&&(n.drawElementsInstanced(i,m,r,d*o,p),t.update(m,i,p))}function f(d,m,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,p);let g=0;for(let u=0;u<p;u++)g+=m[u];t.update(g,i,1)}function h(d,m,p,v){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)c(d[u]/o,m[u],v[u]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,v,0,p);let u=0;for(let b=0;b<p;b++)u+=m[b]*v[b];t.update(u,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function hy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fy(n,e,t){let i=new WeakMap,s=new jt;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==h){let P=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;m===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let N=new Float32Array(y*D*4*h),w=new rl(N,y,D,h);w.type=ws,w.needsUpdate=!0;let F=_*4;for(let L=0;L<h;L++){let C=g[L],S=u[L],R=b[L],B=y*D*4*L;for(let W=0;W<C.count;W++){let V=W*F;m===!0&&(s.fromBufferAttribute(C,W),N[B+V+0]=s.x,N[B+V+1]=s.y,N[B+V+2]=s.z,N[B+V+3]=0),p===!0&&(s.fromBufferAttribute(S,W),N[B+V+4]=s.x,N[B+V+5]=s.y,N[B+V+6]=s.z,N[B+V+7]=0),v===!0&&(s.fromBufferAttribute(R,W),N[B+V+8]=s.x,N[B+V+9]=s.y,N[B+V+10]=s.z,N[B+V+11]=R.itemSize===4?s.w:1)}}d={count:h,texture:w,size:new it(y,D)},i.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function uy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var vm=new Qn,em=new xl(1,1),ym=new rl,_m=new sh,bm=new fl,tm=[],nm=[],im=new Float32Array(16),sm=new Float32Array(9),rm=new Float32Array(4);function ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=tm[s];if(r===void 0&&(r=new Float32Array(s),tm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function On(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tf(n,e){let t=nm[e];t===void 0&&(t=new Int32Array(e),nm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2fv(this.addr,e),Vn(t,e)}}function my(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(On(t,e))return;n.uniform3fv(this.addr,e),Vn(t,e)}}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4fv(this.addr,e),Vn(t,e)}}function xy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(On(t,i))return;rm.set(i),n.uniformMatrix2fv(this.addr,!1,rm),Vn(t,i)}}function vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(On(t,i))return;sm.set(i),n.uniformMatrix3fv(this.addr,!1,sm),Vn(t,i)}}function yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(On(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(On(t,i))return;im.set(i),n.uniformMatrix4fv(this.addr,!1,im),Vn(t,i)}}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2iv(this.addr,e),Vn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3iv(this.addr,e),Vn(t,e)}}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4iv(this.addr,e),Vn(t,e)}}function wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(On(t,e))return;n.uniform2uiv(this.addr,e),Vn(t,e)}}function Ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(On(t,e))return;n.uniform3uiv(this.addr,e),Vn(t,e)}}function Ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(On(t,e))return;n.uniform4uiv(this.addr,e),Vn(t,e)}}function Cy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(em.compareFunction=k0,r=em):r=vm,t.setTexture2D(e||r,s)}function Ry(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_m,s)}function Py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||bm,s)}function Iy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ym,s)}function Ly(n){switch(n){case 5126:return dy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return vy;case 35676:return yy;case 5124:case 35670:return _y;case 35667:case 35671:return by;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return wy;case 36294:return Ty;case 36295:return Ay;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}function Dy(n,e){n.uniform1fv(this.addr,e)}function Uy(n,e){let t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function Ny(n,e){let t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function Fy(n,e){let t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function ky(n,e){let t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zy(n,e){let t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function By(n,e){let t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Oy(n,e){n.uniform1iv(this.addr,e)}function Vy(n,e){n.uniform2iv(this.addr,e)}function Gy(n,e){n.uniform3iv(this.addr,e)}function Hy(n,e){n.uniform4iv(this.addr,e)}function Wy(n,e){n.uniform1uiv(this.addr,e)}function qy(n,e){n.uniform2uiv(this.addr,e)}function Xy(n,e){n.uniform3uiv(this.addr,e)}function Yy(n,e){n.uniform4uiv(this.addr,e)}function Zy(n,e,t){let i=this.cache,s=e.length,r=Tf(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vm,r[o])}function Jy(n,e,t){let i=this.cache,s=e.length,r=Tf(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_m,r[o])}function $y(n,e,t){let i=this.cache,s=e.length,r=Tf(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bm,r[o])}function Ky(n,e,t){let i=this.cache,s=e.length,r=Tf(t,s);On(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ym,r[o])}function jy(n){switch(n){case 5126:return Dy;case 35664:return Uy;case 35665:return Ny;case 35666:return Fy;case 35674:return ky;case 35675:return zy;case 35676:return By;case 5124:case 35670:return Oy;case 35667:case 35671:return Vy;case 35668:case 35672:return Gy;case 35669:case 35673:return Hy;case 5125:return Wy;case 36294:return qy;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Ky}}var K0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ly(t.type)}},j0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},Q0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},$0=/(\w+)(\])?(\[|\.)?/g;function om(n,e){n.seq.push(e),n.map[e.id]=e}function Qy(n,e,t){let i=n.name,s=i.length;for($0.lastIndex=0;;){let r=$0.exec(i),o=$0.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){om(t,c===void 0?new K0(a,n,e):new j0(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Q0(a),om(t,h)),t=h}}}var _a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qy(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function am(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var e5=37297,t5=0;function n5(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var lm=new Ut;function i5(n){Jt._getMatrix(lm,Jt.workingColorSpace,n);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(n)){case il:return[e,"LinearTransferOETF"];case ln:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+n5(n.getShaderSource(e),o)}else return s}function s5(n,e){let t=i5(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r5(n,e){let t;switch(e){case _1:t="Linear";break;case b1:t="Reinhard";break;case M1:t="Cineon";break;case S1:t="ACESFilmic";break;case T1:t="AgX";break;case A1:t="Neutral";break;case w1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mf=new ye;function o5(){Jt.getLuminanceCoefficients(Mf);let n=Mf.x.toFixed(4),e=Mf.y.toFixed(4),t=Mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a5(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ol).join(`
`)}function l5(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function c5(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ol(n){return n!==""}function hm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h5=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(n){return n.replace(h5,u5)}var f5=new Map;function u5(n,e){let t=Ot[e];if(t===void 0){let i=f5.get(e);if(i!==void 0)t=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ed(t)}var d5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(n){return n.replace(d5,p5)}function p5(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m5(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===M0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ss&&(e="SHADOWMAP_TYPE_VSM"),e}function g5(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fo:case uo:e="ENVMAP_TYPE_CUBE";break;case Dl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x5(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function v5(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case v1:e="ENVMAP_BLENDING_MIX";break;case y1:e="ENVMAP_BLENDING_ADD";break}return e}function y5(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function _5(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=m5(t),c=g5(t),f=x5(t),h=v5(t),d=y5(t),m=a5(t),p=l5(r),v=s.createProgram(),g,u,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ol).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ol).join(`
`),u.length>0&&(u+=`
`)):(g=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ol).join(`
`),u=[dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Js?"#define TONE_MAPPING":"",t.toneMapping!==Js?Ot.tonemapping_pars_fragment:"",t.toneMapping!==Js?r5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,s5("linearToOutputTexel",t.outputColorSpace),o5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ol).join(`
`)),o=ed(o),o=hm(o,t),o=fm(o,t),a=ed(a),a=hm(a,t),a=fm(a,t),o=um(o),a=um(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===z0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===z0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=b+g+o,y=b+u+a,D=am(s,s.VERTEX_SHADER,_),N=am(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,N),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(D).trim(),B=s.getShaderInfoLog(N).trim(),W=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,D,N);else{let ee=cm(s,D,"vertex"),z=cm(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+S+`
`+ee+`
`+z)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(R===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:W,programLog:S,vertexShader:{log:R,prefix:g},fragmentShader:{log:B,prefix:u}})}s.deleteShader(D),s.deleteShader(N),F=new _a(s,v),P=c5(s,v)}let F;this.getUniforms=function(){return F===void 0&&w(this),F};let P;this.getAttributes=function(){return P===void 0&&w(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,e5)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t5++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=N,this}var b5=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new nd(e),t.set(e,i)),i}},nd=class{constructor(e){this.id=b5++,this.code=e,this.usedTimes=0}};function M5(n,e,t,i,s,r,o){let a=new al,l=new td,c=new Set,f=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(P){return c.add(P),P===0?"uv":`uv${P}`}function g(P,L,C,S,R){let B=S.fog,W=R.geometry,V=P.isMeshStandardMaterial?S.environment:null,ee=(P.isMeshStandardMaterial?t:e).get(P.envMap||V),z=ee&&ee.mapping===Dl?ee.image.height:null,se=p[P.type];P.precision!==null&&(m=s.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));let J=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=J!==void 0?J.length:0,ne=0;W.morphAttributes.position!==void 0&&(ne=1),W.morphAttributes.normal!==void 0&&(ne=2),W.morphAttributes.color!==void 0&&(ne=3);let De,fe,Q,_e;if(se){let E=Ts[se];De=E.vertexShader,fe=E.fragmentShader}else De=P.vertexShader,fe=P.fragmentShader,l.update(P),Q=l.getVertexShaderID(P),_e=l.getFragmentShaderID(P);let ae=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),Ae=R.isInstancedMesh===!0,ue=R.isBatchedMesh===!0,Ce=!!P.map,pe=!!P.matcap,re=!!ee,k=!!P.aoMap,we=!!P.lightMap,Re=!!P.bumpMap,Oe=!!P.normalMap,Ue=!!P.displacementMap,Ye=!!P.emissiveMap,We=!!P.metalnessMap,U=!!P.roughnessMap,I=P.anisotropy>0,me=P.clearcoat>0,ve=P.dispersion>0,Se=P.iridescence>0,Pe=P.sheen>0,Xe=P.transmission>0,ke=I&&!!P.anisotropyMap,He=me&&!!P.clearcoatMap,Qe=me&&!!P.clearcoatNormalMap,Be=me&&!!P.clearcoatRoughnessMap,Je=Se&&!!P.iridescenceMap,et=Se&&!!P.iridescenceThicknessMap,je=Pe&&!!P.sheenColorMap,M=Pe&&!!P.sheenRoughnessMap,H=!!P.specularMap,$=!!P.specularColorMap,ce=!!P.specularIntensityMap,O=Xe&&!!P.transmissionMap,be=Xe&&!!P.thicknessMap,K=!!P.gradientMap,he=!!P.alphaMap,xe=P.alphaTest>0,ie=!!P.alphaHash,x=!!P.extensions,A=Js;P.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(A=n.toneMapping);let T={shaderID:se,shaderType:P.type,shaderName:P.name,vertexShader:De,fragmentShader:fe,defines:P.defines,customVertexShaderID:Q,customFragmentShaderID:_e,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:ue,batchingColor:ue&&R._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&R.instanceColor!==null,instancingMorph:Ae&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:to,alphaToCoverage:!!P.alphaToCoverage,map:Ce,matcap:pe,envMap:re,envMapMode:re&&ee.mapping,envMapCubeUVHeight:z,aoMap:k,lightMap:we,bumpMap:Re,normalMap:Oe,displacementMap:d&&Ue,emissiveMap:Ye,normalMapObjectSpace:Oe&&P.normalMapType===P1,normalMapTangentSpace:Oe&&P.normalMapType===F0,metalnessMap:We,roughnessMap:U,anisotropy:I,anisotropyMap:ke,clearcoat:me,clearcoatMap:He,clearcoatNormalMap:Qe,clearcoatRoughnessMap:Be,dispersion:ve,iridescence:Se,iridescenceMap:Je,iridescenceThicknessMap:et,sheen:Pe,sheenColorMap:je,sheenRoughnessMap:M,specularMap:H,specularColorMap:$,specularIntensityMap:ce,transmission:Xe,transmissionMap:O,thicknessMap:be,gradientMap:K,opaque:P.transparent===!1&&P.blending===jr&&P.alphaToCoverage===!1,alphaMap:he,alphaTest:xe,alphaHash:ie,combine:P.combine,mapUv:Ce&&v(P.map.channel),aoMapUv:k&&v(P.aoMap.channel),lightMapUv:we&&v(P.lightMap.channel),bumpMapUv:Re&&v(P.bumpMap.channel),normalMapUv:Oe&&v(P.normalMap.channel),displacementMapUv:Ue&&v(P.displacementMap.channel),emissiveMapUv:Ye&&v(P.emissiveMap.channel),metalnessMapUv:We&&v(P.metalnessMap.channel),roughnessMapUv:U&&v(P.roughnessMap.channel),anisotropyMapUv:ke&&v(P.anisotropyMap.channel),clearcoatMapUv:He&&v(P.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&v(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&v(P.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(P.iridescenceThicknessMap.channel),sheenColorMapUv:je&&v(P.sheenColorMap.channel),sheenRoughnessMapUv:M&&v(P.sheenRoughnessMap.channel),specularMapUv:H&&v(P.specularMap.channel),specularColorMapUv:$&&v(P.specularColorMap.channel),specularIntensityMapUv:ce&&v(P.specularIntensityMap.channel),transmissionMapUv:O&&v(P.transmissionMap.channel),thicknessMapUv:be&&v(P.thicknessMap.channel),alphaMapUv:he&&v(P.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Oe||I),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!W.attributes.uv&&(Ce||he),fog:!!B,useFog:P.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:j,skinning:R.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:A,decodeVideoTexture:Ce&&P.map.isVideoTexture===!0&&Jt.getTransfer(P.map.colorSpace)===ln,decodeVideoTextureEmissive:Ye&&P.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(P.emissiveMap.colorSpace)===ln,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===_n,flipSided:P.side===ui,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:x&&P.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(x&&P.extensions.multiDraw===!0||ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return T.vertexUv1s=c.has(1),T.vertexUv2s=c.has(2),T.vertexUv3s=c.has(3),c.clear(),T}function u(P){let L=[];if(P.shaderID?L.push(P.shaderID):(L.push(P.customVertexShaderID),L.push(P.customFragmentShaderID)),P.defines!==void 0)for(let C in P.defines)L.push(C),L.push(P.defines[C]);return P.isRawShaderMaterial===!1&&(b(L,P),_(L,P),L.push(n.outputColorSpace)),L.push(P.customProgramCacheKey),L.join()}function b(P,L){P.push(L.precision),P.push(L.outputColorSpace),P.push(L.envMapMode),P.push(L.envMapCubeUVHeight),P.push(L.mapUv),P.push(L.alphaMapUv),P.push(L.lightMapUv),P.push(L.aoMapUv),P.push(L.bumpMapUv),P.push(L.normalMapUv),P.push(L.displacementMapUv),P.push(L.emissiveMapUv),P.push(L.metalnessMapUv),P.push(L.roughnessMapUv),P.push(L.anisotropyMapUv),P.push(L.clearcoatMapUv),P.push(L.clearcoatNormalMapUv),P.push(L.clearcoatRoughnessMapUv),P.push(L.iridescenceMapUv),P.push(L.iridescenceThicknessMapUv),P.push(L.sheenColorMapUv),P.push(L.sheenRoughnessMapUv),P.push(L.specularMapUv),P.push(L.specularColorMapUv),P.push(L.specularIntensityMapUv),P.push(L.transmissionMapUv),P.push(L.thicknessMapUv),P.push(L.combine),P.push(L.fogExp2),P.push(L.sizeAttenuation),P.push(L.morphTargetsCount),P.push(L.morphAttributeCount),P.push(L.numDirLights),P.push(L.numPointLights),P.push(L.numSpotLights),P.push(L.numSpotLightMaps),P.push(L.numHemiLights),P.push(L.numRectAreaLights),P.push(L.numDirLightShadows),P.push(L.numPointLightShadows),P.push(L.numSpotLightShadows),P.push(L.numSpotLightShadowsWithMaps),P.push(L.numLightProbes),P.push(L.shadowMapType),P.push(L.toneMapping),P.push(L.numClippingPlanes),P.push(L.numClipIntersection),P.push(L.depthPacking)}function _(P,L){a.disableAll(),L.supportsVertexTextures&&a.enable(0),L.instancing&&a.enable(1),L.instancingColor&&a.enable(2),L.instancingMorph&&a.enable(3),L.matcap&&a.enable(4),L.envMap&&a.enable(5),L.normalMapObjectSpace&&a.enable(6),L.normalMapTangentSpace&&a.enable(7),L.clearcoat&&a.enable(8),L.iridescence&&a.enable(9),L.alphaTest&&a.enable(10),L.vertexColors&&a.enable(11),L.vertexAlphas&&a.enable(12),L.vertexUv1s&&a.enable(13),L.vertexUv2s&&a.enable(14),L.vertexUv3s&&a.enable(15),L.vertexTangents&&a.enable(16),L.anisotropy&&a.enable(17),L.alphaHash&&a.enable(18),L.batching&&a.enable(19),L.dispersion&&a.enable(20),L.batchingColor&&a.enable(21),P.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.reverseDepthBuffer&&a.enable(4),L.skinning&&a.enable(5),L.morphTargets&&a.enable(6),L.morphNormals&&a.enable(7),L.morphColors&&a.enable(8),L.premultipliedAlpha&&a.enable(9),L.shadowMapEnabled&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),L.decodeVideoTextureEmissive&&a.enable(20),L.alphaToCoverage&&a.enable(21),P.push(a.mask)}function y(P){let L=p[P.type],C;if(L){let S=Ts[L];C=vf.clone(S.uniforms)}else C=P.uniforms;return C}function D(P,L){let C;for(let S=0,R=f.length;S<R;S++){let B=f[S];if(B.cacheKey===L){C=B,++C.usedTimes;break}}return C===void 0&&(C=new _5(n,L,P,r),f.push(C)),C}function N(P){if(--P.usedTimes===0){let L=f.indexOf(P);f[L]=f[f.length-1],f.pop(),P.destroy()}}function w(P){l.remove(P)}function F(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:D,releaseProgram:N,releaseShaderCache:w,programs:f,dispose:F}}function S5(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function w5(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,m,p,v,g){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:d,material:m,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},n[e]=u):(u.id=h.id,u.object=h,u.geometry=d,u.material=m,u.groupOrder=p,u.renderOrder=h.renderOrder,u.z=v,u.group=g),e++,u}function a(h,d,m,p,v,g){let u=o(h,d,m,p,v,g);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(h,d,m,p,v,g){let u=o(h,d,m,p,v,g);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(h,d){t.length>1&&t.sort(h||w5),i.length>1&&i.sort(d||pm),s.length>1&&s.sort(d||pm)}function f(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:f,sort:c}}function T5(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new mm,n.set(i,[o])):s>=r.length?(o=new mm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function A5(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ye,color:new It};break;case"SpotLight":t={position:new ye,direction:new ye,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ye,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ye,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new ye,halfWidth:new ye,halfHeight:new ye};break}return n[e.id]=t,t}}}function E5(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var C5=0;function R5(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function P5(n){let e=new A5,t=E5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ye);let s=new ye,r=new yn,o=new yn;function a(c){let f=0,h=0,d=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let m=0,p=0,v=0,g=0,u=0,b=0,_=0,y=0,D=0,N=0,w=0;c.sort(R5);for(let P=0,L=c.length;P<L;P++){let C=c[P],S=C.color,R=C.intensity,B=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=S.r*R,h+=S.g*R,d+=S.b*R;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],R);w++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,z=t.get(C);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=C.shadow.matrix,b++}i.directional[m]=V,m++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(S).multiplyScalar(R),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[v]=V;let ee=C.shadow;if(C.map&&(i.spotLightMap[D]=C.map,D++,ee.updateMatrices(C),C.castShadow&&N++),i.spotLightMatrix[v]=ee.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,i.spotShadow[v]=z,i.spotShadowMap[v]=W,y++}v++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(S).multiplyScalar(R),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let ee=C.shadow,z=t.get(C);z.shadowIntensity=ee.intensity,z.shadowBias=ee.bias,z.shadowNormalBias=ee.normalBias,z.shadowRadius=ee.radius,z.shadowMapSize=ee.mapSize,z.shadowCameraNear=ee.camera.near,z.shadowCameraFar=ee.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=C.shadow.matrix,_++}i.point[p]=V,p++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(R),V.groundColor.copy(C.groundColor).multiplyScalar(R),i.hemi[u]=V,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;let F=i.hash;(F.directionalLength!==m||F.pointLength!==p||F.spotLength!==v||F.rectAreaLength!==g||F.hemiLength!==u||F.numDirectionalShadows!==b||F.numPointShadows!==_||F.numSpotShadows!==y||F.numSpotMaps!==D||F.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=p,i.hemi.length=u,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+D-N,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=w,F.directionalLength=m,F.pointLength=p,F.spotLength=v,F.rectAreaLength=g,F.hemiLength=u,F.numDirectionalShadows=b,F.numPointShadows=_,F.numSpotShadows=y,F.numSpotMaps=D,F.numLightProbes=w,i.version=C5++)}function l(c,f){let h=0,d=0,m=0,p=0,v=0,g=f.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let _=c[u];if(_.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(_.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:i}}function gm(n){let e=new P5(n),t=[],i=[];function s(f){c.camera=f,t.length=0,i.length=0}function r(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function l(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function I5(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new gm(n),e.set(s,[a])):r>=o.length?(a=new gm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var L5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U5(n,e,t){let i=new da,s=new it,r=new it,o=new jt,a=new ph({depthPacking:R1}),l=new mh,c={},f=t.maxTextureSize,h={[Ws]:ui,[ui]:Ws,[_n]:_n},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:L5,fragmentShader:D5}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new At(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=M0;let u=this.type;this.render=function(N,w,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;let P=n.getRenderTarget(),L=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Zs),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let R=u!==Ss&&this.type===Ss,B=u===Ss&&this.type!==Ss;for(let W=0,V=N.length;W<V;W++){let ee=N[W],z=ee.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let se=z.getFrameExtents();if(s.multiply(se),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/se.x),s.x=r.x*se.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/se.y),s.y=r.y*se.y,z.mapSize.y=r.y)),z.map===null||R===!0||B===!0){let te=this.type!==Ss?{minFilter:Jn,magFilter:Jn}:{};z.map!==null&&z.map.dispose(),z.map=new fi(s.x,s.y,te),z.map.texture.name=ee.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let J=z.getViewportCount();for(let te=0;te<J;te++){let ne=z.getViewport(te);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),S.viewport(o),z.updateMatrices(ee,te),i=z.getFrustum(),y(w,F,z.camera,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Ss&&b(z,F),z.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(P,L,C)};function b(N,w){let F=e.update(v);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,m.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new fi(s.x,s.y)),d.uniforms.shadow_pass.value=N.map.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,n.setRenderTarget(N.mapPass),n.clear(),n.renderBufferDirect(w,null,F,d,v,null),m.uniforms.shadow_pass.value=N.mapPass.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,n.setRenderTarget(N.map),n.clear(),n.renderBufferDirect(w,null,F,m,v,null)}function _(N,w,F,P){let L=null,C=F.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(C!==void 0)L=C;else if(L=F.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let S=L.uuid,R=w.uuid,B=c[S];B===void 0&&(B={},c[S]=B);let W=B[R];W===void 0&&(W=L.clone(),B[R]=W,w.addEventListener("dispose",D)),L=W}if(L.visible=w.visible,L.wireframe=w.wireframe,P===Ss?L.side=w.shadowSide!==null?w.shadowSide:w.side:L.side=w.shadowSide!==null?w.shadowSide:h[w.side],L.alphaMap=w.alphaMap,L.alphaTest=w.alphaTest,L.map=w.map,L.clipShadows=w.clipShadows,L.clippingPlanes=w.clippingPlanes,L.clipIntersection=w.clipIntersection,L.displacementMap=w.displacementMap,L.displacementScale=w.displacementScale,L.displacementBias=w.displacementBias,L.wireframeLinewidth=w.wireframeLinewidth,L.linewidth=w.linewidth,F.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let S=n.properties.get(L);S.light=F}return L}function y(N,w,F,P,L){if(N.visible===!1)return;if(N.layers.test(w.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&L===Ss)&&(!N.frustumCulled||i.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,N.matrixWorld);let R=e.update(N),B=N.material;if(Array.isArray(B)){let W=R.groups;for(let V=0,ee=W.length;V<ee;V++){let z=W[V],se=B[z.materialIndex];if(se&&se.visible){let J=_(N,se,P,L);N.onBeforeShadow(n,N,w,F,R,J,z),n.renderBufferDirect(F,null,R,J,N,z),N.onAfterShadow(n,N,w,F,R,J,z)}}}else if(B.visible){let W=_(N,B,P,L);N.onBeforeShadow(n,N,w,F,R,W,null),n.renderBufferDirect(F,null,R,W,N,null),N.onAfterShadow(n,N,w,F,R,W,null)}}let S=N.children;for(let R=0,B=S.length;R<B;R++)y(S[R],w,F,P,L)}function D(N){N.target.removeEventListener("dispose",D);for(let F in c){let P=c[F],L=N.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}}var N5={[Eh]:Ch,[Rh]:Lh,[Ph]:Dh,[Qr]:Ih,[Ch]:Eh,[Lh]:Rh,[Dh]:Ph,[Ih]:Qr};function F5(n,e){function t(){let O=!1,be=new jt,K=null,he=new jt(0,0,0,0);return{setMask:function(xe){K!==xe&&!O&&(n.colorMask(xe,xe,xe,xe),K=xe)},setLocked:function(xe){O=xe},setClear:function(xe,ie,x,A,T){T===!0&&(xe*=A,ie*=A,x*=A),be.set(xe,ie,x,A),he.equals(be)===!1&&(n.clearColor(xe,ie,x,A),he.copy(be))},reset:function(){O=!1,K=null,he.set(-1,0,0,0)}}}function i(){let O=!1,be=!1,K=null,he=null,xe=null;return{setReversed:function(ie){if(be!==ie){let x=e.get("EXT_clip_control");be?x.clipControlEXT(x.LOWER_LEFT_EXT,x.ZERO_TO_ONE_EXT):x.clipControlEXT(x.LOWER_LEFT_EXT,x.NEGATIVE_ONE_TO_ONE_EXT);let A=xe;xe=null,this.setClear(A)}be=ie},getReversed:function(){return be},setTest:function(ie){ie?ae(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(ie){K!==ie&&!O&&(n.depthMask(ie),K=ie)},setFunc:function(ie){if(be&&(ie=N5[ie]),he!==ie){switch(ie){case Eh:n.depthFunc(n.NEVER);break;case Ch:n.depthFunc(n.ALWAYS);break;case Rh:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case Ph:n.depthFunc(n.EQUAL);break;case Ih:n.depthFunc(n.GEQUAL);break;case Lh:n.depthFunc(n.GREATER);break;case Dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ie}},setLocked:function(ie){O=ie},setClear:function(ie){xe!==ie&&(be&&(ie=1-ie),n.clearDepth(ie),xe=ie)},reset:function(){O=!1,K=null,he=null,xe=null,be=!1}}}function s(){let O=!1,be=null,K=null,he=null,xe=null,ie=null,x=null,A=null,T=null;return{setTest:function(E){O||(E?ae(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(E){be!==E&&!O&&(n.stencilMask(E),be=E)},setFunc:function(E,X,q){(K!==E||he!==X||xe!==q)&&(n.stencilFunc(E,X,q),K=E,he=X,xe=q)},setOp:function(E,X,q){(ie!==E||x!==X||A!==q)&&(n.stencilOp(E,X,q),ie=E,x=X,A=q)},setLocked:function(E){O=E},setClear:function(E){T!==E&&(n.clearStencil(E),T=E)},reset:function(){O=!1,be=null,K=null,he=null,xe=null,ie=null,x=null,A=null,T=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},h={},d=new WeakMap,m=[],p=null,v=!1,g=null,u=null,b=null,_=null,y=null,D=null,N=null,w=new It(0,0,0),F=0,P=!1,L=null,C=null,S=null,R=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=ee>=2);let se=null,J={},te=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),De=new jt().fromArray(te),fe=new jt().fromArray(ne);function Q(O,be,K,he){let xe=new Uint8Array(4),ie=n.createTexture();n.bindTexture(O,ie),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let x=0;x<K;x++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(be+x,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ie}let _e={};_e[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Qr),Re(!1),Oe(b0),ae(n.CULL_FACE),k(Zs);function ae(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function j(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function Ae(O,be){return h[O]!==be?(n.bindFramebuffer(O,be),h[O]=be,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=be),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=be),!0):!1}function ue(O,be){let K=m,he=!1;if(O){K=d.get(be),K===void 0&&(K=[],d.set(be,K));let xe=O.textures;if(K.length!==xe.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,x=xe.length;ie<x;ie++)K[ie]=n.COLOR_ATTACHMENT0+ie;K.length=xe.length,he=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,he=!0);he&&n.drawBuffers(K)}function Ce(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let pe={[vr]:n.FUNC_ADD,[t1]:n.FUNC_SUBTRACT,[n1]:n.FUNC_REVERSE_SUBTRACT};pe[i1]=n.MIN,pe[s1]=n.MAX;let re={[r1]:n.ZERO,[o1]:n.ONE,[a1]:n.SRC_COLOR,[Kc]:n.SRC_ALPHA,[d1]:n.SRC_ALPHA_SATURATE,[f1]:n.DST_COLOR,[c1]:n.DST_ALPHA,[l1]:n.ONE_MINUS_SRC_COLOR,[jc]:n.ONE_MINUS_SRC_ALPHA,[u1]:n.ONE_MINUS_DST_COLOR,[h1]:n.ONE_MINUS_DST_ALPHA,[p1]:n.CONSTANT_COLOR,[m1]:n.ONE_MINUS_CONSTANT_COLOR,[g1]:n.CONSTANT_ALPHA,[x1]:n.ONE_MINUS_CONSTANT_ALPHA};function k(O,be,K,he,xe,ie,x,A,T,E){if(O===Zs){v===!0&&(j(n.BLEND),v=!1);return}if(v===!1&&(ae(n.BLEND),v=!0),O!==e1){if(O!==g||E!==P){if((u!==vr||y!==vr)&&(n.blendEquation(n.FUNC_ADD),u=vr,y=vr),E)switch(O){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFunc(n.ONE,n.ONE);break;case S0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case w0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case S0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case w0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,_=null,D=null,N=null,w.set(0,0,0),F=0,g=O,P=E}return}xe=xe||be,ie=ie||K,x=x||he,(be!==u||xe!==y)&&(n.blendEquationSeparate(pe[be],pe[xe]),u=be,y=xe),(K!==b||he!==_||ie!==D||x!==N)&&(n.blendFuncSeparate(re[K],re[he],re[ie],re[x]),b=K,_=he,D=ie,N=x),(A.equals(w)===!1||T!==F)&&(n.blendColor(A.r,A.g,A.b,T),w.copy(A),F=T),g=O,P=!1}function we(O,be){O.side===_n?j(n.CULL_FACE):ae(n.CULL_FACE);let K=O.side===ui;be&&(K=!K),Re(K),O.blending===jr&&O.transparent===!1?k(Zs):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let he=O.stencilWrite;a.setTest(he),he&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){L!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),L=O)}function Oe(O){O!==Kp?(ae(n.CULL_FACE),O!==C&&(O===b0?n.cullFace(n.BACK):O===jp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),C=O}function Ue(O){O!==S&&(V&&n.lineWidth(O),S=O)}function Ye(O,be,K){O?(ae(n.POLYGON_OFFSET_FILL),(R!==be||B!==K)&&(n.polygonOffset(be,K),R=be,B=K)):j(n.POLYGON_OFFSET_FILL)}function We(O){O?ae(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function U(O){O===void 0&&(O=n.TEXTURE0+W-1),se!==O&&(n.activeTexture(O),se=O)}function I(O,be,K){K===void 0&&(se===null?K=n.TEXTURE0+W-1:K=se);let he=J[K];he===void 0&&(he={type:void 0,texture:void 0},J[K]=he),(he.type!==O||he.texture!==be)&&(se!==K&&(n.activeTexture(K),se=K),n.bindTexture(O,be||_e[O]),he.type=O,he.texture=be)}function me(){let O=J[se];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xe(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Je(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function je(O){De.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),De.copy(O))}function M(O){fe.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function H(O,be){let K=c.get(be);K===void 0&&(K=new WeakMap,c.set(be,K));let he=K.get(O);he===void 0&&(he=n.getUniformBlockIndex(be,O.name),K.set(O,he))}function $(O,be){let he=c.get(be).get(O);l.get(be)!==he&&(n.uniformBlockBinding(be,he,O.__bindingPointIndex),l.set(be,he))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},se=null,J={},h={},d=new WeakMap,m=[],p=null,v=!1,g=null,u=null,b=null,_=null,y=null,D=null,N=null,w=new It(0,0,0),F=0,P=!1,L=null,C=null,S=null,R=null,B=null,De.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:j,bindFramebuffer:Ae,drawBuffers:ue,useProgram:Ce,setBlending:k,setMaterial:we,setFlipSided:Re,setCullFace:Oe,setLineWidth:Ue,setPolygonOffset:Ye,setScissorTest:We,activeTexture:U,bindTexture:I,unbindTexture:me,compressedTexImage2D:ve,compressedTexImage3D:Se,texImage2D:Je,texImage3D:et,updateUBOMapping:H,uniformBlockBinding:$,texStorage2D:Qe,texStorage3D:Be,texSubImage2D:Pe,texSubImage3D:Xe,compressedTexSubImage2D:ke,compressedTexSubImage3D:He,scissor:je,viewport:M,reset:ce}}function k5(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,f=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,I){return m?new OffscreenCanvas(U,I):ca("canvas")}function v(U,I,me){let ve=1,Se=We(U);if((Se.width>me||Se.height>me)&&(ve=me/Math.max(Se.width,Se.height)),ve<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Pe=Math.floor(ve*Se.width),Xe=Math.floor(ve*Se.height);h===void 0&&(h=p(Pe,Xe));let ke=I?p(Pe,Xe):h;return ke.width=Pe,ke.height=Xe,ke.getContext("2d").drawImage(U,0,0,Pe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+Pe+"x"+Xe+")."),ke}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),U;return U}function g(U){return U.generateMipmaps}function u(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,I,me,ve,Se=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Pe=I;if(I===n.RED&&(me===n.FLOAT&&(Pe=n.R32F),me===n.HALF_FLOAT&&(Pe=n.R16F),me===n.UNSIGNED_BYTE&&(Pe=n.R8)),I===n.RED_INTEGER&&(me===n.UNSIGNED_BYTE&&(Pe=n.R8UI),me===n.UNSIGNED_SHORT&&(Pe=n.R16UI),me===n.UNSIGNED_INT&&(Pe=n.R32UI),me===n.BYTE&&(Pe=n.R8I),me===n.SHORT&&(Pe=n.R16I),me===n.INT&&(Pe=n.R32I)),I===n.RG&&(me===n.FLOAT&&(Pe=n.RG32F),me===n.HALF_FLOAT&&(Pe=n.RG16F),me===n.UNSIGNED_BYTE&&(Pe=n.RG8)),I===n.RG_INTEGER&&(me===n.UNSIGNED_BYTE&&(Pe=n.RG8UI),me===n.UNSIGNED_SHORT&&(Pe=n.RG16UI),me===n.UNSIGNED_INT&&(Pe=n.RG32UI),me===n.BYTE&&(Pe=n.RG8I),me===n.SHORT&&(Pe=n.RG16I),me===n.INT&&(Pe=n.RG32I)),I===n.RGB_INTEGER&&(me===n.UNSIGNED_BYTE&&(Pe=n.RGB8UI),me===n.UNSIGNED_SHORT&&(Pe=n.RGB16UI),me===n.UNSIGNED_INT&&(Pe=n.RGB32UI),me===n.BYTE&&(Pe=n.RGB8I),me===n.SHORT&&(Pe=n.RGB16I),me===n.INT&&(Pe=n.RGB32I)),I===n.RGBA_INTEGER&&(me===n.UNSIGNED_BYTE&&(Pe=n.RGBA8UI),me===n.UNSIGNED_SHORT&&(Pe=n.RGBA16UI),me===n.UNSIGNED_INT&&(Pe=n.RGBA32UI),me===n.BYTE&&(Pe=n.RGBA8I),me===n.SHORT&&(Pe=n.RGBA16I),me===n.INT&&(Pe=n.RGBA32I)),I===n.RGB&&me===n.UNSIGNED_INT_5_9_9_9_REV&&(Pe=n.RGB9_E5),I===n.RGBA){let Xe=Se?il:Jt.getTransfer(ve);me===n.FLOAT&&(Pe=n.RGBA32F),me===n.HALF_FLOAT&&(Pe=n.RGBA16F),me===n.UNSIGNED_BYTE&&(Pe=Xe===ln?n.SRGB8_ALPHA8:n.RGBA8),me===n.UNSIGNED_SHORT_4_4_4_4&&(Pe=n.RGBA4),me===n.UNSIGNED_SHORT_5_5_5_1&&(Pe=n.RGB5_A1)}return(Pe===n.R16F||Pe===n.R32F||Pe===n.RG16F||Pe===n.RG32F||Pe===n.RGBA16F||Pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Pe}function y(U,I){let me;return U?I===null||I===Sr||I===po?me=n.DEPTH24_STENCIL8:I===ws?me=n.DEPTH32F_STENCIL8:I===ga&&(me=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Sr||I===po?me=n.DEPTH_COMPONENT24:I===ws?me=n.DEPTH_COMPONENT32F:I===ga&&(me=n.DEPTH_COMPONENT16),me}function D(U,I){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==Jn&&U.minFilter!==Un?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function N(U){let I=U.target;I.removeEventListener("dispose",N),F(I),I.isVideoTexture&&f.delete(I)}function w(U){let I=U.target;I.removeEventListener("dispose",w),L(I)}function F(U){let I=i.get(U);if(I.__webglInit===void 0)return;let me=U.source,ve=d.get(me);if(ve){let Se=ve[I.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&P(U),Object.keys(ve).length===0&&d.delete(me)}i.remove(U)}function P(U){let I=i.get(U);n.deleteTexture(I.__webglTexture);let me=U.source,ve=d.get(me);delete ve[I.__cacheKey],o.memory.textures--}function L(U){let I=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(I.__webglFramebuffer[ve]))for(let Se=0;Se<I.__webglFramebuffer[ve].length;Se++)n.deleteFramebuffer(I.__webglFramebuffer[ve][Se]);else n.deleteFramebuffer(I.__webglFramebuffer[ve]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ve])}else{if(Array.isArray(I.__webglFramebuffer))for(let ve=0;ve<I.__webglFramebuffer.length;ve++)n.deleteFramebuffer(I.__webglFramebuffer[ve]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ve=0;ve<I.__webglColorRenderbuffer.length;ve++)I.__webglColorRenderbuffer[ve]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ve]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let me=U.textures;for(let ve=0,Se=me.length;ve<Se;ve++){let Pe=i.get(me[ve]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),o.memory.textures--),i.remove(me[ve])}i.remove(U)}let C=0;function S(){C=0}function R(){let U=C;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),C+=1,U}function B(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function W(U,I){let me=i.get(U);if(U.isVideoTexture&&Ue(U),U.isRenderTargetTexture===!1&&U.version>0&&me.__version!==U.version){let ve=U.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(me,U,I);return}}t.bindTexture(n.TEXTURE_2D,me.__webglTexture,n.TEXTURE0+I)}function V(U,I){let me=i.get(U);if(U.version>0&&me.__version!==U.version){fe(me,U,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,me.__webglTexture,n.TEXTURE0+I)}function ee(U,I){let me=i.get(U);if(U.version>0&&me.__version!==U.version){fe(me,U,I);return}t.bindTexture(n.TEXTURE_3D,me.__webglTexture,n.TEXTURE0+I)}function z(U,I){let me=i.get(U);if(U.version>0&&me.__version!==U.version){Q(me,U,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture,n.TEXTURE0+I)}let se={[Li]:n.REPEAT,[xs]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},J={[Jn]:n.NEAREST,[E1]:n.NEAREST_MIPMAP_NEAREST,[Ul]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[kh]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},te={[I1]:n.NEVER,[k1]:n.ALWAYS,[L1]:n.LESS,[k0]:n.LEQUAL,[D1]:n.EQUAL,[F1]:n.GEQUAL,[U1]:n.GREATER,[N1]:n.NOTEQUAL};function ne(U,I){if(I.type===ws&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Un||I.magFilter===kh||I.magFilter===Ul||I.magFilter===yi||I.minFilter===Un||I.minFilter===kh||I.minFilter===Ul||I.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,se[I.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,se[I.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,se[I.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,J[I.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,J[I.minFilter]),I.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,te[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Jn||I.minFilter!==Ul&&I.minFilter!==yi||I.type===ws&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function De(U,I){let me=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",N));let ve=I.source,Se=d.get(ve);Se===void 0&&(Se={},d.set(ve,Se));let Pe=B(I);if(Pe!==U.__cacheKey){Se[Pe]===void 0&&(Se[Pe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,me=!0),Se[Pe].usedTimes++;let Xe=Se[U.__cacheKey];Xe!==void 0&&(Se[U.__cacheKey].usedTimes--,Xe.usedTimes===0&&P(I)),U.__cacheKey=Pe,U.__webglTexture=Se[Pe].texture}return me}function fe(U,I,me){let ve=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ve=n.TEXTURE_3D);let Se=De(U,I),Pe=I.source;t.bindTexture(ve,U.__webglTexture,n.TEXTURE0+me);let Xe=i.get(Pe);if(Pe.version!==Xe.__version||Se===!0){t.activeTexture(n.TEXTURE0+me);let ke=Jt.getPrimaries(Jt.workingColorSpace),He=I.colorSpace===qi?null:Jt.getPrimaries(I.colorSpace),Qe=I.colorSpace===qi||ke===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let Be=v(I.image,!1,s.maxTextureSize);Be=Ye(I,Be);let Je=r.convert(I.format,I.colorSpace),et=r.convert(I.type),je=_(I.internalFormat,Je,et,I.colorSpace,I.isVideoTexture);ne(ve,I);let M,H=I.mipmaps,$=I.isVideoTexture!==!0,ce=Xe.__version===void 0||Se===!0,O=Pe.dataReady,be=D(I,Be);if(I.isDepthTexture)je=y(I.format===eo,I.type),ce&&($?t.texStorage2D(n.TEXTURE_2D,1,je,Be.width,Be.height):t.texImage2D(n.TEXTURE_2D,0,je,Be.width,Be.height,0,Je,et,null));else if(I.isDataTexture)if(H.length>0){$&&ce&&t.texStorage2D(n.TEXTURE_2D,be,je,H[0].width,H[0].height);for(let K=0,he=H.length;K<he;K++)M=H[K],$?O&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,M.width,M.height,Je,et,M.data):t.texImage2D(n.TEXTURE_2D,K,je,M.width,M.height,0,Je,et,M.data);I.generateMipmaps=!1}else $?(ce&&t.texStorage2D(n.TEXTURE_2D,be,je,Be.width,Be.height),O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Be.width,Be.height,Je,et,Be.data)):t.texImage2D(n.TEXTURE_2D,0,je,Be.width,Be.height,0,Je,et,Be.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){$&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,je,H[0].width,H[0].height,Be.depth);for(let K=0,he=H.length;K<he;K++)if(M=H[K],I.format!==oi)if(Je!==null)if($){if(O)if(I.layerUpdates.size>0){let xe=W0(M.width,M.height,I.format,I.type);for(let ie of I.layerUpdates){let x=M.data.subarray(ie*xe/M.data.BYTES_PER_ELEMENT,(ie+1)*xe/M.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ie,M.width,M.height,1,Je,x)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,M.width,M.height,Be.depth,Je,M.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,je,M.width,M.height,Be.depth,0,M.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?O&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,M.width,M.height,Be.depth,Je,et,M.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,je,M.width,M.height,Be.depth,0,Je,et,M.data)}else{$&&ce&&t.texStorage2D(n.TEXTURE_2D,be,je,H[0].width,H[0].height);for(let K=0,he=H.length;K<he;K++)M=H[K],I.format!==oi?Je!==null?$?O&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,M.width,M.height,Je,M.data):t.compressedTexImage2D(n.TEXTURE_2D,K,je,M.width,M.height,0,M.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?O&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,M.width,M.height,Je,et,M.data):t.texImage2D(n.TEXTURE_2D,K,je,M.width,M.height,0,Je,et,M.data)}else if(I.isDataArrayTexture)if($){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,je,Be.width,Be.height,Be.depth),O)if(I.layerUpdates.size>0){let K=W0(Be.width,Be.height,I.format,I.type);for(let he of I.layerUpdates){let xe=Be.data.subarray(he*K/Be.data.BYTES_PER_ELEMENT,(he+1)*K/Be.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,Be.width,Be.height,1,Je,et,xe)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Be.width,Be.height,Be.depth,Je,et,Be.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,Be.width,Be.height,Be.depth,0,Je,et,Be.data);else if(I.isData3DTexture)$?(ce&&t.texStorage3D(n.TEXTURE_3D,be,je,Be.width,Be.height,Be.depth),O&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Be.width,Be.height,Be.depth,Je,et,Be.data)):t.texImage3D(n.TEXTURE_3D,0,je,Be.width,Be.height,Be.depth,0,Je,et,Be.data);else if(I.isFramebufferTexture){if(ce)if($)t.texStorage2D(n.TEXTURE_2D,be,je,Be.width,Be.height);else{let K=Be.width,he=Be.height;for(let xe=0;xe<be;xe++)t.texImage2D(n.TEXTURE_2D,xe,je,K,he,0,Je,et,null),K>>=1,he>>=1}}else if(H.length>0){if($&&ce){let K=We(H[0]);t.texStorage2D(n.TEXTURE_2D,be,je,K.width,K.height)}for(let K=0,he=H.length;K<he;K++)M=H[K],$?O&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Je,et,M):t.texImage2D(n.TEXTURE_2D,K,je,Je,et,M);I.generateMipmaps=!1}else if($){if(ce){let K=We(Be);t.texStorage2D(n.TEXTURE_2D,be,je,K.width,K.height)}O&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Je,et,Be)}else t.texImage2D(n.TEXTURE_2D,0,je,Je,et,Be);g(I)&&u(ve),Xe.__version=Pe.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function Q(U,I,me){if(I.image.length!==6)return;let ve=De(U,I),Se=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+me);let Pe=i.get(Se);if(Se.version!==Pe.__version||ve===!0){t.activeTexture(n.TEXTURE0+me);let Xe=Jt.getPrimaries(Jt.workingColorSpace),ke=I.colorSpace===qi?null:Jt.getPrimaries(I.colorSpace),He=I.colorSpace===qi||Xe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Qe=I.isCompressedTexture||I.image[0].isCompressedTexture,Be=I.image[0]&&I.image[0].isDataTexture,Je=[];for(let he=0;he<6;he++)!Qe&&!Be?Je[he]=v(I.image[he],!0,s.maxCubemapSize):Je[he]=Be?I.image[he].image:I.image[he],Je[he]=Ye(I,Je[he]);let et=Je[0],je=r.convert(I.format,I.colorSpace),M=r.convert(I.type),H=_(I.internalFormat,je,M,I.colorSpace),$=I.isVideoTexture!==!0,ce=Pe.__version===void 0||ve===!0,O=Se.dataReady,be=D(I,et);ne(n.TEXTURE_CUBE_MAP,I);let K;if(Qe){$&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,H,et.width,et.height);for(let he=0;he<6;he++){K=Je[he].mipmaps;for(let xe=0;xe<K.length;xe++){let ie=K[xe];I.format!==oi?je!==null?$?O&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,0,0,ie.width,ie.height,je,ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,H,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,0,0,ie.width,ie.height,je,M,ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe,H,ie.width,ie.height,0,je,M,ie.data)}}}else{if(K=I.mipmaps,$&&ce){K.length>0&&be++;let he=We(Je[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,H,he.width,he.height)}for(let he=0;he<6;he++)if(Be){$?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Je[he].width,Je[he].height,je,M,Je[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,H,Je[he].width,Je[he].height,0,je,M,Je[he].data);for(let xe=0;xe<K.length;xe++){let x=K[xe].image[he].image;$?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,0,0,x.width,x.height,je,M,x.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,H,x.width,x.height,0,je,M,x.data)}}else{$?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,je,M,Je[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,H,je,M,Je[he]);for(let xe=0;xe<K.length;xe++){let ie=K[xe];$?O&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,0,0,je,M,ie.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,xe+1,H,je,M,ie.image[he])}}}g(I)&&u(n.TEXTURE_CUBE_MAP),Pe.__version=Se.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function _e(U,I,me,ve,Se,Pe){let Xe=r.convert(me.format,me.colorSpace),ke=r.convert(me.type),He=_(me.internalFormat,Xe,ke,me.colorSpace),Qe=i.get(I),Be=i.get(me);if(Be.__renderTarget=I,!Qe.__hasExternalTextures){let Je=Math.max(1,I.width>>Pe),et=Math.max(1,I.height>>Pe);Se===n.TEXTURE_3D||Se===n.TEXTURE_2D_ARRAY?t.texImage3D(Se,Pe,He,Je,et,I.depth,0,Xe,ke,null):t.texImage2D(Se,Pe,He,Je,et,0,Xe,ke,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Oe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,Se,Be.__webglTexture,0,Re(I)):(Se===n.TEXTURE_2D||Se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,Se,Be.__webglTexture,Pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(U,I,me){if(n.bindRenderbuffer(n.RENDERBUFFER,U),I.depthBuffer){let ve=I.depthTexture,Se=ve&&ve.isDepthTexture?ve.type:null,Pe=y(I.stencilBuffer,Se),Xe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=Re(I);Oe(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,Pe,I.width,I.height):me?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Pe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Xe,n.RENDERBUFFER,U)}else{let ve=I.textures;for(let Se=0;Se<ve.length;Se++){let Pe=ve[Se],Xe=r.convert(Pe.format,Pe.colorSpace),ke=r.convert(Pe.type),He=_(Pe.internalFormat,Xe,ke,Pe.colorSpace),Qe=Re(I);me&&Oe(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,He,I.width,I.height):Oe(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,He,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,He,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=i.get(I.depthTexture);ve.__renderTarget=I,(!ve.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),W(I.depthTexture,0);let Se=ve.__webglTexture,Pe=Re(I);if(I.depthTexture.format===Kr)Oe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Se,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Se,0);else if(I.depthTexture.format===eo)Oe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Se,0,Pe):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function Ae(U){let I=i.get(U),me=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let ve=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ve){let Se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ve.removeEventListener("dispose",Se)};ve.addEventListener("dispose",Se),I.__depthDisposeCallback=Se}I.__boundDepthTexture=ve}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(me)throw new Error("target.depthTexture not supported in Cube render targets");j(I.__webglFramebuffer,U)}else if(me){I.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ve]),I.__webglDepthbuffer[ve]===void 0)I.__webglDepthbuffer[ve]=n.createRenderbuffer(),ae(I.__webglDepthbuffer[ve],U,!1);else{let Se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=I.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,Pe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ae(I.__webglDepthbuffer,U,!1);else{let ve=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(U,I,me){let ve=i.get(U);I!==void 0&&_e(ve.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),me!==void 0&&Ae(U)}function Ce(U){let I=U.texture,me=i.get(U),ve=i.get(I);U.addEventListener("dispose",w);let Se=U.textures,Pe=U.isWebGLCubeRenderTarget===!0,Xe=Se.length>1;if(Xe||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=I.version,o.memory.textures++),Pe){me.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(I.mipmaps&&I.mipmaps.length>0){me.__webglFramebuffer[ke]=[];for(let He=0;He<I.mipmaps.length;He++)me.__webglFramebuffer[ke][He]=n.createFramebuffer()}else me.__webglFramebuffer[ke]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){me.__webglFramebuffer=[];for(let ke=0;ke<I.mipmaps.length;ke++)me.__webglFramebuffer[ke]=n.createFramebuffer()}else me.__webglFramebuffer=n.createFramebuffer();if(Xe)for(let ke=0,He=Se.length;ke<He;ke++){let Qe=i.get(Se[ke]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Oe(U)===!1){me.__webglMultisampledFramebuffer=n.createFramebuffer(),me.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer);for(let ke=0;ke<Se.length;ke++){let He=Se[ke];me.__webglColorRenderbuffer[ke]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,me.__webglColorRenderbuffer[ke]);let Qe=r.convert(He.format,He.colorSpace),Be=r.convert(He.type),Je=_(He.internalFormat,Qe,Be,He.colorSpace,U.isXRRenderTarget===!0),et=Re(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,Je,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,me.__webglColorRenderbuffer[ke])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(me.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(me.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),ne(n.TEXTURE_CUBE_MAP,I);for(let ke=0;ke<6;ke++)if(I.mipmaps&&I.mipmaps.length>0)for(let He=0;He<I.mipmaps.length;He++)_e(me.__webglFramebuffer[ke][He],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,He);else _e(me.__webglFramebuffer[ke],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);g(I)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let ke=0,He=Se.length;ke<He;ke++){let Qe=Se[ke],Be=i.get(Qe);t.bindTexture(n.TEXTURE_2D,Be.__webglTexture),ne(n.TEXTURE_2D,Qe),_e(me.__webglFramebuffer,U,Qe,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,0),g(Qe)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let ke=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ke=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ke,ve.__webglTexture),ne(ke,I),I.mipmaps&&I.mipmaps.length>0)for(let He=0;He<I.mipmaps.length;He++)_e(me.__webglFramebuffer[He],U,I,n.COLOR_ATTACHMENT0,ke,He);else _e(me.__webglFramebuffer,U,I,n.COLOR_ATTACHMENT0,ke,0);g(I)&&u(ke),t.unbindTexture()}U.depthBuffer&&Ae(U)}function pe(U){let I=U.textures;for(let me=0,ve=I.length;me<ve;me++){let Se=I[me];if(g(Se)){let Pe=b(U),Xe=i.get(Se).__webglTexture;t.bindTexture(Pe,Xe),u(Pe),t.unbindTexture()}}}let re=[],k=[];function we(U){if(U.samples>0){if(Oe(U)===!1){let I=U.textures,me=U.width,ve=U.height,Se=n.COLOR_BUFFER_BIT,Pe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=i.get(U),ke=I.length>1;if(ke)for(let He=0;He<I.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let He=0;He<I.length;He++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Se|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Se|=n.STENCIL_BUFFER_BIT)),ke){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[He]);let Qe=i.get(I[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,me,ve,0,0,me,ve,Se,n.NEAREST),l===!0&&(re.length=0,k.length=0,re.push(n.COLOR_ATTACHMENT0+He),U.depthBuffer&&U.resolveDepthBuffer===!1&&(re.push(Pe),k.push(Pe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ke)for(let He=0;He<I.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,Xe.__webglColorRenderbuffer[He]);let Qe=i.get(I[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let I=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Re(U){return Math.min(s.maxSamples,U.samples)}function Oe(U){let I=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Ue(U){let I=o.render.frame;f.get(U)!==I&&(f.set(U,I),U.update())}function Ye(U,I){let me=U.colorSpace,ve=U.format,Se=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||me!==to&&me!==qi&&(Jt.getTransfer(me)===ln?(ve!==oi||Se!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",me)),I}function We(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=S,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=z,this.rebindTextures=ue,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Oe}function z5(n,e){function t(i,s=qi){let r,o=Jt.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===C0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===A0)return n.BYTE;if(i===E0)return n.SHORT;if(i===ga)return n.UNSIGNED_SHORT;if(i===zh)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===ws)return n.FLOAT;if(i===xa)return n.HALF_FLOAT;if(i===R0)return n.ALPHA;if(i===P0)return n.RGB;if(i===oi)return n.RGBA;if(i===I0)return n.LUMINANCE;if(i===L0)return n.LUMINANCE_ALPHA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===eo)return n.DEPTH_STENCIL;if(i===D0)return n.RED;if(i===Vh)return n.RED_INTEGER;if(i===U0)return n.RG;if(i===Gh)return n.RG_INTEGER;if(i===Hh)return n.RGBA_INTEGER;if(i===Nl||i===Fl||i===kl||i===zl)if(o===ln)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wh||i===qh||i===Xh||i===Yh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zh||i===Jh||i===$h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zh||i===Jh)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$h)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kh||i===jh||i===Qh||i===ef||i===tf||i===nf||i===sf||i===rf||i===of||i===af||i===lf||i===cf||i===hf||i===ff)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ef)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===of)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===af)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hf)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ff)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===uf||i===df)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===df)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===N0||i===pf||i===mf||i===gf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var B5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Qn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new hn({vertexShader:B5,fragmentShader:O5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends qs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,m=null,p=null,v=new id,g=t.getContextAttributes(),u=null,b=null,_=[],y=[],D=new it,N=null,w=new Bn;w.viewport=new jt;let F=new Bn;F.viewport=new jt;let P=[w,F],L=new Th,C=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let Q=_[fe];return Q===void 0&&(Q=new fa,_[fe]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(fe){let Q=_[fe];return Q===void 0&&(Q=new fa,_[fe]=Q),Q.getGripSpace()},this.getHand=function(fe){let Q=_[fe];return Q===void 0&&(Q=new fa,_[fe]=Q),Q.getHandSpace()};function R(fe){let Q=y.indexOf(fe.inputSource);if(Q===-1)return;let _e=_[Q];_e!==void 0&&(_e.update(fe.inputSource,fe.frame,c||o),_e.dispatchEvent({type:fe.type,data:fe.inputSource}))}function B(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let fe=0;fe<_.length;fe++){let Q=y[fe];Q!==null&&(y[fe]=null,_[fe].disconnect(Q))}C=null,S=null,v.reset(),e.setRenderTarget(u),m=null,d=null,h=null,s=null,b=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){a=fe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(D),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ae=null,j=null;g.depth&&(j=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=g.stencil?eo:Kr,ae=g.stencil?po:Sr);let Ae={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new fi(d.textureWidth,d.textureHeight,{format:oi,type:Wi,depthTexture:new xl(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new fi(m.framebufferWidth,m.framebufferHeight,{format:oi,type:Wi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(fe){for(let Q=0;Q<fe.removed.length;Q++){let _e=fe.removed[Q],ae=y.indexOf(_e);ae>=0&&(y[ae]=null,_[ae].disconnect(_e))}for(let Q=0;Q<fe.added.length;Q++){let _e=fe.added[Q],ae=y.indexOf(_e);if(ae===-1){for(let Ae=0;Ae<_.length;Ae++)if(Ae>=y.length){y.push(_e),ae=Ae;break}else if(y[Ae]===null){y[Ae]=_e,ae=Ae;break}if(ae===-1)break}let j=_[ae];j&&j.connect(_e)}}let V=new ye,ee=new ye;function z(fe,Q,_e){V.setFromMatrixPosition(Q.matrixWorld),ee.setFromMatrixPosition(_e.matrixWorld);let ae=V.distanceTo(ee),j=Q.projectionMatrix.elements,Ae=_e.projectionMatrix.elements,ue=j[14]/(j[10]-1),Ce=j[14]/(j[10]+1),pe=(j[9]+1)/j[5],re=(j[9]-1)/j[5],k=(j[8]-1)/j[0],we=(Ae[8]+1)/Ae[0],Re=ue*k,Oe=ue*we,Ue=ae/(-k+we),Ye=Ue*-k;if(Q.matrixWorld.decompose(fe.position,fe.quaternion,fe.scale),fe.translateX(Ye),fe.translateZ(Ue),fe.matrixWorld.compose(fe.position,fe.quaternion,fe.scale),fe.matrixWorldInverse.copy(fe.matrixWorld).invert(),j[10]===-1)fe.projectionMatrix.copy(Q.projectionMatrix),fe.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let We=ue+Ue,U=Ce+Ue,I=Re-Ye,me=Oe+(ae-Ye),ve=pe*Ce/U*We,Se=re*Ce/U*We;fe.projectionMatrix.makePerspective(I,me,ve,Se,We,U),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert()}}function se(fe,Q){Q===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(Q.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let Q=fe.near,_e=fe.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),L.near=F.near=w.near=Q,L.far=F.far=w.far=_e,(C!==L.near||S!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,S=L.far),w.layers.mask=fe.layers.mask|2,F.layers.mask=fe.layers.mask|4,L.layers.mask=w.layers.mask|F.layers.mask;let ae=fe.parent,j=L.cameras;se(L,ae);for(let Ae=0;Ae<j.length;Ae++)se(j[Ae],ae);j.length===2?z(L,w,F):L.projectionMatrix.copy(w.projectionMatrix),J(fe,L,ae)};function J(fe,Q,_e){_e===null?fe.matrix.copy(Q.matrixWorld):(fe.matrix.copy(_e.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Q.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Q.projectionMatrix),fe.projectionMatrixInverse.copy(Q.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=th*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(fe){l=fe,d!==null&&(d.fixedFoveation=fe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=fe)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(L)};let te=null;function ne(fe,Q){if(f=Q.getViewerPose(c||o),p=Q,f!==null){let _e=f.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ae=!1;_e.length!==L.cameras.length&&(L.cameras.length=0,ae=!0);for(let ue=0;ue<_e.length;ue++){let Ce=_e[ue],pe=null;if(m!==null)pe=m.getViewport(Ce);else{let k=h.getViewSubImage(d,Ce);pe=k.viewport,ue===0&&(e.setRenderTargetTextures(b,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(b))}let re=P[ue];re===void 0&&(re=new Bn,re.layers.enable(ue),re.viewport=new jt,P[ue]=re),re.matrix.fromArray(Ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(pe.x,pe.y,pe.width,pe.height),ue===0&&(L.matrix.copy(re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ae===!0&&L.cameras.push(re)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let ue=h.getDepthInformation(_e[0]);ue&&ue.isValid&&ue.texture&&v.init(e,ue,s.renderState)}}for(let _e=0;_e<_.length;_e++){let ae=y[_e],j=_[_e];ae!==null&&j!==void 0&&j.update(ae,Q,c||o)}te&&te(fe,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let De=new xm;De.setAnimationLoop(ne),this.setAnimationLoop=function(fe){te=fe},this.dispose=function(){}}},xo=new is,V5=new yn;function G5(n,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,O0(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,b,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),h(g,u)):u.isMeshPhongMaterial?(r(g,u),f(g,u)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&m(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),p(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),v(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,b,_):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===ui&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===ui&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let b=e.get(u),_=b.envMap,y=b.envMapRotation;_&&(g.envMap.value=_,xo.copy(y),xo.x*=-1,xo.y*=-1,xo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),g.envMapRotation.value.setFromMatrix4(V5.makeRotationFromEuler(xo)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,b,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*b,g.scale.value=_*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function h(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,b){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ui&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,u){u.matcap&&(g.matcap.value=u.matcap)}function v(g,u){let b=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H5(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let y=_.program;i.uniformBlockBinding(b,y)}function c(b,_){let y=s[b.id];y===void 0&&(p(b),y=f(b),s[b.id]=y,b.addEventListener("dispose",g));let D=_.program;i.updateUBOMapping(b,D);let N=e.render.frame;r[b.id]!==N&&(d(b),r[b.id]=N)}function f(b){let _=h();b.__bindingPointIndex=_;let y=n.createBuffer(),D=b.__size,N=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,D,N),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],y=b.uniforms,D=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let N=0,w=y.length;N<w;N++){let F=Array.isArray(y[N])?y[N]:[y[N]];for(let P=0,L=F.length;P<L;P++){let C=F[P];if(m(C,N,P,D)===!0){let S=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],B=0;for(let W=0;W<R.length;W++){let V=R[W],ee=v(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,S+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,_,y,D){let N=b.value,w=_+"_"+y;if(D[w]===void 0)return typeof N=="number"||typeof N=="boolean"?D[w]=N:D[w]=N.clone(),!0;{let F=D[w];if(typeof N=="number"||typeof N=="boolean"){if(F!==N)return D[w]=N,!0}else if(F.equals(N)===!1)return F.copy(N),!0}return!1}function p(b){let _=b.uniforms,y=0,D=16;for(let w=0,F=_.length;w<F;w++){let P=Array.isArray(_[w])?_[w]:[_[w]];for(let L=0,C=P.length;L<C;L++){let S=P[L],R=Array.isArray(S.value)?S.value:[S.value];for(let B=0,W=R.length;B<W;B++){let V=R[B],ee=v(V),z=y%D,se=z%ee.boundary,J=z+se;y+=se,J!==0&&D-J<ee.storage&&(y+=D-J),S.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=y,y+=ee.storage}}}let N=y%D;return N>0&&(y+=D-N),b.__size=y,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){let _=b.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var wf=class{constructor(e={}){let{canvas:t=z1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,u=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Js,this.toneMappingExposure=1;let y=this,D=!1,N=0,w=0,F=null,P=-1,L=null,C=new jt,S=new jt,R=null,B=new It(0),W=0,V=t.width,ee=t.height,z=1,se=null,J=null,te=new jt(0,0,V,ee),ne=new jt(0,0,V,ee),De=!1,fe=new da,Q=!1,_e=!1;this.transmissionResolutionScale=1;let ae=new yn,j=new yn,Ae=new ye,ue=new jt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function re(){return F===null?z:1}let k=i;function we(Y,Ee){return t.getContext(Y,Ee)}try{let Y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ah}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ie,!1),k===null){let Ee="webgl2";if(k=we(Ee,Y),k===null)throw we(Ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(Y){throw console.error("THREE.WebGLRenderer: "+Y.message),Y}let Re,Oe,Ue,Ye,We,U,I,me,ve,Se,Pe,Xe,ke,He,Qe,Be,Je,et,je,M,H,$,ce,O;function be(){Re=new ay(k),Re.init(),$=new z5(k,Re),Oe=new ey(k,Re,e,$),Ue=new F5(k,Re),Oe.reverseDepthBuffer&&d&&Ue.buffers.depth.setReversed(!0),Ye=new hy(k),We=new S5,U=new k5(k,Re,Ue,We,Oe,$,Ye),I=new ny(y),me=new oy(y),ve=new g3(k),ce=new jv(k,ve),Se=new ly(k,ve,Ye,ce),Pe=new uy(k,Se,ve,Ye),je=new fy(k,Oe,U),Be=new ty(We),Xe=new M5(y,I,me,Re,Oe,ce,Be),ke=new G5(y,We),He=new T5,Qe=new I5(Re),et=new Kv(y,I,me,Ue,Pe,m,l),Je=new U5(y,Pe,Oe),O=new H5(k,Ye,Oe,Ue),M=new Qv(k,Re,Ye),H=new cy(k,Re,Ye),Ye.programs=Xe.programs,y.capabilities=Oe,y.extensions=Re,y.properties=We,y.renderLists=He,y.shadowMap=Je,y.state=Ue,y.info=Ye}be();let K=new sd(y,k);this.xr=K,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let Y=Re.get("WEBGL_lose_context");Y&&Y.loseContext()},this.forceContextRestore=function(){let Y=Re.get("WEBGL_lose_context");Y&&Y.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(Y){Y!==void 0&&(z=Y,this.setSize(V,ee,!1))},this.getSize=function(Y){return Y.set(V,ee)},this.setSize=function(Y,Ee,Ne=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=Y,ee=Ee,t.width=Math.floor(Y*z),t.height=Math.floor(Ee*z),Ne===!0&&(t.style.width=Y+"px",t.style.height=Ee+"px"),this.setViewport(0,0,Y,Ee)},this.getDrawingBufferSize=function(Y){return Y.set(V*z,ee*z).floor()},this.setDrawingBufferSize=function(Y,Ee,Ne){V=Y,ee=Ee,z=Ne,t.width=Math.floor(Y*Ne),t.height=Math.floor(Ee*Ne),this.setViewport(0,0,Y,Ee)},this.getCurrentViewport=function(Y){return Y.copy(C)},this.getViewport=function(Y){return Y.copy(te)},this.setViewport=function(Y,Ee,Ne,Ve){Y.isVector4?te.set(Y.x,Y.y,Y.z,Y.w):te.set(Y,Ee,Ne,Ve),Ue.viewport(C.copy(te).multiplyScalar(z).round())},this.getScissor=function(Y){return Y.copy(ne)},this.setScissor=function(Y,Ee,Ne,Ve){Y.isVector4?ne.set(Y.x,Y.y,Y.z,Y.w):ne.set(Y,Ee,Ne,Ve),Ue.scissor(S.copy(ne).multiplyScalar(z).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(Y){Ue.setScissorTest(De=Y)},this.setOpaqueSort=function(Y){se=Y},this.setTransparentSort=function(Y){J=Y},this.getClearColor=function(Y){return Y.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(Y=!0,Ee=!0,Ne=!0){let Ve=0;if(Y){let Ie=!1;if(F!==null){let Ke=F.texture.format;Ie=Ke===Hh||Ke===Gh||Ke===Vh}if(Ie){let Ke=F.texture.type,at=Ke===Wi||Ke===Sr||Ke===ga||Ke===po||Ke===Bh||Ke===Oh,tt=et.getClearColor(),ht=et.getClearAlpha(),Mt=tt.r,Ct=tt.g,yt=tt.b;at?(p[0]=Mt,p[1]=Ct,p[2]=yt,p[3]=ht,k.clearBufferuiv(k.COLOR,0,p)):(v[0]=Mt,v[1]=Ct,v[2]=yt,v[3]=ht,k.clearBufferiv(k.COLOR,0,v))}else Ve|=k.COLOR_BUFFER_BIT}Ee&&(Ve|=k.DEPTH_BUFFER_BIT),Ne&&(Ve|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),et.dispose(),He.dispose(),Qe.dispose(),We.dispose(),I.dispose(),me.dispose(),Pe.dispose(),ce.dispose(),O.dispose(),Xe.dispose(),K.dispose(),K.removeEventListener("sessionstart",G),K.removeEventListener("sessionend",Z),le.stop()};function he(Y){Y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let Y=Ye.autoReset,Ee=Je.enabled,Ne=Je.autoUpdate,Ve=Je.needsUpdate,Ie=Je.type;be(),Ye.autoReset=Y,Je.enabled=Ee,Je.autoUpdate=Ne,Je.needsUpdate=Ve,Je.type=Ie}function ie(Y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Y.statusMessage)}function x(Y){let Ee=Y.target;Ee.removeEventListener("dispose",x),A(Ee)}function A(Y){T(Y),We.remove(Y)}function T(Y){let Ee=We.get(Y).programs;Ee!==void 0&&(Ee.forEach(function(Ne){Xe.releaseProgram(Ne)}),Y.isShaderMaterial&&Xe.releaseShaderCache(Y))}this.renderBufferDirect=function(Y,Ee,Ne,Ve,Ie,Ke){Ee===null&&(Ee=Ce);let at=Ie.isMesh&&Ie.matrixWorld.determinant()<0,tt=qe(Y,Ee,Ne,Ve,Ie);Ue.setMaterial(Ve,at);let ht=Ne.index,Mt=1;if(Ve.wireframe===!0){if(ht=Se.getWireframeAttribute(Ne),ht===void 0)return;Mt=2}let Ct=Ne.drawRange,yt=Ne.attributes.position,kt=Ct.start*Mt,Kt=(Ct.start+Ct.count)*Mt;Ke!==null&&(kt=Math.max(kt,Ke.start*Mt),Kt=Math.min(Kt,(Ke.start+Ke.count)*Mt)),ht!==null?(kt=Math.max(kt,0),Kt=Math.min(Kt,ht.count)):yt!=null&&(kt=Math.max(kt,0),Kt=Math.min(Kt,yt.count));let xn=Kt-kt;if(xn<0||xn===1/0)return;ce.setup(Ie,Ve,tt,Ne,ht);let tn,Ft=M;if(ht!==null&&(tn=ve.get(ht),Ft=H,Ft.setIndex(tn)),Ie.isMesh)Ve.wireframe===!0?(Ue.setLineWidth(Ve.wireframeLinewidth*re()),Ft.setMode(k.LINES)):Ft.setMode(k.TRIANGLES);else if(Ie.isLine){let Tt=Ve.linewidth;Tt===void 0&&(Tt=1),Ue.setLineWidth(Tt*re()),Ie.isLineSegments?Ft.setMode(k.LINES):Ie.isLineLoop?Ft.setMode(k.LINE_LOOP):Ft.setMode(k.LINE_STRIP)}else Ie.isPoints?Ft.setMode(k.POINTS):Ie.isSprite&&Ft.setMode(k.TRIANGLES);if(Ie.isBatchedMesh)if(Ie._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(Ie._multiDrawStarts,Ie._multiDrawCounts,Ie._multiDrawCount,Ie._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))Ft.renderMultiDraw(Ie._multiDrawStarts,Ie._multiDrawCounts,Ie._multiDrawCount);else{let Tt=Ie._multiDrawStarts,un=Ie._multiDrawCounts,qt=Ie._multiDrawCount,Ai=ht?ve.get(ht).bytesPerElement:1,zo=We.get(Ve).currentProgram.getUniforms();for(let Ei=0;Ei<qt;Ei++)zo.setValue(k,"_gl_DrawID",Ei),Ft.render(Tt[Ei]/Ai,un[Ei])}else if(Ie.isInstancedMesh)Ft.renderInstances(kt,xn,Ie.count);else if(Ne.isInstancedBufferGeometry){let Tt=Ne._maxInstanceCount!==void 0?Ne._maxInstanceCount:1/0,un=Math.min(Ne.instanceCount,Tt);Ft.renderInstances(kt,xn,un)}else Ft.render(kt,xn)};function E(Y,Ee,Ne){Y.transparent===!0&&Y.side===_n&&Y.forceSinglePass===!1?(Y.side=ui,Y.needsUpdate=!0,Fe(Y,Ee,Ne),Y.side=Ws,Y.needsUpdate=!0,Fe(Y,Ee,Ne),Y.side=_n):Fe(Y,Ee,Ne)}this.compile=function(Y,Ee,Ne=null){Ne===null&&(Ne=Y),u=Qe.get(Ne),u.init(Ee),_.push(u),Ne.traverseVisible(function(Ie){Ie.isLight&&Ie.layers.test(Ee.layers)&&(u.pushLight(Ie),Ie.castShadow&&u.pushShadow(Ie))}),Y!==Ne&&Y.traverseVisible(function(Ie){Ie.isLight&&Ie.layers.test(Ee.layers)&&(u.pushLight(Ie),Ie.castShadow&&u.pushShadow(Ie))}),u.setupLights();let Ve=new Set;return Y.traverse(function(Ie){if(!(Ie.isMesh||Ie.isPoints||Ie.isLine||Ie.isSprite))return;let Ke=Ie.material;if(Ke)if(Array.isArray(Ke))for(let at=0;at<Ke.length;at++){let tt=Ke[at];E(tt,Ne,Ie),Ve.add(tt)}else E(Ke,Ne,Ie),Ve.add(Ke)}),u=_.pop(),Ve},this.compileAsync=function(Y,Ee,Ne=null){let Ve=this.compile(Y,Ee,Ne);return new Promise(Ie=>{function Ke(){if(Ve.forEach(function(at){We.get(at).currentProgram.isReady()&&Ve.delete(at)}),Ve.size===0){Ie(Y);return}setTimeout(Ke,10)}Re.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)})};let X=null;function q(Y){X&&X(Y)}function G(){le.stop()}function Z(){le.start()}let le=new xm;le.setAnimationLoop(q),typeof self<"u"&&le.setContext(self),this.setAnimationLoop=function(Y){X=Y,K.setAnimationLoop(Y),Y===null?le.stop():le.start()},K.addEventListener("sessionstart",G),K.addEventListener("sessionend",Z),this.render=function(Y,Ee){if(Ee!==void 0&&Ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.parent===null&&Ee.matrixWorldAutoUpdate===!0&&Ee.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(Ee),Ee=K.getCamera()),Y.isScene===!0&&Y.onBeforeRender(y,Y,Ee,F),u=Qe.get(Y,_.length),u.init(Ee),_.push(u),j.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),fe.setFromProjectionMatrix(j),_e=this.localClippingEnabled,Q=Be.init(this.clippingPlanes,_e),g=He.get(Y,b.length),g.init(),b.push(g),K.enabled===!0&&K.isPresenting===!0){let Ke=y.xr.getDepthSensingMesh();Ke!==null&&Te(Ke,Ee,-1/0,y.sortObjects)}Te(Y,Ee,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(se,J),pe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,pe&&et.addToRenderList(g,Y),this.info.render.frame++,Q===!0&&Be.beginShadows();let Ne=u.state.shadowsArray;Je.render(Ne,Y,Ee),Q===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ve=g.opaque,Ie=g.transmissive;if(u.setupLights(),Ee.isArrayCamera){let Ke=Ee.cameras;if(Ie.length>0)for(let at=0,tt=Ke.length;at<tt;at++){let ht=Ke[at];Me(Ve,Ie,Y,ht)}pe&&et.render(Y);for(let at=0,tt=Ke.length;at<tt;at++){let ht=Ke[at];de(g,Y,ht,ht.viewport)}}else Ie.length>0&&Me(Ve,Ie,Y,Ee),pe&&et.render(Y),de(g,Y,Ee);F!==null&&w===0&&(U.updateMultisampleRenderTarget(F),U.updateRenderTargetMipmap(F)),Y.isScene===!0&&Y.onAfterRender(y,Y,Ee),ce.resetDefaultState(),P=-1,L=null,_.pop(),_.length>0?(u=_[_.length-1],Q===!0&&Be.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Te(Y,Ee,Ne,Ve){if(Y.visible===!1)return;if(Y.layers.test(Ee.layers)){if(Y.isGroup)Ne=Y.renderOrder;else if(Y.isLOD)Y.autoUpdate===!0&&Y.update(Ee);else if(Y.isLight)u.pushLight(Y),Y.castShadow&&u.pushShadow(Y);else if(Y.isSprite){if(!Y.frustumCulled||fe.intersectsSprite(Y)){Ve&&ue.setFromMatrixPosition(Y.matrixWorld).applyMatrix4(j);let at=Pe.update(Y),tt=Y.material;tt.visible&&g.push(Y,at,tt,Ne,ue.z,null)}}else if((Y.isMesh||Y.isLine||Y.isPoints)&&(!Y.frustumCulled||fe.intersectsObject(Y))){let at=Pe.update(Y),tt=Y.material;if(Ve&&(Y.boundingSphere!==void 0?(Y.boundingSphere===null&&Y.computeBoundingSphere(),ue.copy(Y.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),ue.copy(at.boundingSphere.center)),ue.applyMatrix4(Y.matrixWorld).applyMatrix4(j)),Array.isArray(tt)){let ht=at.groups;for(let Mt=0,Ct=ht.length;Mt<Ct;Mt++){let yt=ht[Mt],kt=tt[yt.materialIndex];kt&&kt.visible&&g.push(Y,at,kt,Ne,ue.z,yt)}}else tt.visible&&g.push(Y,at,tt,Ne,ue.z,null)}}let Ke=Y.children;for(let at=0,tt=Ke.length;at<tt;at++)Te(Ke[at],Ee,Ne,Ve)}function de(Y,Ee,Ne,Ve){let Ie=Y.opaque,Ke=Y.transmissive,at=Y.transparent;u.setupLightsView(Ne),Q===!0&&Be.setGlobalState(y.clippingPlanes,Ne),Ve&&Ue.viewport(C.copy(Ve)),Ie.length>0&&oe(Ie,Ee,Ne),Ke.length>0&&oe(Ke,Ee,Ne),at.length>0&&oe(at,Ee,Ne),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Me(Y,Ee,Ne,Ve){if((Ne.isScene===!0?Ne.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Ve.id]===void 0&&(u.state.transmissionRenderTarget[Ve.id]=new fi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?xa:Wi,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let Ke=u.state.transmissionRenderTarget[Ve.id],at=Ve.viewport||C;Ke.setSize(at.z*y.transmissionResolutionScale,at.w*y.transmissionResolutionScale);let tt=y.getRenderTarget();y.setRenderTarget(Ke),y.getClearColor(B),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),pe&&et.render(Ne);let ht=y.toneMapping;y.toneMapping=Js;let Mt=Ve.viewport;if(Ve.viewport!==void 0&&(Ve.viewport=void 0),u.setupLightsView(Ve),Q===!0&&Be.setGlobalState(y.clippingPlanes,Ve),oe(Y,Ne,Ve),U.updateMultisampleRenderTarget(Ke),U.updateRenderTargetMipmap(Ke),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let yt=0,kt=Ee.length;yt<kt;yt++){let Kt=Ee[yt],xn=Kt.object,tn=Kt.geometry,Ft=Kt.material,Tt=Kt.group;if(Ft.side===_n&&xn.layers.test(Ve.layers)){let un=Ft.side;Ft.side=ui,Ft.needsUpdate=!0,ge(xn,Ne,Ve,tn,Ft,Tt),Ft.side=un,Ft.needsUpdate=!0,Ct=!0}}Ct===!0&&(U.updateMultisampleRenderTarget(Ke),U.updateRenderTargetMipmap(Ke))}y.setRenderTarget(tt),y.setClearColor(B,W),Mt!==void 0&&(Ve.viewport=Mt),y.toneMapping=ht}function oe(Y,Ee,Ne){let Ve=Ee.isScene===!0?Ee.overrideMaterial:null;for(let Ie=0,Ke=Y.length;Ie<Ke;Ie++){let at=Y[Ie],tt=at.object,ht=at.geometry,Mt=Ve===null?at.material:Ve,Ct=at.group;tt.layers.test(Ne.layers)&&ge(tt,Ee,Ne,ht,Mt,Ct)}}function ge(Y,Ee,Ne,Ve,Ie,Ke){Y.onBeforeRender(y,Ee,Ne,Ve,Ie,Ke),Y.modelViewMatrix.multiplyMatrices(Ne.matrixWorldInverse,Y.matrixWorld),Y.normalMatrix.getNormalMatrix(Y.modelViewMatrix),Ie.onBeforeRender(y,Ee,Ne,Ve,Y,Ke),Ie.transparent===!0&&Ie.side===_n&&Ie.forceSinglePass===!1?(Ie.side=ui,Ie.needsUpdate=!0,y.renderBufferDirect(Ne,Ee,Ve,Ie,Y,Ke),Ie.side=Ws,Ie.needsUpdate=!0,y.renderBufferDirect(Ne,Ee,Ve,Ie,Y,Ke),Ie.side=_n):y.renderBufferDirect(Ne,Ee,Ve,Ie,Y,Ke),Y.onAfterRender(y,Ee,Ne,Ve,Ie,Ke)}function Fe(Y,Ee,Ne){Ee.isScene!==!0&&(Ee=Ce);let Ve=We.get(Y),Ie=u.state.lights,Ke=u.state.shadowsArray,at=Ie.state.version,tt=Xe.getParameters(Y,Ie.state,Ke,Ee,Ne),ht=Xe.getProgramCacheKey(tt),Mt=Ve.programs;Ve.environment=Y.isMeshStandardMaterial?Ee.environment:null,Ve.fog=Ee.fog,Ve.envMap=(Y.isMeshStandardMaterial?me:I).get(Y.envMap||Ve.environment),Ve.envMapRotation=Ve.environment!==null&&Y.envMap===null?Ee.environmentRotation:Y.envMapRotation,Mt===void 0&&(Y.addEventListener("dispose",x),Mt=new Map,Ve.programs=Mt);let Ct=Mt.get(ht);if(Ct!==void 0){if(Ve.currentProgram===Ct&&Ve.lightsStateVersion===at)return ze(Y,tt),Ct}else tt.uniforms=Xe.getUniforms(Y),Y.onBeforeCompile(tt,y),Ct=Xe.acquireProgram(tt,ht),Mt.set(ht,Ct),Ve.uniforms=tt.uniforms;let yt=Ve.uniforms;return(!Y.isShaderMaterial&&!Y.isRawShaderMaterial||Y.clipping===!0)&&(yt.clippingPlanes=Be.uniform),ze(Y,tt),Ve.needsLights=ft(Y),Ve.lightsStateVersion=at,Ve.needsLights&&(yt.ambientLightColor.value=Ie.state.ambient,yt.lightProbe.value=Ie.state.probe,yt.directionalLights.value=Ie.state.directional,yt.directionalLightShadows.value=Ie.state.directionalShadow,yt.spotLights.value=Ie.state.spot,yt.spotLightShadows.value=Ie.state.spotShadow,yt.rectAreaLights.value=Ie.state.rectArea,yt.ltc_1.value=Ie.state.rectAreaLTC1,yt.ltc_2.value=Ie.state.rectAreaLTC2,yt.pointLights.value=Ie.state.point,yt.pointLightShadows.value=Ie.state.pointShadow,yt.hemisphereLights.value=Ie.state.hemi,yt.directionalShadowMap.value=Ie.state.directionalShadowMap,yt.directionalShadowMatrix.value=Ie.state.directionalShadowMatrix,yt.spotShadowMap.value=Ie.state.spotShadowMap,yt.spotLightMatrix.value=Ie.state.spotLightMatrix,yt.spotLightMap.value=Ie.state.spotLightMap,yt.pointShadowMap.value=Ie.state.pointShadowMap,yt.pointShadowMatrix.value=Ie.state.pointShadowMatrix),Ve.currentProgram=Ct,Ve.uniformsList=null,Ct}function Ze(Y){if(Y.uniformsList===null){let Ee=Y.currentProgram.getUniforms();Y.uniformsList=_a.seqWithValue(Ee.seq,Y.uniforms)}return Y.uniformsList}function ze(Y,Ee){let Ne=We.get(Y);Ne.outputColorSpace=Ee.outputColorSpace,Ne.batching=Ee.batching,Ne.batchingColor=Ee.batchingColor,Ne.instancing=Ee.instancing,Ne.instancingColor=Ee.instancingColor,Ne.instancingMorph=Ee.instancingMorph,Ne.skinning=Ee.skinning,Ne.morphTargets=Ee.morphTargets,Ne.morphNormals=Ee.morphNormals,Ne.morphColors=Ee.morphColors,Ne.morphTargetsCount=Ee.morphTargetsCount,Ne.numClippingPlanes=Ee.numClippingPlanes,Ne.numIntersection=Ee.numClipIntersection,Ne.vertexAlphas=Ee.vertexAlphas,Ne.vertexTangents=Ee.vertexTangents,Ne.toneMapping=Ee.toneMapping}function qe(Y,Ee,Ne,Ve,Ie){Ee.isScene!==!0&&(Ee=Ce),U.resetTextureUnits();let Ke=Ee.fog,at=Ve.isMeshStandardMaterial?Ee.environment:null,tt=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:to,ht=(Ve.isMeshStandardMaterial?me:I).get(Ve.envMap||at),Mt=Ve.vertexColors===!0&&!!Ne.attributes.color&&Ne.attributes.color.itemSize===4,Ct=!!Ne.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),yt=!!Ne.morphAttributes.position,kt=!!Ne.morphAttributes.normal,Kt=!!Ne.morphAttributes.color,xn=Js;Ve.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(xn=y.toneMapping);let tn=Ne.morphAttributes.position||Ne.morphAttributes.normal||Ne.morphAttributes.color,Ft=tn!==void 0?tn.length:0,Tt=We.get(Ve),un=u.state.lights;if(Q===!0&&(_e===!0||Y!==L)){let li=Y===L&&Ve.id===P;Be.setState(Ve,Y,li)}let qt=!1;Ve.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==un.state.version||Tt.outputColorSpace!==tt||Ie.isBatchedMesh&&Tt.batching===!1||!Ie.isBatchedMesh&&Tt.batching===!0||Ie.isBatchedMesh&&Tt.batchingColor===!0&&Ie.colorTexture===null||Ie.isBatchedMesh&&Tt.batchingColor===!1&&Ie.colorTexture!==null||Ie.isInstancedMesh&&Tt.instancing===!1||!Ie.isInstancedMesh&&Tt.instancing===!0||Ie.isSkinnedMesh&&Tt.skinning===!1||!Ie.isSkinnedMesh&&Tt.skinning===!0||Ie.isInstancedMesh&&Tt.instancingColor===!0&&Ie.instanceColor===null||Ie.isInstancedMesh&&Tt.instancingColor===!1&&Ie.instanceColor!==null||Ie.isInstancedMesh&&Tt.instancingMorph===!0&&Ie.morphTexture===null||Ie.isInstancedMesh&&Tt.instancingMorph===!1&&Ie.morphTexture!==null||Tt.envMap!==ht||Ve.fog===!0&&Tt.fog!==Ke||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==Be.numPlanes||Tt.numIntersection!==Be.numIntersection)||Tt.vertexAlphas!==Mt||Tt.vertexTangents!==Ct||Tt.morphTargets!==yt||Tt.morphNormals!==kt||Tt.morphColors!==Kt||Tt.toneMapping!==xn||Tt.morphTargetsCount!==Ft)&&(qt=!0):(qt=!0,Tt.__version=Ve.version);let Ai=Tt.currentProgram;qt===!0&&(Ai=Fe(Ve,Ee,Ie));let zo=!1,Ei=!1,Ga=!1,Sn=Ai.getUniforms(),ki=Tt.uniforms;if(Ue.useProgram(Ai.program)&&(zo=!0,Ei=!0,Ga=!0),Ve.id!==P&&(P=Ve.id,Ei=!0),zo||L!==Y){Ue.buffers.depth.getReversed()?(ae.copy(Y.projectionMatrix),O1(ae),V1(ae),Sn.setValue(k,"projectionMatrix",ae)):Sn.setValue(k,"projectionMatrix",Y.projectionMatrix),Sn.setValue(k,"viewMatrix",Y.matrixWorldInverse);let mi=Sn.map.cameraPosition;mi!==void 0&&mi.setValue(k,Ae.setFromMatrixPosition(Y.matrixWorld)),Oe.logarithmicDepthBuffer&&Sn.setValue(k,"logDepthBufFC",2/(Math.log(Y.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Sn.setValue(k,"isOrthographic",Y.isOrthographicCamera===!0),L!==Y&&(L=Y,Ei=!0,Ga=!0)}if(Ie.isSkinnedMesh){Sn.setOptional(k,Ie,"bindMatrix"),Sn.setOptional(k,Ie,"bindMatrixInverse");let li=Ie.skeleton;li&&(li.boneTexture===null&&li.computeBoneTexture(),Sn.setValue(k,"boneTexture",li.boneTexture,U))}Ie.isBatchedMesh&&(Sn.setOptional(k,Ie,"batchingTexture"),Sn.setValue(k,"batchingTexture",Ie._matricesTexture,U),Sn.setOptional(k,Ie,"batchingIdTexture"),Sn.setValue(k,"batchingIdTexture",Ie._indirectTexture,U),Sn.setOptional(k,Ie,"batchingColorTexture"),Ie._colorsTexture!==null&&Sn.setValue(k,"batchingColorTexture",Ie._colorsTexture,U));let zi=Ne.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&je.update(Ie,Ne,Ai),(Ei||Tt.receiveShadow!==Ie.receiveShadow)&&(Tt.receiveShadow=Ie.receiveShadow,Sn.setValue(k,"receiveShadow",Ie.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(ki.envMap.value=ht,ki.flipEnvMap.value=ht.isCubeTexture&&ht.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&Ee.environment!==null&&(ki.envMapIntensity.value=Ee.environmentIntensity),Ei&&(Sn.setValue(k,"toneMappingExposure",y.toneMappingExposure),Tt.needsLights&&$e(ki,Ga),Ke&&Ve.fog===!0&&ke.refreshFogUniforms(ki,Ke),ke.refreshMaterialUniforms(ki,Ve,z,ee,u.state.transmissionRenderTarget[Y.id]),_a.upload(k,Ze(Tt),ki,U)),Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(_a.upload(k,Ze(Tt),ki,U),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Sn.setValue(k,"center",Ie.center),Sn.setValue(k,"modelViewMatrix",Ie.modelViewMatrix),Sn.setValue(k,"normalMatrix",Ie.normalMatrix),Sn.setValue(k,"modelMatrix",Ie.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let li=Ve.uniformsGroups;for(let mi=0,bu=li.length;mi<bu;mi++){let Gr=li[mi];O.update(Gr,Ai),O.bind(Gr,Ai)}}return Ai}function $e(Y,Ee){Y.ambientLightColor.needsUpdate=Ee,Y.lightProbe.needsUpdate=Ee,Y.directionalLights.needsUpdate=Ee,Y.directionalLightShadows.needsUpdate=Ee,Y.pointLights.needsUpdate=Ee,Y.pointLightShadows.needsUpdate=Ee,Y.spotLights.needsUpdate=Ee,Y.spotLightShadows.needsUpdate=Ee,Y.rectAreaLights.needsUpdate=Ee,Y.hemisphereLights.needsUpdate=Ee}function ft(Y){return Y.isMeshLambertMaterial||Y.isMeshToonMaterial||Y.isMeshPhongMaterial||Y.isMeshStandardMaterial||Y.isShadowMaterial||Y.isShaderMaterial&&Y.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(Y,Ee,Ne){We.get(Y.texture).__webglTexture=Ee,We.get(Y.depthTexture).__webglTexture=Ne;let Ve=We.get(Y);Ve.__hasExternalTextures=!0,Ve.__autoAllocateDepthBuffer=Ne===void 0,Ve.__autoAllocateDepthBuffer||Re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(Y,Ee){let Ne=We.get(Y);Ne.__webglFramebuffer=Ee,Ne.__useDefaultFramebuffer=Ee===void 0};let ct=k.createFramebuffer();this.setRenderTarget=function(Y,Ee=0,Ne=0){F=Y,N=Ee,w=Ne;let Ve=!0,Ie=null,Ke=!1,at=!1;if(Y){let ht=We.get(Y);if(ht.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(k.FRAMEBUFFER,null),Ve=!1;else if(ht.__webglFramebuffer===void 0)U.setupRenderTarget(Y);else if(ht.__hasExternalTextures)U.rebindTextures(Y,We.get(Y.texture).__webglTexture,We.get(Y.depthTexture).__webglTexture);else if(Y.depthBuffer){let yt=Y.depthTexture;if(ht.__boundDepthTexture!==yt){if(yt!==null&&We.has(yt)&&(Y.width!==yt.image.width||Y.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(Y)}}let Mt=Y.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(at=!0);let Ct=We.get(Y).__webglFramebuffer;Y.isWebGLCubeRenderTarget?(Array.isArray(Ct[Ee])?Ie=Ct[Ee][Ne]:Ie=Ct[Ee],Ke=!0):Y.samples>0&&U.useMultisampledRTT(Y)===!1?Ie=We.get(Y).__webglMultisampledFramebuffer:Array.isArray(Ct)?Ie=Ct[Ne]:Ie=Ct,C.copy(Y.viewport),S.copy(Y.scissor),R=Y.scissorTest}else C.copy(te).multiplyScalar(z).floor(),S.copy(ne).multiplyScalar(z).floor(),R=De;if(Ne!==0&&(Ie=ct),Ue.bindFramebuffer(k.FRAMEBUFFER,Ie)&&Ve&&Ue.drawBuffers(Y,Ie),Ue.viewport(C),Ue.scissor(S),Ue.setScissorTest(R),Ke){let ht=We.get(Y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht.__webglTexture,Ne)}else if(at){let ht=We.get(Y.texture),Mt=Ee;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ht.__webglTexture,Ne,Mt)}else if(Y!==null&&Ne!==0){let ht=We.get(Y.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,Ne)}P=-1},this.readRenderTargetPixels=function(Y,Ee,Ne,Ve,Ie,Ke,at){if(!(Y&&Y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=We.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&at!==void 0&&(tt=tt[at]),tt){Ue.bindFramebuffer(k.FRAMEBUFFER,tt);try{let ht=Y.texture,Mt=ht.format,Ct=ht.type;if(!Oe.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Ee>=0&&Ee<=Y.width-Ve&&Ne>=0&&Ne<=Y.height-Ie&&k.readPixels(Ee,Ne,Ve,Ie,$.convert(Mt),$.convert(Ct),Ke)}finally{let ht=F!==null?We.get(F).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,ht)}}},this.readRenderTargetPixelsAsync=async function(Y,Ee,Ne,Ve,Ie,Ke,at){if(!(Y&&Y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=We.get(Y).__webglFramebuffer;if(Y.isWebGLCubeRenderTarget&&at!==void 0&&(tt=tt[at]),tt){let ht=Y.texture,Mt=ht.format,Ct=ht.type;if(!Oe.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Ee>=0&&Ee<=Y.width-Ve&&Ne>=0&&Ne<=Y.height-Ie){Ue.bindFramebuffer(k.FRAMEBUFFER,tt);let yt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.bufferData(k.PIXEL_PACK_BUFFER,Ke.byteLength,k.STREAM_READ),k.readPixels(Ee,Ne,Ve,Ie,$.convert(Mt),$.convert(Ct),0);let kt=F!==null?We.get(F).__webglFramebuffer:null;Ue.bindFramebuffer(k.FRAMEBUFFER,kt);let Kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await B1(k,Kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ke),k.deleteBuffer(yt),k.deleteSync(Kt),Ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(Y,Ee=null,Ne=0){Y.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Ee=arguments[0]||null,Y=arguments[1]);let Ve=Math.pow(2,-Ne),Ie=Math.floor(Y.image.width*Ve),Ke=Math.floor(Y.image.height*Ve),at=Ee!==null?Ee.x:0,tt=Ee!==null?Ee.y:0;U.setTexture2D(Y,0),k.copyTexSubImage2D(k.TEXTURE_2D,Ne,0,0,at,tt,Ie,Ke),Ue.unbindTexture()};let gt=k.createFramebuffer(),Dt=k.createFramebuffer();this.copyTextureToTexture=function(Y,Ee,Ne=null,Ve=null,Ie=0,Ke=null){Y.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),Ve=arguments[0]||null,Y=arguments[1],Ee=arguments[2],Ke=arguments[3]||0,Ne=null),Ke===null&&(Ie!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ke=Ie,Ie=0):Ke=0);let at,tt,ht,Mt,Ct,yt,kt,Kt,xn,tn=Y.isCompressedTexture?Y.mipmaps[Ke]:Y.image;if(Ne!==null)at=Ne.max.x-Ne.min.x,tt=Ne.max.y-Ne.min.y,ht=Ne.isBox3?Ne.max.z-Ne.min.z:1,Mt=Ne.min.x,Ct=Ne.min.y,yt=Ne.isBox3?Ne.min.z:0;else{let zi=Math.pow(2,-Ie);at=Math.floor(tn.width*zi),tt=Math.floor(tn.height*zi),Y.isDataArrayTexture?ht=tn.depth:Y.isData3DTexture?ht=Math.floor(tn.depth*zi):ht=1,Mt=0,Ct=0,yt=0}Ve!==null?(kt=Ve.x,Kt=Ve.y,xn=Ve.z):(kt=0,Kt=0,xn=0);let Ft=$.convert(Ee.format),Tt=$.convert(Ee.type),un;Ee.isData3DTexture?(U.setTexture3D(Ee,0),un=k.TEXTURE_3D):Ee.isDataArrayTexture||Ee.isCompressedArrayTexture?(U.setTexture2DArray(Ee,0),un=k.TEXTURE_2D_ARRAY):(U.setTexture2D(Ee,0),un=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Ee.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ee.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Ee.unpackAlignment);let qt=k.getParameter(k.UNPACK_ROW_LENGTH),Ai=k.getParameter(k.UNPACK_IMAGE_HEIGHT),zo=k.getParameter(k.UNPACK_SKIP_PIXELS),Ei=k.getParameter(k.UNPACK_SKIP_ROWS),Ga=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,tn.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tn.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ct),k.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);let Sn=Y.isDataArrayTexture||Y.isData3DTexture,ki=Ee.isDataArrayTexture||Ee.isData3DTexture;if(Y.isDepthTexture){let zi=We.get(Y),li=We.get(Ee),mi=We.get(zi.__renderTarget),bu=We.get(li.__renderTarget);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,mi.__webglFramebuffer),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,bu.__webglFramebuffer);for(let Gr=0;Gr<ht;Gr++)Sn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(Y).__webglTexture,Ie,yt+Gr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,We.get(Ee).__webglTexture,Ke,xn+Gr)),k.blitFramebuffer(Mt,Ct,at,tt,kt,Kt,at,tt,k.DEPTH_BUFFER_BIT,k.NEAREST);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Ie!==0||Y.isRenderTargetTexture||We.has(Y)){let zi=We.get(Y),li=We.get(Ee);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,gt),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dt);for(let mi=0;mi<ht;mi++)Sn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zi.__webglTexture,Ie,yt+mi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,zi.__webglTexture,Ie),ki?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,li.__webglTexture,Ke,xn+mi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,li.__webglTexture,Ke),Ie!==0?k.blitFramebuffer(Mt,Ct,at,tt,kt,Kt,at,tt,k.COLOR_BUFFER_BIT,k.NEAREST):ki?k.copyTexSubImage3D(un,Ke,kt,Kt,xn+mi,Mt,Ct,at,tt):k.copyTexSubImage2D(un,Ke,kt,Kt,Mt,Ct,at,tt);Ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ki?Y.isDataTexture||Y.isData3DTexture?k.texSubImage3D(un,Ke,kt,Kt,xn,at,tt,ht,Ft,Tt,tn.data):Ee.isCompressedArrayTexture?k.compressedTexSubImage3D(un,Ke,kt,Kt,xn,at,tt,ht,Ft,tn.data):k.texSubImage3D(un,Ke,kt,Kt,xn,at,tt,ht,Ft,Tt,tn):Y.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ke,kt,Kt,at,tt,Ft,Tt,tn.data):Y.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ke,kt,Kt,tn.width,tn.height,Ft,tn.data):k.texSubImage2D(k.TEXTURE_2D,Ke,kt,Kt,at,tt,Ft,Tt,tn);k.pixelStorei(k.UNPACK_ROW_LENGTH,qt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ai),k.pixelStorei(k.UNPACK_SKIP_PIXELS,zo),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ei),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ga),Ke===0&&Ee.generateMipmaps&&k.generateMipmap(un),Ue.unbindTexture()},this.copyTextureToTexture3D=function(Y,Ee,Ne=null,Ve=null,Ie=0){return Y.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ne=arguments[0]||null,Ve=arguments[1]||null,Y=arguments[2],Ee=arguments[3],Ie=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(Y,Ee,Ne,Ve,Ie)},this.initRenderTarget=function(Y){We.get(Y).__webglFramebuffer===void 0&&U.setupRenderTarget(Y)},this.initTexture=function(Y){Y.isCubeTexture?U.setTextureCube(Y,0):Y.isData3DTexture?U.setTexture3D(Y,0):Y.isDataArrayTexture||Y.isCompressedArrayTexture?U.setTexture2DArray(Y,0):U.setTexture2D(Y,0),Ue.unbindTexture()},this.resetState=function(){N=0,w=0,F=null,Ue.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}};var{PI:cd,sin:bo,cos:Af,acos:W5,atan2:q5,max:Tr,min:_o,floor:bi,sqrt:Sm}=Math,Ef=2*cd,X5=.91,wm=[{x:-.365,y:.731,rx:.575,ry:.579,start:.102,arc:1.699},{x:.112,y:.746,rx:.644,ry:.66,start:.06,arc:1.819}],Mm=n=>n-bi(n);function Tm(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function hd(n,e,t,i=!0){let s=new io(n,e,t,oi,Wi);return i&&(s.wrapS=s.wrapT=Li),s.minFilter=s.magFilter=Un,s.needsUpdate=!0,s}function Y5(){let t=new Uint8Array(3276800),i=Tm(4123);for(let s=0;s<t.length;s+=4)t[s]=t[s+1]=128;for(let s=0;s<3050;s++){let r=i()*1280,o=i()*640,a=bi(i()*255),l=.53+4.23*i()**4,c=(1+.42*i())*l+.34*l*i()**3,f=(i()-.55)*.24,h=i()*.22,d=l>2.7&&i()<.28?1.4+i()*2.9:0,m=d||1;for(let p=bi(o-c*m)-1;p<o+c+1;p++){let v=(p-o)/c,g=d&&v<-.6?-.6+(v+.6)*.4/(m-.6):v,u=l*(1+h*g),b=d&&v<-.5?Tr(.15,1+1.11*(v+.5)):1,_=r+l*v*f+(d?.34*bo(p*.58)+.56*bo(p*.17):0);for(let y=bi(_-u)-1;y<_+u+1;y++){let D=(y-_)/(u*b),N=D*D+g*g;if(N>1.55)continue;let w=4*((p+640)%640*1280+(y+1280)%1280),F=bi(255*_o(1,Tr(0,(1-Sm(N))*u+.45))*(d&&v<-1?.42:1));if(F<=t[w+3])continue;let P=110*_o(1,l*.54);t[w]=128+bi(P*Tr(-1,_o(1,D))),t[w+1]=128+bi(P*Tr(-1,_o(1,g))),t[w+2]=a,t[w+3]=F}}}return hd(t,1280,640)}function Z5(){let t=new Uint8Array(2150400);for(let s=0;s<560;s++){let r=(s+.5)/560*.8;for(let o=0;o<960;o++){let a=(o+.5)/960*1.44-.99,l=(s*960+o)*4;for(let c=0;c<2;c++){let f=wm[c],h=(f.x-a)/f.rx,d=(f.y-r)/f.ry,m=h*h+d*d;if(m>1.025||m<.036)continue;let p=(q5(d,h)-f.start)/f.arc;if(p<0||p>1.009)continue;m<1&&p<=1&&(t[l+c]=1+bi(254*W5(1-2*p)/cd+.5));let v=Sm(m),g=Tr(0,1-_o(Math.abs(v-1)*95,Math.abs(p-1)*145));t[l+2]=Tr(t[l+2],bi(255*g)),t[l+3]=bi(125+57*Af(v*128)+34*bo(v*807)+21*Af(v*335)+17*bo(v*371))}}}let i=hd(t,960,560,!1);return i.minFilter=i.magFilter=Jn,i}function J5(){let t=new Uint8Array(1048576),i=Tm(337);for(let s=0;s<830;s++){let r=s<143?0:s<289?1:2,o=bi(i()*512),a=bi(i()*512),l=r===2?1:bi((r?11:5)*(1+i()**2*2.25)),c=64+i()*184;for(let f=0;f<l;f++){let h=(f+.5)/l,d=4*((o+(a+f)*512)%(512*512));t[d+r]=bi(c*(r===2?1:bo(cd*h)))}}return hd(t,512,512)}var od;function fd(){if(od)return od;let n=document.createElement("canvas");n.width=1536,n.height=192;let e=n.getContext("2d");e.scale(1.5,1.5),e.translate(0,64);function t(c,f,h=1){e.beginPath(),e.moveTo(c[0],c[1]);for(let d=2;d<c.length;d+=2)e.lineTo(c[d],c[d+1]);e.strokeStyle=f,e.lineWidth=h,e.stroke()}function i(c,f){e.beginPath(),e.moveTo(c[0],c[1]);for(let h=2;h<c.length;h+=2)e.lineTo(c[h],c[h+1]);e.fillStyle=f,e.fill()}let s="#05070b",r="#313b49",o="#96a6b0",a=e.createLinearGradient(0,-7,0,7);for(let[c,f]of[[0,s],[.27,"#0e131b"],[.5,s],[.63,"#4f6173"],[.72,"#222936"],[1,"#020306"]])a.addColorStop(c,f);e.lineCap="round",e.lineJoin="round",e.shadowColor="#071321a1",e.shadowOffsetY=3,e.shadowBlur=8,t([193,-.2,277,-2,581,-4,915,-2,1015,1],s,10),e.shadowBlur=e.shadowOffsetY=0,t([193,0,463,-3,672,-3,1016,1],a,8.1),t([198,3,510,.3,736,.6,1013,4],"#96acbf",1.52),t([198,-4,510,-7,736,-7,1013,-3],s,3);for(let c of[[226,0,276,10,343,13,440,8,478,1],[478,1,535,16,580,18,663,18,728,1],[728,1,767,11,855,12,932,9,976,3],[320,11,393,17,501,23,670,23,775,17,875,11]])t(c,"#050911",7),t(c.map((f,h)=>h%2?f+2:f),"#738293",1.38);function l(c,f,h){e.fillStyle=s,e.beginPath(),e.arc(c,f,h,0,Ef),e.fill(),e.fillStyle=r,e.beginPath(),e.arc(c,f,h*.67,0,Ef),e.fill(),t([c-h*.4,f-h*.36,c+h*.4,f-h*.36],o,1.9)}for(let c of[231,477,729,975])l(c,3,5);i([-2,-32,300,-31,550,-13,600,5,594,17,539,-1,293,-13,-3,-11],s),t([0,-13,300,-15,540,-4,598,12],r,4),t([0,-32,300,-31,536,-14,591,4],"#737d90",2.5),i([0,-45,131,-38,213,-33,225,-13,0,-5],"#090e17"),t([4,-43,134,-36,211,-31],"#47586c",4),l(193,-24,11),i([533,4,548,-3,628,1,646,8,646,23,635,27,548,27,532,20],s),t([541,6,552,3,624,5,638,10],"#92a8b8",4),t([547,22,628,22],r,4);for(let c=0;c<4;c++)t([555+c*7,10,555+c*7,18],"#526077",2);return l(609,13,11),od=n,n}function $5(){let n=new xi(fd());return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=yi,n.anisotropy=2,n}var ad;function K5(){return ad||(ad=[Y5(),Z5(),J5(),$5()]),ad}var ld=["srLens","srWipe","srAir","srBlade"],Cf=class{constructor(){this.uniforms={srSky:{value:new jt},srArmA:{value:new jt},srArmB:{value:new jt}};for(let e of ld)this.uniforms[e]={value:null};this.live=!1}update(e,t,i,s,r){if(!this.live){let c=K5();ld.forEach((f,h)=>this.uniforms[f].value=c[h].clone()),this.live=!0}let o=Number.isFinite(e)?e:0,a=Mm(o*.813),l=.5-.5*Af(Ef*_o(1,a/X5));this.uniforms.srSky.value.set(t/Tr(1,i),a,Tr(0,_o(1.6,(s?.speed||0)/136)),.0024*bo(Ef*o*.03125));for(let c=0;c<2;c++){let f=wm[c],h=f.start+l*f.arc;this.uniforms[c?"srArmB":"srArmA"].value.set(-Af(h),-bo(h),Mm(o/128),r?1.02:.64)}}dispose(){if(this.live)for(let e of ld)this.uniforms[e].value.dispose(),this.uniforms[e].value=null;this.live=!1}},Am=`
uniform sampler2D srLens,srWipe,srAir,srBlade;
uniform vec4 srSky,srArmA,srArmB;
float srAge(float eventTime,float phase){
  if(eventTime<.001)return 1.;
  float e=(eventTime*255.-1.)*(.455/254.);
  return min(fract(phase-e),fract(phase-.91+e));
}
vec3 srArm(vec2 xy,vec4 arm,vec3 base){
  float along=dot(xy,arm.xy);
  float ortho=dot(xy,vec2(-arm.y,arm.x));
  if(along<0.||along>1.||abs(ortho)>.0625)return base;
  vec4 part=texture2D(srBlade,vec2(along,.5+ortho*8.));
  float w=arm.w+.16*dot(base,vec3(.20,.62,.18));
  return mix(base,part.rgb*w,part.a);
}
vec3 rainGlass(vec2 uv,vec3 col){
  float aspect=srSky.x,phase=srSky.y,speed=srSky.z;
  vec2 p=vec2((uv.x-.5)*aspect,1.-uv.y);
  if(p.y>.815)return col;
  float t=srArmA.z*128.;
  float light=dot(col,vec3(.22,.64,.14));
  vec2 air=vec2((p.x+p.y*.125)/(1.+(p.y-.421)*speed*.79),p.y);
  float mist=texture2D(srAir,air+vec2(.1,-t*1.03125)).r;
  mist+=texture2D(srAir,air*vec2(.82,.72)+vec2(.6,-t*.7109375)).g;
  col+=vec3(.80,.88,1.)*mist*(.133+.24*light)*(.88+.22*speed);
  vec4 eventMap=texture2D(srWipe,vec2((p.x+.99)/1.44,p.y/.8));
  float age=min(srAge(eventMap.x,phase),srAge(eventMap.y,phase));
  float outer=step(.99,age);
  float edge=smoothstep(.23,.72,length((p-vec2(-.013,.43))*vec2(1.,1.25)));
  float mask=1.-smoothstep(.74,.814,p.y);
  float rim=eventMap.z*(.55+.45*eventMap.w);
  // Fine concentric water film between wipes. Almost transparent on the racing line.
  float wake=1.-smoothstep(.003,.041,age);
  float arc=(.10*eventMap.w+.57*rim+wake*(.09+.43*eventMap.w))*mask;
  col+=vec3(.58,.74,.86)*arc*(.13+.22*light);
  // Hydrophobic static beads re-form immediately behind each sweep. Heavier
  // beads slide down outside the arcs and channel into narrow rivulets.
  vec2 pt=p*vec2(.625,1.25)+vec2(.419,.052);
  vec4 a=texture2D(srLens,pt);
  vec2 slide=vec2(srSky.w*speed,-t*.015625);
  vec4 b=texture2D(srLens,pt*.672+vec2(.72,.36)+slide);
  float dwell=fract(a.b+t*.21875);
  float delay=mix(.95,.625,edge);
  float born=fract(a.b+(t-age/.813)*.2265625);
  float ready=smoothstep(0.,.075,age-born*delay);
  float fast=mix(ready,.21+.79*smoothstep(.0,.27,min(dwell,1.-dwell)),outer);
  float slow=outer*min(1.,edge+.22)*(.67+.33*sin(t*1.17809725+5.8*b.b));
  vec4 water=a.a*fast>b.a*slow?a:b;
  float amount=max(a.a*fast,b.a*slow)*mask;
  if(amount>.02){
    vec2 nrm=(water.rg-.502)*2.35;
    float ndot=min(1.,dot(nrm,nrm));
    vec2 v=vec2(-nrm.x/aspect,nrm.y);
    vec3 bend=texture2D(viewMap,clamp(uv+v*(.039+.047*ndot),.001,.999)).rgb;
    vec3 top=texture2D(viewMap,clamp(uv+v*.155,.001,.999)).rgb;
    float spark=dot(top,vec3(.21,.65,.14));
    vec3 lens=mix(bend,top,.17)*(.72+.34*nrm.y);
    lens+=vec3(.49,.69,.87)*max(.0,nrm.y-.18)*(.20+spark*.85);
    vec2 point=(nrm-vec2(-.23,-.49))*vec2(2.2,3.4);
    float glint=max(0.,1.-dot(point,point));
    lens+=vec3(.9,.96,1.)*glint*(.47+.61*spark);
    lens+=vec3(.49,.61,.74)*ndot*(.071+spark*.31);
    col=mix(col,lens,amount*mix(.69,.936,edge));
  }
  col=srArm((p-vec2(-.365,.731))/vec2(.575,.579),srArmA,col);
  return srArm((p-vec2(.112,.746))/vec2(.644,.660),srArmB,col);
}
`;var{PI:Mo,sin:j5,cos:Pm,acos:Q5,atan2:Im,sqrt:Lm,min:$s,max:Pf,floor:dd}=Math,Ar=n=>n-dd(n),Em=n=>$s(1,Pf(0,n)),ud=[{x:.413,y:.751,w:.349,h:.59,from:.091,arc:1.667,heel:.188},{x:.739,y:.747,w:.353,h:.62,from:.109,arc:1.723,heel:.188}],pd=.9;function Cm(n,e,t){let i=(t.x-n)/t.w,s=(t.y-e)/t.h,r=i*i+s*s,o=(Im(s,i)-t.from)/t.arc;return o<0||o>1||r>1||r<t.heel**2?-1:pd*.5*Q5(1-2*o)/Mo}function Rm(n,e){return n<0?1:$s(Ar(e-n),Ar(e-pd+n))}var Rf,Vl;function e_(){let n=942312,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;Rf=Array.from({length:1030},()=>{let i=e(),s=e()*.755,r=.0011+.0048*e()**3,o=.5+Lm($s(1,t_(i,s)));return{x:i,y:s,r:r*o,q:e(),start:e()*.87,drift:e(),tile:dd(e()*4),a:Cm(i,s,ud[0]),b:Cm(i,s,ud[1])}}),Vl=document.createElement("canvas"),Vl.width=160,Vl.height=64;let t=Vl.getContext("2d");for(let i=0;i<4;i++){t.save(),t.translate(20+i*40,28),t.rotate([.17,-.21,.04,.34][i]),t.scale([.91,.96,.81,.82][i],[1.04,.94,1.22,1.53][i]);let s=t.createLinearGradient(0,-16,0,16);for(let[r,o]of[[0,"#051525d8"],[.49,"#0f2c491a"],[.75,"#91d1ff56"],[.96,"#dbf7fff5"],[1,"#5da8ee88"]])s.addColorStop(r,o);t.beginPath(),t.arc(0,0,15,0,Mo*2),t.fillStyle=s,t.fill(),t.strokeStyle="#152736b5",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(0,0,12,.32,1.91),t.lineWidth=3.4,t.strokeStyle="#dbf6ffcf",t.stroke(),t.beginPath(),t.ellipse(-5,-9,5,2.8,-.35,0,Mo*2),t.ellipse(9,-4,1.7,1.9,0,0,Mo*2),t.fillStyle="#ffffffed",t.fill(),t.restore()}}function t_(n,e){return Math.abs(n-.49)*1.35+Math.abs(e-.45)*.3}function n_(n,e,t,i,s,r){let{x:o,y:a,w:l,h:c,from:f,arc:h}=i,d=f+s*h,m=-l*e*Pm(d),p=-c*t*j5(d),v=Lm(m*m+p*p),g=Pf(v*.125,$s(t,e*.57)*.066);n.save(),n.translate(o*e,a*t),n.rotate(Im(p,m)),n.imageSmoothingQuality="high",n.drawImage(fd(),0,-g*.5,v,g),n.restore()}function Dm(n,e,t,i,s,r,o=!0){if(!(e>0&&t>0))return;let a=Number.isFinite(s)?s:0,l=i?.speed||0;n.save(),n.lineWidth=Pf(.65,$s(e/100,t/51)*.075),n.strokeStyle=o?r?"#ddf1ff46":"#b7daf635":"rgba(192,225,255,.28)",n.beginPath();for(let c=0;c<(o?104:156);c++){let f=Ar(c*.48747),h=Ar(c*.614087),d=Ar(h+a*(.45+f*.45)),m=Ar(c*.72743+(1-d)*.077),p=t*(.006+f*.022);n.moveTo(m*e,d*t),n.lineTo(m*e-p*.15+(m-.5)*l*.11,d*t+p+(d-.43)*l*.094)}if(n.stroke(),o){Rf||e_();let c=Ar(a*.815),f=.5-.5*Pm(2*Mo*$s(1,c/pd)),h=$s(e*.69,t),d=$s(Rf.length,dd(390+e*t*.001));for(let m=0;m<d;m++){let p=Rf[m],v=$s(Rm(p.a,c),Rm(p.b,c)),g=p.a<0&&p.b<0,u=g?Ar(p.start+a*(.19+.11*p.drift)):v-p.start;if(u<=0)continue;let b=Em(u*12)*(g?Em((1-u)*8):1),_=p.r*h*(1+u*.28);if(_<.41)continue;let y=g?(p.drift-.56)*u*u*t*.068:0,D=p.x*e-y*.09,N=p.y*t-y;n.globalAlpha=(r?.79:.72)*b*(.53+.47*p.q),n.drawImage(Vl,p.tile*40,0,40,64,D-_*1.25,N-_*1.75,_*2.5,_*4)}n.globalAlpha=1;for(let m of ud)n.strokeStyle=r?"#d3ecff29":"#acd5f621",n.lineWidth=Pf(.5,h*.0015),n.beginPath(),n.ellipse(m.x*e,m.y*t,m.w*e,m.h*t,0,Mo+m.from,Mo+m.from+m.arc),n.stroke(),n_(n,e,t,m,f,r)}n.restore()}var{sin:rs,cos:js,PI:Tn,min:Hl,max:Gl,ceil:Ma}=Math,i_=["#ff5843","#48d8e7","#f79547","#f6c749","#819fff","#fdb568","#ff8844","#65a9ff","#37d8c0","#bdde51"],dt="#04080e",Ks="#111926",os="#828e98";function Lf(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Lt(n,e,t,i,s,...r){let o=n.createLinearGradient(e,t,i,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function Qt(n,e,t){n.fillStyle=t,n.fill(new Path2D(e))}function mt(n,e,t,i,s,r,o){n.fillStyle=o,n.beginPath(),n.roundRect(e,t,i,s,r),n.fill()}function wt(n,e,t,i,s,r=0,o=0,a=2*Tn){n.beginPath(),n.arc(e,t,i,o,a),r?(n.lineWidth=r,n.strokeStyle=s,n.stroke()):(n.fillStyle=s,n.fill())}function Mi(n,e,t,i,s,r){n.font="bold "+s+"px Race, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle=r,n.fillText(e,t,i)}var If;function Df(n,e,t,i,s,r){if(!If){If=Lf(128,128);let o=If.getContext("2d"),a=o.createImageData(128,128),l=a.data,c=281;for(let f=0;f<l.length;f+=4){c=Math.imul(1664525,c)+1013904223>>>0;let h=c>>>31;l[f]=h?206:0,l[f+1]=h?216:2,l[f+2]=h?238:7,l[f+3]=(c>>>16&255)*(h?.112:.258)}o.putImageData(a,0,0)}n.save(),n.globalAlpha=Hl(.96,r/(i*s)*12),n.fillStyle=n.createPattern(If,"repeat"),n.fillRect(e,t,i,s),n.restore()}function Um(n,e,t,i){n.save(),n.translate(e,t);let s=Lt(n,0,-57,0,57,"#b5bec8","#464f5c",dt,os);i?(wt(n,0,0,58,dt),wt(n,0,0,54,s,6),wt(n,0,0,47,"#333c4a",4),wt(n,0,0,44,dt),n.clip(),n.rotate(-.26)):(mt(n,-78,-42,156,84,10,s),mt(n,-76,-39,152,78,8,dt),n.clip());for(let r=-3;r<=3;r++)mt(n,-76,r*12-2,152,7,2,Lt(n,0,r*12-2,0,r*12+5,"#515965","#191e23",dt));mt(n,-14,-6,28,12,3,dt),mt(n,-13,-4,26,6,1,Lt(n,0,-4,0,2,"#d3dae6","#3c3e41")),n.restore()}function Pn(n,e,t,i=1){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function s_(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s+"78"),r.addColorStop(.4,s+"2e"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}function Nm(n,e,t,i,s){let r=i?"#f8f8fb":"#fff7e6";wt(n,0,0,104,"#000209"),wt(n,0,0,102,Lt(n,0,-102,0,102,"#29354c","#677483","#13171c","#6c727f","#bbbec3"),4),wt(n,0,0,98,"#070910",4);let o=n.createRadialGradient(0,18,15,0,0,96);o.addColorStop(0,"#1b2431"),o.addColorStop(.38,"#0b111a"),o.addColorStop(.8,"#050910"),o.addColorStop(1,"#1a232a"),wt(n,0,0,96,o),wt(n,0,0,94,e+"a1",2);for(let l=24;l<=72;l+=3)wt(n,0,0,l,"#99aac012",.9);let a=t?9:12;for(let l=0;l<=a*5;l++){let c=(.767+1.466*l/(a*5))*Tn,f=l%5===0,h=t&&l>=35?"#ff5a30":s?e:r;f&&Mi(n,t?l/5:l*4,63*js(c),63*rs(c),t?19:15,h),n.save(),n.rotate(c),n.shadowColor=h,n.shadowBlur=i?0:f?3:1,n.fillStyle=h,n.fillRect(f?75:84,-1.5,f?15:6,f?3.4:1.8),n.restore()}t&&wt(n,0,0,83,"#ff3f237a",14,1.906*Tn,2.23*Tn),Mi(n,t?"\xD71000":"km/h",0,41,14,r),wt(n,0,0,53,e+"74",.8,.76*Tn,2.23*Tn),n.save(),wt(n,0,0,96,"#0000"),n.clip(),Qt(n,"M-100 -100L100 -100V-18Q5 -30 -100 39Z",Lt(n,0,-90,-15,0,"#bcd7ff07","#bcd7ff23","#bcd7ff0c")),n.restore()}function r_(n,e,t,i){let s=Lt(n,20,-92,52,126,"#323942","#a5b1b7","#4c5767","#14181f","#3f4b5c"),r=e?"#778598":"#4a5b6e",o=e?"#262932":"#111721",a=[2,5,7].includes(i);n.save(),n.lineCap="round";for(let c of[-.132,Tn+.132,Tn*.5]){if(n.save(),n.rotate(c),Qt(n,"M30 -56 L252 -27 L259 14 L140 25 L57 69 Z",dt),Qt(n,"M57 -46 L235 -26 L245 6 L148 17 L57 53 Z",s),Pn(n,"M58 -45 L225 -26",e?"#d7e0ef":"#abbfd0",1.8),a)for(let f=0;f<3;f++)wt(n,112+f*37,-4,14-f*2,os),wt(n,112+f*37,-5,13-f*2,dt);else mt(n,110,-15,95,25,12,"#8e969d"),mt(n,110,-17,95,25,12,dt),mt(n,115,-9,84,9,4,"#252b35");Qt(n,"M235 -88 Q228 -28 194 -20 L198 15 Q232 27 236 58 L277 49 L280 -70 Z",o),n.restore()}let l=n.createRadialGradient(-3,-1,241,0,0,311);[dt,"#141a20",r,o,"#0a0e13","#252c34",dt].forEach((c,f)=>l.addColorStop([0,.075,.38,.71,.86,.96,1][f],c)),wt(n,0,0,277,l,68),wt(n,0,0,309,e?"#a6b2be":"#687686",1.7,1.06*Tn,1.97*Tn),n.save(),n.beginPath(),n.arc(0,0,306,0,Tn*2),n.arc(0,0,246,0,Tn*2,!0),n.clip(),Df(n,-310,-310,620,620,22100);for(let c=0;c<2;c++){n.save(),n.rotate(c*Tn);for(let f=0;f<6;f++)for(let h=-21;h<22;h++){let d=(h+f%2*.5)*.028,m=(258+f*8.6)*js(d),p=(258+f*8.6)*rs(d);wt(n,m,p+.93,2.1,"#c6d7e254"),wt(n,m,p,2.05,"#080911e3")}n.restore()}n.restore(),wt(n,0,0,252,dt,9),n.save(),n.beginPath();for(let c=0;c<124;c++){let f=c*Tn/62;n.moveTo(249*js(f),249*rs(f)),n.lineTo(256*js(f+.019),256*rs(f+.019)),n.lineTo(249*js(f+.028),249*rs(f+.028))}n.strokeStyle=t+"d6",n.lineWidth=2.35,n.stroke(),n.restore();for(let c of[1.2,1.8,.2,.8])n.save(),n.rotate(c*Tn),mt(n,246,-3,62,6,2,dt),mt(n,252,3,50,1,0,os),n.restore();i!==5&&(mt(n,-15,-311,30,66,3,dt),mt(n,-11,-310,22,64,3,Lt(n,0,-311,0,-242,"#402622",t,"#fff8df",t,"#532326"))),wt(n,0,0,96,dt),wt(n,0,0,88,s),wt(n,0,0,84,dt),wt(n,0,0,78,Lt(n,0,-78,0,78,r,o,dt));for(let c=0;c<6;c++){let f=Tn/3*(c+.5),h=64*js(f),d=64*rs(f);wt(n,h,d,7,dt),wt(n,h,d-1,5,os),wt(n,h,d-1,3,dt)}wt(n,0,0,48,dt),wt(n,0,0,43,t,2),Mi(n,"NP",0,-4,36,"#eeeef0"),n.restore()}function o_(n,e,t){let i=t?"#a8b1bc":"#758398",s="#060812",r=t?"#727f93":"#4b5668";n.save(),n.lineJoin=n.lineCap="round",Qt(n,"M-6 138 L-58 100 Q-89 32 -68 -34 Q-59 -60 -31 -83 L30 -92 Q90 -43 77 42 L57 113Z","#030611c9");for(let c=0;c<4;c++){n.save(),n.translate(-7+c*8,-77+c*25),n.rotate(-.22+c*.093);let f="M-24 16 Q-42 -14 -17 -21 L29 -23 Q77 -25 82 13 Q81 21 58 32 L0 33Z";Qt(n,f,Lt(n,0,-24,0,29,r,"#1d2533",s,s)),Pn(n,f,dt,2),Pn(n,"M25 -18 Q67 -19 72 14","#929fb68c",1.5),n.restore()}let o="M-54 -48 Q-52 -66 -30 -79 L39 -84 Q62 -76 70 -54 L86 -13 Q102 13 95 42 L69 116 L-23 106 Q-51 67 -56 32Z";Qt(n,o,Lt(n,-49,-19,92,-14,"#090d14","#344151","#252d38","#141b24",s)),n.save(),n.clip(new Path2D(o)),Df(n,-63,-88,170,205,3540),n.restore(),Pn(n,o,dt,2.4);let a="M-33 -59 L25 -74 Q50 -75 60 -53 L77 -12 Q82 3 64 34 L21 69 L-16 35 Z";Qt(n,a,Lt(n,0,-73,17,45,r,"#424d5a","#202c3c","#0e141f")),n.save(),n.clip(new Path2D(a));for(let c=0;c<18;c++)for(let f=0;f<14;f++)wt(n,-27+f*7+c%2*3.5,-70+c*7.5,1.75,"#080b15ad");n.restore(),Pn(n,a,"#647080",2.2),n.save(),n.setLineDash([4,3]),Pn(n,a,"#111620",1.65),n.restore();for(let c=0;c<3;c++)n.save(),n.translate(-17+4*c,-54+c*16),n.rotate(-.23),mt(n,0,0,63-c*3,11,5,"#070910"),mt(n,1,1,60-c*3,7,4,Lt(n,0,0,0,8,i,r,"#18202b")),n.restore();Qt(n,"M85 -33 L75 13 L36 63 L76 48 L97 13Z",e),Qt(n,"M42 70 L81 54 L92 36 L85 59Z",t?"#fbe7d0":"#a4acb3"),Qt(n,"M-39 -4 Q-77 -42 -81 -22 Q-88 32 -50 58 Q-22 69 -8 98 L11 86 Q1 50 -14 11Z",dt);let l="M-8 95 Q-21 67 -43 58 Q-70 48 -77 16 L-80 -14 Q-75 -36 -56 -27 L-36 5 Q-17 5 -3 31 L18 78Z";Qt(n,l,Lt(n,-63,-42,-32,90,i,"#455063","#202532","#090f18")),Pn(n,l,"#8491a480",1.9),Qt(n,"M-73 -8 L-42 2 L-46 -5 L-75 -16Z",e),Pn(n,"M-65 30 Q-54 21 -35 20 M-58 39 Q-42 26 -22 31","#0a121ccf",4.9),Pn(n,"M-58 43 Q-42 30 -22 35","#8b9aa16b",2.2),Qt(n,"M-31 81 L87 58 L91 122 L-14 142Z",Lt(n,-28,73,90,65,"#343b46","#0f151e",dt)),Pn(n,"M-28 84 L82 63",e,4.2),Qt(n,"M-21 91 L30 84 L46 102 L-11 115Z",e),Pn(n,"M-4 92 L9 107 M8 90 L21 105 M20 88 L33 103",dt,5),n.restore()}function a_(n,e,t){Qt(n,"M-62 -3 L53 -3 L69 24 L60 52 L72 90 L66 113 L113 320 L-113 320 L-65 95 L-78 51Z",Lt(n,-70,0,86,0,dt,t?"#546174":"#303948","#1f2937","#131923",dt));for(let s of[28,69,134])Qt(n,"M-66 "+s+" q87 24 135 -21 q-32 67 -135 21",Lt(n,0,s-4,0,s+24,"#04080f04","#03060be6"));Pn(n,"M53 15 Q44 75 66 117 L96 303",e,5),Pn(n,"M59 15 Q51 75 73 117 L102 303","#a0a9b5",2)}function l_(n,e,t,i,s){let r=t?"#62707b":"#3c4654",o=t?"#343e4a":"#1c2430",a="#080a0f";mt(n,-e,959,2*e,610,0,Lt(n,0,970,0,1420,o,Ks,dt,"#020205")),mt(n,-e-10,969,Gl(1,e-753),235,27,dt),e>837&&(mt(n,-e-10,975,e-763,222,24,Lt(n,0,975,0,1190,o,Ks)),mt(n,-839,1002,43,21,5,dt),mt(n,-838,1004,40,10,4,r),Mi(n,"HK    /    "+on[s][0],-864,933,19,os)),mt(n,403,951,196,189,22,Lt(n,403,951,403,1150,dt,o,Ks)),mt(n,417,967,165,59,9,dt);for(let l=0;l<4;l++)mt(n,423+l*39,970,35,49,5,Lt(n,0,970,0,1018,r,Ks,o)),l<3&&mt(n,433+l*39,979,15,3,1,l>0?"#859299":i);mt(n,433,1037,131,8,4,dt),e>640&&(mt(n,623,878,e-578,198,34,dt),mt(n,629,884,e-567,177,31,o),mt(n,664,926,e,120,21,dt),Qt(n,"M674 921 L801 921 L785 939 L675 945 Z",Lt(n,0,921,0,945,"#a7afb9","#252b35",r)),Qt(n,"M597 1501 Q607 1105 689 1134 L1421 1220 L1464 1511Z",Lt(n,0,1156,0,1341,r,o,dt))),mt(n,-322,1045,675,485,72,Lt(n,0,1045,0,1446,"#020305",dt,"#10141c"));for(let l=0;l<2;l++){let c=l?192:16,f=l?1215:1224,h=l?62:117,d=l?158:99;mt(n,c,f,h,d,11,a),mt(n,c+5,f+4,h-10,d-10,9,Lt(n,c,f,c+46,f+86,"#20242e","#3b4350","#171d27"));for(let m=0;m<(l?2:4);m++)for(let p=0;p<(l?6:4);p++)wt(n,c+18+m*26,f+16+p*21,6,a)}n.save(),n.translate(-553,943),n.transform(.94,-.035,-.09,1,0,0),mt(n,-188,-30,375,760,30,Lt(n,-185,0,170,0,dt,r,"#181f29",o,dt)),mt(n,-171,-9,341,725,22,Lt(n,-169,0,170,0,o,dt,"#0d1118",o)),mt(n,-160,53,317,181,14,a);for(let l=-1;l<=1;l++){let c=l*99;wt(n,c,113,44,"#020407"),wt(n,c,113,40,Lt(n,0,74,0,158,os,o,dt)),wt(n,c,113,32,dt),l===-1?(wt(n,c,113,44,"#5799e4",3,.77*Tn,1.5*Tn),wt(n,c,113,44,"#e96350",3,1.5*Tn,2.2*Tn)):wt(n,c,113,44,"#828893",2,.77*Tn,2.22*Tn),n.save(),n.translate(c,113),n.rotate(l*.31-.28),mt(n,-3,-31,6,15,2,i),n.restore(),Mi(n,["TEMP","FAN","MODE"][l+1],c,122,13,"#a1a7ae")}for(let l=0;l<6;l++)mt(n,-147+l*49,181,45,39,6,Lt(n,0,181,0,221,o,Ks)),mt(n,-130+l*49,186,14,3,1,l===1?i:"#525c6a"),Mi(n,["A/C","AUTO","OFF","REAR","IN","OUT"][l],-124+l*49,205,11,"#babbbc");mt(n,-160,250,316,99,9,dt),mt(n,-145,260,290,27,3,a),mt(n,-160,374,316,311,32,Lt(n,-190,0,171,0,r,Ks,o,r)),mt(n,-150,382,296,290,25,dt),wt(n,-15,527,100,o),wt(n,-15,527,94,dt);for(let l=0;l<8;l++)n.save(),n.translate(-15,527),n.rotate(l*Tn/4),Qt(n,"M0 -89 L5 -8 L32 -13Z",o),n.restore();mt(n,-36,347,44,186,14,Lt(n,-41,0,1,0,dt,r,os,dt)),wt(n,-14,349,65,dt),wt(n,-14,348,61,Lt(n,0,284,0,414,os,o,dt)),wt(n,-14,343,52,dt),wt(n,-14,343,50,Lt(n,0,291,0,401,r,o,dt)),wt(n,-14,343,40,i,2),Mi(n,"P",-14,342,40,"#f0f4f7"),n.restore()}function c_(n,e,t,i,s,r,o){let a=Hl(2.3,2080/n,1180/e),l=Ma(n*a),c=Ma(e*a),f=Lf(l,c),h=f.getContext("2d"),d=r?1.057:1,m=l/c*500/d,p=o?"#"+o.accent.toString(16).padStart(6,"0"):i_[t],v=i?"#6b7581":"#313c4c",g=i?"#363e48":"#1c2534",u=i?"#191f28":"#0b101b",b=[0,1,4,6,8].includes(t),_=[2,5,7].includes(t);h.translate(l/2,0),h.scale(c*d/1e3,c*d/1e3),r&&h.translate(0,-502);for(let R of[-1,1]){h.save(),h.scale(R,1);let B=m*(R>0?.91:1.08),W=m*(R>0?.83:1),V=B-Hl(m*.326,285);Qt(h,"M"+(V-18)+" 0 Q"+(B-90)+" 394 "+W+" 738 L"+(m+8)+" 792 L"+(m+6)+" 0Z",dt),Qt(h,"M"+V+" 0 Q"+(B-78)+" 394 "+(W+10)+" 738 L"+(m+6)+" 792 L"+(m+6)+" 0Z",Lt(h,V,180,B,100,g,u,dt)),R>0&&(Qt(h,"M"+(V+111)+" 0 L"+(m+12)+" 27 L"+(m+10)+" 705 L"+(W+46)+" 575 Q"+(B+21)+" 341 "+(V+111)+" 0Z","#111b28"),Qt(h,"M"+(V+142)+" 0 L"+(m+12)+" 27 L"+(m+10)+" 633 L"+(W+69)+" 544 Q"+(B+39)+" 311 "+(V+142)+" 0Z","#25303b"));let ee="M"+(V-13)+" 0 Q"+(B-86)+" 394 "+(W+4)+" 738";Pn(h,ee,i?"#6c717a":"#424953",3);let z="M"+(V+21)+" 0 Q"+(B-59)+" 394 "+(W+22)+" 738";Pn(h,z,dt,4),h.setLineDash([7,5]),Pn(h,z,"#959da85b",1.7),h.restore()}mt(h,-m,0,2*m,70,0,Lt(h,0,0,0,70,"#080c18ab","#10162200"));let y="#"+(s>>>0).toString(16).padStart(6,"0");Qt(h,"M"+-m+" 693 Q-330 633 "+m+" 693 L"+m+" 760 L"+-m+" 760 Z",Lt(h,0,656,0,715,y,dt));let D="M"+-m+" 709 Q0 637 "+m+" 708 L"+m+" 1030 L"+-m+" 1030 Z";Qt(h,D,Lt(h,0,690,0,1e3,v,g,u,dt)),h.save(),h.clip(new Path2D(D)),Df(h,-m,666,m*2,301,63e3),Pn(h,"M"+-m+" 712 Q0 640 "+m+" 711",i?"#a2a9b2":"#526175",3);let N="M"+-m+" 814 Q0 789 "+m+" 812";Pn(h,N,dt,8),Pn(h,N,"#9da8b291",2.3),h.save(),h.translate(0,7),h.setLineDash([5,6]),Pn(h,N,p+"bf",2.8),h.restore();for(let R of[-1,1]){h.save(),h.scale(R,1);for(let B=0;B<3;B++)mt(h,236+B*4,688+B*6,272-B*11,4,2,"#05080ead");h.restore()}h.save(),h.beginPath(),h.rect(-m,876,2*m,177),h.clip();for(let R=-m-64;R<m;R+=14)Pn(h,"M"+R+" 871 l101 115","#8c9baa2b",5),Pn(h,"M"+R+" 877 l-76 118","#04070b64",4);h.restore(),mt(h,-m,841,m*2,31,4,Lt(h,0,841,0,872,dt,g,u)),mt(h,-m,863,m*2,3,1,p+"7a"),h.restore(),r&&l_(h,m,i,p,t),h.save(),h.translate(-542,724),h.transform(.94,-.035,-.09,1,0,0),mt(h,-188,-18,373,402,32,Lt(h,-188,0,185,0,dt,v,u,g,dt)),mt(h,-177,-12,353,396,30,Lt(h,0,0,0,251,g,dt)),mt(h,-164,2,328,383,25,u);for(let R of[-1,1])Um(h,R*(b?78:81),65,b);mt(h,-134,139,268,75,6,dt),mt(h,-94,149,188,49,3,"#06131b");for(let R of[-1,1]){wt(h,114*R,173,16,os),wt(h,114*R,174,14,Ks),wt(h,114*R,165,2,p);for(let B=0;B<3;B++)mt(h,R*109-12,220+B*17,24,12,2,g),mt(h,R*109-5,224+B*17,10,2,1,p)}Mi(h,"NIGHT PASS",-21,171,20,p),Mi(h,on[t][0],55,171,20,"#d2efff"),mt(h,-92,227,184,65,8,dt);for(let R=0;R<10;R++)mt(h,-81+17*R,258-16*rs(R*.8),12,27+16*rs(R*.8),1,p+"91");h.restore(),Um(h,468,826,b);let w="M-410 897 Q-360 690 -236 664 Q-10 623 236 664 Q360 690 410 897 L420 1100 L-420 1100 Z";if(Qt(h,w,Lt(h,0,637,0,860,v,u,dt)),h.save(),h.clip(new Path2D(w)),Df(h,-409,640,818,233,5900),h.restore(),h.save(),h.translate(0,13),h.scale(.97,1),h.lineWidth=2.3,h.setLineDash([6,5]),h.strokeStyle=p+"8b",h.stroke(new Path2D(w)),h.restore(),Qt(h,"M-370 945 Q-300 660 0 671 Q300 660 370 945 L380 1100 L-380 1100Z",Lt(h,0,666,0,999,dt,"#040711","#151b26")),r){Qt(h,"M-420 917 Q-347 1025 -261 1025 L261 1025 Q336 1016 420 917 L420 1103 L-420 1103 Z",Lt(h,0,1e3,0,1103,dt,g,u)),mt(h,-386,1062,784,48,13,Lt(h,0,1062,0,1110,u,g,dt)),mt(h,-110,1010,220,152,48,Lt(h,-110,0,105,0,dt,g,u,Ks,dt));for(let R of[-1,1]){h.save(),h.scale(R,1),Qt(h,"M75 1027 L338 997 L329 972 L75 987 Z",Lt(h,0,973,0,1027,g,dt)),mt(h,279,956,109,55,18,Lt(h,0,956,0,1010,v,g,dt));for(let B of[306,337,344,351])mt(h,B,958,4,52,1,dt);h.restore()}wt(h,347,1053,34,dt),wt(h,347,1053,30,Lt(h,0,1024,0,1084,os,dt,g)),wt(h,347,1053,25,_?Ks:"#ad2821"),Mi(h,_?"KEY":"START",347,1054,13,"#fdfcf2")}let F=[0,1,4,6,8,9].includes(t);if(F){h.save(),h.translate(0,856),h.scale(1.05,1.05),Nm(h,p,!0,i,_),h.restore();for(let R of[-1,1])h.save(),h.translate(152*R,859),h.rotate(R*.068),mt(h,-47,-53,94,115,9,"#000104"),mt(h,-43,-49,86,107,5,Lt(h,0,-47,0,53,"#182732","#050c12","#151b27")),Mi(h,R<0?"GEAR":"km/h",0,R<0?-29:37,16,"#ddd8ca"),mt(h,-28,R<0?44:-41,56,2,1,p+"ca"),h.restore()}else{for(let R of[-1,1])h.save(),h.translate(R*132,867),Nm(h,p,R<0,i,_),h.restore();mt(h,-43,789,86,116,9,dt),mt(h,-39,795,78,103,4,"#122335"),Mi(h,"km/h",0,855,14,"#b4c6d3")}for(let R of[-1,1]){h.save(),h.translate(277*R,825),h.scale(R,1),mt(h,-29,-18,58,81,7,dt),mt(h,-24,-14,48,72,4,"#161d28");for(let B=0;B<7;B++)mt(h,-16,48-B*8,32,4,1,B<(R>0?5:4)?p:"#10151d");h.restore()}let P=Lf(Ma(c*.67),Ma(c*.67)),L=P.getContext("2d");L.translate(P.width*.5,P.height*.5),L.scale(P.width/670,P.height/670),r_(L,i,p,t);let C,S;if(!r){let R=function(B,W,V,ee,z){let se=Lf(Ma(c*.001*W),Ma(c*.001*V)),J=se.getContext("2d");return J.scale(se.width/W,se.height/V),J.translate(ee,z),B(J,p,i),se};C=R(o_,204,264,98,110),S=R(a_,240,332,120,7)}return{panel:f,rim:P,accent:p,scale:d,central:F,mitt:C,sleeve:S}}var As=null;function md(n,e,t,i,s,r,o,a=0,l=0,c=!1){if(!(e>0&&t>0))return;let f=hr(s),h=f?.trim??s?.paint??on[i][3];(!As||As.W!==e||As.H!==t||As.id!==i||As.paint!==h||As.day!==o||As.showroom!==c||As.theme!==f)&&(As={W:e,H:t,id:i,paint:h,day:o,showroom:c,theme:f,...c_(e,t,i,o,h,c,f)});let{panel:d,rim:m,accent:p,scale:v,central:g,mitt:u,sleeve:b}=As,_=((r.s||0)+20)%40-20,y=o||c?0:Math.exp(-_*_*.019),D=Hl(1,r.speed/153),N=(r.steer||0)*(1.47-.2*D);n.save(),n.drawImage(d,0,0,e,t),n.translate(e*.5,0),n.scale(t*.001*v,t*.001*v),c&&n.translate(0,-502);for(let C of[-1,1]){if(g&&C===1)break;let S=C<0?r.rpm/9e3:r.speed/240;n.save(),n.translate(g?0:C*132,g?856:867),n.rotate((.767+1.466*Gl(0,Hl(1,S)))*Tn),g&&n.scale(1.05,1.05),Qt(n,"M-16 -4 L89 -1 L89 1 L-16 4Z","#ff4626"),Pn(n,"M-4 -1 L82 0","#ffcb8e",1.4),wt(n,0,0,11,"#1f2632"),wt(n,0,0,10,os),wt(n,0,0,8,dt),wt(n,0,0,5,"#292f3e"),n.restore()}for(let C=0;C<11;C++){let S=r.rpm>(C+1)*706,R=C>8?"#ff3221":C>6?"#ffb958":p,B=C*15-80,W=g?732:752;mt(n,B,W,11,7,2,S?R:"#263042"),S&&!o&&s_(n,B+5,W+4,14,R)}let w=c?"P":(g?"":"D")+r.gear;Mi(n,String(Math.round(r.speed)),g?152:0,g?854:824,g?46:44,"#f5fcff"),Mi(n,w,g?-152:0,g?871:880,g?56:28,p);let F=c?0:N,P=c?994:1002,L=c?0:3.5*(r.steer||0)*D;if(n.translate(L,P),n.save(),n.rotate(F),n.drawImage(m,-335,-335,670,670),n.restore(),!c)for(let C of[-1,1]){let S=C*F-.377,R=277*js(S),B=277*rs(S);if(P+B>1136)continue;n.save(),n.scale(C,1),n.translate(R,B);let W=S*.6-.134,V=26*js(W)-93*rs(W),ee=26*rs(W)+93*js(W),z=Gl(19,405-R-V),se=Gl(78,189-ee-B),J=Math.hypot(z,se);n.save(),n.translate(V,ee),n.rotate(-Math.atan2(z,se)),n.scale(1,Gl(1,J/280)),n.drawImage(b,-120,-7,240,332),n.restore(),n.rotate(W),n.drawImage(u,-98,-110,204,264),n.restore()}if(y>.013){n.save();let C=-260-42*_;n.translate(C,-207),n.scale(1,.416);let S=n.createRadialGradient(0,0,0,0,0,610);S.addColorStop(0,"#ffaf5e4b"),S.addColorStop(.44,"#ffab5436"),S.addColorStop(1,"#ef8d4400"),n.globalAlpha=y,n.globalCompositeOperation="screen",n.fillStyle=S,n.fillRect(-610,-610,1220,1220),n.restore()}n.restore()}var Fm=`
float cwInv(float x) {
  return (x < 0. ? -1. : 1.) / max(.0005, abs(x));
}
// A sheared ellipsoidal cushion. The rim light and piping use a continuous
// object coordinate so the seat details stay put as the camera orbits.
void cwSeat(vec3 p,vec3 d,vec3 extent,bool pad,inout float nearest,inout vec3 shade){
  p/=extent;
  d/=extent;
  float a=dot(d,d), b=dot(p,d);
  float h=b*b-a*(dot(p,p)-1.);
  if(h<=0.)return;
  float dist=(-b-sqrt(h))/a;
  if(dist<=.001 || dist>=nearest)return;
  vec3 n=p+dist*d;
  // Upholstered pads flatten at the shoulder rather than tapering to points.
  float cap=pad?.847:.814;
  bool shoulder=abs(n.y)>cap;
  if(shoulder){
    if(n.y*d.y>=0.)return;
    dist+=(sign(n.y)*cap-n.y)*cwInv(d.y);
    if(dist>=nearest)return;
    n=p+dist*d;
    if(dot(n,n)>1.)return;
  }
  nearest=dist;
  float x=abs(n.x);
  float light=max(0.,dot(n,vec3(-.35,.84,.34)));
  float edge=1.-clamp(-dot(n,normalize(d)),0.,1.);
  float piping=abs(x-(pad?.72:.61)+.075*n.y);
  float side=smoothstep(.55,.86,x);
  shade=vec3(.040,.060,.088)+vec3(.10,.124,.151)*(light+.39*side)
        +vec3(.102,.127,.14)*(edge*edge);
  shade*=.76+.24*smoothstep(-.4,.25,n.y);
  if(shoulder)shade=vec3(.126,.151,.184)*(.7+.5*n.y);
  float seam=1.-smoothstep(.012,.061,piping);
  shade+=vec3(.174,.056,.031)*seam*(.64+.36*step(.25,fract(n.y*10.)));
  if(!pad && n.z<-.2){
    float panel=(1.-smoothstep(.43,.63,x))*smoothstep(.04,.48,n.y);
    shade+=vec3(.068,.021,.011)*panel;
    float harness=length(max(vec2(abs(x-.281)-.087,abs(n.y-.58)-.029),0.));
    shade=mix(vec3(.011,.02,.036),shade,smoothstep(.018,.051,harness));
    shade+=vec3(.086,.096,.122)*(1.-smoothstep(.035,.063,harness))*step(.033,harness);
  }
}
vec3 cabinWindow(vec3 pos, vec3 d, float carId) {
  // Normalise roof and seat positions across hatchbacks, GTs, and the MR.
  bool hatch=carId==3.||carId==9.;
  bool tall=carId==7.||carId==3.;
  bool mid=carId==8.;
  float roof=tall?1.45:carId==4.?1.20:carId==6.?1.23:mid?1.25:
             carId==9.?1.37:carId==5.?1.35:carId==2.?1.32:1.29;
  float scaleY=.50/(roof-.82);
  pos.y=.82+(pos.y-.82)*scaleY;
  d.y*=scaleY;
  pos.z+=mid?.31:hatch?.10:0.;
  float rear=mid?1.01:hatch?1.87:carId==5.?1.77:1.44;

  // Second pane, pillars, shelf and footwell behind the front seats.
  float sx=((d.x<0.?-.782:.782)-pos.x)*cwInv(d.x);
  float sz=((d.z<0.?-.965:rear)-pos.z)*cwInv(d.z);
  float hit=max(.005,min(sx,sz));
  vec3 farp=pos+d*hit;
  bool side=sx<sz;
  float u=side?farp.z:abs(farp.x);
  float high=side?min(1.231,min(.834+(u+.84)*.65,.824+(rear-u)*.59)):
                   1.219-.045*u-.49*smoothstep(.49,.7,u);
  float sill=side?.84+.025*u:(d.z<0.?.852:.884);
  float window=smoothstep(.0,.035,min(high-farp.y,farp.y-sill));
  if(side)window*=smoothstep(.038,.067,abs(u-(carId==7.?.136:.335)-.12*(1.2-farp.y)));
  float sky=smoothstep(.84,1.25,farp.y);
  vec3 col=mix(vec3(.032,.046,.066),vec3(.149,.212,.271)+sky*vec3(.076,.091,.115),window);
  col+=vec3(.058,.068,.08)*(1.-smoothstep(.0,.028,abs(farp.y-sill+.018)));

  // Dashboard and the raised instrument bin on the right.
  float top=(.802-pos.y)*cwInv(d.y);
  if(top>.0 && top<hit){
    vec3 q=pos+d*top;
    if(q.z<-.394){
      hit=top;
      float vent=1.-smoothstep(.029,.044,abs(q.z+.713));
      float bin=1.-smoothstep(.79,1.,length((q.xz-vec2(.35,-.48))*vec2(4.65,5.92)));
      col=vec3(.108,.135,.16)*(1.-.34*vent-.37*bin);
      col+=vec3(.081,.096,.115)*(1.-smoothstep(0.,.018,abs(q.z+.421)));
    } else if(q.z>.76){
      hit=top;
      col=vec3(.050,.077,.102);
    }
  }

  // Separate headrests and reclining seat backs. Test near and far seats
  // so the interior still has depth at a strict side-on viewing angle.
  vec3 sp=pos,sd=d;
  sp.z-=.26*(pos.y-.81);
  sd.z-=.26*d.y;
  for(int i=0;i<2;i++){
    float cx=i==0?-.356:.356;
    cwSeat(sp-vec3(cx,.781,.286),sd,vec3(.246,.323,.119),false,hit,col);
    cwSeat(pos-vec3(cx,1.129,.348),d,vec3(.132,.11,.083),true,hit,col);
  }

  // Steering column visible in silhouette through the side windows.
  vec3 hub=(pos-vec3(.356,.799,-.366))*vec3(15.8,18.,7.);
  vec3 axis=d*vec3(15.8,18.,7.);
  float at=clamp(-dot(hub,axis)/dot(axis,axis),0.,hit);
  vec3 np=hub+axis*at;
  float rad=dot(np,np);
  if(rad<1.){
    hit=at;
    col=vec3(.043,.059,.083)+.073*rad;
  }
  // Inclined steering rim, hub and three spokes.
  float wheelT=(-.271-pos.z-.415*(pos.y-.834))*cwInv(d.z+.415*d.y);
  if(wheelT>.0&&wheelT<hit){
    vec2 p=(pos+d*wheelT).xy-vec2(.356,.834);
    p.y*=1.082;
    float r=length(p);
    float spoke=min(abs(p.y+.042-.22*abs(p.x)),max(p.y,abs(p.x)));
    if(abs(r-.154)<.019||r<.054||(r<.15&&spoke<.014)){
      hit=wheelT;
      col=vec3(.026,.038,.058)+vec3(.185,.213,.248)*smoothstep(.151,.174,r);
      if(r<.148&&r>.066)col+=vec3(.098,.114,.143);
      if(r<.022)col+=vec3(.117,.105,.091);
      if(p.y>.132&&abs(p.x)<.011)col+=vec3(.225,.095,.032);
    }
  }

  // Mirror stem and a rounded shell. Its reflective face is visible from
  // the back window, while the casing faces the windscreen.
  float mt=(-.20-pos.z)*cwInv(d.z);
  if(mt>.0&&mt<hit){
    vec2 m=(pos+d*mt).xy-vec2(0.,1.148);
    float shell=length(max(abs(m)-vec2(.095,.021),0.));
    if(shell<.016||(abs(m.x)<.011&&m.y>.02)){
      col=vec3(.027,.041,.059);
      if(d.z<0.&&shell<.009)col=vec3(.134,.20,.264)+vec3(.057,.046,.027)*smoothstep(-.026,.025,m.y);
      if(shell<.016 && m.y>.027)col+=vec3(.061,.076,.091);
    }
  }
  return col;
}
`;var{sin:pt,cos:Rt,PI:vt,pow:Pt,abs:Ht,max:dn,min:Xi,sqrt:as}=Math,xt=vt*2,Ge=(n,e,t)=>n+(e-n)*t,bn=n=>dn(0,Xi(1,n));function Nn(n,e,t){let i=bn((t-n)/(e-n));return i*i*(3-2*i)}var gd=n=>new ye(...n),Gn=(n,e)=>n.map((t,i)=>t+e[i]);function In(n,e,t){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[i],r=n[i+1],o=n[dn(0,i-1)],a=n[Xi(i+2,n.length-1)],l=r[0]-s[0],c=bn((t-s[0])/l),f=1-c,h=(v,g)=>(g[e]-v[e])/(g[0]-v[0]),d=(v,g,u)=>{let b=h(v,g),_=h(g,u);return b*_>0?2*b*_/(b+_):0},m=o===s?h(s,r):d(o,s,r),p=r===a?h(s,r):d(s,r,a);return Ge(s[e],r[e],c*c*(3-2*c))+c*f*l*(f*m-c*p)}function Ui(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new xi(i);return s.anisotropy=2,s}var xd;function h_(){xd||(xd=Ui(1024,256,(e,t,i)=>{let s=87634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=e.createLinearGradient(0,0,0,i);for(let[l,c]of[[0,"#354458"],[.09,"#243045"],[.25,"#83a5c5"],[.381,"#d2dce8"],[.45,"#5e7892"],[.47,"#20354b"],[.5,"#111c2e"],[.57,"#060b15"],[.66,"#3d4350"],[.9,"#161c28"],[1,"#10141c"]])o.addColorStop(l,c);e.fillStyle=o,e.fillRect(0,0,t,i);function a(l,c,f,h,d,m=0){e.fillStyle=d,e.shadowColor=d,e.shadowBlur=m,e.fillRect(l,c,f,h),e.shadowBlur=0}for(let l=0;l<3;l++)for(let c=0;c<120;c++){let f=Math.floor(r()*t),h=Math.floor(76+l*8+r()*28),d=Math.floor(4+r()*14);a(f,h,d,130-h,["#253650","#162139","#070e1a"][l]),a(f+1,h+1,d*.25,126-h,"#3a485e77");for(let m=f+1;m<f+d-1;m+=3)for(let p=h+2;p<124;p+=4)r()>.56&&a(m,p,1.55,2,r()>.41?"#ffd79c":"#b1dafa")}for(let l=0;l<t;l+=128)if(a(l+4,50,2,89,"#0c1825"),a(l+9,50,.8,82,"#bfdcf2"),a(l+6,132,123,1,r()>.5?"#ffc584":"#9bcfe3",5),l%256!==0){a(l+18,86,93,32,"#08101b");for(let c=0;c<6;c++)a(l+20+c*15,88,12,14,c===2?"#5c7284":"#c9d9ed"),a(l+20+c*15,104,12,11,c===2?"#344357":"#7088a1")}for(let[l,c,f,h,d]of[[3,23,174,8,"#d8eaff"],[235,40,186,11,"#f4f8ff"],[445,16,180,13,"#fff0ca"],[719,37,242,9,"#e5f6ff"],[45,68,192,4,"#ffffff"],[339,84,88,3,"#ffe3c0"],[535,67,117,5,"#e5fbff"],[777,72,177,5,"#f2f6ff"],[95,78,5,41,"#f4d2a5"],[511,73,3,61,"#e2f6ff"],[649,80,6,48,"#ffc473"],[838,74,4,51,"#b8e0ff"],[198,120,54,1.4,"#fd3c14"]])a(l,c,f,h,d,7),f>h&&a(l,c+h+4,f,1.2,d,2);for(let l=0;l<1200;l++){let c=r()*t;a(c,145+r()*80,.5+r()*5,r(),r()>.85?"#efd8ba30":"#0b0f19aa")}}).image);let n=new xi(xd);return n.anisotropy=2,n.wrapS=Li,n}function Sa(n,e,t=0){let i=vf.clone(ut.fog);return Object.assign(i,{env:{value:h_()},carId:{value:t},showroom:{value:0},onboard:{value:0},cabinTex:{value:null},paneSize:{value:new it},wrap:{value:n},wingShade:{value:+e},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new ye},power:{value:0},progress:{value:0}}),new hn({side:_n,fog:!0,uniforms:i,vertexShader:`
      #include <fog_pars_vertex>
      uniform float wingShade;
      attribute vec3 tint;
      attribute vec2 shine;
      varying vec3 normalW, toEye, base;
      varying vec2 polish;
      varying float occlusion;
      varying vec3 panel,localD;
      void main(){
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        normalW=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        toEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        base=tint;polish=shine;panel=position;localD=(-toEye)*mat3(modelMatrix);
        // Baked-in sill occlusion and the wing's soft shadow across the deck.
        float foot=.72+.28*smoothstep(.10,.56,position.y);
        float wing=.37*smoothstep(1.52,1.83,position.z)*(1.-smoothstep(1.92,2.21,position.z))*(1.-smoothstep(.91,1.06,position.y));
        occlusion=mix(1.,foot-wing*wingShade,step(4.,shine.y));
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform sampler2D env,cabinTex;
      uniform vec2 paneSize;
      uniform float wrap,carId,showroom,onboard;
      ${Fm}
      uniform float dark,stop,wet,power,progress;
      uniform vec3 lamp;
      varying vec3 normalW, toEye,base;
      varying vec2 polish;
      varying float occlusion;
      varying vec3 panel,localD;
      void main(){
        vec3 v=normalize(toEye), n=normalize(normalW);
        if(dot(v,n)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float rim=pow(max(0.,1.-dot(v,n)),3.);
        float gloss=polish.x;
        vec3 coat=base;
        // Graphics use integral body coordinates so paint follows the door,
        // bonnet, roof and quarter panels without a second coplanar mesh.
        if(polish.y>4.5&&polish.y<5.5){
          float x=abs(panel.x),y=panel.y,z=panel.z;
          float feather=clamp(fwidth(x)*.72,.002,.025);
          if(wrap==1.){
            float line=min(abs(x-.16)-.115,abs(x-.312)-.012);
            float m=1.-smoothstep(-feather,feather,line);
            coat=mix(coat,vec3(.986,.99,1.),m);
            gloss=mix(gloss,.68,m);
          }else if(wrap==2.){
            float l=max(.786-y,x-.777);
            // Bonnet, roof and deck. Keep body-colour A pillars.
            if(z<-.916)l=max(.438-y,x-.715);
            if(z>1.07)l=max(.536-y,x-.805);
            if(l<0.){
              float weave=sin(740.*(x+y-z*.75))*sin((x+y+z)*220.);
              float aa=1.-smoothstep(.003,.010,fwidth(z)+fwidth(x));
              coat=vec3(.060,.075,.098)+.044*weave*aa;
              gloss=.69;
            }
          }else if(wrap==3.){
            if(y<.83 && x>.79){
              float slash=(z+.96)-y*1.22;
              float lane=abs(.195+.42*smoothstep(-.59,.93,z)-y);
              if(lane<.163&&z<1.28&&z>-.94)coat=vec3(.049,.06,.10);
              if(lane<.092&&z<1.32&&z>-.94)coat=vec3(.98,.98,.99);
              if(abs(slash-.49)<.21||abs(slash-.82)<.045)coat=vec3(1.,.27,.035);
              if(abs(slash-.16)<.064)coat=vec3(.99);
            }
            if(z>1.69&&y<.81){
              float q=x-(.205+.44*y);
              if(abs(q)<.145)coat=vec3(.065,.077,.115);
              if(abs(q)<.119)coat=vec3(1.,.27,.03);
              if(abs(q-.203)<.034)coat=vec3(.99);
            }
            if(z<-.94&&x<.75&&y>.35){
              float q=x+.198*z;
              if(abs(q)<.075)coat=vec3(.99);
              if(abs(q-.15)<.042)coat=vec3(1.,.27,.03);
            }
          }else if(wrap>=4.){
            float p=panel.x;
            int color=0;
            // The opponents' team graphics continue around the rear for chase views.
            bool flank=x>.79&&y<.824&&abs(z)<1.78;
            if(wrap==4.){
              float q=p-.315;
              if(abs(q)<.154||abs(q+.211)<.021)color=1;
              if(flank){
                float v=y-.422-.112*z+.057*sin(3.8*z);
                if(abs(v)<.187&&abs(z)<1.28){
                  if(abs(v)>.168||mod(floor((v+.168)/.112)+floor((z-.38*y)/.135),2.)<1.)color=1;
                }
                if(abs(v+.24)<.025)color=1;
              }else if(z>1.68&&y<.84&&p<-.12){
                if(mod(floor(p/.093)+floor(y/.093),2.)<1.&&y>.255&&y<.81)color=1;
              }
            }else if(wrap==5.){
              if(flank){
                float u=z-1.82*y;
                float q=y-.432-.127*z;
                if(abs(q)<.155)color=2;
                if(abs(q+.192)<.013)color=3;
                float s=mod(u+.14,.372);
                if(abs(q+.069*sin(13.*u))<.278&&s<.095)color=3;
                if(abs(q)<.30&&s>.154&&s<.176)color=4;
              }else if(x<.773){
                float t=(z>1.87||z< -1.97)?y:z*.78;
                float s=mod(p+.38*t,.38);
                if(s<.139)color=2;
                if(s<.061)color=3;
                if(s>.194&&s<.212)color=4;
              }
            }else if(wrap==6.){
              if(flank){
                float q=y-.287-.534*abs(z+.25);
                if(q<.034&&abs(z)<1.13&&y>.237+.084*z)color=1;
                if(abs(q)<.071||abs(q-.145)<.017)color=5;
                if(abs(q+.079)<.012)color=6;
              }else{
                float q=x-.265-.524*abs(y-.61);
                if(y>.81||abs(z)<1.78)q=x-.382-.14*(abs(z)-1.36);
                if(q>.03&&q<.17)color=1;
                if(abs(q)<.052||abs(q-.16)<.014)color=5;
                if(abs(q+.058)<.01)color=6;
              }
            }else if(wrap==7.){
              float s=flank?z:p;
              float q=y-.363-.092*sin(s*5.3+.3)-.043*sin(s*8.6)-(flank?.104*z:0.);
              if(y<.81&&(flank||abs(z)>1.88)){
                if(q<.107)color=2;
                if(q<.023)color=7;
                if(abs(q+.049)<.025||abs(q-.126)<.022)color=3;
                if(q<-.128)color=2;
              }
              if(x<.768&&y>.61&&abs(z)<1.9){
                float u=p+.26+.156*sin(z*3.61);
                if(abs(u)<.092)color=2;
                if(abs(u-.093)<.043)color=7;
                if(abs(u+.14)<.019)color=3;
              }
            }else if(wrap==8.){
              float q=p+.319;
              if(abs(q)<.113)color=6;
              if(abs(q+.175)<.033||abs(q-.156)<.014)color=5;
              if(flank&&abs(z)<1.55){
                float u=y-.414-.156*z;
                float v=z-1.29*y+.362;
                if(abs(u)<.149)color=8;
                if(abs(u)<.078||abs(v)<.106)color=6;
                if(abs(u-.149)<.021||abs(v+.24)<.044||abs(v-.204)<.025)color=5;
              }
            }else if(wrap==9.){
              // Twin period ribbons turning up behind the door, with a fine ivory keyline.
              if(flank){
                float t=min(1.,max(0.,(z+.49)*.71));
                float q=1.13*(y-.558-.168*t*t*(3.-2.*t));
                q+=(.16*max(0.,abs(z)-1.09));
                if(q<.137&&q>-.141)color=8;
                if(q<.119&&q>.013)color=5;
                if(q<.004&&q>-.118)color=9;
                if(abs(q-.14)<.016)color=6;
              }else if(x<.78||z>1.78){
                float u=p-.366;
                if(abs(u)<.13)color=8;
                if(u>.005&&u<.116)color=9;
                if(u<-.004&&u>-.114)color=5;
                if(abs(u+.155)<.017)color=6;
                if(z>1.78&&p<-.28&&y<.54){
                  float q=y-.236-.14*x;
                  if(abs(q)<.112)color=9;
                  if(q>.015&&q<.112)color=5;
                  if(abs(q-.151)<.016)color=6;
                }
              }
            }else if(wrap==10.){
              // Silver and turquoise blades on the deeply curved flanks.
              if(flank){
                float t=z+.77;
                float q=y-.245-.088*t-.113*t*t;
                float v=y-.641+.095*t-.092*t*t;
                if(q<.113&&q>-.094*t)color=10;
                if(q<.112&&q>.111-.109*t)color=11;
                if(abs(q-.177)<.016&&z>-.76)color=10;
                if(v<.008&&v>-.174+.101*t&&z> -1.46)color=11;
                if(v<-.041&&v>-.145+.097*t&&z> -1.49)color=10;
              }else if(x<.802||abs(z)>1.78){
                float line=x-.281-.17*abs(z-.53)-.12*(.62-y);
                if(line>-.153&&line<.046&&x<.795)color=10;
                if(line>-.068&&line<.076&&x<.795)color=11;
                if(abs(line+.201)<.016)color=11;
                if(z>1.78&&y<.73){
                  float u=y-.159-.36*x;
                  if(abs(u)<.097&&x>.155)color=10;
                  if(abs(u-.035)<.03&&x>.26)color=11;
                }
              }
            }else if(wrap==11.){
              // Folded tricolour blocks turn around the rear quarters.
              if(flank){
                float a=z-1.27*y;
                float b=z+.732*y;
                if(a>-.681&&b<1.47)color=12;
                if(a>-.97&&a<-.728)color=13;
                if(a>-.565&&a<-.462)color=3;
                if(b>.77&&b<1.1)color=13;
                if(y<.225&&z<.93)color=13;
              }else{
                float u=p+.197*z-.26;
                if(u<-.195&&u>-.535)color=12;
                if(u>-.121&&u<.111)color=13;
                if(abs(u+.61)<.025)color=13;
                if(z>1.82&&p>.093&&p-.64*y>.09)color=12;
                if(z>1.82&&p-.64*y>.26)color=13;
                if(z< -1.82&&p<-.31&&p+.71*y<-.07)color=13;
              }
            }else if(wrap==12.){
              // Diagonal checker ribbon with a bright sunset trim.
              float u=flank?z:p;
              float q=flank?y-.414-.21*z:y-.354+.093*p;
              float k=u-.77*q;
              if(!flank&&abs(z)<1.87){
                q=p+.139+.172*z;
                k=z-.77*q;
              }
              if(abs(q)<.196){
                color=15;
                if(mod(floor((q+.195)/.13)+floor(k/.151),2.)<1.)color=14;
              }
              if(abs(q-.233)<.017)color=16;
              if(abs(q+.229)<.015)color=14;
            }else if(wrap==13.){
              // Parallel strokes broken by a reverse-angle cut on the door.
              if(flank){
                float v=z-1.26*y;
                float w=z+.82*y;
                if((v<-.76&&w> -1.32)||(v>-.39&&v<-.095)||(v>.012&&v<.121))color=1;
                if(v<-.97&&v>-1.16||v>-.71&&v<-.612)color=3;
                if(w>.12&&w<.385)color=3;
                if(w>.23&&w<.34||y<.197)color=1;
              }else{
                float q=p+.14-.16*z;
                if(z>1.69)q=p-.136-.53*(.92-y);
                if(abs(q)<.193||abs(q+.337)<.054)color=1;
                if(abs(q+.063)<.054||abs(q-.256)<.024)color=3;
                if(z>1.86&&p<-.285&&y<.58){
                  float t=mod(p+.67*y,.249);
                  if(t>.094)color=1;
                  if(t<.034)color=3;
                }
              }
            }
            if(color==1)coat=vec3(.038,.046,.073);
            if(color==2)coat=vec3(.023,.107,.212);
            if(color==3)coat=vec3(.99,.999,1.);
            if(color==4)coat=vec3(.55,.93,.984);
            if(color==5)coat=vec3(1.,.69,.147);
            if(color==6)coat=vec3(1.,.932,.786);
            if(color==7)coat=vec3(.02,.665,.764);
            if(color==8)coat=vec3(.272,.018,.063);
            if(color==9)coat=vec3(1.,.316,.047);
            if(color==10)coat=vec3(.009,.876,.849);
            if(color==11)coat=vec3(.786,.891,.972);
            if(color==12)coat=vec3(.037,.175,.764);
            if(color==13)coat=vec3(.989,.056,.101);
            if(color==14)coat=vec3(1.,.182,.521);
            if(color==15)coat=vec3(.123,.059,.273);
            if(color==16)coat=vec3(1.,.632,.319);
          }
        }
        float studio=showroom;
        float night=dark*(1.-studio*.82);
        vec3 N=normalize(n);
        float nv=clamp(dot(v,N),.0,1.);
        float grazing=1.-nv;
        float fresnel=.055+.82*grazing*grazing*grazing*grazing*grazing;
        float up=clamp(.5+.5*N.y,.0,1.);
        bool windowPane=polish.y>6.9&&polish.y<7.1;
        float painted=(polish.y>4.49&&polish.y<6.51)?1.:0.;
        float hasGloss=clamp(gloss*.96,.0,1.);
        // Add a subtle amount of parallax to the overhead lights, especially
        // over the long bonnet and across the nearly flat doors.
        vec3 ray=normalize(r+studio*.126*(cameraPosition-toEye-vec3(0.,.75,0.)));
        vec2 uvEnv=vec2(atan(ray.z,ray.x)*.15915494+.5+progress*.0019,
                   clamp(ray.y*.45+.53,.01,.99));
        vec3 sample0=texture2D(env,uvEnv,(1.-hasGloss)*3.3-.3).rgb;
        vec3 environment=sample0*sample0;
        // Broad studio strips: warm rear edge, silver key and cool rim.
        vec3 L1=normalize(vec3(-.30,.81,-.42));
        vec3 L2=normalize(vec3(.55,.59,.72));
        vec3 L3=normalize(vec3(-.75,.39,.61));
        float key=clamp(dot(N,L1),.0,1.);
        float fill=clamp(dot(N,L2),.0,1.);
        float bounce=clamp(dot(N,L3),.0,1.);
        float reflectedWarm=max(.0,dot(r,L2));
        float reflectedCool=max(.0,dot(r,L1));
        float edge=max(.0,dot(r,L3));
        vec3 overhead=vec3(1.,.93,.87)*(.70*pow(reflectedWarm,82.)+.71*pow(reflectedWarm,540.))
                      +vec3(.72,.88,1.)*(.39*pow(reflectedCool,96.)+.70*pow(reflectedCool,350.))
                      +vec3(.72,.89,1.)*(.21*pow(edge,45.)+.84*pow(edge,410.));
        float diff=.18+.45*up+.31*key+.20*fill+.16*bounce;
        float sun=max(.0,dot(N,lamp)),hot=max(.0,dot(r,lamp));
        vec3 street=vec3(1.,.74,.48)*power*(1.-studio);
        vec3 irradiance=vec3(diff)*mix(vec3(1.01,.995,1.),vec3(.83,.85,.915),night);
        irradiance+=street*sun*.26;
        vec3 c=coat*irradiance;
        if(painted>.5){
          // Metallic basecoat is darkest near grazing angles. Clearcoat
          // specular stays untinted even with a very saturated paint.
          float flop=.7+.36*sqrt(nv);
          float sill=.79+.21*smoothstep(.12,.68,panel.y);
          c*=flop*occlusion*sill;
          c+=coat*key*.115*up;
          c+=coat*environment*.19*hasGloss;
          c+=vec3(.026,.034,.045)*up*up;
        }else{
          c*=.89+.1*key;
        }
        float smoothSurface=gloss*gloss;
        vec3 glossy=environment*(.078+.19*smoothSurface+.58*fresnel)
                   +overhead*(.19+.46*smoothSurface)
                   +vec3(.06,.08,.121)*rim;
        glossy+=street*(.31*pow(hot,21.)+1.12*pow(hot,246.));
        glossy*=1.-.29*night;
        if(windowPane){
           vec3 cab;
           if(paneSize.x>1.){
              // The seats and dash are shaded in linear light on a separate target.
              vec4 inside=texture2D(cabinTex,gl_FragCoord.xy/paneSize);
              vec3 cabinLight=pow(max(vec3(.0),inside.rgb),vec3(.4545));
              cab=mix(vec3(.128,.174,.225),cabinLight*.84+vec3(.014,.018,.025),inside.a);
           }else{
              cab=cabinWindow(panel,normalize(localD),carId);
           }
           c=cab*(1.-.5*night)*(1.-.55*fresnel)+
              (environment*(.18+.42*fresnel)+overhead*.21+vec3(.032,.056,.083)*(.36+up*up))*(1.-.31*night);
           c+=street*(.2*pow(hot,21.)+.72*pow(hot,260.));
        }else{
           c+=min(1.1,gloss)*glossy;
        }
        if(onboard>.5){
          // The view of the bonnet faces away from the beam. The sky, tree
          // cover and moving sodium lights are its dominant light sources.
          float sweep=.58+.42*sin(progress*.337+panel.x*2.9+panel.z*1.5);
          float lampTrace=pow(max(0.,dot(r,lamp)),18.);
          vec3 wash=vec3(.8,.94,1.)*(.034+.14*sweep)*(.75+wet*.25);
          c*=mix(vec3(.72,.75,.77),vec3(.41,.48,.57),night);
          c+=painted*(wash+street*(lampTrace*.48+.04));
        }
        // Restrained shoulder; avoid white patches over the curved panels.
        vec3 over=max(vec3(0.),c-.78);
        c=min(vec3(.78),c)+.224*over/(over+.224);
        if(polish.y>0.&&polish.y<2.){
           c=base*polish.y*(.86+1.02*stop+.06*dark)+gloss*.11*environment+.065*overhead;
        }
        if(polish.y>1.99&&polish.y<3.) c=base*(.19+1.48*stop);
        if(polish.y<0.) c=base*(-polish.y)*(.80+.29*dark)+.046*environment;
        gl_FragColor=vec4(c,1.);
        #include <fog_fragment>
      }`})}function Er(n){let e=[],t=[],i=[],s=[],r=(f,h,d,m)=>{let p=e.length/3;for(let v=0;v<=h;v++)for(let g=0;g<=f;g++){let u=g/f,b=v/h;e.push(...d(u,b));let[_,y=0,D=0]=typeof m=="function"?m(u,b):m;if(t.push((_>>16)/255,(_>>8&255)/255,(_&255)/255),i.push(y,D),g&&v){let N=p+g+v*(f+1),w=N-f-2;s.push(w,w+1,N,N,N-1,w)}}};function o(f,h){r(f[0].length-1,f.length-1,(d,m)=>f[Math.round(m*(f.length-1))][Math.round(d*(f[0].length-1))],h)}function a(f,h,d,m=5){let p,v=[];for(let g=0;g<f.length;g++){let u=gd(f[g]),b=gd(f[Xi(g+1,f.length-1)]).sub(gd(f[dn(g-1,0)])).normalize();p||(p=Ht(b.y)>.9?new ye(1,0,0):new ye(0,1,0));let _=new ye().crossVectors(b,p).normalize();p=new ye().crossVectors(_,b).normalize(),v.push(Array.from({length:m+1},(y,D)=>u.clone().addScaledVector(p,h*Rt(D*xt/m)).addScaledVector(_,h*pt(D*xt/m)).toArray()))}o(v,d)}function l([f,h,d],m,p,v,g,u=12){r(u,6,(b,_)=>[f+m*Rt(b*xt)*pt(_*vt),h+p*Rt(_*vt),d+v*pt(b*xt)*pt(_*vt)],g)}function c(){let f=new Bt;for(let[d,m,p]of[["position",e,3],["tint",t,3],["shine",i,2]])f.setAttribute(d,new bt(m,p));f.setIndex(s),f.computeVertexNormals();let h=f.attributes.normal.array;for(let d=0,m=0;d<e.length;d+=3,m+=2)if(Ht(e[d])<1e-4&&e[d+1]>.41&&i[m+1]>=5&&Ht(h[d])<.24){h[d]=0;let p=Math.hypot(h[d+1],h[d+2])||1;h[d+1]/=p,h[d+2]/=p}return new At(f,n)}return{surface:r,strip:o,pipe:a,ellipse:l,mesh:c}}var ot=[790295,.07],_t=[66057,0],lt=[1580329,.18],en=[11977427,1.12],vd=[1120552,1.28],Cr=[659744,1.53],Nt=[5331306,.8],Le=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i));var{hypot:f_,abs:u_,sign:d_}=Math,yd=(n,e)=>f_(n[0]-e[0],n[1]-e[1]);function _d(n){let e=[];for(let t=0;t<n.length;t++){let i=n[t],s=n[t+1];if(e.push(i),t<2||t>7)continue;let r=n[t-1],o=n[t+2],a=yd(i,s),l=a/(a+yd(r,i)),c=a/(a+yd(s,o));e.push(i.map((f,h)=>.5*(f+s[h])+.105*(l*(s[h]-r[h])-c*(o[h]-f))))}return e}var Uf=14,bd=(n,e,t,i)=>n+(2*(e-n)+(n-2*e+t)*i)*i,di=34;function Ta({id:n,belt:e,skin:t,strip:i,nose:s,tail:r,front:o,back:a,arch:l,paint:c,petrol:f,dark:h}){let d=[.052,.052,.031,.036,.043,.028,.055,.033,.037,.047][n],m=.133,p=[];for(let b of[s,r]){let _=d*(b===s?.91:1),y=b-d_(b)*_,D=_d(e(y)),N=_d(e(b)),[w,F]=N[Uf],P=_*.74,L=N.map(([W,V],ee)=>{if(ee<Uf)return[W-_*(W/w)**4,V-P];let z=(F-V)/(F-m);return[(w-_)*(1-z*.014),Ge(F-P,m,z)]}),C=Le(6,W=>D.map(([V,ee],z)=>{let[se,J]=N[z],[te,ne]=L[z];return t(bd(V,se,te,W),bd(ee,J,ne,W),bd(y,b,b,W))}));p.push(b===s?C.reverse():C);let S=L.slice(0,Uf+1);S.unshift(...S.slice(1).reverse().map(([W,V])=>[-W,V]));let R=L.slice(Uf).map(([,W])=>{let V=(F-P-W)/(F-P-m);return S.map(([ee,z])=>t(ee*(1-V*.014),Ge(z,m,V),b))}),B=R.at(-1);i(R,f?(W,V)=>V>.49?f:c:c),i([B,B.map(([W,,V])=>[W,.103,V])],h);for(let W of[-1,1]){let V=C.map(z=>z.at(-1)),ee=Le(8,z=>{let se=Ge(y,b===s?o-l-.002:a+l+.002,z);return t(...e(se).at(-1),se)}).slice(1);b===s?V.push(...ee):V.unshift(...ee.reverse()),i([V.map(([z,se,J])=>[W*z,se,J]),V.map(([z,,se])=>[W*(z-.011),.107,se]),V.map(([z,,se])=>[W*(z-.087),.104,se])],h)}}let v=[...Le(9,b=>Ge(s+d*.91,o-l-.002,b)).slice(1),...Le(di,b=>o-l*Rt(b*vt)),...Le(21,b=>Ge(o+l+.002,a-l-.002,b)),...Le(di,b=>a-l*Rt(b*vt)),...Le(10,b=>Ge(a+l+.002,r-d,b)).slice(0,-1)],g=[...p[0],...v.map(b=>_d(e(b)).map(([_,y])=>t(_,y,b))),...p[1]],u=f?(b,_)=>{let[,y,D]=g[Math.round(_*(g.length-1))][Math.round(b*(g[0].length-1))];return y<.43&&u_(D)>1.68?f:c}:c;i(g,u),i(g.map(b=>b.map(([_,y,D])=>[-_,y,D])),u)}function Aa(n,e,t,i,s,r,o,a=0){let l=Math.min(.043,s*.31),c=Le(26,f=>{let h=e*pt((f-.5)*vt),d=h*h/(e*e),m=t+.026*d,p=i+a*d,v=Nn(.966,1,d),g=p-s+v*l*.32;return[[g,.009],[g+l*.13,.021],[g+l*.54,.032],[g+l,.036+r*.11],[Ge(g,p,.62),.039+r*.67],[p-.006,.035+r],[p-.001,.031+r],[p,.009+r],[p-.004,.003+r],[Ge(g,p,.55),.001+r*.44],[g+l*.39,-.002],[g+l*.09,.002],[g,.009]].map(([u,b])=>[h,m+Ge(b,.019+r*.51,v*.28),u])});n(c,o);for(let f of[c[0],c.at(-1)]){let h=f[0].map((d,m)=>Ge(f[2][m],f[8][m],.46));n([f,f.map(()=>h)],o)}}function Ea(n,e,t,i){let s=[...Le(8,r=>r*.72),.735,.747,.757,.763,.77,.779,.79,.803,.82,.842,.87,.902,.94,.975,1];n(s.map(r=>Le(50,o=>e(o,r,t))),i)}function wa(n,e,t,i,s,r,o,a){let l=r+(s?-.286:.294);n(o.map(([c,f,h])=>{let d=i(l)-.013-.026*(1-Nn(.11,.27,c))-.019*Nn(.49,.58,c),m=e(d,c,l)[2],p=Le(9,g=>{let u=Ge(h,d,g*(2-g));return[u,c,Ge(t(u,c,s,f),m,g*g)]}).slice(1),v=Le(28,g=>{let u=Ge(-h,h,g);return[u,c,t(u,c,s,f)]});return[...p.map(([g,u,b])=>[-g,u,b]).reverse(),...v,...p]}),a)}function Ca(n,e,t,i,s,r,o){wa(n,e,t,i,!1,s,[[.339,-.006,.765],[.3,.009,.777],[.2,.049,.792],[.177,.06,.793],[.148,.08,.792],[.136,.084,.787],[.12,.083,.78],[.111,.081,.771]],r),wa(n,e,t,i,!1,s,[[.121,.09,.796],[.113,.094,.796],[.096,.092,.788],[.097,.054,.772]],o)}var p_=[15835978,1.11],zm=[16776691,1],Bm=[2304310,.82],m_=[[5,22,9,37,[9542314,1.07]],[5,15,5,-47,en],[6,26,3,0,[7899299,1.04]],[8,17,19,0,[12107209,.91]],[7,18,34,0,[9936563,1.09]],[8,20,0,0,[5398126,.91]],[9,15,-21,0,[10003644,1]],[11,12,0,0,[15907664,1.04]],[5,19,-21,27,[11910861,1.06]],[5,26,31,0,zm]],g_=[null,[6,24,0,0,p_],[14,10,0,0,zm],[5,19,9,32,Bm]],x_=[2303018,.19],v_=[2171691,.22],km=[3356224,.25],y_=[16464163,16758063,14886437,16074274,16755998,15615271,15939113,16066590,16750625,16133668];function Ra(n,e,t,i=0){let s=Er(n),r=[],o=0,a=(S,R,B=!1)=>{let W=S[0].length;if(B)for(let V=0;V<S.length;V++){let ee=o+V*W;r.push([ee,ee+W-1])}o+=W*S.length,s.strip(S,R)},[l,c,f,h,d]=g_[i]||m_[t],m=!i&&t===5,p=i===3||m,g=!i&&t!==7||i===3?en:d,u=(S,R,B)=>[e*R*.001,S*Rt(B)*.001,S*pt(B)*.001],b=(S,R,B=36)=>a(S.map(([W,V])=>Le(B,ee=>u(W,V,ee*xt))),R,!0),_=[[0,-116],[299,-116],[324,-101],[337,-78],[338,-51],[333,-47],[338,-43],[338,-4],[333,0],[338,4],[338,43],[333,47],[338,51],[337,78],[328,103],[312,120],[299,125],[278,126],[250,121],[240,108]];b(_,(S,R)=>{let B=Math.round(R*(_.length-1));return[5,8,11].includes(B)?_t:B<14?x_:v_},36);for(let S of[-1,1])for(let R=0;R<36;R+=S<0?2:1){let B=R*xt/36;a([[338,51,.002],[336.8,78,.031],[S<0?323.5:327.4,S<0?101:103,.071]].map(([W,V,ee])=>[u(W,S*V,B+ee),u(W-.36,S*V,B+ee+.023)]),_t)}b([[309,120.9],[304,125],[301,124.4]],km,36),b([[266,123],[258,127],[251,121]],ot,36);for(let S=0;S<36;S++){let R=(Math.floor(S/6)+S%6*.042)*xt/6;a([[271,125.7],[291,126.25]].map(([B,W],V)=>[0,.019].map(ee=>u(B,W,R+ee+V*.029))),km)}b([[252,116],[247,130],[241,131],[238,126]],g,36),b([[238,126],[235,121],[229,122]],p?Nt:d,36);let y=p?199:221;if(b([[229,122],[y+2,p?99:116],[y,87],[y,18],[0,18]],(S,R)=>R===0?g:R===.25&&p?en:R<1?lt:_t,36),p){b([[217,108],[211,112],[200,98]],en,36);for(let S=0;S<18;S++){let R=S*xt/18;a([1,-1].map(B=>[-1,0,1].map(W=>[e*(.1125+(1-W*W)*.002),(211*Rt(R)+W*4.5)*.001,(211*pt(R)+B*(4.5-2*W*W))*.001])),Nt)}}let D=[9013903,.37],w=[ot,Nt,Nt,_t,Nt,[12435392,.59],D,D,[7829628,.36],D,ot];b([[95,26],[181,26],[183,32],[180,36],[183,40],[182,50],[175,52],[147,52],[145,52],[103,52],[96,51]],(S,R)=>w[Math.round(R*10)],32),b([[101,51],[95,57],[92,59],[62,59]],Nt,24);for(let S=0;S<32;S++){let R=S*xt/32;a([32,40].map(B=>[.009,.066].map(W=>u(182.75,B,R+W))),Nt)}for(let S=0;S<14;S++)for(let R=0;R<3;R++){let B=xt*S/14+R*.105+R*R*.015,W=117+R*23,V=W*Rt(B),ee=W*pt(B);a([1,-1].map(z=>[-1,0,1].map(se=>[e*.05245,(V+se*4.3)*.001,(ee+z*(4.3-2*se*se))*.001])),ot)}let F=p?97:109;for(let S=0;S<l;S++){let R=xt*S/l,B=Rt(R),W=pt(R),V=(ee,z,se)=>[e*se*.001,(ee*B-z*W)*.001,(ee*W+z*B)*.001];for(let ee of h?[-1,1]:[0]){let z=h<0?11:0,se=c*(h<0?.79:h?.83:1.06),J=f+ee*Math.abs(h),te=h?c*.58:c*1.11,ne=[[61,se,ee*z,F-4],[95,se*.94,f*.12+ee*(h<0?20:9),F+4],[y-37,c*(h?.54:.82),J*.69,p?108:130],[y+4,te,J,p?103:120]];a(ne.map(([De,fe,Q,_e])=>{let ae=Xi(6,fe*.43);return[[-fe,79],[-fe,_e-9],[-fe+ae,_e],[fe-ae,_e],[fe,_e-9],[fe,79]].map(([j,Ae])=>V(De,Q+j,Ae))}),(De,fe)=>De===0||De===1?lt:(De===.2||De===.8)&&i===3?Nt:d)}}b([[71,57],[75,F-6],[69,F+1],[33,F+1]],d,24),b([[34,F],[31,F+6],[27,F+7]],i===3?[16202787,.79]:en,20),b([[27,F+7],[22,F+10],[0,F+10]],Bm,20);for(let S of[-7,4])a([-10,10].map(R=>[0,6].map(B=>[e*(F+10.7)*.001,R*.001,(S+B+.44*R)*.001])),g);let P=[3,5,9].includes(t)?4:5;for(let S=0;S<P;S++){let R=xt*(S+.5)/P;a([[13,1],[11,3],[8,3],[8,8],[6,10],[0,10]].map(([W,V])=>Le(6,ee=>[e*(F+V)*.001,(51*Rt(R)+W*Rt(xt*ee))*.001,(51*pt(R)+W*pt(xt*ee))*.001])),(W,V)=>V<.4?ot:V===1?Nt:en)}let L=s.mesh(),C=L.geometry.attributes.normal;for(let[S,R]of r){let B=C.getX(S)+C.getX(R),W=C.getY(S)+C.getY(R),V=C.getZ(S)+C.getZ(R),ee=Math.hypot(B,W,V)||1;C.setXYZ(S,B/ee,W/ee,V/ee),C.setXYZ(R,B/ee,W/ee,V/ee)}return L}function Pa({surface:n,strip:e,pipe:t,ellipse:i},s,r,o,a,l,c){let f=[y_[l],.78],h=(p,v,g)=>[r+s*p*.001,o+v*.001,a+g*.001],d=[[-75,125,165,65],[-62,119,180,70],[-36,124,188,75],[0,134,193,71],[36,124,188,75],[62,119,180,70],[75,125,165,65]],m=([p,v,g,u])=>[[53,v+8],[60,v],[u-4,v+5],[u,v+13],[u,g-11],[u-6,g],[32,g],[28,g-8],[29,g-16],[53,g-17],[53,v+8]].map(([b,_])=>h(b,p,_));e(d.map(m),f);for(let p of[-1,1])e(m([75*p,125,165,65]).map(v=>[v,h(58,75*p,150)]),f),t([h(75,29*p,145),h(72,52*p,146)],.004,en,4),e([1,-1].map(v=>[-1,0,1].map(g=>h(74-g*g*1.4,54*p+g*7,163+v*(7-g*g*3)))),Nt);e([-17,17].map(p=>[146,170].map(v=>h(74,p,v))),ot);for(let p of[-10,0,10])e([0,5].map(v=>[-8,8].map(g=>h(75,p+v+g*.3,158+g))),en)}function Om(n=5,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===5,a=n===7,l=n===9,c=new an,f=Sa(+t,!l&&s!==1,n),h=[e?.paint??(o?16117211:a?2510779:10143282),o?.82:.99,5],d=[1055015,1.18,7],m=[10070195,.96],p=[526862,.16],v=[4607062,.5],g=[1258297,.61],u=[h[0],h[1],6],b=[1120037,.5],_=[1580587,.64],y=[a?16360987:o?16088355:16661031,.72],D=M=>M-Math.sign(M)*(.048*bn(Ht(M)/.89)+(M>0?.282:.122)*bn((Ht(M)-1.68)/(M>0?.55:.535))),{surface:N,pipe:w,strip:F,ellipse:P,mesh:L}=Er(f),C=-1.285,S=1.285,R=.338,B=.375,W=-2.215,V=2.23,ee=o?[[W,.825,.604,.6],[-2.139,.884,.654,.648],[-1.313,.916,.768,.785],[-.814,.901,.838,.816],[.34,.899,.858,.855],[1.281,.918,.887,.894],[2.136,.904,.928,.904],[V,.891,.916,.897]]:a?[[W,.857,.734,.714],[-2.094,.93,.795,.776],[-1.34,.961,.862,.855],[-.849,.9,.887,.872],[.2,.914,.901,.882],[1.36,.971,.949,.932],[1.891,.944,.968,.936],[V,.91,.944,.915]]:[[W,.771,.556,.556],[-2.136,.836,.623,.621],[-1.679,.896,.761,.774],[-1.283,.913,.804,.806],[-.862,.874,.818,.806],[.05,.877,.852,.855],[1.3,.931,.884,.915],[2.095,.919,.928,.907],[V,.835,.94,.875]],z=M=>In(ee,1,M),se=M=>In(ee,2,M),J=M=>In(ee,3,M);function te(M,H,$){let ce=Pt(Ht(M)/.932,o?7:a?5:4);return H+Nn(-1.73,W,H)*(ce*(o?.108:a?.143:.18)+.024*Pt(($-.39)/.29,2))-Nn(1.74,V,H)*(ce*(o?.084:a?.126:.158)+.018*Pt(($-.51)/.38,2))}function ne(M,H,$){return[M,H,te(M,$,H)]}function De(M){let H=z(M),$=se(M),ce=J(M),O=Ht(Ht(M)-S),be=1-Nn(.38,.55,O),K=O<=B+1e-7?R+as(dn(0,B*B-O*O)):.133,he=ce-.05,xe=dn(K,he-.205),ie=(1-be)*(o?.035:.047);return[[0,$],[H*.36,$-.004],[H*.6,$-.013],[H*.74,$-.017],[H*.85,Ge(ce,$,.28)-.007],[H*.92,ce],[H*.966,ce-.009],[H*.987,ce-.027],[H*.996,he],[H,Ge(he,xe,.23)],[H-.008*(1-be),Ge(he,xe,.68)],[H-.004,xe],[H-ie*.43,Ge(xe,K,.33)],[H-ie,Ge(xe,K,.73)],[H-ie*.7,Ge(xe,K,.84)],[H-.012,Ge(xe,K,.92)],[H-.024,K]]}Ta({id:n,belt:De,skin:ne,strip:F,nose:W,tail:V,front:C,back:S,arch:B,paint:h,dark:ot,petrol:o?g:null});for(let M of[-1,1]){for(let ie of[C,S]){let x=Le(di,A=>{let T=ie-B*Rt(A*vt),E=R+B*pt(A*vt);return[M*(z(T)-.024),E,T]});F([x,x.map(([A,T,E])=>[M*.69,T,E])],ot),F([x,x.map(([A,T,E],X)=>[M*(z(E)-.003),T+.015*pt(X*vt/di),E-.015*Rt(X*vt/di)])],h),F([x.map(([A,T,E])=>[M*.7,T,E]),x.map(([A,T,E])=>[M*.7,.136,E])],_t)}for(let ie of[C,S])F(Le(23,x=>{let A=pt(x*vt),T=Rt(x*vt),E=ie-B*T,X=R+B*A,q=M*(z(E)-.02);return[[q-.04*M,X-.006*A,E+.006*T],[q+.005*M,X-.006*A,E+.006*T],[q+.011*M,X+.001*A,E-.001*T]]}),p),w(Le(24,x=>{let A=ie-(B+.017)*Rt(vt*x);return[M*(z(A)+.001),R+(B+.017)*pt(vt*x),A]}),.0031,o?v:u,4);let H=Le(9,ie=>{let x=Ge(-.906,.906,ie),A=M*(z(x)-.015);return[[A-M*.03,.205,x],[A+.014*M,.167,x],[A+.033*M,.135,x],[A+.02*M,.108,x],[A-.02*M,.11,x]]});F(H,o?g:h),F([H.map(ie=>ie[3]),H.map(ie=>[ie[3][0],.098,ie[3][2]])],lt);for(let ie of[0,9]){let x=H[ie];F([x,x.map(([,A,T])=>[M*.817,A,T])],lt)}let $=(ie,x,A=0)=>{let T=De(ie).slice(8),E=0;for(;E<T.length-2&&x<T[E+1][1];)E++;let X=T[E],q=T[E+1];return ne(M*(Ge(X[0],q[0],bn((X[1]-x)/dn(1e-4,X[1]-q[1])))+A),x,ie)},ce=ie=>w(ie.map(([x,A])=>$(x,A,.008)),.004,ot,4),O=(ie,x)=>{let A=(E,X,q,G)=>F(Le(11,Z=>{let le=2*Z-1,Te=X*as(dn(0,1-Pt(le,6))),de=ie+le*E;return[$(de,x-Te,q),$(de,x,q+.003),$(de,x+Te,q)]}),G);A(.102,.034,.007,p),A(.091,.025,.009,lt),F(Le(9,E=>{let X=ie+Ge(-.085,.083,E),q=.014+.011*pt(E*vt);return[$(X,x-.004,q),$(X,x+.01,q+.002),$(X,x+.014,q-.004),$(X,x+.013,.013)]}),o?m:u);let T=$(ie-.073,x-.014,.017);P(T,.004,.008,.008,Nt,6),w([Gn(T,[.005*M,-.005,0]),Gn(T,[.005*M,.005,0])],.0018,_t,3)};a?(ce([[-.733,.824],[-.741,.459],[-.723,.292],[-.644,.236],[.115,.239],[.133,.704],[.156,.841]]),ce([[.115,.239],[.69,.239],[.818,.31],[.902,.517],[.99,.669],[1.135,.767],[1.167,.848]]),O(-.028,.761),O(.876,.762)):(ce([[-.806,.77],[-.802,.45],[-.748,.273],[-.627,.225],[.477,.231],[.594,.307],[.673,.695],[.681,.826]]),O(.51,.735));let be=Le(52,ie=>{let x=Ge(-1.943,2.125,ie);return $(x,J(x)-.062,.003)});w(be,.0028,o?v:u,4);let K=a?1.736:1.61,he=a?.793:o?.774:.769;if(M===-1){let ie=x=>Math.sign(x)*as(Ht(x));w(Le(20,x=>$(K+.105*ie(Rt(xt*x)),he+.079*ie(pt(xt*x)),.006)),.0034,ot,4),w([$(K-.104,he-.016,.011),$(K-.104,he+.015,.011)],.005,lt,4)}for(let ie of a?[-.732,.15,1.166]:[-.806,.68]){let x=J(ie)-.068;w([$(ie,x-.019,.006),$(ie,x+.01,.005),ne(M*(z(ie)*.987),x+.043,ie),ne(M*(z(ie)*.922),x+.072,ie)],.0033,lt,4)}let xe=(ie,x,A,T)=>{for(let[E,X]of[[W,-1.665],[-.904,.904],[1.666,V]])F(Le(23,q=>{let G=Ge(E,X,q);return[$(G,ie,.001),$(G,ie-.006,T),$(G,ie-x,T),$(G,ie-x-.008,.001)]}),A)};o?(xe(.459,.286,g,.018),xe(.475,.039,ot,.025),xe(.516,.013,g,.016),xe(.352,.011,Nt,.026),xe(.165,.035,lt,.021)):a?(xe(.505,.04,u,.014),xe(.467,.011,ot,.012)):xe(.494,.036,lt,.016);for(let ie of[-1.823,1.849]){let x=$(ie,.571,.004);P(x,.008,.02,.072,ot),P(Gn(x,[M*.005,0,0]),.007,.013,.063,[ie<0?14912035:14292250,.63,-.61])}for(let ie of[-1.823,1.849])for(let A=-3;A<=3;A++){let T=ie+A*.014;w([$(T,.571-.009,.016),$(T,.571+.009,.016)],.0022,ie<0?[16757547,.33,-.82]:[16732467,.4,.71],3)}w(Le(12,ie=>$(Ge(1.604,2.225,ie),.555+.004*pt(vt*ie),.002)),.0028,ot,4),w(Le(12,ie=>$(Ge(-2.195,-1.67,ie),.38+.022*ie,.002)),.0028,lt,4),F(Le(10,ie=>{let x=Ge(1.668,2.223,ie),A=M*(z(x)-.025);return[ne(A,.137,x),ne(A-.017*M,.115,x),ne(M*.671,.126,x)]}),lt),F(Le(17,ie=>{let x=Ge(-2.09,-1.01,ie),A=z(x)*(.331+.144*ie);return[-.024,0,.027].map(T=>ne(M*(A+T),se(x)-.003-.006*ie+(.011-Ht(T)*.41)*pt(vt*ie),x))}),h),w(Le(12,ie=>ne(M*z(-2.043)*.589*ie,se(-2.043)-.012*ie*ie+.002,-2.043)),.003,lt,4),w(Le(17,ie=>{let x=Ge(-2.03,-.906,ie);return ne(M*z(x)*.59,se(x)-.011,x)}),.003,lt,4)}N(1,1,(M,H)=>[Ge(-.754,.754,M),.142,Ge(W+.14,V-.14,H)],_t);let fe=o?[[0,-.98,.797,.781],[.19,-.51,1.117,.687],[.315,-.206,1.302,.616],[.347,-.109,1.333,.613],[.54,.707,1.351,.631],[.629,1.073,1.34,.637],[.666,1.178,1.306,.645],[.932,1.945,.978,.739],[1,2.081,.896,.772]]:a?[[0,-1.001,.839,.748],[.14,-.643,1.193,.668],[.301,-.309,1.413,.642],[.406,-.024,1.455,.643],[.598,.67,1.45,.658],[.705,.978,1.403,.67],[.872,1.391,1.139,.706],[1,1.625,.913,.754]]:[[0,-1.286,.734,.755],[.119,-.942,1.004,.703],[.312,-.287,1.299,.627],[.451,.134,1.367,.632],[.592,.878,1.373,.641],[.723,1.506,1.353,.663],[.788,1.731,1.302,.683],[.881,2.021,1.152,.725],[1,2.206,.898,.771]];function Q(M,H,$,ce=0){let O=In(fe,1,M),be=In(fe,2,M),K=In(fe,3,M),he=bn(H/.76),xe=bn((H-.76)/.24),ie=O+Pt(H,2.5)*(o?.122-.253*M:.203-.437*M),x=Ge(se(ie),J(ie),.62)-.016,A=K*he,T=be-(o?.022:.042)*he*he;if(H>.76){let E=z(ie)*.908;A=K+(E-K)*Pt(xe,o?.96:.75),T=Ge(T,x,xe*xe*.57+xe*.43)}return[$*(A+ce*H),T+ce*(1-.58*xe),ie]}for(let M of[-1,1]){let H=function(X,q,G,Z){for(let le of[!0,!1])N(17,15,(Te,de)=>{let Me=Te*(le?.75:.728),oe=Te**11,ge=le?0:.012;return Q(Ge(X+G*Te*Te+ge+.019*oe,q+Z*Te*Te-ge-.022*oe,de),Me,M,le?.006:.011)},le?p:d)},$=function(X,q,G){let Z=G?0:.01,le=G?0:.008;N(25,10,(Te,de)=>{let Me=.8+le,oe=.985-le,ge=X+Z+(X<.33?.073*Pt(1-de,3):.007*(1-de)),Fe=q-Z-(q>.65?.087*Pt(1-de,2):.005*de),Ze=Ge(ge,Fe,Te),ze=Ge(Me,oe,de);return ze+=Pt(1-Te,11)*.015*(.58-de)+Pt(Te,11)*.023*(.46-de),Q(Ze,ze,M,G?.006:.012)},G?_t:d)};Ea(F,Q,M,h),H(.026,o?.324:.329,.02,-.006),H(l?.758:o?.639:.718,.958,.019,-.034);let ce=o?.549:a?.45:.541,O=o?.837:a?.866:.815;$(.082,O,!0),$(.083,ce,!1),$(ce,O,!1),a&&w(Le(9,X=>Q(.789,.8+X*.184,M,.011)),.012,lt,4);for(let X of Le(6,q=>Ge(l?.79:o?.681:.763,.913,q)))w(Le(9,q=>Q(X+.004*q*q,q*.683,M,.014)),.0013,[7032899,.24],3);w(Le(23,X=>Q(Ge(.085,O,X),.99,M,.005)),o?.014:.009,lt),w(Le(15,X=>Q(Ge(.075,.324,X),.764,M,.004)),.009,o?ot:h);let be=l?.758:o?.639:.718;for(let[X,q]of[[.055,.308],[be+.041,.898]])w(Le(14,G=>Q(Ge(X,q,G),.746,M,.011)),.007,p,4),w(Le(14,G=>Q(Ge(X,q,G),.755,M,.014)),.0025,o?m:v,4);w(Le(29,X=>Q(Ge(.222,be+.114,X),.762,M,.012)),.0075,lt,5),w(Le(29,X=>Q(Ge(.222,be+.114,X),.76,M,.015)),.004,o?m:u,4),w(Le(18,X=>Q(Ge(.103,O-.023,X),.989,M,.014)),.0036,o?m:Nt,4),w(Le(12,X=>Q(ce,.802+X*.181,M,.012)),.004,_,4),N(14,1,(X,q)=>Q(.052+.018*X*X+.013*q,.68*X,M,.013),lt);let K=(X,q,G)=>Q(X+.019*q*q,Ht(q),q<0?-1:1,G),he=M===1?.078:-.572,xe=K(.054,he,.017);P(xe,.016,.012,.014,p,6),w([xe,K(.058,he+.116,.021),K(.066,he+.291,.026)],.007,p,5),w(Le(12,X=>K(.059+.014*X+.004*pt(X*vt),he+.028+.541*X,.021)),.009,lt,5),w(Le(10,X=>K(.062+.014*X,he+.068+.449*X,.026)),.0038,Nt,4);let ie=M*(a?.996:.977),x=a?1.001:.974,A=l?-.791:-.603,T=Q(.132,.962,M,.011);w([T,[M*.881,x-.057,A+.025],[ie-.06*M,x-.018,A]],.025,p,7),P(T,.031,.038,.068,lt,8);let E=(X,q,G=0)=>Le(28,Z=>{let le=Rt(xt*Z),Te=pt(xt*Z),de=Me=>Math.sign(Me)*Pt(Ht(Me),o?.6:.79);return[ie+.118*X*de(le),x+.061*X*de(Te)+G+.01*le*M,A+q+.022*le*M]});F([E(.001,-.094),E(.28,-.091),E(.46,-.082),E(.676,-.069),E(.83,-.051),E(.936,-.031),E(.992,-.008),E(1,.032)],o?g:u),F([E(1,.028),E(1,.044),E(.916,.051),E(.85,.046)],p),F([E(.85,.046),E(.55,.055),E(.001,.062)],[6519434,1.63]),o||w(Le(7,X=>[ie+Ge(-.07,.07,X),x-.019,A-.091+.04*(X-.5)*(X-.5)]),.0047,Nt,4)}if(!a){for(let M of[-1,1]){let H=l?.832:.884;N(10,2,($,ce)=>Q(H+.04*ce,.219*$,M,.014),ot),N(27,3,($,ce)=>Q(H+.007+.026*ce,.195*$,M,.019+.0015*(Math.round($*27)%2)),($,ce)=>[Math.round($*27)%2?16724258:8918553,.2,2.5])}w(Le(10,M=>Q(.94-.049*M-.024*M*M,.631*M,1,.025)),.008,ot,4),w(Le(9,M=>Q(.926-.041*M*M-.013*M,.189+.485*M,1,.024)),.006,lt,4)}if(!l)for(let M of[-1,1])w(Le(18,H=>{let $=Ge(a?1.608:1.925,2.222,H);return ne(M*(.728+.024*H),se($)-.006,$)}),.004,ot,4);a||P(Q(.939,.009,1,.025),.026,.018,.018,lt,7);let _e=(...M)=>Aa(F,...M);if(s===2){let M=l?1.531:1.355;for(let H of[-1,1]){F(Le(5,be=>{let K=H*(.45+.083*be),he=Ge(l?1.272:.877,M+.022,be),xe=(l?1.64:1.917)+(l?.437:.243)*be;return[[K-.018,he,xe-.08],[K-.018,he,xe+.08],[K+.018,he,xe+.08],[K+.018,he,xe-.08],[K-.018,he,xe-.08]]}),b);let $=.965*H,ce=[[$,M-.04,1.97],[$,M+.072,1.938],[$,M+.137,2.343],[$,M-.047,2.358],[$,M-.093,2.26],[$,M-.04,1.97]],O=ce.map(([be,K,he])=>[be+.018*H,K,he]);F([ce,O],y),F([ce,ce.map(()=>[$,M,2.16])],b),F([O,O.map(()=>[$+.018*H,M,2.16])],b),F([O.slice(1,3),O.slice(1,3).map(([be,K,he])=>[be+.005*H,K-.029,he])],y)}_e(.97,M,2.325,.32,.052,b,-.038),_e(.939,M+.087,2.329,.052,.009,y,-.038)}else if(s===0&&l){_e(.737,1.33,2.041,.447,.012,u,-.042),_e(.72,1.317,2.037,.158,.011,b,-.042);for(let M of[-1,1])F(Le(9,H=>{let $=M*(.593+.087*H),ce=1.244+H*.117,O=1.696+.08*H;return[[$-.019,ce,O-.104],[$-.022,ce,O+.141],[$+.022,ce,O+.141],[$+.016,ce,O-.104],[$-.019,ce,O-.104]]}),u)}else if(s===0&&a){for(let M of[-1,1])F(Le(16,H=>{let $=M*(.688+.072*H),ce=.878+.535*H,O=1.922+.13*H,be=.265-.127*pt(H*vt*.63);return[[$-.032,ce,O-be],[$-.043,ce,O+.127],[$-.028,ce,O+.144],[$+.031,ce,O+.144],[$+.043,ce,O+.126],[$+.043,ce,O-be],[$+.005,ce,O-be-.025],[$-.032,ce,O-be]]}),u);_e(.796,1.358,2.214,.328,.032,u,-.024),_e(.733,1.327,2.216,.108,.027,b,-.02),_e(.702,.941,2.194,.213,.031,u,-.035)}else if(s===0){for(let M of[-1,1])F(Le(12,H=>{let $=M*(.61+.125*H),ce=.899+.014*H;return[[$,ce-.026,2.008],[$,ce+.031,2.051],[$,ce+.061,2.182],[$,ce-.009,2.154]]}),g);_e(.876,.903,2.325,.258,.052,g,-.054),_e(.874,.963,2.331,.079,.017,ot,-.06)}let ae=(M,H,$,ce)=>te(M,$?V:W,H)+($?1:-1)*ce;function j(M,H,$,ce,O,be,K,he=!0,xe=0,ie=0){let x=$>.29?10:6,A=ce>.086?6:4;N(x,A,(T,E)=>{let X=2*E-1,q=ce*(X*(1.46-.46*X*X)),G=(2*T-1)*($-O+as(dn(0,O*O-Pt(dn(0,Ht(q)-ce+O),2)))),Z=M+G*(1+q*xe),le=H+q+G*ie;return[Z,le,ae(Z,le,he,be)]},K)}let Ae=[[6161680,14947093,16743500,.96],[6435072,16746247,16768105,-.86],[3622744,11057090,15595263,-.65],[6836520,15579979,16773029,-.97],[1847358,10205897,15595519,-1.1],[3605770,10096661,16726045,.79]];function ue(M,H,$,ce,O,be,K=8,he=!0,xe=0){let[ie,x,A,T]=Ae[be];N(2*K,6,(E,X)=>{let q=M+(E*2-1)*$*(1-.072*Pt(2*X-1,6)),G=H+ce*(X*2-1)+xe*(q-M),Z=Math.round(2*K*E)%2,le=Ht(X-.5);return[q,G,ae(q,G,he,O+.0032*Z+.003*(.5-le))]},(E,X)=>{let q=Math.round(2*K*E)%2,G=Math.round(6*X);return!G||G===6?[ie,.56]:G===3&&q?[A,.37,T]:G===5?[x,.37,T*.62]:[x,.55,T*(q?.94:.56)]})}function Ce(M,H,$,ce,O=!1){let be=(K,he)=>Le(20,xe=>{let ie=M+Rt(xt*xe)*$*K,x=H+pt(xt*xe)*$*K;return[ie,x,ae(ie,x,!1,ce+he)]});F([be(1,0),be(.966,.006),be(.877,.007)],p),F([be(.877,.007),be(.763,.011),be(.588,.005)],(K,he)=>[he===1?4405805:O?16765284:13162460,.85]),F([be(.588,.005),be(.525,.008),be(.308,.013),be(.001,.015)],(K,he)=>[O?he<.33?13270300:16771454:he<.33?7837875:15924479,.72,-.53-.8*he]);for(let K=0;K<14;K++){let he=K/14*xt;F([[.61,.88],[.61,.88]].map((xe,ie)=>xe.map(x=>{let A=M+$*x*Rt(he+ie*.095),T=H+$*x*pt(he+ie*.095);return[A,T,ae(A,T,!1,ce+.013)]})),[O?16761670:12242650,.94,-.85])}}function pe(M,H,$,ce,O,be,K,he=!1){j(0,M,H+.023,$+.015,.034,ce-.009,lt,!1,K),j(0,M,H+.015,$+.009,.028,ce-.005,v,!1,K),j(0,M,H+.008,$+.003,.023,ce,_t,!1,K);for(let x of[-1,1])F(Le(6,A=>{let T=2*$*(A-.5),E=x*(H+.014-.008*Pt(2*A-1,8))*(1+T*K);return[[E,M+T,ae(E,M+T,!1,ce-.004)],[E*.974,M+T,ae(E*.974,M+T,!1,.002)]]}),p),F(Le(14,A=>{let T=(2*A-1)*H*(1+x*$*K),E=M+x*($+.009);return[[T,E,ae(T,E,!1,ce-.005)],[T,E,ae(T,E,!1,.002)]]}),lt);let xe=(x,A,T)=>{let E=H*x*(1+A*$*K),X=M+$*A;return[E,X,ae(E,X,!1,ce+T)]};for(let x=1;x<=be;x++){let A=2*x/(be+1)-1;F(Le(14,T=>[xe(T*1.972-.986,A-.059,.005),xe(T*1.972-.986,A,.011),xe(T*1.972-.986,A+.028,.011)]),he?_:v),he||w(Le(10,T=>xe(T*1.956-.978,A+.03,.013)),.0018,Nt,3)}let ie=he?O+Math.ceil(O*$/H):O;for(let x=-ie;x<=ie;x++)if(he)for(let A of[-1,1]){let T=x/O,E=$/H,X=A*E,q=dn(-1,(-.98-A*T)/E),G=Xi(1,(.98-A*T)/E);G<=q||F(Le(4,Z=>{let le=Ge(q,G,Z);return[xe(T+le*X-.004,le,.013),xe(T+le*X+.004,le,.014)]}),A<0?v:Nt)}else{let A=x/(O+.382);F(Le(3,T=>[xe(A-.009,T*1.95-.97,.003),xe(A+.009,T*1.95-.97,.004)]),Nt)}}function re(M,H,$,ce){let O={H:["06","28","35"],1:["317","68"],6:["206853"],X:["08","26"],2:["025368"],0:["02860"],F:["602","34"],8:["02860","35"]},be=o?"H16":a?"X20":"F18";for(let K=0;K<3;K++)for(let he of O[be[K]])for(let xe=1;xe<he.length;xe++){let ie=(T,E)=>{let X=.5*(1-Math.floor(T/3)),q=M+$*((K-1)*.94+.35*(T%3-1)+.21*X),G=H+$*X;return[q,G,ae(q,G,!0,ce+E)]},x=he[xe-1],A=he[xe];w([ie(x,0),ie(A,0)],.0049,_t,4),w([ie(x,.004),ie(A,.004)],.0038,[13949403,1.13,-.84],5)}}function k(M,H,$){F(M.map(([ce,O,be])=>Le(28,K=>{let he=Ge(-be,be,K);return[he,ce,ae(he,ce,H,O)]})),$)}let we=o?g:h,Re=(M,H,$)=>{k(M,H,$);for(let ce of[-1,1])F(M.map(([O,be,K])=>Le(9,he=>{let xe=he*vt*.5,A=(H?V:W)-(H?1:-1)*.179,T=ae(K,O,H,be),E=z(A)+(o?.006:0)-.034*Nn(.566,.249,O),X=Ge(K,E,pt(xe))+dn(0,be)*.28*pt(2*xe);return[ce*X,O,Ge(T,A,1-Rt(xe))]})),$)};Re([[.587,-.003,.821],[.565,.016,.823],[.53,.042,.826],[.479,.049,.831],[.31,.047,.819],[.27,.045,.812],[.242,.042,.811],[.233,.058,.809],[.201,.061,.799],[.17,.022,.781],[.148,-.019,.762]],!0,we);for(let M of[-1,1])j(M*.661,.27,.108,.015,.013,.053,ot),j(M*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);k([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,lt),k([[.173,.068,.769],[.156,.07,.759]],!0,ot);for(let M=-2;M<=2;M++){let H=M*.156;F([[[H-.008,.184,2.289],[H-.008,.115,2.311],[H-.008,.113,2.203]],[[H+.008,.184,2.289],[H+.008,.115,2.311],[H+.008,.113,2.203]]],lt)}if(r){k([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,b),k([[.117,.211,.904],[.097,.208,.913]],!1,y),k([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,b),k([[.096,.139,.904],[.078,.143,.906]],!0,y);for(let M of[-1,1]){F(Le(12,ce=>{let O=Ge(-.922,.92,ce),be=.958+.043*Pt(ce,6);return[[M*.857,.167,O],[M*be,.125,O],[M*be,.072,O],[M*.858,.074,O]]}),b),F(Le(12,ce=>{let O=Ge(-.922,.92,ce),be=.961+.043*Pt(ce,6);return[[M*be,.108,O],[M*be,.079,O]]}),y);let H=[[.878,.109,-2.238],[.91,.204,-2.066],[.889,.091,-1.97],[.878,.109,-2.238]],$=[-.011,.011].map(ce=>H.map(([O,be,K])=>[M*(O+ce),be,K]));F($,b);for(let ce of $)F([ce,ce.map(()=>[M*.895,.13,-2.09])],lt);F([[[M*.796,.092,-2.31],[M*.92,.092,-2.26],[M*.92,.092,-1.93]],[[M*.796,.117,-2.31],[M*.92,.117,-2.26],[M*.92,.117,-1.93]]],b);for(let ce of[-.922,.92]){let O=ce<0?.958:1.001;F([[[M*.857,.167,ce],[M*O,.125,ce]],[[M*.858,.074,ce],[M*O,.072,ce]]],b)}for(let ce=0;ce<3;ce++){let O=M*(.083+ce*.143);F([[[O,.178,2.342],[O,.059,2.416],[O,.063,2.127]],[[O+.022,.178,2.342],[O+.022,.059,2.416],[O+.022,.063,2.127]]],_)}}}Ca(F,ne,ae,z,W,we,lt),pe(.269,o?.42:.436,.096,.078,o?7:15,4,-.69,!o),j(0,.361,.374,.153,.044,.059,b,!0,.29),j(0,.361,.347,.137,.042,.066,lt,!0,.24),j(0,.363,.276,.084,.008,.076,_t),j(0,.452,.277,.006,.004,.079,Nt);for(let M of[-1,1]){let H=($,ce,O,be,K,he)=>{let xe=(x,A)=>[$+x*O,ce+A*be],ie=[xe(-1,-1),xe(-1,1),xe(1,1),xe(1,-1),xe(-1,-1)];F([-.006,he].map(x=>ie.map(([A,T])=>[A,T,ae(A,T,K,x)])),p)};M===1&&(H(0,.407,.278,.079,!1,.095),H(0,.363,.268,.079,!0,.076)),o&&(H(M*.596,.541,.191,.043,!1,.064),H(M*.59,.283,.122,.063,!1,.079)),j(M*.151,.47,.052,.012,.007,.068,v),j(M*.151,.465,.042,.004,.003,.075,[16773574,.37,-.77]),ue(M*.661,.27,.088,.01,.062,5,7)}j(0,.407,.283,.083,.011,.094,b,!1),j(0,.407,.274,.081,.008,.097,v,!1),j(0,.407,.265,.076,.007,.099,p,!1);function Oe(M,H){for(let $ of[-1,1]){let ce=(O,be,K)=>[O,M+be,ae(O,M+be,!1,H+K)];F(Le(5,O=>{let be=$*.05*O;return[ce(be,.003+.022*O,.002),ce(be,-.008+.025*O,.006),ce(be,-.026+.033*O,.001)]}),[13819365,1.36,-.83])}}let Ue=(M,H,$,ce,O,be,K,he=0)=>{F(Le(12,xe=>{let ie=M+Ge(-ce,ce,xe),x=H-Xi(.018,O*.19)*Pt(xe*2-1,8),A=$+.009*Pt(xe*2-1,8);return[[ie,x-O,A],[ie,x+O-.011,A],[ie,x+O,A+.014],[ie,x+O-he,A+be],[ie,x-O,A+be],[ie,x-O,A]]}),K);for(let xe of[M-ce,M+ce])F([[[xe,H-O,$+.008],[xe,H+O-.021,$+.008]],[[xe,H-O,$+be],[xe,H+O-.018-he,$+be]]],K)};if(o){Re([[.53,.003,.804],[.519,.034,.818],[.466,.057,.822],[.311,.055,.824],[.156,.032,.796],[.135,-.028,.778]],!1,g),Re([[.494,.061,.824],[.456,.061,.827]],!1,ot),Re([[.502,.053,.829],[.464,.059,.832]],!0,ot),j(0,.71,.854,.113,.021,.021,ot),j(0,.71,.319,.094,.012,.027,[4334121,.81]);for(let M=-5;M<=5;M++)j(0,.713+.015*M,.308,.0024,.001,.031,[7090480,.77]);re(0,.708,.071,.036),pe(.544,.326,.048,.067,9,3,.32),Oe(.551,.091),w(Le(23,M=>{let H=1.655*(M-.5);return[H,.844,ae(H,.844,!0,.006)]}),.0036,m,4)}else if(a){Ue(0,.825,-1.561,.319,.126,.536,h,.094),Ue(0,.872,-1.568,.273,.057,.086,ot,.015),Ue(0,.867,-1.572,.257,.043,.061,_t);for(let M of[-.19,-.063,.063,.19])Ue(M,.866,-1.574,.006,.041,.025,Nt);pe(.583,.313,.089,.037,10,3,1.14,!0),j(0,.583,.064,.034,.026,.057,Nt,!1),j(0,.583,.058,.029,.024,.062,lt,!1),Oe(.588,.071),j(0,.828,.213,.026,.017,.024,ot),j(0,.828,.199,.017,.011,.044,[16720914,.1,2.5]),j(0,.717,.067,.024,.022,.022,en),j(0,.717,.057,.018,.016,.027,Cr),re(-.18,.657,.052,.026);for(let M=-8;M<=8;M++)j(.022*M,.828,.009,.011,.004,.046,[16721179,.2,2.4])}else pe(.477,.218,.038,.025,9,2,.31,!0),Oe(.505,.052),j(0,.751,.119,.026,.018,.032,ot),j(0,.751,.103,.01,.009,.038,Nt),re(-.237,.645,.057,.029),Re([[.488,.061,.831],[.452,.062,.829]],!0,lt);for(let M of[-1,1]){if(!o){let H=l?.412:.329;w([[M*(H+.024),.858,ae(H+.024,.858,!0,.019)],[M*H,.819,ae(H,.819,!0,.017)],[M*(H-.019),.609,ae(H-.019,.609,!0,.018)],[M*(H-.063),.562,ae(H-.063,.562,!0,.021)],[0,.562,ae(0,.562,!0,.021)]],.0045,_,4)}if(o){let H=M*.538,$=(K,he,xe=0)=>{let ie=2*K-1,x=2*he-1,A=H+ie*(.179-.012*x*x),T=.756+.087*x-.009*Pt(ie,6);return[A,T,-2.083-.022*(1-ie*ie)+.013*x+.004*x*x-xe]},ce=[[-2.111,.185,.836,.013],[-2.099,.2,.849,.014],[-2.072,.202,.856,.016],[-1.954,.199,.84,.014],[-1.791,.194,.777,.016],[-1.688,.189,.744,.018],[-1.581,.182,.722,.015]],O=(K,he,xe,ie,x)=>{let A=x*2-1;return[H+he*A,xe-ie*(.57*A*A+.43*Pt(A,8)),K+.021*Pt(A,4)]};F(ce.map(K=>Le(12,he=>O(...K,he))),u);for(let K of[-1,1])F(ce.map(he=>{let xe=O(...he,(K+1)*.5),[ie,x,A]=xe;return[xe,[ie+K*.003,x-.007,A],[ie+K*.002,x-.014,A+.001],[ie+K*.001,x-.021,A+.002]]}),u),F(ce.map(he=>{let[xe,ie,x]=O(...he,(K+1)*.5);return[[xe-K*.007,ie-.012,x],[xe-K*.009,ie-.03,x],[xe-K*.015,.655,x-.017]]}),p),w(ce.slice(1,6).map(he=>{let[xe,ie,x]=O(...he,(K+1)*.5);return[xe,ie-.024,x]}),.0031,v,4);F([Le(12,K=>O(...ce[0],K)),Le(12,K=>$(K,.884)),Le(12,K=>$(K,.05)),Le(12,K=>{let[he,xe,ie]=$(K,.017);return[he,.632,ie+.006]})],p);let be=(K,he,xe)=>N(12,4,(ie,x)=>$(.5+(ie-.5)*K,.5+(x-.5)*he,xe[0]),xe[1]);be(.987,.95,[.007,lt]),be(.943,.891,[.009,v]),be(.874,.827,[.012,m]),be(.824,.772,[.014,p]),N(30,10,(K,he)=>{let xe=Math.round(K*30)%2;return $(.103+.794*K,.14+.705*he,.017+.009*pt(K*vt)*pt(he*vt)+.002*xe)},(K,he)=>{let xe=Math.round(30*K),ie=Math.round(10*he),x=xe%2,A=pt(vt*K)*pt(vt*he);return[ie===10||ie===0?6583681:!x&&xe%4===0?13028818:15921369,.82,-(.49+.85*A+.154*x+.117*(ie%2))]});for(let K of[.29,.616,.767])w(Le(18,he=>$(.11+he*.78,K,.029)),.0015,[10859204,.69,-.77],3);for(let K of[-1,1])P($(.5+.454*K,.47,.018),.005,.006,.004,Nt,4);j(M*.596,.541,.198,.045,.012,.064,_t,!1),ue(M*.526,.541,.113,.031,.071,2,11,!1),ue(M*.714,.541,.053,.031,.071,1,5,!1),j(M*.59,.283,.131,.067,.013,.079,_t,!1),j(M*.59,.283,.118,.057,.009,.083,v,!1),ue(M*.59,.283,.11,.049,.088,3,13,!1),j(M*.57,.712,.244,.097,.012,.034,[6558500,.59]);for(let K of[.666,.733,.782]){let he=K===.666;ue(M*(he?.574:.537),K,he?.144:.183,he?.031:.021,.039,0,he?13:17),ue(M*.764,K,.041,he?.031:.021,.039,he?0:1,4)}ue(M*.385,.666,.036,.031,.041,2,4),j(M*.828,.718,.009,.064,.005,.034,[7541529,.5])}else if(a){j(M*.598,.575,.242,.105,.029,.015,ot,!1,.28,M*.104),j(M*.595,.575,.229,.094,.022,.021,v,!1,.28,M*.104),j(M*.586,.574,.206,.085,.02,.026,vd,!1,.28,M*.104),Ce(M*.469,.565,.069,.03),Ce(M*.629,.584,.079,.03),ue(M*.769,.596,.045,.079,.035,1,7,!1,M*.13),j(M*.651,.269,.161,.14,.086,.063,u,!1),Ce(M*.651,.269,.131,.074,!0);for(let H=-1;H<=1;H++)w(Le(9,$=>{let ce=.269+H*.036,O=M*.651+($-.5)*.227;return[O,ce,ae(O,ce,!1,.092)]}),.0028,v,4);j(M*.607,.707,.263,.139,.032,.017,ot,!0,.23,M*.053),j(M*.607,.707,.253,.126,.023,.026,[7866393,.6],!0,.23,M*.053);for(let H=0;H<3;H++){let $=M*(.455+.154*H),ce=.711+.009*(H-1);ue($,ce+.057,.073,.049,.034,H===0?2:H===1?1:0,8,!0,M*.053),ue($,ce-.049,.072,.046,.034,0,8,!0,M*.053),j($,ce-.051,.059,.005,.003,.046,[16731178,.42,1.03])}for(let H=0;H<3;H++){let $=-1.543+.096*H;Ue(M*.476,se($)-.018,$,.097,.021,.053,_,.008)}}else{j(M*.538,.459,.239,.081,.071,.014,ot,!1,.41,M*.157),j(M*.538,.459,.226,.071,.063,.021,m,!1,.41,M*.157),j(M*.503,.451,.18,.065,.055,.026,vd,!1,.4,M*.157),Ce(M*.427,.441,.055,.033),Ce(M*.574,.474,.06,.033),ue(M*.704,.483,.031,.044,.038,1,5,!1,.14*M),j(M*.607,.259,.117,.056,.046,.062,_t,!1);for(let H=-1;H<=1;H++)j(M*.607,.259+.023*H,.088,.005,.004,.071,Nt,!1);j(M*.633,.712,.202,.149,.068,.017,ot,!0,.25,M*.08),j(M*.633,.712,.193,.138,.059,.026,[7210521,.51],!0,.25,M*.08),ue(M*.633,.775,.168,.052,.032,0,16,!0,M*.087),ue(M*.565,.698,.093,.023,.035,2,9,!0,M*.087),ue(M*.739,.706,.064,.024,.036,1,6,!0,M*.087),ue(M*.63,.635,.149,.032,.036,0,14,!0,M*.087)}}for(let M=0;M<(l?2:1);M++){let H=a?.556:-.593+.124*M,$=a?.073:l?.052:.056,ce=(be,K)=>Le(26,he=>[H+$*be*Rt(he*xt),.149+$*be*pt(he*xt),K+.018*pt(he*xt)]),O=r?2.413:2.344;F([ce(1.38,2.118),ce(1.27,O-.09),ce(1.01,O-.067)],v),F([ce(1.012,O-.068),ce(1.02,O-.028),ce(1.014,O-.009)],r?[4275554,1.19]:Nt),F([ce(1.017,O-.009),ce(.98,O),ce(.912,O+.002),ce(.869,O-.004)],en),F([ce(.869,O-.004),ce(.833,O-.019),ce(.812,O-.051),ce(.002,O-.053)],p),F([ce(.801,O-.013),ce(.002,O-.013)],_t)}let Ye=[],We=M=>Ra(f,M,n,i);for(let M of[-1,1]){let H=We(M);for(let $ of[C,S]){let ce=$===C?H:H.clone();ce.position.set(M*($===C?.796:.81),R,$),ce.rotation.order="YXZ",c.add(ce),Ye.push(ce),Pa({surface:N,strip:F,pipe:w,ellipse:P},M,ce.position.x,R,$,n,i)}}if(c.add(L()),l){let M=c.children.at(-1).geometry,H=M.attributes.position;for(let $=0;$<H.count;$++)H.setZ($,D(H.getZ($)));M.computeVertexNormals();for(let $ of Ye)$.position.z=D($.position.z)}let U=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0085":a?"NP 0207":"NP 0018"),I=M=>Ui(512,142,(H,$,ce)=>{H.fillStyle=M?"#edf0e9":"#f9ae19",H.fillRect(0,0,$,ce),H.fillStyle="#121317",H.font="bold 122px Arial, sans-serif",H.textAlign="center",H.textBaseline="middle",H.fillText(U,256,79,469);for(let O of[11,501])for(let be of[12,130])H.beginPath(),H.arc(O,be,4,0,xt),H.fill()}),me=I(!1),ve=I(!0);ve.colorSpace=nn;let Se=new At(new sn(.516,.143),new wn({map:ve}));Se.rotation.y=vt,Se.position.set(0,.407,W-.103+(l?.17:0)),c.add(Se),me.colorSpace=nn;let Pe=new At(new sn(.516,.143),new wn({map:me}));Pe.position.set(0,.363,V+.081-(l?.33:0)),c.add(Pe);let Xe=Ui(128,256,(M,H,$)=>{M.filter="blur(7px)",M.fillStyle="#000",M.fillRect(19,22,H-38,$-44)}),ke=new At(new sn(2.98,5.68),new wn({transparent:!0,map:Xe,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l&&(ke.scale.y=.88),ke.position.y=.013,ke.rotation.x=-vt*.5,ke.renderOrder=-2,c.add(ke);let He=Ui(128,256,(M,H,$)=>{for(let ce of[!1,!0]){let O=M.createRadialGradient(64,64,0,64,64,64);for(let[be,K]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])O.addColorStop(be,(ce?"rgba(180,218,255,":"rgba(252,18,8,")+K+")");M.fillStyle=O,M.fillRect(0,0,H,$/2),M.translate(0,$/2)}});He.colorSpace=nn;let Qe=new wn({transparent:!0,blending:vi,map:He,depthWrite:!1,vertexColors:!0}),Be=Qe.clone();function Je(M,H,$,ce,O,be,K){let he=new Bt,xe=[],ie=[],x=[];for(let E of[-1,1])for(let X of[!1,!0]){let q=xe.length/3;for(let G=0;G<4;G++){let Z=G%2,le=G>>1,Te=E*(X?.539:.584)+M*(Z-.5)*(X&&!be?-1:1),de=H*(le-.5),Me=0;X&&be?de+=2*O+.32:X?(de=de*.78+(o?.742:a?.575:.467)-ce,Me=W-.045-O+(l?.17:o?.114:0)):l&&(Me=-.33),xe.push(Te,de,Me),ie.push(Z,(X?0:.5)+le*.5)}x.push(q,q+1,q+2,q+2,q+1,q+3)}he.setIndex(x),he.setAttribute("position",new bt(xe,3)),he.setAttribute("uv",new bt(ie,2));let A=new mn(new Float32Array(16*4).fill(1),4);he.setAttribute("color",A);let T=new At(he,$);return T.position.set(0,ce,O),T.rotation.x=be,T.renderOrder=K,c.add(T),(E,X)=>{if(!(A.getW(0)===Math.fround(E)&&A.getW(4)===Math.fround(X))){for(let q=0;q<16;q++)A.setW(q,q&4?X:E);A.needsUpdate=!0}}}let et=Je(.86,.55,Qe,.71,V+.079,0,2),je=Je(.9,3.7,Be,.017,2.68,-vt/2,1);return c.userData.update=({speed:M=0,brake:H=0,steer:$=0,rain:ce=!1,night:O=!0,dt:be=.016,s:K,period:he=40})=>{f.uniforms.stop.value=H,f.uniforms.dark.value=O?1:0,f.uniforms.wet.value=ce?1:0;let xe=(K??0)%he,ie=xe>he*.5?xe-he:xe;f.uniforms.lamp.value.set(-2.15,5.7,ie).normalize().applyQuaternion(c.quaternion),f.uniforms.power.value=O?K===void 0?.55:Math.exp(-ie*ie*.007):0,f.uniforms.progress.value=K??0,et((O?.57:.16)+H*.65,O?.65:.11),je(ce?(O?.6:.22)+H*.35:(O?.18:.04)+H*.22,ce?O?.46:.12:O?.09:.015);for(let x of Ye)x.rotation.x=(x.rotation.x-be*M/(3.6*R))%xt,x.position.z<0&&(x.rotation.y=-.35*$)},c.userData.update({}),c}function Vm(n,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===8,a=new an,l=Sa(+t,s!==1,n),c=[e?.paint??(o?432011:16738334),o?1.12:.96,5],f=[c[0],c[1],6],h=[1120037,.5],d=[1580587,.64],m=[o?16038980:16728342,.72],p=x=>x-Math.sign(x)*((o?.072:.044)*bn(Ht(x)/.89)+(o?x>0?.168:.119:x>0?.073:.022)*bn((Ht(x)-1.68)/(x>0?.55:.535))),{surface:v,pipe:g,strip:u,ellipse:b,mesh:_}=Er(l),y=-1.285,D=1.285,N=.338,w=.375,F=-2.215,P=2.23,L=o?[[F,.842,.515,.498],[-2.01,.878,.569,.569],[-1.52,.91,.728,.758],[-1.285,.923,.757,.79],[-.88,.88,.777,.788],[.045,.859,.789,.792],[.78,.934,.827,.861],[1.285,.956,.84,.889],[1.766,.926,.856,.893],[P,.865,.867,.855]]:[[F,.785,.529,.52],[-2.062,.854,.573,.581],[-1.713,.906,.662,.706],[-1.287,.942,.737,.793],[-.976,.91,.762,.762],[-.324,.858,.775,.712],[.217,.864,.765,.739],[.852,.935,.809,.849],[1.294,.979,.855,.929],[1.671,.956,.872,.903],[2.025,.905,.859,.858],[P,.848,.821,.806]],C=x=>In(L,1,x),S=x=>In(L,2,x),R=x=>In(L,3,x);function B(x,A,T){let E=Pt(Ht(x)/.932,o?6:3);return A+Nn(-1.73,F,A)*(E*(o?.078:.232)+.021*Pt((T-.39)/.29,2))-Nn(1.74,P,A)*(E*(o?.061:.19)+.019*Pt((T-.51)/.38,2))}function W(x,A,T){return[x,A,B(x,T,A)]}let V=[1055015,1.18,7],ee=[7964313,.86],z=[3621974,.56],se=[14607596,1.1],J=x=>Math.sign(x)*Ht(x)**.72;function te(x,A,T,E=z){for(let X of[-1,1])for(let q=1;q<A+T;q++){let G=dn(0,(q-A)/T),Z=Xi(1,q/T);u(Le(3,le=>{let Te=Ge(G,Z,le),de=(q-T*Te)/A;return[-.048,.048].map(Me=>x(bn((X>0?de:1-de)+Me/A),Te,X>0?.001:.0025))}),E)}}function ne(x,A,T,E=16){u(x.map(([X,q])=>Le(E,G=>A(X*Rt(xt*G),X*pt(xt*G),q))),T)}function De(x){let A=C(x),T=S(x),E=R(x),X=Ht(Ht(x)-D),q=1-Nn(.38,.55,X),G=X<=w+1e-7?N+as(dn(0,w*w-X*X)):.133,Z=E-.05,le=dn(G,Z-.22),Te=(1-q)*.043,de=o?.014:.038;return[[0,T],[A*.36,T-.004],[A*.6,T-.013],[A*.74,Ge(T,E,o?.13:.51)-.011],[A*.85,Ge(T,E,.85)],[A*.92,E],[A*.966,E-de*.34],[A*.987,E-de],[A*.996,Z],[A,Ge(Z,le,.33)],[A,Ge(Z,le,.75)],[A-.002,le],[A-Te*.43,Ge(le,G,.33)],[A-Te,Ge(le,G,.73)],[A-Te*.7,Ge(le,G,.84)],[A-.012,Ge(le,G,.92)],[A-.024,G]]}Ta({id:n,belt:De,skin:W,strip:u,nose:F,tail:P,front:y,back:D,arch:w,paint:c,dark:ot});for(let x of[-1,1]){for(let oe of[y,D]){let ge=Le(di,Fe=>{let Ze=oe-w*Rt(Fe*vt),ze=N+w*pt(Fe*vt);return[x*(C(Ze)-.024),ze,Ze]});u([ge,ge.map(([Fe,Ze,ze])=>[x*.69,Ze,ze])],ot);for(let Fe of[0,di]){let[Ze,ze,qe]=ge[Fe];u([[[Ze,ze,qe],[x*.69,ze,qe]],[[Ze,.118,qe],[x*.69,.118,qe]]],lt)}u([ge,ge.map(([Fe,Ze,ze],qe)=>[x*(C(ze)-.003),Ze+.015*pt(qe*vt/di),ze-.015*Rt(qe*vt/di)])],c),u([ge.map(([Fe,Ze,ze])=>[x*.7,Ze,ze]),ge.map(([Fe,Ze,ze])=>[x*.7,.136,ze])],_t)}let A=Le(9,oe=>{let ge=Ge(-.906,.906,oe),Fe=x*(C(ge)-.015);return[[Fe-x*.03,.205,ge],[Fe+.014*x,.167,ge],[Fe+.033*x,.135,ge],[Fe+.02*x,.108,ge],[Fe-.02*x,.11,ge]]});u(A,c),u([A.map(oe=>oe[3]),A.map(oe=>[oe[3][0],.098,oe[3][2]])],lt);for(let oe of[0,9]){let ge=A[oe];u([ge,ge.map(([Fe,Ze,ze])=>[x*.817,Ze,ze])],lt)}let T=(oe,ge,Fe=0)=>{let Ze=De(oe).slice(8),ze=0;for(;ze<Ze.length-2&&ge<Ze[ze+1][1];)ze++;let qe=Ze[ze],$e=Ze[ze+1];return W(x*(Ge(qe[0],$e[0],bn((qe[1]-ge)/dn(1e-4,qe[1]-$e[1])))+Fe),ge,oe)},E=o?-.84:-.559,X=o?.246:.697,q=oe=>T(E+.033*(1-oe)**5,Ge(.295,o?.763:.702,oe),.005),G=oe=>T(X+.026*pt(oe*vt),Ge(.321,o?.762:.774,oe),.005);g([...Le(8,oe=>q(1-oe)),T(E+.059,.26,.006),...Le(20,oe=>T(Ge(E+.112,X-.079,oe),.236,.006)),T(X-.018,.264,.006),...Le(9,G)],.0044,_t,5),g(Le(14,oe=>T(Ge(E+.131,X-.119,oe),.225,.005)),.0028,f,4);for(let[oe,ge]of[[E,q],[X,G]]){let Ze=De(oe).slice(4,9).reverse().map(([ze,qe])=>W(x*(ze+.004),qe+.002,oe));g([ge(1),...Ze],.004,_t,4)}let Z=X-.13,le=o?.688:.659,Te=(oe,ge,Fe)=>T(Z+.091*J(oe),le+.026*J(ge),Fe);if(ne([[1.14,.004],[1,.01],[.86,.012]],Te,lt),ne([[.93,.01],[0,.009]],Te,_t),u(Le(9,oe=>{let ge=Z+.164*(oe-.5),Fe=.013+.01*pt(vt*oe);return[T(ge,le-.001,Fe),T(ge,le+.012,Fe+.002),T(ge,le+.017,Fe-.006)]}),f),b(T(Z+.114,le-.009,.006),.006,.011,.011,ee,7),g([T(Z+.114,le-.015,.014),T(Z+.114,le-.005,.014)],.0023,_t,3),x<0){let oe=(ge,Fe,Ze)=>T(1.664+.104*(o?J(ge):ge),.701+.098*(o?J(Fe):Fe),Ze);ne([[1.023,.004],[.972,.006]],oe,ot,24),ne([[.974,.006],[.919,.007]],oe,f,24)}if(o){let oe=(ge,Fe,Ze=0)=>{let ze=Ge(.286+.151*Fe,.84-.017*Fe,ge),qe=Ge(.27+.058*ge,.639+.088*ge,Fe),$e=.051*(1-ge)**.35;return T(ze,qe,$e+Ze)};v(11,7,(ge,Fe)=>oe(ge,Fe),_t),te(oe,12,9,[2503490,.4]);for(let ge of[0,1])u(Le(12,Fe=>[oe(Fe,ge),oe(Fe,ge,.027),oe(Fe,ge+(ge?.15:-.21),.003),oe(Fe,ge+(ge?.24:-.28),-.074)]),f);u(Le(8,ge=>[oe(0,ge),oe(0,ge,.023),oe(-.153,ge,-.011),oe(-.265,ge,-.083)]),c);for(let ge of[.33,.66])u(Le(9,Fe=>[oe(Fe,ge,.006),oe(Fe,ge+.03,.027),oe(Fe,ge+.064,.024),oe(Fe,ge+.082,.003)]),lt),u(Le(9,Fe=>[oe(Fe,ge+.044,.027),oe(Fe,ge+.058,.026)]),ee);g(Le(10,ge=>T(Ge(-.891,.886,ge),.752+.01*ge,.002)),.006,f)}else{let oe=(ge,Fe)=>T(-.877+.037*Fe+.189*ge*(1-Fe*.18),.606-.303*Fe-.024*ge,.008+.009*(1-ge));v(5,8,oe,ot),te((ge,Fe,Ze)=>Gn(oe(ge,Fe),[x*(Ze+.002),0,0]),6,10),u(Le(9,ge=>[oe(0,ge),T(-.895+.046*ge,.606-.303*ge,.031),T(-.924+.044*ge,.613-.318*ge,-.008)]),f);for(let ge=1;ge<4;ge++){let Fe=(Ze,ze,qe)=>Gn(oe(Ze,ge*.239+ze),[x*qe,0,0]);u(Le(7,Ze=>[Fe(Ze,-.035,.005),Fe(Ze,-.026,.019),Fe(Ze,.01,.021),Fe(Ze,.038,.008)]),lt),u(Le(7,Ze=>[Fe(Ze,-.022,.02),Fe(Ze,-.012,.021)]),ee)}g(Le(20,ge=>T(Ge(-.679,.765,ge),.281+.142*Pt(ge,3),.002)),.006,f,5)}for(let oe of[-1.823,1.849]){let ge=(Fe,Ze,ze)=>T(oe+.071*J(Fe),.443+.018*J(Ze),ze);ne([[1.1,.003],[1,.013],[0,.013]],ge,ot,12),ne([[.93,.012],[.88,.016],[0,.017]],ge,oe<0?[13454352,.64,-.78]:[10293787,.31,-.6],12);for(let Fe=-4;Fe<=4;Fe++)u([[-.54,.51].map(Ze=>ge(Fe*.176,Ze,.018)),[-.54,.51].map(Ze=>ge(Fe*.176+.045,Ze,.018))],oe<0?[16757595,.47,-.91]:[15607840,.42,-.67])}g(Le(12,oe=>T(Ge(1.604,2.225,oe),.555+.004*pt(vt*oe),.002)),.0028,ot,4),g(Le(12,oe=>T(Ge(-2.195,-1.67,oe),.38+.022*oe,.002)),.0028,lt,4),u(Le(10,oe=>{let ge=Ge(1.668,2.223,oe),Fe=x*(C(ge)-.025);return[W(Fe,.137,ge),W(Fe-.017*x,.115,ge),W(x*.671,.126,ge)]}),lt);let de=Le(19,oe=>{let ge=Ge(o?-1.599:-1.897,o?-1.248:-.846,oe),Fe=C(ge)*(.606+.04*oe*oe);return W(x*Fe,Ue(Fe,ge)+.004,ge)});g(de,.0036,_t,4),g(de.map(oe=>Gn(oe,[.009*x,.001,0])),.0026,f,4);let Me=Le(18,oe=>{let ge=Ge(o?1.837:1.788,P,oe),Fe=Ge(.565,.663,oe);return W(x*Fe,Ue(Fe,ge)+.005,ge)});g(Me,.004,ot,4)}v(1,1,(x,A)=>[Ge(-.754,.754,x),.142,Ge(F+.14,P-.14,A)],_t);let fe=o?[[0,-1.391,.695,.702],[.083,-1.17,.85,.669],[.258,-.787,1.086,.617],[.373,-.525,1.227,.606],[.428,-.398,1.255,.608],[.637,.122,1.251,.611],[.716,.36,1.232,.629],[.764,.454,1.211,.632],[.852,.595,1.066,.636],[1,.809,.807,.652]]:[[0,-.944,.73,.696],[.095,-.692,.875,.665],[.259,-.314,1.107,.601],[.368,-.015,1.202,.571],[.473,.244,1.229,.572],[.585,.554,1.21,.598],[.697,.921,1.126,.634],[.938,1.646,.911,.693],[1,1.862,.841,.732]];function Q(x,A,T,E=0){let X=In(fe,1,x),q=In(fe,2,x),G=In(fe,3,x),Z=bn(A/.76),le=bn((A-.76)/.24),Te=X+Pt(A,2.5)*(o?.275-.394*x:.261-.559*x),de=Ge(S(Te),R(Te),.62)-.019,Me=G*Z,oe=q-(o?.029:.065)*Z*Z;if(A>.76){let ge=C(Te)*.908;Me=G+(ge-G)*Pt(le,.74),oe=Ge(oe,de,le*le*.57+le*.43)}if(o&&Te<-.84&&Ht(Te-y)<w&&Me>.58){let ge=N+as(dn(0,w*w-(Te-y)**2))+.008;oe=dn(oe,ge)}return[T*(Me+E*A),oe+E*(1-.58*le),Te]}function _e(x,A,T,E){let X=(Z,le=0)=>Q(E+.023*Z*Z,Ht(Z),Math.sign(Z)||1,.023+le),q=Q(.045,Ht(x),Math.sign(x)||1,.024),G=X(Ge(A,T,.46),.017);b(q,.021,.014,.021,lt,7),g([q,Gn(q,[0,.011,-.01]),G],.007,lt,5),g(Le(12,Z=>X(Ge(A,T,Z))),.0054,_t,4),g(Le(9,Z=>X(Ge(A,T,.16+Z*.68),.012*pt(vt*Z))),.006,h,4),g([Gn(G,[-.026,0,0]),Gn(G,[.021,0,0])],.008,z,5)}_e(-.116,-.044,.552,.069),_e(-.599,-.579,-.015,.088);for(let x of[-1,1]){let A=function(Z,le,Te,de){for(let Me of[!0,!1])v(17,15,(oe,ge)=>{let Fe=oe*(Me?.754:.723),Ze=oe**11,ze=Me?0:.012;return Q(Ge(Z+Te*oe*oe+ze+.019*Ze,le+de*oe*oe-ze-.022*Ze,ge),Fe,x,Me?.008:.014)},Me?_t:V);g(Le(16,Me=>Q(Z+Te*Me*Me+.02*Me**11,.75*Me,x,.009)),.005,lt,5),g(Le(16,Me=>Q(le+de*Me*Me-.021*Me**11,.75*Me,x,.01)),.006,lt,5),g(Le(16,Me=>Q(Ge(Z+Te+.018,le+de-.019,Me),.753,x,.008)),.006,z,4)};if(Ea(u,Q,x,c),A(.025,o?.375:.344,.016,-.008),A(o?.773:.565,.962,o?.012:.03,-.026),o){v(10,7,(le,Te)=>Q(Ge(.377,.666,Te),le*.78,x,.008),Cr);for(let le of[.388,.666,.744])g(Le(12,Te=>Q(le,Te*.783,x,.011)),.005,ot);let Z=(le,Te)=>{let de=.241+1.566*le,Me=S(de)-.023,oe=dn(Me,1.216-.347*le);return[x*(.607+.079*le+.15*Te),Ge(oe,Me,Pt(Te,2.1)),de]};v(20,6,Z,f),u(Le(20,le=>[Z(le,0),[x*(.613+.079*le),.819,.241+1.566*le]]),lt),g(Le(20,le=>Z(le,.12)),.01,f),g(Le(16,le=>Gn(Z(le,.03),[-x*.011,-.021,0])),.005,z,4),v(8,15,(le,Te)=>{let de=Ge(.826,1.858,Te);return[x*le*.603,S(de)+.008,de]},ot);for(let le=0;le<9;le++){let Te=.849+le*.108,de=S(Te)+.017,Me=oe=>{let ge=x*(.043+oe*.521);return[[ge,de,Te],[ge,de+.023,Te+.061],[ge,de+.017,Te+.072],[ge,de-.002,Te+.071]]};u(Le(4,Me),le%3===2?f:Nt);for(let oe of[0,1])u([[Me(oe)[0],Me(oe)[1]],[Me(oe)[3],Me(oe)[2]]],lt)}u(Le(12,le=>{let Te=Ge(.804,1.882,le),de=S(Te);return[[0,de+.042,Te],[x*.031,de+.041,Te],[x*.042,de+.036,Te],[x*.043,de,Te]]}),f);for(let le of[0,1])for(let Te of[.027,.581]){let de=.891+le*.943,Me=S(de)+(Te<.1?.043:.012);b([x*Te,Me,de],.009,.005,.009,Nt,6)}}let T=o?.674:.827,E=(Z,le,Te)=>{let de=.077+.071*Pt(1-le,3),Me=T-(o?.024:.082)*Pt(1-le,2),oe=Ge(.797,.986,le)+Pt(1-Z,11)*.015*(.58-le)+Pt(Z,11)*.023*(.46-le);return Q(Ge(de,Me,Z),oe,x,Te)};v(27,11,(Z,le)=>E(Z,le,.006),_t),v(27,11,(Z,le)=>E(.015+Z*.966,.032+le*.924,.013),V),g(Le(26,Z=>E(Z,.012,.018)),.006,lt),g(Le(26,Z=>E(Z,.975,.017)),.009,lt),g(Le(26,Z=>E(Z,.995,.021)),.0035,ee,4),g(Le(26,Z=>Q(Ge(.104,T-.044,Z),.777,x,.005)),.005,ot),g(Le(26,Z=>Q(Ge(.104,T-.044,Z),.763,x,.004)),.005,f);for(let Z of[0,1])g(Le(9,le=>E(Z,le,.011)),.008,lt,4);o||(v(1,10,(Z,le)=>E(.692+.039*Z+.027*le,le,.018),lt),g(Le(12,Z=>E(.694+.027*Z,Z,.022)),.0035,z,4));for(let Z=0;Z<8;Z++)g(Le(9,le=>Q(Ge(o?.806:.607,.914,Z/7)+.012*le*le,le*.685,x,.016)),.0011,[3284510,.16],3);let X=o?-.948:-.538,q=o?.896:.826;b([x*.783,q-.065,X],.043,.045,.07,lt,8),g([[x*.786,q-.066,X],[x*.879,q-.049,X+.013],[x*.927,q-.026,X]],.026,ot,7);let G=(Z,le,Te)=>[x*(.956+.117*J(Z)),q+.06*J(le)+.006*Z,X+Te-.015*Z];ne([[0,-.079],[.34,-.075],[.53,-.067],[.72,-.052],[.892,-.034],[1,-.014],[1.05,.009],[1,.046]],G,f,28),ne([[1,.046],[.968,.053],[.861,.054],[.815,.046]],G,lt,28),ne([[.837,.047],[.796,.049],[.53,.053],[0,.056]],G,[6583696,1.42],28),g(Le(13,Z=>G(Rt(vt*Z)*1.04,-pt(vt*Z)*1.04,.016)),.004,z,4)}let ae=(...x)=>Aa(u,...x);if(s===2){for(let A of[-1,1]){for(let T of[-1,1]){let E=A*.464+T*.043,X=Ue(Ht(E),1.951);b([E,X+.012,1.951],.013,.011,.013,Nt,6)}b([A*.464,Ue(.464,1.95)+.004,1.95],.078,.016,.139,h,10);for(let T of[2.045,2.231])b([A*.985,1.398,T],.007,.013,.013,en,6)}for(let A of[-1,1]){u(Le(5,q=>{let G=A*(.45+.083*q),Z=Ge(.813,1.355+.022,q),le=1.917+.243*q;return[[G-.018,Z,le-.08],[G-.018,Z,le+.08],[G+.018,Z,le+.08],[G+.018,Z,le-.08],[G-.018,Z,le-.08]]}),h);let T=.965*A,E=[[T,1.355-.04,1.97],[T,1.355+.072,1.938],[T,1.355+.137,2.343],[T,1.355-.047,2.358],[T,1.355-.093,2.26],[T,1.355-.04,1.97]],X=E.map(([q,G,Z])=>[q+.018*A,G,Z]);u([E,X],m),u([E,E.map(()=>[T,1.355,2.16])],h),u([X,X.map(()=>[T+.018*A,1.355,2.16])],h),u([X.slice(1,3),X.slice(1,3).map(([q,G,Z])=>[q+.005*A,G-.029,Z])],m)}ae(.97,1.355,2.325,.32,.052,h,-.038),ae(.939,1.355+.087,2.329,.052,.009,m,-.038)}else if(s===0&&o){for(let x of[-1,1])u(Le(6,A=>{let T=x*(.682+.081*A),E=.83+.17*A,X=1.884+.173*A;return[[T-x*.05,E,X-.195],[T+x*.078,E,X-.122],[T+x*.078,E,X+.102],[T-x*.05,E,X+.165],[T-x*.05,E,X-.195]]}),f);ae(.855,.972,2.271,.268,.029,f,-.057),ae(.813,1.021,2.281,.056,.009,h,-.057)}else if(s===0){let x=[[0,.706,.789,1.775,.339,.126],[.22,.753,.921,1.937,.226,.069],[.33,.736,1.02,2.008,.172,.05],[.409,.681,1.079,2.032,.144,.045],[.53,.54,1.089,2.042,.12,.038],[.76,.274,1.065,2.085,.115,.029],[1,0,1.048,2.102,.103,.026]];for(let A of[-1,1])u(Le(34,T=>{let[E,X,q,G,Z]=[1,2,3,4,5].map(Te=>In(x,Te,T)),le=Nn(.27,.445,T)*vt*.5;return Le(18,Te=>{let de=Rt(xt*Te)*Z*(1-.37*pt(xt*Te));return[A*(E+de*Rt(le)),X+de*pt(le)+.025*pt(xt*Te),q+G*pt(xt*Te)]})}),f);for(let A=-8;A<=8;A++){let T=A*.021;u([[-.008,.008].map(E=>[T+E,1.066+T*T*.19,2.219-T*T*.136]),[-.008,.008].map(E=>[T+E,1.08+T*T*.19,2.219-T*T*.136])],[16726045,.26,2.5])}}let j=(x,A,T,E)=>B(x,T?P:F,A)+(T?1:-1)*E;function Ae(x,A,T,E,X,q,G,Z=!0,le=0,Te=0){let de=[];for(let oe=0;oe<4;oe++)for(let ge=0;ge<=3;ge++){let Fe=(oe+ge/3)*vt*.5,Ze=(oe===0||oe===3?1:-1)*(T-X)+X*Rt(Fe),ze=(oe<2?1:-1)*(E-X)+X*pt(Fe);de.push([Ze,ze])}de.push(de[0]);let Me=Le(2,oe=>de.map(([ge,Fe])=>{let Ze=x+ge*oe*(1+Fe*le),ze=A+oe*(Fe+ge*Te);return[Ze,ze,j(Ze,ze,Z,q)]}));u(Me,G)}function ue(x,A,T){u(x.map(([E,X,q])=>Le(28,G=>{let Z=Ge(-q,q,G);return[Z,E,j(Z,E,A,X)]})),T)}let Ce=(x,A,T,E=!0)=>[x,A,j(x,A,E,T)];function pe(x,A,T,E,X,q,G,Z=!0,le=0){let Te=de=>Math.sign(de)*Pt(Ht(de),X);ne(q,(de,Me,oe)=>{let ge=Te(Me)*E;return Ce(x+Te(de)*T*(1+le*ge),A+ge,oe,Z)},G,24)}function re(x,A,T,E,X,q,G,Z=!0){for(let le=0;le<X;le++){let Te=A+E*2*((le+.5)/X-.5);u(Le(6,de=>[[Te+.004,q],[Te,q+.005],[Te-.005,q+.003]].map(([Me,oe])=>Ce(x+T*(de*2-1),Me,oe,Z))),G)}}let k={V:[[[0,1],[.42,0],[1,1]]],M:[[[0,0],[.02,1],[.5,.42],[.98,1],[1,0]]],1:[[[.05,.71],[.47,1],[.47,0]]],2:[[[.02,.918],[.122,1],[.87,1],[.961,.856],[.961,.669],[.081,.166],[.081,0],[.966,0]]],3:[[[0,1],[.84,1],[.978,.856],[.919,.59],[.67,.511],[.943,.409],[.959,.118],[.862,0],[0,0]],[[.224,.511],[.67,.511]]],0:[[[.012,.17],[.012,.833],[.186,1],[.796,1],[.975,.828],[.975,.178],[.804,0],[.174,0],[.012,.17]]]},we=o?"M20":"V13",Re=o?.47:.474;for(let x=0;x<3;x++)for(let A of k[we[x]]){let T=E=>A.map(([X,q])=>Ce(.504+x*.055+.042*X+.009*q,Re+.038*(q-.5),E));g(T(.053),.0064,h,4),g(T(.061),.0047,x===0?[15396593,1.11]:en,6)}wa(u,W,j,C,!0,P,[[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],c);for(let x of[-1,1]){g(Le(23,T=>Ce(x*T*.85,.544+.004*T,.037)),.004,_t,4);let A=x*.681;pe(A,.275,.096,.017,.58,[[1.12,.046],[1,.055],[.84,.058],[0,.059]],lt);for(let T=0;T<8;T++){let E=A+.0185*(T-3.5),X=.009-15e-5*(T-3.5)**2;u(Le(2,q=>[Ce(E-.008,.275+X*(2*q-1),.061),Ce(E+.008,.275+X*(2*q-1),.061)]),[11802898,.38,-.62])}}ue([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,lt),ue([[.173,.068,.769],[.156,.07,.759]],!0,ot);let Oe=r?2.409:2.319;for(let x of[-1,1])for(let A=0;A<(r?3:2);A++){let T=x*(.09+A*(r?.139:.216)),E=r?.065:.096;u([[.187,Oe-.063],[E+.013,Oe],[E,Oe-.03],[E,2.174],[.168,2.129],[.187,Oe-.063]].map(([X,q])=>[[T-.009,X,q],[T+.009,X,q]]),z);for(let X of[-1,1]){let q=T+X*.009;u([[[q,.187,Oe-.063],[q,E+.013,Oe],[q,E,Oe-.03]],[[q,.168,2.129],[q,E+.011,2.159],[q,E,2.174]]],h)}}if(r){ue([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,h),ue([[.117,.211,.904],[.097,.208,.913]],!1,m),ue([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,h),ue([[.096,.139,.904],[.078,.143,.906]],!0,m);for(let x of[-1,1])u(Le(12,A=>{let T=Ge(-.922,.92,A),E=.958+.043*Pt(A,6);return[[x*.857,.167,T],[x*E,.125,T],[x*E,.072,T],[x*.858,.074,T]]}),h),u(Le(12,A=>{let T=Ge(-.922,.92,A),E=.961+.043*Pt(A,6);return[[x*E,.108,T],[x*E,.079,T]]}),m),u([[[x*.895,.119,-2.242],[x*.924,.226,-2.089],[x*.91,.101,-1.984]],[[x*.88,.12,-2.241],[x*.908,.233,-2.087],[x*.894,.101,-1.988]]],h)}Ca(u,W,j,C,F,c,lt);function Ue(x,A){let T=De(A),E=0;for(;E<7&&x>T[E+1][0];)E++;let[X,q]=T[E],[G,Z]=T[E+1];return Ge(q,Z,bn((x-X)/(G-X)))}let Ye=[15265791,.29,-1.1],We=[12509183,.42,-1.13],U=[16748856,.21,-.98],I=[16720148,.28,1.04],me=[16744800,.21,1.06],ve=o?.234:.508;pe(0,.361,.351,.142,ve,[[1.083,.043],[1,.066],[.965,.068]],f,!0,.18),pe(0,.361,.351,.142,ve,[[.965,.068],[.849,.057],[.68,.056],[0,.057]],lt,!0,.18),Ae(0,.363,.275,.082,.01,.078,_t);for(let x of[-1,1]){let A=x*.139;Ae(A,.46,.047,.012,.007,.071,lt),Ae(A,.455,.037,.004,.003,.074,[12441317,.5,-.66])}let Se=o?.403:.431,Pe=.251,Xe=o?.096:.113,ke=o?.27:.663,He=(x,A,T)=>{let E=(2*A-1)*Xe,X=(2*x-1)*Se*(o?.91-.072*E/Xe:.921*as(1-.643*(E/Xe)**2));return Ce(X,Pe+E,T,!1)};pe(0,Pe,Se,Xe,ke,[[1.14,-.011],[1,.087],[.942,.093]],f,!1,o?-.76:.73),pe(0,Pe,Se,Xe,ke,[[.942,.093],[.801,.068],[.754,.067],[0,.067]],_t,!1,o?-.76:.73);for(let x=0;x<6;x++){let A=.21+.122*x;u(Le(10,T=>[He(.094+.812*T,A,.071),He(.094+.812*T,A+.023,.074),He(.094+.812*T,A+.041,.072)]),z)}te((x,A,T)=>He(.081+.838*x,.137+.726*A,.077+T),27,7,[5330787,.41]);let Qe=o?.436:.464;pe(0,Qe,.048,.026,o?.625:.95,[[1.23,.001],[1,.018],[.62,.019],[0,.02]],en,!1),pe(0,Qe,.038,.02,o?.64:.94,[[1,.021],[0,.021]],h,!1);for(let x of[-1,1])g([Ce(x*.024,Qe+.009,.025,!1),Ce(x*.009,Qe-.009,.026,!1),Ce(0,Qe+.001,.026,!1)],.0044,se,4);let Be=o?.337:.338;Ae(0,Be,.252,.076,.009,.104,_t,!1);for(let x of[-1,1]){let A=x*.221;u([[[A,Be-.049,F-.104],[A,Be+.021,F-.104]],[[A,Be-.073,F+.012],[A,Be+.021,F+.012]]],ot)}let Je=o?.816:.766;o&&ue([[.79,.012,.829],[.816,.023,.832],[.837,.006,.81]],!0,h),Ae(0,Je,.194,.019,.012,.03,[3607572,.5]);for(let x=-8;x<=8;x++)u([-.011,.011].map(A=>[-.008,.008].map(T=>Ce(T+x*.021,Je+A,.036))),[16724504,.15,2.5]);if(o){pe(0,.658,.835,.134,.18,[[1.052,.001],[1,.027],[.93,.028],[0,.027]],_t),pe(0,.658,.801,.123,.181,[[1,.028],[.886,.033],[0,.031]],[2626085,.66]),Ae(0,.66,.271,.081,.016,.041,h);for(let x=-5;x<=5;x++){let A=x*.042;u([[-.009,.041],[.001,.052],[.013,.044]].map(([T,E])=>[[A+T-.008,.593,P+E],[A+T+.008,.727,P+E]]),z)}}function et(x,A,T,E,X,q,G,Z=!1,le=0){for(let Te=0;Te<q;Te++){let de=x-T+(Te+.5)*T*2/q,Me=T/q,oe=(ge,Fe)=>[-1,1].map(Ze=>Ce(de+Me*ge+Ze*le,A+Ze*E,X+Fe,Z));u([oe(-.899,0),oe(-.24,.004)],G[0]),u([oe(-.24,.004),oe(.899,0)],G[1])}}for(let x of[-1,1])if(o){let A=(E,X)=>{let q=Ge(-2.096,-1.642,X)+E*.084,G=Ge(.384,.768,E);return W(x*G,Ue(G,q)+.007,q)};v(10,7,A,c);for(let E of[0,1])g(Le(9,X=>A(E,X)),.005,ot),g(Le(11,X=>A(X,E)),.005,ot);let T=x*.566;pe(T,.413,.213,.062,.34,[[1.072,.003],[1,.021],[.84,.03],[0,.022]],_t,!1),pe(T,.413,.203,.055,.33,[[1,.028],[.815,.032],[.71,.034],[0,.035]],ee,!1);for(let E=0;E<2;E++){let X=x*(.472+E*.144);pe(X,.415,.068,.045,.526,[[1.07,.031],[1,.041],[.86,.045]],en,!1),pe(X,.415,.068,.045,.526,[[.86,.045],[.737,.047],[0,.045]],ot,!1),et(X,.416,.054,.03,.049,9,[E?We:Ye,[7114421,.51,-1]],!1,x*.002),Ae(X,.416,.032,.012,.011,.056,Ye,!1)}Ae(x*.733,.414,.028,.043,.009,.04,[9382402,.58,-.64],!1),et(x*.733,.415,.024,.038,.046,4,[U,[15820046,.6,-.8]]),pe(x*.588,.245,.145,.078,.32,[[1.109,.038],[1,.075],[.721,.061],[0,.06]],_t,!1),pe(x*.588,.248,.104,.048,.43,[[1.076,.063],[.91,.082],[0,.08]],en,!1),et(x*.588,.249,.093,.036,.083,14,[[16772240,.3,-1],[12022817,.63,-1]]),Ae(x*.588,.249,.063,.017,.01,.089,[16773023,.4,-1.03],!1);for(let E=0;E<3;E++)for(let X=0;X<4;X++){let q=x*(.365+.11*X+.027*(E-1)),G=.591+.066*E,Z=X===3&&E===2,le=(Te,de,Me,oe)=>u([-de,de].map(ge=>[-Te,Te].map(Fe=>Ce(q+Fe+x*ge*.41,G+ge,Me))),oe);le(.055,.033,.037,[2494233,.67]),le(.051,.03,.041,Z?[10038536,.39]:[7276565,.61]),le(.047,.025,.046,Z?U:[12125968,.59,.82]),et(q,G,.046,.021,.049,5,Z?[U,[16760143,.32,-1]]:[I,[14161440,.26,.83]],!0,x*.009),le(.036,.005,.055,Z?[16769400,.31,-1]:me)}pe(x*.608,.378,.131,.04,.43,[[1,.05],[.91,.067],[.732,.057],[0,.054]],h),re(x*.608,.377,.11,.029,3,.062,ee)}else{let A=(G,Z,le)=>{let Te=bn((G-.375)/.625),de=bn(G/.375),Me=Ht(Z*2-1)**6,oe=Ge(.361+.249*Te,.744+.055*Te,Z)+.018*(1-de),ge=F+dn(0,.351*Te+.043*Z*Te-.066*Me*Te*Te),Fe=Ge(.378+.021*Z+.034*Me,Ue(oe,ge)+.012,de);return[x*oe,Fe+le*de,B(oe,ge,Fe)-(.039+le)*(1-Nn(.35,.6,G))]};v(24,12,(G,Z)=>A(G,Z,.003),_t),v(24,10,(G,Z)=>A(.021+.953*G,.032+.936*Z,.008),Cr),u(Le(16,G=>[A(0,G,.003),Gn(A(0,G,.003),[0,-.008,.05])]),ot);for(let G=0;G<=1;G++)u(Le(10,Z=>[A(Z*.58,G,.003),Gn(A(Z*.58,G,.003),[0,-.01,.046])]),f),g(Le(16,Z=>A(Z,G,.008)),.004,f,5);for(let G=0;G<4;G++){let Z=.57+.088*G;u(Le(10,le=>[A(Z,.117+.757*le,.012),A(Z+.014,.117+.757*le,.013)]),z)}g(Le(14,G=>A(.047+.866*G,.069,.013)),.0029,en,4);for(let G of[0,1]){let Z=.477+G*.16,le=.452+.012*G,Te=G?.061:.052,de=(Me,oe,ge)=>Ce(x*(Z+Te*Me),le+Te*oe,ge-.18*Te*oe,!1);ne([[1.112,.045],[1.07,.057],[.952,.061]],de,z,20),ne([[.957,.061],[.913,.065],[.817,.063]],de,en,20),ne([[.827,.061],[0,.058]],de,_t,18);for(let Me=0;Me<14;Me++){let oe=xt*Me/14;u([oe,oe+.2,oe+.403].map(ge=>[de(Rt(ge)*.81,pt(ge)*.81,.065),de(Rt(ge)*.5,pt(ge)*.5,.068)]),Me%2?[7770802,.87,-.78]:[12900321,.7,-.93])}ne([[.629,.07],[.581,.074],[.478,.076]],de,G?We:en,18),ne([[.503,.076],[.373,.08],[0,.083]],de,G?Ye:We,18)}let T=x*.597;pe(T,.253,.115,.085,.714,[[1.15,.031],[1,.08],[.861,.069],[0,.068]],ot,!1),et(T,.287,.077,.017,.081,9,[U,[13978640,.42,-.77]]);let E=(G,Z,le)=>Ce(T+.042*G,.219+.035*Z,le,!1);ne([[1.126,.075],[1.037,.087],[.818,.089]],E,ee),ne([[.82,.089],[.716,.084],[0,.083]],E,ot),ne([[.69,.085],[.49,.091],[0,.093]],E,Ye);let X=(G,Z,le)=>{let Te=.839*G,de=Nn(0,.65,G),oe=.655+.04*(1-de)+(.041+.067*de-.026*Pt(G,5))*(Z*2-1);return[x*Te,oe,j(Te,oe,!0,le)]};v(26,5,(G,Z)=>X(G,Z,.016),_t),v(26,8,(G,Z)=>X(G*.987,.047+.902*Z,.025),[2166810,.83]);for(let G of[0,1])g(Le(18,Z=>X(Z,G,.019)),.004,lt,4);for(let G=0;G<2;G++){let Z=(le,Te,de)=>{let Me=Ge(.152,.531,le),oe=.648+.046*G-.038*le+.014*le*le;return Ce(x*Me,oe+Te*(.008+.006*le),de)};u(Le(14,le=>[Z(le,-1.46,.029),Z(le,1.46,.029)]),[5244948,.56]);for(let le=0;le<11;le++){let Te=[le/11,(le+.913)/11];u(Te.map(de=>[Z(de,-1,.036),Z(de,.2,.04),Z(de,1,.037)]),G?I:[12978698,.24,.92]),u(Te.map(de=>[Z(de,.13,.042),Z(de,.32,.042)]),[16740433,.3,1])}}let q=(G,Z,le)=>{let Te=.636+.161*G,de=.651+.098*Z+.055*(Te-.636);return Ce(x*Te,de,le)};ne([[1.073,.029],[1,.04],[.952,.046]],q,[3671829,.7],32),ne([[.967,.047],[.894,.053],[.841,.051]],q,[9898009,.34,.64],32),ne([[.842,.051],[.707,.054],[.617,.052]],q,[13833496,.18,.84],32),ne([[.63,.052],[.592,.055],[.521,.048],[0,.044]],q,[2297623,.79],32);for(let G=0;G<30;G++){let Z=(le,Te)=>[0,.476,.92].map(de=>{let Me=xt*(G+de)/30;return q(le*Rt(Me),le*pt(Me),Te)});u([Z(.909,.054),Z(.816,.062),Z(.765,.06)],I),u([Z(.756,.06),Z(.665,.055)],me),u([Z(.595,.057),Z(.535,.055)],[9768215,.17,.81])}pe(x*.636,.652,.06,.024,.68,[[1.17,.048],[.91,.061],[0,.057]],z),et(x*.636,.652,.052,.017,.065,7,[U,[11683095,.65,-.77]],!0),pe(x*.488,.388,.071,.025,.46,[[1.08,.052],[.94,.064],[0,.057]],z),et(x*.488,.389,.061,.014,.066,9,[[10004673,.88],[15267070,.6]],!0)}for(let x of o?[-.56,.56]:[-.564]){let A=o?.066:.084,T=(E,X,q)=>[x+E*A,.164+X*A,q-X*.009];ne([[1.32,2.193],[1.217,2.285],[.773,2.287],[0,2.284]],T,_t,20),ne([[.85,2.211],[1,2.307],[1.012,2.342]],T,Nt,24),ne([[1,2.339],[1.023,2.355],[1,2.373]],T,o?ee:[4608653,.94],24),ne([[1,2.372],[.953,2.381],[.895,2.38],[.851,2.373]],T,en,24),ne([[.86,2.373],[.841,2.344],[.839,2.31],[0,2.303]],T,ot,24);for(let E=0;E<18;E++){let X=E*xt/18;u([X,X+.169].map(q=>[T(.871*Rt(q),.871*pt(q),2.376),T(.79*Rt(q),.79*pt(q),2.373)]),z)}}let je=[],M=x=>Ra(l,x,n,i);for(let x of[-1,1]){let A=M(x);for(let T of[y,D]){let E=T===y?A:A.clone();E.position.set(x*(T===y?.796:.81),N,T),E.rotation.order="YXZ",a.add(E),je.push(E),Pa({surface:v,strip:u,pipe:g,ellipse:b},x,E.position.x,N,T,n,i)}}a.add(_());{let x=a.children.at(-1).geometry,A=x.attributes.position;for(let T=0;T<A.count;T++)A.setZ(T,p(A.getZ(T)));if(c[0]===16738334){let{tint:T,shine:E}=x.attributes;for(let X=0;X<T.count;X++)(E.getY(X)===5||E.getY(X)===6)&&T.setXYZ(X,T.getX(X)*1.21,T.getY(X)*1.13,T.getZ(X))}x.computeVertexNormals();for(let T of je)T.position.z=p(T.position.z)}let H=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0020":"NP 0013");for(let x of[!1,!0]){let A=Ui(512,142,(E,X,q)=>{E.fillStyle=x?"#edf0ef":"#ffb72a",E.fillRect(0,0,X,q),E.strokeStyle="#182031",E.lineWidth=3,E.strokeRect(4,4,X-8,q-8),E.fillStyle="#11151c",E.font="bold 125px Arial, sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText(H,256,79,461);for(let G of[13,499])for(let Z of[14,128])E.fillStyle="#282d36",E.beginPath(),E.arc(G,Z,5,0,xt),E.fill(),E.fillStyle="#bcc1be",E.beginPath(),E.arc(G,Z-1,3,0,xt),E.fill()});A.colorSpace=nn;let T=new At(new sn(.516,.143),new wn({map:A}));x?(T.position.set(0,Be,p(F)-.109),T.rotation.y=vt,T.scale.setScalar(.928)):T.position.set(0,.363,p(P)+.083),a.add(T)}let $=Ui(128,256,(x,A,T)=>{x.filter="blur(7px)",x.fillStyle="#000",x.fillRect(19,22,A-38,T-44)}),ce=new At(new sn(2.98,5.68),new wn({transparent:!0,map:$,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));ce.scale.y=o?.918:.962,ce.position.y=.013,ce.rotation.x=-vt*.5,ce.renderOrder=-2,a.add(ce);let O=Ui(128,256,(x,A,T)=>{for(let E of[!1,!0]){let X=x.createRadialGradient(64,64,0,64,64,64);for(let[q,G]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])X.addColorStop(q,(E?"rgba(180,218,255,":"rgba(252,18,8,")+G+")");x.fillStyle=X,x.fillRect(0,0,A,T/2),x.translate(0,T/2)}});O.colorSpace=nn;let be=new wn({transparent:!0,blending:vi,map:O,depthWrite:!1,vertexColors:!0}),K=be.clone();function he(x,A,T,E,X,q,G){let Z=new Bt,le=[],Te=[],de=[];for(let ge of[-1,1])for(let Fe of[!1,!0]){let Ze=le.length/3;for(let ze=0;ze<4;ze++){let qe=ze%2,$e=ze>>1,ft=ge*(Fe?.552:.584)+x*(qe-.5)*(Fe&&!q?-1:1),ct=A*($e-.5),gt=0;Fe&&q?ct+=2*X+.32:Fe&&(ct=ct*.78+(o?.416:.463)-E,gt=p(F)-.058-X),le.push(ft,ct,gt),Te.push(qe,(Fe?0:.5)+$e*.5)}de.push(Ze,Ze+1,Ze+2,Ze+2,Ze+1,Ze+3)}Z.setIndex(de),Z.setAttribute("position",new bt(le,3)),Z.setAttribute("uv",new bt(Te,2));let Me=new mn(new Float32Array(16*4).fill(1),4);Z.setAttribute("color",Me);let oe=new At(Z,T);return oe.position.set(0,E,X),oe.rotation.x=q,oe.renderOrder=G,a.add(oe),(ge,Fe)=>{if(!(Me.getW(0)===Math.fround(ge)&&Me.getW(4)===Math.fround(Fe))){for(let Ze=0;Ze<16;Ze++)Me.setW(Ze,Ze&4?Fe:ge);Me.needsUpdate=!0}}}let xe=he(.86,.55,be,.65,p(P)+.079,0,2),ie=he(.9,3.7,K,.017,2.68,-vt/2,1);return a.userData.update=({speed:x=0,brake:A=0,steer:T=0,rain:E=!1,night:X=!0,dt:q=.016,s:G,period:Z=40})=>{l.uniforms.stop.value=A,l.uniforms.dark.value=X?1:0,l.uniforms.wet.value=E?1:0;let le=(G??0)%Z,Te=le>Z*.5?le-Z:le;l.uniforms.lamp.value.set(-2.15,5.7,Te).normalize().applyQuaternion(a.quaternion),l.uniforms.power.value=X?G===void 0?.55:Math.exp(-Te*Te*.007):0,l.uniforms.progress.value=G??0,xe((X?.57:.16)+A*.65,X?.65:.11),ie(E?(X?.6:.22)+A*.35:(X?.18:.04)+A*.22,E?X?.46:.12:X?.09:.015);for(let de of je)de.rotation.x=(de.rotation.x-q*x/(3.6*N))%xt,de.position.z<0&&(de.rotation.y=-.35*T)},a.userData.update({}),a}function Nf(n=0,e={}){if(n===5||n===7||n===9)return Om(n,e);if(n===6||n===8)return Vm(n,e);let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===1,a=n===3,l=n===4,c=n===2||a,f=new an,h=Sa(+t,!a&&s!==1,n),d=[e?.paint??[14942473,2568002,15724524,15907109,2119621][n],1.03,5];d[1]=d[0]===2568002?1.42:n===2?.86:.98;let m=[d[0],d[1],6],p=[1120037,.5],v=[14785094,1.12],g=[1580587,.64],u=[d[0]===14942473?16759617:16071446,.65],b=x=>x-Math.sign(x)*(.125*bn(Ht(x)/.89)+(x>0?.21:.11)*bn((Ht(x)-1.68)/(x>0?.55:.535))),{surface:_,pipe:y,strip:D,ellipse:N,mesh:w}=Er(h),F=[1055015,1.18,7],P=[7569040,.84],L=[10200758,1.15],C=[5003368,.57],S=[16415007,.33,-.91],R=[14939647,.49,-1.17],B=[16725797,.32,1.01],W=-1.285,V=1.285,ee=.338,z=.375,se=-2.215,J=2.23,te=a?[[se,.811,.709,.674],[-2.073,.877,.773,.734],[-1.37,.893,.808,.792],[-.83,.887,.847,.832],[.2,.891,.857,.856],[1.32,.917,.88,.883],[1.93,.892,.898,.895],[J,.859,.889,.867]]:l?[[se,.812,.485,.482],[-2.04,.896,.549,.578],[-1.63,.937,.664,.708],[-1.282,.948,.755,.8],[-.8,.915,.757,.779],[.12,.894,.775,.759],[.75,.922,.785,.784],[1.23,.963,.829,.848],[1.71,.951,.862,.866],[J,.905,.85,.839]]:c?[[se,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[J,.883,.86,.844]]:[[se,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[J,.873,.857,.803]],ne=x=>In(te,1,x),De=x=>In(te,2,x),fe=x=>In(te,3,x);function Q(x,A,T){let E=Pt(Ht(x)/.932,c?6:4);return A+Nn(-1.73,se,A)*(E*(c?.062:.188)+.024*Pt((T-.39)/.29,2))-Nn(1.74,J,A)*(E*(c?.052:.126)+.018*Pt((T-.51)/.38,2))}function _e(x,A,T){return[x,A,Q(x,T,A)]}function ae(x){let A=ne(x),T=De(x),E=fe(x),X=Ht(Ht(x)-V),q=1-Nn(.38,.55,X),G=X<=z+1e-7?ee+as(dn(0,z*z-X*X)):.133,Z=E-.05,le=dn(G,Z-.22),Te=(1-q)*.043;return[[0,T],[A*.36,T-.004],[A*.6,T-.013],[A*.74,T-.021],[A*.85,Ge(E,T,.28)],[A*.92,E],[A*.966,E-.011],[A*.987,E-.027],[A*.996,Z],[A,Ge(Z,le,.33)],[A,Ge(Z,le,.75)],[A-.002,le],[A-Te*.43,Ge(le,G,.33)],[A-Te,Ge(le,G,.73)],[A-Te*.7,Ge(le,G,.84)],[A-.012,Ge(le,G,.92)],[A-.024,G]]}function j(x,A,T=.004){let E=ae(A),X=Ht(x),q=0;for(;q<7&&E[q+1][0]<X;)q++;let[G,Z]=E[q],[le,Te]=E[q+1];return _e(x,Ge(Z,Te,bn((X-G)/(le-G)))+T,A)}Ta({id:n,belt:ae,skin:_e,strip:D,nose:se,tail:J,front:W,back:V,arch:z,paint:d,dark:ot});for(let x of[-1,1]){for(let de of[W,V]){let Me=Le(di,oe=>{let ge=de-z*Rt(oe*vt),Fe=ee+z*pt(oe*vt);return[x*(ne(ge)-.024),Fe,ge]});D([Me,Me.map(([oe,ge,Fe])=>[x*.69,ge,Fe])],ot),D([Me,Me.map(([oe,ge,Fe],Ze)=>[x*(ne(Fe)-.003),ge+.015*pt(Ze*vt/di),Fe-.015*Rt(Ze*vt/di)])],d),D([Me.map(([oe,ge,Fe])=>[x*.7,ge,Fe]),Me.map(([oe,ge,Fe])=>[x*.7,.136,Fe])],_t)}let A=Le(9,de=>{let Me=Ge(-.906,.906,de),oe=x*(ne(Me)-.015);return[[oe-x*.03,.205,Me],[oe+.014*x,.167,Me],[oe+.033*x,.135,Me],[oe+.02*x,.108,Me],[oe-.02*x,.11,Me]]});D(A,d),D([A.map(de=>de[3]),A.map(de=>[de[3][0],.098,de[3][2]])],lt);for(let de of[0,9]){let Me=A[de];D([Me,Me.map(([,oe,ge])=>[x*.817,oe,ge])],lt)}let T=(de,Me,oe=0)=>{let ge=ae(de).slice(8),Fe=0;for(;Fe<ge.length-2&&Me<ge[Fe+1][1];)Fe++;let Ze=ge[Fe],ze=ge[Fe+1];return _e(x*(Ge(Ze[0],ze[0],bn((Ze[1]-Me)/dn(1e-4,Ze[1]-ze[1])))+oe),Me,de)},E=a?-.801:-.784,X=a?.476:.632;for(let[de,Me]of[[E,-.022],[X,.014]])y([T(de,.55,.003),T(de,fe(de)-.054,.003),...Le(7,oe=>j(x*ne(de)*Ge(.994,.886,oe),de+Me*oe))],.0037,ot,4);y([T(E,.55,.003),T(E+.008,.387,.004),T(E+.048,.296,.004),...Le(12,de=>T(Ge(E+.115,X-.155,de),.253,.005)),T(X-.078,.28,.004),T(X-.028,.351,.003),T(X,.55,.003)],.004,ot,4),y(Le(14,de=>T(Ge(-.866,.86,de),.222,.006)),.0035,g,4);let q=T(X-.155,.702,.005);if(N(q,.014,.026,.109,ot),D(Le(8,de=>{let[Me,oe,ge]=Gn(q,[x*(.014+.013*pt(de*vt)),.004,(de-.5)*.18]);return[[Me-x*.008,oe-.011,ge],[Me,oe-.013,ge],[Me+x*.008,oe+.004,ge],[Me,oe+.015,ge],[Me-x*.018,oe+.016,ge]]}),a?lt:m),N(Gn(q,[x*.014,.002,.089]),.008,.012,.012,L,7),x===-1){let de=fe(1.616)-.138;y(Le(21,Me=>T(1.616+.081*Rt(xt*Me),de+.078*pt(xt*Me),.004)),.0035,ot,3)}if(c){let de=(Me,oe)=>D(Le(14,ge=>{let Fe=Ge(Me,oe,ge),Ze=.464+.015*Fe;return[T(Fe,Ze+.023,.003),T(Fe,Ze+.017,.012),T(Fe,Ze-.012,.014),T(Fe,Ze-.017,.002)]}),a?lt:m);de(-.886,.889),de(1.672,2.178),de(-2.166,-1.675)}else{let de=(oe,ge)=>T(Ge(.624+.072*oe,.79+.051*oe,ge),Ge(.248+.07*ge,.453+.024*ge,oe),.007),Me=(oe,ge)=>Gn(de(ge,oe),[x*.007,0,0]);_(4,5,Me,_t);for(let oe=1;oe<5;oe++)y(Le(4,ge=>Me(ge,oe/5)),.0055,Nt,4);y(Le(6,oe=>de(oe,0)),.009,m),y(Le(6,oe=>de(oe,1)),.012,m)}for(let de of[-1.823,1.849]){let Me=T(de,.442,.004);N(Me,.008,.02,.072,ot),N(Gn(Me,[x*.005,0,0]),.007,.013,.063,[de<0?14912035:14292250,.63,-.61])}y(Le(12,de=>T(Ge(1.604,2.225,de),.555+.004*pt(vt*de),.002)),.0028,ot,4),y(Le(12,de=>T(Ge(-2.195,-1.67,de),.38+.022*de,.002)),.0028,lt,4),D(Le(10,de=>{let Me=Ge(1.668,2.223,de),oe=x*(ne(Me)-.025);return[_e(oe,.137,Me),_e(oe-.017*x,.115,Me),_e(x*.671,.126,Me)]}),lt);let G=a?-2.022:l?-2.12:-2.075,Z=(de,Me)=>l?.432+.162*Me:ne(de)*(.53+.182*Me);y(Le(22,de=>{let Me=Ge(G,a?-1.066:-.953,de);return j(x*Z(Me,de),Me)}),.0035,lt,4),y(Le(14,de=>j(x*Z(G,0)*de,G-.021*(1-de*de))),.003,lt,4),!a&&!l&&D(Le(19,de=>{let Me=Ge(-1.98,-1.014,de),oe=x*ne(Me)*(.49+.16*de),ge=pt(de*vt);return[j(oe,Me,.002),j(oe-.017*x,Me,.003+.011*ge),j(oe-.092*x,Me,.002)]}),d);let Te=a?.452:l?.719:.634;if(y(Le(16,de=>j(x*Te,Ge(a?2.114:1.42,J,de))),.003,ot,4),o)for(let de=0;de<5;de++){let Me=(oe,ge)=>{let Fe=-1.61+de*.082+oe*.065+ge;return _e(x*(.212+oe*.259),De(Fe)+.001-.011*oe,Fe)};_(5,1,(oe,ge)=>Me(oe,ge*.047),_t),y(Le(5,oe=>Me(oe,.046)),.006,p,4)}if(l){let de=(Me,oe)=>j(x*(.493+.239*Me+.046*oe),-2.013+.306*oe+.031*Me,.006);for(let Me of[0,1])y(Le(6,oe=>de(Me,oe)),.0037,ot,4),y(Le(6,oe=>de(oe,Me)),.0037,ot,4)}}_(1,1,(x,A)=>[Ge(-.754,.754,x),.142,Ge(se+.14,J-.14,A)],_t);let Ae=a?[[0,-1.166,.769,.73],[.092,-.963,.966,.691],[.32,-.335,1.395,.641],[.383,-.128,1.442,.639],[.51,.327,1.452,.644],[.775,1.666,1.44,.658],[.802,1.766,1.418,.661],[.884,1.989,1.244,.691],[1,2.222,.882,.807]]:l?[[0,-1.081,.668,.736],[.1,-.831,.859,.659],[.315,-.207,1.13,.596],[.41,.096,1.187,.597],[.518,.463,1.196,.597],[.64,.909,1.136,.634],[.84,1.508,.953,.69],[1,1.928,.812,.739]]:c?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function ue(x,A,T,E=0){let X=In(Ae,1,x),q=In(Ae,2,x),G=In(Ae,3,x),Z=bn(A/.76),le=bn((A-.76)/.24),Te=X+Pt(A,2.5)*(.234-.532*x),de=Ge(De(Te),fe(Te),.62)-.016,Me=G*Z,oe=q-.048*Z*Z;if(A>.76){let ge=ne(Te)*.908;Me=G+(ge-G)*Pt(le,.74),oe=Ge(oe,de,le*le*.57+le*.43)}return[T*(Me+E*A),oe+E*(1-.58*le),Te]}for(let x of[-1,1]){let A=function(Z,le,Te,de){for(let Me of[!0,!1])_(17,15,(oe,ge)=>{let Fe=oe*(Me?.75:.728),Ze=oe**11,ze=Me?0:.012;return ue(Ge(Z+Te*oe*oe+ze+.019*Ze,le+de*oe*oe-ze-.022*Ze,ge),Fe,x,Me?.006:.012)},Me?ot:F)},T=function(Z,le,Te){let de=Te?0:.01,Me=Te?0:.008;_(25,10,(oe,ge)=>{let Fe=.8+Me,Ze=.985-Me,ze=Z+de+(Z<.33?.073*Pt(1-ge,3):.007*(1-ge)),qe=le-de-(le>.65?.087*Pt(1-ge,2):.005*ge),$e=Ge(ze,qe,oe),ft=Ge(Fe,Ze,ge);return ft+=Pt(1-oe,11)*.015*(.58-ge)+Pt(oe,11)*.023*(.46-ge),ue($e,ft,x,Te?.006:.013)},Te?_t:F)};Ea(D,ue,x,d),A(.022,c?.331:.33,.02,-.005),A(a?.814:l?.537:c?.647:.55,a?.964:.948,a?.001:.033,a?-.01:-.05),T(.084,.795,!0),T(.084,.56,!1),T(.56,.795,!1);for(let Z of a?[.845,.869,.893,.917,.94]:[.62,.653,.686,.719,.752,.785,.818,.851])y(Le(7,le=>ue(Z+(a?0:.023)*le*le,le*.666,x,.015)),95e-5,[1382426,.2],3);y(Le(23,Z=>ue(Ge(.085,.792,Z),.99,x,.005)),.008,lt),y(Le(15,Z=>ue(Ge(.075,.324,Z),.764,x,.004)),.008,d),y(Le(27,Z=>ue(Ge(.074,a?.807:.752,Z),.772,x,.009)),.007,ot,4),y(Le(21,Z=>ue(Ge(.11,.776,Z),.981,x,.011)),.0036,a?Nt:P,4),y(Le(7,Z=>ue(.562-.007*Z,.807+Z*.166,x,.012)),.007,g,4);let E=Z=>ue(.066+.032*Z+.018*Z*Z,.046+.606*Z,x,.021);y(Le(9,E),.0065,lt,4),y([ue(.056,.56,x,.016),ue(.069,.503,x,.026),E(.46)],.009,ot,5);let X=ue(.161,.951,x,.011),q=a?.974:l?.863:.929;N(X,.034,.058,.081,ot,9),y([X,[x*.891,q-.056,-.573],[x*.95,q-.031,-.568]],.026,lt,6);let G=(Z,le)=>D(Z.map(([Te,de])=>Le(28,Me=>{let oe=Rt(xt*Me),ge=pt(xt*Me);return[x*(.989+.138*Te*oe),q+.067*Te*ge+.011*oe,de-.019*oe]})),le);G([[0,-.676],[.32,-.673],[.51,-.667],[.73,-.653],[.879,-.633],[.957,-.614],[1,-.592],[1,-.56]],o?p:m),G([[1,-.561],[.979,-.544],[.846,-.539],[.804,-.554]],ot),G([[.826,-.551],[.59,-.546],[0,-.543]],[6913426,1.36])}let Ce=x=>ue(.902-.02*x,x*.683,1,.026);y(Le(9,Ce),.007,lt,4),y([ue(.922,.026,1,.025),ue(.911,.188,1,.032),Ce(.599)],.011,ot,4);let pe=c?lt:m,re=(...x)=>Aa(D,...x);if(s===2){let x=a?1.645:1.355;for(let A of[-1,1]){D(Le(5,q=>{let G=A*(.45+.083*q),Z=Ge(a?1.378:.813,x+.022,q),le=(a?1.667:1.917)+(a?.437:.243)*q;return[[G-.018,Z,le-.08],[G-.018,Z,le+.08],[G+.018,Z,le+.08],[G+.018,Z,le-.08],[G-.018,Z,le-.08]]}),p);let T=.965*A,E=[[T,x-.04,1.97],[T,x+.072,1.938],[T,x+.137,2.343],[T,x-.047,2.358],[T,x-.093,2.26],[T,x-.04,1.97]],X=E.map(([q,G,Z])=>[q+.018*A,G,Z]);D([E,X],u),D([E,E.map(()=>[T,x,2.16])],p),D([X,X.map(()=>[T+.018*A,x,2.16])],p),D([X.slice(1,3),X.slice(1,3).map(([q,G,Z])=>[q+.005*A,G-.029,Z])],u)}re(.97,x,2.325,.32,.052,p,-.038),re(.939,x+.087,2.329,.052,.009,u,-.038)}else if(s===0&&a){re(.739,1.405,2.044,.43,.005,m,-.024),re(.73,1.392,2.06,.15,.008,p,-.024);for(let x of[-1,1])D([[[x*.72,1.426,1.61],[x*.72,1.426,2.007],[x*.72,1.266,1.814]],[[x*.68,1.426,1.61],[x*.68,1.426,2.007],[x*.68,1.266,1.814]]],m)}else if(s===0&&l){for(let x of[-1,1])D(Le(12,A=>{let T=x*(.589+.149*A),E=.828+.007*A;return[[T,E-.03,1.993],[T,E+.047,2.027],[T,E+.079,2.16],[T,E-.007,2.146]]}),m);re(.856,.854,2.279,.224,.057,m,-.055),re(.851,.907,2.298,.101,.016,p,-.055)}else if(s===0&&o){for(let x of[-1,1])D(Le(9,A=>{let T=x*Ge(.57,.782,A),E=.85+A*.295,X=1.928+.128*A;return[[T-.038,E,X-.095],[T-.021,E,X+.122],[T+.021,E,X+.122],[T+.038,E,X-.095],[T-.038,E,X-.095]]}),p);re(.868,1.103,2.228,.234,.047,p,-.082),re(.824,1.176,2.243,.075,.021,m,-.082)}else if(s===0&&c){for(let x of[-1,1])D(Le(4,A=>{let T=x*Ge(.63,.69,A),E=.86+A*.222,X=1.96+.13*A;return[[T-.035,E,X-.156],[T-.024,E,X+.103],[T+.024,E,X+.103],[T+.035,E,X-.156],[T-.035,E,X-.156]]}),pe);re(.86,1.06,2.2,.261,.016,pe)}else if(s===0){let x=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let A of[-1,1]){let T=Le(34,E=>{let[X,q,G,Z,le]=[1,2,3,4,5].map(de=>In(x,de,E)),Te=Nn(.25,.45,E)*vt*.5;return Le(18,de=>{let Me=Rt(xt*de)*le*(1-.28*pt(xt*de));return[A*(X+Me*Rt(Te)),q+Me*pt(Te)+.015*pt(xt*de),G+Z*pt(xt*de)]})});D(T,pe)}}let k=(x,A,T,E)=>Q(x,T?J:se,A)+(T?1:-1)*E;function we(x,A,T,E,X,q,G,Z=!0,le=0,Te=0){let de=[];for(let oe=0;oe<4;oe++)for(let ge=0;ge<=3;ge++){let Fe=(oe+ge/3)*vt*.5,Ze=(oe===0||oe===3?1:-1)*(T-X)+X*Rt(Fe),ze=(oe<2?1:-1)*(E-X)+X*pt(Fe);de.push([Ze,ze])}de.push(de[0]);let Me=Le(2,oe=>de.map(([ge,Fe])=>{let Ze=x+ge*oe*(1+Fe*le),ze=A+oe*(Fe+ge*Te);return[Ze,ze,k(Ze,ze,Z,q)]}));D(Me,G)}function Re(x,A,T,E,X,q,G,Z,le=!0,Te=0,de=0){let Me=(oe,ge)=>{let Fe=[],Ze=dn(.002,X-oe),ze=(qe,$e)=>{let ft=x+qe*(1+Te*$e),ct=A+$e+de*qe;Fe.push([ft,ct,k(ft,ct,le,ge)])};for(let qe=0;qe<4;qe++){let $e=(qe===0||qe===3?1:-1)*(T-X),ft=(qe<2?1:-1)*(E-X);for(let ct=0;ct<=3;ct++){let gt=(qe+ct/3)*vt/2;ze($e+Ze*Rt(gt),ft+Ze*pt(gt))}if(!(qe%2)){let ct=Math.ceil(T/.075);for(let gt=1;gt<ct;gt++)ze($e*(1-gt*2/ct),ft+Ze*(qe?-1:1))}}return Fe.push(Fe[0]),Fe};D([Me(0,q-.014),Me(G*.26,q),Me(G,q+.003)],Z),D([Me(G,q+.003),Me(G+.003,q-.009)],ot)}function Oe(x,A,T,E,X,q,G=!0,Z=0){let le=(Te,de)=>{let Me=T+E*de+Z*(Te-(x+A)/2);return[Te,Me,k(Te,Me,G,X)]};D(Le(Math.ceil(Ht(A-x)/.056),Te=>{let de=Ge(x,A,Te);return[le(de,-1),le(de,1)]}),q)}function Ue(x,A,T,E,X,q,G=!0){let Z=(le,Te,de)=>[x+le,A+Te,k(x+le,A+Te,G,X+de)];D([-E,E].map(le=>[Z(-T,le,0),Z(0,le,.003),Z(T,le,0)]),q)}function Ye(x,A,T,E,X,q=16){D(E.map(([G,Z])=>Le(q,le=>{let Te=x+G*Rt(xt*le),de=A+G*pt(xt*le);return[Te,de,k(Te,de,T,Z)]})),X)}function We(x,A,T,E,X,q){let G=[3160393,.54];for(let Z of[-1,1]){let le=E*1.12;for(let Te=-Math.floor((T+le)/q);Te<=(T+le)/q;Te++){let de=Te*q,Me=dn(-T,de-le),oe=Xi(T,de+le);if(oe-Me<.003)continue;let ge=Fe=>{let Ze=x+Fe,ze=A+(Fe-de)/1.12*Z,qe=k(Ze,ze,!1,X+.001*Z);return[[Ze,ze-.0029,qe],[Ze,ze+.0029,qe]]};D([ge(Me),ge(oe)],Z===1?C:G)}}}function U(x,A,T){D(x.map(([E,X,q])=>Le(28,G=>{let Z=Ge(-q,q,G);return[Z,E,k(Z,E,A,X)]})),T)}wa(D,_e,k,ne,!0,J,[[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],d);for(let x of[-1,1]){Re(x*.652,.265,.114,.022,.017,.063,.007,g),we(x*.652,.265,.102,.014,.01,.061,[9375770,.56,-.77]);for(let A=-4;A<=4;A++)Ue(x*.652+.019*A,.265,.003,.011,.064,[16400954,.48,-.83])}let I=r?.238:.211;U([[I+.024,.043,.773],[I,.071,.79],[.152,.08,.773],[.102,.071,.751],[.094,-.095,.703]],!0,p);for(let x of[-1,1]){let A=r?.158:.094;for(let T=0;T<3;T++){let E=x*(.073+.133*T),X=J+A-.021*T,q=[[E,I-.014,X-.054],[E,I-.027,X],[E,.081,X+.025],[E,.09,X-.254],[E,I-.014,X-.054]],G=q.map(([Z,le,Te])=>[Z+x*.017,le,Te]);D([q,G],Nt);for(let Z of[q,G])D([Z,Z.map(()=>Z[0])],lt)}}if(r){U([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,p),U([[.117,.211,.904],[.097,.208,.913]],!1,u),U([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,p),U([[.096,.139,.904],[.078,.143,.906]],!0,u);for(let x of[-1,1]){D(Le(12,A=>{let T=Ge(-.922,.92,A),E=.958+.043*Pt(A,6);return[[x*.857,.167,T],[x*E,.125,T],[x*E,.072,T],[x*.858,.074,T]]}),p),D(Le(12,A=>{let T=Ge(-.922,.92,A),E=.961+.043*Pt(A,6);return[[x*E,.108,T],[x*E,.079,T]]}),u),D([[[x*.895,.119,-2.242],[x*.924,.226,-2.089],[x*.91,.101,-1.984]],[[x*.88,.12,-2.241],[x*.908,.233,-2.087],[x*.894,.101,-1.988]]],p);for(let A=0;A<3;A++){let T=x*(.083+A*.143);D([[[T,.178,2.342],[T,.059,2.416],[T,.063,2.127]],[[T+.022,.178,2.342],[T+.022,.059,2.416],[T+.022,.063,2.127]]],g)}}}Ca(D,_e,k,ne,se,d,lt);let me=a?.464:l?.437:o?.476:.457,ve=l?.098:.119,Se=l?.244:.261;we(0,Se,me,ve,.046,.064,_t,!1,-.52),Re(0,Se,me+.018,ve+.012,.047,.083,.021,o?p:m,!1,-.52);for(let x=-3;x<=3;x++)Oe(-me+.057,me-.057,Se+ve*x*.228,.004,.068,Nt,!1);We(0,Se,me-.06,ve-.014,.076,a?.048:.041);let Pe=a?.272:l?.242:.293,Xe=a?.377:.449,ke=Xe*.278;we(0,Pe,Xe*.5+.017,ke*.5+.015,.012,.099,ot,!1),Re(0,Pe,Xe*.5+.014,ke*.5+.011,.009,.102,.006,Nt,!1);for(let x of[-1,1])Ue(x*.139,Pe,.019,.072,.087,lt,!1);we(0,.361,.374,.153,.044,.059,[d[0]===14942473?6883599:3487811,.44],!0,.29),we(0,.361,.347,.137,.042,.066,lt,!0,.24),we(0,.363,.276,.084,.008,.076,_t),Re(0,.361,.36,.144,.042,.068,.017,g,!0,.24),Re(0,.363,.277,.087,.014,.079,.008,P);for(let x of[-1,1]){we(x*.142,.474,.051,.014,.008,.075,_t),Oe(x*.142-.034,x*.142+.034,.471,.004,.077,[16773070,.37,-.7]);let A=a?.451:c?.325:.292,E=j(x*(a?.452:.634),J),X=a?[[A-.055,.565],[A-.008,.587],[A,.699],[A,.814]]:[[A-.055,.565],[A-.008,.587],[A,.699],[A+.008,.764],[A+.086,.796],[.568,.812],[.613,.826]];l||y([...X.map(([q,G])=>[x*q,G,k(q,G,!0,.006)]),E],.003,ot,4)}we(0,.811,.153,.019,.015,.009,ot),we(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let x of[-1,1])y(Le(10,A=>{let T=x*Ge(.496,.858,A),E=.553-.006*A;return[T,E,k(T,E,!0,.029)]}),.0028,ot,4);let He=a?.399:l?.815:c?.271:.238;y(Le(22,x=>{let A=Ge(-He,He,x);return[A,.566,k(A,.566,!0,.021)]}),.004,ot,4);let Qe=(x,A,T,E)=>{let X=(x?J:se)+(x?T:-T),q=[[0,-.77],[-1,.517],[-.905,.65],[.905,.65],[1,.517],[0,-.77]],G=(Z,le)=>q.map(([Te,de])=>[E*Te*Z,A+E*de*Z,X+le*(x?1:-1)]);D([G(1,-.012),G(1,0),G(.824,.003)],en),D([G(.837,.003),G(.002,.004)],g),D([G(.57,.005),G(.28,.007)],o?u:L)};Qe(!1,l?.431:a?.546:c?.556:.454,a?.057:c?.052:.023,l?.041:.049),l||Qe(!0,.709,.021,.051);function Be(x,A,T,E){let X={T:["0979","3930"],K:["0009","0379","3470"],R:["00096978756404","3470"],S:["79190806156473716000"],0:["010819697871601001"],1:["173930"],2:["081969787654130170"],3:["096978716000","2474"],4:["290474","5950"],6:["79190801106071736404"]},q=.0046;for(let G=0;G<x.length;G++){let Z=x[G],le=A+q*(G*10-5*x.length+1);for(let Te of X[Z]){let de=[];for(let Me=0;Me<Te.length;Me+=2){let oe=le+q*(+Te[Me]+.146*Te[Me+1]),ge=T+q*(Te[Me+1]-4.5);de.push([oe,ge,k(oe,ge,!0,E)])}y(de,.0046,Z==="S"?u:en,5)}}}let Je=["T24","T24S","R32","K16","S30"][n];if(l?Be(Je,0,.665,.074):Be(Je,.588,.437,.063),l){we(0,.663,.829,.09,.032,.026,_t),we(0,.66,.812,.066,.024,.033,[6294292,.59]);for(let x of[.637,.674])we(0,x,.785,.011,.008,.045,[16721430,.46,1.17]);we(0,.667,.161,.042,.011,.06,lt);for(let x=-16;x<=16;x++)Ht(x)<4||Ue(x*.046,.656,.004,.04,.047,[14957087,.42,.61])}if(a){we(0,.541,.371,.105,.023,.016,_t,!1),We(0,.541,.328,.088,.021,.04);for(let x of[.484,.53,.576])we(0,x,.35,.006,.003,.024,Nt,!1);we(0,.798,.277,.025,.009,.024,p),we(0,.809,.141,.011,.009,.036,[16586782,.38,1.19])}else if(c){we(0,.556,.307,.079,.027,.013,_t,!1,.38),Re(0,.556,.322,.092,.034,.031,.013,lt,!1,.38),We(0,.556,.295,.068,.024,.037);for(let x of[.531,.584])Oe(-.296,.296,x,.006,.031,Nt,!1)}for(let x of[-1,1]){let A=x*(l?.597:.638),T=l?.224:.268;we(A,T,.115,.072,.026,.061,_t,!1,-.36),Re(A,T,.128,.084,.032,.079,.012,o||l?g:m,!1,-.36);for(let G=-1;G<=1;G++)Oe(A-.093,A+.093,T-.019+G*.021,.005,.071,Nt,!1);Oe(A-.082,A+.082,T+.039,.014,.071,S,!1);for(let G=-3;G<=3;G++)Ue(A+G*.02,T+.039,.003,.014,.073,[16764514,.43,-.97],!1);let E=a?.55:l?.389:c?.56:.455;if(l){let G=-x*.085;we(x*.555,E,.225,.055,.016,.028,_t,!1,0,G),we(x*.56,E,.207,.035,.011,.035,Cr,!1,0,G),Re(x*.555,E,.234,.061,.02,.036,.011,Nt,!1,0,G);for(let Z=-2;Z<=2;Z++){let le=x*(.558+Z*.075),Te=E-.0065*Z;we(le,Te,.034,.019,.009,.044,[6198715,.91,-.91],!1,0,G),we(le,Te,.029,.009,.005,.047,R,!1,0,G)}}else if(a){Re(x*.589,E,.223,.117,.023,.027,.016,ot,!1),we(x*.589,E,.205,.102,.015,.019,en,!1),we(x*.548,E,.146,.082,.012,.028,[9676468,.66,-.83],!1),we(x*.548,E,.122,.061,.036,.033,R,!1),we(x*.742,E,.041,.082,.01,.028,S,!1);for(let Z=-6;Z<=6;Z++)Ue(x*(.548+.021*Z),E,.003,.077,.035,[11979743,.47,-.88],!1);for(let Z=-2;Z<=2;Z++)Oe(x*.742-.036,x*.742+.036,E+Z*.028,.004,.033,[16764529,.52,-.95],!1);let G=x*.343;Ye(G,.256,!1,[[.097,.073],[.096,.104],[.087,.109]],g,22),Ye(G,.256,!1,[[.087,.109],[.077,.116],[.071,.114]],en,22),Ye(G,.256,!1,[[.072,.114],[.051,.118],[0,.122]],[16757548,.67,-1.06],22);for(let Z=-2;Z<=2;Z++)Ue(G+Z*.023,.256,.004,.071-.006*Z*Z,.124,lt,!1);Oe(G-.068,G+.068,.256,.004,.125,lt,!1)}else{let G=x*(c?.564:.539),Z=x*(c?.056:.086),le=c?.089:.078,Te=c?.244:.224;Re(G,E,Te+.008,le+.007,c?.028:.073,.029,.012,o?lt:Nt,!1,.26,Z),we(G,E,Te,le,c?.023:.071,.018,ot,!1,.26,Z),we(G,E,Te-.011,le-.01,c?.018:.063,.022,Cr,!1,.26,Z),o&&Oe(G-.176,G+.176,E-.044,.008,.055,[9622783,.48,-1.1],!1,Z);for(let de=0;de<(c?2:3);de++){let Me=x*(c?.431+.152*de:.426+.111*de),oe=E+Z*(Me-G)+(o?.009:0),ge=(c?.066:de===1?.052:.047)*(o?.92:1),Fe=(Ze,ze)=>Ye(Me,oe,!1,Ze.map(([qe,$e])=>[ge*qe,$e]),ze,16);Fe([[1.05,.022],[1,.035],[.876,.041]],en),Fe([[.886,.041],[.756,.032],[.536,.032]],[3888491,1.11]),Fe([[.692,.032],[.647,.042],[.57,.049]],[10473192,.53,-.98]),Fe([[.579,.049],[.327,.054],[0,.056]],R);for(let Ze=0;Ze<7;Ze++){let ze=xt*Ze/7;Ue(Me+.806*ge*Rt(ze),oe+.806*ge*pt(ze),.002,.004,.042,L,!1)}}if(c){let de=x*.739;we(de,E+.013,.047,.057,.013,.033,S,!1);for(let Me=-2;Me<=2;Me++)Ue(de+Me*.016,E+.013,.003,.052,.034,[16763501,.4,-.92],!1)}}let X=x*.59,q=.665;if(a){Re(x*.665,q,.185,.176,.028,.033,.014,ot),we(x*.665,q,.173,.169,.022,.02,_t),we(x*.665,q+.001,.159,.153,.015,.026,[7343379,.63]);for(let G=0;G<3;G++){we(x*.663,.579+.092*G,.142,.037,.009,.031,G===2?[16023585,.41,-.89]:[16524321,.51,1.02]),we(x*.663,.571+.092*G,.131,.006,.003,.038,G===2?[16764529,.41,-1]:[16740708,.38,.96]);let Z=G===2?[11951385,.51,-.91]:[11999506,.45,.91];for(let le=-5;le<=5;le++)Ue(x*.663+le*.025,.579+.092*G,.004,.032,.04,Z)}}else if(l)for(let G=0;G<3;G++)we(x*(.611+.067*G),q,.016,.054,.01,.053,[16725787,.45,.94]);else if(c){Re(X,q,.25,.119,.028,.032,.013,ot),we(X,q,.241,.109,.021,.015,_t),we(X,q,.228,.098,.016,.022,[6623774,.41]);for(let G=0;G<3;G++){we(x*(.494+.12*G),q,.051,.079,.014,.033,[15931167,.34,.91]),we(x*(.494+.12*G),q,.025,.066,.013,.039,[16538679,.12,.94]);for(let Z=-3;Z<=3;Z++)Oe(x*(.494+.12*G)-.046,x*(.494+.12*G)+.046,q+Z*.018,.003,.043,Z===0?B:[14361626,.48,.76])}we(x*.401,q,.027,.079,.015,.035,en)}else{Re(X,q,.274,.116,.106,.032,.012,g,!0,.015,-x*.031),we(X,q,.266,.108,.102,.013,_t,!0,.015,-x*.031),we(X,q,.258,.099,.095,.022,[3215642,.64],!0,.015,-x*.031);for(let G=0;G<4;G++){let Z=o||G===1||G===2,le=x*[.389,.514,.67,.791][G],Te=q+.006*(1-G),de=G===1||G===2?.079:.051,Me=(oe,ge)=>D(oe.map(([Fe,Ze])=>Le(20,ze=>{let qe=le+de*Fe*Rt(xt*ze),$e=Te+de*Fe*pt(xt*ze);return[qe,$e,k(qe,$e,!0,.026+Ze)]})),ge);Me([[1.045,0],[1,.006],[.952,.011]],ot),Me([[1.015,.004],[.985,.011],[.935,.014]],P);for(let oe=0;oe<12;oe++){let ge=xt*oe/12,Fe=de*.872,Ze=le+Fe*Rt(ge),ze=Te+Fe*pt(ge);Ue(Ze,ze,.003,.004,.051,Z?[16755317,.32,1.08]:G?S:en)}Z?(Me([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),Me([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),o?(Me([[.767,.026],[.682,.029]],[16741690,.1,.93]),Me([[.686,.029],[.442,.025],[0,.023]],[4589581,.26,.65])):(Me([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),Me([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),Me([[.23,.031],[0,.032]],[16745057,.1,1]))):(Me([[.962,.01],[.74,.021],[.59,.024]],[G?7418161:6580344,.78]),Me([[.61,.023],[0,.025]],[G?10105632:2962503,.55]))}}}let et=l?[-.625,.625]:o?[-.625]:a?[-.598]:[-.656,-.515];for(let x of et){let A=o?.091:a?.064:l?.077:.061,T=J+(r?.188:.142),E=(X,q)=>D(X.map(([G,Z])=>Le(22,le=>{let Te=.163+G*A*pt(xt*le);return[x+G*A*Rt(xt*le)*(l?1.31:1),Te,T+Z+.157*(Te-.163)]})),q);E([[1.13,-.135],[1.12,-.076],[.993,-.073]],g),E([[1,-.086],[1,-.022],[1.022,-.009]],o?[3762599,1.42]:Nt),E([[1.023,-.011],[1.013,-.003],[.95,0],[.853,-.003],[.825,-.009]],en),E([[.831,-.009],[.821,-.022],[.818,-.047]],ot),E([[.83,-.045],[.79,-.087],[0,-.087]],_t)}let je=[],M=x=>Ra(h,x,n,i);for(let x of[-1,1]){let A=M(x);for(let T of[W,V]){let E=T===W?A:A.clone();E.position.set(x*(T===W?.796:.81),ee,T),E.rotation.order="YXZ",f.add(E),je.push(E),Pa({surface:_,strip:D,pipe:y,ellipse:N},x,E.position.x,ee,T,n,i)}}if(f.add(w()),a){let x=f.children.at(-1).geometry,A=x.attributes.position;for(let T=0;T<A.count;T++)A.setZ(T,b(A.getZ(T)));x.computeVertexNormals();for(let T of je)T.position.z=b(T.position.z)}let H=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||["NP 0024","NP 0025","NP 0032","NP 0016","NP 0030"][n];for(let x of[!0,!1]){let A=Ui(512,142,(E,X,q)=>{E.fillStyle=x?"#f9ae19":"#f5f4ef",E.fillRect(0,0,X,q),E.fillStyle="#121317",E.font="bold 122px Arial, sans-serif",E.textAlign="center",E.textBaseline="middle",E.fillText(H,256,79,469);for(let G of[11,501])for(let Z of[12,130])E.beginPath(),E.arc(G,Z,4,0,xt),E.fill()});A.colorSpace=nn;let T=new At(new sn(x?.516:Xe,x?.143:ke),new wn({map:A}));x?T.position.set(0,.363,J+.084-(a?.335:0)):(T.rotation.y=vt,T.position.set(0,Pe,se-.109+(a?.235:0))),f.add(T)}let $=Ui(128,256,(x,A,T)=>{x.filter="blur(7px)",x.fillStyle="#000",x.fillRect(19,22,A-38,T-44)}),ce=new At(new sn(2.98,5.68),new wn({transparent:!0,map:$,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));a&&(ce.scale.y=.88),ce.position.y=.013,ce.rotation.x=-vt*.5,ce.renderOrder=-2,f.add(ce);let O=Ui(128,256,(x,A,T)=>{for(let E of[!1,!0]){let X=x.createRadialGradient(64,64,0,64,64,64);for(let[q,G]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])X.addColorStop(q,(E?"rgba(180,218,255,":"rgba(252,18,8,")+G+")");x.fillStyle=X,x.fillRect(0,0,A,T/2),x.translate(0,T/2)}});O.colorSpace=nn;let be=new wn({transparent:!0,blending:vi,map:O,depthWrite:!1,vertexColors:!0}),K=be.clone();function he(x,A,T,E,X,q,G){let Z=new Bt,le=[],Te=[],de=[];for(let ge of[-1,1])for(let Fe of[!1,!0]){let Ze=le.length/3;for(let ze=0;ze<4;ze++){let qe=ze%2,$e=ze>>1,ft=ge*(Fe?.539:.584)+x*(qe-.5)*(Fe&&!q?-1:1),ct=A*($e-.5),gt=0;Fe&&q?ct+=2*X+.32:Fe?(ct=ct*.78+(l?.389:c?.56:.455)-E,gt=se-.042-X+(a?.235:0)):a&&(gt=-.335),le.push(ft,ct,gt),Te.push(qe,(Fe?0:.5)+$e*.5)}de.push(Ze,Ze+1,Ze+2,Ze+2,Ze+1,Ze+3)}Z.setIndex(de),Z.setAttribute("position",new bt(le,3)),Z.setAttribute("uv",new bt(Te,2));let Me=new mn(new Float32Array(16*4).fill(1),4);Z.setAttribute("color",Me);let oe=new At(Z,T);return oe.position.set(0,E,X),oe.rotation.x=q,oe.renderOrder=G,f.add(oe),(ge,Fe)=>{if(!(Me.getW(0)===Math.fround(ge)&&Me.getW(4)===Math.fround(Fe))){for(let Ze=0;Ze<16;Ze++)Me.setW(Ze,Ze&4?Fe:ge);Me.needsUpdate=!0}}}let xe=he(.86,.55,be,.665,J+.079,0,2),ie=he(.9,3.7,K,.017,2.68,-vt/2,1);return f.userData.update=({speed:x=0,brake:A=0,steer:T=0,rain:E=!1,night:X=!0,dt:q=.016,s:G,period:Z=40})=>{h.uniforms.stop.value=A,h.uniforms.dark.value=X?1:0,h.uniforms.wet.value=E?1:0;let le=(G??0)%Z,Te=le>Z*.5?le-Z:le;h.uniforms.lamp.value.set(-2.15,5.7,Te).normalize().applyQuaternion(f.quaternion),h.uniforms.power.value=X?G===void 0?.55:Math.exp(-Te*Te*.007):0,h.uniforms.progress.value=G??0,xe((X?.57:.16)+A*.65,X?.65:.11),ie(E?(X?.6:.22)+A*.35:(X?.18:.04)+A*.22,E?X?.46:.12:X?.09:.015);for(let de of je)de.rotation.x=(de.rotation.x-q*x/(3.6*ee))%xt,de.position.z<0&&(de.rotation.y=-.35*T)},f.userData.update({}),f}var{PI:__,sin:Es,cos:Hm,max:Fn,min:Hn,round:So,abs:nt,sqrt:Cs,atan2:b_}=Math,Sd=__*2,wd=.14,Ia=(n,e)=>n-e*Math.floor(n/e),Dn=n=>Hn(1,Fn(0,n));function M_(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var Wl;function Gm(n){let{width:e,height:t}=n;return{w:e,h:t,data:n.getContext("2d").getImageData(0,0,e,t).data}}function S_(n,e,t){let i=Nf(n,e),s=[];return i.updateMatrixWorld(!0),i.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry,a=r.material,l=o.attributes;if(!l.position||!o.index)return;!Wl&&a.uniforms?.env?.value?.image&&(Wl=Gm(a.uniforms.env.value.image));let c=a.map?.image?Gm(a.map.image):null;if(!c&&!l.tint)return;let f=l.position.clone().applyMatrix4(r.matrixWorld).array,h=l.normal?.clone().applyNormalMatrix(new Ut().getNormalMatrix(r.matrixWorld)).array,d=o.index.array,m=l.tint&&nt(r.position.x)>.48&&nt(r.position.z)>.75&&r.position.y>.23?r.position.toArray():null;m&&r.position.x<0&&r.position.z<0&&(t[3]=[r.position.x-.122,r.position.y,r.position.z]),s.push({pos:f,normal:h,index:d,tex:c,wheel:m,wrap:a.uniforms?.wrap?.value||0,wing:a.uniforms?.wingShade?.value||0,uv:l.uv?.array,tint:l.tint?.array,shine:l.shine?.array})}),s}var Qs=null;function w_(n,e){if(!Qs||Qs.face.length<n||Qs.xyz.length<e){let t=Fn(n,Qs?.face.length||0);Qs={face:new Int32Array(t),depth:new Float32Array(t),s:new Float32Array(t),t:new Float32Array(t),xyz:new Float32Array(Fn(e,Qs?.xyz.length||0))}}return Qs.face.fill(0,0,n),Qs.depth.fill(-100,0,n),Qs}function T_(n,e,t,i,s,r,o,a,l,c,f,h){let{pos:d,index:m}=n,{xyz:p,face:v,depth:g,s:u,t:b}=e;if(n.wheel){let[_,y,D]=n.wheel,N=.41*s,w=f+s*(o*_-r*D),F=h+s*(a*(r*_+o*D)-l*y);if(w<-N||w>t+N||F<-N||F>i+N)return}for(let _=0;_<d.length;_+=3){let y=d[_],D=d[_+1],N=d[_+2],w=r*y+o*N;p[_]=f+s*(o*y-r*N),p[_+1]=h+s*(a*w-l*D),p[_+2]=l*w+a*D}for(let _=0;_<m.length;_+=3){let y=m[_]*3,D=m[_+1]*3,N=m[_+2]*3,w=p[y],F=p[y+1],P=p[y+2],L=p[D],C=p[D+1],S=p[N],R=p[N+1],B=Fn(0,Math.ceil(Hn(w,L,S))),W=Hn(t-1,Math.floor(Fn(w,L,S)));if(B>W)continue;let V=Fn(0,Math.ceil(Hn(F,C,R))),ee=Hn(i-1,Math.floor(Fn(F,C,R)));if(V>ee)continue;let z=(L-w)*(R-F)-(C-F)*(S-w);if(nt(z)<1e-5)continue;let se=1/z,J=(R-F)*se,te=(w-S)*se,ne=(F-C)*se,De=(L-w)*se,fe=p[D+2]-P,Q=p[N+2]-P;for(let _e=V;_e<=ee;_e++){let ae=J*(B-w)+te*(_e-F),j=ne*(B-w)+De*(_e-F),Ae=_e*t+B;for(let ue=B;ue<=W;ue++,Ae++,ae+=J,j+=ne){if(ae<-1e-5||j<-1e-5||ae+j>1.00001)continue;let Ce=P+ae*fe+j*Q;Ce<=g[Ae]||(g[Ae]=Ce,v[Ae]=c+_,u[Ae]=ae,b[Ae]=j)}}}}function A_(n,e,t,i,s,r,o,a){let l=e.id;i=.82+(i-.82)*e.roofScale,o*=e.roofScale;let c=l===3||l===9,f=l===8,h=f?1.01:c?1.87:l===5?1.77:1.44;s+=f?.31:c?.1:0;let d=nt(r)<5e-4?100:((r<0?-.782:.782)-t)/r,m=nt(a)<5e-4?100:((a<0?-.965:h)-s)/a,p=Fn(.005,Hn(d,m)),v=d<m,g=i+p*o,u=v?s+a*p:nt(t+r*p),b=v?Hn(1.231,.834+(u+.84)*.65,.824+(h-u)*.59):1.219-.045*u-.49*Dn((u-.49)/.21),_=v?.84+.025*u:a<0?.852:.884,y=Dn(Hn(b-g,g-_)*30);v&&(y*=Dn((nt(u-(l===7?.136:.335)-.12*(1.2-g))-.038)*35));let D=.038+y*(.15+.085*Dn((g-.84)*2.4))+.06*Dn(1-nt(g-_+.018)*35),N=0,w=(.802-i)/o;if(w>0&&w<p){let L=s+w*a;L<-.394&&(p=w,D=.116-.055*Dn(1-nt(L+.713)*27)),L>.76&&(p=w,D=.059)}for(let L=0;L<4;L++){let C=L>1,S=C?.088:.119,R=C?.104:.278,B=C?.136:.246,W=(t-(L%2?.356:-.356))/B,V=(i-(C?1.119:.781))/R,ee=(s-(C?.348:.286+.26*(i-.81)))/S,z=r/B,se=o/R,J=(a-(C?0:.26*o))/S,te=z*z+se*se+J*J,ne=W*z+V*se+ee*J,De=ne*ne-te*(W*W+V*V+ee*ee-1);if(De<=0)continue;let fe=(-ne-Cs(De))/te;if(fe<=.001||fe>=p)continue;p=fe;let Q=W+z*fe,_e=V+se*fe,ae=ee+J*fe,j=1-Dn(-(Q*z+_e*se+ae*J)/Cs(te));D=.056+.105*Fn(0,-.35*Q+.84*_e+.34*ae)+.102*j*j+.053*Dn((nt(Q)-.55)*3.5),N=.15*Dn(1-nt(nt(Q)-(C?.72:.61)+.075*_e)*16)}let F=(-.271-s-.415*(i-.834))/(a+.415*o);if(F>0&&F<p){let L=t+F*r-.356,C=(i+F*o-.834)*1.082,S=Cs(L*L+C*C);(nt(S-.154)<.019||S<.054||S<.15&&Hn(nt(C+.042-.22*nt(L)),Fn(C,nt(L)))<.014)&&(p=F,N=0,D=.038+.16*Dn((S-.151)*44)+(S>.066&&S<.148?.084:0))}let P=(-.2-s)/a;if(P>0&&P<p){let L=nt(t+P*r),C=i+P*o-1.148;(L<.11&&nt(C)<.035||L<.011&&C>.02)&&(D=a<0&&L<.1&&nt(C)<.027?.17:.035,N=0)}n[0]=D*.84+N,n[1]=D*1.12+N*.36,n[2]=D*1.43+N*.16}var Md=n=>n>.78?199+57*(n-.78)/(n-.556):255*n;function E_(n,e,t,i,s,r,o,a,l,c,f,h,d){let m=d?4.9:7.7,p=l?.126:0,v=s*a*m+(d?d[0]:0),g=o*m+(d?d[1]:0),u=r*a*m+(d?d[2]:0),b=Wl.w,_=Wl.h,y=b*4,D=l?1.015:.91,N=[0,0,0],{face:w,s:F,t:P}=t,L=Wl.data;for(let C=0;C<i;C++){let S=w[C];if(!S)continue;let R=e[(S>>>24)-1],B=S&16777215,W=R.index,V=W[B],ee=W[B+1],z=W[B+2],se=F[C],J=P[C],te=1-se-J,ne=C*4;if(R.tex){let xe=R.uv,ie=R.tex,x=Dn(te*xe[V*2]+se*xe[ee*2]+J*xe[z*2]),A=1-Dn(te*xe[V*2+1]+se*xe[ee*2+1]+J*xe[z*2+1]),T=4*(So(A*(ie.h-1))*ie.w+So(x*(ie.w-1)));n[ne]=ie.data[T],n[ne+1]=ie.data[T+1],n[ne+2]=ie.data[T+2],n[ne+3]=255;continue}let De=V*3,fe=ee*3,Q=z*3,_e=R.normal,ae=R.tint,j=R.shine,Ae=te*ae[De]+se*ae[fe]+J*ae[Q],ue=te*ae[De+1]+se*ae[fe+1]+J*ae[Q+1],Ce=te*ae[De+2]+se*ae[fe+2]+J*ae[Q+2],pe=j[V*2],re=j[V*2+1];if(re!==0&&re<3){if(re>0&&re<2||re<0&&Ce>Ae){let ie=(re<0?2:0)+(R.pos[V*3]>0?1:0),x=c[ie];x.x+=C%f,x.y+=Math.floor(C/f),x.area++}let xe=re<0?-re*(l?.975:1.12):re<2?re*(l?1:1.12):.25;n[ne]=255*Ae*xe,n[ne+1]=255*ue*xe,n[ne+2]=255*Ce*xe,n[ne+3]=255;continue}let k=te*_e[De]+se*_e[fe]+J*_e[Q],we=te*_e[De+1]+se*_e[fe+1]+J*_e[Q+1],Re=te*_e[De+2]+se*_e[fe+2]+J*_e[Q+2],Oe=te*R.pos[De]+se*R.pos[fe]+J*R.pos[Q],Ue=te*R.pos[De+1]+se*R.pos[fe+1]+J*R.pos[Q+1],Ye=te*R.pos[De+2]+se*R.pos[fe+2]+J*R.pos[Q+2],We=v-Oe,U=g-Ue,I=u-Ye,me=1/Cs(We*We+U*U+I*I);We*=me,U*=me,I*=me;let ve=k*We+we*U+Re*I,Se=(ve<0?-1:1)/Cs(k*k+we*we+Re*Re+1e-10);k*=Se,we*=Se,Re*=Se,ve=Dn(ve*Se);let Pe=1-ve,Xe=.055+.82*Pe*Pe*Pe*Pe*Pe,ke=2*k*ve-We,He=2*we*ve-U,Qe=2*Re*ve-I,Be=nt(Oe),Je=re>4.49&&re<6.51,et=1;if(Je){if(re>4.5&&re<5.5){if(R.wrap===1){let ie=Hn(nt(Be-.16)-.115,nt(Be-.312)-.012),x=Dn(.5-ie*(l?130:65));Ae+=(.986-Ae)*x,ue+=(.99-ue)*x,Ce+=(1-Ce)*x,pe+=(.68-pe)*x}else if(R.wrap===2){if(Ye<-.916?Ue>.438&&Be<.715:Ye>1.07?Ue>.536&&Be<.805:Ue>.786&&Be<.777){let ie=l?.017*Es((Be+Ue-Ye*.75)*215)*Es((Be+Ue+Ye)*133):0;Ae=.06+ie,ue=.075+ie,Ce=.098+ie,pe=.69}}else if(R.wrap===3){let ie=0;if(Ue<.83&&Be>.79){let x=Ye+.96-Ue*1.22,A=Dn((Ye+.59)/1.52),T=nt(.195+.42*A*A*(3-2*A)-Ue);T<.163&&Ye<1.28&&Ye>-.94&&(ie=1),T<.092&&Ye<1.32&&Ye>-.94&&(ie=2),(nt(x-.49)<.21||nt(x-.82)<.045)&&(ie=3),nt(x-.16)<.064&&(ie=2)}if(Ye>1.69&&Ue<.81){let x=Be-.205-.44*Ue;nt(x)<.145&&(ie=1),nt(x)<.119&&(ie=3),nt(x-.203)<.034&&(ie=2)}if(Ye<-.94&&Be<.75&&Ue>.35){let x=Be+.198*Ye;nt(x)<.075&&(ie=2),nt(x-.15)<.042&&(ie=3)}ie===1&&(Ae=.05,ue=.06,Ce=.1),ie===2&&(Ae=.99,ue=.99,Ce=.99),ie===3&&(Ae=1,ue=.27,Ce=.035)}else if(R.wrap>=4){let ie=te*R.pos[De]+se*R.pos[fe]+J*R.pos[Q],x=Be,A=Ue,T=Ye,E=0,X=x>.79&&A<.824&&nt(T)<1.78;if(R.wrap===4){let q=ie-.315;if((nt(q)<.154||nt(q+.211)<.021)&&(E=1),X){let G=A-.422-.112*T+.057*Es(3.8*T);nt(G)<.187&&nt(T)<1.28&&(nt(G)>.168||Ia(Math.floor((G+.168)/.112)+Math.floor((T-.38*A)/.135),2)<1)&&(E=1),nt(G+.24)<.025&&(E=1)}else T>1.68&&A<.84&&ie<-.12&&Ia(Math.floor(ie/.093)+Math.floor(A/.093),2)<1&&A>.255&&A<.81&&(E=1)}else if(R.wrap===5){if(X){let q=T-1.82*A,G=A-.432-.127*T;nt(G)<.155&&(E=2),nt(G+.192)<.013&&(E=3);let Z=Ia(q+.14,.372);nt(G+.069*Es(13*q))<.278&&Z<.095&&(E=3),nt(G)<.3&&Z>.154&&Z<.176&&(E=4)}else if(x<.773){let q=T>1.87||T<-1.97?A:T*.78,G=Ia(ie+.38*q,.38);G<.139&&(E=2),G<.061&&(E=3),G>.194&&G<.212&&(E=4)}}else if(R.wrap===6)if(X){let q=A-.287-.534*nt(T+.25);q<.034&&nt(T)<1.13&&A>.237+.084*T&&(E=1),(nt(q)<.071||nt(q-.145)<.017)&&(E=5),nt(q+.079)<.012&&(E=6)}else{let q=x-.265-.524*nt(A-.61);(A>.81||nt(T)<1.78)&&(q=x-.382-.14*(nt(T)-1.36)),q>.03&&q<.17&&(E=1),(nt(q)<.052||nt(q-.16)<.014)&&(E=5),nt(q+.058)<.01&&(E=6)}else if(R.wrap===7){let q=X?T:ie,G=A-.363-.092*Es(q*5.3+.3)-.043*Es(q*8.6)-(X?.104*T:0);if(A<.81&&(X||nt(T)>1.88)&&(G<.107&&(E=2),G<.023&&(E=7),(nt(G+.049)<.025||nt(G-.126)<.022)&&(E=3),G<-.128&&(E=2)),x<.768&&A>.61&&nt(T)<1.9){let Z=ie+.26+.156*Es(T*3.61);nt(Z)<.092&&(E=2),nt(Z-.093)<.043&&(E=7),nt(Z+.14)<.019&&(E=3)}}else if(R.wrap===8){let q=ie+.319;if(nt(q)<.113&&(E=6),(nt(q+.175)<.033||nt(q-.156)<.014)&&(E=5),X&&nt(T)<1.55){let G=A-.414-.156*T,Z=T-1.29*A+.362;nt(G)<.149&&(E=8),(nt(G)<.078||nt(Z)<.106)&&(E=6),(nt(G-.149)<.021||nt(Z+.24)<.044||nt(Z-.204)<.025)&&(E=5)}}else if(R.wrap===9){if(X){let q=Hn(1,Fn(0,(T+.49)*.71)),G=1.13*(A-.558-.168*q*q*(3-2*q));G+=.16*Fn(0,nt(T)-1.09),G<.137&&G>-.141&&(E=8),G<.119&&G>.013&&(E=5),G<.004&&G>-.118&&(E=9),nt(G-.14)<.016&&(E=6)}else if(x<.78||T>1.78){let q=ie-.366;if(nt(q)<.13&&(E=8),q>.005&&q<.116&&(E=9),q<-.004&&q>-.114&&(E=5),nt(q+.155)<.017&&(E=6),T>1.78&&ie<-.28&&A<.54){let G=A-.236-.14*x;nt(G)<.112&&(E=9),G>.015&&G<.112&&(E=5),nt(G-.151)<.016&&(E=6)}}}else if(R.wrap===10){if(X){let q=T+.77,G=A-.245-.088*q-.113*q*q,Z=A-.641+.095*q-.092*q*q;G<.113&&G>-.094*q&&(E=10),G<.112&&G>.111-.109*q&&(E=11),nt(G-.177)<.016&&T>-.76&&(E=10),Z<.008&&Z>-.174+.101*q&&T>-1.46&&(E=11),Z<-.041&&Z>-.145+.097*q&&T>-1.49&&(E=10)}else if(x<.802||nt(T)>1.78){let q=x-.281-.17*nt(T-.53)-.12*(.62-A);if(q>-.153&&q<.046&&x<.795&&(E=10),q>-.068&&q<.076&&x<.795&&(E=11),nt(q+.201)<.016&&(E=11),T>1.78&&A<.73){let G=A-.159-.36*x;nt(G)<.097&&x>.155&&(E=10),nt(G-.035)<.03&&x>.26&&(E=11)}}}else if(R.wrap===11)if(X){let q=T-1.27*A,G=T+.732*A;q>-.681&&G<1.47&&(E=12),q>-.97&&q<-.728&&(E=13),q>-.565&&q<-.462&&(E=3),G>.77&&G<1.1&&(E=13),A<.225&&T<.93&&(E=13)}else{let q=ie+.197*T-.26;q<-.195&&q>-.535&&(E=12),q>-.121&&q<.111&&(E=13),nt(q+.61)<.025&&(E=13),T>1.82&&ie>.093&&ie-.64*A>.09&&(E=12),T>1.82&&ie-.64*A>.26&&(E=13),T<-1.82&&ie<-.31&&ie+.71*A<-.07&&(E=13)}else if(R.wrap===12){let q=X?T:ie,G=X?A-.414-.21*T:A-.354+.093*ie,Z=q-.77*G;!X&&nt(T)<1.87&&(G=ie+.139+.172*T,Z=T-.77*G),nt(G)<.196&&(E=15,Ia(Math.floor((G+.195)/.13)+Math.floor(Z/.151),2)<1&&(E=14)),nt(G-.233)<.017&&(E=16),nt(G+.229)<.015&&(E=14)}else if(R.wrap===13)if(X){let q=T-1.26*A,G=T+.82*A;(q<-.76&&G>-1.32||q>-.39&&q<-.095||q>.012&&q<.121)&&(E=1),(q<-.97&&q>-1.16||q>-.71&&q<-.612)&&(E=3),G>.12&&G<.385&&(E=3),(G>.23&&G<.34||A<.197)&&(E=1)}else{let q=ie+.14-.16*T;if(T>1.69&&(q=ie-.136-.53*(.92-A)),(nt(q)<.193||nt(q+.337)<.054)&&(E=1),(nt(q+.063)<.054||nt(q-.256)<.024)&&(E=3),T>1.86&&ie<-.285&&A<.58){let G=Ia(ie+.67*A,.249);G>.094&&(E=1),G<.034&&(E=3)}}E===1&&(Ae=.038,ue=.046,Ce=.073),E===2&&(Ae=.023,ue=.107,Ce=.212),E===3&&(Ae=.99,ue=.999,Ce=1),E===4&&(Ae=.55,ue=.93,Ce=.984),E===5&&(Ae=1,ue=.69,Ce=.147),E===6&&(Ae=1,ue=.932,Ce=.786),E===7&&(Ae=.02,ue=.665,Ce=.764),E===8&&(Ae=.272,ue=.018,Ce=.063),E===9&&(Ae=1,ue=.316,Ce=.047),E===10&&(Ae=.009,ue=.876,Ce=.849),E===11&&(Ae=.786,ue=.891,Ce=.972),E===12&&(Ae=.037,ue=.175,Ce=.764),E===13&&(Ae=.989,ue=.056,Ce=.101),E===14&&(Ae=1,ue=.182,Ce=.521),E===15&&(Ae=.123,ue=.059,Ce=.273),E===16&&(Ae=1,ue=.632,Ce=.319)}}let xe=R.wing*Dn((Ye-1.52)/.31)*Dn((2.21-Ye)/.29)*Dn((1.06-Ue)/.15);et=(.72+.28*Dn((Ue-.1)/.46)-.37*xe)*(.79+.21*Dn((Ue-.12)/.56))}let je=.5+.5*we,M=Fn(0,-.312*k+.843*we-.437*Re),H=Fn(0,.509*k+.546*we+.666*Re),$=Fn(0,-.72*k+.375*we+.586*Re),ce=(.18+.45*je+.31*M+.2*H+.16*$)*D,O=Je?ce*(.7+.36*Cs(ve))*et+.115*M*je:ce*(.89+.1*M),be=Ae*O,K=ue*O,he=Ce*O;if(pe>.015||re===7){let xe=ke+Oe*p,ie=He+(Ue-.75)*p,x=Qe+Ye*p,A=(b_(x,xe)/Sd+.5)*b,T=Dn(.47-.45*ie/Cs(xe*xe+ie*ie+x*x))*(_-1),E=A|0,X=T|0,q=4*(X*b+E%b),G=4*(X*b+(E+1)%b),Z=L[q],le=L[q+1],Te=L[q+2];if(l){let qe=A-E,$e=T-X,ft=(1-qe)*(1-$e),ct=qe*(1-$e),gt=(1-qe)*$e,Dt=qe*$e;Z=Z*ft+L[G]*ct+L[q+y]*gt+L[G+y]*Dt,le=le*ft+L[G+1]*ct+L[q+y+1]*gt+L[G+y+1]*Dt,Te=Te*ft+L[G+2]*ct+L[q+y+2]*gt+L[G+y+2]*Dt}Z*=Z/65025,le*=le/65025,Te*=Te/65025;let de=.509*ke+.546*He+.666*Qe,Me=-.312*ke+.843*He-.437*Qe,oe=-.72*ke+.375*He+.586*Qe,ge=de>.88?.7*de**82+.71*de**540:0,Fe=(Me>.89?.39*Me**96+.7*Me**350:0)+(oe>.81?.21*oe**45+.84*oe**410:0),Ze=pe*pe,ze=je*je;if(re>6.9&&re<7.1){A_(N,h,Oe,Ue,Ye,-s*a,-o,-r*a);let qe=(1-.55*Xe)*(l?.94:.68),$e=(.18+.42*Xe)*(l?1:.78),ft=.36+ze;be=N[0]*qe+$e*Z+.21*(ge+.72*Fe)+.032*ft,K=N[1]*qe+$e*le+.21*(.93*ge+.88*Fe)+.056*ft,he=N[2]*qe+$e*Te+.21*(.87*ge+Fe)+.083*ft}else{let qe=Hn(1.1,pe)*(l?.95:.8),$e=qe*(.078+.19*Ze+.58*Xe),ft=qe*(.19+.46*Ze),ct=qe*Pe*Pe*Pe;if(be+=Z*$e+ft*(ge+.72*Fe)+.06*ct,K+=le*$e+ft*(.93*ge+.88*Fe)+.08*ct,he+=Te*$e+ft*(.87*ge+Fe)+.121*ct,Je){let gt=.19*Hn(1,pe);be+=Ae*Z*gt+.026*ze,K+=ue*le*gt+.034*ze,he+=Ce*Te*gt+.045*ze}}}n[ne]=Md(be),n[ne+1]=Md(K),n[ne+2]=Md(he),n[ne+3]=255}}function C_(n,e,t,i,s){let{parts:r,studio:o}=n,a=Es(e),l=Hm(e),c=Es(o?t===3?.068:wd:.177),f=Cs(1-c*c),h=i/5.5,d=i*.5,m=s*.75,p=null;if(t>=2){p=n.anchors[t];let[D,N,w]=p;h=t===3?Hn(i/1.55,s/1.15):Hn(i/2.4,s/1.47),d=i*.5-h*(l*D-a*w),m=s*.5-h*(c*(a*D+l*w)-f*N)}let v=w_(i*s,n.vertexCount);for(let D=0;D<r.length;D++)T_(r[D],v,i,s,h,a,l,c,f,D+1<<24,d,m);let g=M_(i,s),u=g.getContext("2d"),b=u.createImageData(i,s),_=Array.from({length:4},(D,N)=>({x:0,y:0,area:0,front:N>=2}));E_(b.data,r,v,i*s,a,l,c,f,o,_,i,n,p),g.lights=_.filter(D=>D.area>h*.08);for(let D of g.lights)D.x=D.x/D.area-d,D.y=D.y/D.area-m;u.putImageData(b,0,0),u.save(),u.globalCompositeOperation="destination-over",u.translate(d,m),u.scale(h,h*c),u.rotate(e);let y=u.createRadialGradient(0,0,.59,0,0,1.2);if(y.addColorStop(0,"#020309fa"),y.addColorStop(.5,"#030409c9"),y.addColorStop(1,"#02030a00"),u.scale(1.14,2.27),u.fillStyle=y,u.fillRect(-1.25,-1.25,2.5,2.5),u.restore(),o){u.save(),u.globalCompositeOperation="destination-over";for(let{wheel:D}of r)if(D){let[N,,w]=D;u.save(),u.translate(d+h*(l*N-a*w),m+h*c*(a*N+l*w)),u.scale(h*.28,h*.083);let F=u.createRadialGradient(0,0,.18,0,0,1);F.addColorStop(0,"#000108f0"),F.addColorStop(1,"#01010600"),u.fillStyle=F,u.fillRect(-1,-1,2,2),u.restore()}u.restore(),u.save(),u.globalCompositeOperation="lighter";for(let D of g.lights){u.save(),u.translate(d+D.x,m+D.y),u.scale(h*.4,h*.24);let N=u.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,D.front?"#a7d5ff4f":"#ff2e183d"),N.addColorStop(.4,D.front?"#82baff17":"#ff160813"),N.addColorStop(1,"#0000"),u.globalAlpha=nt(l)*Dn(D.area/(h*h*.008)),u.fillStyle=N,u.fillRect(-1,-1,2,2),u.restore()}u.restore()}return g}var ql=class{constructor(e,t,i=!1,s=1){if(this.id=e,this.studio=i,this.frames=new Map,this.small=s===0||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2,this.anchors=[null,null,[-.55,.54,-2.2],[-.91,.34,-1.285],[-.59,.69,2.22]],this.parts=S_(e,t,this.anchors),this.vertexCount=Fn(...this.parts.map(h=>h.pos.length)),this.roofScale=.5/([1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37][e]-.82),!i)return;let r=0,o=0,a=Es(wd),l=Hm(wd),c=[0,0,0,0],f=[0,0,0,0];for(let{pos:h,shine:d,tint:m}of this.parts)for(let p=0,v=0;p<h.length;p+=3,v+=2){let g=h[p],u=h[p+1],b=h[p+2],_=Cs(g*g+b*b);if(r=Fn(r,_),o=Fn(o,l*u+a*_),d&&g<-.28&&g>-.85&&u>.32){let y=d[v+1],D=b<-1.5&&y<0&&m[p+2]>=m[p]?c:b>1.5&&y>0&&y<2?f:null;D&&(D[0]+=g,D[1]+=u,D[2]+=b,D[3]++)}}for(let[h,d]of[[2,c],[4,f]])d[3]&&(this.anchors[h]=[d[0]/d[3],d[1]/d[3],d[2]/d[3]]);this.radius=r,this.top=o}scale(e,t,i){return e?Hn(.448*t/this.radius,.535*i/this.top,.375*i):Hn(.286*t/this.radius,.37*i/this.top,.242*i)}dispose(){for(let e of this.frames.values())e.width=0;this.frames.clear()}image(e,t=0,i=1120,s=630,r=!1){let{small:o,studio:a}=this,l=a?t>=2?720:360:48,c=(So(e*l/Sd)%l+l)%l,f=this.frames,h,d;if(t>=2){let g=Hn(1.32,Cs((r?o?91e3:148e3:o?392e3:816e3)/(i*s)));h=Fn(1,So(i*g)),d=Fn(1,So(s*g))}else h=a?Hn(r?o?448:576:o?912:t?1400:1170,Fn(480,So(this.scale(t,i,s)*5.5*1.48))):o?316:404,d=So(h*.54);let m=a?t+":"+h+":"+d+":"+c:c,p=f.get(m);if(p)f.delete(m);else{if(f.size>=(a?o?2:3:o?8:12)){let v=f.keys().next().value;f.get(v).width=0,f.delete(v)}p=C_(this,c*Sd/l,t,h,d)}return f.set(m,p),p}};var{floor:Ym,round:Xl,PI:Zm,cos:wo,sin:Kn,abs:Yl,atan2:kf,exp:zf,min:tr,max:Rs}=Math,Rr=(n,e,t)=>n+(e-n)*t,Pr=(n,e,t)=>tr(t,Rs(e,n));function R_(n){let e=n.points,t=0;for(let i=0;i<e.length;i++){let s=e[Rs(0,i-1)],r=e[tr(i+1,e.length-1)],o=kf(r.x-s.x,s.z-r.z);t+=kf(Kn(o-t),wo(o-t)),e[i].dir=t}}function er(n,e,t=0,i=0){let s=Pr(Ym(e*.5),0,n.points.length-2),r=e*.5-s,o=n.points[s],a=n.points[s+1],l=Rr(o.dir,a.dir,r);return{s:e,x:Rr(o.x,a.x,r)+wo(l)*t,y:Rr(o.y,a.y,r)+i,z:Rr(o.z,a.z,r)+Kn(l)*t,d:l,w:Rr(o.w,a.w,r),k:o.k}}var Td={};function Bf(n){if(!Td[n]){let e=new Image;e.src=ART[n],Td[n]=e}return Td[n]}var P_=(...n)=>Promise.all(n.map(e=>Bf(e).decode().catch(()=>null))),Wm=n=>"sky"+(n.day?n.rain?3:2:n.route===1||n.route===4?1:0);function Jm(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var Ad=[];function I_(n){if(Ad[+n])return Ad[+n];let e=Bf("trees"),t=Jm(720,720),i=t.getContext("2d");if(!e.naturalWidth)return null;i.drawImage(e,0,0,720,720);let s=i.getImageData(0,0,720,720),r=s.data;for(let o=0;o<r.length;o+=4){let a=Pr((r[o+3]-116)/60,0,1)*Pr((154-tr(r[o],r[o+2]))/28,0,1);r[o+3]=Xl(255*a)}return i.putImageData(s,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=n?"#34314d33":"#051525c8",i.fillRect(0,0,720,720),Ad[+n]=t}function qm(n,e,t,i,s,r,o=!1,a=!1){let l=e.image(r),c=s*5.5/l.width;if(n.drawImage(l,t-l.width*.5*c,i-l.height*.75*c,l.width*c,l.height*c),a||o){n.save(),n.globalCompositeOperation="lighter";for(let f of l.lights)n.globalAlpha=f.front?a?.54:0:o?.95:.39,Zl(n,t+f.x*c,i+f.y*c,s*(f.front?.66:o?.61:.47),f.front?"172,219,255":"255,36,14");n.restore()}}function Zl(n,e,t,i,s){if(i<=0||e+i<0||e-i>n.canvas.width||t+i<0||t-i>n.canvas.height)return;let r=n.createRadialGradient(e,t,0,e,t,i);for(let[o,a]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(o,"rgba("+s+","+a+")");n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var Ff;function Xm(n,e,t,i,s,r=!1){if(!(i<1||s<1||!Number.isFinite(i+s+e+t))){if(!Ff){Ff=[];for(let o=0;o<2;o++){let c=Jm(92,160),f=c.getContext("2d"),h=f.createImageData(92,160),d=h.data,m=61,p=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;for(let v=0;v<160;v++){let g=v/160,u=1-p()*2,b=p()*.7;for(let _=0;_<92;_++){let y=(v*92+_)*4,D=(_/92-.5)*2+u*.051+(p()-.5)*.082,N=D/(.3+g),w=.15+b+p()*1.55,F=Kn(g*Zm)**1.4*(zf(-Yl(N)*6)*.61+zf(-N*N*6)*.21);d[y]=255,d[y+1]=o?33:172,d[y+2]=o?17:74,d[y+3]=tr(255,238*w*F)}}f.putImageData(h,0,0),Ff.push(c)}}n.drawImage(Ff[+r],e-i/2,t,i,s)}}var Of=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,i=1){clearTimeout(this.refine),this.quality=i;let s=tr(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][i]/e/t));this.canvas.width=Xl(e*s),this.canvas.height=Xl(t*s),this.w=e,this.h=t}clear(){clearTimeout(this.refine),this.lastView=null,this.canvas.style.display="none",this.scene=null,this.track=null;for(let e of[this.cart,this.own,this.other])e?.dispose();this.cart=this.own=this.other=this.rival=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e,t={}){this.clear(),this.scene="garage",this.parked={id:e,look:t},this.canvas.style.display="block",this.cart=new ql(e,t,!0,this.quality)}showroom(e,t=0,i=0,s=!1,r=900){let o=this.ctx,a=o.canvas.width,l=o.canvas.height,c=this.cart;if(!c||!a||!l)return;let f=this.lastView!==null&&performance.now()-this.lastView<115;if(clearTimeout(this.refine),t===5){o.clearRect(0,0,a,l),md(o,a,l,this.parked.id,this.parked.look,{speed:0,steer:0,rpm:r,gear:0},!0,e,i,!0);return}let h=d=>{let m=c.image(e,t,a,l,d);if(o.clearRect(0,0,a,l),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality=d?"low":"high",t>=2)o.drawImage(m,0,0,a,l);else{let p=(t?.5:.64)*a,v=(t?.68:.65)*l,g=5.5*c.scale(t,a,l),u=g*m.height/m.width,b=()=>o.drawImage(m,p-g*.5,v-u*.75,g,u);o.save(),o.translate(0,v*2),o.scale(1,-1),o.globalAlpha=.15,b(),o.restore();let _=o.createLinearGradient(0,v,0,v+l*.25);_.addColorStop(0,"#000"),_.addColorStop(1,"#0000"),o.save(),o.globalCompositeOperation="destination-in",o.fillStyle=_,o.fillRect(0,0,a,l),o.restore(),b()}o.restore()};h(f),this.lastView=performance.now(),f&&(this.refine=setTimeout(()=>{c===this.cart&&h(!1)},130))}setup(e,t,i){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,R_(e);let s=["trees",Wm(t),"terrain0"],r=(o,a)=>new ql(o,a,!1,this.quality);this.own=r(t.car,t.look),(i?i.bot:t.ai)&&(this.rival=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1,this.other=r(this.rival,t.rivalLook)),this.files=P_(...s)}async texturesReady(){await this.files,this.trees=I_(this.op.day),this.road=this.ctx.createPattern(Bf("terrain0"),"repeat")}race(e,t,i,s,r=0){let{p:o,bot:a}=e,l=i===1||i===3,c=i===2,f=l?0:Pr((r-1)*.5,0,1),h=a&&!l?Pr(1-o.s/16,0,1):0,d=h*h*(3-2*h)*Pr(2.8-this.w/this.h,.3,1.3),m=o.s-(l?-.78:c?10:7.05)-f*1.7,p=er(this.track,m,o.x*(l?1:.92)-f*2.67+d,l?1.34:(c?3.32:2.42)+f),v=er(this.track,o.s+10,o.x*.86+o.yaw*4+d,l?.54:c?-.7:-.14);if(i===3){let _=(o.steer||0)*tr(1,o.speed/115);p.x+=wo(p.d)*.29,p.z+=Kn(p.d)*.29,p.y-=.15,v.x+=wo(v.d)*(.29+_*.34),v.z+=Kn(v.d)*(.29+_*.34),v.y-=.6}let g=[{...o,hide:l,model:this.own}];a&&g.push({...a,model:this.other});let u=this.canvas.width,b=this.canvas.height;if(this.render(p,v,g,u,b,1,i===3?.963-61e-5*o.speed:l?.87:1.09-o.speed*75e-5,i===3),i===3&&this.op.rain&&Dm(this.ctx,u,b,o,e.time-r,this.op.day,!0),i===3&&md(this.ctx,u,b,this.op.car,this.op.look,o,this.op.day),s){let _=this.ctx,y=tr(.234*u,.475*b),D=y/4.18;_.save(),_.translate((u+y)*.5,.034*b),_.scale(-1,1),_.beginPath(),_.rect(0,0,y,D),_.clip(),this.render(er(this.track,o.s,o.x,1.49),er(this.track,o.s-18,o.x,.92),g.slice(1),y,D,-1,1.55),_.restore()}}film(e){let t={...e,car:0,ai:1,rival:1};return this.setup(Hr(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(i,s,r)=>{let o=r*r*(3-2*r),a=138+79*r,l=-1.51,c=a-2.1+3.3*o,f=1.57,h=[a+8,-3.5+6.9*o,1.15],d=[a,0,.72],m=1.31,p=-1;i==="launch"?(a=Rs(0,r-.25)**2*31,c=a*.78,h=[-6.5,-3+1.45*o,.84+o],d=[a,-.4,.76],p=1,m=1.08):i==="sweep"?(c=null,l=-1+2*Kn(r*Zm),h=[a-15+6*o,3-3*o,6.8-4*o],d=[a,l,.47],p=1):i==="park"?(a=97,c=98,p=1,h=[a-7,-4+5*o,1.26+o],d=[a,0,.72],m=1.17):i==="pass"?(a=110+76*r,c=a-2,h=[a-9.2,-4+5*o,1.1+.7*o],d=[a,0,.72],p=1,m=1.39):i==="home"&&(a=this.track.length-53+68*r,c=a-1.2,h=[a-8-o*14,.18,1.6+4*o],d=[a+2,0,.61],p=1);let v=[{s:a,x:l,model:this.own}];c!==null&&v.push({s:c,x:f,model:this.other}),this.render(er(this.track,...h),er(this.track,...d),v,this.canvas.width,this.canvas.height,p,m)}}}render(e,t,i,s,r,o,a,l=!1){let c=this.ctx,f=this.track,h=this.op,d=!h.day,m=Bf(Wm(h)),p=this.trees,v=t.x-e.x,g=e.z-t.z,u=kf(v,g),b=Kn(u),_=wo(u),y=tr(r*a,s*.684),D=r*.5+(t.y-e.y)*y/Math.hypot(v,g);function N(J){let te=J.x-e.x,ne=e.z-J.z,De=te*b+ne*_,fe=y/Rs(.2,De);return{x:s*.5+(te*_-ne*b)*fe,y:D+(e.y-J.y)*fe,k:fe,z:De}}function w(J,te,ne,De,fe){c.fillStyle=fe,c.fillRect(J,te,ne,De)}function F(J,te,ne,De,fe,Q){c.lineWidth=Rs(.65,fe),c.strokeStyle=Q,c.beginPath(),c.moveTo(J,te),c.lineTo(ne,De),c.stroke()}function P(J,te,ne,De,fe,Q,_e,ae,j){c.fillStyle=j,c.beginPath(),c.moveTo(J,te),c.lineTo(ne,De),c.lineTo(fe,Q),c.lineTo(_e,ae),c.fill()}let L=Rs(s*1.52,r*2.06),C=L*.56,S=Pr(D-C*.48,r-C,0);w(0,0,s,r,d?"#071420":"#ad9e98"),m.naturalWidth&&c.drawImage(m,(s-L)*(.5+.43*Kn(u)),S,L,C);let R=d?"#0d1924":"#364238",B=d?"#183553":"#c5c2b8";w(0,Rs(D+r*.12,r*.46),s,r,R);let W=null,V=[],ee=[],z=Ym(e.s/2)*2+o*180;for(let J=z;o*(J-e.s)>.96;J-=2*o){let te=er(f,J),ne=N(te);if(ne.z<.63){W=null;continue}let De=(j,Ae=0)=>{let ue=er(f,J,j,Ae);return N(ue)},fe=De(-te.w*o),Q=De(te.w*o),_e=ne.k;if((fe.z<.1||Q.z<.1)&&ne.z>7){W=null;continue}let ae={s:J,q:ne,l:fe,b:Q,a:te,k:_e};if(W){let j=W,Ae=Yl((J+16020)%40-20),ue=zf(-(Ae**2)*.011),Ce=d?zf(-((ne.z-21)**2)*.0019):0,pe=Xl((d?39:77)+ue*(d?19:5)+Ce*21+Kn(J*245.3)*1.35),re="rgb("+pe+","+(pe+(d?3:0))+","+(pe+(h.rain?17:d?12:4))+")";if(l){let we=Kn((J+184)*.351)*1.8,Re=Rr(h.rain?33:38,59,Ce),Oe=Xl((d?Re:h.rain?68:79)+ue*(d?7:0)+we);ae.surface="rgb("+Oe+","+(Oe+5)+","+(Oe+(d?18:13))+")",j.surface&&ne.z<34?(re=c.createLinearGradient(ne.x,ne.y,ne.x,j.q.y),re.addColorStop(0,ae.surface),re.addColorStop(1,j.surface)):re=ae.surface}P(fe.x,fe.y-1,fe.x-7*_e,fe.y+3.6*_e,j.l.x-7*j.k,j.l.y+3.6*j.k,j.l.x,j.l.y-1,R),P(Q.x,Q.y-1,Q.x+7*_e,Q.y+3.6*_e,j.b.x+7*j.k,j.b.y+3.6*j.k,j.b.x,j.b.y-1,R),P(fe.x,fe.y+.65,Q.x,Q.y+.65,j.b.x,j.b.y-.7,j.l.x,j.l.y-.7,re),l&&ne.z<62&&fe.z>.3&&Q.z>.3&&j.b.z>.3&&j.l.z>.3&&d&&J%40===0&&ee.push({x:fe.x+1.67*fe.k,y:fe.y,h:fe.k,z:fe.z}),this.road&&ne.z<48&&(c.globalAlpha=l?h.rain?.245:.2:h.rain?.13:.14,P(fe.x,fe.y,Q.x,Q.y,j.b.x,j.b.y,j.l.x,j.l.y,this.road),c.globalAlpha=1);let k=d?"#c5d2dc":"#e4e1d9";l&&ne.z<50&&(k=d?"#e9f1ff":"#fff9dd");for(let we of["l","b"]){let Re=ae[we],Oe=j[we],Ue=we==="l"?1:-1,Ye=Ue*.132,We=Ue*.248,U=Re.k,I=Oe.k;P(Re.x+U*Ye,Re.y+.25,Re.x+U*We,Re.y+.25,Oe.x+I*We,Oe.y-.25,Oe.x+I*Ye,Oe.y-.25,k),l&&J%6===0&&ne.z<40&&w(Re.x+Ue*U*.35-.049*U,Re.y-.027*U,.1*U,Rs(1,.046*U),we==="l"?"#ff945d":"#fff0ad")}if(Yl(te.k)>.006)for(let we of[-.11,.11])P(ne.x+_e*(we-.057),ne.y+.3,ne.x+_e*(we+.057),ne.y+.3,j.q.x+j.k*(we+.057),j.q.y-.3,j.q.x+j.k*(we-.057),j.q.y-.3,k);else J%6===0&&P(ne.x-.07*_e,ne.y,ne.x+.07*_e,ne.y,j.q.x+.07*j.k,j.q.y,j.q.x-.07*j.k,j.q.y,k);if(l&&J%6===0&&ne.z<40&&w(ne.x-_e*.031,ne.y-_e*.008,_e*.062,Rs(1,_e*.026),"#ffe791"),J===0||J===f.length)for(let we=0;we<24;we++){let Re=we/24,Oe=(we+1)/24,Ue=(We,U)=>Rr(We.l.x,We.b.x,U),Ye=(We,U)=>Rr(We.l.y,We.b.y,U);P(Ue(ae,Re),Ye(ae,Re),Ue(ae,Oe),Ye(ae,Oe),Ue(j,Oe),Ye(j,Oe),Ue(j,Re),Ye(j,Re),we%2?"#17191e":"#ddd")}ne.z>65&&(c.globalAlpha=tr(.75,(ne.z-65)*.006),P(fe.x,fe.y+.5,Q.x,Q.y+.5,j.b.x,j.b.y-.5,j.l.x,j.l.y-.5,B),c.globalAlpha=1),V.push({...ae,j})}W=ae}if(l){c.save(),c.beginPath();let J=V.filter(te=>te.q.z<58&&te.l.z>.35&&te.b.z>.35);if(J.length){c.moveTo(J[0].l.x,J[0].l.y);for(let ne of J)c.lineTo(ne.l.x,ne.l.y);for(let ne=J.length-1;ne>=0;ne--)c.lineTo(J[ne].b.x,J[ne].b.y);c.closePath(),c.clip();let te=c.createLinearGradient(0,0,s,0);if(te.addColorStop(0,"#02050865"),te.addColorStop(.22,"#adcbef1a"),te.addColorStop(.38,"#080b0b25"),te.addColorStop(.54,h.rain?"#a3cbeb1e":"#a3cbeb0c"),te.addColorStop(.69,"#080b0b20"),te.addColorStop(.82,"#a3cbeb11"),te.addColorStop(1,"#02050860"),w(0,0,s,r,te),c.globalCompositeOperation="screen",d){c.save(),c.translate(s*.5,r*.557),c.scale(1,.39),c.globalAlpha=.2;for(let ne of[-1,1])Zl(c,ne*.178*r,0,r*.68,"168,198,255");c.restore();for(let ne of ee)ne.z<3||ne.x<-.25*s||ne.x>s*1.25||(c.globalAlpha=h.rain?.89:.18,Xm(c,ne.x,ne.y-ne.h*1.6,ne.h*11.8,ne.h*14.4))}}c.restore()}for(let J of i){if(J.hide)continue;let te=er(f,J.s,J.x),ne=N(te);if(ne.z<1.15||ne.z>170||o*(J.s-e.s)<0||Yl(J.s-e.s)>170)continue;let De=kf((e.x-te.x)*wo(te.d)+(e.z-te.z)*Kn(te.d),-(e.x-te.x)*Kn(te.d)+(e.z-te.z)*wo(te.d))+(J.yaw||0);V.push({actor:J,q:ne,yaw:De})}V.sort((J,te)=>te.q.z-J.q.z);for(let J of V){let{actor:te,q:ne,l:De,b:fe,s:Q,k:_e,a:ae,j}=J;if(te){if(c.globalAlpha=1,h.rain){if(l&&d){c.save(),c.globalAlpha=te.brake>.28?.8:.37,c.globalCompositeOperation="screen";for(let Ae of[-1,1])Xm(c,ne.x+ne.k*Ae*.54,ne.y,ne.k*1.31,ne.k*2.13,!0);c.restore()}c.save(),c.translate(0,2*ne.y),c.scale(1,-1),c.globalAlpha=.18,qm(c,te.model,ne.x,ne.y,ne.k,J.yaw),c.restore()}l&&(c.save(),c.translate(ne.x,ne.y),c.scale(1,.12),Zl(c,0,0,ne.k*1.85,"0,1,3"),c.restore()),qm(c,te.model,ne.x,ne.y,ne.k,J.yaw,te.brake>.28,d);continue}c.globalAlpha=Pr((180-ne.z)*.018,.02,1);for(let Ae of[-1,1]){let ue=Ae===-1?De:fe,Ce=Ae===-1?j.l:j.b;if(ue.z<.45&&!l||Ce.z<.45)continue;let{x:pe,y:re}=ue,k=ue.k,we=(h.reverse?-1:1)*(h.route===1||h.route===4?-1:1)*o===Ae||Kn((Q+90)*.026)>.25;if((pe<-11*k||pe>s+11*k)&&(!l||Ce.x<0||Ce.x>s))continue;if(we&&P(pe,re,pe+Ae*k*8,re-k*(4+Kn(Q*.4)),Ce.x+Ae*Ce.k*8,Ce.y-Ce.k*(4+Kn(j.s*.4)),Ce.x,Ce.y,d?"#0b1720":"#223530"),p&&Q%4===0&&(we||Kn(Q*.079)>.49)){let Ye=Kn(Q*6.2+Ae*31),We=(8.9+2.1*Ye)*k,U=re-We*.92,I=Kn(Q*27.5)>.15?1:0;c.drawImage(p,360*I+2,2,356,356,pe+Ae*(.47*We+k*.46)-We*.5,U,We,We),ne.z<74&&c.drawImage(p,362,362,356,356,pe+Ae*2.22*k-2.15*k,re-k*2.12,4.3*k,2.4*k)}l&&P(pe,re-.1*k,Ce.x,Ce.y-.1*Ce.k,Ce.x+Ae*2.4*Ce.k,Ce.y+Ce.k*.33,pe+Ae*2.4*k,re+.33*k,d?"#091016":"#283034"),Q%4===0&&(w(pe-.08*k,re-.84*k,.16*k,.84*k,d?"#47515d":"#838581"),l&&w(pe-.03*k,re-.84*k,.095*k,.84*k,d?"#1f2b35":"#464745"));let Re=Ce.x,Oe=Ce.y*1,Ue=Ce.k;if(P(pe,re-.53*k,Re,Oe-.53*Ue,Re,Oe-.82*Ue,pe,re-.82*k,d?"#526579":"#9ca5af"),F(pe,re-.8*k,Re,Oe-.8*Ue,.065*k,d?"#a6b1bc":"#e3e8ef"),F(pe,re-.62*k,Re,Oe-.62*Ue,.052*k,"#2a3340"),l&&ne.z<55&&(P(pe,re-.727*k,Re,Oe-.727*Ue,Re,Oe-.792*Ue,pe,re-.792*k,d?"#8897ac":"#c1cecd"),F(pe,re-.55*k,Re,Oe-.55*Ue,.046*k,d?"#94aab4":"#d9e4e0"),Q%4===0&&(w(pe-.082*k,re-.78*k,k*.164,.194*k,"#00040b39"),w(pe-.019*k,re-.687*k,k*.038,k*.049,d?"#d8e5ee":"#f0f4ed")),Q%8===0&&d&&(c.save(),c.globalCompositeOperation="lighter",Zl(c,pe,re-.86*k,.26*k,Ae<0?"255,72,18":"255,193,101"),c.restore())),Q%8===0&&w(pe-.055*k,re-.91*k,.115*k,.13*k,Ae<0?"#ffa095":"#ffdf90"),Q%12===0&&ae.k*o*Ae<-.007){w(pe-k*.055,re-k*1.47,k*.11,k*.7,"#82909d"),w(pe-.49*k,re-k*2.03,k*.98,k,"#10151e");let Ye=pe+Ae*.22*k,We=pe-Ae*.22*k;F(Ye,re-k*1.91,We,re-k*1.54,k*.18,"#fff8db"),F(We,re-k*1.54,Ye,re-1.16*k,k*.18,"#fff8db")}if(Q%40===0&&Ae*o===-1){let Ye=re-6*k,We=pe-Ae*1.67*k;F(pe+Ae*k*.22,re,pe+Ae*k*.22,Ye,.108*k,"#677687"),F(pe+Ae*k*.22,Ye,We,Ye-.44*k,.105*k,"#868e92"),d&&(l&&(c.save(),c.globalCompositeOperation="screen",c.globalAlpha*=.25,P(We-.18*k,Ye-.46*k,We+.18*k,Ye-.46*k,We+2.92*k,re,We-2.65*k,re,"#ffdfa429"),c.restore()),Zl(c,We,Ye-.42*k,k*2.9,"255,197,99"),w(We-.33*k,Ye-.45*k,k*.65,k*.12,"#fff3c9"))}}if(Q===f.length||Q===0){let Ae=Yl(fe.x-De.x),ue=ne.y-4.95*_e;F(De.x,De.y,De.x,ue,.18*_e,"#bec6cf"),F(fe.x,fe.y,fe.x,ue,.18*_e,"#bec6cf"),w(De.x,ue,Ae,1.1*_e,"#161c23"),w(De.x,ue,Ae,.12*_e,"#f32b21"),w(De.x,ue+_e,Ae,.1*_e,"#f32b21"),c.textAlign="center",c.fillStyle="white",c.font="italic bold "+Rs(2,_e*.93)+"px sans-serif",c.fillText(Q?"FINISH":"START",(fe.x+De.x)/2,ue+_e*.9)}}c.globalAlpha=1;let se=c.createLinearGradient(0,0,0,r);if(se.addColorStop(0,"#0407173f"),se.addColorStop(.55,"#07092100"),se.addColorStop(1,"#05091d38"),w(0,0,s,r,se),l){let J=c.createRadialGradient(s*.48,r*.47,r*.16,s*.48,r*.48,s*.63);J.addColorStop(0,"#0f112100"),J.addColorStop(.45,"#10172210"),J.addColorStop(1,"#02051285"),w(0,0,s,r,J)}}};(function(){"use strict";let n=Math.PI*2,e=Math.sin,t=Math.exp,i=(b,_=0,y=1)=>Math.max(_,Math.min(y,b)),s,r=!1,o="menu",a,l=!1,c=()=>typeof document<"u"&&document.hidden,f=12801,h=()=>(f=Math.imul(f,1664525)+1013904223|0)/2147483648;function*d(){function _(V,ee,z=1){let se=Math.round(V*16e3),J=s?s.createBuffer(z,se,16e3):new AudioBuffer({length:se,numberOfChannels:z,sampleRate:16e3});for(let te=0;te<z;te++)ee(J.getChannelData(te),te);return J}function y(V,ee){return _(V,z=>{for(let se=0;se<z.length;se++)z[se]=ee(se/16e3,se)*Math.min(1,(z.length-se-1)/80)})}let D=_(3.2,V=>{let ee=0,z=0,se=0;for(let J=0;J<V.length;J++){let te=h();ee+=.029*(te-ee),z+=.35*(te-z),se+=.69*(te-se),V[J]=(ee*1.84+z*.44+se*.13)*(.9+.1*e(n*J/V.length))}for(let J=0;J<132;J++){let te=Math.floor((h()*.5+.5)*V.length),ne=n*(2400+1670*h())/16e3,De=.21*(1+h()),fe=0;for(let Q=0;Q<490;Q++)fe+=.4*(h()-fe),V[(te+Q)%V.length]+=De*(fe+.39*e(ne*Q-.003*Q*Q)),De*=.99}},2);yield;let N=_(1.8,V=>{for(let ee=0;ee<V.length;ee++)V[ee]=h()},2);yield;let w=y(2.4,V=>{let ee=n*261.6256*V+.035*e(32*V);return(.63*e(ee+.75*t(-5*V)*e(2.01*ee))+.26*e(ee*1.004)+.1*e(2.002*ee))*t(-1.81*V)*(1-t(-350*V))});yield;let F=_(3.4,(V,ee)=>{let z=ee?.997:1.003;for(let se=0;se<V.length;se++){let J=se/16e3,te=J*n*261.6256,ne=te*z+.22*e(4.2*J+ee);V[se]=(.39*e(te)+.34*e(ne)+.14*e(2*ne)+.083*e(3*te)+.048*e(4*ne)+.031*e(5*te))*(1-t(-12*J))*t(-.23*J)}},2);yield;let P=y(1.6,V=>{let ee=n*65.4064*V+.13*(1-t(-210*V));return(.71*e(ee)+.26*e(2*ee)+(.21*e(3*ee)+.14*e(4*ee)+.08*e(6*ee))*t(-8*V))*t(-1.5*V)}),L=y(.47,V=>.95*e(n*(53*V+1.16*(1-t(-64*V))))*t(-10*V)+.2*h()*t(-240*V)),C=y(.36,V=>{let ee=t(-19*(V<.031?V%.011:V-.025));return .45*e(n*(178*V+.42*(1-t(-90*V))))*t(-23*V)+h()*(.41*ee+.17*t(-9*V))}),S=0,R=y(.34,V=>{let ee=h(),z=ee-S;return S=ee,(z*.51+.11*e(28700*V)+.09*e(36100*V))*t(-16*V)});yield;let B=y(.091,V=>(.28*h()+.62*e(8e3*V)+.43*e(4200*V))*t(-91*V)),W=y(.68,V=>{let ee=e(911*V)+.41*e(2431*V)+.18*e(5170*V);return .47*h()*t(-9*V)+.58*e(296*V+2*e(74*V))*t(-8*V)+.21*ee*t(-12*V)+h()*.32*t(-34*(V%.036))*t(-6*V)});return{rain:D,hiss:N,key:w,pad:F,bass:P,kick:L,snap:C,hat:R,tap:B,impact:W}}let m=d(),p;function v(){if(!(p||c()))try{p=m.next().value,p||window.requestIdleCallback(v)}catch{m=d()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(v);function g(){let b=s;for(;!p;){let ze=m.next();if(ze.done&&!ze.value)throw Error("Audio initialization failed");p=ze.value}let{rain:_,hiss:y,key:D,pad:N,bass:w,kick:F,snap:P,hat:L,tap:C,impact:S}=p;function R(ze,qe){return ze.connect(qe),ze}function B(ze,qe=1){let $e=R(b.createGain(),ze);return $e.gain.value=qe,$e}function W(ze,qe){if(!b.createStereoPanner)return ze;let $e=R(b.createStereoPanner(),ze);return $e.pan.value=qe,$e}function V(ze,qe,$e,ft=.7){let ct=R(b.createBiquadFilter(),ze);return ct.type=qe,ct.frequency.value=$e,ct.Q.value=ft,ct}function ee(ze,qe,$e,ft=b.currentTime){ze.setTargetAtTime(qe,ft,$e)}function z(ze,qe,$e=.1){ee(ze.gain,qe,$e)}let se=B(b.destination,0),J=R(b.createDynamicsCompressor(),se);J.threshold.value=-9,J.ratio.value=5,J.knee.value=8,J.attack.value=.004,J.release.value=.17;let te=V(J,"highpass",29),ne=B(te),De=B(te,0),fe=B(te),Q=B(fe,0),_e=B(Q),ae=B(Q),j=B(Q),Ae=B(te,0);function ue(ze,qe,$e=0){let ft=B(qe,$e),ct=R(b.createBufferSource(),ft);return ct.buffer=ze,ct.loop=!0,ct.start(0,Math.random()*ze.duration),{amp:ft,speed:ct.playbackRate,src:ct}}function Ce(ze,qe,$e,ft,ct=1,gt=0,Dt=.002,Y=.07){let Ee=B(qe,0),Ne=R(b.createBufferSource(),Ee);Ne.buffer=ze,Ne.playbackRate.value=ct;let Ve=Ee.gain,Ie=ze.duration/ct;return Ve.setValueAtTime(0,$e),Ve.linearRampToValueAtTime(ft,$e+Dt),Ne.start($e),gt&&gt+Y<Ie&&(Ve.setValueAtTime(ft,$e+gt),Ve.linearRampToValueAtTime(0,$e+gt+Y),Ne.stop($e+gt+Y+.01)),Ne}ue(_,De,1);let pe=[[[1,.84,.95,.87,.99,.88],[.32,.27,.13,.08],142,754,7250,1.03,!0],[[1,.9,.94,.98,.85,.95],[.22,.48,.2,.16],169,922,7820,.88,!1],[[1,.8,.91,.83,.99,.84],[.41,.32,.13,.24],123,824,7650,1.08,!0],[[1,.74,.95,.89],[.32,.48,.16,.17],187,1050,6860,1.01,!1],[[1,.84,.99,.78,.91,.74],[.47,.13,.12,.14],105,641,6550,1.17,!0],[[1,.86,.99,.79],[.23,.53,.34,.18],191,1200,7800,.91,!1],[[1,.91,.95,.93],[.12,.79,.18,.66],239,1490,8470,.81,!0],[[1,.67,.87,.57],[.68,.19,.38,.12],119,733,7080,1.14,!0],[[1,.81,.99,.9],[.41,.47,.13,.32],147,953,7530,.94,!1],[[1,.94,.97,.9],[.2,.34,.62,.4],226,1340,8310,.83,!1]],re=new Map;function k(ze){if(re.has(ze))return re.get(ze);let[qe,$e]=pe[ze],ft=ze===6,ct=ze===7,gt=b.createBuffer(1,12800,16e3),Dt=gt.getChannelData(0),Y=24*qe.length,Ee=Dt.length/Y,Ne=1121+ze,Ve=0,Ie=0,Ke=()=>(Ne=Math.imul(Ne,1664525)+1013904223|0)/2147483648;for(let tt=0;tt<Y;tt++){let ht=qe[tt%qe.length]*(1+Ke()*(ft?.035:.09)),Mt=ct&&tt%2?.108:0,Ct=Math.floor(Ee*(tt+.065+Mt+Ke()*(ft?.013:.04)));for(let yt=0;yt<Ee*2;yt++){let kt=yt/Ee;Dt[(Ct+yt)%Dt.length]+=ht*((1.53*e(5.9*kt)+.48*e(14*kt)+.24*e(33*kt)+.3*Ke())*t(-3.5*kt)-.37*e(3*kt)*t(-1.84*kt))}}for(let tt=0;tt<Dt.length;tt++){let ht=n*tt/Ee,Mt=ft?.63*e(ht/6):.13*e(ht/qe.length),Ct=Dt[tt]+$e[0]*e(ht/2)+$e[1]*e(ht*2+Mt)+$e[2]*e(ht*3+.47)+$e[3]*e(ht*4-.52+Mt)+.085*e(ht*7+.37*e(ht/2));Dt[tt]=Math.tanh(1.24*Ct),Ve+=Dt[tt]}Ve/=Dt.length;for(let tt=0;tt<Dt.length;tt++)Ie+=(Dt[tt]-Ve)**2;let at=.55/Math.sqrt(Ie/Dt.length);for(let tt=0;tt<Dt.length;tt++)Dt[tt]=(Dt[tt]-Ve)*at;return re.size===3&&re.delete(re.keys().next().value),re.set(ze,gt),gt}function we(ze,qe,$e){let[,,ft,ct,gt,Dt,Y]=pe[ze],Ee=qe?.engine===1,Ne=qe?.engine===2||!Ee&&Y,Ve=V($e,"peaking",ft,1.5);Ve.gain.value=3;let Ie=V(Ve,"peaking",ct,1.27);Ie.gain.value=Ee||ze===9?5:3.6;let Ke=V(Ie,"lowpass",400,.87),at=ue(k(ze),Ke),tt=V(W($e,.23),"bandpass",540,1.42),ht=ue(y,tt),Mt=Ne&&V(W($e,-.24),"bandpass",1800,8),Ct=Ne&&ue(y,Mt),yt=Ne?[at,ht,Ct]:[at,ht];function kt(xn,tn,Ft,Tt=.038){let un=i(xn/8500),qt=ze===9||Ee?i((un-.63)*13):0,Ai=.004*e(Ft*31)+.002*e(Ft*47)+.013*(1-un)*e(Ft*12);ee(at.speed,xn/3600*(1+Ai),Tt,Ft),ee(at.amp.gain,.103+tn*.082+un*.027+.026*qt*tn,.043,Ft),ee(Ke.frequency,231+ct*.156+un*820+tn*(455+un*ct*1.82+qt*540),.054,Ft),ee(tt.frequency,ct*(.4+.71*un)+qt*210,.079,Ft),ee(ht.amp.gain,.035+tn*(.15+.07*un+.15*qt),.061,Ft),Ne&&(ee(Mt.frequency,830+un*2080,.15,Ft),ee(Ct.amp.gain,un*tn*(qe?.engine===2?.35:.245),.09,Ft))}return{set:kt,stop:xn=>{for(let tn of yt)tn.src.stop(xn)},boost:Ne,red:Ee?Math.min(8500,gt+410):gt,spool:Ee?Dt*.9:Dt}}function Re(ze){return Number.isInteger(ze)&&pe[ze]?ze:0}let Oe=null;function Ue(){if(!Oe)return;let{gate:ze,voice:qe,tails:$e,until:ft}=Oe,ct=b.currentTime;if(Oe=null,ct<ft){ze.gain.cancelScheduledValues(ct),ee(ze.gain,0,.006,ct),qe.stop(ct+.033);for(let gt of $e)gt.stop(ct+.033);fe.gain.cancelScheduledValues(ct),ee(fe.gain,1,.1,ct)}}function Ye(ze,qe){if(r||c()||o==="race")return!1;Ue(),ze=Re(ze);let $e=B(te,0),ft=we(ze,qe,$e),ct=[],gt=b.currentTime+.004,Dt=ft.red,Y=ft.spool;ee(fe.gain,.29,.078,gt),ee($e.gain,1.09,.021,gt);let Ee=[[1010,0,0,.008],[.64*Dt,1,.093,.104*Y],[.33*Dt,.06,.279,.152*Y],[Dt,1,.434,.159*Y],[.968*Dt,.79,.83,.064*Y],[.48*Dt,0,.976,.212*Y],[965,0,1.28,.208*Y]];for(let[Ne,Ve,Ie,Ke]of Ee)ft.set(Ne,Ve,gt+Ie,Ke);if(ft.boost){let Ne=V(W($e,-.2),"bandpass",1330,1.16);ct.push(Ce(y,Ne,gt+.982,.25,.88,.06,.018,.235))}return(ze===6||ze===7)&&ct.push(Ce(S,$e,gt+1.14,.085,2.13,.014,.001,.05)),ee($e.gain,0,.069,gt+1.602),ft.stop(gt+2),ee(fe.gain,1,.22,gt+1.54),Oe={gate:$e,voice:ft,tails:ct,until:gt+2,t:gt,automation:Ee},!0}let We=V(Ae,"lowpass",170),U=ue(y,We),I=V(Ae,"bandpass",950,11),me=ue(y,I),ve=V(Ae,"bandpass",720,1.9),Se=ue(y,ve),Pe=V(ne,"bandpass",1040,1.12),Xe=W(Ae,-.55),ke=V(Xe,"lowpass",680),He=null,Qe=-1,Be=null,Je=-1,et=-1,je=-1,M=1/0,H=!1,$=0,ce=-1;function O(ze){let qe=b.currentTime,$e=qe-je;if($e<.023||o!=="race"||r||c())return;je=qe;let ft=i((+ze.speed||0)/185),ct=i(+ze.rpm||0,850,8500),gt=i(+ze.throttle||0),Dt=i(+ze.brake||0),Y=ct/8500,Ee=i(+ze.slip||0)*i(ft*5);H!==!!ze.rain&&(H=!!ze.rain,z(De,H?.143:0,.3));let Ne=Re(ze.car),Ve=ze.tune?.engine||0;if((Be===null||Je!==Ne||Ve!==et)&&(Be&&Be.stop(qe),Je=Ne,et=Ve,Be=we(Ne,ze.tune,Ae)),Be.boost&&$>.68&&gt<.26&&Y>.54&&qe-ce>.45&&(Ce(y,Pe,qe,.16*Y,.84,.053,.018,.19),(Ne===6||Ne===7)&&Y>.7&&Ce(S,Ae,qe+.112,.097*Y,2.13,.014,.001,.05),ce=qe),$=gt,Be.set(ct,gt,qe),ee(We.frequency,90+280*ft+(H?130:0),.145),z(U.amp,ft*(H?.65:.56),.15),ee(I.frequency,750+370*ft+160*Ee+55*e(qe*17)+20*e(qe*31),.045),z(me.amp,Ee*(H?.54:.99),.052),z(Se.amp,(.32*Ee+.13*ft*Dt)*(H?1.25:1),.058),ze.rival==null||!Number.isFinite(ze.rival))He&&z(He.amp,0,.14),M=1/0;else{let Ie=Re(ze.rivalId);Qe!==Ie&&(He&&He.src.stop(qe),Qe=Ie,He=ue(k(Qe),ke));let Ke=ze.rival,at=Math.abs(Ke),tt=$e<.3&&isFinite(M)?i((Ke-M)/$e,-27,27):0,ht=i(ft+tt*.0195),Mt=i(1050+ht*13300,950,5e3)+ht*4%1*1920;ee(He.speed,Mt/3600*(1-Math.sign(Ke)*tt/320),.115),z(He.amp,.133/(1+(at/14)**1.5),.075),Xe.pan&&ee(Xe.pan,-.64/(1+at/14),.09),ee(ke.frequency,520+1450/(1+at/10),.14),M=Ke}}let be=15/94,K=(ze,qe=60)=>2**((ze-qe)/12),he=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],xe=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],ie=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],x=W(ae,.1),A=W(Q,.62),T=W(Q,-.62),E=R(b.createDelay(1),B(T,.3));E.delayTime.value=be*3;let X=R(b.createDelay(1),B(A,.17));X.delayTime.value=be*3,ae.connect(E),E.connect(X);let q=W(_e,.29),G=W(j,-.25),Z=W(_e,-.08);function le(ze,qe){let $e=ze%16,ft=Math.floor(ze/16)%32,ct=ft>>3,gt=he[xe[ct][ft%8]],Dt=ct===2,Y=ft<2||ft===31;if($e===0)for(let Ne=1;Ne<5;Ne++)Ce(N,j,qe+.02*Ne,.063,K(gt[Ne]),be*14,.13,.62);if($e===0||!Y&&!Dt&&($e===6||$e===10||$e===14)||Dt&&$e===10){let Ne=$e===14?12:$e===6&&ft%2?7:0;Ce(w,_e,qe,.162,K(gt[0]+Ne,36),be*($e===0?4.5:$e===14?1:2.6),.007,.095)}let Ee=ie[ct===1?8+ft%8:ct===2?8+(ft+2)%8:ft%8];for(let[Ne,Ve,Ie]of Ee)if($e===Ne&&(!Dt||Ie>=5)){let Ke=Dt?gt[3]+12:Ve;Ce(D,x,qe,.137+(Ie>4?.043:0),K(Ke),be*Ie,.008,.22),ct===3&&Ie>4&&Ce(D,ae,qe+.017,.064,K(Ke-12),be*Ie,.022,.22)}if(!Y&&($e%4===2||ft%4===3&&$e===13)){let Ne=gt[[2,3,1,4][$e>>2]]+($e===6||$e===14?12:0);Ce(D,G,qe,.049,K(Ne),.19,.009,.15)}Y||(($e===0||$e===8||!Dt&&((ft%2?$e===7:$e===10)||ft%4===3&&$e===14))&&Ce(F,_e,qe,Dt?.16:.26),($e===4||$e===12)&&(!Dt||$e===12)&&Ce(P,Z,qe,.19),($e%2===0||!Dt&&$e===15&&ft%2)&&(!Dt||$e%4===2)&&Ce(L,q,qe+.013*($e%4===2),$e%4===2?.062:.036,1+h()*.04,$e===14?.18:.041,.001,.025))}let Te=0,de=0,Me;function oe(){if(b.state!=="running"||r||c())return;let ze=b.currentTime;for(de<ze&&(de=ze+.025);de<ze+.24;)le(Te++,de),de+=be}function ge(ze){if(r||c())return;let qe=b.currentTime+.002;switch(ze){case"tap":Ce(C,ne,qe,.138,1+.04*h());break;case"go":Ce(y,Pe,qe,.32,.74,.16,.134,.29),Ce(F,ne,qe+.095,.29,.8),Ce(D,ne,qe+.113,.12,K(62));break;case"tick":Ce(C,ne,qe,.17,.72),Ce(D,ne,qe,.255,K(69),.085,.004,.082);break;case"start":Ce(D,ne,qe,.21,K(81),.24,.004,.27),Ce(D,ne,qe,.154,K(74),.2,.004,.27),Ce(F,ne,qe,.32);break;case"shift":Ce(S,ne,qe,.119,1.82,.05,.001,.07),Ce(y,Pe,qe,Be?.boost?.23:.079,.91,.046,.016,.14);break;case"hit":Ce(S,ne,qe,.58,.87+.09*h()),Ce(S,ne,qe+.094,.2,1.21),Ce(F,ne,qe,.36,.7);break;case"win":case"loss":{let $e=ze==="win";Ce(F,ne,qe,.29,.8),Ce(y,Pe,qe,.12,.72,.37,.21,.63),($e?[62,65,69,72,74,81]:[69,65,64,57]).forEach((ft,ct)=>{Ce(D,ne,qe+ct*($e?.096:.155),.253,K(ft))});break}}}function Fe(){let ze=!r&&!c(),qe=o==="story",$e=o==="race",ft=o==="pause";if((!ze||o!=="garage")&&Ue(),z(se,ze?.9:0,.018),z(Q,ft?.22:$e?.31:qe?.55:.97,.23),z(_e,qe?.26:$e?1.4:.92,.19),z(ae,qe?.68:$e?.48:1,.22),z(Ae,$e?1:0,.065),z(De,$e?H?.143:0:ft?.039:qe?.088:.066,.33),!$e&&je>=0){M=1/0,je=-1,$=0,H=!1,Be&&Be.set(925,0,b.currentTime,.054);for(let ct of[He,U,me,Se])ct&&z(ct.amp,0,.06)}ze&&!Me&&(oe(),Me=setInterval(oe,75)),!ze&&Me&&(clearInterval(Me),Me=0)}function Ze(){if(!Oe||b.currentTime>=Oe.until)return 0;let{t:ze,automation:qe}=Oe,$e=b.currentTime-ze,ft=940;for(let ct=0;ct<qe.length;ct++){let[gt,,Dt,Y]=qe[ct];if($e<Dt)break;let Ee=Math.min($e,qe[ct+1]?.[2]??$e);ft=gt+(ft-gt)*Math.exp(-(Ee-Dt)/Y)}return ft}return{drive:O,fx:ge,update:Fe,rev:Ye,stopRev:Ue,previewRpm:Ze}}function u(){if(!(l||c()))try{if(!s){let b=window.AudioContext||window.webkitAudioContext;if(!b){l=!0;return}s=new b({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),a||(a=g(),a.update())}catch{l=!0}}window.Sound={unlock:u,mute(b){r=!!b,a&&a.update()},scene(b){o!==b&&(o=b,a&&a.update())},rev(b,_){return r||c()?!1:(u(),a?a.rev(b,_):!1)},stopRev(){a&&a.stopRev()},previewRpm(){return a?.previewRpm()||0},fx(b){a&&a.fx(b)},drive(b){a&&a.drive(b)}},document.addEventListener("visibilitychange",()=>{a&&(!c()&&!r&&u(),a.update())})})();var{sin:pi,cos:Jl,atan2:$l,hypot:L_,abs:Ed,PI:Ps,min:La,max:ir}=Math,$m=n=>ir(0,La(1,n)),Vf=(n,e,t)=>n+(e-n)*t,Km=n=>n*n*(3-2*n),nr=(n,e,t)=>Km($m((t-n)/(e-n)));function D_(n){let e=Hr(n.route,n.reverse),t=e.points,i=204,s=t.length-1,r=s-150,o=t[i],a=t[r],l=m=>$l(t[m+1].x-t[m-1].x,t[m-1].z-t[m+1].z),c=l(i)-l(r),f=Jl(c),h=pi(c),d=t.slice(r+1).map(m=>({...m,x:o.x+f*(m.x-a.x)-h*(m.z-a.z),z:o.z+h*(m.x-a.x)+f*(m.z-a.z),y:o.y+m.y-a.y}));return{length:(i+d.length)*2,points:t.slice(0,i+1).concat(d)}}function U_(n){let e=new sn(1,1),t=()=>new hn({transparent:!0,blending:vi,depthWrite:!1,uniforms:{tint:{value:new ye}},vertexShader:`
    varying vec2 v;
    void main(){
      v=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 v;uniform vec3 tint;
    void main(){
      vec2 q=abs(v);float r=length(q*vec2(4.6,1.));
      float halo=exp(-r*r*5.6)*.58+exp(-r*3.)*.16;
      float line=exp(-q.y*45.-q.x*4.)+.12*exp(-q.y*10.-q.x*3.);
      gl_FragColor=vec4(tint*(halo+line),1.);
    }`}),i=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let o=new At(e,r);return o.renderOrder=4,n.add(o),o})}),s=new ye;return(r,o,a,l,c,f)=>{let h=i[o];s.copy(a.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let d=s.z<0,m=Ed(s.z)/ir(.01,s.length()),p=nr(.18,.94,m),v=(l?.34:1)*(d?.71:.36+.44*c)*p*(.78+.26*f),g=h[0].material.uniforms.tint.value;d?g.set(.57,.8,1):g.set(1,.075,.023),g.multiplyScalar(v);for(let u=0;u<2;u++){let b=h[u];b.visible=r.visible&&v>.008,b.visible&&(b.position.set((u?1:-1)*(d?.58:.56),d?.485:.663,d?-2.242:2.284),b.position.applyMatrix4(r.matrixWorld),b.quaternion.copy(a.quaternion),b.scale.set(d?4.8:4.1,d?1.02:.95,1))}}}function N_(n){let e=new Bt,t=160,i=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<t;f++)i.set([o(),o(),o()],f*3),s.set([o(),f&1?1:-1],f*2);e.setAttribute("position",new mn(i,3)),e.setAttribute("trail",new mn(s,2));let a=()=>{let f=new hn({transparent:!0,depthWrite:!1,blending:vi,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
     attribute vec2 trail;uniform float clock,amount,distance,H;
     varying float alpha;
     void main(){
       float t=fract(position.x+clock*(.83+position.y*.53));
       float width=.095+t*(.5+position.z*.6);
       vec3 p=vec3(trail.y*(.812+width*(position.y-.29)),.08+width*(position.z+.15),1.45+t*distance+trail.x*.23);
       vec4 v=modelViewMatrix*vec4(p,1.);
       gl_Position=projectionMatrix*v;
       gl_PointSize=clamp((.22+width*.62)*H/max(1.,-v.z),1.,106.);
       alpha=amount*(1.-t)*(1.-t)*smoothstep(.0,.15,t)*(.55+trail.x*.9)*smoothstep(.38,1.3,-v.z);
     }`,fragmentShader:`
     varying float alpha;
     void main(){vec2 d=gl_PointCoord*2.-1.;gl_FragColor=vec4(.61,.72,.92,alpha*max(.0,1.-dot(d,d))*.12);}
     `}),h=new ml(e,f);return h.frustumCulled=!1,h.renderOrder=1,n.add(h),h},l=[a(),a()],c=(f,h,d,m,p,v,g)=>{let u=l[h],b=u.material.uniforms;b.amount.value=p*La(v/68,1)*.39+g*.54,u.visible=f.visible&&b.amount.value>.005,u.visible&&(u.position.copy(f.position),u.quaternion.copy(f.quaternion),b.clock.value=d,b.distance.value=1.7+v*.045,b.H.value=m)};return c.dispose=()=>{e.dispose();for(let f of l)f.removeFromParent(),f.material.dispose()},c}function jm(n,e){let t={...e,car:0,tune:0,ai:1},i=D_(t),s=yc(i,t),{p:r,bot:o}=s;n.setup(i,t,s);let{scene:a,player:l,rival:c}=n,f=U_(a),h=N_(a),d=new ye,m=new ye,p=(P,L,C,S)=>{let R=ir(0,La(i.points.length-2,Math.floor(L*.5))),B=i.points[R],W=i.points[R+1],V=L*.5-R,ee=Vf(B.dir,W.dir,V);P.set(Vf(B.x,W.x,V)+Jl(ee)*C,Vf(B.y,W.y,V)+S,Vf(B.z,W.z,V)+pi(ee)*C)},v="",g=0,u=0,b=!1,_=P=>i.points[ir(0,La(i.points.length-1,Math.round(P/2)))],y=160,D=0;for(let P=160;P<=294;P+=2){let L=Ed(_(P).k)*(1-Ed(P-215)*.001);L>D&&(y=P,D=L)}let N=Math.sign(_(y).k)||1,w=(P,L)=>{for(let C of P.children)C.position.y===.338&&(C.rotation.x=-L/.338)};function F(P,L,C){if(b||n.scene!==a)return;let S=$m(C??L/3),R=Km(S),B=L||0,W=v!==P||B<g,V=0,ee=-1.58,z=0,se=1.58,J=0,te=0,ne=44,De=0,fe=0,Q=0,_e=0,ae=!0,j,Ae,ue,Ce,pe,re;switch(P){case"duel":{V=y-64+S*82,z=V-3.4+5.15*R,ee=-1.5+.23*pi(Ps*S),se=1.48+.22*Jl(Ps*S),J=97,te=J+9.2*pi(Ps*S),j=V+5.8+1.29*R,Ae=-3.35+6.47*R,ue=.54+.5*pi(Ps*S)+.26*R,Ce=V+.45,pe=-.66+1.26*R,re=.632,ne=33.3+8.9*pi(Ps*S),De=.067-.1*R;break}case"launch":{let we=ir(0,S-.29),Re=nr(.26,.31,S);ee=-1.78,se=1.76,V=27*we*we,z=23*ir(0,we-.027)**2,J=64.8*we,te=55.2*ir(0,we-.027),fe=1-Re,Q=1-nr(.305,.36,S),_e=Re*(1-nr(.48,.78,S));let Oe=nr(.16,.81,S),Ue=(1-Oe)*(.003+.008*nr(.06,.3,S));j=-1.97-1.22*Oe+V*.32,Ae=-3.82+.96*Oe,ue=.32+.58*R+Ue*pi(70*B),Ce=V-1.24+1.89*Oe,pe=ee+.06+1.34*Oe,re=.41+.29*Oe,ne=36+6*R,De=-.046+.06*R;break}case"sweep":{V=y-46+84*S,z=V-58,J=95,ae=!1,ee=N*(-1.81+3.48*pi(Ps*S)),fe=nr(0,.13,S)*(1-nr(.3,.49,S));let we=1-R;j=V-7.19-7.62*we,Ae=ee*.36-N*2.7*we,ue=1.44+9.72*we,Ce=V+1.4+3.13*we,pe=ee*.86,re=.53,ne=32+7*R,De=-N*.072*pi(Ps*S);break}case"pass":{let Re=y-27,Oe=S-.48;V=Re+72*Oe,z=V-4.8+2.2*S,J=86,te=89,ee=-1.39+.36*R,se=1.27+.42*R,j=Re+.72*Oe,Ae=-3.94,ue=.4+.43*S,Ce=V-.65,pe=-.36,re=.64;let Ue=Math.exp(-Oe*Oe*36);ne=14.5+45*Ue+3*S,De=-.073*Ue;break}case"home":{V=i.length-59+77*S,z=V-.68-1.35*pi(Ps*S),ee=-1.73,se=1.68,J=te=91,j=V-7.65-19.32*R,Ae=-2.4+4.65*R,ue=1.34+4.65*R,Ce=V+1.2,pe=0,re=.9,ne=34-8*R,De=.015*(1-R);break}case"park":default:{V=t.route===1?92:80,z=V+1.3,ee=-1.61,se=1.63,fe=.14+.34*nr(.61,.75,S),Q=.16;let we=-.73+.89*(.48*S+.52*R);j=V-6.6*Jl(we),Ae=6.6*pi(we),ue=.6+1.04*R,Ce=V+.16,pe=-.68+.57*R,re=.65,ne=31.3,De=-.025*(1-R)}}let k=(we,Re,Oe,Ue,Ye)=>{we.s=Re,we.x=Oe,we.brake=Ye,we.speed=Ue,we.steer=_(Re).k*12,we.yaw=-we.steer*.044};k(r,V,ee,J,fe),k(o,z,se,te,Q),p(d,j,Ae,ue),p(m,Ce,pe,re),n.race(s,0,0,!1,0,(we,Re)=>{c.visible=ae;for(let I of n.set.chunks)I.group.visible=I.start-216<j&&I.start+312>j;let Oe=$l(m.x-d.x,d.z-m.z);u=W?Oe:u+$l(pi(Oe-u),Jl(Oe-u)),we.position.copy(d),we.lookAt(m);let Ue=J/110*.0027;we.rotateZ(De+Ue*pi(29*B)),we.rotateX(Ue*.37*pi(23*B)),we.fov=2*$l(Math.tan(ne*Ps/360)*ir(1,1.9/we.aspect),1)*180/Ps,we.updateProjectionMatrix();let Ye=$l(m.y-d.y,L_(m.x-d.x,m.z-d.z));Re(u,we.aspect,we.fov,Ye*.79);let We=a.background;We.repeat.y=La(1,We.repeat.y),We.offset.y=ir(0,La(1-We.repeat.y,.5-We.repeat.y*.5+Ye*.79)),w(l,V),w(c,z);let U=1+.15*pi(B*18);f(l,0,we,t.day,fe,U),f(c,1,we,t.day,Q,U),h(l,0,B,n.r.domElement.height,+!!t.rain,J,_e),h(c,1,B,n.r.domElement.height,+!!t.rain,te,_e)}),v=P,g=B}return{draw:F,dispose(){b||(h.dispose(),n.scene===a&&n.clear(),b=!0)}}}function Qm(){let e=2*Math.PI,{sin:t,exp:i,min:s,max:r,abs:o}=Math,a=new Map,l,c,f,h=!1,d=705041,m=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,p=()=>2*m()-1;function v(C,S,R=!1){let B=l.createBuffer(R?2:1,Math.round(C*24e3),24e3);for(let W=0;W<B.numberOfChannels;W++){let V=B.getChannelData(W);S(V,W);let ee=0,z=0,se=.01;for(let J=0;J<V.length;J++)z=V[J]-ee+.992*z,ee=V[J],V[J]=z*s(1,J/14,(V.length-J-1)/92),se=r(se,o(V[J]));for(let J=0;J<V.length;J++)V[J]/=se}return B}function g(C,S,R,B,W,V=0,ee=0){let z=R*e/24e3,se=i(-1/(24e3*W)),J=Math.floor(S*24e3),te=s(C.length,J+Math.ceil(W*24e3*6));if(V){let ne=0,De=V*e/24e3;for(let fe=J;fe<te;fe++)ne+=z+De,De*=.996,C[fe]+=B*t(ne),B*=se}else{let ne=2*se*Math.cos(z),De=se*se,fe=i(-1/(24e3*r(1e-4,ee))),Q=B*t(z),_e=0,ae=ee?1:0;for(let j=J;j<te;j++){C[j]+=Q*(1-ae);let Ae=ne*Q-De*_e;_e=Q,Q=Ae,ae*=fe}}}function u(C,S,R,B,W=.8,V=.001){let ee=Math.floor(S*24e3),z=s(C.length,ee+Math.ceil(B*24e3*6)),se=i(-1/(24e3*B)),J=1/(V*24e3),te=0,ne=0;for(let De=ee;De<z;De++)te+=W*(p()-te),ne+=W*.15*(te-ne),C[De]+=(te-ne)*R*s(1,(De-ee)*J),R*=se}function b(C,S,R,B){u(C,S,.95*R,.012,.72),g(C,S,B,.38*R,.023,B*.28),g(C,S,B*2.48,.17*R,.012)}function _(C,S,R){u(C,S,R,.018,.59),u(C,S+.004,R*.53,.032,.23),g(C,S+.002,172,R*.18,.021,152)}let y={hum:()=>v(1.2,C=>{let S=0;for(let R=0;R<C.length;R++){let B=e*50*R/24e3;S+=.035*(p()-S),C[R]=.36*t(B)+.25*t(2*B)+.13*t(4*B)+S*.72+(.026*t(13*B)+.015*t(42*B)+p()*.036)*(.5+.44*t(2*B))}}),spanner:()=>v(1.3,C=>{for(let[S,R]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){b(C,S,R,347);for(let[B,W]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])g(C,S,B,R*W,.086+.057*m())}u(C,.25,.25,.13,.41,.04)}),keys:()=>v(.94,C=>{for(let[S,R]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let B=.96+m()*.16;u(C,S,R*.5,.009),g(C,S,875*B,R*.17,.02);for(let W of[2130,3284,4705,6623,7551])g(C,S,W*B,.165*R,.032+m()*.055)}u(C,.09,.12,.16,.38,.04),b(C,.31,.31,310)}),shutter:()=>v(1.87,C=>{let S=0;for(let R=0;R<1.22;R+=.037+m()*.021+.02*i(-R*3)){let B=(.64+.2*p())*(1-.2*t(R*9));u(C,R,B*.66,.028,.46),g(C,R,158+11*p(),.24*B,.065),g(C,R+.01,812+103*p(),.12*B,.04),g(C,R+.009,393+18*p(),.115*B,.075),S++%3===0&&b(C,R,.5*B,410)}for(let[R,B]of[[1.226,1],[1.292,.36],[1.348,.18]])u(C,R,B*.81,.055),g(C,R,77,B*.84,.106,70),g(C,R,316,B*.38,.17),g(C,R,1047,B*.21,.09)}),starter:()=>v(.89,C=>{b(C,0,.83,285),b(C,.058,.37,987);let S=0;for(let R=1800;R<16400;R++){let B=(R-1800)/14600,W=t(e*(4*B+1.38*B*B));S+=(.046+.032*W+.043*B)*s(1,12*B),C[R]+=(.17*t(S)+.064*t(S*4)+.04*t(S*6.4)+p()*.091)*(.65+.34*W)*s(1,B*20,(1-B)*12)}for(let R of[.57,.65,.708])g(C,R,59,.42,.055,138);u(C,.64,.52,.066,.22)}),engine:()=>v(1,C=>{for(let S=0;S<180;S++){let R=Math.round((S+.04*p())*24e3/180),B=[1,.92,.87,1,.83,.93][S%6]*(1+.1*p());for(let W=0;W<236;W++){let V=W*180/24e3;C[(R+W+C.length)%C.length]+=B*(.72*t(V*5.57)+.47*t(V*12.31)+.31*t(V*21)+p()*.36)*i(-V*3.52)}}for(let S=0;S<C.length;S++){let R=e*180*S/24e3;C[S]=Math.tanh(2*C[S]+.63*t(R)+.24*t(R*.5)+.21*t(2*R)+.13*t(3*R+.3*t(R/6))+.081*t(4*R)+.052*t(9*R))}}),phone:()=>v(1.06,C=>{for(let S of[.025,.449]){let R=Math.floor(S*24e3),B=0;for(let W=0;W<8800;W++){let V=W/24e3,ee=s(1,V*29,r(0,(.365-V)*10));B+=e/24e3*(116+29*ee+4*t(46*V)),C[W+R]+=ee*(.54*t(B)+.25*t(B*2)+.14*t(B*3.03)+r(0,t(B*2)-.46)*(.29+p()*.51))}b(C,S,.25,211)}}),tape:()=>v(1,C=>{u(C,0,.45,.117,.27,.036);for(let[S,R,B]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])b(C,S,R,B);g(C,.41,203,.25,.051,226);for(let S=0;S<12;S++)g(C,.482+.04*S,852+p()*23,.031,.02)}),radio:()=>v(.69,C=>{b(C,0,.86,510);let S=0,R=0;for(let B=0;B<C.length;B++){let W=B/24e3,V=s(1,W*170)*(i(-W*7)+.46*i(-o(W-.309)*27));S+=.73*(p()-S),R+=.27*(S-R),C[B]+=V*(S-R+.081*t(11231*W+.9*S))}b(C,.383,.47,673)}),gloves:()=>v(.74,C=>{u(C,.01,.43,.073,.29,.05),_(C,.123,.9),_(C,.162,.61),g(C,.119,88,.37,.057,80),g(C,.124,314,.17,.045),u(C,.195,.24,.108,.25,.069)}),click:()=>v(.23,C=>{b(C,0,1,1180),b(C,.044,.71,476),g(C,.001,235,.28,.036,73)}),camera:()=>v(.56,C=>{for(let[S,R,B]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])b(C,S,R,B);u(C,.039,.55,.026,.66),u(C,.134,.22,.076,.32),g(C,.114,1159,.034,.066,-215)}),rain:()=>v(2.18,(C,S)=>{let R=0,B=0;for(let V=0;V<C.length;V++)R+=.088*(p()-R),B+=.29*(p()-B),C[V]=.31*R+.18*B+.056*p();let W=Array.from({length:7},(V,ee)=>{let z=new Float32Array(2200);return u(z,0,1,.015,.6),g(z,0,1300+350*ee,.42,.026,580),g(z,0,[393,502][S],.47,.041,40),z});for(let V=0;V<93;V++){let ee=W[V%7],z=.23*m()**1.5,se=Math.floor(m()*(C.length-ee.length));for(let J=0;J<ee.length;J++)C[se+J]+=z*ee[J]}},!0),crowd:()=>v(2.41,(C,S)=>{let R=0,B=0,W=0;for(let ee=0;ee<C.length;ee++){let z=ee/24e3;R+=.3*(p()-R),B+=.14*(R-B),W+=.07*(B-W),C[ee]+=(.44*(B-W)+.13*R)*(.94+.21*t(z*5.1+S))}let V=Array.from({length:5},()=>{let ee=new Float32Array(2520);return _(ee,0,1),_(ee,.008+.01*m(),.47),ee});for(let ee=0;ee<51;ee++){let z=V[ee%5],se=.21+.37*m(),J=Math.floor(m()*(C.length-z.length));for(let te=0;te<z.length;te++)C[J+te]+=se*z[te]}for(let ee=0;ee<8;ee++){let z=0,se=Math.floor(m()*1.67*24e3),J=218+m()*178,te=11800+Math.floor(m()*5e3);for(let ne=0;ne<te;ne+=3){let De=ne/te,fe=4*De*(1-De);z+=3*e*J/24e3*(.86+.34*fe+.022*t(31*De+ee));let Q=t(z),_e=Math.cos(z),ae=.032*fe*(Q+.76*Q*_e+.24*(3*Q-4*Q*Q*Q)+.48*p());C[ne+se]+=ae,C[ne+se+1]+=ae,C[ne+se+2]+=ae}}},!0),impact:()=>v(1.68,C=>{for(let R=0;R<3250;R++)C[R]=p()*.2*(R/3250)**3;let S=.136;g(C,S,51,.83,.302,149),g(C,S,104,.42,.161,52),g(C,S+.005,146,.19,.31,12),u(C,S,.84,.16,.36),u(C,S+.025,.45,.21,.054),u(C,S+.109,.16,.086,.27),g(C,S+.04,890,.046,.27,-110)}),end:()=>v(3.9,(C,S)=>{[38,57,62,65,69,76,74].forEach((B,W)=>{let V=[.03,.076,.11,.21,.37,.61,.99][W],ee=440*2**((B-69)/12)*(S?.9992:1.0008),z=[.33,.16,.18,.12,.18,.095,.19][W];for(let[se,J]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])g(C,V,ee*se,z*J,1/(W<2?1.34:1.03),0,.021)})},!0),noise:()=>v(1.18,C=>{for(let S=0;S<C.length;S++)C[S]=p()})};function D(C){return a.has(C)||a.set(C,y[C]()),a.get(C)}function N(){let C=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function S(){!l||!h||!C.length||(D(C.shift()),C.length&&window.requestIdleCallback(S,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(S,{timeout:500})}function w(){let C=window.AudioContext||window.webkitAudioContext;C&&(l=new C({latencyHint:"interactive"}),c=l.createGain(),c.gain.value=.85,c.connect(l.destination),N())}function F(C){if(h=!!C,!h){P();return}try{l||w(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{h=!1}}function P(){if(!f)return;let C=l.currentTime;f.cut.gain.setTargetAtTime(0,C,.012);for(let S of f.voices)try{S.stop(C+.072)}catch{}f=null}function L(C,S=2.5){if(!h||!l||document.hidden)return;P();let R=l,B=r(.1,s(20,Number(S)||2.5)),W={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(W,C)&&!Object.hasOwn(y,C))return;for(let Q of W[C]||[C])D(Q);let V=R.createGain(),ee=R.createGain(),z=R.createGain(),se=new Set;f={cut:V,voices:se},V.connect(c),ee.connect(V);let J=R.currentTime+.004;ee.gain.setValueAtTime(1,J),ee.gain.setValueAtTime(1,J+B-s(.115,B*.4)),ee.gain.linearRampToValueAtTime(0,J+B);let te=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(C);if(te)for(let[Q,_e,ae]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let j=R.createDelay(.25),Ae=R.createGain();if(j.delayTime.value=Q,Ae.gain.value=_e,z.connect(j),j.connect(Ae),R.createStereoPanner){let ue=R.createStereoPanner();ue.pan.value=ae,Ae.connect(ue),ue.connect(ee)}else Ae.connect(ee)}function ne(Q,_e,ae=J){if(typeof _e=="number"){Q.value=_e;return}_e.forEach(([j,Ae],ue)=>ue?Q.linearRampToValueAtTime(Ae,ae+j):Q.setValueAtTime(Ae,ae+j))}function De(Q,_e,ae=0,j=1,Ae=0,ue=!1,Ce=null){if(ae>=B)return;let pe=R.createBufferSource(),re=R.createGain(),k=J+ae;pe.buffer=D(Q),pe.loop=ue,ne(pe.playbackRate,j,k),ne(re.gain,_e,k),pe.connect(re);let we=re;if(Ce){let Re=R.createBiquadFilter();Re.type=Ce[0],Re.Q.value=Ce[2]||.7,ne(Re.frequency,Ce[1],k),we.connect(Re),we=Re}if(Ae!==0&&R.createStereoPanner){let Re=R.createStereoPanner();ne(Re.pan,Ae,k),we.connect(Re),we=Re}we.connect(ee),te&&we.connect(z),se.add(pe),pe.onended=()=>se.delete(pe),pe.start(k,ue?m()*pe.buffer.duration:0),pe.stop(J+B+.01)}let fe=(Q,_e=.2)=>[[0,0],[s(B*.18,_e),Q],[B*.86,Q],[B,0]];switch(C){case"garage":De("hum",fe(.042),0,1,0,!0),De("spanner",.31,s(.37,B*.22),.96,-.37);break;case"keys":De("keys",.308,.01,1,.14);break;case"shutter":De("shutter",.39,0,r(.94,1.52/B),.15);break;case"ignition":{let Q=s(1,B/1.96),_e=.581*Q;De("starter",.29,0,1/Q,-.14),De("engine",[[0,0],[.09*Q,.22],[.51*Q,.21],[1.03*Q,.135],[1.39*Q,.11]],_e,[[0,.22],[.15*Q,.59],[.44*Q,1.1],[.98*Q,.51],[1.42*Q,.31]],.08,!0,["lowpass",[[0,610],[.48*Q,2e3],[1.21*Q,634]]]),De("noise",[[0,0],[.33*Q,.121],[.69*Q,.06],[1.2*Q,0]],_e,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let Q=ue=>ue.map(([Ce,pe])=>[Ce*B,pe]),_e=Q([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),ae=Q([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),j=Q([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),Ae=Q([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);De("engine",Ae,0,ae,_e,!0,["lowpass",Q([[0,450],[.5,3590],[.68,1260],[1,410]])]),De("noise",j,0,1,_e,!0,["bandpass",1263,1.3]),De("noise",j,0,.7,_e,!0,["lowpass",212]);break}case"duel":{for(let[Q,_e,ae]of[[-.55,.39,1],[.58,.64,.89]]){let j=_e*B,Ae=[[0,1.19*ae],[j,1.83*ae],[j+B*.054,1.214*ae],[B,1.74*ae]],ue=[[0,.035],[j*.61,.139],[j,.164],[j+.016*B,.046],[j+.085*B,.136],[B,.114]];De("engine",ue,0,Ae,[[0,Q],[B*.55,.52*Q],[B,Q]],!0,["lowpass",[[0,885],[j,2006],[B,1737]]]),De("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],j,1,Q,!0,["bandpass",1270,1.23])}De("noise",fe(.145),0,1,0,!0,["lowpass",320]);break}case"phone":De("phone",.211,.02,.96,-.1);break;case"tape":De("tape",.267,.01,1,.15),De("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":De("radio",.262,.008,1,-.14);break;case"rain":De("rain",fe(.161),0,1,0,!0);break;case"gloves":De("gloves",.348,.01,.934,.22);break;case"camera":De("camera",.31,.01,1,.04);break;case"click":De("click",.31,.01,.89,.13);break;case"crowd":De("crowd",fe(.237),0,.97,0,!0),De("camera",.241,.09,.97,-.58),De("camera",.18,.55,1.14,.48),De("camera",.124,1.68,1.04,-.45);break;case"end":De("end",.242,.014);break;case"impact":De("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&P()}),{enable:F,cue:L,stop:P}}var Yi=n=>document.getElementById(n),rr=Qm();function Hf(n){rr.enable(n)}var Cd=new Map;function Gf(n){if(!Cd.has(n)){let e=new Image;e.src=ART[n],Cd.set(n,e.decode().catch(()=>null))}return Cd.get(n)}var F_=["duel","pass","sweep","launch","park","home"],e2={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},Rd=n=>("0"+n).slice(-2),Pd=(n,e)=>'<span class="persona"><i></i>'+n+"</span><strong>"+e+"</strong>",sr=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Ir={key:sr("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:sr("M6 3l14 9-14 9z"),flip:sr("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:sr("M20 12H4m6-7-7 7 7 7"),pause:sr("M8 5v14m8-14v14"),skip:sr("M5 5l10 7-10 7zm14 0v14"),again:sr("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:sr("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:sr("M3 12l6 6L21 5")},To=(n,e,t,i="")=>'<button class="'+i+'" data-film="'+n+'" aria-label="'+t+'">'+e+"</button>";function k_(n){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(n)?"amber":"cool"}function z_(n){return[2,4,17,24,29].includes(n)?"ting":[1,14,18,27,28].includes(n)?"cheung":"both"}function B_(n){return[2,4,17,18,1,14,24,27,28,29,15].includes(n)}function t2(n,e,t){return Array.isArray(n)?t2(n[e]||n[2]||"",e,t):typeof n=="object"?t[n.k]===1?n.b:n.a:n||""}var n2=n=>n.replace(/[，。！？、]/g,"").length,O_=(n,e)=>n.sec||Math.max(2.2,Math.min(5.8,1.02+n2(e)*.175)),V_=Array.from({length:120},(n,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function Id(n){let e=n.pre.concat(n.post,n.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(n.day?2:n.route===1?1:0)]))Gf(t)}function i2({ch:n,chapter:e,part:t,watch:i,choices:s,outcome:r,done:o,exit:a,getView:l}){let c=i&&t==="pre"?[...n.pre,...n.raceShots]:n[t],f=Yi("app"),h=Yi("fx"),d=h.getContext("2d"),m=Rd(e);h.style.zIndex="2";let p=-1,v=-1,g=0,u=null,b=1,_=!1,y=!1,D=!1,N=null,w=0,F=!0,P=0,L=null,C=!1,S,R,B=null,W=0,V="",ee=!1,z=Array.from({length:43},(ve,Se)=>'<b style="--k:'+Se+";--v:"+(16+Math.round(Math.abs(Math.cos(Se*9.21)+.82*Math.sin(Se*4.53))*38))+'%"></b>').join("");f.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+To("back",Ir.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+m+'</span><span class="reelTitle">'+n.title+"</span></div><div>"+To("skip","\u7565\u904E"+Ir.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+To("prev",Ir.again,"\u4E0A\u4E00\u93E1")+To("pause",Ir.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(i?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+To("next",Ir.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+n.title+"</span></div></div>";let se=Yi("film"),J=Yi("stock"),te=Yi("handles"),ne=Yi("subtitle"),De=Yi("onAir"),fe=Yi("cineNote"),Q=Yi("cutFx"),_e=Yi("elapsed"),ae=se.querySelector("[data-film=pause]"),j=()=>{P=0,se.classList.remove("quiet")},Ae=()=>se.classList.add("quiet");function ue(ve){y=ve,j(),se.classList.toggle("paused",y),ae.innerHTML=Ir[y?"play":"pause"],ae.setAttribute("aria-label",y?"\u7E7C\u7E8C":"\u66AB\u505C"),L&&(ve?L.pause():L.play().catch(()=>{})),ve?rr.stop():u?.fx&&!_&&rr.cue(u.fx,Math.max(.1,b-g))}function Ce(){D||(D=!0,L?.pause(),L=null,w++,rr.stop(),h.style.zIndex="",d.clearRect(0,0,h.width,h.height),N?.dispose(),N=null,f.removeEventListener("click",We),f.removeEventListener("pointermove",we),window.removeEventListener("keydown",U,!0),document.removeEventListener("visibilitychange",k))}function pe(){D||(Ce(),o())}function re(){Ce(),a()}function k(){document.hidden&&!D&&!y&&ue(!0)}function we(ve){ve.pointerType==="mouse"&&j()}function Re(ve){let Se=z_(ve);return'<div class="still '+k_(ve)+" "+Se+'" style="background-image:url('+ART["frame"+ve]+')"></div>'}function Oe(){let ve=S.image;if(J.innerHTML=ee?"":ve==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+m+"</span><strong>"+S.label+"</strong><em>"+S.at+"</em></div>":Re(typeof ve=="number"?ve:e2[ve]),C){let Xe=document.createElement("video");L=Xe,Xe.muted=!0,Xe.playsInline=!0,Xe.preload="auto",Xe.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",Xe.onplaying=()=>Xe.style.visibility="visible",Xe.src="./assets/duel.mp4",J.appendChild(Xe),y||Xe.play().catch(()=>{L===Xe&&(Xe.remove(),L=null)})}S.split&&(J.innerHTML='<div class="phonePair">'+Re(1)+Re(2)+"</div>"),Yi("view").style.display=ee?"block":"none",se.classList.toggle("has3d",ee),se.classList.toggle("withSignal",!!S.signal),se.classList.toggle("callShot",!!S.call),se.classList.toggle("interact",_),se.classList.toggle("exitShot",!!S.last),se.classList.toggle("wideshot",B_(ve));let Se="";S.stamp&&(Se+='<div class="stamp"><i></i>'+S.stamp+"</div>"),S.signal&&(Se+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+z+"</div></div>"),S.split&&(Se+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),S.call&&(Se+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+S.call+"</b></span></div>"),S.slip&&(Se+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),S.last&&(Se+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),fe.innerHTML=Se,ne.innerHTML=R?Pd(S.who,R):"",ne.className=(S.who==="\u963F\u5A77"?"jade":S.who==="\u963F\u7FD4"?"fire":"warm")+(R.length>25?" long":""),te.innerHTML="",S.options&&(te.innerHTML='<div class="answerZone"><span class="chooseTitle">'+S.prompt+'</span><div class="answers">'+S.options.map((Xe,ke)=>To("pick"+ke,"<b>0"+(ke+1)+"</b>"+Xe,Xe,"answer")).join("")+"</div></div>"),S.action&&(te.innerHTML='<div class="objectCue" style="left:'+S.at[0]+"%;top:"+S.at[1]+'%">'+To("touch","<span>"+Ir[S.action]+"</span><b>"+S.label+"</b>",S.label,"useObj")+"</div>"),!_&&i&&S.options&&(te.innerHTML="",ne.className="fire",ne.innerHTML=Pd("\u963F\u7FD4",S.options[s[S.id]||0])),!_&&i&&S.action&&(te.innerHTML="");let Pe=S.flash?"blink":S.slip?"flash":ve==="slate"?"black":S.last?"low":"";Q.innerHTML=Pe?'<div class="'+Pe+'"></div>':"",!y&&S.fx?rr.cue(S.fx,b):!y&&S.weather&&rr.cue("rain",_?6:b),Yi("shotId").textContent=Rd(p+1)+" / "+Rd(c.length),_e.style.width=p/c.length*100+"%",De.hidden=!0,!y&&i&&(S.options||S.action)&&rr.cue(S.action==="play"?"tape":S.action==="key"?"keys":"click",b)}async function Ue(ve){if(D)return;if(ve>=c.length){pe();return}let Se=++w;if(L?.pause(),L=null,C=!1,ve=Math.max(0,ve),v=p,p=ve,u=c[ve],S=u,R=t2(S.words,r,s),g=0,F=!0,ee=!1,W=0,B=null,_=!!(S.options||S.action)&&!i,i&&S.options&&s[S.id]===void 0&&(s[S.id]=0),b=O_(S,S.options?S.options[s[S.id]||0]:R),F_.includes(S.image)){if(!N){ve===0&&(De.hidden=!1);let Pe=l();if(Pe)try{if(N=Pe.lite?Pe.film(n):jm(Pe,n),Pe.canvas.style.display="none",Pe.texturesReady&&await Pe.texturesReady(),Se!==w||D)return}catch(Xe){console.warn("3D scene fallback",Xe),N?.dispose(),N=null}}if(Se!==w||D)return;if(C=!!N&&e===0&&p===0&&S.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),N)try{N.draw(S.image,0,0)}catch{N.dispose(),N=null}ee=!!N}S.split&&await Promise.all([Gf("frame1"),Gf("frame2")]),!ee&&S.image!=="slate"&&await Gf("frame"+(typeof S.image=="number"?S.image:e2[S.image])),!(Se!==w||D)&&(!y&&p!==0&&!_&&P>2.45&&Ae(),_&&j(),d.clearRect(0,0,h.width,h.height),Oe(),F=!1)}function Ye(ve){if(!(!_||y||F)){if(j(),_=!1,se.classList.remove("interact"),S.options)s[S.id]=ve,B=ve,ne.innerHTML=Pd("\u963F\u7FD4",S.options[ve]),ne.className="fire",te.innerHTML="",rr.cue("click",.38),W=Math.max(1.14,n2(S.options[ve])*.152);else{let Se=S.action==="flip";V=S.action,rr.cue(Se?"tape":S.action==="key"?"keys":"click",.9),te.innerHTML='<div class="confirmed">'+Ir.tick+"</div>",Q.innerHTML='<div class="'+(Se?"splice":"blink")+'"></div>',W=Se?.74:.45}g=0,b=W}}function We(ve){if(D)return;let Se=ve.target.closest("[data-film]")?.dataset.film;if(Se&&(ve.preventDefault(),ve.stopPropagation()),Se==="skip"){pe();return}if(Se==="back"){re();return}if(Se==="pause"){ue(!y);return}if(Se==="prev"&&!F){j(),Ue(p-1);return}if(!F){if(_&&y&&Se&&ue(!1),_&&Se?.startsWith("pick")){Ye(Number(Se.slice(-1)));return}if(_&&Se==="touch"){Ye(0);return}if(_){j(),y&&ue(!1);return}if(Se==="next"){Ue(p+1);return}if(y||se.classList.contains("quiet")){y?ue(!1):j();return}!Se&&ve.target.closest("#transport")||Ue(p+1)}}function U(ve){if(ve.repeat||D)return;let Se=ve.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(Se)){if(ve.stopImmediatePropagation(),ve.preventDefault(),Se==="Escape"){re();return}if(Se==="Space"||Se==="KeyP"){ue(!y);return}if(!F){if(Se==="ArrowLeft"){Ue(p-1);return}if(y){ue(!1);return}if(_){(Se==="Digit1"||Se==="Digit2"||Se==="Enter")&&Ye(Se==="Digit2"||Se==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}F||Ue(p+1)}}}function I(ve){let Se=h.width,Pe=h.height;d.clearRect(0,0,Se,Pe),d.strokeStyle="rgba(245,229,201,.22)",d.lineWidth=.9,d.beginPath();for(let[Xe,ke,He]of V_){let Qe=(ke+ve*(8e-4+He*77e-5))%1*Pe,Be=(Xe+.05*(1-Qe/Pe))%1*Se;d.moveTo(Be,Qe),d.lineTo(Be-Se*.002,Qe+(.014+He*.029)*Pe)}d.stroke()}function me(ve,Se){D||F||y||(P+=ve,P>2.45&&!_&&Ae(),ee&&(!L||L.readyState<2)&&N.draw(S.image,g,Math.min(1,g/b)),S.weather&&I(Se),!_&&(g+=ve,L&&L.currentTime>0&&(g=Math.max(g,L.currentTime)),_e.style.width=100*(p+Math.min(1,g/b))/c.length+"%",g>=b&&Ue(p+1)))}return f.addEventListener("click",We),f.addEventListener("pointermove",we),window.addEventListener("keydown",U,!0),document.addEventListener("visibilitychange",k),Id(n),Ue(0),{tick:me,dispose:Ce,back:re,pause:()=>ue(!0),skip:pe}}function s2(n){let t=n.children.filter(m=>m.geometry?.index&&m.material.uniforms?.carId&&m.rotation.order!=="YXZ").sort((m,p)=>p.geometry.index.count-m.geometry.index.count)[0];if(!t)return null;let i=t.material.uniforms.carId.value,s=[1.03,1.03,1.1,1.04,1.09,.998,.98,1.02,1.392,1.291][i],r=t.geometry,o=r.attributes.position,a=r.index.array,l=[],c=new Map,f=[];for(let m=0;m<a.length;m+=3){let p=-100,v=-10;for(let g=0;g<3;g++){let u=a[m+g];p=Math.max(p,o.getZ(u)),v=Math.max(v,o.getY(u))}if(!(p>-s||v<.44))for(let g=0;g<3;g++){let u=a[m+g];c.has(u)||(c.set(u,f.length),f.push(u)),l.push(c.get(u))}}let h=new Bt;for(let[m,p]of Object.entries(r.attributes)){let v=p.itemSize,g=new Float32Array(v*f.length);for(let u=0;u<f.length;u++)for(let b=0;b<v;b++)g[u*v+b]=p.array[f[u]*v+b];h.setAttribute(m,new mn(g,v))}h.setIndex(l);let d=new At(h,t.material);return d.visible=!1,d}function r2(){let n=new Ll,e=new sn(1,1);n.index=e.index,n.attributes.position=e.attributes.position,n.attributes.uv=e.attributes.uv;let t=120,i=new Float32Array(4*t),s=148,r=()=>(s=Math.imul(1103515245,s)+12345>>>0)/4294967296;for(let a=0;a<t;a++)i.set([a%2*2-1,(a+r())/t,r()-.5,r()],a*4);n.setAttribute("seed",new pl(i,4)),n.instanceCount=t;let o=new At(n,new hn({uniforms:{water:{value:new jt}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; varying vec2 v;varying vec4 billow;uniform vec4 water;
  void main(){
   float t=fract(seed.y+water.x*(2.7+seed.z*.93));
   float velocity=water.y;
   float side=seed.x*(.8+.41*t)+seed.z*t*1.23;
   vec3 point=vec3(side,.1+t*(.64+seed.w*1.46)*velocity-1.07*t*t,1.51+(6.82+seed.z)*t*velocity);
   vec4 clip=modelViewMatrix*vec4(point,1.);
   float size=.23+(.81+seed.w)*t;
   clip.xy+=position.xy*size*vec2(1.,.69);
   gl_Position=projectionMatrix*clip;
   v=uv*2.-1.;
   vec3 dye=mix(vec3(.7,.78,.86),vec3(.39,.48,.59),water.z);
   dye+=vec3(.57,.006,.0)*water.w*(1.-smoothstep(.0,.44,t));
   billow=vec4(dye,.137*velocity*(1.-t)*smoothstep(0.,.12,t));
  }`,fragmentShader:`varying vec2 v;varying vec4 billow;
   void main(){float a=clamp(1.-dot(v,v),0.,1.);gl_FragColor=vec4(billow.rgb,billow.a*a*a);}`}));return o.renderOrder=2,o.frustumCulled=!1,o.visible=!1,o}var o2="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",G_=`
varying vec2 vUv;
uniform sampler2D viewMap;
uniform vec2 pixel;
vec3 hot(vec2 q){
 vec3 c=texture2D(viewMap,q).rgb;
 float lum=dot(c,vec3(.26,.55,.19));
 float peak=max(c.r,max(c.g,c.b));
 return c*c*max(smoothstep(.62,.99,lum),.73*smoothstep(.75,1.,peak));
}
void main(){
 vec2 d=pixel;
 gl_FragColor=vec4(.25*(hot(vUv+d)+hot(vUv-d)+hot(vUv+vec2(-d.x,d.y))+hot(vUv+vec2(d.x,-d.y))),1.);
}`,H_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D viewMap,glowMap;
uniform vec2 pixel;
uniform float wet,night,pace,hasGlow,shine;
`+Am+`
void main(){
 vec2 q=vUv,d=q-vec2(.50,.59);
 float border=smoothstep(.20,.57,length(d*vec2(1.,.73)));
 vec3 col=texture2D(viewMap,q).rgb;
 // Short radial shutter only at the periphery. Centre remains sharp.
 float slide=pace*border;
 if(slide>.015){
   vec2 stepUV=d*slide*.017;
   vec3 trail=texture2D(viewMap,q-stepUV*.5).rgb+texture2D(viewMap,q-stepUV).rgb;
   col=mix(col,trail*.5,slide*.45);
 }
 vec3 scatter=vec3(0.);
 if(hasGlow>.5){
   vec3 tight=texture2D(glowMap,q,.82).rgb;
   vec3 wide=texture2D(glowMap,q,2.43).rgb;
   vec3 haze=texture2D(glowMap,q,3.61).rgb;
   vec3 bloom=tight*.255+wide*.46+haze*.33;
   if(night>.5){
     vec3 streak=texture2D(glowMap,q-vec2(.024,0.),1.21).rgb+texture2D(glowMap,q+vec2(.024,0.),1.21).rgb;
     vec3 halo=texture2D(glowMap,vec2(.5,.59)-d*.62,2.75).rgb;
     bloom+=streak*vec3(.047,.045,.039)+halo*vec3(.038,.067,.092)*.42;
   }
   scatter=bloom*(.23+.65*night+.24*wet);
 }
 // Grade the scene before the droplets and rain blades so their scratches
 // stay a separate high-frequency layer above the road.
 float gray=dot(col,vec3(.24,.65,.11));
 vec3 tint=mix(vec3(1.018,.995,.978),vec3(.975,1.006,1.022),night);
 col=mix(vec3(gray),col,1.071)*tint;
 col=(col-.20)*(1.035+.037*night)+.20;
 col+=vec3(.003,.011,.017)*night;
 if(wet>.5)col=rainGlass(vUv,col);
 col+=scatter*(1.-.64*clamp(col,0.,1.));
 col*=1.-border*(.074+.063*night);
 // Passing lamps leave a faint warm veil on the lower windscreen.
 col+=shine*night*vec3(.052,.028,.009)*smoothstep(.05,.49,.63-q.y);
 gl_FragColor=vec4(col,1.);
}`;function a2(n,e,t){if(n&&n.image.width===e&&n.image.height===t)return n;n?.dispose();let i=new gl(e,t);return i.magFilter=i.minFilter=Un,i.generateMipmaps=!1,i}var Kl=class{constructor(){this.screen=new ss,this.cam=new bs(-1,1,1,-1,.1,2),this.cam.position.z=1,this.rain=new Cf;let e=this.u={viewMap:{value:null},glowMap:{value:null},pixel:{value:new it},wet:{value:0},night:{value:0},pace:{value:0},shine:{value:0},hasGlow:{value:0},...this.rain.uniforms},t=i=>new hn({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:o2,fragmentShader:i});this.bright=t(G_),this.compose=t(H_),this.mesh=new At(new sn(2,2),this.compose),this.mesh.frustumCulled=!1,this.screen.add(this.mesh)}draw(e,t,i,s,r,o,a){let l=e.domElement.width,c=e.domElement.height,f=this.u;this.input=a2(this.input,l,c),e.copyFramebufferToTexture(this.input),f.viewMap.value=this.input,f.wet.value=+s,f.night.value=+!i,f.pixel.value.set(1/l,1/c),f.pace.value=Math.max(0,Math.min(1,(t.speed-54)/112));let h=(t.s+o*.5)%o-o*.5;if(f.shine.value=Math.exp(-.022*h*h),s&&this.rain.update(r,l,c,t,i),f.hasGlow.value=a>0?1:0,a){let d=this.glow||(this.glow=new fi(8,8,{depthBuffer:!1,magFilter:Un,minFilter:yi,generateMipmaps:!0}));d.setSize(Math.ceil(l/4),Math.ceil(c/4)),this.mesh.material=this.bright,e.setRenderTarget(d),e.render(this.screen,this.cam),e.setRenderTarget(null),f.glowMap.value=d.texture}this.mesh.material=this.compose,e.render(this.screen,this.cam)}dispose(){this.input?.dispose(),this.glow?.dispose(),this.bright.dispose(),this.compose.dispose(),this.mesh.geometry.dispose(),this.rain.dispose()}},Wf=class{constructor(){this.tex={value:null},this.scene=new ss,this.cam=new bs(-1,1,1,-1,.1,2),this.cam.position.z=1,this.main=new At(new sn(2,2),new hn({uniforms:{rear:this.tex},vertexShader:o2,depthTest:!1,depthWrite:!1,fragmentShader:`
   uniform sampler2D rear;varying vec2 vUv;
   void main(){
    vec2 v=vUv-.5;
    vec3 c=texture2D(rear,.5+v*vec2(.678,.762)).rgb;
    c*=vec3(.924,.97,1.008)*(1.-.48*dot(v,v));
    c+=vec3(.01,.017,.022)+.033*smoothstep(.55,.94,vUv.y);
    gl_FragColor=vec4(c,1.);
   }`})),this.main.frustumCulled=!1,this.scene.add(this.main)}capture(e,t,i,s){let r=e.domElement.width,o=e.domElement.height,a=Math.min(r,Math.round(Math.min(r*.59,o*1.24,s?692:390))),l=Math.round(a/4.68);i.aspect=a/l,i.fov=33,i.updateProjectionMatrix(),i.projectionMatrix.elements[0]*=-1,e.setViewport(0,0,a,l),e.setScissor(0,0,a,l),e.setScissorTest(!0),e.render(t,i),this.tex.value=a2(this.tex.value,a,l),e.copyFramebufferToTexture(this.tex.value),e.setScissorTest(!1),e.setViewport(0,0,r,o)}draw(e){let t=e.domElement.width,i=e.domElement.height,s=Math.floor(Math.min(.234*t,.475*i)),r=Math.floor(s/4.18);e.autoClear=!1,e.setViewport(Math.round((t-s)/2),Math.floor(.966*i-r),s,r),e.render(this.scene,this.cam),e.setViewport(0,0,t,i),e.autoClear=!0}dispose(){this.main.geometry.dispose(),this.main.material.dispose(),this.tex.value?.dispose()}};function l2(n,e,t){let i=new an,s=new an,r=e?.paint??[15471911,3159618,15330281,16499501,1595327,16117474,16409630,3171803,1289129,11264540][n],o=new Gi({color:1316380,shininess:29,specular:7436679}),a=new At(new _s(.022,.044,.197,10),o);a.position.set(.847,.855,-.598),a.rotation.set(-.21,.1,-1.17),i.add(a),i.add(s),s.position.set(.986,.901,-.564),s.rotation.set(-.096,-.55,.04,"YXZ");let l=new Ys;l.moveTo(-.124,-.008),l.quadraticCurveTo(-.126,.053,-.09,.057),l.bezierCurveTo(-.052,.067,.062,.073,.101,.052),l.quadraticCurveTo(.124,.04,.117,-.014),l.quadraticCurveTo(.112,-.053,.092,-.055),l.lineTo(-.079,-.059),l.quadraticCurveTo(-.127,-.058,-.124,-.008);let c=new oo(l,{depth:.05,bevelSegments:4,bevelSize:.009,bevelThickness:.014,curveSegments:10}),f=new Gi({color:r,shininess:55,specular:8948110}),h=new At(c,f);h.position.z=-.066,s.add(h);let d=new At(new El(l,16),o);d.position.z=.001,s.add(d);let m=new At(d.geometry,new hn({uniforms:{rear:t},vertexShader:"varying vec2 v; void main(){v=position.xy*vec2(4.,7.9)+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D rear; varying vec2 v; void main(){
    vec2 uv=vec2(.735,.483)+(v-.5)*vec2(.385,.91);
    uv.x+=.032*(v.x-.5)*abs(v.y-.5);
    vec3 rgb=texture2D(rear,uv).rgb*vec3(.82,.94,1.);
    rgb+=vec3(.039,.06,.078)+.063*smoothstep(.53,1.,v.y);
    rgb*=1.-.23*pow(max(0.,length(v-.5)*1.51),4.);
    gl_FragColor=vec4(rgb,1.);
  }`}));return m.scale.set(.955,.908,1),m.position.z=.002,s.add(m),i}var{min:qf,max:W_,sin:ei,cos:Dr,PI:Ao}=Math,Ur=Ao*2,ls=(n,e,t)=>new ye(n,e,t),q_=[14892589,15241255,15812422,16760884,5608677,14335640,16413464,4752099,5429967,14099228],Lr=2567481,Xf=1514532,Ld=987415,Dd=4673630,Yf=3620169,Zf=14738399;function c2(){let n=[],e=[],t=[];function i(o,a,l,c,f){let h=n.length/3,d=new It(c);for(let m=0;m<=a;m++)for(let p=0;p<=o;p++){let v=p/o,g=m/a,u=l(v,g),b=f?f(v,g):1;if(n.push(u.x,u.y,u.z),e.push(d.r*b,d.g*b,d.b*b),p&&m){let _=h+p+(o+1)*m,y=_-o-2;t.push(y,y+1,_,_,_-1,y)}}}function s(o,a,l,c=12,f=8,h=ls(0,1,0),d=1,m=null){let p=new _r(o.map(g=>ls(...g))),v=[];for(let g=0;g<=c;g++){let u=g/c,b=p.getPoint(u),_=p.getTangent(u),y=new ye().crossVectors(_,h).normalize();h=new ye().crossVectors(y,_).normalize(),v.push([b,h,y,typeof a=="number"?a:a(u)])}i(f,c,(g,u)=>{let[b,_,y,D]=v[Math.round(u*c)];return b.clone().addScaledVector(_,D*Dr(Ur*g)).addScaledVector(y,D*ei(Ur*g)*d)},l,m)}function r(){let o=new Bt;return o.setAttribute("position",new bt(n,3)),o.setAttribute("color",new bt(e,3)),o.scale(.001,.001,.001),o.setIndex(t),o.computeVertexNormals(),o}return{patch:i,tube:s,finish:r}}function X_(n){let{patch:e,tube:t,finish:i}=c2(),s=ls(1,0,0),r=[[32,11.6,1],[10,11.8,1.02],[-11,10.9,.986],[-30,9.6,.922]];for(let p=0;p<4;p++){let[v,g,u]=r[p],b=-.00287*v*v,y=[[18+b,v*.78-15,37],[23+b,v-4,30],[29+b,v,22],[30+b,v,8],[29+b,v,-6],[23+b,v,-17],[10+b,v,-25],[-3+b,v+1,-27],[-13+b,v+4,-22]].map(([D,N,w])=>[D*u,N,w*u]);t(y,D=>g*(1+.15*Dr(D*Ao))*(D>.88?Math.sqrt(1-((D-.88)/.121)**2):1),Yf,15,10,ls(0,1,0),1.04,(D,N)=>(.53+.44*qf(1,N*6))*(.57+.43*(1-Dr(D*Ur)**8))),t([[26+b,v*.88-7,38*u],[34+b,v-3,32*u],[38+b,v-1,20*u],[39+b,v,11*u]],D=>8.7*ei(.1+D*2.92)**.45,p===0||p===3?Dd:Lr,7,8,ls(0,1,0),.57),t([[32+b,v*.96-2,36*u],[36+b,v,26*u],[39+b,v,18*u]],1.5,p===0?n:Dd,5,5)}let o=[[1,21,-3,14,39],[12,19,-2,17,45],[21,13,-3,24,46],[31,9,-6,30,44],[43,15,-16,34,43],[55,27,-30,34,40],[66,40,-46,31,35],[76,47,-58,29,31]],a=o[0].map((p,v)=>o.map(g=>g[v])),l=(p,v)=>{let g=v*(o.length-1),u=qf(Math.floor(g),o.length-2),b=g-u,_=a[p][u],y=a[p][u+1],D=(y-a[p][W_(0,u-1)])*.5,N=(a[p][qf(o.length-1,u+2)]-_)*.5;return _+(y-_)*b*b*(3-2*b)+b*(1-b)*((1-b)*D-b*N)},c=(p,v,g=0)=>{let u=l(0,v),b=l(1,v),_=l(2,v),y=l(3,v),D=l(4,v),N=1+g*.025;return ls(b+y*N*Dr(p),_+D*N*ei(p),u+g*.38)};e(28,16,(p,v)=>c(p*Ur,v),Lr,(p,v)=>.45+.54*qf(1,v*2));let h=((p,v,g,u,b=.82)=>{let _=(y,D)=>c((y-.5)*p+v(D),g(D),b);return e(15,10,_,u,(y,D)=>.74+.26*ei(y*Ao)),_})(2.33,p=>1.38+.28*p,p=>.4+p*.5,Yf,1.8),d=(p,v,g,u,b,_=12)=>{let y=[];for(let D=0;D<=_;D++)y.push(p(v+(g-v)*D/_).toArray());t(y,u,b,_,5,ls(0,0,1))};d(p=>h(.68,p),0,1,1.08,n),d(p=>h(.19,p),0,1,.92,Ld);for(let p=0;p<7;p++)d(v=>h(.639,v),p/7+.018,p/7+.102,.46,Zf,2);let m=(p,v,g=.81)=>h(p,v).add(ls(-.16*g,.76*g,.86*g));e(14,4,(p,v)=>m(.12+.55*p,.12+v*.129-.045*ei(p*Ao)),n),e(14,2,(p,v)=>m(.12+.55*p,.24+v*.052-.045*ei(p*Ao)),Zf);for(let p of[-1,1])e(6,3,(v,g)=>m(.454+p*.148*v,.57-.129*v+.075*g),Zf),e(6,3,(v,g)=>m(.454+p*.104*v,.65-.09*v+.054*g),n);for(let p=0;p<6;p++)for(let v=0;v<2;v++){let g=.274+p*.046,u=.307+v*.051;e(5,1,(b,_)=>m(g+.013*_*Dr(Ur*b),u+.017*_*ei(Ur*b)),Ld)}return t([[27,-32,53],[11,-13,47],[-6,6,36],[-16,24,29],[-21,35,17]],p=>17-7*p,Lr,12,10,s,.93,(p,v)=>.61+.36*v),t([[28,-35,60],[12,-18,55],[-4,3,44],[-15,15,37],[-23,24,29],[-24,30,19],[-23,34,9],[-23,34,.2]],p=>(17.5-5*p)*(p<.13?.32+.68*p/.13:p>.83?Math.sqrt(1-((p-.83)/.1701)**2):1),Yf,23,14,s,.93,(p,v)=>(.74+.24*v)*(.86+.14*ei(v*9))),t([[-27,18,41],[-23,28,41],[-16,33,36],[-12,31,29]],1.06,Lr,8,4),t([[-25,16,46],[-19,24,45],[-12,29,40],[-7,29,31]],1.05,Lr,8,4),i()}function Y_(n){let{patch:e,finish:t}=c2(),i=(r,o,a,l,c,f=1)=>{e(32,f,(h,d)=>{let m=Ur*h,p=a+(l-a)*d;return ls(Dr(m)*p,ei(m)*p,r+o*d)},c,(h,d)=>.7+.3*ei((.12+.76*d)*Ao))};i(-16,12,32,41,Xf,3),i(-6,15,42,43,Lr,3),i(2,3,43,43.7,Zf),i(5,7,43.8,44.3,n),i(12,5,44.2,43,Xf),i(17,33,43,41,Yf,4);for(let r=0;r<3;r++)i(24+r*5,2,43,43,Ld);i(49,4,43,43,Lr),i(53,10,42,40,Xf);let s=(r,o)=>{let a=45+315*o,l=r*Ur,c=ei(a*.125+2*ei(l*3))+ei(a*.064-3*Dr(l*2)),f=Math.min(1,o*8),h=48+o*12+f*(3.2*c+ei(l*11+.4*a/21)*2);return ls(Dr(l)*h,ei(l)*h,a)};e(28,25,s,Lr,(r,o)=>.84+.17*ei(o*21*Ao+ei(r*13))),i(42,4,41,49,Xf,3);for(let r of[.208,.409])e(2,18,(o,a)=>{let l=s(r+.009*o,a*.63);return l.x*=1.027,l.y*=1.027,l},Dd);return t()}function h2(n,e={}){let t=new an,i=hr(e)?.accent??q_[n];t.rotation.x=-.366,t.position.set(.365,.779,-.157);let s=new Gi({vertexColors:!0,shininess:17,specular:2435381,side:_n});s.onBeforeCompile=f=>{f.vertexShader=`varying vec3 weave;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;`),f.fragmentShader=`varying vec3 weave;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 nap=fract(floor(weave*960.)*vec3(.0977,.085,.114));
    nap+=dot(nap,nap.zyx+34.4);
    float grain=fract((nap.y+nap.x)*nap.z)-.5;
    diffuseColor.rgb*=1.+.31*grain;
  `)};let r=X_(i),o=Y_(i),a=[];for(let f of[-1,1]){let h=new an,d=new At(r,s),m=new At(o,s);h.scale.x=f,h.add(d,m),t.add(h),d.position.x=.17,m.position.set(.214,-.046,.075),a.push({side:f,group:h,sleeve:m})}let l=ls(0,0,1),c=new ye;return t.userData.drive=(f,h)=>{for(let{side:d,group:m,sleeve:p}of a){let v=h*d,g=.349+(v<0?v:.79*Math.tanh(v/.79));m.rotation.z=d*g,c.set(.344,-.372,.41).applyAxisAngle(l,-g).sub(p.position),p.quaternion.setFromUnitVectors(l,c.normalize())}},t.userData.drive({},0),t}function f2(n,e={}){let t=new an,i=new an;t.add(i),t.userData.shell=i;let{cos:s,sin:r,PI:o,abs:a,max:l,min:c,pow:f}=Math,h=2*o,d=(U,I,me)=>U+(I-U)*me,m=[0,1,6,8,9].includes(n),p=[4,5].includes(n),v=[1,6,8].includes(n),g=[2,3,5,7,9].includes(n),u=790549,b=395277,_=1514274,y=4870236,D=11647166,N=hr(e),w=N?.accent??[14366006,16750901,12784178,15705889,5608677,14335640,16413464,4752099,5429967,14099228][n],F=N?.trim??[7937316,3752012,4542817,3816517,3755624,7884857,8140578,2702948,2248273,7873844][n],P=N?.seat??[2566452,2237740,3160137,3356479,3160904,5783089,2631723,2633789,2370098,3093817][n],L=["T24","T24  S","R32","K16","S30","H16","V13","X20","M20","F18"][n],C=n===1||n===6||n===0?10032927:3224891,S=new Map;function R(U){return S.has(U)||S.set(U,new It(U).toArray()),S.get(U)}let B=document.createElement("canvas");B.width=B.height=512;let W=B.getContext("2d");W.fillStyle="#fff",W.fillRect(0,0,512,512);for(let U=3;U<254;U+=8)for(let I=2+(U%16<8?0:4);I<256;I+=8)W.fillStyle="#757575",W.fillRect(I,U,2,2),W.fillStyle="#c1c1c1",W.fillRect(I,U+2,2,1);for(let U=0;U<512;U+=12)W.fillStyle="#383838",W.fillRect(U,273,12,27),W.fillStyle="#fff",W.fillRect(U+2,275,8,23);W.fillStyle="#"+P.toString(16).padStart(6,"0"),W.fillRect(0,338,512,174),W.fillStyle="#ece9dd",W.font="italic 900 95px Arial,sans-serif",W.textAlign="center",W.fillText(L,256,445),W.fillStyle="#"+w.toString(16).padStart(6,"0");for(let U=0;U<3;U++){let I=173+U*54;W.beginPath(),W.moveTo(I,460),W.lineTo(I+41,460),W.lineTo(I+34,472),W.lineTo(I-7,472),W.fill()}let V=2279,ee=W.createImageData(232,248);for(let U=0;U<ee.data.length;U+=4){V=Math.imul(V,1664525)+1013904223>>>0;let I=220+(V>>>27);ee.data.set([I,I,I,255],U)}W.putImageData(ee,269,4);let z=new xi(B);z.colorSpace=nn,z.anisotropy=4;let se=new Gi({vertexColors:!0,map:z,side:_n,shininess:17,specular:1316378}),J=[],te=[],ne=[],De=[];function fe(U){let I=new Bt;I.setAttribute("position",new bt(J,3)),I.setAttribute("color",new bt(te,3)),I.setAttribute("uv",new bt(ne,2)),I.setIndex(De),I.computeVertexNormals(),U.add(new At(I,se)),J=[],te=[],ne=[],De=[]}let Q=[465,315,0,0],_e=[273,10,219,235],ae=[5,5,245,245],j=[2,276,508,20],Ae=[507,342,-502,167];function ue(U,I,me,ve,Se=Q,Pe=null){let Xe=J.length/3;for(let ke=0;ke<=I;ke++)for(let He=0;He<=U;He++){let Qe=He/U,Be=ke/I;J.push(...me(Qe,Be,He,ke));let Je=R(ve),et=Pe?Pe(Qe,Be):1;if(te.push(Je[0]*et,Je[1]*et,Je[2]*et),ne.push((Se[0]+Se[2]*Qe)/512,1-(Se[1]+Se[3]*(1-Be))/512),He&&ke){let je=Xe+ke*(U+1)+He;De.push(je-U-2,je-U-1,je,je,je-1,je-U-2)}}}let Ce=(U,I,me)=>[d(U[0],I[0],me),d(U[1],I[1],me),d(U[2],I[2],me)];function pe(U,I,me,ve,Se,Pe){ue(1,1,(Xe,ke)=>Ce(Ce(U,I,Xe),Ce(ve,me,Xe),ke),Se,Pe)}function re(U,I,me,ve,Se,Pe,Xe){let ke=U-ve/2,He=U+ve/2,Qe=I-Se/2,Be=I+Se/2,Je=me-Pe/2,et=me+Pe/2;for(let je of[ke,He])pe([je,Qe,Je],[je,Be,Je],[je,Be,et],[je,Qe,et],Xe);for(let je of[Qe,Be])pe([ke,je,Je],[He,je,Je],[He,je,et],[ke,je,et],Xe);for(let je of[Je,et])pe([ke,Qe,je],[He,Qe,je],[He,Be,je],[ke,Be,je],Xe)}function k(U,I,me,ve,Se=8){let Pe=new ye(...I).sub(new ye(...U)).normalize(),Xe=Pe.clone().cross(a(Pe.x)>.8?new ye(0,1,0):new ye(1,0,0)).normalize(),ke=Pe.clone().cross(Xe);ue(Se,1,(He,Qe)=>{let Be=Ce(U,I,Qe);return new ye(...Be).addScaledVector(Xe,me*s(h*He)).addScaledVector(ke,me*r(h*He)).toArray()},ve)}let we=U=>Math.sign(U)*f(a(U),.59);function Re(U,I,me=16){ue(me,U.length-1,(ve,Se,Pe,Xe)=>{let[ke,He,Qe,Be,Je]=U[Xe];return[ke+Be*we(r(h*ve)),He,Qe+Je*we(s(h*ve))]},I,_e,(ve,Se)=>.67+.41*r(Se*o))}function Oe(U,I,me,ve,Se,Pe,Xe,ke=20){ue(ke,3,(He,Qe,Be,Je)=>[U+ve*Se*[0,.73,1,1][Je],I+Pe*[.9,1,.94,.001][Je]*s(h*He),me+Pe*[.9,1,.94,.001][Je]*r(h*He)],Xe)}function Ue(U){let I=U*.365,me=p?-.012:0;re(I,.308,.117,.351,.159,.535,u);for(let ke of[-1,1])re(I+ke*.139,.238,.125,.037,.06,.604,y);re(I,.223,-.372,.491,.009,.503,_);for(let ke of[-1,1])re(I+ke*.236,.229,-.373,.003,.002,.461,F);for(let ke=0;ke<6;ke++)re(I,.23,-.51+.033*ke,.294,.003,.012,u);Re([[I,.358,.117,.193,.232],[I,.405,.123,.219,.267],[I,.452,.12,.221,.25],[I,.465,.115,.198,.23],[I,.466,.115,0,0]],_);for(let ke=0;ke<4;ke++)ue(6,4,(He,Qe)=>[I+(He-.5)*.287,.481+.014*r(Qe*o)+.02*(2*He-1)**2,-.124+.123*ke+Qe*.12],P,ae);function ve(ke,He,Qe=0){let Be=(He-.438)/.457;return[I+ke*(.142+.012*Be),He,.37+.119*Be-.032*r(o*Be)+.018*ke*ke+Qe]}let Se=p?6:m?3:4;for(let ke=0;ke<Se;ke++)ue(10,6,(He,Qe)=>ve(He*2-1,.438+.457*(ke+Qe*.978)/Se,-.014*r(o*Qe)),ke===Se-1&&(m||N)?F:P,ae,(He,Qe)=>(.78+r(o*He)*.22)*(.64+.36*r(o*Qe)**.4));Re([[I,.415,.42,.169,.066],[I,.68,.486,.186,.07],[I,.857,.553,.19,.063],[I,.893,.555,.179,.058],[I,.897,.555,0,0]],u);for(let ke of[-1,1]){let He=I+ke*.17;Re([[He,.427,.113,.046,.225],[He,.481,.108,.058,.241],[He,.53,.139,.05,.199],[He,.565,.222,.047,.13],[He,.591,.262,.021,.088],[He,.6,.271,0,0]],m||N?F:P);let Qe=[[.436,.164,.377,.052,.085],[.574,.172,.357,.06,.111],[.676,.178,.369,.054,.105],[.777,.176,.436,.046,.072],[.819,.178,.445,.052,.067],[.895,.18,.469,.06,.072],[.932,.173,.49,.051,.066],[.974,.148,.51,.048,.063],[1.01,.12,.516,.038,.055],[1.021,.11,.517,.028,.032]];Re(Qe.map(([Je,et,je,M,H])=>[I+ke*et,Je,je,M,H]),m||N?F:P,18),ue(Qe.length-1,1,(Je,et,je)=>{let[M,H,$,ce,O]=Qe[je];return[I+ke*(H+(et-.5)*.004),M,$-O-.0012]},w,j),ue(Qe.length-1,1,(Je,et,je)=>{let[M,H,$,ce,O]=Qe[je];return[I+ke*(H+ce+.001),M,$-O*.16+(et-.5)*.004]},m?w:y,j),ue(15,1,(Je,et)=>ve(ke*(.76+.022*et),.451+Je*.43,-.016),w,j);let Be=I+ke*.199;Oe(Be,.44,.332,ke,.021,.041,u),Oe(Be+ke*.017,.44,.332,ke,.009,.025,y,12),Oe(Be+ke*.025,.44,.332,ke,.003,.021,u,12);for(let Je=0;Je<3;Je++)re(Be+ke*.029,.44,.323+.009*Je,.003,.018,.003,y);if(ke!==U){re(I+ke*.212,.609,.352,.004,.033,.061,u);for(let Je=0;Je<3;Je++)re(I+ke*.215,.611,.343+.008*Je,.004,.015,.004,Je===2?y:w)}}if(p){re(I,.914,.55,.351,.067,.127,P);for(let ke of[-1,1])k([I+ke*.069,.94,.533],[I+ke*.069,1.02,.533],.008,D)}else{for(let ke of[-1,1]){let He=(Be,Je,et)=>{let je=we(s(h*Be)),M=we(r(h*Be));return[I+ke*(.063+je*(.034+Je)),.934+me+M*(.019+Je*.54)+je*.003,et+M*.003]};ue(32,3,(Be,Je,et,je)=>He(Be,[.015,.012,.004,0][je],[.477,.454,.454,.464][je]),y),ue(32,1,(Be,Je)=>He(Be,0,.464+Je*.117),u);let Qe=(Be,Je)=>{let et=s(h*Be),je=r(h*Be),M=1/l(a(et),a(je)),H=[I+ke*(.063+.063*et*M),.934+me+.048*je*M,.484+.007*je*M];return Ce(He(Be,.011,.469),H,Je)};ue(32,1,Qe,P),ue(32,1,(Be,Je)=>{let et=Qe(Be,Je);return et[2]=.581-.002*Je,et},u),ue(32,1,(Be,Je)=>{let et=Qe(Be,1);return et[2]=d(et[2],.58,Je),et},_)}for(let ke of[-1,1])re(I+ke*.137,.935+me,.538,.034,.101,.102,P)}let Pe=p?1.155:m?1.201:1.18,Xe=p?.992:.974;Re([[I,Xe-.006,.553,0,0],[I,Xe,.553,.105,.054],[I,Xe+.026,.553,p?.145:.127,.072],[I,1.065,.553,p?.145:.121,.074],[I,Pe-.035,.552,p?.145:.118,.071],[I,Pe-.012,.553,.106,.061],[I,Pe,.553,.084,.044],[I,Pe+.003,.553,0,0]],P,24),ue(8,3,(ke,He)=>[I+(ke-.5)*.163,1.052+He*.057,.4777+.005*(2*ke-1)**4],16777215,Ae);for(let ke of[-1,1])ue(5,1,(He,Qe)=>[I+ke*(.092+.003*Qe),1.014+He*.11,.485+.008*(2*He-1)**2],w,j);re(I-U*.228,.501,.285,.037,.081,.066,u),re(I-U*.228,.544,.285,.031,.01,.047,12262932)}re(0,.182,.236,1.59,.077,2.36,b),re(0,.312,.548,.204,.185,.63,u),re(0,.455,.479,.188,.127,.473,_),Re([[0,.509,.477,.089,.224],[0,.526,.477,.095,.226],[0,.541,.477,.09,.222],[0,.546,.477,.081,.204],[0,.547,.477,0,0]],P,24);for(let U of[-1,1])ue(1,1,(I,me)=>[U*(.066+.003*me),.548,.331+.29*I],w,j);if(re(0,.528,.245,.062,.012,.009,y),re(0,.5,1.375,1.543,.665,.407,_),re(0,.83,1.416,1.553,.045,.485,u),g){re(0,.428,.982,1.437,.214,.478,P),re(0,.699,1.246,1.421,.381,.14,P),Re([[0,.527,1.11,.148,.083],[0,.561,1.126,.153,.098],[0,.832,1.19,.149,.087],[0,.875,1.19,.122,.067],[0,.88,1.192,0,0]],P,24),re(0,.812,1.093,.071,.017,.011,u),re(0,.812,1.086,.056,.006,.004,y);for(let U of[-1,1])k([U*.106,.813,1.1],[U*.106,.569,1.036],.0017,F,4),re(U*.127,.552,1.021,.045,.026,.045,u),re(U*.127,.566,1.021,.034,.005,.022,9508376)}else{re(0,.472,1.061,1.491,.658,.411,_);for(let U of[-1,1]){k([U*.683,.684,1.244],[-U*.683,1.031,.945],.022,v?F:y,10);for(let I=0;I<3;I++){let me=.722+.02*I;k([U*.683*(1-2*me),d(.684,1.031,me),d(1.244,.945,me)],[U*.683*(1-2*(me+.011)),d(.684,1.031,me+.011),d(1.244,.945,me+.011)],.0228,I===0?w:u,10)}re(U*.678,1.023,.951,.108,.058,.059,u),k([U*.678,1.023,.951],[U*.678,.787,1.007],.019,_)}re(0,.858,1.093,.081,.045,.056,u);for(let U of[-1,1])k([U*.021,.858,1.061],[U*.021,.858,1.056],.006,y,6);for(let U of[-1,1])re(U*.067,.664,.853,.125,.124,.024,u);for(let U of[-1,1])for(let I=0;I<5;I++)re(U*.067,.619+I*.021,.84,.109,.007,.009,_)}for(let U of[-1,1]){if(Ue(U),g){let me=U*.37;for(let ve=0;ve<5;ve++)ue(8,4,(Se,Pe)=>[me+(Se-.5)*.421,.514+(ve+.998*Pe)*.074,1.038+.138*(ve+Pe)/5-.014*r(Pe*o)+.035*(2*Se-1)**2],P,ae);Re([[me,.879,1.219,.154,.058],[me,.968,1.235,.15,.068],[me,1.008,1.239,.111,.042],[me,1.009,1.239,0,0]],P)}re(U*.776,.524,.332,.075,.586,2.342,_),re(U*.743,.795,.37,.07,.044,1.32,u),re(U*.703,.768,.346,.007,.005,1.23,w);let I=(me,ve)=>{let Se=-.267+me*.894;return[U*(.73-.026*r(o*me)*r(ve*o)),.513+.042*me+ve*(.21-.047*me),Se]};ue(16,7,I,F,ae,(me,ve)=>.39+.49*r(ve*o)),ue(16,1,(me,ve)=>{let Se=I(me,.9+ve*.016);return Se[0]-=U*.002,Se},w,j),re(U*.698,.697,-.124,.054,.065,.176,u),re(U*.664,.696,-.121,.019,.021,.123,D),re(U*.66,.684,-.121,.011,.005,.12,y),re(U*.663,.676,-.183,.01,.006,.02,12466471),re(U*.678,.696,-.191,.044,.034,.016,y),re(U*.69,.514,.091,.1,.057,.692,u),re(U*.696,.551,.198,.081,.035,.433,P),ue(1,1,(me,ve)=>[U*.654,.561+.003*ve,.035+.349*me],w,j),k([U*.661,.541,.067],[U*.684,.665,-.079],.021,y);for(let me=0;me<3;me++)re(U*.673,.546,-.216+me*.046,.036,.016,.036,y),re(U*.673,.554,-.22+me*.046,.029,.001,.023,_),re(U*.673,.555,-.218+me*.046,.018,.002,.003,D);re(U*.704,.363,.157,.067,.073,.537,_),re(U*.707,.399,.157,.057,.011,.52,b),Oe(U*.744,.405,-.294,-U,.025,.095,y),Oe(U*.721,.405,-.294,-U,.003,.088,u),Oe(U*.717,.405,-.294,-U,.005,.044,_),ue(24,1,(me,ve)=>[U*.711,.405+s(h*me)*.078*ve,-.294+r(h*me)*.078*ve],_,ae);for(let me=-3;me<=3;me++){let ve=.015*me;re(U*.709,.41,-.294+ve,.002,.126,.004,u)}}fe(t);let Ye=p?3685184:2369325,We=g?1.37:1.087;ue(16,14,(U,I)=>[(U-.5)*1.29,1.315-.026*(2*U-1)**4-.024*(2*I-1)**4,-.226+I*(We+.233)],Ye);for(let U of[-1,1]){k([U*.772,.767,-.731],[U*.646,1.271,-.197],.041,Ye,12),k([U*.75,.815,-.716],[U*.62,1.276,-.201],.013,u,8),k([U*.636,1.266,-.215],[U*.62,1.245,We],.042,Ye,12);let I=(Pe,Xe)=>[U*d(.736,.62,Xe),.798+Xe*.47,d(.559,.692,Pe)+.012*Xe];ue(2,4,I,_);for(let Pe of[0,1])k(I(Pe,0),I(Pe,1),.015,u);re(U*.66,1.107,.621,.051,.061,.083,u);let me=[U*.66,1.105,.621],ve=[U*.636,.355,.448];ue(2,6,(Pe,Xe)=>{let[ke,He,Qe]=Ce(me,ve,Xe);return[ke-.021*U*r(Xe*o),He,Qe+.048*(Pe-.5)]},C,ae),re(U*.647,.815,.548,.019,.055,.053,y),re(U*.636,.814,.548,.003,.034,.032,u),Oe(U*.627,1.107,.621,-U,.007,.019,y);let Se=(Pe,Xe)=>[U*d(.749,.62,Xe),.811+Xe*.42,We+d(-.272,.015,Pe)*(.71+.29*(1-Xe))+.294*(1-Xe)];ue(4,5,Se,Ye),k(Se(0,0),Se(0,1),.018,u),k([U*.615,1.235,We],[U*.744,.812,We+.269],.038,_),re(U*.329,1.276,-.091,.434,.027,.18,_),re(U*.329,1.257,-.091,.184,.013,.105,y),re(U*.329,1.249,-.091,.174,.006,.096,_),re(U*.329,1.245,-.053,.059,.004,.006,y);for(let Pe=0;Pe<4;Pe++)re(U*.485,1.261,-.078-.009*Pe,.076,.003,.004,p?F:y);for(let Pe of[-1,1])re(U*(.341+Pe*.175),1.276,-.174,.042,.05,.026,u);k([U*.603,1.239,.002],[U*.56,1.212,.05],.012,_),k([U*.56,1.212,.05],[U*.56,1.212,.217],.012,_),k([U*.56,1.212,.217],[U*.603,1.239,.252],.012,_)}re(0,1.277,-.21,1.31,.053,.043,Ye),re(0,1.25,We,1.23,.073,.063,Ye),re(0,1.284,-.1,.152,.026,.181,u);for(let U of[-1,1])re(U*.037,1.269,-.1,.057,.006,.078,9800054);return fe(i),t}var Eo;function Z_(){if(!Eo){let t=7504,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:2048},i),r=new Float32Array(256*256);Eo=new Uint8Array(256*256*4);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=1e3,c=l;for(let f=(o>>3)-1;f<=(o>>3)+1;f++)for(let h=(a>>3)-1;h<=(a>>3)+1;h++){let d=2*((h&31)+32*(f&31)),m=a/8-h-s[d],p=o/8-f-s[d+1],v=m*m+p*p;v<l?(c=l,l=v):v<c&&(c=v)}r[o*256+a]=.25+.56*Math.min(1,4*(Math.sqrt(c)-Math.sqrt(l)))+i()*.24-.11}for(let o=0;o<256;o++){let a=i();for(let l=0;l<256;l++){let c=l+256*o,f=r[c+1&65535]-r[c-1&65535],h=r[c+256&65535]-r[c-256&65535];Eo[4*c]=127+136*f,Eo[4*c+1]=127+136*h,Eo[4*c+2]=r[c]*255,Eo[4*c+3]=255*(a*.7+i()*.3)}}}let e=new io(Eo,256,256,oi);return e.wrapS=e.wrapT=Li,e.anisotropy=2,e.generateMipmaps=!0,e.minFilter=yi,e.magFilter=Un,e.needsUpdate=!0,e}function u2(n){let e=new ye,t=new It(n),i=new Gi({vertexColors:!0,shininess:18,specular:2500404,side:_n});return i.trimBump=Z_(),i.onBeforeCompile=r=>{Object.assign(r.uniforms,{trimBump:{value:i.trimBump},dashLight:{value:e},meterColour:{value:t}}),r.vertexShader=`varying vec3 trimPos;attribute vec2 surface;varying vec2 response;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
trimPos=position;response=surface;`),r.fragmentShader=`uniform vec3 dashLight,meterColour;uniform sampler2D trimBump;varying vec2 response;varying vec3 trimPos;
`+r.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    float metallic=response.x;
    bool wheel=response.y>.5;
    float radius=length(trimPos.xy);
    vec2 grainUV=trimPos.xy+trimPos.z*vec2(.43,.92);
    vec4 grain=texture2D(trimBump,grainUV*mix(vec2(14.5,17.),vec2(3.,13.),metallic));
    normal=normalize(normal+vec3((grain.rg-.5)*mix(.28,.061,metallic),0.));
    float nap=grain.b-.6;
    float brush=grain.a-.5;
    vec3 albedo=diffuseColor.rgb;
    float ao=1.;
    if(!wheel && trimPos.y>.798){
     // Occlusion along the screen foot and the lower edge of the dash pad.
     float glassFoot=trimPos.z+.896-.112*trimPos.x*trimPos.x;
     ao*=.49+.51*smoothstep(.005,.13,glassFoot);
    }
    if(wheel){
     ao=.5+.50*smoothstep(-.009,.022,trimPos.z);
     ao*=.7+.3*smoothstep(.057,.078,radius)+.3*(1.-smoothstep(.05,.056,radius));
     if(radius>.148 && abs(trimPos.x)>.134 && metallic<.4){
      vec2 d=grainUV*243.;
      vec2 spacing=vec2(d.x+mod(floor(d.y),2.)*.5,d.y);
      float fade=1.-smoothstep(.51,1.4,length(fwidth(d)));
      float punch=1.-smoothstep(.13,.275,length(fract(spacing)-.5));
      ao*=1.-.75*fade*punch;
     }
    }else{
     float panel=smoothstep(.72,.83,trimPos.y);
     float inHood=1.-smoothstep(.181,.272,abs(trimPos.x-.365));
     ao*=(.55+.45*panel)*(1.-.48*inHood*(1.-smoothstep(.842,.912,trimPos.y)));
     ao*=.63+.37*smoothstep(-.846,-.54,trimPos.z);
     float contact=abs(abs(trimPos.x-.365)-.248);
     ao*=1.-.45*(1.-smoothstep(.015,.064,contact))*(1.-smoothstep(-.457,-.35,trimPos.z));
    }
    diffuseColor.rgb*=mix((1.+.44*nap)*.92,(1.+.28*brush)*.38,metallic);
  `).replace("#include <lights_phong_fragment>",`
    #include <lights_phong_fragment>
    material.specularShininess=mix(21.,76.,metallic);
    material.specularColor=mix(vec3(.016,.017,.021),vec3(.13,.135,.146),metallic)*(.86+nap*.46);
  `).replace("#include <opaque_fragment>",`
    vec3 view=normalize(vViewPosition);
    float edge=1.-clamp(dot(normal,view),0.,1.);
    vec3 ray=inverseTransformDirection(reflect(-view,normal),viewMatrix);
    float band=smoothstep(.06,.16,ray.y)*(1.-smoothstep(.27,.51,ray.y));
    float window=smoothstep(.03,.22,ray.y)*(1.-smoothstep(.47,.55,ray.y));
    float seam=abs(ray.x+.32*ray.y-.21);
    float warm=smoothstep(.86,1.,dot(ray,normalize(vec3(dashLight.z,.38,-.61))));
    float lit=dashLight.y;
    vec3 room=vec3(.074,.095,.137)*(.35+.45*ray.y+window*1.05)
       +vec3(.29,.40,.51)*band*(.24+.76*smoothstep(.014,.058,seam))
       +vec3(.92,.62,.32)*lit*warm*warm;
    room+=vec3(.04,.049,.06)*(.47+.53*ray.z);
    if(wheel)room+=meterColour*smoothstep(.35,.91,-ray.z)*.066;
    vec3 spec=room*(.47+.53*dashLight.x);
    vec3 facing=vec3(.019,.023,.032)*edge*edge*(.39+.61*dashLight.x);
    outgoingLight+=mix(facing+spec*(.032+.029*edge+.018*nap),spec*(.75+.48*edge+.27*brush)*(.39+.80*albedo),metallic);
    if(wheel)outgoingLight+=meterColour*(.003+.009*metallic)*(.75+.25*normal.z);
    outgoingLight*=ao;
    #include <opaque_fragment>
  `)},{lens:new hn({uniforms:{dashLight:{value:e}},transparent:!0,depthWrite:!1,side:_n,forceSinglePass:!0,vertexShader:`varying vec2 st;varying vec3 r;
   void main(){
    st=uv;
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    vec3 n=normalize(mat3(modelMatrix)*normal+vec3((uv-.5)*vec2(.23,.08),0.));
    r=reflect(normalize(p-cameraPosition),n);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec2 st;varying vec3 r;uniform vec3 dashLight;
   void main(){
    vec2 p=2.*st-1.;
    if(p.y>.97-.58*pow(abs(p.x),5.))discard;
    float edge=smoothstep(.75,1.,abs(p.x));
    float arc=r.y+.46*r.x;
    float line=smoothstep(.04,.08,arc)*(1.-smoothstep(.16,.52,arc));
    float flare=dashLight.y*(1.-smoothstep(.01,.28,abs(r.x-dashLight.z)));
    float a=.005+.10*edge+.079*line*(.29+.71*dashLight.x)+flare*.127;
    gl_FragColor=vec4(mix(vec3(.32,.48,.66),vec3(.96,.67,.33),flare),a);
    #include <colorspace_fragment>
   }`}),finish:i,update(r,o,a){let l=((r.s||0)+20)%40-20;e.set(+o,a,Math.max(-1,Math.min(1,-.3+l*.076)))}}}var jl=new ye;function Zi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jl.copy(e),jl[i]=0,jl.normalize();let c=.5*o/(o+a),f=1-jl.angleTo(n)/l;return Math.sign(jl[t])===1?f*c:a/(o+a)+c+c*(1-f)}var Jf=class extends Vi{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new ye,l=new ye,c=new ye(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,p=new ye,v=.5/s;for(let g=0,u=0;g<f.length;g+=3,u+=2)switch(a.fromArray(f,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),f[g+0]=c.x*Math.sign(a.x)+l.x*r,f[g+1]=c.y*Math.sign(a.y)+l.y*r,f[g+2]=c.z*Math.sign(a.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/m)){case 0:p.set(1,0,0),d[u+0]=Zi(p,l,"z","y",r,i),d[u+1]=1-Zi(p,l,"y","z",r,t);break;case 1:p.set(-1,0,0),d[u+0]=1-Zi(p,l,"z","y",r,i),d[u+1]=1-Zi(p,l,"y","z",r,t);break;case 2:p.set(0,1,0),d[u+0]=1-Zi(p,l,"x","z",r,e),d[u+1]=Zi(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),d[u+0]=1-Zi(p,l,"x","z",r,e),d[u+1]=1-Zi(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),d[u+0]=1-Zi(p,l,"x","y",r,e),d[u+1]=1-Zi(p,l,"y","x",r,t);break;case 5:p.set(0,0,-1),d[u+0]=Zi(p,l,"x","y",r,e),d[u+1]=1-Zi(p,l,"y","x",r,t);break}}};var{cos:jn,sin:Si,PI:fn}=Math,Is=2*fn,d2=[["T24",16763520,14562342,2631731,1,11119801],["T24 S",8447743,16753963,2238262,2,7700369],["R32",14743039,12784178,2698034,0,6515062],["K16",16758343,15705889,3157808,0,9541019],["S30",10217467,5608677,2305597,1,12699341],["H16",16758115,14335640,4469549,0,8945271],["V13",16750705,16413464,2761769,1,11512754],["X20",9823743,4752099,2435638,0,9016225],["M20",8255711,5429967,1978165,2,12110286],["F18",16742233,14099228,3154215,1,7895168]],Mn=658191,Wn=1316379,qn=4343637,Ql=10462385,Co=6646134,J_=n=>"#"+n.toString(16).padStart(6,"0"),$_=n=>new ye(...n),K_,j_;function Ud(n,e=0){let t=[],i=[],s=[],r=[],o=[],a=[];return{add(l,c,f,h,d,m=0,p=0,v=0,g=null){let u=i.length/3;l.rotateZ(v),l.rotateX(m),l.rotateY(p),l.translate(f,h,d);let{position:b,normal:_,uv:y}=l.attributes,D=new It(c),N=c===n||c===Ql||c===Co?1:c===qn?.57:0;i.push(...b.array),r.push(..._.array);for(let w=0;w<b.count;w++)s.push(D.r,D.g,D.b),t.push(N,e),g?o.push((g[0]+y.getX(w)*g[2])/1536,1-(g[1]+(1-y.getY(w))*g[3])/1024):o.push(1/1536,1-1023/1024);if(l.index)for(let w of l.index.array)a.push(u+w);else for(let w=0;w<b.count;w++)a.push(u+w);return u},mesh(l,c){let f=new Bt;for(let[d,m,p]of[["position",i,3],["color",s,3],["normal",r,3],["uv",o,2],["surface",t,2]])f.setAttribute(d,new bt(m,p));f.setIndex(a);let h=new At(f,c);return l.add(h),h}}}function Q_(n,e){let[t]=d2[n],i=J_(e),s="#ff422c",r=document.createElement("canvas");r.width=1536,r.height=1024;let o=r.getContext("2d"),a=(p,v,g,u,b)=>{o.fillStyle=b,o.fillRect(p,v,g,u)},l=(p,v,g,u,b=i,_=700)=>{o.font=_+" "+u+'px "Arial",sans-serif',o.fillStyle=b,o.textAlign="center",o.textBaseline="middle",o.fillText(p,v,g)};function c(p,v,g,u){o.fillStyle=u,o.beginPath(),o.arc(p,v,g,0,Is),o.fill()}function f(p,v,g,u,b,_,y){o.beginPath(),o.strokeStyle=y,o.lineWidth=_,o.arc(p,v,g,u,b),o.stroke()}function h(p,v,g,u,b,_,y){o.save(),o.translate(p,v),o.rotate(g),a(u,-_/2,b-u,_,y),o.restore()}a(0,0,1536,1024,"#07090b"),a(0,1010,14,14,"#ffffff");for(let p of[!0,!1]){let v=p?256:768,g=256,u=o.createRadialGradient(v,g,30,v,g,265);u.addColorStop(0,"#15151e"),u.addColorStop(.69,"#090c11"),u.addColorStop(1,i+"66"),c(v,g,255,u);let b=p?9:12,_=D=>(.79+D*1.42)*fn,y=p?([6,9].includes(n)?7.8:n===7?7:7.35)/b:1;f(v,g,207,_(0),_(y),48,i+"11"),f(v,g,240,_(0),_(y),2,i),f(v,g,192,_(0),_(1),1,i+"77"),f(v,g,82,0,Is,1,"#090d12");for(let D=0;D<42;D++)f(v,g,79+D*2,0,Is,1,D%3?"#ffffff0b":"#00000049");p&&(f(v,g,211,_(y),_(1),54,s+"4a"),f(v,g,237,_(y),_(1),10,s)),o.save(),o.shadowColor=i,o.shadowBlur=8;for(let D=0;D<=b*5;D++){let N=D/(b*5),w=_(N),F=D%5===0,P=N>y?s:i;h(v,g,w,F?197:217,237,F?10:4,P),F&&l(""+(p?D/5:D*4),v+158*jn(w),g+158*Si(w),p?49:36,P)}o.restore(),l(p?"\xD71000":"km/h",v,g+99,25,i),l(p?"r/min":t,v,g+133,23,"#eaeff8"),f(v,g,61,0,Is,2,"#312e30"),f(v,g,234,_(.214),_(.81),1.8,i+"a0"),f(v,g,249,0,Is,2,"#e7f5ff80")}let d=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abcdfg","","abefg"];for(let p=0;p<d.length;p++){let v=p*88,g=521;o.save(),o.translate(v+4,g+5),o.transform(1,0,-.058,1,7,0);for(let[u,[b,_,y]]of[[35,8,0],[63,36,1],[63,92,1],[35,120,0],[7,92,1],[7,36,1],[35,64,0]].entries())o.save(),o.translate(b,_),o.rotate(y*fn/2),o.beginPath(),o.moveTo(-27,0),o.lineTo(-20,-7),o.lineTo(20,-7),o.lineTo(27,0),o.lineTo(20,7),o.lineTo(-20,7),o.closePath(),o.fillStyle=d[p].includes("abcdefg"[u])?"#fff":"#0a0d10",o.fill(),o.restore();o.restore()}a(0,676,860,258,"#080d14"),l("FM",80,749,47),l("90.3",239,755,93),l("STEREO",446,744,30,"#e3e7ed"),l(t,696,747,53),l("AUDIO",695,792,26,"#bebdc8"),a(27,827,796,3,i);for(let p=0;p<31;p++)a(40+p*25.7,849,4,p%5===0?36:18,"#cad3df");a(342,837,8,68,s),l("88",42,910,32),l("108",807,910,32),a(912,688,612,165,"#09151b"),l("A/C",992,770,43),l("22.0\xB0",1176,777,81),l("AUTO",1404,769,44);for(let p=0;p<=9;p++){let v=25+p*86;l(p,v,976,42,p<8?i:s)}l("GEAR",1160,53,59),l("km/h",1160,142,64),l("RPM",1160,237,64),l(t,1274,372,126,"#e1e5ed",900),l("N I G H T    P A S S",1284,477,39,i);for(let p=0;p<2;p++){let v=p?30:51;o.fillStyle=p?"#080b11":"#ff3927",o.beginPath(),o.moveTo(1150,596-v),o.lineTo(1150+v,596+v*.69),o.lineTo(1150-v,596+v*.69),o.fill()}a(1002,900,515,116,"#12161c"),l("1    3    5",1258,930,54,"#dddce6"),l("2    4    R",1258,989,54,"#dddce6");let m=new xi(r);return m.colorSpace=nn,m.anisotropy=2,m}function p2(n,e={}){let[,t,i,s,r,o]=d2[n],a=hr(e),l=a?.dial??t,c=a?.accent??i,f=a?.dash??s,h=n===5,d=r===2,m=[0,4,6,8].includes(n),p=Number.isInteger(e?.paint)?e.paint:c,v=a?c:h?8608308:[0,4,6].includes(n)?o:p,g=n===3||n===7||n===9,u=new an,b=new an;b.rotation.order="XYZ",b.rotation.x=-.366,b.position.set(.365,.779,-.157),u.add(b),u.userData.rotor=b;let _=Ud(o),y=Ud(o),D=Ud(o,1),N=_,w=(M,H,$,ce,O,be,K,he=0,xe=0,ie=0)=>N.add(he?new Jf(O,be,K,1,he):new Vi(O,be,K),M,H,$,ce,xe,0,ie),F=(M,H,$,ce,O,be,K=22,he=0)=>N.add(new _s(O,O,be,K),M,H,$,ce,fn/2+he),P=(M,H,$,ce,O,be,K=0,he=38,xe=6,ie=0,x=Is)=>N.add(new lo(O,be,xe,he,x),M,H,$,ce,K,0,ie),L=(M,H,$,ce)=>N.add(new Cl(new _r(H.map($_)),ce||H.length*2,$,5,!1),M,0,0,0),C=(M,H,$,ce,O,be,K=0,he=16777215)=>y.add(new sn(O,be),he,H,$,ce,K,0,0,M);w(f,0,.678,-.651,1.554,.255,.482,.049),w(f,0,.687,-.427,1.543,.223,.137,h?.012:.039),w(Wn,0,.558,-.509,1.5,.195,.24,.034);function S(M,H,$=0){let ce=M*M,O=Math.pow(M/.77,12),be=H>.79?(H-.79)/.21:0,K=H<.15?(H-.15)/.15:0,he=.813+.021*(1-(H*2-1)**2)-.036*O-.038*be*be-.014*K*K+.008*M,xe=-.896+.531*H+.112*ce*(1-H)-.028*ce*H;return[M,he+$,xe]}function R(M,H,$,ce){let O=[],be=[];for(let he=0;he<=$;he++)for(let xe=0;xe<=H;xe++){let ie=he*(H+1)+xe;O.push(...ce(xe/H,he/$)),xe&&he&&be.push(ie-H-2,ie-1,ie,ie,ie-H-1,ie-H-2)}let K=new Bt;K.setAttribute("position",new bt(O,3)),K.setIndex(be),K.computeVertexNormals(),N.add(K,M,0,0,0)}let B=(M,H)=>Array.from({length:M+1},($,ce)=>H(ce/M));R(f,34,18,(M,H)=>S((M*2-1)*.771,H));for(let M of[-1,1]){R(Mn,22,4,(H,$)=>S(M*(.023+H*.575),.215+.099*$+.007*jn(fn*(H+.5)),.0015));for(let H=0;H<3;H++){let $=B(17,ce=>S(M*(.035+ce*.542),.233+H*.03+.007*jn(fn*(ce+.5)),.0037));L(2698545,$,.0027,19)}for(let H=0;H<12;H++){let $=M*(.042+H*.048),ce=B(3,O=>S($,.219+.091*O+.007*jn(fn*((Math.abs($)-.023)/.575+.5)),.0042));L(1514016,ce,.00125,2)}for(let H=0;H<4;H++){let $=B(8,ce=>S(M*(.611+.016*H+.023*ce),.423+ce*(.178-.008*H),.0026));L(790292,$,.0041,8),L(2369842,$.map(([ce,O,be])=>[ce+M*.0041,O+6e-4,be]),.0012,8)}}let W=.787;L(592655,B(29,M=>S(-.72+.86*M,W,.0017)),.0026,32);for(let M=0;M<2;M++)for(let H=0;H<67;H++){let $=-.624+H*.011,ce=S($,W+(M?.018:-.018),.0021);w(M?c:5396834,...ce,.0065,.0014,.0016,0,-.08)}L(921879,B(27,M=>S(-.618+.432*M,.515,.0015)),.0016,30);let V=[-.059,.833,-.632];N.add(new ao(1,16,8).scale(.019,.009,.016),725273,...V),F(Mn,-.059,.841,-.631,.008,.004,14,-1.38),w(Mn,-.417,.615,-.358,.458,.191,.018,.009),w(f,-.417,.614,-.351,.453,.185,.019,.009),w(Mn,-.417,.668,-.34,.124,.034,.01,.004),w(Co,-.417,.671,-.334,.096,.014,.009,.004),w(Wn,-.417,.763,-.355,.46,.014,.014,.004),w(v,-.417,.764,-.348,.456,.007,.006,.002),C([1042,305,468,136],-.285,.733,-.351,.09,.025,0,12107209);function ee(M,H,$,ce,O,be=!1){be?(F(Mn,M,H,O,.06,.013,32),P(o,M,H,O+.008,.058,.0038,0,46),P(qn,M,H,O+.008,.056,.003,0,46),P(Wn,M,H,O+.011,.051,.004)):(w(Co,M,H,O,$+.008,ce+.008,.012,.006),w(Mn,M,H,O+.006,$,ce,.012,.005));for(let K=-2;K<=2;K++){let he=be?Math.sqrt(.0025000000000000005-(K*.017)**2)*2:$-.004;w(3356997,M,H+K*.017,O+.012,he,.004,.016,0,.28),w(qn,M,H+K*.017,O+.021,he,.0014,.002,0,.28)}for(let K=-3;K<=3;K++){let he=be?Math.sqrt(.0025000000000000005-(K*.013)**2)*2:ce-.005;w(1908261,M+K*.013,H,O+.01,.003,he,.004)}w(Wn,M,H,O+.024,.031,.015,.012,.003),w(Ql,M,H+.0031,O+.03,.026,.003,.002);for(let K=-2;K<=2;K++)w(qn,M+K*.004,H-.001,O+.03,.0018,.004,.002)}for(let M of[-1,1])ee(M*.691,.71,.107,.092,-.355,m);w(Wn,0,.624,-.352,.317,.392,.091,.025),w(o,0,.623,-.323,.296,.378,.042,.018),w(Mn,0,.622,-.317,.288,.371,.042,.018),h?(w(8870982,0,.694,-.292,.276,.009,.008,.003),w(8870982,0,.57,-.292,.276,.009,.008,.003)):(g||d)&&w(v,0,.694,-.292,.248,.004,.008,.002);for(let M of[-1,1])ee(M*.076,.75,.119,.082,-.297,m);w(Wn,0,.748,-.276,.026,.04,.016,.003),C([1094,540,112,102],0,.748,-.267,.0215,.02),w(qn,0,.632,-.303,.263,.105,.023,.008),w(Mn,0,.632,-.294,.256,.1,.013,.005),C([0,676,856,258],0,.647,-.286,.165,.048);for(let M=0;M<6;M++)w(qn,(M-2.5)*.028,.599,-.284,.025,.018,.011,.003),w(Co,(M-2.5)*.028,.602,-.277,.007,.002,.003);let z=(M,H,$)=>{F(Mn,M,H,-.279,$,.021),P(o,M,H,-.269,$,.0018),F(qn,M,H,-.265,$*.9,.008),F(Wn,M,H,-.26,$*.79,.005),y.add(new Vi(.002,$*.29,.001),l,M,H+$*.64,-.256)};for(let M of[-1,1])z(.103*M,.638,.019);C([912,688,612,165],0,.551,-.295,.147,.036);for(let M=-1;M<=1;M++)z(.082*M,.496,.028);for(let M=0;M<=13;M++){let H=.14*fn+M*.72*fn/13;y.add(new Vi(.0018,.003,.0016),M<7?16735286:5551349,-.082+.034*jn(H),.496+.034*Si(H),-.292,0,0,H-fn/2)}w(Wn,0,.313,-.005,.235,.222,.624,.037),w(Wn,0,.39,-.31,.237,.135,.136,.015),w(qn,0,.42,-.092,.201,.029,.303,.012),w(Mn,0,.433,-.092,.193,.019,.293,.009),w(f,0,.438,.189,.194,.067,.224,.026);for(let M of[-1,1])w(Co,M*.089,.446,-.097,.004,.003,.279),w(M>0?c:qn,M*.07,.471,.194,.002,.002,.186);w(Mn,.124,.389,.045,.041,.058,.263,.015),w(Wn,.124,.435,.05,.031,.033,.226,.013,-.189),w(qn,.124,.455,-.044,.034,.034,.015,.005,-.189),F(Ql,.124,.458,-.057,.01,.023,16,.185);for(let M=-3;M<=3;M++)w(Co,.123,.445-M*.004,.006+M*.021,.033,.005,.004,.002,-.189);N.add(new _s(.024,.079,.079,12),Wn,0,.47,-.084),N.add(new _s(.012,.012,.098,16),Ql,0,.528,-.084);for(let M=0;M<6;M++){let H=Is*M/6;L(M%2?c:qn,[[.069*jn(H),.442,-.084+.069*Si(H)],[.04*jn(H),.482,-.084+.04*Si(H)],[.024*jn(H),.51,-.084+.024*Si(H)]],.0017,4)}N.add(new ao(.034,18,14),h?7687726:d?o:Wn,0,.575,-.084),F(Mn,0,.607,-.076,.022,.005,20,-1.32),C([1002,900,515,116],0,.61,-.075,.032,.023,-1.32);let se=.365,J=-.347,te=-.336,ne=Math.sin(te),De=jn(te),fe=.793,Q=(M,H,$)=>[se+M,fe+De*H-ne*$,J+ne*H+De*$],_e=[],ae=[],j=[],Ae=(M,H,$,ce)=>{let O=ce?0:512;F(Mn,...Q(M,H,0),$+.007,.027,48,te),P(o,...Q(M,H,.015),$+.003,.0026,te,56),P(qn,...Q(M,H,.017),$+.001,.0018,te,56),P(Wn,...Q(M,H,.016),$,.0026,te,50),y.add(new Sl($-.0015,48),16777215,...Q(M,H,.0155),te,0,0,[O,0,512,512]),F(qn,...Q(M,H,.021),$*.125,.008,24,te),P(Co,...Q(M,H,.025),$*.08,$*.011,te,24,4),F(Mn,...Q(M,H,.0255),$*.077,.005,20,te);let be=new Bt,K=[],he=[],xe=[];for(let x=-2;x<=2;x++){let A=K.length/3;K.push(x*.00162,-$*.235,0,x*84e-5,$*.918,0);let T=new It(x?Math.abs(x)===1?16724500:11927556:16762777);he.push(...T.toArray(),...T.toArray()),A&&xe.push(A-2,A,A+1,A+1,A-1,A-2)}be.setAttribute("position",new bt(K,3)),be.setAttribute("color",new bt(he,3)),be.setIndex(xe);let ie=new At(be,new wn({vertexColors:!0,side:_n}));ie.rotation.x=te,ie.position.set(...Q(M,H,.019)),u.add(ie),_e.push({needle:ie,rpm:ce})},ue=(M,H,$,ce,O,be,K)=>{let he=C([0,521,88,141],...Q(M,H,.017),$,ce,te,K);ae.push({i:he,key:O,n:be,last:-1})};function Ce(M,H,$){for(let ce=0;ce<3;ce++)ue(M+(ce-1)*$*1.045,H,$,$*1.63,0,2-ce,l);r===1?C([1030,88,260,103],...Q(M,H-.989*$-.004,.017),$*1.55,$*.5,te):r===2&&C([1030,88,260,103],...Q(-.111,-.027,.018),.047,.016,te)}function pe(M,H,$){ue(M,H,$,$*1.63,1,0,16759638),C([1030,0,260,98],...Q(M,H+$*1.16,.017),$*1.42,$*.49,te)}let re=(M,H,$,ce,O,be)=>{let K=y.add(new sn($,ce),2106666,...Q(M,H,.021),te);j.push({i:K,n:O,count:be,col:new It(O/be>.84?16725023:O/be>.7?16760129:l)})};w(Mn,se,fe-.017,J-.034,.483,.197,.093,.03,te),w(527120,se,fe-.002,J-.011,.475,.173,.037,.016,te);let k=(M,H,$,ce,O=.003)=>{w(qn,...Q(M,H,.0078),$+O,ce+O,.009,.004,te),w(Mn,...Q(M,H,.011),$,ce,.008,.003,te),w(527120,...Q(M,H,.014),$-.004,ce-.004,.003,.001,te)};if(r===0)k(0,-.001,.061,.111),w(qn,...Q(0,.004,.016),.052,.001,.001,0,te),Ae(-.098,.001,.062,!0),Ae(.098,.001,.062,!1),pe(0,.023,.0195),Ce(0,-.013,.018);else if(r===1){k(-.108,.003,.048,.086),k(.11,-.009,.067,.069),Ae(0,-.006,.071,!0),Ce(.11,-.004,.019),pe(-.108,-.003,.025);for(let M=0;M<12;M++)re(-.052+M*.0094,.073,.007,.006,M,12)}else{k(.007,.007,.305,.127,.005),w(qn,...Q(.025,-.005,.016),.001,.06,.001,0,te),w(qn,...Q(.095,-.005,.016),.001,.06,.001,0,te),Ce(-.029,-.002,.028),pe(.067,-.009,.024),C([0,944,832,67],...Q(.006,.054,.018),.203,.018,te);for(let M=0;M<36;M++)re(-.093+M*.00535,.034,.0046,.015,M,36);C([1042,305,468,136],...Q(-.115,-.004,.018),.055,.018,te),C([1030,185,260,92],...Q(.12,.002,.018),.041,.014,te)}let we=(M,H,$)=>{let ce=Math.abs(M),O=h?.899:d?.893:.908;return[se+M*(.245+$*.008),O-.015*ce*ce-(h?.045:.085)*ce**(h?12:5)+$*.017-(H+.32)**2*3.7,H]},Re=[];for(let M=0;M<=32;M++)Re.push(we(M/16-1,-.315,0));L(f,Re,.011,38),L(Mn,Re.map(([M,H,$])=>[M,H-.006,$+.008]),.004,38);let Oe=new Bt,Ue=[],Ye=[];for(let M=0;M<=6;M++)for(let H=0;H<=32;H++){Ue.push(...we(H/16-1,-.311-M*.033,.33));let $=M*33+H;M&&H&&Ye.push($-34,$-33,$,$-34,$,$-1)}Oe.setAttribute("position",new bt(Ue,3)),Oe.setIndex(Ye),Oe.computeVertexNormals(),_.add(Oe,f,0,0,0);for(let M of[-1,1])w(Mn,se+M*.245,.752,-.359,.021,.129,.102,.009),w(Wn,se+M*.105,.74,-.286,.13,.019,.019,.006,0,.22*M),w(Wn,se+M*.159,.751,-.286,.041,.026,.026,.007,0,.22*M);F(Mn,se,.746,-.238,.054,.168,28,-.366),N=D;let We=.17,U=h?0:.061;for(let M of[0,fn]){let H=h?3876895:1777705,$=h?6242092:1579808;P(H,0,0,0,We,.0204,0,16,16,M-.56,1.12);let ce=M===0?U:0;for(let O of[-1,1]){let be=fn/2-.56-ce;P($,0,0,0,We,.0204,0,16,16,M+(O>0?fn/2+ce:.56),be);let K=M+O*.56,he=new lo(.02036,.00125,4,16);he.rotateY(fn*.5),he.rotateZ(K+fn/2),N.add(he,Mn,We*jn(K),We*Si(K),0)}N.add(new ao(1,16,10).scale(.021,.032,.022),H,jn(M)*.145,.047,.004)}if(P(Mn,0,0,.012,.154,.002,0,94,5),!h){P(d?16759328:c,0,0,0,We,.0204,0,6,16,fn/2-U,U*2);for(let M of[-1,1]){let H=fn/2+M*U,$=new lo(.02036,8e-4,4,16);$.rotateY(fn*.5),$.rotateZ(H+fn/2),N.add($,Mn,We*jn(H),We*Si(H),0)}}let I=152;for(let M=0;M<I;M++){let H=Is*(M+.5)/I;if(Math.abs(Si(H))<.21)continue;let $=.1548*jn(H),ce=.1548*Si(H),O=new _s(79e-5,76e-5,.0054,3,1,!0);O.rotateY(H),O.rotateZ(M%2===0?.26:-.26),O.rotateX(M%2===0?.47:-.47),N.add(O,c,$,ce,.01372,0,0,H)}let me=h?[.14,fn-.14]:d?[.045,fn-.045,1.415*fn,1.585*fn]:g?[.015,fn-.015,fn*1.5]:[.128,fn-.128,fn*1.5],ve=(M,H,$,ce)=>{let O=new Ys;O.moveTo(.039,-M-.005),O.lineTo(.14,-M),O.lineTo(.161,-M-.003),O.lineTo(.161,M+.003),O.lineTo(.14,M),O.lineTo(.039,M+.005),O.closePath();for(let K=0;K<3;K++){let he=new so;he.absarc(.074+K*.025,0,.0084,0,Is,!0),O.holes.push(he)}let be=new oo(O,{depth:$,bevelEnabled:!0,bevelSize:ce,bevelThickness:ce,bevelSegments:1,steps:1,curveSegments:9});return be.translate(0,0,H),be},Se=g||d,Pe=Se?null:K_??=ve(.017,.008,.006,8e-4),Xe=Se?null:j_??=ve(.019,-.008,.015,.0012);for(let M of me){let H=($,ce)=>[jn(M)*$-Si(M)*ce,Si(M)*$+jn(M)*ce];if(Se)w(Wn,...H(.091,0),-.003,.14,.047,.023,.009,0,M),w(o,...H(.091,0),.007,.125,.037,.015,.005,0,M),w(Wn,...H(.102,0),.013,.087,.024,.009,.004,0,M),w(c,...H(.106,0),.018,.055,.003,.0018,0,0,M);else{N.add(Xe.clone(),Mn,0,0,0,0,0,M),N.add(Pe.clone(),o,0,0,0,0,0,M);for(let $ of[-1,1])w(qn,...H(.098,$*.016),.01425,.087,82e-5,78e-5,0,0,M)}}if(g)w(1645601,0,0,.008,.144,.111,.037,.017),w(592396,0,0,.021,.124,.093,.015,.007),w(2040359,0,0,.024,.119,.088,.013,.006);else{F(Mn,0,0,.001,.061,.033,38),P(o,0,0,.019,.052,.0025);for(let M=0;M<6;M++){let H=Is*M/6;P(Mn,.046*jn(H),.046*Si(H),.019,.005,.001,0,9,4),F(Ql,.046*jn(H),.046*Si(H),.019,.0041,.003,10),F(Wn,.046*jn(H),.046*Si(H),.021,.0021,.0015,6)}F(qn,0,0,.021,.036,.013,36),F(Wn,0,0,.029,.033,.006,36)}for(let M of[-1,1])w(o,M*.009,0,.033,.025,.006,.002,0,0,M*.66);w(c,0,.005,.033,.01,.004,.002);let{finish:ke,lens:He,update:Qe}=u2(l),Be=new At(new sn(.417,.155,8,3),He);Be.position.set(...Q(0,-.004,.029)),Be.rotation.x=te,u.add(Be);let Je=new wn({vertexColors:!0,map:Q_(n,l),side:_n});_.mesh(u,ke),D.mesh(b,ke);let{color:et,uv:je}=y.mesh(u,Je).geometry.attributes;return je.setUsage(xf),et.setUsage(xf),u.userData.drive=(M,H,$=0)=>{Qe(M,H,$);let ce=Math.max(0,M.rpm||0),O=Math.max(0,Math.round(M.speed||0));b.rotation.z=-(M.steer||0)*(1.536-.32*Math.min(O/120,1));for(let{needle:xe,rpm:ie}of _e)xe.rotation.z=fn*(1.5-.79-Math.min(1,ie?ce/9e3:O/240)*1.42);let be=!1,K=!1;for(let xe of ae){let ie=xe.key?M.gear??1:Math.floor(O/10**xe.n),x=xe.key&&M.gear===0?11:!ie&&xe.n?10:ie%10;if(x!==xe.last){for(let A=0;A<4;A++)je.setX(xe.i+A,(x+(A&1))*88/1536);be=!0,xe.last=x}}let he=.024;for(let xe of j){let ie=r===1?(ce-3700)/4250>xe.n/xe.count:ce/9e3>xe.n/xe.count;if(xe.on===ie)continue;let x=xe.col;for(let A=xe.i;A<xe.i+4;A++)et.setXYZ(A,ie?x.r:he,ie?x.g:he,ie?x.b:he);xe.on=ie,K=!0}be&&(je.needsUpdate=!0),K&&(et.needsUpdate=!0),Je.color.setScalar(H?.92:1.08+Math.min(1,$)*.05)},u.userData.drive({rpm:950,speed:0,gear:1,steer:0},!0,0),u}var Nd=(n,e,t)=>Math.min(t,Math.max(e,n)),Fd=Math.max,e4=Math.min,t4=[1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37],$f=class{constructor(e,t){this.id=e,this.look=t,this.ride={sway:0,dive:0,previous:0,gear:0,kick:0};let i=this.scene=new ss,s=this.body=new an,r=this.salon=f2(e,t),o=this.dash=p2(e,t);i.add(s),s.add(r,o),this.cam=new Bn(62,1,.012,9),this.fill=new ho(16774893,7766171,1.6),this.key=new Ms(16771543,1.85),this.key.position.set(-2,4,-1),this.rim=new Ms(12771071,.9),this.rim.position.set(1,2,3),this.pulse=new Ms(16757606,0),this.pulse.position.set(.9,2,-1.5),i.add(this.fill,this.key,this.rim,this.pulse)}light(e,t,i=0){this.fill.intensity=t?1.6:.57,this.key.intensity=t?1.85:.4,this.rim.intensity=t?.9:.63,this.pulse.intensity=t?0:i*2.3,this.dash.userData.drive(e,t,i)}dispose(){let e=new Set;this.scene.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let i of[t.material].flat()){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose()}frame(e,t=!1){let i=this.body,s=this.id,r=(t4[s]-.82)/.48;i.scale.set(1,e?r:1,1),i.position.set(0,e?.82*(1-r):0,e?s===8?-.31:s===3||s===9?-.1:0:0),this.hands&&(this.hands.visible=t),this.side&&(this.side.visible=!1);let o=this.salon.userData.shell;o&&(o.visible=!e,o.scale.set(t?1.074:1,1,1),o.position.set(0,t?.022:0,t?.073:0))}glass(e,t,i,s){this.frame(!0),this.light({rpm:920,gear:0,speed:0,steer:0},!0),e.setRenderTarget(i),e.render(this.scene,t),e.setRenderTarget(null),s.cabinTex.value=i.texture,s.paneSize.value.set(e.domElement.width,e.domElement.height)}inspect(e,t,i,s,r){this.frame(!1),this.light(r,!0);let o=this.cam;o.aspect=e.domElement.width/e.domElement.height,o.fov=60+Fd(0,1.69-o.aspect)*22,s?(o.position.set(.025,1.08,-.32),o.rotation.set(-.265+i,Math.PI+t,0,"YXZ")):(o.position.set(.265,1.088,.433),o.rotation.set(-.421+i,.235+t,0,"YXZ")),o.updateProjectionMatrix(),e.render(this.scene,o)}race(e,t,i,s,r,o,a,l,c){this.hands||(this.hands=h2(this.id,this.look),this.body.add(this.hands)),a&&!this.side&&(this.side=l2(this.id,this.look,a.tex),this.body.add(this.side)),this.frame(!1,!0),this.side&&(this.side.visible=!!a);let f=this.cam;f.aspect=e.domElement.width/e.domElement.height;let h=Nd((1.98-f.aspect)/.9,0,1),d=this.salon.userData.shell;d&&(d.scale.x=1.069-.133*h,d.position.z=.073-.059*h),this.side&&this.side.position.set(.012-.024*h,.002-.079*h,-.018-.286*h);let m=(t.s+s/2)%s-s/2,p=Math.exp(-.02*m*m),v=this.ride,g=Math.min(.066,l||0),u=e4(1,t.speed/146),b=Nd(t.steer*.73+(t.lateral||0)*.13,-1,1),_=(t.speed-v.previous)/Fd(.012,g),y=t.brake*.63+Nd(-_/67,-.37,.47);v.previous=t.speed,v.gear!==t.gear&&(v.gear&&g>0&&(v.kick=.006),v.gear=t.gear),v.kick*=Math.exp(-g*10),v.sway+=(b*u-v.sway)*(1-Math.exp(-g*7)),v.dive+=(y-v.dive)*(1-Math.exp(-g*7.5));let D=v.sway,N=v.dive,w=v.kick,F=u*(.0011*Math.sin(.71*t.s)+83e-5*Math.sin(1.71*t.s+.7)+.0017*Math.sin(.28*t.s));f.position.set(.365-.028*D,1.079-.012*N+F,.26-.017*N+.012*u-w),f.rotation.set(-.082-.017*N+w,.058-.057*D,.015*D+.4*F,"YXZ"),f.fov=59+Fd(0,1.75-f.aspect)*13,f.updateProjectionMatrix(),this.pulse.position.set(-1.92,3.45,m*.64),this.light(t,i,p);let P=i?.88+.11*Math.sin(.151*t.s)+.09*Math.cos(.38*t.s):1;this.key.intensity*=P*(r?.88:1),i||(this.fill.intensity=.56+(r?.07:0)+.21*c,this.key.intensity=.54,this.rim.intensity=.83+p*.91,this.pulse.intensity=p*(r?2.34:2.75)),this.hands.userData.drive(t,this.dash.userData.rotor.rotation.z),e.autoClear=!1,e.clearDepth(),e.render(this.scene,f),e.autoClear=!0}};var cs=Math.PI,ec=(n,e,t)=>Math.min(t,Math.max(e,n)),Da=(n,e,t)=>n+(e-n)*t,kd=new Map,g2=new Map,n4=new Pl;function x2(n){if(!kd.has(n)){let e;g2.set(n,new Promise(i=>e=i));let t=n4.load(ART[n],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=Li,t.anisotropy=4,kd.set(n,t)}return kd.get(n)}function nc(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new xi(i);return s.colorSpace=nn,s.anisotropy=4,s}function m2(){let n=new ss,e=new Ms(16770501,2);return e.position.set(5,8,1),n.add(e,new ho(14084863,5462388,1.45)),n}function ti(n,e,t=0,i=0){let s=n.points,r=ec(Math.floor(e/2),0,s.length-2),o=e*.5-r,a=s[r],l=s[r+1],c=Da(a.dir,l.dir,o),f=Da(a.x,l.x,o),h=Da(a.y,l.y,o)+i,d=Da(a.z,l.z,o);return{x:f+Math.cos(c)*t,y:h,z:d+Math.sin(c)*t,a:c,w:Da(a.w,l.w,o),k:Da(a.k,l.k,o),s:e}}function i4(n){let e=n.points,t=0;e.forEach((i,s)=>{let r=e[Math.min(s+1,e.length-1)],o=e[Math.max(s-1,0)],a=Math.atan2(r.x-o.x,o.z-r.z);for(;a-t>cs;)a-=2*cs;for(;a-t<-cs;)a+=2*cs;i.dir=t=a})}function s4(n){let e=new Set;n.removeFromParent(),n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[t.material].flat())if(i){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s);for(let s of Object.values(i.uniforms||{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose()}var v2=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,r4=`
precision highp float;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
uniform sampler2D asphalt,rock,grass,cement,leaves,skyTex,roadMark;
uniform vec2 skyScale,skyOffset;
uniform vec3 carLoc,dir,fog;
uniform float wet,night,period,driver,incline;
uniform vec4 rivalPose;
// Road quads carry the world XZ of their next two lamps. Intersect
// their reflected rays with the local road plane, then broaden the
// highlight along its direction to model a wet aggregate surface.
float lampStreak(vec2 anchor, vec2 ray, float height, float ripple){
 vec2 light=anchor-cameraPosition.xz;
 float len=max(1.,length(light));
 vec2 axis=light/len;
 float along=dot(ray,axis);
 float across=dot(ray,vec2(-axis.y,axis.x));
 float at=len*height/(6.96+height);
 float scale=.095+.041*max(along,0.);
 float miss=across/scale+ripple;
 float longMiss=(along-at)/(.56+at*.58);
 float lobe=1./(1.+miss*miss+longMiss*longMiss);
 return (lobe*.43+lobe*lobe*1.35)*smoothstep(.1,1.,along)
        *smoothstep(0.,4.0,len-along)*(1.-smoothstep(43.,76.,len));
}
void main(){
 float s=vP.x, d=vP.y, w=vP.z, ty=vT.x;
 vec3 col;
 vec3 dif=vPos-carLoc;
 float r=length(vPos-cameraPosition);
 float forward=dot(dif,dir);
 float across=dot(dif,vec3(-dir.z,0.,dir.x));
 float lampS=abs(mod(s+period*.5,period)-period*.5);
 float lampD=d+w-1.37;
 float lightPool=exp(-lampS*lampS*.011-lampD*lampD*.026);
 // A broad sodium spill surrounds the bright centre of the lit road.
 lightPool*=.58+.65*lightPool;
 vec3 gold=vec3(1.,.56,.241);
 vec3 blue=vec3(.45,.74,1.);
 float beam=(1.-smoothstep(2.2+max(0.,forward)*.16,4.6+max(0.,forward)*.29,abs(across)))*smoothstep(.4,4.,forward)*(1.-smoothstep(18.,56.,forward));
 beam*=1.-smoothstep(3.,10.,abs(dif.y));
 // Paired lamps with a broad near lobe and a cut-off that follows the road
 // grade. Lighting is modelled in the car's frame, including its yaw.
 if(driver>.5){
   float ahead=max(0.,forward);
   float rise=dif.y-ahead*incline;
   float cutoff=1.-smoothstep(.72+ahead*.038,1.32+ahead*.076,rise);
   float off=abs(across);
   float side=off-.675-.052*ahead;
   float width=.94+.187*ahead;
   float ramp=smoothstep(.2,3.6,forward)*(1.-smoothstep(27.,69.,forward));
   float lobes=exp(-side*side/(width*width));
   float rim=(1.-smoothstep(2.4+.21*ahead,4.+.5*ahead,off));
   beam=ramp*cutoff*(lobes*.73+rim*.45);
 }
 float distFog=smoothstep(40.,256.,r);
 vec3 lux=mix(vec3(.99,.94,.88),vec3(.19,.28,.415),night);
 if(night<.5){
    // Project two differently scaled crowns in the direction of the sun.
    vec2 floorUV=vec2(d+s*.38,s-d*.4);
    vec2 c1=fract(floorUV*vec2(.101,.089));
    vec2 c2=fract(floorUV*vec2(.151,.133)+vec2(.34,.53));
    vec3 shade=texture2D(leaves,c1*.49+.005,1.65).rgb;
    vec3 shade2=texture2D(leaves,c2*.49+vec2(.505,.505),2.).rgb;
    float lit=smoothstep(.23,.42,shade.r*.52+shade2.b*.75);
    float canopy=clamp(.67+.44*sin(s*.092+d*.67)+.16*sin(s*.57-d*.31),.03,1.);
    float sunlit=1.-(1.-lit)*canopy*(ty<.5?.95:.4);
    lux*=mix(vec3(.32,.44,.63),vec3(1.26,1.15,1.01),sunlit);
 }
 // Soften the divergent outer parts of the headlight beam and keep
 // a cool centre, with a warmer shoulder under each sodium street lamp.
 float head=smoothstep(1.,5.,forward)*(1.-smoothstep(22.,48.,forward));
 float core=exp(-abs(across)*.56)*head;
 lux+=night*(gold*lightPool*1.14+vec3(.715,.82,1.)*(beam*.68+core*.42));
 if(ty<.5){
    float edge=w-abs(d);
    vec2 uv=vec2(d,s)*.15;
    vec3 stone=texture2D(asphalt,uv).rgb;
    float g=texture2D(asphalt,uv*3.32).g;
    float grain=texture2D(cement,uv*.45).g;
    col=(stone*.88+vec3(g*.25))*vec3(.9,.97,1.);
    col*=.925+.41*(grain-.38);
    // Repaired tarmac and broken-up darker grit at the shoulder.
    float repair=smoothstep(.445,.487,grain+g*.133+.037*sin(s*.52));
    col*=1.-repair*.105;
    float rim=1.-smoothstep(.01,.48,edge+g*.25-.1);
    col=mix(col,vec3(.242,.226,.161)*(grain*1.3+g),rim*.63);
    float mid=abs(d);
    float aa=clamp(fwidth(d)*.59,.005,.108);
    float white=max(1.-smoothstep(.065-aa,.065+aa,abs(edge-.28)),
                    1.-smoothstep(.052-aa,.052+aa,abs(mid-.126)));
    // Polished wheel paths, weathered paint, edge debris and inset studs.
    float lane=abs(mid-w*.5),track=lane-.76+.056*(grain-.33);
    float roll=exp(-track*track*9.);
    float wear=clamp(.66+.62*g+.31*(grain-.31),.55,1.);
    col*=.983-.148*roll+.04*grain;
    if(ty<-.25){
      vec2 st=vec2((mid-w*.5)/2.55+.5,fract(s/14.));
      if(d<0.)st.x=1.-st.x;
      white=max(white,texture2D(roadMark,st).r);
    }
    col=mix(col,vec3(.992,.988,.903)*wear,white);
    col*=1.-.42*(1.-smoothstep(.035,.8,edge));
    float grit=(g-.32)*1.77+(stone.r-.32)*1.02;
    col*=lux*(1.-.34*wet);
    // Water gathers outside the tyre tracks. A fine, laterally stretched
    // grain breaks up long highlights while the broad wash follows the sky.
    float path=1.-.27*roll;
    float oblique=smoothstep(1.,14.,r);
    float pool=clamp(.56+1.52*(grain-.32)+.71*grit,.12,1.);
    vec3 reflected=mix(vec3(.39,.519,.683),vec3(.15,.265,.43),night);
    if(wet>.5){
      vec2 down=vec2(projected.x,-projected.y)/projected.w*.5+.5;
      down.y=clamp(down.y+.035*grit-.09,.20,.98);
      vec3 skyRef=pow(texture2D(skyTex,skyOffset+down*skyScale,2.1).rgb,vec3(.4545));
      reflected=mix(reflected,skyRef,.39);
    }
    float sheen=wet*path*(.24+.63*pool)*(.42+.58*oblique);
    col+=reflected*sheen*(.88-.29*white);
    if(night>.5){
      vec3 eye=vPos-cameraPosition;
      vec3 norm=normalize(cross(dFdx(vPos),dFdy(vPos)));
      float height=clamp(abs(dot(eye,norm)),.84,5.2);
      float rip=(texture2D(asphalt,vec2(d*.34,s*1.7)).r-.32)*6.8+grit;
      float spec=lampStreak(vT.yz,eye.xz,height,rip)
                +lampStreak(vUv,eye.xz,height,rip);
      col+=gold*spec*(.115+wet*.82*path)*(1.-.48*white)*clamp(.78+grit*1.42,.2,1.5);
      col+=gold*lightPool*(.023+.115*wet)*(.8+grit);
      col+=blue*oblique*(.051+wet*.064)*(1.+grit);
    }
    white*=1.-smoothstep(36.,92.,r);
    col+=vec3(.130,.152,.16)*white*night*(.36+.64*wet);
    float spacing=abs(mod(s+3.,6.)-3.);
    if(spacing<.15&&r<39.){
      float stud=min(mid,abs(edge-.102));
      float cap=1.-smoothstep(.049,.078+aa,stud);
      float hit=cap*(1.-smoothstep(.04,.112,spacing));
      vec3 hue=mix(d<0.?vec3(1.,.28,.11):vec3(1.,.78,.31),vec3(.9,.96,1.),1.-step(.11,mid));
      col=mix(col,hue*(.81+night*beam*.71),hit*(1.-smoothstep(21.,39.,r)));
    }
    float line=min(abs(s-5.),abs(s-FINISH));
    if(line<.92){
      float square=mod(floor(s*2.5)+floor(d*2.5),2.);
      col=mix(col,vec3(.13+.68*square)*min(vec3(1.),lux+.3),.85);
    }
    // Light lost below the cuttings, and a soft-edged projection of the
    // rail and its uprights onto the road at dawn.
    float inset=smoothstep(0.,1.78,edge);
    float contact=1.-.48*exp(-edge*3.5)-.13*(1.-inset);
    if(night<.5&&d<0.){
      float slant=s-edge*.73;
      float post=abs(mod(slant+2.,4.)-2.);
      float bar=(1.-smoothstep(.23,.35,abs(edge-.92)))+.64*(1.-smoothstep(.05,.13,post))*(1.-smoothstep(1.,1.28,edge));
      if(abs(ty+.1)<.025||abs(ty+.6)<.025)bar=0.;
      float mast=abs(mod(slant+period*.5-.44,period)-period*.5);
      contact*=1.-.42*clamp(max(bar,1.-smoothstep(.066,.17,mast)),0.,1.);
    }
    // Diffuse leaf shadows under a streetlight, strongest near the banks.
    if(night>.5){
      float pattern=texture2D(grass,vec2(s*.151,d*.282+s*.098)).r;
      contact*=1.-(.12+.62*lightPool)*(1.-smoothstep(.09,.344,pattern))*(.5+.5*abs(d)/w);
    }
    col*=contact;
        if(driver>.5&&rivalPose.w>.0){
     vec2 diff=vPos.xz-rivalPose.xy;
     vec2 along=vec2(sin(rivalPose.z),-cos(rivalPose.z));
     float z=dot(diff,along),x=dot(diff,vec2(-along.y,along.x));
     float close=max(0.,-z-1.97);
     float ao=exp(-x*x*.74-z*z*.14);
     col*=1.-.53*ao;
     float fade=1.-smoothstep(1.3,7.74,close);
     float grainTail=clamp(.92+grit*1.9,.15,1.58);
     float lineX=abs(x+close*dot(normalize(cameraPosition.xz-rivalPose.xy),vec2(along.y,-along.x)))-.606;
     float smear=(.146+.095*close)*(.84+grainTail*.25);
     float tail=exp(-lineX*lineX/(smear*smear))*smoothstep(1.72,2.46,-z)*fade;
     col+=vec3(1.,.076,.017)*(tail*(.029+wet*.52)*grainTail+ao*.19)*rivalPose.w;
    }
// incoming lighting
 } else if(ty<1.5){
   vec2 leafUV=vUv;
   if(ty>1.1)leafUV.y+=max(0.,.66-vUv.y)*3.28;
   vec4 leaf=texture2D(leaves,leafUV);
   if(leaf.a<.58||min(leaf.r,leaf.b)>.57)discard;
   col=(leaf.rgb*max(.33,1.-min(leaf.r,leaf.b)*.88))*lux*vT.y*vec3(.86,1.,.91);
   col*=1.+.135*sin(vP.x*1.31+vP.y)*vec3(1.1,.51,-.52);
   col+=night*(leaf.g*.52+leaf.r*.45)*vec3(.042,.11,.187)*vT.y;
   col+=vec3(.006,.022,.038)*night;
 } else if(ty<2.5){
   vec3 rockCol=texture2D(rock,vUv).rgb;
   col=rockCol*lux*vT.y;
   if(ty>2.15)col*=vec3(.86,.75,.61);
   else col*=.69+texture2D(grass,vUv*2.4).g;
 } else if(ty<3.5){
   col=texture2D(grass,vUv).rgb*lux*vT.y;
 } else if(ty<4.5){
   vec3 mortar=texture2D(cement,vUv).rgb;
   if(ty>4.12){
     // Bank retaining blocks with a cap, weep holes and rain streaks.
     vec2 uv=vec2(s*.68,vUv.y);
     float seam=abs(fract(uv.x+.5)-.5);
     float slot=1.-smoothstep(.017,.046,length(vec2(fract(uv.x)-.18,(uv.y-.24)*.47)));
     mortar=mix(mortar,vec3(.42,.435,.445),.39);
     mortar*=.6+.75*texture2D(rock,uv*vec2(.83,.24)).r;
     mortar*=.87+.26*uv.y;
     mortar*=.43+.57*smoothstep(0.,.014,seam);
     mortar*=1.-slot*.92-.42*(1.-smoothstep(.01,.026,abs(uv.y-.87)));
   }else{
     // Precast kerb stones and slotted drains.
     mortar=mix(mortar,vec3(.456,.455,.47),.59);
     mortar*=.61+.39*smoothstep(.0,.021,abs(fract(s+.5)-.5));
     if(ty>4.02){
       mortar*=.56+.44*smoothstep(.04,.18,abs(mod(s+2.,4.)-2.));
       if(abs(mod(s+5.,12.)-6.)<.38&&vUv.y<.68)
        mortar=vec3(.11+.17*step(.57,fract(s*16.)));
     }
   }
   col=mortar*lux*vT.y;
 } else if(ty<5.5){
   // Roll-formed galvanised rails. The two bends carry narrow highlights,
   // expansion joints and recessed fasteners every four metres.
   float luma=min(1.3,lux.g);
   col=vec3(.497,.527,.562)*min(lux,vec3(1.31))*vT.y;
   col+=night*vT.y*(.094*blue+.036*gold);
   if(ty>5.05){
      float seam=abs(fract(s*.25+.5)-.5)*4.;
      float gap=1.-smoothstep(.013,.046,seam);
      float bright=pow(clamp(abs(vUv.y-.5)*2.,.0,1.),9.);
      float bolt=length(vec2(seam-.126,(vUv.y-.5)*.108));
      float ring=(1.-smoothstep(.012,.028,bolt))*(1.-smoothstep(10.,26.,r));
      col*=1.-.58*gap-.63*ring;
      col+=vec3(.18,.22,.28)*bright*(.35+.52*luma);
      col+=vec3(.76,.81,.85)*ring*(1.-smoothstep(.008,.017,bolt))*.81;
      col+=night*beam*vec3(.069,.113,.158)*vT.y;
      col*=.76+.5*texture2D(cement,vec2(s*.31,vUv.y*.051)).g;
      col+=gold*night*lightPool*bright*.16;
   }
 } else if(ty>6.25){
   // Paired scarlet and graphite pennants with diagonal racing stripes.
   vec2 f=vUv;
   float u=f.y+.32*f.x;
   float slash=step(.041,abs(fract(u*8.2)-.5)*.1)*step(.66,u)*step(u,1.);
   col=mix(vec3(.02,.03,.06),vec3(1.,.105,.035),vT.y);
   if(u<.51)col=mix(vec3(.93,.098,.054),vec3(.098,.12,.15),vT.y);
   if(slash>.5||abs(u-.51)<.033||u>1.205)col=vec3(.95,.96,.9);
   col*=(.66+.34*beam)*(.92+.08*sin(12.*f.x));
 } else {
   col=vT.y>.5?vec3(1.,.19,.055):vec3(1.,.92,.62);
   col*=.78+.28*beam;
 }
 if(driver>.5){
   vec3 excess=max(col-vec3(.65),vec3(0.));
   col=min(vec3(.65),col)+.343*excess/(excess+.343);
 }
 col=mix(col,fog,distFog*.85);
 if(r>110.){
   vec2 coord=skyOffset+(projected.xy/projected.w*.5+.5)*skyScale;
   vec3 horizon=pow(texture2D(skyTex,coord).rgb,vec3(.4545));
   col=mix(col,horizon,smoothstep(110.,206.,r));
 }
 gl_FragColor=vec4(col,1.);
}`;function y2(n){let e=[],t=[],i=[],s=[],r=[];return{quad(o,a,l,c,f,h=1,d=[0,0,1,0,1,1,0,1]){let m=e.length/3,p=f<=0&&h?.x!==void 0;for(let v of[o,a,l,c])e.push(v.x,v.y,v.z),i.push(v.s,v.d,v.w),p?s.push(f,h.x,h.z):s.push(f,Array.isArray(h)?h[s.length/3-m]:h,0);t.push(...d),r.push(m,m+1,m+2,m,m+2,m+3)},finish(){let o=new Bt;for(let[a,l,c]of[["position",e,3],["uv",t,2],["param",i,3],["tint",s,3]])o.setAttribute(a,new bt(l,c));return o.setIndex(r),o.computeBoundingSphere(),new At(o,n)}}}function o4(n,e,t,i){let s=t.route===3,r=!t.day,o=s?7371:1711,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=nc(s?768:1,s?768:1,(u,b,_)=>{if(s)for(let y=0;y<4;y++){let D=y*192;u.fillStyle=(r?["#10192e","#142133","#152137","#242a37"]:["#879095","#939592","#8f918e","#968b80"])[y],u.fillRect(D,0,192,_);for(let N=0;N<32;N++){let w=N*24,F=!1;u.fillStyle=r?"#354157":"#d3c8b5",u.fillRect(D,w+21,192,2);for(let P=0;P<8;P++){let L=D+P*24;P%2===0&&(F=a()>.57),u.fillStyle=r?"#060d1a":"#4b6070",u.fillRect(L+2,w+2,20,17);let C=r?["#ffd693","#97d2ff","#edd4b3","#74a8d2","#ffad63"]:["#b7c2c5","#d7b892","#a7b3b7","#496377","#7893a7"];u.fillStyle=C[Math.floor(a()*5)],u.globalAlpha=F?.65+a()*.35:.045+a()*.1,u.fillRect(L+3,w+4,18,14),u.globalAlpha=1,u.fillStyle=r?"#19212e":"#564e46",u.fillRect(L+12,w+4,1,14),a()<.38&&(u.fillStyle=r?"#3c4a5d":"#c0bfbb",u.fillRect(L+14,w+15,8,6))}}u.fillStyle=r?"#32425d":"#ccc0b2";for(let N=0;N<192;N+=48)u.fillRect(D+N,0,3,_)}});l.colorSpace=qi,l.wrapT=Li;let c=new hn({side:_n,uniforms:{...i,facades:{value:l}},vertexShader:v2,fragmentShader:`
   varying vec3 vT,vPos;
   varying vec4 projected;
   varying vec2 vUv;
   uniform sampler2D facades,skyTex,asphalt;
   uniform vec2 skyOffset,skyScale;
   uniform vec3 fog;
   uniform float night;
   void main(){
     vec2 coord=skyOffset+(projected.xy/projected.w*.5+.5)*skyScale;
     vec3 horizon=pow(texture2D(skyTex,coord).rgb,vec3(.4545));
     vec3 eye=vPos-cameraPosition;
     float dist=length(eye);
     vec3 col;
     if(vT.x<.5){
       col=texture2D(facades,vUv).rgb*vT.y;
       col+=mix(vec3(.16,.09,.08),vec3(.008,.014,.034),night);
     }else if(vT.x<1.5){
       col=mix(vec3(.39,.38,.4),vec3(.051,.092,.14),night)*vT.y;
     }else if(vT.x<2.5){
       vec2 seawater=vPos.xz*vec2(.009,.062);
       float noise=texture2D(asphalt,seawater).r;
       float swell=texture2D(asphalt,seawater*.12).r;
       float phase=vPos.z*3.42+sin(vPos.x*.52)+swell*18.;
       float rise=sin(phase+noise*4.)*(1.-smoothstep(1.,3.7,fwidth(phase)));
       vec3 deep=mix(vec3(.10,.275,.38),vec3(.018,.09,.175),night);
       vec3 lit=mix(vec3(1.,.672,.397),vec3(.50,.82,1.),night);
       float path=exp(-pow(abs(normalize(eye.xz).x+.3)*5.,1.3));
       vec2 ray=vec2(coord.x,1.-coord.y-.1);
       vec3 reflection=pow(texture2D(skyTex,ray+vec2(noise,rise)*.024).rgb,vec3(.4545));
       col=mix(deep,reflection,.23+noise*.28);
       col+=lit*(.013+noise*.08+swell*.069+rise*.017+path*(.19+.11*rise+.15*noise));
     }else if(vT.x<3.5){
       col=mix(vec3(.98,.17,.118),vec3(.95,.82,.54),vT.y);
     }else{
       col=mix(vec3(.36,.48,.51),vec3(.062,.117,.174),night)*vT.y;
     }
     col=mix(col,fog,smoothstep(14.,248.,dist)*.53);
     col=mix(col,horizon,smoothstep(138.,293.,dist));
     gl_FragColor=vec4(col,1.);
   }`});c.map=l;let f=y2(c),h=(u,b,_)=>({x:u,y:b,z:_,s:0,d:0,w:0});function d(u,b,_,y,D,N=1){let{x:w,y:F,z:P}=u,L=h(w-b/2,F,P-y/2),C=h(w+b/2,F,P-y/2),S=h(w+b/2,F,P+y/2),R=h(w-b/2,F,P+y/2),B=W=>({...W,y:W.y+_});for(let[W,V,ee]of[[L,C,.85],[C,S,.69],[S,R,1],[R,L,.77]]){let z=Math.floor(a()*4)*.25+.002,se=z+.246,J=_/84;f.quad(W,V,B(V),B(W),D,ee*N,[z,0,se,0,se,J,z,J])}f.quad(B(L),B(C),B(S),B(R),1,N)}let m=Math.min(...e.points.map(u=>u.y))-5;s||f.quad(h(-2100,m,480),h(2100,m,480),h(2100,m,-4250),h(-2100,m,-4250),2);let p=[];function v(u,b,_){if(p.some(y=>Math.hypot(u-y.x,b-y.z)<_))return!1;for(let y=0;y<e.points.length;y+=3){let D=e.points[y];if(Math.abs(b-D.z)<_+4&&Math.abs(u-D.x)<_+4)return!1}return p.push({x:u,z:b}),!0}let g=(t.reverse?-1:1)*(s?-1:1);if(s)for(let u=14;u<e.length+85;u+=36){if(a()<.24)continue;let b=ti(e,u,g*(49+a()*68));for(let _=0;_<4;_++){let y=b.x+a()*40-20,D=b.z+a()*73-36;if(!v(y,D,19))continue;let N=10+a()*6,w=N*(.61+a()*.38),F=b.y-11+a()*31;d(h(y,F-70,D),N,70,w,0,.78+a()*.42),d(h(y,F,D),N+.35,.68,w+.35,1,1.21),d(h(y,F+.64,D),N*.48,2.34,w*.62,1,1.48),a()>.54&&(d(h(y,F+2.95,D),.26,3.8,.26,1,1.86),d(h(y,F+6.73,D),.37,.47,.37,3,0))}}else for(let u=0;u<e.length+140;u+=80){let b=ti(e,u,g*(75+a()*65)),{x:_,z:y}=b;if(v(_,y,30))if(a()<.48){let D=null,N;for(let w=0;w<=24;w++){let F=w*cs/12,P=Math.cos(F)*29,L=Math.sin(F)*24,C=[h(_+P,m-.7,y+L),h(_+P*.74,m+4+a()*3,y+L*.67),h(_+P*.33+3,m+8+a()*3,y+L*.38),h(_+4,m+14,y-3)];if(w||(N=C),w===24&&(C=N),D)for(let S=0;S<3;S++)f.quad(D[S],C[S],C[S+1],D[S+1],4,.68+a()*.43);D=C}}else d(h(_,m-.3,y),9,1.42,3,1,1.11),d(h(_-1.31,m+1.1,y),4.2,1.52,2.75,1,2.72),d(h(_-1.31,m+1.78,y),4.34,.52,2.84,3,1),d(h(_-1.31,m+2.54,y),.11,6.6,.11,1,2.8),d(h(_-1.31,m+9.12,y),.27,.29,.27,3,0)}n.add(f.finish())}function a4(n,e,t){let i=1801+t.route*87,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=t.day?0:1,o=t.route===1?46:40,a={driver:{value:0},incline:{value:0},rivalPose:{value:new jt(0,0,0,0)},carLoc:{value:new ye},dir:{value:new ye},night:{value:r},wet:{value:t.rain?1:0},period:{value:o},fog:{value:r?new ye(.078,.16,.25):new ye(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((w,F)=>a[w]={value:x2(F===4?"trees":"terrain"+F)}),a.skyTex={value:n.background},a.skyScale={value:n.background.repeat},a.skyOffset={value:n.background.offset};let l=t.route===3,c=t.route===4;(l||c)&&o4(n,e,t,a);let f=nc(256,512,(w,F,P)=>{w.fillStyle="#000",w.fillRect(0,0,F,P),w.fillStyle="#fff",w.textAlign="center",w.textBaseline="middle",w.save(),w.translate(F/2,P*.35),w.scale(1,1.34),w.font="900 72px sans-serif",w.fillText("SLOW",0,0,F*.91),w.restore(),w.save(),w.translate(F/2,P*.642),w.scale(1,1.27),w.font="900 99px sans-serif",w.fillText("\u6162\u99DB",0,0,F*.92),w.restore()});f.colorSpace=qi,a.roadMark={value:f};let h=new hn({uniforms:a,vertexShader:v2,fragmentShader:r4.replace("FINISH",e.length.toFixed(1)),side:_n});h.map=f;let d=nc(128,128,w=>{let F=w.createRadialGradient(64,64,0,64,64,64);for(let[P,L]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])F.addColorStop(P,"rgba(255,187,94,"+L+")");w.fillStyle=F,w.fillRect(0,0,128,128)}),m=new ua({map:d,blending:vi,transparent:!0,depthWrite:!1}),p={},v=(w,F,P)=>{let L=w+F+P;if(p[L])return p[L];let C=nc(P===3?256:P===1?128:768,P===3?256:P===1?128:192,(S,R,B)=>{if(S.fillStyle=P===1?"#0d1115":P===2?"#121a24":"#09518d",S.fillRect(0,0,R,B),S.fillStyle="#fffefa",S.textAlign="center",P===3){S.clearRect(0,0,R,B),S.beginPath(),S.moveTo(128,25),S.lineTo(240,222),S.lineTo(16,222),S.closePath(),S.strokeStyle="#ed3024",S.lineWidth=25,S.lineJoin="round",S.fill(),S.stroke(),w==="L"&&(S.translate(256,0),S.scale(-1,1)),S.strokeStyle="#121720",S.lineWidth=23,S.beginPath(),S.moveTo(98,193),S.lineTo(98,162),S.quadraticCurveTo(98,126,132,126),S.lineTo(157,126),S.stroke();return}if(P===1){S.fillRect(0,0,R,4),S.fillRect(0,124,R,4),w==="L"&&(S.translate(128,0),S.scale(-1,1)),S.beginPath(),S.moveTo(7,6),S.lineTo(62,6),S.lineTo(122,64),S.lineTo(62,122),S.lineTo(7,122),S.lineTo(67,64),S.fill();return}if(P===2){S.fillStyle="#ee2925",S.fillRect(0,0,R,13),S.fillRect(0,B-13,R,13),S.fillStyle="#fff",S.font="italic bold 88px sans-serif",S.fillText(w,R*.5,125);for(let W=0;W<4;W++)for(let V=0;V<4;V++)(W+V)%2===0&&(S.fillRect(24+W*30,36+V*30,30,30),S.fillRect(624+W*30,36+V*30,30,30));return}S.strokeStyle="white",S.lineWidth=6,S.strokeRect(6,6,R-12,B-12),S.fillStyle="#075286",S.fillRect(22,18,111,150),S.fillStyle="#ffffff",S.beginPath(),S.moveTo(27,82),S.lineTo(83,26),S.lineTo(139,82),S.lineTo(128,94),S.lineTo(93,59),S.lineTo(93,164),S.lineTo(73,164),S.lineTo(73,59),S.lineTo(38,94),S.fill(),S.font="bold 65px sans-serif",S.fillText(w,446,88,558),S.font="bold 42px sans-serif",S.fillText(F,446,151,558)});return p[L]=new wn({map:C,alphaTest:P===3?.45:0})},g=[],u=new Map,b=-130,_=0;for(let w=0;w<e.length;w+=2){let F=ti(e,w).k;if(Math.abs(F)>.0125&&Math.abs(_)<=.0125&&w-b>138&&w>77){let P=Math.floor((w-25)/14)*14;u.set(P,F>0?"R":"L"),b=w}_=F}let y=w=>ti(e,w,1.37-ti(e,w).w),D=new Map,N=w=>(D.has(w)||D.set(w,y(w)),D.get(w));for(let w=-96;w<e.length+62;w+=96){let S=function(z,se,J,te,ne,De){let fe=ti(e,z-.105,se,J),Q=new At(new sn(te,ne),De);Q.position.set(fe.x,fe.y,fe.z),Q.rotation.y=-fe.a,F.add(Q)},R=function(z,se,J,te,ne,De=1,fe=5){let Q=L(z-te,se-te,J),_e=L(z+te,se+te,J),ae=L(z-te,se+te,J),j=ue=>({...ue,y:ue.y+ne});P.quad(Q,ae,j(ae),j(Q),fe,De),P.quad(ae,_e,j(_e),j(ae),fe,De*.72);let Ae=L(z+te,se-te,J);P.quad(Ae,Q,j(Q),j(Ae),fe,De*.58),P.quad(_e,Ae,j(Ae),j(_e),fe,De*.87)},B=function(z,se,J,te,ne,De,fe=0,Q=1){let _e=ti(e,z),ae=Math.abs(Math.sin(fe))*te*.5,j=.73+Math.abs(Math.cos(fe))*te*.5+.55*ae*ae*Math.abs(_e.k);se=Math.sign(se)*Math.max(Math.abs(se),_e.w+j);let Ae=L(z,se,J),ue=Ae.a+fe,Ce=Math.cos(ue)*te*.5,pe=Math.sin(ue)*te*.5,re={...Ae,x:Ae.x-Ce,z:Ae.z-pe},k={...Ae,x:Ae.x+Ce,z:Ae.z+pe},we=De%2*.5+.005,Re=we+.49,Oe=De<2?.505:.005,Ue=Oe+.49;Math.sin(z*12.05+se*3.45)<0&&([we,Re]=[Re,we]),P.quad(re,k,{...k,y:k.y+ne},{...re,y:re.y+ne},1,[Q*.52,Q*.52,Q,Q],[we,Oe,Re,Oe,Re,Ue,we,Ue])},W=function(z,se,J,te,ne,De,fe,Q,_e,ae=2.3){let j=L(z,se,J),Ae=L(te,ne,De),ue=[],Ce=[];for(let pe=0;pe<4;pe++){let re=Math.cos(pe*Math.PI*.5+.27),k=Math.sin(pe*Math.PI*.5+.27);ue.push({...j,x:j.x+re*fe,z:j.z+k*fe}),Ce.push({...Ae,x:Ae.x+re*Q,z:Ae.z+k*Q})}for(let pe=0;pe<4;pe++){let re=(pe+1)%4,k=[1.24,.85,.48,.78][pe]*_e;P.quad(ue[pe],ue[re],Ce[re],Ce[pe],ae,[k*.68,k*.68,k,k],[0,0,.38,0,.38,1,0,1])}},V=function(z,se,J,te){let ne=Math.sin(z*19.573+se),De=Math.sin(z*11.31+se),fe=z-Math.round(z/o)*o;se<0&&Math.abs(fe)<6&&(z+=(fe<0?-6:6)-fe);let Q=se*(J+1.51+.36*ne),_e=z+ne,ae=Q-se*(.31+De*.26),j=5.48+1.13*De,Ae=se*(J-1.42-1.29*ne),ue=_e+De*2,Ce=ae-se*(.67+.39*ne),pe=_e+.71*De;W(z,Q,te?.18:-1.2,_e,ae,j-1.72,.31+.078*ne,.188,.83),W(_e,ae,j-1.76,_e-.28,ae+se*.15,j+1.11,.191,.125,.92),W(_e-.28,ae+se*.15,j+1.06,_e+.75,Q+se*.47,j+3.3,.13,.045,.86),W(_e,ae,j-1.72,pe,Ce,j-.21,.153,.112,.91),W(pe,Ce,j-.22,ue,Ae,j+1.47,.119,.041,.9),W(pe,Ce,j-.22,ue-.8,Ae+se*.62,j+2.23,.091,.026,.8),W(_e-.18,ae,j+.21,_e-2.58,Ae+1.08*se,j+1.87,.128,.044,.8);let re=(k,we,Re,Oe,Ue,Ye)=>{let We=L(k-.91,we-Oe*se,Re+1.31),U=L(k+1.4,we+Oe*se,Re-.34),I=L(k+1.73,we+(Oe+.49)*se,Re+Ue),me=L(k-.62,we-(Oe+.24)*se,Re+Ue+.71),ve=.007+.5*Ye,Se=ve+.486;P.quad(We,U,I,me,1.2,[.63,.61,.88,.85],[ve,.994,ve,.518,Se,.518,Se,.994])};re(ue,Ae+se*.88,Math.max(4.25,j-1.32),3.89+ne*.54,5.49,1),re(_e-2.36,Ae+1.72*se,Math.max(4.53,j-1.07),3.61,5.84,1)},F=new an,P=y2(h),L=(z,se,J)=>({...ti(e,z,se,J),d:se}),C=(z,se,J=0,te=0)=>L(z,(ti(e,z).w+J)*se,te),ee=z=>(t.route===1||c?-1:1)*(t.reverse?-1:1);for(let z=w;z<w+96;z+=2){let se=z+2,J=ti(e,z),te=J.w,ne=u.get(Math.floor(z/14)*14),De=ee(z)>0||Math.abs(J.k)>.012,fe=(Math.floor(z/o)+1)*o,Q=N(fe),_e=N(fe+o);if(P.quad(C(z,-1),C(z,1),C(se,1),C(se,-1),(ne?-.5:0)-(De?0:.1),Q,[_e.x,_e.z,_e.x,_e.z,_e.x,_e.z,_e.x,_e.z]),ne&&z%14===0){let ae=-te-.49;R(z,ae,.1,.05,1.86,.86),S(z,ae,2.03,1.23,1.23,v(ne,"",3))}for(let ae of[-1,1]){let ue=function(pe,re,k,we,Re,Oe,Ue=4,Ye=1){P.quad(C(z,ae,pe,typeof re=="function"?re(z):re),C(se,ae,pe,typeof re=="function"?re(se):re),C(se,ae,k,typeof we=="function"?we(se):we),C(z,ae,k,typeof we=="function"?we(z):we),Re,Oe,[z/Ue,0,se/Ue,0,se/Ue,Ye,z/Ue,Ye])},j=ae===ee(z),Ae=pe=>3.7+Math.sin(pe*.024)*1.43+Math.sin(pe*.075)*.5;ue(0,0,.042,.114,4,.91,3,.08),ue(.042,.114,.68,.117,4.08,[.97,.97,.43,.43],4,1),j?(ue(.68,.115,.88,.77,4.24,[.56,.56,1,1],3,1),ue(.88,.77,3.9,Ae,2,[.57,.57,1,1],6),ue(3.9,Ae,16,pe=>Ae(pe)+6,3,.74,7,1.7)):(ue(.68,.115,2,-.42,3,.8),ue(2,-.42,17,-9,3,.64,7,2.5),ue(17,-9,17,-42,2,.51,11,3)),(!j||Math.abs(J.k)>.012)&&(ue(.35,.52,.29,.615,5.12,.36),ue(.29,.615,.36,.7,5.12,.87),ue(.36,.7,.29,.79,5.12,.48),ue(.29,.79,.36,.87,5.12,1.17),z%4===0&&(R(z,ae*(te+.478),.1,.061,.765,.61),R(z,ae*(te+.478),.115,.104,.065,.36),R(z,ae*(te+.457),.55,.078,.28,.28)),z%8===0&&(R(z,ae*(te+.352),.852,.066,.119,.4),R(z,ae*(te+.35),.869,.072,.075,ae<0?1:0,6)));let Ce=j||(l||c?Math.sin(z*.019+(l?-.95:2.784))>.77:Math.sin((z-136)*.014+t.route*.8)>.12||Math.cos((z-98)*.041)>.82);if(j&&z%4===0){let pe=Math.sin(z*1.863),re=ae*(te+1.59+.32*pe);pe>-.62&&B(z+.83,re,.66,2.9+.97*pe,1.6+.86*pe,3,ae*1.39,.91),pe<.85&&B(z+.31,ae*(te+3.96),Ae(z)-1.26,4.72,3.36+.76*pe,3,ae*1.35,.96)}if(z%4===0&&(Ce||s()<(l||c?.12:.45))&&B(z+s(),ae*(te+(j?1.65:1.32)),j?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,ae*(.54+s()*.83),.88+s()*.2),Ce&&z%6===0){let pe=ae*(te+3+s()*2.9),re=6+s()*5.3;(l||c)&&(pe=ae*Math.max(Math.abs(pe),te+.57+re*.5)),B(z,pe,j?1.1:-1.9,re,re*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),B(z+s()*4,ae*(te+7.8),j?1.84:-6.25,10+s()*5.2,11+s()*4.69,1,ae*.91,.79)}Ce&&z>68&&(z+(ae<0?8:0))%16===0&&z<e.length-42&&V(z,ae,te,j),z%12===0&&J.k*ae<-.012&&(R(z,ae*(te+.49),.1,.058,1.35,.95),S(z,ae*(te+.44),1.53,.98,.98,v(J.k>0?"R":"L","",1)))}if(z%o===0){let ae=-te-.569;W(z,ae,.08,z,ae,6.76,.117,.063,.94,5),R(z,ae,.04,.148,.172,.37),R(z,ae,.14,.1,.84,.56),R(z,ae,.93,.107,.068,.89),R(z,ae,6.53,.074,.26,.58),W(z,ae,6.66,z,ae+.61,6.96,.094,.079,.82,5),W(z,ae+.61,6.96,z,ae+2.03,7.1,.086,.058,1.11,5),W(z,ae,6.43,z,ae+.84,6.98,.041,.029,.84,5);let j=(Ae,ue,Ce)=>L(z+Ae,ae+ue,Ce);for(let Ae of[-1,1]){let ue=Ae*.161;P.quad(j(ue,1.47,7.02),j(ue,2.53,7.02),j(ue*.72,2.42,7.16),j(ue*.72,1.62,7.21),5,.58),P.quad(j(ue,1.47,7.02),j(ue,2.53,7.02),j(ue*.86,2.45,6.93),j(ue*.86,1.6,6.93),6,0)}if(P.quad(j(-.142,1.6,6.93),j(-.142,2.45,6.93),j(.142,2.45,6.93),j(.142,1.6,6.93),6,0),P.quad(j(-.161,2.53,7.02),j(.161,2.53,7.02),j(.116,2.42,7.16),j(-.116,2.42,7.16),5,.74),r){let Ae=new dl(m),ue=L(z-.22,ae+2,6.91);Ae.position.set(ue.x,ue.y,ue.z),Ae.scale.set(7.85,7.85,1),F.add(Ae)}}if(z>0&&(z===56||z%500===0)&&z<e.length-80){let ae=-te-1.79;for(let j of[-1,1])R(z,ae+j*.85,0,.062,2.74,.86);S(z,ae,2.81,3.9,1,v(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053","\u5C71\u9802\u9053","\u6E05\u6C34\u7063\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road","Peak Road","Clear Water Bay Rd"][t.route]+"   "+((e.length-z)/1e3).toFixed(1)+" km",0))}if((z>=14&&z<=54||z>e.length-60&&z<e.length+24)&&z%8===0)for(let ae of[-1,1]){let j=ae*(te+.75),Ae=j-ae*.64;R(z,j,0,.038,3.42,.86);let ue=z%16===0?1:0;P.quad(L(z,j,3.38),L(z-.17,Ae,3.17),L(z-.17,Ae,1.36),L(z,j,1.53),6.4,ue)}if(z===6||z===e.length){for(let ae of[-1,1]){let j=ae*(te+.21),Ae=j-.161,ue=j+.161;for(let Ce of[Ae,ue])R(z,Ce,.12,.049,5.69,.67),R(z+.29,Ce,.12,.043,5.69,.4);R(z+.14,j,.113,.213,.41,.39);for(let Ce=0;Ce<10;Ce++){let pe=.44+Ce*.488;W(z,Ce%2?Ae:ue,pe,z,Ce%2?ue:Ae,pe+.488,.039,.039,.92,5),W(z,Ce%2?ue:Ae,pe,z+.29,Ce%2?ue:Ae,pe+.488,.032,.032,.55,5),Ce%3===0&&(R(z-.051,Ae,pe,.056,.12,1,6),R(z-.051,ue,pe,.056,.12,1,6))}}S(z-.035,0,5.22,2*te+.88,1.31,v(z===6?"START":"FINISH","",2))}}F.add(P.finish()),n.add(F),g.push({group:F,start:w})}return{u:a,chunks:g}}var _2=Math.tan(16*cs/180),tc=.14;function l4(n){let e=new ye,t=.37*2*_2,i=0,s=6.55;return n.updateMatrixWorld(!0),n.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry.attributes.position;for(let a=0;a<o.count;a++){e.fromBufferAttribute(o,a).applyMatrix4(r.matrixWorld);let l=Math.sqrt(e.x*e.x+e.z*e.z);i=Math.max(i,l),s=Math.max(s,(l+tc*e.y+(e.y-tc*l)/t)/(1+tc*tc))}}),{radius:i,distance:s}}function c4(){let n=new fi(8,8,{minFilter:Un,magFilter:Un}),e=new ss,t=new bs(-1,1,1,-1,0,1),i=new hn({uniforms:{mirror:{value:n.texture},stepSize:{value:new it(.001,.002)},baseY:{value:.35}},depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   varying vec2 vUv;
   uniform sampler2D mirror;
   uniform vec2 stepSize;
   uniform float baseY;
   void main(){
     float height=clamp((baseY-vUv.y)*4.2,0.,1.);
     vec2 p=vUv;float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     vec2 dy=stepSize*(.92+1.7*height);
     p+=vec2(1.,3.)*dy*(grain-.5);
     vec4 c=texture2D(mirror,p)*.32;
     c+=texture2D(mirror,p+dy)*.17+texture2D(mirror,p-dy)*.17;
     c+=texture2D(mirror,p+dy*vec2(-1.,2.))*.17+texture2D(mirror,p+dy*vec2(1.,-2.))*.17;
     gl_FragColor=c*(.21+.026*grain)*(1.-.87*height);
   }`}),s=new At(new sn(2,2),i);return s.frustumCulled=!1,e.add(s),{mirror:n,scene:e,screen:t,mat:i}}function h4(n){let e=n.children.filter(s=>s.rotation.order==="YXZ"&&s.isMesh&&s.position.y>.3&&s.position.y<.39),t=nc(256,384,(s,r,o)=>{function a(l,c,f,h,d){s.save(),s.translate(r*(.5+l/3.65),o*(.5+c/5.92)),s.scale(r*f/3.65,o*h/5.92);let m=s.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,"rgba(0,0,0,"+d+")"),m.addColorStop(.43,"rgba(0,0,0,"+d*.77+")"),m.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=m,s.fillRect(-1,-1,2,2),s.restore()}a(0,0,1.64,2.86,.6);for(let l of e){let c=l.position;a(c.x,c.z,.48,.52,.8),a(c.x,c.z,.25,.19,1)}}),i=new At(new sn(3.65,5.92),new wn({map:t,transparent:!0,depthWrite:!1}));return i.position.y=.011,i.rotation.x=-cs*.5,i.renderOrder=-3,i}function zd(n,e){for(let t of n.children){if(t.material?.uniforms?.showroom){let i=t.material.uniforms;i.showroom.value=e,i.cabinTex.value=null,i.paneSize.value.set(0,0)}t.rotation.order==="YXZ"&&t.rotation.set(0,0,0,"YXZ")}}var Kf=class{async texturesReady(){await Promise.all(g2.values())}constructor(e){this.canvas=e,this.r=new wf({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new Bn(50,1,.08,375),this.m=new Bn(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e,t={},i=0){let{paint:s,rims:r,wing:o,wrap:a,kit:l,plate:c}=t||{},f=JSON.stringify([i,e,s,r||0,o||0,a||0,l||0,c||""]),h=this.cars.get(f),d=h||Nf(e,t||{});if(h&&this.cars.delete(f),this.cars.set(f,d),this.cars.size>4){let m=this.cars.keys().next().value;s4(this.cars.get(m)),this.cars.delete(m)}return zd(d,0),d}resize(e,t,i=1){this.w=e,this.h=t,this.quality=i,this.c.aspect=e/t,this.sizeFor(!!this.fit)}sizeFor(e){let{w:t,h:i,quality:s}=this,r=e?Math.min(Math.max(devicePixelRatio||1,[1.08,1.85,2.3][s]),3,Math.sqrt([95e4,225e4,36e5][s]/t/i)):Math.min(devicePixelRatio||1,2.5,Math.sqrt([58e4,128e4,234e4][s]/t/i));this.canvas.width===Math.floor(t*r)&&this.canvas.height===Math.floor(i*r)||(this.r.setSize(Math.floor(t*r),Math.floor(i*r),!1),this.c.updateProjectionMatrix())}interior(){let{car:e,look:t}=this.fit?{car:this.garageId,look:this.garageLook}:this.opt;return this.room||(this.room=new $f(e,t)),this.room}clear(){this.glass?.dispose(),this.glass=null,this.rear?.dispose(),this.rear=null,this.nose&&(this.nose.removeFromParent(),this.nose.geometry.dispose(),this.nose=null),this.mist=null,this.room?.dispose(),this.room=null,this.player&&zd(this.player,0);for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(i){i&&!e.has(i)&&(i.dispose(),e.add(i))},e=new Set;this.scene.traverse(i=>{(i.isMesh||i.isSprite)&&(i.isMesh&&t(i.geometry),t(i.material.map),t(i.material))})}this.fit=null,this.floor=null,this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null,this.player=null,this.rival=null}garage(e,t={}){this.clear(),this.canvas.style.display="block",this.scene=m2(),this.player=this.car(e,t),this.scene.add(this.player),this.player.visible=!0;let i=new Ms(16737088,2.2);i.position.set(-1,2,-6),this.scene.add(i),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015}),zd(this.player,1),this.garageId=e,this.garageLook=t,this.fit=l4(this.player),this.floor=h4(this.player),this.scene.add(this.floor),this.sizeFor(!0)}showroom(e,t=0,i=0,s=!1,r=900){if(t===5){this.interior().inspect(this.r,e,i,s,{rpm:r,gear:0,steer:0,speed:0});return}let o=this.c,a=this.r,l=Math.pow(Math.cos(e),10),c=Math.max(this.fit.distance,this.fit.radius*Math.hypot(1,1/(.565*_2*Math.min(2.42,o.aspect)))*(1-.15*l));if(t===0)o.fov=32,o.position.set(c*Math.sin(e),c*tc,c*Math.cos(e)),o.lookAt(0,0,0),o.setViewOffset(this.w,this.h,-this.w*.14,-this.h*.15,this.w,this.h);else{let h=this.garageId,d=[2.215,2.215,2.215,1.98,2.215,2.079,2.14,2.215,2.015,2.045][h],m=[2.23,2.23,2.23,1.895,2.23,2.23,2.17,2.23,2.02,1.9][h],p=t===1,v=t===3,g=t===2,u=this.player.children.find(N=>N.rotation.order==="YXZ"&&N.position.x<0&&N.position.z<0),b=p?[0,o.aspect>1.75?.574:.631,0]:v?[-.82,.39,u?.position.z??-1.285]:g?[-.32,[.455,.455,.56,.55,.4,.605,.475,.57,.5,.47][h],-d+.17]:[-.29,.555,m-.15],_=p?Math.max(2.94,5.69/o.aspect):v?Math.max(1.14,1.62/o.aspect):Math.max(1.63,2.44/o.aspect),y=p?8.5:v?2.85:3.65,D=p?.164:v?.095:g?.19:.155;o.fov=Math.atan(_*.5/y)*360/cs,o.position.set(b[0]+y*Math.sin(e),b[1]+y*D,b[2]+y*Math.cos(e)),o.lookAt(...b),o.updateProjectionMatrix()}let f=this.player.children.find(h=>h.material?.uniforms?.paneSize)?.material.uniforms;if(f&&(f.paneSize.value.set(0,0),f.cabinTex.value=null,t!==3&&this.quality!==0)){let h=this.roomTarget||(this.roomTarget=new fi(8,8)),d=Math.min(1,(t?1152:760)/a.domElement.width);h.setSize(Math.max(32,Math.round(a.domElement.width*d)),Math.max(32,Math.round(a.domElement.height*d))),this.interior().glass(a,o,h,f)}if(this.quality!==0&&t<2){let h=this.reflection||(this.reflection=c4()),d=h.mirror,m=Math.min(1,820/this.w),p=Math.max(64,Math.round(this.w*m)),v=Math.max(40,Math.round(this.h*m));d.setSize(p,v),h.mat.uniforms.stepSize.value.set(1/p,1/v),h.mat.uniforms.baseY.value=t===1?.305:.35,this.floor.visible=!1,this.player.scale.y=-1,a.setRenderTarget(d),a.render(this.scene,o),this.player.scale.y=1,this.floor.visible=!0,a.setRenderTarget(null),a.render(h.scene,h.screen),a.autoClear=!1,a.clearDepth()}a.render(this.scene,o),a.autoClear=!0,o.clearViewOffset()}setup(e,t,i){this.clear(),this.sizeFor(!1),this.canvas.style.display="block",i4(e),this.track=e,this.opt=t,this.scene=m2(),this.player=this.car(t.car,t.look),this.scene.add(this.player);let s=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1;this.rival=i.bot?this.car(s,t.rivalLook,1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let r=x2("sky"+(t.day?t.rain?3:2:t.route===1||t.route===4?1:0));r.wrapT=xs,r.wrapS=la,r.colorSpace=nn,r.image&&(r.needsUpdate=!0),this.scene.background=r,this.set=a4(this.scene,e,t),i.bot&&t.rain&&(this.mist=r2(),this.scene.add(this.mist))}race(e,t,i,s=!1,r=0,o=null){let a=this.c,{p:l,bot:c}=e,f=this.track,{day:h,rain:d}=this.opt,{u:m,chunks:p}=this.set,v=(J,te)=>{let ne=ti(f,te.s,te.x,.024),De=Math.atan2(ti(f,te.s+1,te.x).y-ti(f,te.s-1,te.x).y,2);return J.position.set(ne.x,ne.y,ne.z),J.rotation.set(De,-ne.a-te.yaw,te.steer*te.speed*32e-5,"YXZ"),J.userData.update({s:te.s,period:this.opt.route===1?46:40,speed:te.speed,brake:te.brake,steer:te.steer,rain:d,night:!h,dt:t}),ne},g=v(this.player,l),u=g.a,b=i===3,_=i===1||b,y=i===2;if(m.driver.value=_?1:0,m.incline.value=this.player.rotation.x,m.rivalPose.value.w=0,c){let J=c;if(c.finishTime!=null){let ne=e.time-c.finishTime;J={...c,s:f.length+Math.min(41,ne*c.speed/3.6),brake:1,speed:Math.max(0,c.speed-ne*16)}}let te=v(this.rival,J);Math.abs(l.s-J.s)<48&&m.rivalPose.value.set(te.x,te.z,te.a+J.yaw,(.45+.8*(J.brake||0))*(h?.37:1)),this.rival.visible=J.s>l.s-130&&J.s<l.s+195}if(this.mist){let J=this.mist;J.visible=!!this.rival?.visible&&c.speed>18&&Math.abs(c.s-l.s)<62&&this.quality>0,J.visible&&(J.position.copy(this.rival.position),J.rotation.copy(this.rival.rotation),J.material.uniforms.water.value.set(e.time,ec((c.speed-15)/87,0,1.17),+!h,.43+c.brake*.61))}for(let J of p)J.group.visible=J.start-238<l.s&&J.start+(s?208:116)>l.s;m.carLoc.value.set(g.x,g.y,g.z),m.dir.value.set(Math.sin(u+l.yaw),0,-Math.cos(u+l.yaw));let D=l.speed/155,N=_?0:ec((r-1)*.5,0,1),w=c&&!_&&!o?ec(1-l.s/16,0,1):0,F=w*w*(3-2*w),P=ec(2-a.aspect,0,1),L=F*(.75+1.2*P),C=(b?-.115:_?-.415:y?8.85:6.55+D*.3)+N*1.8+F*(.97+1.7*P*P),S=u+l.yaw*(_?.82:.42)-N*(.33-.16*P),R=_?1.31:y?3.73:2.16+.16*D,B=ti(f,l.s-C,0,R+N*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),a.position.set(g.x+Math.cos(u)*L-Math.sin(S)*C,B.y+(Math.random()-.5)*this.shake,g.z+Math.sin(u)*L+Math.cos(S)*C);let W=ti(f,l.s+(_?14:12)-N*5,l.x*(_?.95:.85)+L,_?.54:y?-.78:-.15);b&&(a.position.x+=Math.cos(u)*.35,a.position.z+=Math.sin(u)*.35,a.position.y-=[.185,.185,.114,.11,.216,.06,.193,.082,.202,.125][this.opt.car],W.x+=Math.cos(u)*.35,W.z+=Math.sin(u)*.35,W.y-=.86),a.lookAt(W.x+Math.cos(u)*l.yaw*4,W.y,W.z+Math.sin(u)*l.yaw*4),a.rotateZ(.016*l.steer*D),a.fov=(b?53:_?62:y?49:48)+(b?4:5)*D+Math.max(0,1.65-a.aspect)*13,a.updateProjectionMatrix();let V=this.scene.background,ee=(J,te,ne,De)=>{let fe=2*Math.atan(Math.tan(ne*cs/360)*te)/2.05,Q=ne/72;V.repeat.set(fe,Q),V.offset.set(.5-fe/2+J/2.05,.5-Q/2+De)};ee(u,a.aspect,a.fov,(W.y-a.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),this.player.visible=!_;let z=this.r,se=null;if(this.nose&&(this.nose.visible=!1,this.nose.material.uniforms.onboard.value=0),b&&s){se=this.rear||(this.rear=new Wf);let J=this.m,te=ti(f,l.s-23,l.x,.86);J.position.set(g.x+.28*Math.cos(u),g.y+1.29,g.z+.28*Math.sin(u)),J.lookAt(te.x,te.y,te.z),ee(u+cs,4.68,33,0),se.capture(z,this.scene,J,this.quality)}if(ee(u,a.aspect,a.fov,(W.y-a.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),_&&(this.nose||(this.nose=s2(this.player),this.nose&&this.scene.add(this.nose)),this.nose&&(this.nose.position.copy(this.player.position),this.nose.rotation.copy(this.player.rotation),this.nose.visible=!0,this.nose.material.uniforms.onboard.value=1)),o&&o(a,ee),z.render(this.scene,a),b){let J=this.opt.route===1?46:40;(this.glass||(this.glass=new Kl)).draw(z,l,h,d,e.time-r,J,this.quality);let ne=c&&c.s>l.s?(c.brake||0)*Math.max(0,1-(c.s-l.s)/16):0;this.interior().race(z,l,h,J,d,e.time-r,se,t,ne),se&&se.draw(z)}if(this.nose&&(this.nose.visible=!1,this.nose.material.uniforms.onboard.value=0),i===1&&this.quality>0&&(this.glass||(this.glass=new Kl)).draw(z,l,h,!1,e.time-r,this.opt.route===1?46:40,this.quality),s&&!b){let J=z.domElement.width,te=z.domElement.height,ne=Math.floor(Math.min(.234*J,.475*te)),De=Math.floor(ne/4.18),fe=Math.round((J-ne)*.5),Q=Math.floor(te*.966-De),_e=this.m;_e.aspect=ne/De,_e.updateProjectionMatrix();let ae=ti(f,l.s-22,l.x,.8);_e.position.set(g.x,g.y+1.46,g.z),_e.lookAt(ae.x,ae.y,ae.z),_e.projectionMatrix.elements[0]*=-1,this.player.visible=!1,ee(u+cs,_e.aspect,31,0),z.setViewport(fe,Q,ne,De),z.setScissor(fe,Q,ne,De),z.setScissorTest(!0),z.render(this.scene,_e),z.setScissorTest(!1),z.setViewport(0,0,J,te),this.player.visible=!_}}};var pn="\u963F\u7FD4",$t="\u963F\u5A77",Ji="\u5FB7\u53D4",jf="\u5609\u96EF",rt=(n,e="",t="",i="",s={})=>({image:n,who:e,words:t,fx:i,...s}),Wt=(n,e,t,i={})=>rt(n,"","",t,{sec:e,...i}),zn=(n,e,t,i={})=>Wt(n,e,t,i),Qf=(n,e,t,i,s={})=>rt(n,"","","",{id:i,prompt:e,options:t,...s}),Bd=(n,e,t,i={})=>rt(n,"","","",{label:e,action:t,...i}),hs=(n,e,t)=>({k:n,a:e,b:t}),Nr=(n,e,t)=>[n,e,t],f4=(n,e,t=1.85)=>Wt("slate",t,"impact",{label:n,at:e}),Ro=(n,e,t,i,s,r,o,a,l,c,f,h)=>({title:n,spot:e,at:t,cover:i,route:s,reverse:r,day:o,rain:a,ai:l,pre:c,post:f,tag:h}),Ua=[Ro("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[zn("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),Wt(24,.68,"click",{flash:!0}),Wt(23,.56,"ignition"),zn("pass",2.23,"pass"),f4("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),Wt(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),rt(15,Ji,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),Wt(13,1.1,"keys"),rt(14,pn,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),rt(0,Ji,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),Bd(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),Wt(25,1.45,"ignition"),rt(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),rt(2,$t,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),Qf(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),rt(2,$t,hs("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),rt(1,pn,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),rt(2,$t,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),Wt(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[Wt(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),rt(17,$t,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),rt(18,pn,"\u6574\u597D\u5497\u5587\u3002"),rt(3,$t,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),Wt(18,1.38,""),rt(19,pn,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),rt(17,$t,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),rt(4,$t,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),Ro("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[zn("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),rt(5,jf,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),rt(4,$t,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),Qf(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),rt(17,$t,hs("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),rt(1,pn,hs("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),Wt(24,1.4,"radio"),zn("launch",2.8,"ignition")],[rt(17,$t,Nr(hs("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),rt(18,pn,Nr(hs("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),rt(17,$t,Nr(hs("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),Wt(19,1.8,"rain",{weather:!0}),rt(3,$t,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),rt(1,pn,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),rt(2,$t,"\u2026\u2026\u5187\u558E\u3002"),Wt(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),Ro("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[rt(5,jf,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),rt(3,pn,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),rt(5,jf,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),Wt(14,1.75,"rain"),rt(15,Ji,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),rt(1,pn,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),rt(15,Ji,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),Wt(25,1.3,"ignition")],[Wt(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),rt(7,Ji,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),Bd(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),rt(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),rt(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),rt(7,Ji,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),rt(14,pn,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),rt(7,pn,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),Wt(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),Ro("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[zn("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),rt(6,pn,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),rt(26,$t,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),rt(27,pn,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),rt(4,$t,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),Wt(24,1.12,"click"),zn("pass",2.6,"pass")],[rt(6,$t,Nr("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),rt(27,pn,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),rt(26,$t,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),rt(6,$t,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),Qf(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),rt(6,$t,hs("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),rt(27,pn,"\u5C0D\u5514\u4F4F\u3002"),Wt(26,2.5,"rain",{weather:!0}),rt(6,$t,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),Ro("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[rt(18,pn,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),rt(17,$t,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),rt(18,pn,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),rt(3,pn,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),rt(4,$t,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),Wt(23,.83,"click"),rt(5,jf,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),zn("duel",2.87,"duel")],[rt(17,$t,Nr("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),rt(18,pn,Nr("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),Wt(19,1.44,""),rt(17,$t,"\u597D\u5440\u3002"),rt(18,pn,"\u2026\u2026\u5413\uFF1F"),rt(3,$t,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),Wt(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),Ro("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[Wt(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),rt(8,Ji,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),rt(29,$t,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),rt(28,pn,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),rt(8,Ji,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),zn("sweep",3.15,"pass")],[Bd(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),Wt(21,1.2,"click"),rt(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),rt(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),rt(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),Wt(28,2.5,""),rt(8,Ji,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),rt(28,pn,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),Wt(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),Ro("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[Wt(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),rt(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),rt(29,$t,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),rt(28,pn,"\u9EDE\u89E3\u5440\uFF1F"),rt(29,$t,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),Qf(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),rt(29,$t,hs("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),zn("launch",2.6,"ignition")],[rt(10,$t,Nr("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),rt(28,pn,Nr("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),rt(29,$t,hs("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),Wt(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),rt(30,Ji,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),rt(11,pn,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),rt(30,Ji,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),Wt(12,1.4,"garage"),rt(11,pn,hs("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),Wt(13,1.12,"keys"),rt(11,$t,hs("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),rt(31,Ji,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),rt(12,pn,"\u7559\u591A\u9663\u5566\u3002","garage"),Wt(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],u4=[[zn("sweep",3.35,"pass")],[zn("duel",2.8,"duel"),Wt(24,.62,"click"),zn("home",3.05,"pass")],[zn("sweep",3.2,"pass",{weather:!0})],[Wt(23,.65,"ignition"),zn("duel",2.7,"duel",{weather:!0}),zn("home",2.9,"pass",{weather:!0})],[zn("pass",2.55,"pass"),Wt(24,.8,"click"),zn("home",2.65,"duel")],[Wt(28,1.56,"crowd")],[zn("duel",3.15,"duel"),Wt(23,.56,"click"),zn("pass",2.27,"pass"),zn("home",3.47,"duel")]];Ua.forEach((n,e)=>n.raceShots=u4[e]);var Zt=n=>document.getElementById(n),xu=Zt("app"),cr=Zt("over"),nu=Zt("cover"),Hd=Zt("fx"),Fr=Hd.getContext("2d"),ds=(n,e,t)=>Math.max(e,Math.min(t,n)),zr=n=>("0"+n).slice(-2),T2=n=>zr(Math.floor(n/6e4))+":"+zr(Math.floor(n/1e3)%60)+"."+("000"+n%1e3).slice(-3),Ti=n=>n==null?"\u2014":T2(Math.floor(n*1e3)),A2=new FontFace("Race","url("+ART.race+")");document.fonts.add(A2);A2.load();var d4={inspect:"M21 21l-6-6m2.5-5A7.5 7.5 0 1 1 2.5 10a7.5 7.5 0 0 1 15 0ZM10 6.5v7M6.5 10h7",league:"M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v5M6 21h12M9 19h6",car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},rn=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d4[n]+'"/></svg>',zt=(n,e,t="",i="")=>'<button data-a="'+n+'" class="'+t+'" '+(i?'aria-label="'+i+'"':"")+">"+e+"</button>",ar=(n,e,t)=>zt(n,rn(e),"round",t),kr=rn("go"),ka=n=>'<div class="eyebrow">'+n+"</div>",vu=(n,e,t="")=>'<header class="top"><div class="row">'+zt("back",rn("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+n+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",za=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"],["\u5C71\u9802","THE PEAK",3.2,"\u5C71\u9802\u5EE3\u5834","\u8584\u6276\u6797\u9053"],["\u6E05\u6C34\u7063","CLEAR WATER BAY",3.8,"\u9F8D\u8766\u7063","\u5927\u5773\u9580"]],E2=n=>n.route===1||n.route===4?n.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":n.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",Fo=n=>za[n.route][0]+" \xB7 "+E2(n),oc=n=>(n.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(n.rain?"\u96E8\u5929":"\u4E7E\u5730"),p4=n=>Fo(n)+"\u3000"+za[n.route][2].toFixed(2)+" km\u3000"+oc(n),ac=null,C2={},m4={badges:{},choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},st={...m4};try{Object.assign(st,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function Do(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(st))}catch{}}Lu(st,Sc(st));(!st.badges||typeof st.badges!="object")&&(st.badges={});Sound.mute(st.muted);var ni=0,Qd="story",au=!1,b2="",Va=null,eu=0,Wd=new Map;function R2(n,e){return[n.route,+n.reverse,+n.day,+n.rain,+n.assist,n.car,e,Mc(En.bank[n.car][e].tune)].join(".")}function P2(n){return["A","B"].map((e,t)=>e+"\u3000"+Ti(Wd.get(R2(n,t)))).join("\u3000\uFF0F\u3000")}var lu={route:0,reverse:!1,day:!1,rain:!1,ai:0},Vt="home",ps="",St="story",An=st.ch,g4="pre";var cu=2,wi=!1,Ki,Fi,lc,qd,Xn,us,Xt,Et,Io=0,ic=0,Xd=1,Yd=0,iu,hu=0,Po=0,Zd=0,fu={route:0,reverse:!1,day:!1,rain:!1,ai:2},uu="home",En={car:0,tune:0},gn=-.87,$i=null,Uo=new Map,or=new Set,cc={throttle:0,brake:0},Na=null,hc=null,Br=null,Ds=()=>St==="duel"&&Br!==null?Br:St==="test"&&hc!==null?hc:st.cam,yu=()=>st.mirror&&(Ds()===1||Ds()===3);function ep(){let n=innerWidth,e=innerHeight;lc=n<e,Ki=Math.max(n,e),Fi=Math.min(n,e),qd=Math.min(Ki/100,Fi/51),document.documentElement.style.fontSize=qd+"px",Zt("game").classList.toggle("turn",lc),Zt("game").style.width=Ki+"px",Zt("game").style.height=Fi+"px",Hd.width=Ki,Hd.height=Fi,Xn?.resize(Ki,Fi,st.quality),Va=null,(Vt==="pause"||Vt==="finish")&&Xt&&Xn.race(Xt,0,Ds(),yu())}addEventListener("resize",ep);ep();function ko(){Uo.clear(),or.clear(),Na=null,cc={throttle:0,brake:0},$i=null}function Vr(n,e,t="",i="center",s=""){ac?.dispose(),ac=null,ko(),cr.innerHTML="",ps="",Fr.clearRect(0,0,Ki,Fi),Xn?.scene&&n!=="race"&&n!=="garage"&&Xn.clear(),Vt=n,nu.className=s,nu.style.backgroundImage=t?"url("+ART[t]+")":"",nu.style.backgroundPosition=i,xu.innerHTML=e}function Lo(){Br=null,Sound.scene("menu"),St="story",wi=!1,Vr("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+ar("audio",st.muted?"muted":"sound","\u97F3\u6548")+ar("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?ar("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["league","\u8ECA\u624B\u6311\u6230","RIVALS"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([n,e,t])=>zt(n,"<b>"+rn(n)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner"><div class="garageLinks">'+zt("classic","\u5C71\u8DEF\u7D93\u5178","hotGarage classicLink")+zt("cabin","<small>NEW</small> \u99D5\u99DB\u5E2D","hotGarage")+zt("garage",rn("car")+"\u6211\u7684\u8ECA\u623F"+rn("right"),"smallBtn openShop")+'</div><div class="en" style="margin-top:.7rem">'+on[st.car][0]+" \xB7 "+(st.slots[st.car]?"B":"A")+"\u3000"+yp(st.tune,st.car)+"</div></div></section>","hero","77% 50%")}function fc(){St="story",wi=!1,Sound.scene("story");let n=Ua[An],e=An===6?"TEAM":n.ai?"DUEL":"SOLO";Vr("selector",'<div class="veil darkside storyVeil"></div>'+vu("\u56DE\u7A0B\u7559\u71C8","STORY",zt("watch",rn("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+ka("CHAPTER "+zr(An)+"\u3000/\u3000"+e)+"<h1>"+n.title+"</h1><p>"+n.tag+'</p><div class="sub">'+rn("pin")+n.spot+'\u3000<span class="num">'+n.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(st.clears).length+" / 7\u3000"+(st.clears[An]?Ti(st.clears[An].time):"")+'</div><div class="chIdx">'+Ua.map((t,i)=>zt("ch"+i,i>st.ch?rn("lock"):zr(i),(i===An?"on ":"")+(st.clears[i]?"done":""),"\u7AE0\u7BC0 "+i)).join("")+'</div></div><div class="chBtns">'+(st.clears[An]?zt("brief","\u91CD\u8DD1","flat"):"")+zt("chapter",(st.clears[An]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+kr,"primary")+"</div></div>","frame"+n.cover,"center 40%"),Id(n)}function sc(n="pre"){g4=n,Sound.scene("story"),Vr("dialogue","");let e=Ua[An];ac=i2({ch:e,chapter:An,part:n,watch:wi,choices:wi?C2:st.choices,outcome:wi?2:cu,getView:()=>tp(!0)?Xn:null,exit:()=>{wi=!1,An=Math.min(st.ch,An),fc()},done:()=>{wi||Do(),n==="pre"?wi?(cu=2,sc("post")):Ni():An===6?(wi||(st.end=!0,Do()),x4()):(An++,wi?sc():fc())}})}function x4(){Sound.scene("story"),Vr("end",'<div class="veil darkside"></div><div class="chS enter">'+ka("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+zt("home","\u56DE\u4E3B\u9078\u55AE","flat")+zt("story","\u7AE0\u7BC0\u9078\u64C7"+kr,"primary")+"</div>","frame31")}function I2(n,e,t){return'<div class="buttons">'+e.map((i,s)=>zt(n+s,i,s===Number(t)?"on":"")).join("")+"</div>"}var fs=(n,e,t,i)=>'<div class="buttonrow"><span>'+n+"</span>"+I2(e,t,i)+"</div>";function v4(n){let e=Hr(n.route,n.reverse).points.filter((c,f)=>f%6===0),t=e.map(c=>-c.z),i=e.map(c=>c.x),s=Math.min(...t),r=Math.min(...i),o=Math.min(385/(Math.max(...t)-s),120/(Math.max(...i)-r)),a=e.map(c=>[13+(-c.z-s)*o,14+(c.x-r)*o].map(Math.round)),l=a.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+a.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+a[0][0]+'" cy="'+a[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var L2=n=>n===1?0:1,uc=n=>[St,n.route,+n.reverse,+n.day,+n.rain,n.ai,n.car,Mc(n.tune),+n.assist].join(".")+(St==="duel"&&n.rival!=null&&n.rival!==L2(n.car)?".vs"+n.rival:""),Ba=null;function y4(){ps="duelCar";let n=on.map((e,t)=>zt("opp"+t,'<img src="'+ART["model"+t]+'" alt=""><b>'+e[0]+"<i>"+Go[t][0]+"</i></b><span>"+e[2]+"</span>",t===Ba?"on":"",e[0]+" "+e[2])).join("");cr.innerHTML='<div class="panelShade"><section class="panel rivalPicker"><h2>\u5C0D\u624B\u5EA7\u99D5 <span class="en">VERSUS</span>'+zt("oppAuto","\u9810\u8A2D\u5C0D\u624B","smallBtn"+(Ba===null?" on":""))+ar("close","close","\u95DC\u9589")+'</h2><div class="rivalGrid">'+n+"</div></section></div>"}var D2=["\u91D1","\u9280","\u9285"];function U2(n){let e=[123,112,134,137,132][n.route]*(n.reverse?1.028:1)*(n.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function N2(n,e){return'<div class="medals">'+U2(n).map((t,i)=>'<span class="m'+i+(e&&e<=t?" earned":"")+'"><i>'+D2[i]+'</i><b class="num">'+Ti(t).slice(0,5)+"</b></span>").join("")+"</div>"}var F2=n=>"sky"+(n.day?n.rain?3:2:[1,4].includes(n.route)?1:0),Jd=["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B","\u738B\u724C"];function Fa(){St="league",Sound.scene("menu");let n=ci[ni],e=Us(st,ni),t=ci.reduce((a,l,c)=>a+Uu(Us(st,c)),0),i=Math.floor(ni/5),s=ci.map((a,l)=>Math.floor(l/5)!==i?"":zt("event"+l,'<b class="en">'+zr(l+1)+'</b><img src="'+ART["rival"+l]+'" alt=""><span><strong>'+a.name+"</strong><em>"+za[a.route][0]+"\u3000"+on[a.rival][0]+'</em></span><span class="starLine">'+Du(Us(st,l))+"</span>",l===ni?"focus":"")).join(""),r=["\u7387\u5148\u885D\u7DDA","\u9650\u6642 "+Ti(n.limit).slice(0,5),"\u5168\u7A0B\u96F6\u78B0\u649E"].map((a,l)=>'<span class="'+(e&1<<l?"won":"")+'"><i>\u2605</i>'+a+"</span>").join(""),o='<article class="fighter enter" style="--rival:'+Wr(n.rivalLook.paint)+'">'+ka("RIVAL\u3000"+zr(ni+1)+"\u3000 /\u3000"+on[n.rival][0])+'<div class="fighterName"><img class="rivalShow" src="'+ART["rival"+ni]+'" alt="'+n.alias+" "+on[n.rival][0]+'"><strong>'+n.name+"</strong><em>"+n.alias+"</em></div><p>"+n.quote+'</p><div class="fighterCourse">'+Fo(n)+"\u3000\uFF0F\u3000"+oc(n)+"\u3000\uFF0F\u3000"+Jd[n.ai-1]+'</div><div class="goals">'+r+'</div><div class="leagueFoot"><span class="bonus">'+rn("car")+(e&1?"\u5DF2\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F":"\u8D0F\u53D6 "+on[n.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F")+"</span>"+zt("challenge","\u6311\u6230"+n.name+kr,"primary")+"</div></article>";Vr("league",'<div class="veil leagueShade"></div>'+vu("\u8ECA\u624B\u6311\u6230","RIVALS",'<span class="tally"><b>\u2605</b> '+t+" / 30</span>"+zt("garage",rn("car")+qr(st),"smallBtn"))+'<div class="lineup">'+Nu(i,"cup")+s+"</div>"+o,F2(n),"center 43%")}function Ni(){let n=St==="story",e=St==="test",t=St==="league",i=n?Ua[An]:t?ci[ni]:e?lu:fu,s=za[i.route],r=n&&!au,o=e?Qi(En):st;if(Et={...i,car:r?0:e?En.car:st.car,tune:r?0:o.tune,look:r?{}:Xa(o.look),ai:St==="clock"||e?0:i.ai,assist:st.assist},Sound.scene(n?"story":"menu"),n&&i.ai&&(Et.rival=1),St==="duel"&&(Et.rival=Ba??L2(Et.car),Et.rival===Et.car)){let p=ci.find(v=>v.rival===Et.car);Et.rivalLook={...p.rivalLook},Et.look.paint===Et.rivalLook.paint&&(Et.rivalLook.paint=13821420)}let a=n?"\u51FA\u767C\u524D":e?"\u8A66\u8ECA":t?"\u8ECA\u624B\u6311\u6230":St==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",l=n?"CH. "+zr(An)+" \u30FB "+i.title:e?"TEST DRIVE":t?"RIVALS\u3000\uFF0F\u3000"+i.name:St==="clock"?"TIME ATTACK":"VERSUS",c=st.times[uc(Et)],f=ka("ROUTE\u3000"+zr(i.route+1)+"\u3000/\u3000"+s[1])+"<h2>"+Fo(i)+'</h2><div class="sub">'+s[i.reverse?4:3]+"\u3000\u2192\u3000"+s[i.reverse?3:4]+"\u3000 /\u3000 "+s[2].toFixed(2)+" km</div>"+v4(i)+'<div class="tiny">'+(e?"\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000"+P2(Et):'\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+Ti(c)+"</b>")+"</div>",h=n?'<div class="sub">'+oc(i)+"\u3000\uFF0F\u3000"+(r?"\u539F\u88DD T24":qr(st))+'</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(An===6?"\u62CD\u6A94\u3000\u963F\u5A77":i.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA"+E2(i))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(An===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":i.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':t?ka("VS\u3000"+on[i.rival][0])+"<h2>"+i.name+"\u3000\uFF0F\u3000"+Jd[i.ai-1]+"</h2><p>"+oc(i)+"\u3000\u30FB\u3000"+qr(st)+'</p><div class="goalrows">\u7387\u5148\u885D\u7DDA\u53EF\u7372\u5F97\u5C0D\u624B\u7684\u8ECA\u968A\u6B3E\u5F0F\u3002<br>\u9650\u6642 '+Ti(i.limit).slice(0,5)+" \u53CA\u96F6\u78B0\u649E\u5404\u6709\u4E00\u661F\u3002<br>\u6BCF\u9805\u76EE\u6A19\u53EF\u5206\u958B\u5B8C\u6210\u3002</div>":'<div class="routeOptions">'+I2("route",za.map(p=>p[0]),i.route)+"</div>"+fs("\u65B9\u5411","rev",[1,4].includes(i.route)?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],i.reverse)+fs("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],i.day)+fs("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],i.rain)+(St==="duel"?fs("\u96E3\u5EA6","level",Jd,i.ai-1):e?'<div class="tryNote">'+qr(En)+"\u3000\u30FB\u3000\u8A66\u8ECA\u4E0D\u8A08\u5165\u500B\u4EBA\u7D00\u9304</div>":N2(Et,c)),d=St==="duel"?zt("duelCar",'<img alt="" src="'+ART["model"+Et.rival]+'">\u5C0D\u624B\u3000'+on[Et.rival][0]+rn("right"),"smallBtn oppCard","\u9078\u64C7\u5C0D\u624B\u5EA7\u99D5"):"",m=n?zt("own",rn("car")+(au?"\u7528\u5287\u60C5\u539F\u8ECA":"\u7528\u6211\u7684 "+on[st.car][0]),"smallBtn"):e?"":zt("garage",rn("car")+qr(st)+"\u3000\u6539\u8ECA","smallBtn");Vr("brief",'<div class="veil menuBg"></div>'+vu(a,l,d+m+ar("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+f+'</div><div class="optionList">'+h+zt("start",(e?"\u958B\u59CB\u8A66\u8ECA":St==="duel"&&Br===3?"\u7B2C\u4E00\u8EAB\u51FA\u8CFD":"\u958B\u59CB\u6BD4\u8CFD")+kr,"primary")+"</div></section>",n?"frame"+(i.day?9:i.ai?4:1):F2(i))}function tp(n=!1){if(Xn)return!0;try{let e=Zt("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?Xn=new Kf(e):Xn=new Of(e),Xn.resize(Ki,Fi,st.quality),!0}catch(e){return n||(console.error(e),dc("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}var Yt=0,M2=0,Od=0,Or=0,No=!1,k2=0;function z2(){Va=gn;let n=Yt===5?Sound.previewRpm():0;k2=n,Xn.showroom(gn,Yt,Or,No,n||940),Yt===5&&!Xn.lite&&(nu.style.backgroundPosition=50+22*Math.sin(gn)+ +No*19+"% "+(50-Or*38)+"%")}var B2=[0,0,-2.72,-1.51,-.43],_4=[0,0,.62,.65,.65];function du(n){if(Yt===5)return No?ds(n,-1.08,1.08):ds(n,-1.23,1.18);if(Yt<2)return n;let e=B2[Yt],t=_4[Yt];return ds(n,e-t,e+t)}function b4(){let n=Qi(En).look.trim||0,e=Bo[n],t=Bo.map((i,s)=>'<button class="swatch" data-a="trim'+s+'" aria-pressed="'+(n===s)+'"><i style="--chip:'+Wr(i.accent)+'"></i>'+i.name+"</button>").join("");return'<div class="trimMenu"><button class="smallBtn" data-a="chooseTrim" aria-expanded="false" aria-controls="swatches"><i style="--chip:'+Wr(e.accent)+'"></i>\u5167\u98FE\u30FB'+e.name+rn("down")+'</button><div id="swatches" hidden>'+t+"</div></div>"}function pu(n){let e=Zt("swatches");e&&(e.hidden=!n,e.previousElementSibling.setAttribute("aria-expanded",String(n)))}function M4(){let n=on[En.car],e=Go[En.car],t=zt("rotateL",rn("left"),"round","\u5411\u5DE6\u8F49")+zt("rotateR",rn("right"),"round","\u5411\u53F3\u8F49");return'<div class="viewer'+(Yt===5?" inCabin":"")+'"><div id="spin" aria-label="\u62D6\u52D5\u4EE5\u8F49\u52D5\u8996\u89D2"></div><header>'+zt("back",rn("left")+" \u8ECA\u623F","back")+'<span class="en">'+n[0]+"</span>"+(Yt===5?b4():"<span>"+n[2]+"\u3000"+e[0]+"</span>")+"<div>"+(Yt===5?zt("seatTest",rn("play")+" \u8A66\u8ECA","smallBtn takeDrive")+(Xn.lite?"":zt("turnSeat",No?"\u770B\u5100\u9336":"\u770B\u5EA7\u6905","smallBtn")):"")+zt("revSound",rn(st.muted?"muted":"sound")+" \u8A66\u807D","smallBtn listenFull")+(Yt===5&&Xn.lite?"":t)+"</div></header><nav>"+zt("previousCar",rn("left")+" \u4E0A\u4E00\u6B3E","browse")+["\u5168\u8ECA","\u8ECA\u982D","\u8F2A\u5708","\u8ECA\u5C3E","\u8ECA\u5EC2"].map((i,s)=>zt("detail"+(s+1),i,Yt===s+1?"active":"")).join("")+zt("nextCar","\u4E0B\u4E00\u6B3E "+rn("right"),"browse")+"</nav></div>"}function Oa(n){n===5&&(Or=0,No=!1),!Yt&&n&&(M2=gn,Od=gn),Yt===1&&(Od=gn),Yt=n,gn=Yt===1?Od:Yt===0?M2:Yt===5?0:B2[Yt],Ls()}function Ls(){if(!tp())return;Sound.scene("garage");let n=Qi(En),e=JSON.stringify([En.car,n.look]),t=Vt==="garage"&&e===b2,i=Object.fromEntries(["left","right","check","replay","duel","sound","muted","inspect"].map(s=>[s,rn(s)]));Vr("garage",Yt?M4():Sp(En,st,i),"workshop","center 52%",Yt===5?"shopRoom viewRoom inGarage":Yt?"shopRoom viewRoom":"shopRoom"),t||(Xn.garage(En.car,n.look),b2=e),z2()}function S4(n){let e=En,t=Qi(e),i=t.look;if(n==="chooseTrim")return pu(Zt("swatches").hidden),!0;if(pu(!1),n==="turnSeat")return No=!No,gn=Or=0,Ls(),!0;if(n==="inspect")return Oa(1),!0;if(n==="revSound"){if(st.muted)return dc("\u904A\u6232\u5DF2\u975C\u97F3","\u8ACB\u5148\u5728\u4E3B\u9078\u55AE\u6216\u8A2D\u5B9A\u958B\u555F\u97F3\u6548\uFF0C\u5373\u53EF\u8A66\u807D\u5F15\u64CE\u8072\u3002"),!0;if(!Sound.rev(e.car,t.tune))return dc("\u97F3\u6548\u672A\u5C31\u7DD2","\u8ACB\u5148\u958B\u555F\u700F\u89BD\u5668\u97F3\u6548\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),!0;let r=xu.querySelector(".listen,.listenFull");return Yt===5&&(Va=null),r.classList.remove("roar"),r.offsetWidth,r.classList.add("roar"),!0}if(n.startsWith("rotate")||Sound.stopRev(),Yt&&(n==="previousCar"||n==="nextCar"))return e.car=(e.car+on.length+(n==="nextCar"?1:-1))%on.length,Ls(),!0;let s=/^([a-z]+)(\d+)$/.exec(n);if(s&&!n.startsWith("letter")){let r=s[1],o=+s[2];if(r==="trim")return o?i.trim=o:delete i.trim,Ls(),!0;if(r==="detail")return Oa(o),!0;if(r==="car"||r==="fleet")r==="car"?e.car=o:Math.floor(e.car/5)!==o&&(e.car=5*o),gn=e.car===5?-2.24:-.97;else if(r==="tab")e.tab=o,o===3?gn=0:Math.abs(gn)<.05&&(gn=-.97);else if(r==="slot")e.slots[e.car]=o;else if(r==="surface")e.rain=!!o;else if(r==="preset")t.tune={...bp[o]},e.focus="tyres",e.rain=o===1;else if(["engine","tyres","gears","brakes"].includes(r))t.tune={...Ho(t.tune),[r]:o},e.focus=r;else if(r==="paint")Mp(i,o);else if(["wrap","rims","wing","kit"].includes(r))i[r]=o,r==="rims"||r==="wrap"&&o===3?gn=-1.32:r==="wing"?gn=-.86:(r==="kit"||r==="wrap")&&(gn=-2.25);else return!1}else if(/^letter[A-Z0-9]$/.test(n))i.plate=bc(i.plate+n.slice(-1));else if(n==="plateSpace")i.plate=bc(i.plate+" ");else if(n==="eraseplate")i.plate="";else if(n==="eraseOne")i.plate=i.plate.slice(0,-1);else if(n==="team"){let r=ci.findIndex(o=>o.rival===e.car);Us(st,r)&1&&(t.look=Xa({...ci[r].rivalLook,trim:t.look.trim,plate:t.look.plate})),gn=-1.01}else if(n==="factory")t.look=Xa(),t.tune=0;else return n==="rotateL"||n==="rotateR"?(gn=du(gn+(n==="rotateR"?1:-1)*(Yt===5?-1:1)*(Yt>1?.23:Math.PI/4)),!0):n==="test"||n==="seatTest"?(hc=n==="seatTest"?3:null,Qd=St,lu.rain=e.rain,St="test",Ni(),!0):!1;return Ls(),!0}document.addEventListener("change",n=>{if(Vt==="garage"&&n.target.id==="mixPaint"){let e=parseInt(n.target.value.slice(1),16);Number.isFinite(e)&&(Qi(En).look.paint=e,Ls())}});function S2(){ps="settings",cr.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+ar("close","close","\u95DC\u9589")+"</h2>"+fs("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],st.quality)+fs("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],st.assist)+fs("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F","\u8ECA\u5EC2"],st.cam)+fs("\u8ECA\u5167\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],st.mirror)+fs("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],st.auto)+fs("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],st.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function dc(n,e){ps="notice",cr.innerHTML='<div class="panelShade"><section class="panel"><h2>'+n+"</h2><p>"+e+'</p><div class="op">'+zt("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function su(){ps="",cr.innerHTML="",Vt==="brief"&&Ni(),Vt==="home"&&Lo()}var O2=()=>'<div class="race"><div class="hudL">'+(Xt.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+Fo(Et)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+ar("camera","cam","\u66F4\u63DB\u93E1\u982D")+ar("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+rn("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+rn("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+rn("up")+(st.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+rn("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',np=[],ru=0,ou=0,$d="",pc=0,ip=0,mu=5,sp=0,Vd=!1,Gd=()=>new Promise(n=>requestAnimationFrame(n));async function w4(){if(!tp())return;Sound.scene("race"),Sound.fx("go");let n=++ic;if(Vt="loading",ko(),ps="",cr.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+Fo(Et)+'</h2><div class="sub">'+oc(Et)+"\u3000 /\u3000"+za[Et.route][2].toFixed(2)+" km</div></div>",await Gd(),await Gd(),ic===n)try{if(us=Hr(Et.route,Et.reverse),Xt=yc(us,Et),Xn.setup(us,Et,Xt),await Xn.texturesReady(),ic!==n||(Xn.race(Xt,0,Ds(),yu(),3),await Gd(),ic!==n))return;np=[],ru=ou=0,$d="",iu=st.times[uc(Et)],Xd=1,Yd=hu=Po=Zd=0,mu=5,sp=0,ip=performance.now()+3210,pc=performance.now(),Io=-3.21,Vr("race",O2()),_u(),document.hidden&&lr()}catch(e){console.error(e),Ni(),dc("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function lr(){Vt==="race"&&(Vt="pause",ko(),Sound.scene("pause"),cr.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+Ti(Xt.time)+"</span></h2><p>"+p4(Et)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+fs("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],st.auto)+'<div class="op">'+zt("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+zt("retry","\u91CD\u65B0\u958B\u59CB","flat")+zt("resume","\u7E7C\u7E8C"+rn("play"),"primary")+"</div></section></div>")}function rp(){Vt==="pause"&&(cr.innerHTML="",Vt="race",ko(),Sound.scene("race"),pc=performance.now(),ip=pc+Math.max(0,-Io)*1e3,xu.innerHTML=O2(),mu=6,_u())}function V2(){if(ic++,Xt=null,us=null,Sound.scene(St==="story"?"story":"menu"),St==="test"){St=Qd,Ls();return}if(St==="league"){Fa();return}Ni()}function G2(){let n=[3,2,0,1][Ds()]??0;St==="duel"&&Br!==null?Br=n:St==="test"&&hc!==null?hc=n:(st.cam=n,Do()),sp=Xt.time+1.45,_u()}function H2(){let n=Array.from(Uo.values()),e=(a,l,c)=>!!(n.includes(a)||or.has(l)||or.has(c)),t=e("left","ArrowLeft","KeyA"),i=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=or.has("ArrowDown")||or.has("KeyS")?1:cc.brake,o=r?0:st.auto||or.has("ArrowUp")||or.has("KeyW")?1:cc.throttle;for(let[a,l]of[["left",t],["right",i],["hand",s]])Zt(a).classList.toggle("on",l);return Zt("pedal").className=r?"brake":o?"gas":"",{steer:Number(i)-Number(t),throttle:o,brake:r,hand:s}}function T4(){if(Ds()===3)return hp(Zt("map"),us,Xt);let n=Zt("map").getContext("2d"),e=us.points,t=Xt.p,i=e[Math.floor(t.s/2)],s=i.dir;n.clearRect(0,0,240,280),n.save(),n.translate(120,221),n.rotate(-s);let r=n.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),n.beginPath();for(let o=Math.max(0,Math.floor(t.s/2)-18);o<Math.min(e.length,t.s/2+125);o+=2)n.lineTo((e[o].x-i.x)*1.22,(e[o].z-i.z)*1.22);if(n.lineCap="round",n.lineJoin="round",n.lineWidth=13,n.strokeStyle="#0005",n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.stroke(),Xt.bot&&Math.abs(Xt.bot.s-t.s)<180){let o=e[Math.floor(Xt.bot.s/2)];n.beginPath(),n.arc((o.x-i.x)*1.22+Xt.bot.x,(o.z-i.z)*1.22,8,0,7),n.fillStyle="#ffc160",n.fill()}n.restore(),n.translate(120+t.x,221),n.rotate(t.yaw),n.beginPath(),n.moveTo(0,-19),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fillStyle="#fe2924",n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.setTransform(1,0,0,1,0,0)}function A4(){let n=Xt.p,e=Math.floor(n.s/2),t=us.points,i=0,s=0;for(let c=e;c<Math.min(e+57,t.length);c++){let f=t[c].k;if(i&&f*i<=0)break;Math.abs(f)>.0048&&(i||(s=(c-e)*2),Math.abs(f)>Math.abs(i)&&(i=f))}let r=gp(i,Et.rain,Et.car,Et.tune),o=i&&n.speed>r+2&&s<Math.max(14,(n.speed*n.speed-r*r)/(25.92*n.spec.brakes*.83)+19),a=Zt("turnHint");a.className=o?"warn":"";let l=i?rn(i>0?"bendR":"bendL")+(o?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";a._markup!==l&&(a.innerHTML=l,a._markup=l)}function _u(){let{p:n,bot:e,time:t}=Xt;if(Zt("timer").textContent=Ti(t),Zt("speed").textContent=Math.round(n.speed),Zt("gear").textContent="D"+n.gear,Zt("rpm").style.width=ds(n.rpm/80,0,100)+"%",Zt("loc").textContent=Fo(Et)+"\u3000"+((us.length-n.s)/1e3).toFixed(2)+" km",Zt("progress").style.width=100*n.s/us.length+"%",Zt("hit").style.opacity=ds(n.impact*3,0,1),Zt("mirror").className=yu()?"mirror":"",Zt("mirror").parentElement.classList.toggle("driversEye",Ds()===3),e){let s=n.s-e.s;Math.abs(s)<.5&&(s=0),Zt("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let i=Math.ceil(-Io);for(i!==mu&&(mu=i,Zt("count").innerHTML=i>3||i<0?"":"<span>"+(i||"GO")+"</span>",i>=0&&i<=3&&Sound.fx(i?"tick":"start"));n.s>=us.length*(Po+1)/3&&Po<2;){let s=us.length*(Po+1)/3,r=ou+(t-ou)*ds((s-ru)/Math.max(1e-5,n.s-ru),0,1),o=st.sectors[uc(Et)]?.[Po],a=o==null?null:r-o;np.push(r),Po++,Zd=t+2.5,$d="\u7B2C "+Po+" \u6BB5\u3000"+Ti(r)+(a==null?"":"\u3000"+(a>0?"+":"")+a.toFixed(2)+" s"),Zt("split").style.color=a==null?"white":a<=0?"#7effd6":"#ffd491"}ou=t,ru=n.s,Zd>t?Zt("split").textContent=$d:Zt("split").textContent=sp>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2","\u53F3\u8EDA\u99D5\u99DB\u5E2D"][Ds()]:t>1.15&&t<7.4&&n.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",T4(),A4()}function E4(){let n=Xt.p,e=Xt.bot,t=Xt.time;if(cu=Xt.won?0:1,Vd=iu==null||t<iu,St==="test"){let l=R2(Et,En.slots[Et.car]);Wd.set(l,Math.min(t,Wd.get(l)??1/0))}if(Vd&&St!=="test"&&(st.times[uc(Et)]=t,st.sectors[uc(Et)]=np.slice()),St!=="test"&&(st.plays++,e&&Xt.won&&st.wins++),St==="league"){let l=(Xt.won?1:0)|(t<=Et.limit?2:0)|(n.hit===0?4:0),c=Us(st,ni);eu=l&~c,st.badges[ni]=c|l}if(St==="story"){let l=st.clears[An];st.clears[An]={time:Math.min(t,l?.time??1/0),won:Xt.won},st.ch=ds(Math.max(st.ch,An+1),0,6)}Do(),ko(),Vt="finish",Sound.scene("finish"),Sound.fx(Xt.won?"win":"loss");let i=(l,c)=>"<span>"+l+"<b>"+c+"</b></span>",s=U2(Et).findIndex(l=>t<=l),r=St==="story"&&An===6,o=St==="test"?"\u8A66\u8ECA\u5B8C\u6210":St==="league"?Xt.won?"\u64CA\u6557"+Et.name:"\u6311\u6230\u672A\u6210":r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?Xt.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":St==="clock"&&s>=0?D2[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",a=St==="test"?zt("exit","\u8FD4\u56DE\u8ECA\u623F"+kr,"primary"):St==="league"?zt("exit","\u8ECA\u624B\u6311\u6230"+kr,"primary"):St==="story"?zt("post","\u7E7C\u7E8C\u5287\u60C5"+kr,"primary"):zt("exit","\u9078\u64C7\u8CFD\u9053"+kr,"primary");xu.innerHTML='<div class="veil menuBg"></div>'+vu("\u8CFD\u4E8B\u7D50\u679C","RESULTS",St==="test"?"":ar("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+ka(St==="test"?"TEST DRIVE":St==="league"?"RIVALS\u3000/\u3000"+(ni+1):Vd?"PERSONAL BEST":"FINISH")+"<h1>"+o+'</h1><div class="num">'+Ti(t)+"</div>"+(St==="clock"?N2(Et,t):St==="league"?'<div class="resultsStars">'+Du(Us(st,ni))+" <span>"+(eu&1?"\u5DF2\u89E3\u9396 "+on[Et.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F":eu?"\u65B0\u589E "+Uu(eu)+" \u661F":"\u7D2F\u7A4D\u9032\u5EA6")+"</span></div>":St==="test"?'<div class="practiceNote">\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000'+P2(Et)+"</div>":"")+'<div class="op">'+(St==="test"?zt("retry","\u91CD\u8A66","flat")+zt("swapTrial","\u8A66\u8DD1 "+(En.slots[Et.car]?"A":"B"),"flat"):zt("retry","\u518D\u8DD1\u4E00\u6B21","flat"))+a+'</div></div><div class="stats"><h3>'+Fo(Et)+"</h3>"+(r?i("\u963F\u7FD4",Ti(t))+i("\u963F\u5A77",Ti(Xt.otherTime()))+i("\u5FB7\u8A18\u5408\u8A08",T2(Math.floor(t*1e3)+Math.floor(Xt.otherTime()*1e3))):i("\u5EA7\u99D5",on[Et.car][0])+(St==="test"?i("\u65B9\u6848",qr(En)):i("\u5148\u524D\u6700\u4F73",Ti(iu)))+(e?i("\u5C0D\u624B\u6642\u9593",Ti(Xt.otherTime())):""))+i("\u6700\u9AD8\u8ECA\u901F",Math.round(hu)+" km/h")+i("\u78B0\u649E\u6B21\u6578",n.hit)+"</div></section>"}function w2(n,e){if(Fr.clearRect(0,0,Ki,Fi),!e&&Vt!=="home")return;let t=e?Xt.p.speed:0;if(!(e&&!Et.rain)&&!(e&&Ds()===3)){Fr.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",Fr.lineWidth=Math.max(.65,qd*.075),Fr.beginPath();for(let i=0;i<(e?156:90);i++){let s=i*.48747%1,r=i*.614087%1,o=(r+n*(45e-5+s*45e-5))%1,a=(i*.72743+(1-o)*.077)%1,l=Fi*(.006+s*.022);Fr.moveTo(a*Ki,o*Fi),Fr.lineTo(a*Ki-l*.15+(a-.5)*t*.11,o*Fi+l+(o-.43)*t*.094)}Fr.stroke()}}function W2(n){requestAnimationFrame(W2);let e=Math.max(1e-4,Math.min(.095,(n-pc)*.001));if(pc=n,Vt==="home"){ps||w2(n,!1);return}if(Vt==="dialogue"){ac?.tick(e,n);return}if(Vt==="garage"){(Va!==gn||Yt===5&&(k2||Sound.previewRpm()))&&z2();return}if(Vt!=="race")return;let t=H2();Io<0?Io=Math.min(0,(n-ip)*.001):(Io+=e,Xt.step(e,t));let{p:i,bot:s}=Xt;hu=Math.max(hu,i.speed),Xd!==i.gear&&(Xd=i.gear,Sound.fx("shift")),i.hit!==Yd&&(Yd=i.hit,Sound.fx("hit")),Sound.drive({car:Et.car,tune:Et.tune,rivalId:Et.rival,speed:i.speed,rpm:i.rpm,throttle:t.throttle,brake:i.brake,slip:i.slip,rain:Et.rain,rival:s&&!s.finishTime?s.s-i.s:null}),Xn.race(Xt,e,Ds(),yu(),Math.max(0,-Io)),_u(),w2(n,!0),Xt.done&&E4()}function gu(){if(ps)return su(),!0;switch(Vt){case"home":return!1;case"garage":if(Zt("swatches")&&!Zt("swatches").hidden){pu(!1);break}if(Yt){Oa(0);break}uu==="brief"?Ni():uu==="league"?Fa():Lo();break;case"league":Lo();break;case"selector":case"end":Lo();break;case"dialogue":ac?.back();break;case"brief":St==="story"?fc():St==="test"?(St=Qd,Ls()):St==="league"?Fa():Lo();break;case"loading":case"finish":V2();break;case"race":lr();break;case"pause":rp();break}return!0}window.nightPassBack=gu;window.nightPassPause=lr;function q2(n){if(Sound.unlock(),["chapter","post","watch"].includes(n)&&Hf(!st.muted),n!=="audio"&&Sound.fx("tap"),Vt==="garage"&&S4(n))return;let e=/^([a-z]+)(\d+)$/.exec(n);if(e){let t=e[1],i=+e[2];if(t==="ch"){i>st.ch?dc("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(An=i,fc());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(st.muted=!!i,Sound.mute(st.muted),Hf(!st.muted)):t==="quality"||t==="cam"?(t==="cam"&&(Br=null),st[t]=i,ep()):st[t]=!!i,Do(),Vt==="pause"?(Vt="race",lr()):S2();return}if(t==="event"){ni=i,Fa();return}if(t==="cup"){Math.floor(ni/5)!==i&&(ni=i*5),Fa();return}if(t==="opp"){Ba=i,su();return}let s=St==="test"?lu:fu;St==="test"&&t==="rain"&&(En.rain=!!i),t==="level"?s.ai=i+1:t==="route"?s.route=i:s[t==="rev"?"reverse":t]=!!i,Ni();return}switch(n){case"home":Lo();break;case"back":gu();break;case"story":An=st.ch,fc();break;case"chapter":wi=!1,sc();break;case"watch":wi=!0,C2={...st.choices},cu=2,sc();break;case"post":wi=!1,sc("post");break;case"league":ni=Math.max(0,ci.findIndex((t,i)=>!(Us(st,i)&1))),Fa();break;case"challenge":St="league",Ni();break;case"own":au=!au,Ni();break;case"duel":case"clock":St=n,Ni();break;case"brief":wi=!1,Ni();break;case"swapTrial":Vt==="finish"&&St==="test"&&(En.slots[Et.car]^=1,Ni());break;case"duelCar":y4();break;case"oppAuto":Ba=null,su();break;case"classic":Kd(5);break;case"cabin":Kd(st.car),Oa(5);break;case"garage":if(Vt==="brief"||Vt==="league"){let t=Vt==="brief"?Et:ci[ni];for(let i of["route","day","reverse","rain"])lu[i]=t[i]}uu=Vt,gn=-.97,En=Sc(st),En.rain=Vt==="brief"?Et.rain:Vt==="league"?ci[ni].rain:!1,Ls();break;case"equip":Lu(st,En),Do(),gu();break;case"settings":S2();break;case"close":su();break;case"audio":st.muted=!st.muted,Do(),Sound.mute(st.muted),Hf(!st.muted),document.querySelector("[data-a=audio]").innerHTML=rn(st.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"start":case"retry":w4();break;case"pause":lr();break;case"resume":rp();break;case"exit":V2();break;case"camera":G2();break}}document.addEventListener("click",n=>{let e=n.target.closest("button[data-a]");e&&(!ps||cr.contains(e))&&Vt!=="loading"&&q2(e.dataset.a)});var rc=n=>lc?[n.clientY,Fi-n.clientX]:[n.clientX,n.clientY];function X2(n){let e=Zt("pedal").getBoundingClientRect(),t=lc?(e.right-n.clientX)/e.width:(n.clientY-e.top)/e.height;cc={throttle:t<.47?ds((.49-t)*4.8,.52,1):0,brake:t>.53?ds((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",n=>{Sound.unlock();let e=n.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||ps)){if(e.id==="spin"&&Vt==="garage"){pu(!1),$i={id:n.pointerId,x:rc(n)[0],y:rc(n)[1],angle:gn,tilt:Or},e.setPointerCapture(n.pointerId);return}Vt==="race"&&(n.preventDefault(),e.setPointerCapture(n.pointerId),e.id==="pedal"?(Na=n.pointerId,X2(n)):Uo.set(n.pointerId,e.id))}});document.addEventListener("pointermove",n=>{if($i&&n.pointerId===$i.id){if(Yt===5){Xn.lite||(gn=du($i.angle+(rc(n)[0]-$i.x)*3.1/Ki),Or=ds($i.tilt+(rc(n)[1]-$i.y)*1.53/Fi,-.72,.65),Va=null);return}gn=du($i.angle+(rc(n)[0]-$i.x)*(Yt>1?1.6:6)/Ki);return}if(Vt==="race"&&(n.pointerId===Na&&X2(n),["left","right"].includes(Uo.get(n.pointerId)))){let e=Zt("left").parentElement.getBoundingClientRect();Uo.set(n.pointerId,(lc?n.clientY<(e.top+e.bottom)/2:n.clientX<(e.left+e.right)/2)?"left":"right")}});function C4(n){let e=Uo.has(n.pointerId)||Na===n.pointerId;Uo.delete(n.pointerId),Na===n.pointerId&&(cc={throttle:0,brake:0},Na=null),$i?.id===n.pointerId&&($i=null),e&&Vt==="race"&&H2()}for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,C4);document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){n.preventDefault(),gu();return}if(Vt==="garage"&&!ps&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(Yt===5&&["ArrowUp","ArrowDown"].includes(n.code)){n.preventDefault(),Or=ds(Or+(n.code==="ArrowUp"?.118:-.118),-.72,.65),Va=null;return}if(["ArrowLeft","ArrowRight"].includes(n.code)){n.preventDefault(),gn=du(gn+(n.code==="ArrowRight"?1:-1)*(Yt===5?-1:1)*(Yt>1?.14:Math.PI/12));return}if(Yt&&/^Digit[1-5]$/.test(n.code)){Oa(Number(n.code.at(-1)));return}if(!Yt&&En.tab===3&&document.activeElement?.tagName!=="INPUT"){let e=n.key.toUpperCase();if(/^[A-Z0-9]$/.test(e)||e==="BACKSPACE"||e===" "){n.preventDefault(),q2(e==="BACKSPACE"?"eraseOne":e===" "?"plateSpace":"letter"+e);return}}}if(Sound.unlock(),n.code==="KeyP"&&["race","pause"].includes(Vt)){Vt==="pause"?rp():lr();return}Vt==="race"&&(n.code==="KeyC"&&G2(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(n.code)&&(n.preventDefault(),or.add(n.code)))}});document.addEventListener("keyup",n=>or.delete(n.code));addEventListener("blur",()=>{ko(),lr()});document.addEventListener("visibilitychange",()=>{document.hidden&&(ko(),lr())});Zt("view").addEventListener("webglcontextlost",n=>{n.preventDefault(),lr()});function Kd(n){uu="home",En=Sc(st),En.car=n,gn=n===5?-2.24:-.97,Ls()}Lo();requestAnimationFrame(W2);var jd=on.findIndex(([n])=>n===new URLSearchParams(location.search).get("car"));if(jd>=0){Kd(jd);let n=Number(new URLSearchParams(location.search).get("view"));Number.isInteger(n)&&n>=1&&n<=5&&Oa(n);try{let e=new URL(location.href);e.searchParams.delete("car"),e.searchParams.delete("view"),history.replaceState(null,"",e)}catch{}}var tu=new URLSearchParams(location.search).get("drive");jd<0&&(tu==="rain"||tu==="dawn")&&(St="duel",fu={...fu,route:0,reverse:!1,rain:tu==="rain",day:tu==="dawn"},Br=3,Ba=st.car===5?6:5,Ni());})();
