const ART={"classics":"./assets/classics.webp?v=5.0","compare":"./assets/compare.webp?v=5.0","frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","model0":"./assets/model0.webp?v=5.0","model1":"./assets/model1.webp?v=5.0","model2":"./assets/model2.webp?v=5.0","model3":"./assets/model3.webp?v=5.0","model4":"./assets/model4.webp?v=5.0","model5":"./assets/model5.webp?v=5.0","model6":"./assets/model6.webp?v=5.0","model7":"./assets/model7.webp?v=5.0","model8":"./assets/model8.webp?v=5.0","model9":"./assets/model9.webp?v=5.0","race":"./assets/race.ttf","rival0":"./assets/rival0.webp?v=5.0","rival1":"./assets/rival1.webp?v=5.0","rival2":"./assets/rival2.webp?v=5.0","rival3":"./assets/rival3.webp?v=5.0","rival4":"./assets/rival4.webp?v=5.0","rival5":"./assets/rival5.webp?v=5.0","rival6":"./assets/rival6.webp?v=5.0","rival7":"./assets/rival7.webp?v=5.0","rival8":"./assets/rival8.webp?v=5.0","rival9":"./assets/rival9.webp?v=5.0","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp","workshop":"./assets/workshop.webp"};
(()=>{var Nn=(n,e,t)=>Math.max(e,Math.min(t,n)),ni=n=>Nn(n,0,1),Ir=(n,e,t)=>n+(e-n)*t,Jn=n=>(1-Math.cos(Math.PI*ni(n)))*.5,vs=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),{abs:ln,min:Rn,max:mn,sign:Co,sin:oh,cos:xf,sqrt:Pr,PI:_0}=Math,ci=2,df=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]},{length:3200,bends:[[46,148,-52],[164,286,48],[302,396,-22],[414,520,73],[552,682,-76],[702,792,-7],[806,912,-63],[936,1050,60],[1076,1166,-14],[1186,1296,78],[1310,1446,-75],[1476,1600,4],[1740,1842,-54],[1860,1948,34],[1962,2050,-22],[2076,2166,76],[2186,2312,-78],[2344,2476,74],[2496,2616,-70],[2654,2794,76],[2822,2926,-23],[2956,3032,36],[3048,3140,0]],profile:[[0,-2,5.35],[170,-6.2,4.55],[364,-5.8,4.4],[604,-9,4.35],[876,-7,4.55],[1090,-5.7,4.4],[1360,-8.9,4.4],[1590,-2.3,5.05],[1760,-3.4,4.9],[1960,-6.8,4.45],[2120,-8.5,4.3],[2360,-6,4.4],[2530,-7.4,4.35],[2720,-8.8,4.45],[2930,-4.7,4.5],[3200,-1.6,5.4]]},{length:3800,bends:[[74,218,24],[286,490,-40],[534,722,52],[746,870,-26],[922,1050,45],[1068,1214,-70],[1252,1384,6],[1450,1652,-36],[1730,1932,46],[1962,2100,-24],[2120,2228,66],[2254,2396,-64],[2428,2554,17],[2592,2754,-49],[2836,3004,8],[3260,3376,75],[3394,3516,-61],[3534,3650,35],[3670,3750,0]],profile:[[0,-.5,5.5],[344,-2.7,5],[632,1.4,5.15],[856,4.2,4.8],[1110,1.7,4.5],[1310,-3.6,4.7],[1630,-1.1,5.15],[1920,2.8,5],[2100,4.4,4.75],[2280,-1.6,4.45],[2560,-4.2,4.8],[2760,1.3,4.95],[3020,.8,5.2],[3240,-2,5.15],[3454,-2.3,4.5],[3620,1.7,4.65],[3800,-.8,5.45]]}];function Ys(n=0,e=!1){let{length:t,bends:i,profile:s}=df[n]||df[0],r=0,o=new Float64Array(t/ci+1);for(let[v,w,m]of i){let f=ci*Math.round((w-v)*.205/ci),A=(m-r)*_0/(180*(w-v-f));for(let I=v;I<w;I+=ci)o[I/ci]=A*Jn(Rn(I-v,w-I)/f);r=m}let a=0,l=0,c=0,d=0,u=0,p=0,g=[];for(let v=0;v<o.length;v++){let w=e?o.length-1-v:v,m=w*ci,f=e?-o[w]:o[w],A=1;for(;s[A][0]<m;)A++;let I=s[A-1],M=s[A],P=Jn((m-I[0])/(M[0]-I[0])),B=Ir(I[1],M[1],P)*(e?-.01:.01),G=Ir(I[2],M[2],P);if(v){let V=(f+u)*ci*.5,T=(B+p)*.5,R=ci/Pr(1+T*T);a+=oh(d+V*.5)*R,c-=xf(d+V*.5)*R,l+=T*R,d+=V}g.push({x:a,y:l,z:c,w:G,k:f}),u=f,p=B}return{length:t,points:g}}var Ra=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95},{top:145,power:5.6,grip:11.36,agility:1.23},{top:181,power:5.47,grip:9.93,agility:.9},{top:149,power:5.49,grip:11.09,agility:1.15},{top:179,power:5.36,grip:10.23,agility:1.01},{top:159,power:5.86,grip:10.49,agility:.97},{top:153,power:5.18,grip:11.43,agility:1.18},{top:157,power:5.59,grip:11.02,agility:1.08}];function M0(n){let e=t=>t===2?2:t===1?1:0;return{engine:e(n?.engine),tyres:e(n?.tyres),gears:e(n?.gears),brakes:e(n?.brakes)}}function Ia(n,e,t){let i=Ra[n]||Ra[0],{engine:s,tyres:r,gears:o,brakes:a}=M0(e),l=[1,.89,1.1][o],c=(t?[1,.89,1.16]:[1,1.105,.95])[r],d=(t?[1,.94,1.08]:[1,1.04,.97])[r],u=(t?[1,1.1,1.04]:[1,1.095,1.19])[a],p=n===7&&t;return{top:i.top/3.6*(t?.975:1)*l*[1,1.01,1.075][s],power:i.power*(e===2?1.115:1)*(t&&!p?.965:1)*[1,1.092,1.17][s]*[1,1.145,.9][o],grip:i.grip*(e===1?1.095:1)*(p?.873:t?.79:1)*c,agility:i.agility*(e===1?1.045:1)*(t?.944:1)*d,brakes:(t?9.5:11.5)*u*Pr(c),ratio:l,engine:s,compact:n===3,mid:n===4?.36:n===3?-.065:0,model:Number.isInteger(n)&&Ra[n]?n:0}}function ah(n=0,e=0,t=!1){let{top:i,power:s,grip:r,brakes:o,agility:a}=Ia(n,e,t);return{top:i*3.6,power:s,grip:r,brakes:o,agility:a}}function vf(n,e=!1,t=0,i=0){let s=Ia(t,i,e);return Math.round(3.6*Rn(s.top,Pr(s.grip*.91/mn(1e-5,ln(n)))))}function ih(n,e){let t=Nn(e/ci,0,n.points.length-1),i=Rn(t|0,n.points.length-2),s=n.points[i],r=n.points[i+1];return{k:Ir(s.k,r.k,t-i),w:Ir(s.w,r.w,t-i),grade:(r.y-s.y)/ci}}function pf(n,e){return{x:n,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0,boost:0}}var b0=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16},{limit:205,grip:.949,power:1,brake:10.6,delay:.065,apex:1.24}];function S0(n,e,t,i){let s=b0[t],r=e.spec,o=n.points,a=o.length,l=new Float32Array(a),c=new Float32Array(a),d=s.brake*(i?.82:1),u=Rn(s.limit/3.6,r.top);for(let p=a-1;p>=0;p--){let g=o[p],v=ln(g.k),w=Pr(r.grip*s.grip/mn(1e-5,v)),m=p===a-1?u:Pr(l[p+1]**2+2*ci*d);l[p]=Rn(u,w,m);let f=Nn(g.k*82,-1,1),A=Nn(o[Rn(a-1,p+26)].k*82,-1,1);c[p]=(f*1.12-A*.82)*s.apex}return{pace:s,speeds:l,lines:c,side:1}}function mf(n,e){let t=Nn(e/ci,0,n.length-1),i=Rn(t|0,n.length-2);return Ir(n[i],n[i+1],t-i)}function gf(n,e,t,i,s){let{pace:r,speeds:o,lines:a}=n,{v:l,s:c,x:d}=e,u=t?t.s-c:1/0,p=mf(o,c+1.8+l*.11),g=mf(a,c+l*.32+1)+oh(c*.023)*.12,v=t?mn(17,(l-t.v)*2+10):0;if(u>v||u<-12)n.side=0;else{(!n.side||u>6&&t.x*n.side>1.2)&&(n.side=ln(t.x)>.6?-Co(t.x):Co(d-t.x)||1),ln(u)<4.6&&ln(d-t.x)>1.65&&(n.side=Co(d-t.x));let P=1-Jn((ln(u)-6)/((u>0?v:12)-6)),B=n.side*mn(1.93,t.x*n.side+2.38);g=Ir(g,B,P)}g=Nn(g,1.57-i.w,i.w-1.57);let w=g-d,m=i.k*l*l/e.spec.grip,f=Nn(m+w*.51-e.lateral*.055,-1,1),A=p-l,I=Nn(.64+A*.7,0,1)*r.power,M=Nn(-A*.57,0,1);return u>0&&u<9&&ln(d-t.x)<2.1&&l>t.v+.5&&(I=0,M=mn(M,ni((l-t.v)*.3-(u-4.5)*.1))),{steer:f,throttle:s<r.delay?0:I,brake:M,hand:!1}}function w0(n,e,t){let{model:i,engine:s}=n.spec;if(i===6||i===7){let o=i===6,a=s===2,l=s===1,c=n.rpm,d=o?.55*Jn((c-2050)/1700)+.45*Jn((c-4090)/1700):Jn((c-1950)/2400),u=l?10:a?3.8:6.3;n.boost=vs(n.boost,d*e,e>.5?u:6,t);let p=l?.046:a?.22:.116,g=1-p+p*n.boost;return o?g*(1+.36*n.boost*Jn((n.v-10)/13)):g*(1+.23*(1-Jn((n.v-5)/14)))}s===2&&(n.boost=vs(n.boost,e*Jn((n.v-7)/15),e>.5?3.9:5.2,t));let r=s===2?.74+.26*n.boost:1;return i===9?r*(.882+.214*Jn((n.rpm-5250)/1050)):r}function Ca(n,e,t,i,s,r,o){let a=n.spec,l=a.model,c=Nn(+e.steer||0,-1,1),d=ni(+e.brake||0),u=ni(+e.throttle||0)*(1-d);n.throttle=u,n.steer=vs(n.steer,c,a.agility*(o?13:c===0?12:9.4),i),n.hand=vs(n.hand,e.hand?ni((n.v-3)*.18):0,e.hand?9:5,i),n.brake=mn(d,n.hand*.95),n.shift=mn(0,n.shift-i),n.impact=mn(0,n.impact-i);let p=n.v/a.top,g=w0(n,u,i),v=a.power*u*(n.shift>0?.56:1)*g,w=a.mid&&Jn((p-.22)/.39)*(1-Jn((p-.76)/.24)),m=v*(1-.47*p-.36*p**2)*(1+a.mid*w),f=.26+.69*p**2+(1-u)*.74,A=a.brakes*d+n.hand*4.4,I=-t.grade*8.25,M=t.k*n.v*n.v/a.grip,P=Rn(ln(M)**2,4)*.5,B=ln(n.steer)*.27+mn(0,ln(M)-1)*2.4,G=m-f-A+I-P-B;n.v=Nn(n.v+G*i,0,a.top*1.016);let V=ni(n.v/8),T=1+n.hand*.12*ln(n.steer),R=M/T,E=ln(R),S=Co(R),C=n.steer*S,F=n.steer-R,Y=0,N=0;if(l>=5&&C>0){let ue=Jn((E-.22)/.72)*C,ae=ue*Jn((u-.28)/.72)*(n.shift>0?.56:1);if(l===5||l===6){let Me=l===5?.125:.031+.045*n.boost;N=S*ae*Me*(s?1.16:1),Y=ln(N)*2.7,F+=N*.81}else if(l===9){let Me=ae*(s?.158:.132);F-=S*Me,N=-S*Me*.27,Y=Me*.65}else l===8&&(N=S*ue*.035)}if(r){let ue=Rn(.46,E*.51)*S;F+=ue*(1-mn(0,C));let ae=ni(ln(t.k)*126)*ni((n.v-7)/9);if(C>0&&F*S>0){let Pe=ni((n.x*S+2.7)/5.25);F*=1-ae*(.39+.54*Pe)}let Me=ni((ln(n.x)-(t.w-2.25))/1.15);F*n.x>0&&E<1&&(F*=1-Me*.62)}E>1&&(F-=S*(E-1)*.68);let q=a.agility*(o?7.8:6.35)*(1-n.hand*.39)*(l===8?1.32:1),W=Rn(n.v*.31,4.25+n.v*.041)*a.agility,$=Nn(F,-1.48,1.48)*W;n.lateral=vs(n.lateral,$,q,i),n.lateral=Nn(n.lateral,-n.v*.36,n.v*.36),n.x+=n.lateral*i;let K=l>=5?mn(0,(E-.86)*1.4):(E-.86)*1.4;n.slip=vs(n.slip,ni(K+n.hand*.8+d*.08+Y)*V,9,i);let ve=n.hand*.3*n.steer,we=Math.atan2(n.lateral,mn(6,n.v))*(1-.71*n.slip)+V*n.steer*(.048+.09*n.slip)+ve+N;n.yaw=vs(n.yaw,Nn(we,-.53,.53),l===8?19:11,i);let le=Pr(mn(0,n.v*n.v-n.lateral*n.lateral));n.distance=i*le/(1-n.x*t.k),n.s+=n.distance,C0(n,t,i)}function Eo(n){n.impact<=0&&(n.hit++,n.impact=.72)}var T0=[0,0,0,.235,0,0,.066,0,.191,.17],A0=[0,0,0,.335,0,0,.117,0,.24,.33],E0=[2.19,2.19,2.19,1.96,2.19,2.19,2.12,2.19,2,2.01];function rh(n,e){return e.w-(.96*xf(n.yaw)+E0[n.spec.model]*ln(oh(n.yaw)))}function C0(n,e,t){let i=rh(n,e),s=Co(n.x);if(ln(n.x)<=i){ln(n.x)<Rn(i-.25,e.w-1.65)&&(n.rail=0);return}if(n.rail!==s&&n.v>3){let r=ni(ln(n.lateral)*.2);Eo(n),n.v*=1-(.24+.34*r),n.lateral=-s*Rn(1.5,n.v*.18)}else n.lateral=s*Rn(0,n.lateral*s);n.rail=s,n.x=s*i,n.v=mn(0,n.v-t*mn(0,n.v-7)*1.12)}function R0(n,e,t,i){let s=ln(n.s-e.s),r=ln(n.x-e.x),o=n.s<e.s?n:e,a=o===n?e:n,l=4.52-T0[o.spec.model]-A0[a.spec.model];if(s>=l||r>3.45)return;let c=ln(n.yaw-e.yaw)*1.95+ln(n.yaw+e.yaw)*.4*s,d=1.94+Rn(1.5,c);if(r>=d)return;if(l-s<d-r&&s>l-.82){let f=o,A=a,I=mn(0,f.v-A.v);I>1.65&&(Eo(f),Eo(A)),f.v=mn(0,Rn(f.v,A.v+I*.24-.15)),A.v=Rn(A.spec.top*1.016,A.v+I*.26),f.s=mn(0,A.s-l);return}let u=n.x>e.x?n:e,p=u===n?e:n,g=rh(u,u===n?t:i),v=rh(p,p===n?t:i),w=Nn((p.x+u.x)*.5,-v+d*.5,g-d*.5);p.x=w-d*.5,u.x=w+d*.5;let m=mn(0,p.lateral-u.lateral);m>1.85&&(p.impact<=0&&(p.v*=.965),u.impact<=0&&(u.v*=.965),Eo(p),Eo(u)),p.lateral=Rn(p.lateral-m*.58,0),u.lateral=mn(u.lateral+m*.58,0)}var I0=[0,52,84,114,143,178],P0={5:[0,44,71,98,127,155],6:[0,56,91,124,156,185],7:[0,48,79,106,136,164],8:[0,50,78,106,134,160],9:[0,48,73,101,130,161]};function sh(n,e){n.speed=n.v*3.6;let t=n.spec.model,i=P0[t]||I0,s=n.speed/n.spec.ratio,r=n.gear;n.shift<=0&&(r<5&&s>i[r]&&r++,r>1&&s<i[r-1]*.83&&r--,r!==n.gear&&(n.shift=t===6?.079:.115,n.gear=r));let o=925+n.throttle*1250,a=t===6?7890:t===9?7790:t===7?6960:7310,l=mn(o,s/i[r]*a+n.throttle*310+n.hand*360);n.rpm=vs(n.rpm,Rn(8250,l),t===6?32:16,e)}function Pa(n,{car:e=0,tune:t=0,ai:i=0,rain:s=!1,assist:r=!0,rival:o}={}){let a=Nn(i|0,0,4),l=pf(a?-1.95:0,Ia(e,t,s)),c=Number.isInteger(o)&&Ra[o]?o:e===1?0:1,u=a?pf(1.95,Ia(c,a===4?{engine:2,tyres:s?2:1,brakes:s?1:2}:a===3?1:0,s)):null,p=u?S0(n,u,a,s):null,g={p:l,bot:u,time:0,done:!1,won:!1,step:A,otherTime:f},v=0,w=null;function m(I,M,P,B){return I+M*ni((n.length-P)/mn(1e-6,B-P))}function f(){if(!u||!g.done)return null;if(u.finishTime!==null)return u.finishTime;if(w!==null)return w;let I={...u,spec:{...u.spec}},M={...p},P=1/120,B=v;for(;I.s<n.length;){let G=I.s,V=ih(n,G),T=gf(M,I,null,V,B);if(Ca(I,T,V,P,s,!1,!0),sh(I,P),I.s>=n.length)return w=m(B,P,G,I.s),w;B+=P}return null}function A(I,M={}){if(!(I>0)||!Number.isFinite(I)||g.done)return;let P=Math.ceil(I*120),B=I/P;for(let G=0;G<P&&!g.done;G++){let V=ih(n,l.s),T=l.s;if(u&&u.finishTime===null){let R=ih(n,u.s),E=u.s,S=gf(p,u,l,R,g.time);Ca(u,S,R,B,s,!1,!0),Ca(l,M,V,B,s,r,!1),R0(l,u,V,R),sh(u,B),u.s>=n.length&&(u.finishTime=m(g.time,B,E,u.s),u.s=n.length)}else Ca(l,M,V,B,s,r,!1);sh(l,B),l.s>=n.length?(l.finishTime=m(g.time,B,T,l.s),l.s=n.length,g.done=!0,g.won=!u||u.finishTime===null||l.finishTime<=u.finishTime,v=g.time+B,u&&u.finishTime>l.finishTime&&(w=u.finishTime,u.finishTime=null),g.time=l.finishTime):g.time+=B}}return g}var en=[["T24","\u7DCB\u7D05","\u5168\u80FD\u8DD1\u8ECA",14942473,"NP 0024","\u5E73\u8861\u51FA\u5F4E\u52A0\u901F\u8207\u9AD8\u901F\u7A69\u5B9A\u6027\u3002"],["T24 S","\u66DC\u9ED1","\u8F15\u91CF\u8DD1\u8ECA",2568002,"NP 0025","\u8F49\u5411\u76F4\u63A5\uFF0C\u9069\u5408\u9023\u7E8C\u5F4E\u3002"],["R32","\u6708\u767D","\u9AD8\u901F\u96D9\u9580",15724524,"NP 0032","\u4E2D\u5F8C\u6BB5\u6709\u529B\uFF0C\u9069\u5408\u9577\u76F4\u8DEF\u3002"],["K16","\u7425\u73C0","\u77ED\u8EF8\u6380\u80CC",15907109,"NP 0016","\u8ECA\u8EAB\u8F15\u5DE7\uFF0C\u6700\u64C5\u9577\u7A84\u5F4E\u3002"],["S30","\u6DF1\u85CD","\u9577\u9014 GT",2119621,"NP 0030","\u9577\u76F4\u8DEF\u5C3E\u901F\u9AD8\uFF0C\u5165\u5F4E\u8981\u65E9\u715E\u8ECA\u3002"],["H16","\u6696\u74F7\u767D","\u8DF3\u71C8\u659C\u80CC",16117211,"NP 0085","\u5F4E\u4E2D\u88DC\u6CB9\uFF0C\u8ECA\u5C3E\u6703\u9010\u6B65\u5E36\u51FA\u3002"],["V13","\u70C8\u6A59","\u96D9\u8F49\u5B50\u8DD1\u8ECA",16738334,"NP 0013","\u96D9\u6E26\u8F2A\u5206\u6BB5\u767C\u529B\uFF0C\u64C5\u9577\u9AD8\u901F\u8DEF\u6BB5\u3002"],["X20","\u9237\u85CD","\u56DB\u9A45\u623F\u8ECA",2510779,"NP 0207","\u8D77\u6B65\u5FEB\uFF0C\u6FD5\u5730\u51FA\u5F4E\u6642\u5C24\u5176\u7A69\u5B9A\u3002"],["M20","\u78A7\u7DA0","\u4E2D\u7F6E\u96D9\u5EA7",432011,"NP 0020","\u8F49\u5411\u53CD\u61C9\u5FEB\uFF0C\u5165\u5F4E\u8F15\u9EDE\u65B9\u5411\u3002"],["F18","\u9752\u6AB8","\u9AD8\u8F49\u6380\u80CC",10143282,"NP 0018","\u9AD8\u8F49\u6709\u529B\uFF0C\u51FA\u5F4E\u592A\u65E9\u8E29\u76E1\u6703\u63A8\u982D\u3002"]],Lr=[["FR","3.0 L \u76F4\u516D"],["FR","3.0 L \u76F4\u516D"],["AWD","2.6 L \u76F4\u516D"],["FF","1.6 L \u76F4\u56DB"],["FR","3.0 L \u516D\u7F38"],["FR","1.6 L \u76F4\u56DB"],["FR","1.3 L \u96D9\u8F49\u5B50"],["AWD","2.0 L \u6E26\u8F2A"],["MR","2.0 L \u76F4\u56DB"],["FF","1.8 L \u76F4\u56DB"]],_f=n=>[0,2,6,7].includes(n),Vn=[{name:"\u963F\u6D1B",alias:"\u534A\u5C71\u901F\u905E",quote:"\u300C\u4F60\u67B6\u8ECA\u5FEB\u904E\u6211\u3002\u53EF\u60DC\u5462\u5EA6\u5187\u4E5C\u76F4\u8DEF\u3002\u300D",route:3,reverse:!1,day:!1,rain:!1,ai:1,rival:3,limit:154,rivalLook:{paint:16757530,wrap:4,wing:1,kit:1,rims:3,plate:"LOK 16"}},{name:"\u6674\u59D0",alias:"\u77F3\u6FB3\u96E8\u71D5",quote:"\u300C\u5481\u5927\u96E8\uFF0C\u4F60\u4EF2\u7528\u55F0\u5957\u80CE\u5440\uFF1F\u300D",route:1,reverse:!0,day:!1,rain:!0,ai:2,rival:1,limit:139,rivalLook:{paint:1293231,wrap:5,kit:1,wing:2,rims:2,plate:"RAIN 25"}},{name:"\u5353\u4ED4",alias:"\u6668\u5149\u8ECA\u6703",quote:"\u300C\u7B49\u9663\u904E\u5497\u500B\u9AEE\u593E\u5F4E\uFF0C\u4E00\u9F4A\u7747\u65E5\u51FA\u5416\u3002\u300D",route:2,reverse:!1,day:!0,rain:!1,ai:3,rival:2,limit:132,rivalLook:{paint:5387449,wrap:6,kit:1,wing:2,rims:1,plate:"DAWN 32"}},{name:"\u68EE\u54E5",alias:"\u6771\u5CB8\u5FEB\u7DDA",quote:"\u300C\u898B\u5230\u500B\u6D77\uFF0C\u671B\u4E0B\u5012\u5F8C\u93E1\u3002\u5230\u6642\u6211\u5C31\u904E\u4F60\u3002\u300D",route:4,reverse:!1,day:!0,rain:!1,ai:3,rival:4,limit:129,rivalLook:{paint:16733206,wrap:7,kit:1,rims:3,wing:1,plate:"EAST 30"}},{name:"\u963F\u5A77",alias:"\u5FB7\u8A18\u8ECA\u623F",quote:"\u300C\u67B6\u8ECA\u6539\u5230\u5481\uFF0C\u4EF2\u4F7F\u5514\u4F7F\u6211\u8B93\u4F60\u4E09\u79D2\uFF1F\u300D",route:0,reverse:!0,day:!1,rain:!0,ai:4,rival:0,limit:138,rivalLook:{paint:10423586,wrap:8,wing:2,rims:1,kit:1,plate:"TING 24"}},{name:"\u57F9\u53D4",alias:"\u8001\u53CB\u8A18",quote:"\u300C\u7576\u5E74\u6211\u63F8\u5462\u67B6\u8ECA\uFF0C\u4EF2\u672A\u6709\u4F60\u5440\u3002\u300D",route:0,reverse:!1,day:!0,rain:!1,ai:2,rival:5,limit:138,rivalLook:{paint:12067887,wrap:9,wing:0,rims:1,kit:1,plate:"PUI 85"}},{name:"\u963F\u7199",alias:"\u6771\u5CB8\u8F49\u5B50",quote:"\u300C\u6211\u4E00\u64BB\u8ECA\uFF0C\u6210\u689D\u8857\u90FD\u77E5\u6211\u51FA\u5497\u9580\u3002\u300D",route:4,reverse:!0,day:!1,rain:!1,ai:3,rival:6,limit:137,rivalLook:{paint:1385812,wrap:10,wing:2,rims:1,kit:1,plate:"HEI 13"}},{name:"\u5BB6\u742A",alias:"\u96E8\u591C\u5FEB\u8ECA",quote:"\u300C\u807D\u671D\u5148\u505C\u96E8\u558E\u3002\u4E0D\u5982\u4F9D\u5BB6\u8DD1\uFF1F\u300D",route:2,reverse:!0,day:!1,rain:!0,ai:3,rival:7,limit:155,rivalLook:{paint:15198181,wrap:11,wing:0,rims:2,kit:1,plate:"KAY 20"}},{name:"\u963F\u8B19",alias:"\u5C71\u9802\u591C\u66F4",quote:"\u300C\u982D\u5148\u55F0\u500B\u5F4E\uFF0C\u4F60\u65E9\u5497\u5C11\u5C11\u626D\u8EDA\u3002\u300D",route:3,reverse:!0,day:!1,rain:!1,ai:4,rival:8,limit:141,rivalLook:{paint:7022203,wrap:12,wing:0,rims:3,kit:1,plate:"HIM 2"}},{name:"\u5C0F\u55AC",alias:"\u5357\u5340\u9AD8\u8F49",quote:"\u300C\u4F60\u807D\u5230\u6211\u8F49\u6CE2\uFF0C\u5C31\u77E5\u6211\u8FFD\u5230\u569F\u5587\u3002\u300D",route:1,reverse:!1,day:!0,rain:!1,ai:4,rival:9,limit:115,rivalLook:{paint:11193638,wrap:13,wing:2,rims:3,kit:1,plate:"KIU 18"}}],yf=["\u539F\u5EE0","\u8CFD\u8ECA\u7D05","\u73CA\u745A\u6A59","\u7425\u73C0\u9EC3","\u677E\u8449\u7DA0","\u6E56\u6C34\u7DA0","\u51B0\u5DDD\u85CD","\u8CFD\u9053\u85CD","\u7D2B\u7F85\u862D","\u6AFB\u82B1\u7C89","\u73CD\u73E0\u767D","\u9226\u9280","\u66DC\u9ED1"],lh=[null,15536406,16404753,16235796,946753,771754,6472951,1527772,8010708,16014999,15725291,8752535,1646124],La=[["engine","\u5F15\u64CE",["\u539F\u88DD","\u9AD8\u8F49 NA","\u6E26\u8F2A"],["\u7DDA\u6027\u8F38\u51FA\uFF0C\u5BB9\u6613\u638C\u63E1\u6CB9\u9580\u3002","\u6CB9\u9580\u53CD\u61C9\u76F4\u63A5\uFF0C\u8D77\u6B65\u8F03\u5FEB\u3002","\u4E2D\u9AD8\u901F\u63A8\u529B\u5F37\uFF0C\u4F4E\u8F49\u6642\u6709\u9072\u6EEF\u3002"]],["tyres","\u8F2A\u80CE",["\u8857\u80CE","\u534A\u71B1\u7194","\u96E8\u80CE"],["\u517C\u9867\u4E7E\u5730\u53CA\u6FD5\u5730\u3002","\u4E7E\u5730\u54AC\u5730\u66F4\u597D\uFF0C\u96E8\u5730\u5BB9\u6613\u6253\u6ED1\u3002","\u96E8\u5730\u6293\u5730\u63D0\u5347\uFF0C\u4E7E\u5730\u7A0D\u5F31\u3002"]],["gears","\u9F52\u6BD4",["\u539F\u88DD","\u5BC6\u9F52","\u758F\u9F52"],["\u517C\u9867\u52A0\u901F\u8207\u5C3E\u901F\u3002","\u51FA\u5F4E\u52A0\u901F\u66F4\u5FEB\uFF0C\u72A7\u7272\u5C3E\u901F\u3002","\u76F4\u8DEF\u6975\u901F\u8F03\u9AD8\uFF0C\u8D77\u6B65\u8F03\u6162\u3002"]],["brakes","\u715E\u8ECA",["\u539F\u88DD","\u904B\u52D5","\u7AF6\u8CFD"],["\u539F\u88DD\u715E\u8ECA\u529B\u5EA6\u3002","\u4E7E\u6FD5\u5730\u8868\u73FE\u5747\u8861\uFF0C\u96E8\u5730\u5236\u52D5\u6700\u5F37\u3002","\u4E7E\u5730\u5236\u52D5\u6700\u5F37\uFF0C\u96E8\u5730\u5B9C\u9078\u904B\u52D5\u3002"]]],L0=[["wrap","\u62C9\u82B1",["\u6DE8\u8272","\u96D9\u7DDA","\u78B3\u7E96","\u659C\u7D0B"]],["rims","\u8F2A\u5708",["\u539F\u88DD","\u9285\u516D\u5E45","\u767D\u5BC6\u5E45","\u9ED1\u6DF1\u5507"]],["wing","\u5C3E\u7FFC",["\u539F\u88DD","\u7121\u7FFC","GT \u7FFC"]],["kit","\u5305\u570D",["\u539F\u88DD","\u4E0B\u64FE\u6D41\u5957\u4EF6"]]],Ro=n=>"#"+(n>>>0).toString(16).padStart(6,"0"),Pi=(n,e=2)=>Number.isInteger(n)&&n>0&&n<=e?n:0,Da=n=>typeof n=="string"?n.toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/  +/g," ").trimStart().slice(0,8):"";function Dr(n={}){return Object.fromEntries(La.map(([e])=>[e,Pi(n?.[e])]))}function Ua(n){if(typeof n=="number")return Pi(n);let e=Object.values(Dr(n)).join("");return e==="0000"?0:"T"+e}function Mf(n,e){let t=Ua(n);return typeof t=="number"?["STOCK","GRIP","POWER"][t]:(_f(e)?["BOOST","SPORT","BOOST+"]:["STREET","NA","TURBO"])[n.engine||0]+" \xB7 "+["ROAD","DRY","WET"][n.tyres||0]}function Io(n={}){let e=n?.paint;return{...Number.isInteger(e)&&e>=0&&e<16777216?{paint:e}:{},wrap:Pi(n?.wrap,Vn.length+3),rims:Pi(n?.rims,3),wing:Pi(n?.wing),kit:Pi(n?.kit,1),plate:Da(n?.plate)}}function Na(n){let e=Pi(n.car,en.length-1),t={},i={};for(let s=0;s<en.length;s++)i[s]=Pi(n.slots?.[s],1),t[s]=[0,1].map(r=>{let o=n.bank?.[s]?.[r]||(s===e&&r===i[s]?n:{});return{tune:typeof o.tune=="number"?Pi(o.tune):Dr(o.tune),look:Io(o.look)}});return{bank:t,slots:i,car:e,tab:0,rain:!1,focus:"engine"}}var Li=n=>n.bank[n.car][n.slots[n.car]];function hh(n,e){for(let i of Object.values(e.bank))for(let s of i)s.look.plate=s.look.plate.trim();let t=Li(e);Object.assign(n,{car:e.car,bank:e.bank,slots:e.slots,tune:t.tune,look:t.look})}var Zs=n=>en[n.car][0]+"  /  "+(n.slots?.[n.car]===1?"B":"A"),uh=n=>[1,2,4].map(e=>'<i class="'+(e&n?"lit":"")+'">\u2605</i>').join(""),Yi=(n,e)=>Pi(n.badges?.[e],7),fh=n=>(n&1)+(n>>1&1)+(n>>2&1),D0=n=>("0"+n).slice(-2),ii=(n,e,t=!1,i="",s="")=>'<button type="button" data-a="'+n+'" class="'+(t?"picked":"")+'" aria-pressed="'+!!t+'" '+(i?'aria-label="'+i+'" ':"")+s+">"+e+"</button>";function ch(n,e,t){return'<div class="picks">'+e.map((i,s)=>ii(n+s,i,s===t)).join("")+"</div>"}function bf(n,e,t,i){return'<div class="partRow"><b>'+e+"</b>"+ch(n,t,i)+"</div>"}function dh(n,e){return'<div class="divisions">'+["\u8857\u8DD1\u8ECA\u7CFB","\u5C71\u8DEF\u7D93\u5178"].map((t,i)=>ii(e+i,"<span>"+t+"</span><b>"+(i?"06\u201310":"01\u201305")+"</b>",n===i)).join("")+"</div>"}function U0(n){let e=Math.floor(n.car/5);return'<div class="fleet">'+dh(e,"fleet")+'<div class="catalogue">'+en.map(([t,i,s],r)=>{if(Math.floor(r/5)!==e)return"";let o=n.bank[r][n.slots[r]],a=r===n.car;return ii("car"+r,"<em>"+D0(r+1)+'</em><img src="'+ART["model"+r]+'" alt=""><span><strong>'+t+" <sup>"+Lr[r][0]+"</sup></strong><small>"+s+'</small></span><i style="--tone:'+Ro(o.look.paint??en[r][3])+'"></i>',a,t+" "+s)}).join("")+"</div></div>"}function N0(n){let e=Li(n),t=typeof e.tune=="number"&&e.tune>0,i=La.find(([s])=>s===n.focus)||La[0];return'<div class="tuneBox">'+La.map(([s,r,o])=>bf(s,r,s==="engine"&&_f(n.car)?["\u539F\u88DD","\u9748\u654F","\u9AD8\u589E\u58D3"]:o,t?-1:Dr(e.tune)[s])).join("")+'<div class="tipBand"><i></i>'+(t?"\u6CBF\u7528\u820A\u7248"+(e.tune===1?"\u6293\u5730":"\u52D5\u529B")+"\u5957\u88DD\u3002\u9078\u96F6\u4EF6\u5F8C\u6539\u70BA\u7368\u7ACB\u8A2D\u5B9A\u3002":i[3][Dr(e.tune)[i[0]]])+'</div><div class="presets"><b>\u5FEB\u9078</b>'+["\u5C71\u8DEF","\u96E8\u6230","\u9AD8\u901F"].map((s,r)=>ii("preset"+r,s)).join("")+"</div></div>"}var Sf=[{engine:1,tyres:1,gears:1,brakes:2},{engine:1,tyres:2,gears:0,brakes:1},{engine:2,tyres:1,gears:2,brakes:2}];function F0(n,e){let{look:t}=Li(n),i=t.paint,s=i===void 0?0:lh.indexOf(i),r=Ro(i??en[n.car][3]),o=Vn.findIndex(l=>l.rival===n.car),a=Yi(e,o)&1;return'<div class="looks"><div class="paintcap"><b>\u8ECA\u6F06\u3000<span>'+(yf[s]||r.toUpperCase())+"</span></b>"+(a?ii("team",(t.wrap===o+4?"\u2713 ":"\u5957\u7528")+Vn[o].name+"\u6B3E\u5F0F",t.wrap===o+4):"<span>\u8D0F"+Vn[o].name+"\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F</span>")+'</div><div class="palette">'+lh.map((l,c)=>ii("paint"+c,'<i style="--tone:'+Ro(l??en[n.car][3])+'">'+(c===0?"\u539F":"")+"</i>",s===c,yf[c])).join("")+'<label class="paintMix" aria-label="\u81EA\u8A02\u984F\u8272"><input type="color" value="'+r+'" id="mixPaint" aria-label="\u81EA\u8A02\u984F\u8272"><b>\uFF0B</b></label></div>'+L0.map(([l,c,d])=>bf(l,c,d,t[l])).join("")+"</div>"}function wf(n,e){e?n.paint=lh[e]:delete n.paint}function O0(n){let{look:e}=Li(n);return'<div class="plateBox"><div class="plateTop"><div class="tagPlate">'+(e.plate||en[n.car][4])+"</div><em>"+e.plate.length+' / 8</em></div><div class="typePad">'+Array.from("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(t=>ii("letter"+t,t)).join("")+ii("plateSpace","\u7A7A\u683C")+ii("eraseplate","\u6E05\u7A7A")+ii("eraseOne","\u232B",!1,"\u522A\u9664\u4E00\u500B\u5B57\u5143")+"</div></div>"}function k0(n){let e=Li(n),t=ah(n.car,e.tune,n.rain),i=ah(n.car,0,n.rain);return'<div class="meters">'+[["top","\u6975\u901F",225],["power","\u52A0\u901F",8],["grip","\u6293\u5730",14],["brakes","\u5236\u52D5",16]].map(([s,r,o])=>{let a=t[s],l=a-i[s],c=s==="top"?0:2;return'<div><div class="meterTop"><span>'+r+"</span><b>"+a.toFixed(c)+"</b><small>"+(s==="top"?"km/h":"m/s\xB2")+'</small><em class="'+(l>.001?"more":l<-.001?"less":"")+'">'+(Math.abs(l)<.001?"\u2014":(l>0?"+":"")+l.toFixed(c))+'</em></div><div class="meterLine"><i style="width:'+Math.min(100,100*a/o)+'%"></i><s style="left:'+Math.min(99.3,100*i[s]/o)+'%"></s></div></div>'}).join("")+"</div>"}function Tf(n,e,t){let i=en[n.car],s=n.slots[n.car];return'<div class="shop"><header class="shopHeader"><button data-a="back" class="round" aria-label="\u53D6\u6D88\u4E26\u8FD4\u56DE">'+t.left+'</button><strong>\u5FB7\u8A18\u8ECA\u623F</strong><div class="benches">'+["\u63C0\u8ECA","\u6027\u80FD","\u5916\u89C0","\u8ECA\u724C"].map((r,o)=>ii("tab"+o,r,n.tab===o)).join("")+'</div><button class="resetCar" data-a="factory">'+t.replay+' \u539F\u88DD</button><button class="commitCar" data-a="equip">'+t.check+' \u5132\u5B58\u4E26\u4F7F\u7528</button></header><div class="bench">'+[U0,N0,F0,O0][n.tab](n,e)+'</div><div class="shopModel"><span class="en">'+i[0]+"</span><div><strong>"+i[2]+"<em>"+Lr[n.car][0]+"</em><small>"+Lr[n.car][1]+"</small></strong><span>"+i[5]+'</span></div></div><div class="slotBox"><span>\u65B9\u6848</span>'+ch("slot",["A","B"],s)+'</div><div id="spin" aria-label="\u62D6\u52D5\u8ECA\u8F1B\u65CB\u8F49"></div><div class="inspect">'+ii("rotateL",t.left,!1,"\u5411\u5DE6\u8F49")+"<span>\u62D6\u52D5\u65CB\u8F49</span>"+ii("rotateR",t.right,!1,"\u5411\u53F3\u8F49")+'</div><button class="inspectBtn" data-a="inspect">'+t.inspect+' \u8CDE\u8ECA</button><button data-a="revSound" class="listen" aria-label="\u8A66\u807D\u5F15\u64CE\u8072">'+(e.muted?t.muted:t.sound)+'<span>\u8A66\u807D</span><i></i><i></i><i></i><i></i></button><div class="shopBottom"><div class="weatherBench"><div>\u5C0D\u6BD4\u539F\u88DD</div>'+ch("surface",["\u4E7E\u5730","\u96E8\u5730"],+n.rain)+"</div>"+k0(n)+'<button data-a="test" class="trycar">'+t.duel+" \u8A66\u8ECA</button></div></div>"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Il="174";var Jf=0,Yh=1,$f=2;var Zh=1,Kf=2,ki=3,ts=0,qn=1,Xn=2,os=0,tr=1,Kn=2,Jh=3,$h=4,jf=5,As=100,Qf=101,ed=102,td=103,nd=104,id=200,sd=201,rd=202,od=203,ol=204,al=205,ad=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Pl=0,Ll=1,Dl=2,nr=3,Ul=4,Nl=5,Fl=6,Ol=7,Kh=0,gd=1,xd=2,as=0,vd=1,yd=2,_d=3,Md=4,bd=5,Sd=6,wd=7;var jh=300,lr=301,cr=302,kl=303,Bl=304,na=306,ns=1e3,Ni=1001,Kr=1002,ui=1003,Td=1004;var ia=1005;var $n=1006,zl=1007;var Ps=1008;var Bi=1009,Qh=1010,eu=1011,ao=1012,Vl=1013,Ls=1014,zi=1015,lo=1016,Hl=1017,Gl=1018,hr=1020,tu=35902,nu=1021,iu=1022,pi=1023,su=1024,ru=1025,er=1026,ir=1027,ou=1028,Wl=1029,au=1030,ql=1031;var Xl=1033,sa=33776,ra=33777,oa=33778,aa=33779,Yl=35840,Zl=35841,Jl=35842,$l=35843,Kl=36196,jl=37492,Ql=37496,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,la=36492,pc=36494,mc=36495,lu=36283,gc=36284,xc=36285,vc=36286;var ko=2300,ll=2301,rl=2302,kh=2400,Bh=2401,zh=2402;var Ad=3200,Ed=3201;var Cd=0,Rd=1,Ti="",Qt="srgb",sr="srgb-linear",Bo="linear",Xt="srgb";var Qs=7680;var Vh=519,Id=512,Pd=513,Ld=514,cu=515,Dd=516,Ud=517,Nd=518,Fd=519,cl=35044;var hu="300 es",Fi=2e3,zo=2001;var is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ph=Math.PI/180,hl=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Nt(n,e,t){return Math.max(e,Math.min(t,n))}function B0(n,e){return(n%e+e)%e}function mh(n,e,t){return(1-t)*n+t*e}function Ui(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],u=i[7],p=i[2],g=i[5],v=i[8],w=s[0],m=s[3],f=s[6],A=s[1],I=s[4],M=s[7],P=s[2],B=s[5],G=s[8];return r[0]=o*w+a*A+l*P,r[3]=o*m+a*I+l*B,r[6]=o*f+a*M+l*G,r[1]=c*w+d*A+u*P,r[4]=c*m+d*I+u*B,r[7]=c*f+d*M+u*G,r[2]=p*w+g*A+v*P,r[5]=p*m+g*I+v*B,r[8]=p*f+g*M+v*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-i*r*d+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,p=a*l-d*r,g=c*r-o*l,v=t*u+i*p+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return e[0]=u*w,e[1]=(s*c-d*i)*w,e[2]=(a*i-s*o)*w,e[3]=p*w,e[4]=(d*t-s*l)*w,e[5]=(s*r-a*t)*w,e[6]=g*w,e[7]=(i*l-c*t)*w,e[8]=(o*t-i*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Tt;function uu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Od(){let n=jr("canvas");return n.style.display="block",n}var Af={};function Ds(n){n in Af||(Af[n]=!0,console.warn(n))}function kd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Bd(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ef=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cf=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xt&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(s.r=$r(s.r),s.g=$r(s.g),s.b=$r(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:Bo,toXYZ:Ef,fromXYZ:Cf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:Ef,fromXYZ:Cf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var Ht=z0();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ur,ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ur===void 0&&(Ur=jr("canvas")),Ur.width=e.width,Ur.height=e.height;let i=Ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ur}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(es(t[i]/255)*255):t[i]=es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H0=0,Wn=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=$n,o=Ps,a=pi,l=Bi,c=n.DEFAULT_ANISOTROPY,d=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ts(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=jh;Wn.DEFAULT_ANISOTROPY=1;var un=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],p=l[1],g=l[5],v=l[9],w=l[2],m=l[6],f=l[10];if(Math.abs(d-p)<.01&&Math.abs(u-w)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+w)<.1&&Math.abs(v+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,M=(g+1)/2,P=(f+1)/2,B=(d+p)/4,G=(u+w)/4,V=(v+m)/4;return I>M&&I>P?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=B/i,r=G/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=B/s,r=V/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=G/r,s=V/r),this.set(i,s,r,t),this}let A=Math.sqrt((m-v)*(m-v)+(u-w)*(u-w)+(p-d)*(p-d));return Math.abs(A)<.001&&(A=1),this.x=(m-v)/A,this.y=(u-w)/A,this.z=(p-d)/A,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends is{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new un(0,0,e,t),this.scissorTest=!1,this.viewport=new un(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends fl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vo=class extends Wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends Wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ui,this.minFilter=ui,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3],p=r[o+0],g=r[o+1],v=r[o+2],w=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=g,e[t+2]=v,e[t+3]=w;return}if(u!==w||l!==p||c!==g||d!==v){let m=1-a,f=l*p+c*g+d*v+u*w,A=f>=0?1:-1,I=1-f*f;if(I>Number.EPSILON){let P=Math.sqrt(I),B=Math.atan2(P,f*A);m=Math.sin(m*B)/P,a=Math.sin(a*B)/P}let M=a*A;if(l=l*m+p*M,c=c*m+g*M,d=d*m+v*M,u=u*m+w*M,m===1-a){let P=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=P,c*=P,d*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=r[o],p=r[o+1],g=r[o+2],v=r[o+3];return e[t]=a*v+d*u+l*g-c*p,e[t+1]=l*v+d*p+c*u-a*g,e[t+2]=c*v+d*g+a*p-l*u,e[t+3]=d*v-a*u-l*p-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(s/2),u=a(r/2),p=l(i/2),g=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=p*d*u+c*g*v,this._y=c*g*u-p*d*v,this._z=c*d*v+p*g*u,this._w=c*d*u-p*g*v;break;case"YXZ":this._x=p*d*u+c*g*v,this._y=c*g*u-p*d*v,this._z=c*d*v-p*g*u,this._w=c*d*u+p*g*v;break;case"ZXY":this._x=p*d*u-c*g*v,this._y=c*g*u+p*d*v,this._z=c*d*v+p*g*u,this._w=c*d*u-p*g*v;break;case"ZYX":this._x=p*d*u-c*g*v,this._y=c*g*u+p*d*v,this._z=c*d*v-p*g*u,this._w=c*d*u+p*g*v;break;case"YZX":this._x=p*d*u+c*g*v,this._y=c*g*u+p*d*v,this._z=c*d*v-p*g*u,this._w=c*d*u-p*g*v;break;case"XZY":this._x=p*d*u-c*g*v,this._y=c*g*u-p*d*v,this._z=c*d*v+p*g*u,this._w=c*d*u+p*g*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],p=i+a+u;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>u){let g=2*Math.sqrt(1+i-a-u);this._w=(d-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>u){let g=2*Math.sqrt(1+a-i-u);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+u-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-s*a,this._w=o*d-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-t;return this._w=g*o+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,p=Math.sin(t*d)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ce=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),d=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*d,this.y=i+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new Ce,Rf=new ss,Es=class{constructor(e=new Ce(1/0,1/0,1/0),t=new Ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),Oa.subVectors(this.max,Po),Nr.subVectors(e.a,Po),Fr.subVectors(e.b,Po),Or.subVectors(e.c,Po),ys.subVectors(Fr,Nr),_s.subVectors(Or,Fr),Js.subVectors(Nr,Or);let t=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-Js.z,Js.y,ys.z,0,-ys.x,_s.z,0,-_s.x,Js.z,0,-Js.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-Js.y,Js.x,0];return!yh(t,Nr,Fr,Or,Oa)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,Nr,Fr,Or,Oa))?!1:(ka.crossVectors(ys,_s),t=[ka.x,ka.y,ka.z],yh(t,Nr,Fr,Or,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new Ce,new Ce,new Ce,new Ce,new Ce,new Ce,new Ce,new Ce],bi=new Ce,Fa=new Es,Nr=new Ce,Fr=new Ce,Or=new Ce,ys=new Ce,_s=new Ce,Js=new Ce,Po=new Ce,Oa=new Ce,ka=new Ce,$s=new Ce;function yh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$s.fromArray(n,r);let a=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=e.dot($s),c=t.dot($s),d=i.dot($s);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var G0=new Es,Lo=new Ce,_h=new Ce,rr=class{constructor(e=new Ce,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):G0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);let t=Lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(_h)),this.expandByPoint(Lo.copy(e.center).sub(_h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new Ce,Mh=new Ce,Ba=new Ce,Ms=new Ce,bh=new Ce,za=new Ce,Sh=new Ce,Ho=class{constructor(e=new Ce,t=new Ce(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mh.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),Ms.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=Ms.dot(this.direction),l=-Ms.dot(Ba),c=Ms.lengthSq(),d=Math.abs(1-o*o),u,p,g,v;if(d>0)if(u=o*l-a,p=o*a-l,v=r*d,u>=0)if(p>=-v)if(p<=v){let w=1/d;u*=w,p*=w,g=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;else p<=-v?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+c):p<=v?(u=0,p=Math.min(Math.max(-r,-l),r),g=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),g=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),g=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mh).addScaledVector(Ba,p),g}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),d>=0?(r=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,s,r){bh.subVectors(t,e),za.subVectors(i,e),Sh.crossVectors(bh,za);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ms.subVectors(this.origin,e);let l=a*this.direction.dot(za.crossVectors(Ms,za));if(l<0)return null;let c=a*this.direction.dot(bh.cross(Ms));if(c<0||l+c>o)return null;let d=-a*Ms.dot(Sh);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class n{constructor(e,t,i,s,r,o,a,l,c,d,u,p,g,v,w,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,d,u,p,g,v,w,m)}set(e,t,i,s,r,o,a,l,c,d,u,p,g,v,w,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=p,f[3]=g,f[7]=v,f[11]=w,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*d,g=o*u,v=a*d,w=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=g+v*c,t[5]=p-w*c,t[9]=-a*l,t[2]=w-p*c,t[6]=v+g*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*d,g=l*u,v=c*d,w=c*u;t[0]=p+w*a,t[4]=v*a-g,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=g*a-v,t[6]=w+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*d,g=l*u,v=c*d,w=c*u;t[0]=p-w*a,t[4]=-o*u,t[8]=v+g*a,t[1]=g+v*a,t[5]=o*d,t[9]=w-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*d,g=o*u,v=a*d,w=a*u;t[0]=l*d,t[4]=v*c-g,t[8]=p*c+w,t[1]=l*u,t[5]=w*c+p,t[9]=g*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,g=o*c,v=a*l,w=a*c;t[0]=l*d,t[4]=w-p*u,t[8]=v*u+g,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=g*u+v,t[10]=p-w*u}else if(e.order==="XZY"){let p=o*l,g=o*c,v=a*l,w=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=p*u+w,t[5]=o*d,t[9]=g*u-v,t[2]=v*u-g,t[6]=a*d,t[10]=w*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,q0)}lookAt(e,t,i){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),bs.crossVectors(i,si),bs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),bs.crossVectors(i,si)),bs.normalize(),Va.crossVectors(si,bs),s[0]=bs.x,s[4]=Va.x,s[8]=si.x,s[1]=bs.y,s[5]=Va.y,s[9]=si.y,s[2]=bs.z,s[6]=Va.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],u=i[5],p=i[9],g=i[13],v=i[2],w=i[6],m=i[10],f=i[14],A=i[3],I=i[7],M=i[11],P=i[15],B=s[0],G=s[4],V=s[8],T=s[12],R=s[1],E=s[5],S=s[9],C=s[13],F=s[2],Y=s[6],N=s[10],q=s[14],W=s[3],$=s[7],K=s[11],ve=s[15];return r[0]=o*B+a*R+l*F+c*W,r[4]=o*G+a*E+l*Y+c*$,r[8]=o*V+a*S+l*N+c*K,r[12]=o*T+a*C+l*q+c*ve,r[1]=d*B+u*R+p*F+g*W,r[5]=d*G+u*E+p*Y+g*$,r[9]=d*V+u*S+p*N+g*K,r[13]=d*T+u*C+p*q+g*ve,r[2]=v*B+w*R+m*F+f*W,r[6]=v*G+w*E+m*Y+f*$,r[10]=v*V+w*S+m*N+f*K,r[14]=v*T+w*C+m*q+f*ve,r[3]=A*B+I*R+M*F+P*W,r[7]=A*G+I*E+M*Y+P*$,r[11]=A*V+I*S+M*N+P*K,r[15]=A*T+I*C+M*q+P*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],p=e[10],g=e[14],v=e[3],w=e[7],m=e[11],f=e[15];return v*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*g-i*l*g)+w*(+t*l*g-t*c*p+r*o*p-s*o*g+s*c*d-r*l*d)+m*(+t*c*u-t*a*g-r*o*u+i*o*g+r*a*d-i*c*d)+f*(-s*a*d-t*l*u+t*a*p+s*o*u-i*o*p+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],p=e[10],g=e[11],v=e[12],w=e[13],m=e[14],f=e[15],A=u*m*c-w*p*c+w*l*g-a*m*g-u*l*f+a*p*f,I=v*p*c-d*m*c-v*l*g+o*m*g+d*l*f-o*p*f,M=d*w*c-v*u*c+v*a*g-o*w*g-d*a*f+o*u*f,P=v*u*l-d*w*l-v*a*p+o*w*p+d*a*m-o*u*m,B=t*A+i*I+s*M+r*P;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/B;return e[0]=A*G,e[1]=(w*p*r-u*m*r-w*s*g+i*m*g+u*s*f-i*p*f)*G,e[2]=(a*m*r-w*l*r+w*s*c-i*m*c-a*s*f+i*l*f)*G,e[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*g-i*l*g)*G,e[4]=I*G,e[5]=(d*m*r-v*p*r+v*s*g-t*m*g-d*s*f+t*p*f)*G,e[6]=(v*l*r-o*m*r-v*s*c+t*m*c+o*s*f-t*l*f)*G,e[7]=(o*p*r-d*l*r+d*s*c-t*p*c-o*s*g+t*l*g)*G,e[8]=M*G,e[9]=(v*u*r-d*w*r-v*i*g+t*w*g+d*i*f-t*u*f)*G,e[10]=(o*w*r-v*a*r+v*i*c-t*w*c-o*i*f+t*a*f)*G,e[11]=(d*a*r-o*u*r-d*i*c+t*u*c+o*i*g-t*a*g)*G,e[12]=P*G,e[13]=(d*w*s-v*u*s+v*i*p-t*w*p-d*i*m+t*u*m)*G,e[14]=(v*a*s-o*w*s-v*i*l+t*w*l+o*i*m-t*a*m)*G,e[15]=(o*u*s-d*a*s+d*i*l-t*u*l-o*i*p+t*a*p)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+i,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,u=a+a,p=r*c,g=r*d,v=r*u,w=o*d,m=o*u,f=a*u,A=l*c,I=l*d,M=l*u,P=i.x,B=i.y,G=i.z;return s[0]=(1-(w+f))*P,s[1]=(g+M)*P,s[2]=(v-I)*P,s[3]=0,s[4]=(g-M)*B,s[5]=(1-(p+f))*B,s[6]=(m+A)*B,s[7]=0,s[8]=(v+I)*G,s[9]=(m-A)*G,s[10]=(1-(p+w))*G,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),a=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Si.copy(this);let c=1/r,d=1/o,u=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=d,Si.elements[5]*=d,Si.elements[6]*=d,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,t.setFromRotationMatrix(Si),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Fi){let l=this.elements,c=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,v;if(a===Fi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===zo)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Fi){let l=this.elements,c=1/(t-e),d=1/(i-s),u=1/(o-r),p=(t+e)*c,g=(i+s)*d,v,w;if(a===Fi)v=(o+r)*u,w=-2*u;else if(a===zo)v=r*u,w=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=w,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kr=new Ce,Si=new on,W0=new Ce(0,0,0),q0=new Ce(1,1,1),bs=new Ce,Va=new Ce,si=new Ce,If=new on,Pf=new ss,Oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return If.makeRotationFromQuaternion(e),this.setFromRotationMatrix(If,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pf.setFromEuler(this),this.setFromQuaternion(Pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},X0=0,Lf=new Ce,Br=new ss,$i=new on,Ha=new Ce,Do=new Ce,Y0=new Ce,Z0=new ss,Df=new Ce(1,0,0),Uf=new Ce(0,1,0),Nf=new Ce(0,0,1),Ff={type:"added"},J0={type:"removed"},zr={type:"childadded",child:null},wh={type:"childremoved",child:null},Pn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Ce,t=new Oi,i=new ss,s=new Ce(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new Tt}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,t){return Br.setFromAxisAngle(e,t),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(Uf,e)}rotateZ(e){return this.rotateOnAxis(Nf,e)}translateOnAxis(e,t){return Lf.copy(e).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(Uf,e)}translateZ(e){return this.translateOnAxis(Nf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Do,Ha,this.up):$i.lookAt(Ha,Do,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),Br.setFromRotationMatrix($i),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J0),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Z0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),p=o(e.skeletons),g=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Pn.DEFAULT_UP=new Ce(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new Ce,Ki=new Ce,Th=new Ce,ji=new Ce,Vr=new Ce,Hr=new Ce,Of=new Ce,Ah=new Ce,Eh=new Ce,Ch=new Ce,Rh=new un,Ih=new un,Ph=new un,Qi=class n{constructor(e=new Ce,t=new Ce,i=new Ce){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wi.subVectors(s,t),Ki.subVectors(i,t),Th.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(Ki),l=wi.dot(Th),c=Ki.dot(Ki),d=Ki.dot(Th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,g=(c*l-a*d)*p,v=(o*d-a*l)*p;return r.set(1-g-v,v,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Rh.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,i),Ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),Ki.subVectors(e,t),wi.cross(Ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),wi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Vr.subVectors(s,i),Hr.subVectors(r,i),Ah.subVectors(e,i);let l=Vr.dot(Ah),c=Hr.dot(Ah);if(l<=0&&c<=0)return t.copy(i);Eh.subVectors(e,s);let d=Vr.dot(Eh),u=Hr.dot(Eh);if(d>=0&&u<=d)return t.copy(s);let p=l*u-d*c;if(p<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Vr,o);Ch.subVectors(e,r);let g=Vr.dot(Ch),v=Hr.dot(Ch);if(v>=0&&g<=v)return t.copy(r);let w=g*c-l*v;if(w<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(Hr,a);let m=d*v-g*u;if(m<=0&&u-d>=0&&g-v>=0)return Of.subVectors(r,s),a=(u-d)/(u-d+(g-v)),t.copy(s).addScaledVector(Of,a);let f=1/(m+w+p);return o=w*f,a=p*f,t.copy(i).addScaledVector(Vr,o).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Lh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ht.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ht.workingColorSpace){if(e=B0(e,1),t=Nt(t,0,1),i=Nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Lh(o,r,e+1/3),this.g=Lh(o,r,e),this.b=Lh(o,r,e-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=Vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=$r(e.r),this.g=$r(e.g),this.b=$r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return Ht.fromWorkingColorSpace(On.copy(this),e),Math.round(Nt(On.r*255,0,255))*65536+Math.round(Nt(On.g*255,0,255))*256+Math.round(Nt(On.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.fromWorkingColorSpace(On.copy(this),t);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Qt){Ht.fromWorkingColorSpace(On.copy(this),e);let t=On.r,i=On.g,s=On.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Ga);let i=mh(Ss.h,Ga.h,t),s=mh(Ss.s,Ga.s,t),r=mh(Ss.l,Ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ft;Ft.NAMES=Vd;var $0=0,rs=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=tr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ol&&(i.blendSrc=this.blendSrc),this.blendDst!==al&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vn=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bn=new Ce,Wa=new Rt,K0=0,cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var Wo=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qo=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var hn=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},j0=0,hi=new on,Dh=new Pn,Gr=new Ce,ri=new Es,Uo=new Es,In=new Ce,gn=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?qo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Ce(-1/0,-1/0,-1/0),new Ce(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Ce,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(In.addVectors(ri.min,Uo.min),ri.expandByPoint(In),In.addVectors(ri.max,Uo.max),ri.expandByPoint(In)):(ri.expandByPoint(Uo.min),ri.expandByPoint(Uo.max))}ri.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)In.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(In));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)In.fromBufferAttribute(a,c),l&&(Gr.fromBufferAttribute(e,c),In.add(Gr)),s=Math.max(s,i.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let V=0;V<i.count;V++)a[V]=new Ce,l[V]=new Ce;let c=new Ce,d=new Ce,u=new Ce,p=new Rt,g=new Rt,v=new Rt,w=new Ce,m=new Ce;function f(V,T,R){c.fromBufferAttribute(i,V),d.fromBufferAttribute(i,T),u.fromBufferAttribute(i,R),p.fromBufferAttribute(r,V),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,R),d.sub(c),u.sub(c),g.sub(p),v.sub(p);let E=1/(g.x*v.y-v.x*g.y);isFinite(E)&&(w.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(E),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(E),a[V].add(w),a[T].add(w),a[R].add(w),l[V].add(m),l[T].add(m),l[R].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let V=0,T=A.length;V<T;++V){let R=A[V],E=R.start,S=R.count;for(let C=E,F=E+S;C<F;C+=3)f(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let I=new Ce,M=new Ce,P=new Ce,B=new Ce;function G(V){P.fromBufferAttribute(s,V),B.copy(P);let T=a[V];I.copy(T),I.sub(P.multiplyScalar(P.dot(T))).normalize(),M.crossVectors(B,T);let E=M.dot(l[V])<0?-1:1;o.setXYZW(V,I.x,I.y,I.z,E)}for(let V=0,T=A.length;V<T;++V){let R=A[V],E=R.start,S=R.count;for(let C=E,F=E+S;C<F;C+=3)G(e.getX(C+0)),G(e.getX(C+1)),G(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);let s=new Ce,r=new Ce,o=new Ce,a=new Ce,l=new Ce,c=new Ce,d=new Ce,u=new Ce;if(e)for(let p=0,g=e.count;p<g;p+=3){let v=e.getX(p+0),w=e.getX(p+1),m=e.getX(p+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,w),o.fromBufferAttribute(t,m),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,p=new c.constructor(l.length*d),g=0,v=0;for(let w=0,m=l.length;w<m;w++){a.isInterleavedBufferAttribute?g=l[w]*a.data.stride+a.offset:g=l[w]*d;for(let f=0;f<d;f++)p[v++]=c[g++]}return new cn(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){let p=c[d],g=e(p,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,p=c.length;u<p;u++){let g=c[u];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let p=0,g=u.length;p<g;p++)d.push(u[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new on,Ks=new Ho,qa=new rr,Bf=new Ce,Xa=new Ce,Ya=new Ce,Za=new Ce,Uh=new Ce,Ja=new Ce,zf=new Ce,$a=new Ce,Bt=class extends Pn{constructor(e=new gn,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],u=r[l];d!==0&&(Uh.fromBufferAttribute(u,e),o?Ja.addScaledVector(Uh,d):Ja.addScaledVector(Uh.sub(t),d))}t.add(Ja)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(qa.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(qa,Bf)===null||Ks.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(kf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(kf),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,w=p.length;v<w;v++){let m=p[v],f=o[m.materialIndex],A=Math.max(m.start,g.start),I=Math.min(a.count,Math.min(m.start+m.count,g.start+g.count));for(let M=A,P=I;M<P;M+=3){let B=a.getX(M),G=a.getX(M+1),V=a.getX(M+2);s=Ka(this,f,e,i,c,d,u,B,G,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),w=Math.min(a.count,g.start+g.count);for(let m=v,f=w;m<f;m+=3){let A=a.getX(m),I=a.getX(m+1),M=a.getX(m+2);s=Ka(this,o,e,i,c,d,u,A,I,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,w=p.length;v<w;v++){let m=p[v],f=o[m.materialIndex],A=Math.max(m.start,g.start),I=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let M=A,P=I;M<P;M+=3){let B=M,G=M+1,V=M+2;s=Ka(this,f,e,i,c,d,u,B,G,V),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),w=Math.min(l.count,g.start+g.count);for(let m=v,f=w;m<f;m+=3){let A=m,I=m+1,M=m+2;s=Ka(this,o,e,i,c,d,u,A,I,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Q0(n,e,t,i,s,r,o,a){let l;if(e.side===qn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ts,a),l===null)return null;$a.copy(a),$a.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:n}}function Ka(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Xa),n.getVertexPosition(l,Ya),n.getVertexPosition(c,Za);let d=Q0(n,e,t,i,Xa,Ya,Za,zf);if(d){let u=new Ce;Qi.getBarycoord(zf,Xa,Ya,Za,u),s&&(d.uv=Qi.getInterpolatedAttribute(s,a,l,c,u,new Rt)),r&&(d.uv1=Qi.getInterpolatedAttribute(r,a,l,c,u,new Rt)),o&&(d.normal=Qi.getInterpolatedAttribute(o,a,l,c,u,new Ce),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new Ce,materialIndex:0};Qi.getNormal(Xa,Ya,Za,p.normal),d.face=p,d.barycoord=u}return d}var eo=class n extends gn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],u=[],p=0,g=0;v("z","y","x",-1,-1,i,t,e,o,r,0),v("z","y","x",1,-1,i,t,-e,o,r,1),v("x","z","y",1,1,e,i,t,s,o,2),v("x","z","y",1,-1,e,i,-t,s,o,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(u,2));function v(w,m,f,A,I,M,P,B,G,V,T){let R=M/G,E=P/V,S=M/2,C=P/2,F=B/2,Y=G+1,N=V+1,q=0,W=0,$=new Ce;for(let K=0;K<N;K++){let ve=K*E-C;for(let he=0;he<Y;he++){let we=he*R-S;$[w]=we*A,$[m]=ve*I,$[f]=F,c.push($.x,$.y,$.z),$[w]=0,$[m]=0,$[f]=B>0?1:-1,d.push($.x,$.y,$.z),u.push(he/G),u.push(1-K/V),q+=1}}for(let K=0;K<V;K++)for(let ve=0;ve<G;ve++){let he=p+ve+Y*K,we=p+ve+Y*(K+1),le=p+(ve+1)+Y*(K+1),ue=p+(ve+1)+Y*K;l.push(he,we,ue),l.push(we,le,ue),W+=6}a.addGroup(g,W,T),g+=W,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function e1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var yc={clone:ur,merge:kn},t1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t1,this.fragmentShader=n1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=e1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xo=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new Ce,Vf=new Rt,Hf=new Rt,Ln=class extends Xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Hf),t.subVectors(Hf,Vf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ph*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wr=-90,qr=1,pl=class extends Pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Wr,qr,e,t);s.layers=this.layers,this.add(s);let r=new Ln(Wr,qr,e,t);r.layers=this.layers,this.add(r);let o=new Ln(Wr,qr,e,t);o.layers=this.layers,this.add(o);let a=new Ln(Wr,qr,e,t);a.layers=this.layers,this.add(a);let l=new Ln(Wr,qr,e,t);l.layers=this.layers,this.add(l);let c=new Ln(Wr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=w,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(u,p,g),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Yo=class extends Wn{constructor(e,t,i,s,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,i,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new eo(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:os});r.uniforms.tEquirect.value=t;let o=new Bt(s,r),a=t.minFilter;return t.minFilter===Ps&&(t.minFilter=$n),new pl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Gn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i1={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Ce),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let w of e.hand.values()){let m=t.getJointPose(w,i),f=this._getHandJoint(c,w);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=d.position.distanceTo(u.position),g=.02,v=.005;c.inputState.pinching&&p>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var no=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ts()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new Ce,Zo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ui(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},io=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,No=new Ce,Yr=new Ce,Zr=new Ce,Jr=new Rt,Fo=new Rt,Hd=new on,ja=new Ce,Oo=new Ce,Qa=new Ce,Gf=new Rt,Nh=new Rt,Wf=new Rt,Jo=class extends Pn{constructor(e=new io){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gl(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new Zo(i,3,0,!1)),Xr.setAttribute("uv",new Zo(i,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new Rt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Hd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;el(ja.set(-.5,-.5,0),Zr,o,Yr,s,r),el(Oo.set(.5,-.5,0),Zr,o,Yr,s,r),el(Qa.set(.5,.5,0),Zr,o,Yr,s,r),Gf.set(0,0),Nh.set(1,0),Wf.set(1,1);let a=e.ray.intersectTriangle(ja,Oo,Qa,!1,No);if(a===null&&(el(Oo.set(-.5,.5,0),Zr,o,Yr,s,r),Nh.set(0,1),a=e.ray.intersectTriangle(ja,Qa,Oo,!1,No),a===null))return;let l=e.ray.origin.distanceTo(No);l<e.near||l>e.far||t.push({distance:l,point:No.clone(),uv:Qi.getInterpolation(No,ja,Oo,Qa,Gf,Nh,Wf,new Rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function el(n,e,t,i,s,r){Jr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Fo.x=r*Jr.x-s*Jr.y,Fo.y=s*Jr.x+r*Jr.y):Fo.copy(Jr),n.copy(e),n.x+=Fo.x,n.y+=Fo.y,n.applyMatrix4(Hd)}var Fh=new Ce,s1=new Ce,r1=new Tt,Di=class{constructor(e=new Ce(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fh.subVectors(i,t).cross(s1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||r1.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new rr,tl=new Ce,so=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],u=s[6],p=s[7],g=s[8],v=s[9],w=s[10],m=s[11],f=s[12],A=s[13],I=s[14],M=s[15];if(i[0].setComponents(l-r,p-c,m-g,M-f).normalize(),i[1].setComponents(l+r,p+c,m+g,M+f).normalize(),i[2].setComponents(l+o,p+d,m+v,M+A).normalize(),i[3].setComponents(l-o,p-d,m-v,M-A).normalize(),i[4].setComponents(l-a,p-u,m-w,M-I).normalize(),t===Fi)i[5].setComponents(l+a,p+u,m+w,M+I).normalize();else if(t===zo)i[5].setComponents(a,u,w,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){return js.center.set(0,0,0),js.radius=.7071067811865476,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xl=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qf=new on,Hh=new Ho,nl=new rr,il=new Ce,$o=class extends Pn{constructor(e=new gn,t=new xl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),nl.radius+=r,e.ray.intersectsSphere(nl)===!1)return;qf.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(qf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let v=p,w=g;v<w;v++){let m=c.getX(v);il.fromBufferAttribute(u,m),Xf(il,m,l,s,e,t,this)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,w=g;v<w;v++)il.fromBufferAttribute(u,v),Xf(il,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xf(n,e,t,i,s,r,o){let a=Hh.distanceSqToPoint(n);if(a<t){let l=new Ce;Hh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends Wn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ko=class extends Wn{constructor(e,t,i,s,r,o,a,l,c,d=er){if(d!==er&&d!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===er&&(i=Ls),i===void 0&&d===ir&&(i=hr),super(null,s,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ui,this.minFilter=l!==void 0?l:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var yn=class n extends gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,d=l+1,u=e/a,p=t/l,g=[],v=[],w=[],m=[];for(let f=0;f<d;f++){let A=f*p-o;for(let I=0;I<c;I++){let M=I*u-r;v.push(M,-A,0),w.push(0,0,1),m.push(I/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let I=A+c*f,M=A+c*(f+1),P=A+1+c*(f+1),B=A+1+c*f;g.push(I,M,B),g.push(M,P,B)}this.setIndex(g),this.setAttribute("position",new hn(v,3)),this.setAttribute("normal",new hn(w,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var vl=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function o1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends or{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-i;break;case zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,l=2*i-t;break;case zh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,g=this._weightNext,v=(i-t)/(s-t),w=v*v,m=w*v,f=-p*m+2*p*w-p*v,A=(1+p)*m+(-1.5-2*p)*w+(-.5+p)*v+1,I=(-1-g)*m+(1.5+g)*w+.5*v,M=g*m-g*w;for(let P=0;P!==a;++P)r[P]=f*o[d+P]+A*o[c+P]+I*o[l+P]+M*o[u+P];return r}},Ml=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(i-t)/(s-t),u=1-d;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*d;return r}},bl=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sl(t,this.TimeBufferType),this.values=sl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:sl(e.times,Array),values:sl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ko:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&o1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,p=u-i,g=u+i;for(let v=0;v!==i;++v){let w=t[u+v];if(w!==t[p+v]||w!==t[g+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let g=0;g!==i;++g)t[p+g]=t[u+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=ll;var Rs=class extends di{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ko;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends di{};Sl.prototype.ValueTypeName="color";var wl=class extends di{};wl.prototype.ValueTypeName="number";var Tl=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)ss.slerpFlat(r,0,o,c-a,o,c,l);return r}},jo=class extends di{InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends di{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ko;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends di{};Al.prototype.ValueTypeName="vector";var Gh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},El=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=c.length;u<p;u+=2){let g=c[u],v=c[u+1];if(g.global&&(g.lastIndex=0),g.test(d))return v}return null}}},Gd=new El,ro=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cl=class extends ro{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gh.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=jr("img");function l(){d(),Gh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Qo=class extends ro{constructor(e){super(e)}load(e,t,i,s){let r=new Wn,o=new Cl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ea=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oh=new on,Yf=new Ce,Zf=new Ce,Wh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zf),t.updateMatrixWorld(),Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ar=class extends Xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qh=class extends Wh{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rl=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var du="\\[\\]\\.:\\/",a1=new RegExp("["+du+"]","g"),pu="[^"+du+"]",l1="[^"+du.replace("\\.","")+"]",c1=/((?:WC+[\/:])*)/.source.replace("WC",pu),h1=/(WCOD+)?/.source.replace("WCOD",l1),u1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),f1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),d1=new RegExp("^"+c1+h1+u1+f1+"$"),p1=["material","materials","bones","map"],Xh=class{constructor(e,t,i){let s=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a1,"")}static parseTrackName(e){let t=d1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);p1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Xh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);function mu(n,e,t,i){let s=m1(i);switch(t){case nu:return n*e;case su:return n*e;case ru:return n*e*2;case ou:return n*e/s.components*s.byteLength;case Wl:return n*e/s.components*s.byteLength;case au:return n*e*2/s.components*s.byteLength;case ql:return n*e*2/s.components*s.byteLength;case iu:return n*e*3/s.components*s.byteLength;case pi:return n*e*4/s.components*s.byteLength;case Xl:return n*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:case $l:return Math.max(n,16)*Math.max(e,8)/4;case Yl:case Jl:return Math.max(n,8)*Math.max(e,8)/2;case Kl:case jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case la:case pc:case mc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lu:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m1(n){switch(n){case Bi:case Qh:return{byteLength:1,components:1};case ao:case eu:case lo:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case Ls:case Vl:case zi:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function g1(n){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,d),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let d=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,d);else{u.sort((g,v)=>g.start-v.start);let p=0;for(let g=1;g<u.length;g++){let v=u[p],w=u[g];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++p,u[p]=w)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){let w=u[g];n.bufferSubData(c,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S1=`#ifdef USE_AOMAP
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
#endif`,w1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T1=`#ifdef USE_BATCHING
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
#endif`,A1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z1=`#define PI 3.141592653589793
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
} // validated`,V1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H1=`vec3 transformedNormal = objectNormal;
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
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`struct PhysicalMaterial {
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bm=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:x1,alphahash_pars_fragment:v1,alphamap_fragment:y1,alphamap_pars_fragment:_1,alphatest_fragment:M1,alphatest_pars_fragment:b1,aomap_fragment:S1,aomap_pars_fragment:w1,batching_pars_vertex:T1,batching_vertex:A1,begin_vertex:E1,beginnormal_vertex:C1,bsdfs:R1,iridescence_fragment:I1,bumpmap_pars_fragment:P1,clipping_planes_fragment:L1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:U1,clipping_planes_vertex:N1,color_fragment:F1,color_pars_fragment:O1,color_pars_vertex:k1,color_vertex:B1,common:z1,cube_uv_reflection_fragment:V1,defaultnormal_vertex:H1,displacementmap_pars_vertex:G1,displacementmap_vertex:W1,emissivemap_fragment:q1,emissivemap_pars_fragment:X1,colorspace_fragment:Y1,colorspace_pars_fragment:Z1,envmap_fragment:J1,envmap_common_pars_fragment:$1,envmap_pars_fragment:K1,envmap_pars_vertex:j1,envmap_physical_pars_fragment:cm,envmap_vertex:Q1,fog_vertex:em,fog_pars_vertex:tm,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:Mm,logdepthbuf_vertex:bm,map_fragment:Sm,map_pars_fragment:wm,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Em,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Rm,morphcolor_vertex:Im,morphnormal_vertex:Pm,morphtarget_pars_vertex:Lm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:km,normalmap_pars_fragment:Bm,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:qm,premultiplied_alpha_fragment:Xm,project_vertex:Ym,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Km,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Qm,shadowmap_vertex:eg,shadowmask_pars_fragment:tg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:_g,cube_frag:Mg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:wg,distanceRGBA_frag:Tg,equirect_vert:Ag,equirect_frag:Eg,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:kg,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:Vg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Wg,points_frag:qg,shadow_vert:Xg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Jg},ot={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Vi={basic:{uniforms:kn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:kn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:kn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:kn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:kn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:kn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:kn([ot.points,ot.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:kn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:kn([ot.common,ot.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:kn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:kn([ot.sprite,ot.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:kn([ot.common,ot.displacementmap,{referencePosition:{value:new Ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:kn([ot.lights,ot.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Vi.physical={uniforms:kn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var _c={r:0,b:0,g:0},fr=new Oi,$g=new on;function Kg(n,e,t,i,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,d,u=null,p=0,g=null;function v(I){let M=I.isScene===!0?I.background:null;return M&&M.isTexture&&(M=(I.backgroundBlurriness>0?t:e).get(M)),M}function w(I){let M=!1,P=v(I);P===null?f(a,l):P&&P.isColor&&(f(P,1),M=!0);let B=n.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(I,M){let P=v(M);P&&(P.isCubeTexture||P.mapping===na)?(d===void 0&&(d=new Bt(new eo(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ur(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(B,G,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),fr.copy(M.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(fr)),d.material.toneMapped=Ht.getTransfer(P.colorSpace)!==Xt,(u!==P||p!==P.version||g!==n.toneMapping)&&(d.material.needsUpdate=!0,u=P,p=P.version,g=n.toneMapping),d.layers.enableAll(),I.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Bt(new yn(2,2),new Sn({name:"BackgroundMaterial",uniforms:ur(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(P.colorSpace)!==Xt,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||p!==P.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,u=P,p=P.version,g=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function f(I,M){I.getRGB(_c,fu(n)),i.buffers.color.setClear(_c.r,_c.g,_c.b,M,o)}function A(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),l=M,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,f(a,l)},render:w,addToRenderList:m,dispose:A}}function jg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(R,E,S,C,F){let Y=!1,N=u(C,S,E);r!==N&&(r=N,c(r.object)),Y=g(R,C,S,F),Y&&v(R,C,S,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(R,E,S,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function d(R){return n.deleteVertexArray(R)}function u(R,E,S){let C=S.wireframe===!0,F=i[R.id];F===void 0&&(F={},i[R.id]=F);let Y=F[E.id];Y===void 0&&(Y={},F[E.id]=Y);let N=Y[C];return N===void 0&&(N=p(l()),Y[C]=N),N}function p(R){let E=[],S=[],C=[];for(let F=0;F<t;F++)E[F]=0,S[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:S,attributeDivisors:C,object:R,attributes:{},index:null}}function g(R,E,S,C){let F=r.attributes,Y=E.attributes,N=0,q=S.getAttributes();for(let W in q)if(q[W].location>=0){let K=F[W],ve=Y[W];if(ve===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ve=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ve=R.instanceColor)),K===void 0||K.attribute!==ve||ve&&K.data!==ve.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function v(R,E,S,C){let F={},Y=E.attributes,N=0,q=S.getAttributes();for(let W in q)if(q[W].location>=0){let K=Y[W];K===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(K=R.instanceColor));let ve={};ve.attribute=K,K&&K.data&&(ve.data=K.data),F[W]=ve,N++}r.attributes=F,r.attributesNum=N,r.index=C}function w(){let R=r.newAttributes;for(let E=0,S=R.length;E<S;E++)R[E]=0}function m(R){f(R,0)}function f(R,E){let S=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;S[R]=1,C[R]===0&&(n.enableVertexAttribArray(R),C[R]=1),F[R]!==E&&(n.vertexAttribDivisor(R,E),F[R]=E)}function A(){let R=r.newAttributes,E=r.enabledAttributes;for(let S=0,C=E.length;S<C;S++)E[S]!==R[S]&&(n.disableVertexAttribArray(S),E[S]=0)}function I(R,E,S,C,F,Y,N){N===!0?n.vertexAttribIPointer(R,E,S,F,Y):n.vertexAttribPointer(R,E,S,C,F,Y)}function M(R,E,S,C){w();let F=C.attributes,Y=S.getAttributes(),N=E.defaultAttributeValues;for(let q in Y){let W=Y[q];if(W.location>=0){let $=F[q];if($===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let K=$.normalized,ve=$.itemSize,he=e.get($);if(he===void 0)continue;let we=he.buffer,le=he.type,ue=he.bytesPerElement,ae=le===n.INT||le===n.UNSIGNED_INT||$.gpuType===Vl;if($.isInterleavedBufferAttribute){let Me=$.data,Pe=Me.stride,Te=$.offset;if(Me.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)f(W.location+Ne,Me.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Ne=0;Ne<W.locationSize;Ne++)I(W.location+Ne,ve/W.locationSize,le,K,Pe*ue,(Te+ve/W.locationSize*Ne)*ue,ae)}else{if($.isInstancedBufferAttribute){for(let Me=0;Me<W.locationSize;Me++)f(W.location+Me,$.meshPerAttribute);R.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<W.locationSize;Me++)m(W.location+Me);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Me=0;Me<W.locationSize;Me++)I(W.location+Me,ve/W.locationSize,le,K,ve*ue,ve/W.locationSize*Me*ue,ae)}}else if(N!==void 0){let K=N[q];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}A()}function P(){V();for(let R in i){let E=i[R];for(let S in E){let C=E[S];for(let F in C)d(C[F].object),delete C[F];delete E[S]}delete i[R]}}function B(R){if(i[R.id]===void 0)return;let E=i[R.id];for(let S in E){let C=E[S];for(let F in C)d(C[F].object),delete C[F];delete E[S]}delete i[R.id]}function G(R){for(let E in i){let S=i[E];if(S[R.id]===void 0)continue;let C=S[R.id];for(let F in C)d(C[F].object),delete C[F];delete S[R.id]}}function V(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:B,releaseStatesOfProgram:G,initAttributes:w,enableAttribute:m,disableUnusedAttributes:A}}function Qg(n,e,t){let i;function s(c){i=c}function r(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function o(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),t.update(d,i,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];t.update(g,i,1)}function l(c,d,u,p){if(u===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let v=0;v<c.length;v++)o(c[v],d[v],p[v]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,d,0,p,0,u);let v=0;for(let w=0;w<u;w++)v+=d[w]*p[w];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e2(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let G=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(G){return!(G!==pi&&i.convert(G)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(G){let V=G===lo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(G!==Bi&&i.convert(G)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&G!==zi&&!V)}function l(G){if(G==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";G="mediump"}return G==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,B=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:M,vertexTextures:P,maxSamples:B}}function t2(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Di,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let g=u.length!==0||p||i!==0||s;return s=p,i=u.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=d(u,p,0)},this.setState=function(u,p,g){let v=u.clippingPlanes,w=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||v===null||v.length===0||r&&!m)r?d(null):c();else{let A=r?0:i,I=A*4,M=f.clippingState||null;l.value=M,M=d(v,p,I,g);for(let P=0;P!==I;++P)M[P]=t[P];f.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,p,g,v){let w=u!==null?u.length:0,m=null;if(w!==0){if(m=l.value,v!==!0||m===null){let f=g+w*4,A=p.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let I=0,M=g;I!==w;++I,M+=4)o.copy(u[I]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}function n2(n){let e=new WeakMap;function t(o,a){return a===kl?o.mapping=lr:a===Bl&&(o.mapping=cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===Bl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ho=4,Wd=[.125,.215,.35,.446,.526,.582],mr=20,gu=new ar,qd=new Ft,xu=null,vu=0,yu=0,_u=!1,pr=(1+Math.sqrt(5))/2,co=1/pr,Xd=[new Ce(-pr,co,0),new Ce(pr,co,0),new Ce(-co,0,pr),new Ce(co,0,pr),new Ce(0,pr,-co),new Ce(0,pr,co),new Ce(-1,1,-1),new Ce(1,1,-1),new Ce(-1,1,1),new Ce(1,1,1)],i2=new Ce,Sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=i2}=r;xu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xu,vu,yu),this._renderer.xr.enabled=_u,e.scissorTest=!1,Mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),_u=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:lo,format:pi,colorSpace:sr,depthBuffer:!1},s=Yd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s2(r)),this._blurMaterial=r2(r,e,t)}return s}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,gu)}_sceneToCubeUV(e,t,i,s,r){let l=new Ln(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,g=u.toneMapping;u.getClearColor(qd),u.toneMapping=as,u.autoClear=!1;let v=new vn({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),w=new Bt(new eo,v),m=!1,f=e.background;f?f.isColor&&(v.color.copy(f),e.background=null,m=!0):(v.color.copy(qd),m=!0);for(let A=0;A<6;A++){let I=A%3;I===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[A],r.y,r.z)):I===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[A]));let M=this._cubeSize;Mc(s,I*M,A>2?M:0,M,M),u.setRenderTarget(s),m&&u.render(w,l),u.render(e,l)}w.geometry.dispose(),w.material.dispose(),u.toneMapping=g,u.autoClear=p,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===lr||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Mc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,gu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xd[(s-r-1)%Xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Bt(this._lodPlanes[s],c),p=c.uniforms,g=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*mr-1),w=r/v,m=isFinite(r)?1+Math.floor(d*w):mr;m>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mr}`);let f=[],A=0;for(let G=0;G<mr;++G){let V=G/w,T=Math.exp(-V*V/2);f.push(T),G===0?A+=T:G<m&&(A+=2*T)}for(let G=0;G<f.length;G++)f[G]=f[G]/A;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:I}=this;p.dTheta.value=v,p.mipInt.value=I-i;let M=this._sizeLods[s],P=3*M*(s>I-ho?s-I+ho:0),B=4*(this._cubeSize-M);Mc(t,P,B,3*M,2*M),l.setRenderTarget(t),l.render(u,gu)}};function s2(n){let e=[],t=[],i=[],s=n,r=n-ho+1+Wd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-ho?l=Wd[o-n+ho-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),d=-c,u=1+c,p=[d,d,u,d,u,u,d,d,u,u,d,u],g=6,v=6,w=3,m=2,f=1,A=new Float32Array(w*v*g),I=new Float32Array(m*v*g),M=new Float32Array(f*v*g);for(let B=0;B<g;B++){let G=B%3*2/3-1,V=B>2?0:-1,T=[G,V,0,G+2/3,V,0,G+2/3,V+1,0,G,V,0,G+2/3,V+1,0,G,V+1,0];A.set(T,w*v*B),I.set(p,m*v*B);let R=[B,B,B,B,B,B];M.set(R,f*v*B)}let P=new gn;P.setAttribute("position",new cn(A,w)),P.setAttribute("uv",new cn(I,m)),P.setAttribute("faceIndex",new cn(M,f)),e.push(P),s>ho&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yd(n,e,t){let i=new fi(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function r2(n,e,t){let i=new Float32Array(mr),s=new Ce(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Zd(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function Jd(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function o2(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===kl||l===Bl,d=l===lr||l===cr;if(c||d){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Sc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let g=a.image;return c&&g&&g.height>0||d&&g&&s(g)?(t===null&&(t=new Sc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function a2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ds("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function l2(n,e,t,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete s[p.id];let g=r.get(p);g&&(e.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let g in p)e.update(p[g],n.ARRAY_BUFFER)}function c(u){let p=[],g=u.index,v=u.attributes.position,w=0;if(g!==null){let A=g.array;w=g.version;for(let I=0,M=A.length;I<M;I+=3){let P=A[I+0],B=A[I+1],G=A[I+2];p.push(P,B,B,G,G,P)}}else if(v!==void 0){let A=v.array;w=v.version;for(let I=0,M=A.length/3-1;I<M;I+=3){let P=I+0,B=I+1,G=I+2;p.push(P,B,B,G,G,P)}}else return;let m=new(uu(p)?qo:Wo)(p,1);m.version=w;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function d(u){let p=r.get(u);if(p){let g=u.index;g!==null&&p.version<g.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function c2(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,g){n.drawElements(i,g,r,p*o),t.update(g,i,1)}function c(p,g,v){v!==0&&(n.drawElementsInstanced(i,g,r,p*o,v),t.update(g,i,v))}function d(p,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,p,0,v);let m=0;for(let f=0;f<v;f++)m+=g[f];t.update(m,i,1)}function u(p,g,v,w){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/o,g[f],w[f]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,r,p,0,w,0,v);let f=0;for(let A=0;A<v;A++)f+=g[A]*w[A];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function h2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u2(n,e,t){let i=new WeakMap,s=new un;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,p=i.get(a);if(p===void 0||p.count!==u){let T=function(){G.dispose(),i.delete(a),a.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],I=0;g===!0&&(I=1),v===!0&&(I=2),w===!0&&(I=3);let M=a.attributes.position.count*I,P=1;M>e.maxTextureSize&&(P=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let B=new Float32Array(M*P*4*u),G=new Vo(B,M,P,u);G.type=zi,G.needsUpdate=!0;let V=I*4;for(let R=0;R<u;R++){let E=m[R],S=f[R],C=A[R],F=M*P*4*R;for(let Y=0;Y<E.count;Y++){let N=Y*V;g===!0&&(s.fromBufferAttribute(E,Y),B[F+N+0]=s.x,B[F+N+1]=s.y,B[F+N+2]=s.z,B[F+N+3]=0),v===!0&&(s.fromBufferAttribute(S,Y),B[F+N+4]=s.x,B[F+N+5]=s.y,B[F+N+6]=s.z,B[F+N+7]=0),w===!0&&(s.fromBufferAttribute(C,Y),B[F+N+8]=s.x,B[F+N+9]=s.y,B[F+N+10]=s.z,B[F+N+11]=C.itemSize===4?s.w:1)}}p={count:u,texture:G,size:new Rt(M,P)},i.set(a,p),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let w=0;w<c.length;w++)g+=c[w];let v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function f2(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var pp=new Wn,$d=new Ko(1,1),mp=new Vo,gp=new dl,xp=new Yo,Kd=[],jd=[],Qd=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function fo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function An(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tc(n,e){let t=jd[e];t===void 0&&(t=new Int32Array(e),jd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),An(t,e)}}function m2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),An(t,e)}}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),An(t,e)}}function x2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),An(t,i)}}function v2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),An(t,i)}}function y2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),An(t,i)}}function _2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),An(t,e)}}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),An(t,e)}}function S2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),An(t,e)}}function w2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),An(t,e)}}function A2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),An(t,e)}}function E2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),An(t,e)}}function C2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($d.compareFunction=cu,r=$d):r=pp,t.setTexture2D(e||r,s)}function R2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gp,s)}function I2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||xp,s)}function P2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mp,s)}function L2(n){switch(n){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return x2;case 35675:return v2;case 35676:return y2;case 5124:case 35670:return _2;case 35667:case 35671:return M2;case 35668:case 35672:return b2;case 35669:case 35673:return S2;case 5125:return w2;case 36294:return T2;case 36295:return A2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return I2;case 36289:case 36303:case 36311:case 36292:return P2}}function D2(n,e){n.uniform1fv(this.addr,e)}function U2(n,e){let t=fo(e,this.size,2);n.uniform2fv(this.addr,t)}function N2(n,e){let t=fo(e,this.size,3);n.uniform3fv(this.addr,t)}function F2(n,e){let t=fo(e,this.size,4);n.uniform4fv(this.addr,t)}function O2(n,e){let t=fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k2(n,e){let t=fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B2(n,e){let t=fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z2(n,e){n.uniform1iv(this.addr,e)}function V2(n,e){n.uniform2iv(this.addr,e)}function H2(n,e){n.uniform3iv(this.addr,e)}function G2(n,e){n.uniform4iv(this.addr,e)}function W2(n,e){n.uniform1uiv(this.addr,e)}function q2(n,e){n.uniform2uiv(this.addr,e)}function X2(n,e){n.uniform3uiv(this.addr,e)}function Y2(n,e){n.uniform4uiv(this.addr,e)}function Z2(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pp,r[o])}function J2(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gp,r[o])}function $2(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xp,r[o])}function K2(n,e,t){let i=this.cache,s=e.length,r=Tc(t,s);Tn(i,r)||(n.uniform1iv(this.addr,r),An(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mp,r[o])}function j2(n){switch(n){case 5126:return D2;case 35664:return U2;case 35665:return N2;case 35666:return F2;case 35674:return O2;case 35675:return k2;case 35676:return B2;case 5124:case 35670:return z2;case 35667:case 35671:return V2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return q2;case 36295:return X2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return K2}}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L2(t.type)}},Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j2(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function np(n,e){n.seq.push(e),n.map[e.id]=e}function Q2(n,e,t){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),o=Mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){np(t,c===void 0?new bu(a,n,e):new Su(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new wu(a),np(t,u)),t=u}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Q2(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ip(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ex=37297,tx=0;function nx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var sp=new Tt;function ix(n){Ht._getMatrix(sp,Ht.workingColorSpace,n);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(n)){case Bo:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+nx(n.getShaderSource(e),o)}else return s}function sx(n,e){let t=ix(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rx(n,e){let t;switch(e){case vd:t="Linear";break;case yd:t="Reinhard";break;case _d:t="Cineon";break;case Md:t="ACESFilmic";break;case Sd:t="AgX";break;case wd:t="Neutral";break;case bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bc=new Ce;function ox(){Ht.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),e=bc.y.toFixed(4),t=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function lx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function op(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ap(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(hx,fx)}var ux=new Map;function fx(n,e){let t=Ct[e];if(t===void 0){let i=ux.get(e);if(i!==void 0)t=Ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(dx,px)}function px(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function mx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function gx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case cr:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case cr:e="ENVMAP_MODE_REFRACTION";break}return e}function vx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Kh:e="ENVMAP_BLENDING_MULTIPLY";break;case gd:e="ENVMAP_BLENDING_MIX";break;case xd:e="ENVMAP_BLENDING_ADD";break}return e}function yx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function _x(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=mx(t),c=gx(t),d=xx(t),u=vx(t),p=yx(t),g=ax(t),v=lx(r),w=s.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ca).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ca).join(`
`),f.length>0&&(f+=`
`)):(m=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),f=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?Ct.tonemapping_pars_fragment:"",t.toneMapping!==as?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=Tu(o),o=op(o,t),o=ap(o,t),a=Tu(a),a=op(a,t),a=ap(a,t),o=lp(o),a=lp(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let I=A+m+o,M=A+f+a,P=ip(s,s.VERTEX_SHADER,I),B=ip(s,s.FRAGMENT_SHADER,M);s.attachShader(w,P),s.attachShader(w,B),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function G(E){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(w).trim(),C=s.getShaderInfoLog(P).trim(),F=s.getShaderInfoLog(B).trim(),Y=!0,N=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,P,B);else{let q=rp(s,P,"vertex"),W=rp(s,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+S+`
`+q+`
`+W)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(C===""||F==="")&&(N=!1);N&&(E.diagnostics={runnable:Y,programLog:S,vertexShader:{log:C,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(P),s.deleteShader(B),V=new uo(s,w),T=cx(s,w)}let V;this.getUniforms=function(){return V===void 0&&G(this),V};let T;this.getAttributes=function(){return T===void 0&&G(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(w,ex)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=P,this.fragmentShader=B,this}var Mx=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Eu(e),t.set(e,i)),i}},Eu=class{constructor(e){this.id=Mx++,this.code=e,this.usedTimes=0}};function bx(n,e,t,i,s,r,o){let a=new Go,l=new Au,c=new Set,d=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,g=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,R,E,S,C){let F=S.fog,Y=C.geometry,N=T.isMeshStandardMaterial?S.environment:null,q=(T.isMeshStandardMaterial?t:e).get(T.envMap||N),W=q&&q.mapping===na?q.image.height:null,$=v[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));let K=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ve=K!==void 0?K.length:0,he=0;Y.morphAttributes.position!==void 0&&(he=1),Y.morphAttributes.normal!==void 0&&(he=2),Y.morphAttributes.color!==void 0&&(he=3);let we,le,ue,ae;if($){let y=Vi[$];we=y.vertexShader,le=y.fragmentShader}else we=T.vertexShader,le=T.fragmentShader,l.update(T),ue=l.getVertexShaderID(T),ae=l.getFragmentShaderID(T);let Me=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),Te=C.isInstancedMesh===!0,Ne=C.isBatchedMesh===!0,Re=!!T.map,Fe=!!T.matcap,Ve=!!q,j=!!T.aoMap,He=!!T.lightMap,ke=!!T.bumpMap,Ge=!!T.normalMap,Oe=!!T.displacementMap,Qe=!!T.emissiveMap,je=!!T.metalnessMap,J=!!T.roughnessMap,D=T.anisotropy>0,Ae=T.clearcoat>0,Se=T.dispersion>0,Ee=T.iridescence>0,Ue=T.sheen>0,Je=T.transmission>0,Xe=D&&!!T.anisotropyMap,$e=Ae&&!!T.clearcoatMap,vt=Ae&&!!T.clearcoatNormalMap,ze=Ae&&!!T.clearcoatRoughnessMap,st=Ee&&!!T.iridescenceMap,ft=Ee&&!!T.iridescenceThicknessMap,ct=Ue&&!!T.sheenColorMap,nt=Ue&&!!T.sheenRoughnessMap,k=!!T.specularMap,oe=!!T.specularColorMap,_e=!!T.specularIntensityMap,L=Je&&!!T.transmissionMap,Q=Je&&!!T.thicknessMap,ne=!!T.gradientMap,ie=!!T.alphaMap,de=T.alphaTest>0,re=!!T.alphaHash,be=!!T.extensions,h=as;T.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(h=n.toneMapping);let x={shaderID:$,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:le,defines:T.defines,customVertexShaderID:ue,customFragmentShaderID:ae,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Ne,batchingColor:Ne&&C._colorsTexture!==null,instancing:Te,instancingColor:Te&&C.instanceColor!==null,instancingMorph:Te&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:sr,alphaToCoverage:!!T.alphaToCoverage,map:Re,matcap:Fe,envMap:Ve,envMapMode:Ve&&q.mapping,envMapCubeUVHeight:W,aoMap:j,lightMap:He,bumpMap:ke,normalMap:Ge,displacementMap:p&&Oe,emissiveMap:Qe,normalMapObjectSpace:Ge&&T.normalMapType===Rd,normalMapTangentSpace:Ge&&T.normalMapType===Cd,metalnessMap:je,roughnessMap:J,anisotropy:D,anisotropyMap:Xe,clearcoat:Ae,clearcoatMap:$e,clearcoatNormalMap:vt,clearcoatRoughnessMap:ze,dispersion:Se,iridescence:Ee,iridescenceMap:st,iridescenceThicknessMap:ft,sheen:Ue,sheenColorMap:ct,sheenRoughnessMap:nt,specularMap:k,specularColorMap:oe,specularIntensityMap:_e,transmission:Je,transmissionMap:L,thicknessMap:Q,gradientMap:ne,opaque:T.transparent===!1&&T.blending===tr&&T.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:re,combine:T.combine,mapUv:Re&&w(T.map.channel),aoMapUv:j&&w(T.aoMap.channel),lightMapUv:He&&w(T.lightMap.channel),bumpMapUv:ke&&w(T.bumpMap.channel),normalMapUv:Ge&&w(T.normalMap.channel),displacementMapUv:Oe&&w(T.displacementMap.channel),emissiveMapUv:Qe&&w(T.emissiveMap.channel),metalnessMapUv:je&&w(T.metalnessMap.channel),roughnessMapUv:J&&w(T.roughnessMap.channel),anisotropyMapUv:Xe&&w(T.anisotropyMap.channel),clearcoatMapUv:$e&&w(T.clearcoatMap.channel),clearcoatNormalMapUv:vt&&w(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&w(T.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&w(T.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&w(T.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&w(T.sheenColorMap.channel),sheenRoughnessMapUv:nt&&w(T.sheenRoughnessMap.channel),specularMapUv:k&&w(T.specularMap.channel),specularColorMapUv:oe&&w(T.specularColorMap.channel),specularIntensityMapUv:_e&&w(T.specularIntensityMap.channel),transmissionMapUv:L&&w(T.transmissionMap.channel),thicknessMapUv:Q&&w(T.thicknessMap.channel),alphaMapUv:ie&&w(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ge||D),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!Y.attributes.uv&&(Re||ie),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:C.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:he,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:h,decodeVideoTexture:Re&&T.map.isVideoTexture===!0&&Ht.getTransfer(T.map.colorSpace)===Xt,decodeVideoTextureEmissive:Qe&&T.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(T.emissiveMap.colorSpace)===Xt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Xn,flipSided:T.side===qn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:be&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&T.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return x.vertexUv1s=c.has(1),x.vertexUv2s=c.has(2),x.vertexUv3s=c.has(3),c.clear(),x}function f(T){let R=[];if(T.shaderID?R.push(T.shaderID):(R.push(T.customVertexShaderID),R.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)R.push(E),R.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(A(R,T),I(R,T),R.push(n.outputColorSpace)),R.push(T.customProgramCacheKey),R.join()}function A(T,R){T.push(R.precision),T.push(R.outputColorSpace),T.push(R.envMapMode),T.push(R.envMapCubeUVHeight),T.push(R.mapUv),T.push(R.alphaMapUv),T.push(R.lightMapUv),T.push(R.aoMapUv),T.push(R.bumpMapUv),T.push(R.normalMapUv),T.push(R.displacementMapUv),T.push(R.emissiveMapUv),T.push(R.metalnessMapUv),T.push(R.roughnessMapUv),T.push(R.anisotropyMapUv),T.push(R.clearcoatMapUv),T.push(R.clearcoatNormalMapUv),T.push(R.clearcoatRoughnessMapUv),T.push(R.iridescenceMapUv),T.push(R.iridescenceThicknessMapUv),T.push(R.sheenColorMapUv),T.push(R.sheenRoughnessMapUv),T.push(R.specularMapUv),T.push(R.specularColorMapUv),T.push(R.specularIntensityMapUv),T.push(R.transmissionMapUv),T.push(R.thicknessMapUv),T.push(R.combine),T.push(R.fogExp2),T.push(R.sizeAttenuation),T.push(R.morphTargetsCount),T.push(R.morphAttributeCount),T.push(R.numDirLights),T.push(R.numPointLights),T.push(R.numSpotLights),T.push(R.numSpotLightMaps),T.push(R.numHemiLights),T.push(R.numRectAreaLights),T.push(R.numDirLightShadows),T.push(R.numPointLightShadows),T.push(R.numSpotLightShadows),T.push(R.numSpotLightShadowsWithMaps),T.push(R.numLightProbes),T.push(R.shadowMapType),T.push(R.toneMapping),T.push(R.numClippingPlanes),T.push(R.numClipIntersection),T.push(R.depthPacking)}function I(T,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reverseDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let R=v[T.type],E;if(R){let S=Vi[R];E=yc.clone(S.uniforms)}else E=T.uniforms;return E}function P(T,R){let E;for(let S=0,C=d.length;S<C;S++){let F=d[S];if(F.cacheKey===R){E=F,++E.usedTimes;break}}return E===void 0&&(E=new _x(n,R,T,r),d.push(E)),E}function B(T){if(--T.usedTimes===0){let R=d.indexOf(T);d[R]=d[d.length-1],d.pop(),T.destroy()}}function G(T){l.remove(T)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:P,releaseProgram:B,releaseShaderCache:G,programs:d,dispose:V}}function Sx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function wx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function up(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,p,g,v,w,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:g,groupOrder:v,renderOrder:u.renderOrder,z:w,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=g,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=w,f.group=m),e++,f}function a(u,p,g,v,w,m){let f=o(u,p,g,v,w,m);g.transmission>0?i.push(f):g.transparent===!0?s.push(f):t.push(f)}function l(u,p,g,v,w,m){let f=o(u,p,g,v,w,m);g.transmission>0?i.unshift(f):g.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||wx),i.length>1&&i.sort(p||hp),s.length>1&&s.sort(p||hp)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function Tx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new up,n.set(i,[o])):s>=r.length?(o=new up,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ax(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Ce,color:new Ft};break;case"SpotLight":t={position:new Ce,direction:new Ce,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ce,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ce,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new Ce,halfWidth:new Ce,halfHeight:new Ce};break}return n[e.id]=t,t}}}function Ex(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cx=0;function Rx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ix(n){let e=new Ax,t=Ex(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Ce);let s=new Ce,r=new on,o=new on;function a(c){let d=0,u=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let g=0,v=0,w=0,m=0,f=0,A=0,I=0,M=0,P=0,B=0,G=0;c.sort(Rx);for(let T=0,R=c.length;T<R;T++){let E=c[T],S=E.color,C=E.intensity,F=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=S.r*C,u+=S.g*C,p+=S.b*C;else if(E.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(E.sh.coefficients[N],C);G++}else if(E.isDirectionalLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=E.shadow.matrix,A++}i.directional[g]=N,g++}else if(E.isSpotLight){let N=e.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(S).multiplyScalar(C),N.distance=F,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,i.spot[w]=N;let q=E.shadow;if(E.map&&(i.spotLightMap[P]=E.map,P++,q.updateMatrices(E),E.castShadow&&B++),i.spotLightMatrix[w]=q.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,i.spotShadow[w]=W,i.spotShadowMap[w]=Y,M++}w++}else if(E.isRectAreaLight){let N=e.get(E);N.color.copy(S).multiplyScalar(C),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=N,m++}else if(E.isPointLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let q=E.shadow,W=t.get(E);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,i.pointShadow[v]=W,i.pointShadowMap[v]=Y,i.pointShadowMatrix[v]=E.shadow.matrix,I++}i.point[v]=N,v++}else if(E.isHemisphereLight){let N=e.get(E);N.skyColor.copy(E.color).multiplyScalar(C),N.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[f]=N,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=p;let V=i.hash;(V.directionalLength!==g||V.pointLength!==v||V.spotLength!==w||V.rectAreaLength!==m||V.hemiLength!==f||V.numDirectionalShadows!==A||V.numPointShadows!==I||V.numSpotShadows!==M||V.numSpotMaps!==P||V.numLightProbes!==G)&&(i.directional.length=g,i.spot.length=w,i.rectArea.length=m,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=M+P-B,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=G,V.directionalLength=g,V.pointLength=v,V.spotLength=w,V.rectAreaLength=m,V.hemiLength=f,V.numDirectionalShadows=A,V.numPointShadows=I,V.numSpotShadows=M,V.numSpotMaps=P,V.numLightProbes=G,i.version=Cx++)}function l(c,d){let u=0,p=0,g=0,v=0,w=0,m=d.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let I=c[f];if(I.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(I.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(I.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(I.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(I.width*.5,0,0),M.halfHeight.set(0,I.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(I.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(I.matrixWorld),M.position.applyMatrix4(m),p++}else if(I.isHemisphereLight){let M=i.hemi[w];M.direction.setFromMatrixPosition(I.matrixWorld),M.direction.transformDirection(m),w++}}}return{setup:a,setupView:l,state:i}}function fp(n){let e=new Ix(n),t=[],i=[];function s(d){c.camera=d,t.length=0,i.length=0}function r(d){t.push(d)}function o(d){i.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Px(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fp(n),e.set(s,[a])):r>=o.length?(a=new fp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Ux(n,e,t){let i=new so,s=new Rt,r=new Rt,o=new un,a=new vl({depthPacking:Ed}),l=new yl,c={},d=t.maxTextureSize,u={[ts]:qn,[qn]:ts,[Xn]:Xn},p=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let v=new gn;v.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Bt(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zh;let f=this.type;this.render=function(B,G,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||B.length===0)return;let T=n.getRenderTarget(),R=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),S=n.state;S.setBlending(os),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let C=f!==ki&&this.type===ki,F=f===ki&&this.type!==ki;for(let Y=0,N=B.length;Y<N;Y++){let q=B[Y],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let $=W.getFrameExtents();if(s.multiply($),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,W.mapSize.y=r.y)),W.map===null||C===!0||F===!0){let ve=this.type!==ki?{minFilter:ui,magFilter:ui}:{};W.map!==null&&W.map.dispose(),W.map=new fi(s.x,s.y,ve),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let K=W.getViewportCount();for(let ve=0;ve<K;ve++){let he=W.getViewport(ve);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),S.viewport(o),W.updateMatrices(q,ve),i=W.getFrustum(),M(G,V,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===ki&&A(W,V),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(T,R,E)};function A(B,G){let V=e.update(w);p.defines.VSM_SAMPLES!==B.blurSamples&&(p.defines.VSM_SAMPLES=B.blurSamples,g.defines.VSM_SAMPLES=B.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new fi(s.x,s.y)),p.uniforms.shadow_pass.value=B.map.texture,p.uniforms.resolution.value=B.mapSize,p.uniforms.radius.value=B.radius,n.setRenderTarget(B.mapPass),n.clear(),n.renderBufferDirect(G,null,V,p,w,null),g.uniforms.shadow_pass.value=B.mapPass.texture,g.uniforms.resolution.value=B.mapSize,g.uniforms.radius.value=B.radius,n.setRenderTarget(B.map),n.clear(),n.renderBufferDirect(G,null,V,g,w,null)}function I(B,G,V,T){let R=null,E=V.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(E!==void 0)R=E;else if(R=V.isPointLight===!0?l:a,n.localClippingEnabled&&G.clipShadows===!0&&Array.isArray(G.clippingPlanes)&&G.clippingPlanes.length!==0||G.displacementMap&&G.displacementScale!==0||G.alphaMap&&G.alphaTest>0||G.map&&G.alphaTest>0){let S=R.uuid,C=G.uuid,F=c[S];F===void 0&&(F={},c[S]=F);let Y=F[C];Y===void 0&&(Y=R.clone(),F[C]=Y,G.addEventListener("dispose",P)),R=Y}if(R.visible=G.visible,R.wireframe=G.wireframe,T===ki?R.side=G.shadowSide!==null?G.shadowSide:G.side:R.side=G.shadowSide!==null?G.shadowSide:u[G.side],R.alphaMap=G.alphaMap,R.alphaTest=G.alphaTest,R.map=G.map,R.clipShadows=G.clipShadows,R.clippingPlanes=G.clippingPlanes,R.clipIntersection=G.clipIntersection,R.displacementMap=G.displacementMap,R.displacementScale=G.displacementScale,R.displacementBias=G.displacementBias,R.wireframeLinewidth=G.wireframeLinewidth,R.linewidth=G.linewidth,V.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let S=n.properties.get(R);S.light=V}return R}function M(B,G,V,T,R){if(B.visible===!1)return;if(B.layers.test(G.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&R===ki)&&(!B.frustumCulled||i.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,B.matrixWorld);let C=e.update(B),F=B.material;if(Array.isArray(F)){let Y=C.groups;for(let N=0,q=Y.length;N<q;N++){let W=Y[N],$=F[W.materialIndex];if($&&$.visible){let K=I(B,$,T,R);B.onBeforeShadow(n,B,G,V,C,K,W),n.renderBufferDirect(V,null,C,K,B,W),B.onAfterShadow(n,B,G,V,C,K,W)}}}else if(F.visible){let Y=I(B,F,T,R);B.onBeforeShadow(n,B,G,V,C,Y,null),n.renderBufferDirect(V,null,C,Y,B,null),B.onAfterShadow(n,B,G,V,C,Y,null)}}let S=B.children;for(let C=0,F=S.length;C<F;C++)M(S[C],G,V,T,R)}function P(B){B.target.removeEventListener("dispose",P);for(let V in c){let T=c[V],R=B.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}var Nx={[Pl]:Ll,[Dl]:Fl,[Ul]:Ol,[nr]:Nl,[Ll]:Pl,[Fl]:Dl,[Ol]:Ul,[Nl]:nr};function Fx(n,e){function t(){let L=!1,Q=new un,ne=null,ie=new un(0,0,0,0);return{setMask:function(de){ne!==de&&!L&&(n.colorMask(de,de,de,de),ne=de)},setLocked:function(de){L=de},setClear:function(de,re,be,h,x){x===!0&&(de*=h,re*=h,be*=h),Q.set(de,re,be,h),ie.equals(Q)===!1&&(n.clearColor(de,re,be,h),ie.copy(Q))},reset:function(){L=!1,ne=null,ie.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,ne=null,ie=null,de=null;return{setReversed:function(re){if(Q!==re){let be=e.get("EXT_clip_control");Q?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT);let h=de;de=null,this.setClear(h)}Q=re},getReversed:function(){return Q},setTest:function(re){re?Me(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(re){ne!==re&&!L&&(n.depthMask(re),ne=re)},setFunc:function(re){if(Q&&(re=Nx[re]),ie!==re){switch(re){case Pl:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=re}},setLocked:function(re){L=re},setClear:function(re){de!==re&&(Q&&(re=1-re),n.clearDepth(re),de=re)},reset:function(){L=!1,ne=null,ie=null,de=null,Q=!1}}}function s(){let L=!1,Q=null,ne=null,ie=null,de=null,re=null,be=null,h=null,x=null;return{setTest:function(y){L||(y?Me(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(y){Q!==y&&!L&&(n.stencilMask(y),Q=y)},setFunc:function(y,_,b){(ne!==y||ie!==_||de!==b)&&(n.stencilFunc(y,_,b),ne=y,ie=_,de=b)},setOp:function(y,_,b){(re!==y||be!==_||h!==b)&&(n.stencilOp(y,_,b),re=y,be=_,h=b)},setLocked:function(y){L=y},setClear:function(y){x!==y&&(n.clearStencil(y),x=y)},reset:function(){L=!1,Q=null,ne=null,ie=null,de=null,re=null,be=null,h=null,x=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,d={},u={},p=new WeakMap,g=[],v=null,w=!1,m=null,f=null,A=null,I=null,M=null,P=null,B=null,G=new Ft(0,0,0),V=0,T=!1,R=null,E=null,S=null,C=null,F=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=q>=2);let $=null,K={},ve=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),we=new un().fromArray(ve),le=new un().fromArray(he);function ue(L,Q,ne,ie){let de=new Uint8Array(4),re=n.createTexture();n.bindTexture(L,re),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<ne;be++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(Q+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return re}let ae={};ae[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),ae[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ae[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(nr),ke(!1),Ge(Yh),Me(n.CULL_FACE),j(os);function Me(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function Pe(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function Te(L,Q){return u[L]!==Q?(n.bindFramebuffer(L,Q),u[L]=Q,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Q),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ne(L,Q){let ne=g,ie=!1;if(L){ne=p.get(Q),ne===void 0&&(ne=[],p.set(Q,ne));let de=L.textures;if(ne.length!==de.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let re=0,be=de.length;re<be;re++)ne[re]=n.COLOR_ATTACHMENT0+re;ne.length=de.length,ie=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ie=!0);ie&&n.drawBuffers(ne)}function Re(L){return v!==L?(n.useProgram(L),v=L,!0):!1}let Fe={[As]:n.FUNC_ADD,[Qf]:n.FUNC_SUBTRACT,[ed]:n.FUNC_REVERSE_SUBTRACT};Fe[td]=n.MIN,Fe[nd]=n.MAX;let Ve={[id]:n.ZERO,[sd]:n.ONE,[rd]:n.SRC_COLOR,[ol]:n.SRC_ALPHA,[ud]:n.SRC_ALPHA_SATURATE,[cd]:n.DST_COLOR,[ad]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[al]:n.ONE_MINUS_SRC_ALPHA,[hd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[fd]:n.CONSTANT_COLOR,[dd]:n.ONE_MINUS_CONSTANT_COLOR,[pd]:n.CONSTANT_ALPHA,[md]:n.ONE_MINUS_CONSTANT_ALPHA};function j(L,Q,ne,ie,de,re,be,h,x,y){if(L===os){w===!0&&(Pe(n.BLEND),w=!1);return}if(w===!1&&(Me(n.BLEND),w=!0),L!==jf){if(L!==m||y!==T){if((f!==As||M!==As)&&(n.blendEquation(n.FUNC_ADD),f=As,M=As),y)switch(L){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.ONE,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $h:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}A=null,I=null,P=null,B=null,G.set(0,0,0),V=0,m=L,T=y}return}de=de||Q,re=re||ne,be=be||ie,(Q!==f||de!==M)&&(n.blendEquationSeparate(Fe[Q],Fe[de]),f=Q,M=de),(ne!==A||ie!==I||re!==P||be!==B)&&(n.blendFuncSeparate(Ve[ne],Ve[ie],Ve[re],Ve[be]),A=ne,I=ie,P=re,B=be),(h.equals(G)===!1||x!==V)&&(n.blendColor(h.r,h.g,h.b,x),G.copy(h),V=x),m=L,T=!1}function He(L,Q){L.side===Xn?Pe(n.CULL_FACE):Me(n.CULL_FACE);let ne=L.side===qn;Q&&(ne=!ne),ke(ne),L.blending===tr&&L.transparent===!1?j(os):j(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ie=L.stencilWrite;a.setTest(ie),ie&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Qe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(L){R!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),R=L)}function Ge(L){L!==Jf?(Me(n.CULL_FACE),L!==E&&(L===Yh?n.cullFace(n.BACK):L===$f?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),E=L}function Oe(L){L!==S&&(N&&n.lineWidth(L),S=L)}function Qe(L,Q,ne){L?(Me(n.POLYGON_OFFSET_FILL),(C!==Q||F!==ne)&&(n.polygonOffset(Q,ne),C=Q,F=ne)):Pe(n.POLYGON_OFFSET_FILL)}function je(L){L?Me(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function J(L){L===void 0&&(L=n.TEXTURE0+Y-1),$!==L&&(n.activeTexture(L),$=L)}function D(L,Q,ne){ne===void 0&&($===null?ne=n.TEXTURE0+Y-1:ne=$);let ie=K[ne];ie===void 0&&(ie={type:void 0,texture:void 0},K[ne]=ie),(ie.type!==L||ie.texture!==Q)&&($!==ne&&(n.activeTexture(ne),$=ne),n.bindTexture(L,Q||ae[L]),ie.type=L,ie.texture=Q)}function Ae(){let L=K[$];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Je(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ze(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(L){we.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),we.copy(L))}function nt(L){le.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),le.copy(L))}function k(L,Q){let ne=c.get(Q);ne===void 0&&(ne=new WeakMap,c.set(Q,ne));let ie=ne.get(L);ie===void 0&&(ie=n.getUniformBlockIndex(Q,L.name),ne.set(L,ie))}function oe(L,Q){let ie=c.get(Q).get(L);l.get(Q)!==ie&&(n.uniformBlockBinding(Q,ie,L.__bindingPointIndex),l.set(Q,ie))}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},$=null,K={},u={},p=new WeakMap,g=[],v=null,w=!1,m=null,f=null,A=null,I=null,M=null,P=null,B=null,G=new Ft(0,0,0),V=0,T=!1,R=null,E=null,S=null,C=null,F=null,we.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:Pe,bindFramebuffer:Te,drawBuffers:Ne,useProgram:Re,setBlending:j,setMaterial:He,setFlipSided:ke,setCullFace:Ge,setLineWidth:Oe,setPolygonOffset:Qe,setScissorTest:je,activeTexture:J,bindTexture:D,unbindTexture:Ae,compressedTexImage2D:Se,compressedTexImage3D:Ee,texImage2D:st,texImage3D:ft,updateUBOMapping:k,uniformBlockBinding:oe,texStorage2D:vt,texStorage3D:ze,texSubImage2D:Ue,texSubImage3D:Je,compressedTexSubImage2D:Xe,compressedTexSubImage3D:$e,scissor:ct,viewport:nt,reset:_e}}function Ox(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,d=new WeakMap,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(J,D){return g?new OffscreenCanvas(J,D):jr("canvas")}function w(J,D,Ae){let Se=1,Ee=je(J);if((Ee.width>Ae||Ee.height>Ae)&&(Se=Ae/Math.max(Ee.width,Ee.height)),Se<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let Ue=Math.floor(Se*Ee.width),Je=Math.floor(Se*Ee.height);u===void 0&&(u=v(Ue,Je));let Xe=D?v(Ue,Je):u;return Xe.width=Ue,Xe.height=Je,Xe.getContext("2d").drawImage(J,0,0,Ue,Je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+Ue+"x"+Je+")."),Xe}else return"data"in J&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),J;return J}function m(J){return J.generateMipmaps}function f(J){n.generateMipmap(J)}function A(J){return J.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?n.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(J,D,Ae,Se,Ee=!1){if(J!==null){if(n[J]!==void 0)return n[J];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let Ue=D;if(D===n.RED&&(Ae===n.FLOAT&&(Ue=n.R32F),Ae===n.HALF_FLOAT&&(Ue=n.R16F),Ae===n.UNSIGNED_BYTE&&(Ue=n.R8)),D===n.RED_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Ue=n.R8UI),Ae===n.UNSIGNED_SHORT&&(Ue=n.R16UI),Ae===n.UNSIGNED_INT&&(Ue=n.R32UI),Ae===n.BYTE&&(Ue=n.R8I),Ae===n.SHORT&&(Ue=n.R16I),Ae===n.INT&&(Ue=n.R32I)),D===n.RG&&(Ae===n.FLOAT&&(Ue=n.RG32F),Ae===n.HALF_FLOAT&&(Ue=n.RG16F),Ae===n.UNSIGNED_BYTE&&(Ue=n.RG8)),D===n.RG_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Ue=n.RG8UI),Ae===n.UNSIGNED_SHORT&&(Ue=n.RG16UI),Ae===n.UNSIGNED_INT&&(Ue=n.RG32UI),Ae===n.BYTE&&(Ue=n.RG8I),Ae===n.SHORT&&(Ue=n.RG16I),Ae===n.INT&&(Ue=n.RG32I)),D===n.RGB_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Ue=n.RGB8UI),Ae===n.UNSIGNED_SHORT&&(Ue=n.RGB16UI),Ae===n.UNSIGNED_INT&&(Ue=n.RGB32UI),Ae===n.BYTE&&(Ue=n.RGB8I),Ae===n.SHORT&&(Ue=n.RGB16I),Ae===n.INT&&(Ue=n.RGB32I)),D===n.RGBA_INTEGER&&(Ae===n.UNSIGNED_BYTE&&(Ue=n.RGBA8UI),Ae===n.UNSIGNED_SHORT&&(Ue=n.RGBA16UI),Ae===n.UNSIGNED_INT&&(Ue=n.RGBA32UI),Ae===n.BYTE&&(Ue=n.RGBA8I),Ae===n.SHORT&&(Ue=n.RGBA16I),Ae===n.INT&&(Ue=n.RGBA32I)),D===n.RGB&&Ae===n.UNSIGNED_INT_5_9_9_9_REV&&(Ue=n.RGB9_E5),D===n.RGBA){let Je=Ee?Bo:Ht.getTransfer(Se);Ae===n.FLOAT&&(Ue=n.RGBA32F),Ae===n.HALF_FLOAT&&(Ue=n.RGBA16F),Ae===n.UNSIGNED_BYTE&&(Ue=Je===Xt?n.SRGB8_ALPHA8:n.RGBA8),Ae===n.UNSIGNED_SHORT_4_4_4_4&&(Ue=n.RGBA4),Ae===n.UNSIGNED_SHORT_5_5_5_1&&(Ue=n.RGB5_A1)}return(Ue===n.R16F||Ue===n.R32F||Ue===n.RG16F||Ue===n.RG32F||Ue===n.RGBA16F||Ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Ue}function M(J,D){let Ae;return J?D===null||D===Ls||D===hr?Ae=n.DEPTH24_STENCIL8:D===zi?Ae=n.DEPTH32F_STENCIL8:D===ao&&(Ae=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Ls||D===hr?Ae=n.DEPTH_COMPONENT24:D===zi?Ae=n.DEPTH_COMPONENT32F:D===ao&&(Ae=n.DEPTH_COMPONENT16),Ae}function P(J,D){return m(J)===!0||J.isFramebufferTexture&&J.minFilter!==ui&&J.minFilter!==$n?Math.log2(Math.max(D.width,D.height))+1:J.mipmaps!==void 0&&J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?D.mipmaps.length:1}function B(J){let D=J.target;D.removeEventListener("dispose",B),V(D),D.isVideoTexture&&d.delete(D)}function G(J){let D=J.target;D.removeEventListener("dispose",G),R(D)}function V(J){let D=i.get(J);if(D.__webglInit===void 0)return;let Ae=J.source,Se=p.get(Ae);if(Se){let Ee=Se[D.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&T(J),Object.keys(Se).length===0&&p.delete(Ae)}i.remove(J)}function T(J){let D=i.get(J);n.deleteTexture(D.__webglTexture);let Ae=J.source,Se=p.get(Ae);delete Se[D.__cacheKey],o.memory.textures--}function R(J){let D=i.get(J);if(J.depthTexture&&(J.depthTexture.dispose(),i.remove(J.depthTexture)),J.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(D.__webglFramebuffer[Se]))for(let Ee=0;Ee<D.__webglFramebuffer[Se].length;Ee++)n.deleteFramebuffer(D.__webglFramebuffer[Se][Ee]);else n.deleteFramebuffer(D.__webglFramebuffer[Se]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[Se])}else{if(Array.isArray(D.__webglFramebuffer))for(let Se=0;Se<D.__webglFramebuffer.length;Se++)n.deleteFramebuffer(D.__webglFramebuffer[Se]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Se=0;Se<D.__webglColorRenderbuffer.length;Se++)D.__webglColorRenderbuffer[Se]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[Se]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Ae=J.textures;for(let Se=0,Ee=Ae.length;Se<Ee;Se++){let Ue=i.get(Ae[Se]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),o.memory.textures--),i.remove(Ae[Se])}i.remove(J)}let E=0;function S(){E=0}function C(){let J=E;return J>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+J+" texture units while this GPU supports only "+s.maxTextures),E+=1,J}function F(J){let D=[];return D.push(J.wrapS),D.push(J.wrapT),D.push(J.wrapR||0),D.push(J.magFilter),D.push(J.minFilter),D.push(J.anisotropy),D.push(J.internalFormat),D.push(J.format),D.push(J.type),D.push(J.generateMipmaps),D.push(J.premultiplyAlpha),D.push(J.flipY),D.push(J.unpackAlignment),D.push(J.colorSpace),D.join()}function Y(J,D){let Ae=i.get(J);if(J.isVideoTexture&&Oe(J),J.isRenderTargetTexture===!1&&J.version>0&&Ae.__version!==J.version){let Se=J.image;if(Se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(Ae,J,D);return}}t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture,n.TEXTURE0+D)}function N(J,D){let Ae=i.get(J);if(J.version>0&&Ae.__version!==J.version){le(Ae,J,D);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Ae.__webglTexture,n.TEXTURE0+D)}function q(J,D){let Ae=i.get(J);if(J.version>0&&Ae.__version!==J.version){le(Ae,J,D);return}t.bindTexture(n.TEXTURE_3D,Ae.__webglTexture,n.TEXTURE0+D)}function W(J,D){let Ae=i.get(J);if(J.version>0&&Ae.__version!==J.version){ue(Ae,J,D);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Ae.__webglTexture,n.TEXTURE0+D)}let $={[ns]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[Kr]:n.MIRRORED_REPEAT},K={[ui]:n.NEAREST,[Td]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[zl]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},ve={[Id]:n.NEVER,[Fd]:n.ALWAYS,[Pd]:n.LESS,[cu]:n.LEQUAL,[Ld]:n.EQUAL,[Nd]:n.GEQUAL,[Dd]:n.GREATER,[Ud]:n.NOTEQUAL};function he(J,D){if(D.type===zi&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===$n||D.magFilter===zl||D.magFilter===ia||D.magFilter===Ps||D.minFilter===$n||D.minFilter===zl||D.minFilter===ia||D.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(J,n.TEXTURE_WRAP_S,$[D.wrapS]),n.texParameteri(J,n.TEXTURE_WRAP_T,$[D.wrapT]),(J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY)&&n.texParameteri(J,n.TEXTURE_WRAP_R,$[D.wrapR]),n.texParameteri(J,n.TEXTURE_MAG_FILTER,K[D.magFilter]),n.texParameteri(J,n.TEXTURE_MIN_FILTER,K[D.minFilter]),D.compareFunction&&(n.texParameteri(J,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(J,n.TEXTURE_COMPARE_FUNC,ve[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===ui||D.minFilter!==ia&&D.minFilter!==Ps||D.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(J,Ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function we(J,D){let Ae=!1;J.__webglInit===void 0&&(J.__webglInit=!0,D.addEventListener("dispose",B));let Se=D.source,Ee=p.get(Se);Ee===void 0&&(Ee={},p.set(Se,Ee));let Ue=F(D);if(Ue!==J.__cacheKey){Ee[Ue]===void 0&&(Ee[Ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Ae=!0),Ee[Ue].usedTimes++;let Je=Ee[J.__cacheKey];Je!==void 0&&(Ee[J.__cacheKey].usedTimes--,Je.usedTimes===0&&T(D)),J.__cacheKey=Ue,J.__webglTexture=Ee[Ue].texture}return Ae}function le(J,D,Ae){let Se=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Se=n.TEXTURE_3D);let Ee=we(J,D),Ue=D.source;t.bindTexture(Se,J.__webglTexture,n.TEXTURE0+Ae);let Je=i.get(Ue);if(Ue.version!==Je.__version||Ee===!0){t.activeTexture(n.TEXTURE0+Ae);let Xe=Ht.getPrimaries(Ht.workingColorSpace),$e=D.colorSpace===Ti?null:Ht.getPrimaries(D.colorSpace),vt=D.colorSpace===Ti||Xe===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ze=w(D.image,!1,s.maxTextureSize);ze=Qe(D,ze);let st=r.convert(D.format,D.colorSpace),ft=r.convert(D.type),ct=I(D.internalFormat,st,ft,D.colorSpace,D.isVideoTexture);he(Se,D);let nt,k=D.mipmaps,oe=D.isVideoTexture!==!0,_e=Je.__version===void 0||Ee===!0,L=Ue.dataReady,Q=P(D,ze);if(D.isDepthTexture)ct=M(D.format===ir,D.type),_e&&(oe?t.texStorage2D(n.TEXTURE_2D,1,ct,ze.width,ze.height):t.texImage2D(n.TEXTURE_2D,0,ct,ze.width,ze.height,0,st,ft,null));else if(D.isDataTexture)if(k.length>0){oe&&_e&&t.texStorage2D(n.TEXTURE_2D,Q,ct,k[0].width,k[0].height);for(let ne=0,ie=k.length;ne<ie;ne++)nt=k[ne],oe?L&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,nt.width,nt.height,st,ft,nt.data):t.texImage2D(n.TEXTURE_2D,ne,ct,nt.width,nt.height,0,st,ft,nt.data);D.generateMipmaps=!1}else oe?(_e&&t.texStorage2D(n.TEXTURE_2D,Q,ct,ze.width,ze.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze.width,ze.height,st,ft,ze.data)):t.texImage2D(n.TEXTURE_2D,0,ct,ze.width,ze.height,0,st,ft,ze.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){oe&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Q,ct,k[0].width,k[0].height,ze.depth);for(let ne=0,ie=k.length;ne<ie;ne++)if(nt=k[ne],D.format!==pi)if(st!==null)if(oe){if(L)if(D.layerUpdates.size>0){let de=mu(nt.width,nt.height,D.format,D.type);for(let re of D.layerUpdates){let be=nt.data.subarray(re*de/nt.data.BYTES_PER_ELEMENT,(re+1)*de/nt.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,re,nt.width,nt.height,1,st,be)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,nt.width,nt.height,ze.depth,st,nt.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ct,nt.width,nt.height,ze.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,nt.width,nt.height,ze.depth,st,ft,nt.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ct,nt.width,nt.height,ze.depth,0,st,ft,nt.data)}else{oe&&_e&&t.texStorage2D(n.TEXTURE_2D,Q,ct,k[0].width,k[0].height);for(let ne=0,ie=k.length;ne<ie;ne++)nt=k[ne],D.format!==pi?st!==null?oe?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,nt.width,nt.height,st,nt.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ct,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?L&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,nt.width,nt.height,st,ft,nt.data):t.texImage2D(n.TEXTURE_2D,ne,ct,nt.width,nt.height,0,st,ft,nt.data)}else if(D.isDataArrayTexture)if(oe){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Q,ct,ze.width,ze.height,ze.depth),L)if(D.layerUpdates.size>0){let ne=mu(ze.width,ze.height,D.format,D.type);for(let ie of D.layerUpdates){let de=ze.data.subarray(ie*ne/ze.data.BYTES_PER_ELEMENT,(ie+1)*ne/ze.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,ze.width,ze.height,1,st,ft,de)}D.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ze.width,ze.height,ze.depth,st,ft,ze.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ct,ze.width,ze.height,ze.depth,0,st,ft,ze.data);else if(D.isData3DTexture)oe?(_e&&t.texStorage3D(n.TEXTURE_3D,Q,ct,ze.width,ze.height,ze.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ze.width,ze.height,ze.depth,st,ft,ze.data)):t.texImage3D(n.TEXTURE_3D,0,ct,ze.width,ze.height,ze.depth,0,st,ft,ze.data);else if(D.isFramebufferTexture){if(_e)if(oe)t.texStorage2D(n.TEXTURE_2D,Q,ct,ze.width,ze.height);else{let ne=ze.width,ie=ze.height;for(let de=0;de<Q;de++)t.texImage2D(n.TEXTURE_2D,de,ct,ne,ie,0,st,ft,null),ne>>=1,ie>>=1}}else if(k.length>0){if(oe&&_e){let ne=je(k[0]);t.texStorage2D(n.TEXTURE_2D,Q,ct,ne.width,ne.height)}for(let ne=0,ie=k.length;ne<ie;ne++)nt=k[ne],oe?L&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,st,ft,nt):t.texImage2D(n.TEXTURE_2D,ne,ct,st,ft,nt);D.generateMipmaps=!1}else if(oe){if(_e){let ne=je(ze);t.texStorage2D(n.TEXTURE_2D,Q,ct,ne.width,ne.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,st,ft,ze)}else t.texImage2D(n.TEXTURE_2D,0,ct,st,ft,ze);m(D)&&f(Se),Je.__version=Ue.version,D.onUpdate&&D.onUpdate(D)}J.__version=D.version}function ue(J,D,Ae){if(D.image.length!==6)return;let Se=we(J,D),Ee=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+Ae);let Ue=i.get(Ee);if(Ee.version!==Ue.__version||Se===!0){t.activeTexture(n.TEXTURE0+Ae);let Je=Ht.getPrimaries(Ht.workingColorSpace),Xe=D.colorSpace===Ti?null:Ht.getPrimaries(D.colorSpace),$e=D.colorSpace===Ti||Je===Xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let vt=D.isCompressedTexture||D.image[0].isCompressedTexture,ze=D.image[0]&&D.image[0].isDataTexture,st=[];for(let ie=0;ie<6;ie++)!vt&&!ze?st[ie]=w(D.image[ie],!0,s.maxCubemapSize):st[ie]=ze?D.image[ie].image:D.image[ie],st[ie]=Qe(D,st[ie]);let ft=st[0],ct=r.convert(D.format,D.colorSpace),nt=r.convert(D.type),k=I(D.internalFormat,ct,nt,D.colorSpace),oe=D.isVideoTexture!==!0,_e=Ue.__version===void 0||Se===!0,L=Ee.dataReady,Q=P(D,ft);he(n.TEXTURE_CUBE_MAP,D);let ne;if(vt){oe&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Q,k,ft.width,ft.height);for(let ie=0;ie<6;ie++){ne=st[ie].mipmaps;for(let de=0;de<ne.length;de++){let re=ne[de];D.format!==pi?ct!==null?oe?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,0,0,re.width,re.height,ct,re.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,k,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,0,0,re.width,re.height,ct,nt,re.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de,k,re.width,re.height,0,ct,nt,re.data)}}}else{if(ne=D.mipmaps,oe&&_e){ne.length>0&&Q++;let ie=je(st[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Q,k,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ze){oe?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,st[ie].width,st[ie].height,ct,nt,st[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,k,st[ie].width,st[ie].height,0,ct,nt,st[ie].data);for(let de=0;de<ne.length;de++){let be=ne[de].image[ie].image;oe?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,0,0,be.width,be.height,ct,nt,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,k,be.width,be.height,0,ct,nt,be.data)}}else{oe?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ct,nt,st[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,k,ct,nt,st[ie]);for(let de=0;de<ne.length;de++){let re=ne[de];oe?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,0,0,ct,nt,re.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,de+1,k,ct,nt,re.image[ie])}}}m(D)&&f(n.TEXTURE_CUBE_MAP),Ue.__version=Ee.version,D.onUpdate&&D.onUpdate(D)}J.__version=D.version}function ae(J,D,Ae,Se,Ee,Ue){let Je=r.convert(Ae.format,Ae.colorSpace),Xe=r.convert(Ae.type),$e=I(Ae.internalFormat,Je,Xe,Ae.colorSpace),vt=i.get(D),ze=i.get(Ae);if(ze.__renderTarget=D,!vt.__hasExternalTextures){let st=Math.max(1,D.width>>Ue),ft=Math.max(1,D.height>>Ue);Ee===n.TEXTURE_3D||Ee===n.TEXTURE_2D_ARRAY?t.texImage3D(Ee,Ue,$e,st,ft,D.depth,0,Je,Xe,null):t.texImage2D(Ee,Ue,$e,st,ft,0,Je,Xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,J),Ge(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,Ee,ze.__webglTexture,0,ke(D)):(Ee===n.TEXTURE_2D||Ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,Ee,ze.__webglTexture,Ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(J,D,Ae){if(n.bindRenderbuffer(n.RENDERBUFFER,J),D.depthBuffer){let Se=D.depthTexture,Ee=Se&&Se.isDepthTexture?Se.type:null,Ue=M(D.stencilBuffer,Ee),Je=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xe=ke(D);Ge(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,Ue,D.width,D.height):Ae?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ue,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Je,n.RENDERBUFFER,J)}else{let Se=D.textures;for(let Ee=0;Ee<Se.length;Ee++){let Ue=Se[Ee],Je=r.convert(Ue.format,Ue.colorSpace),Xe=r.convert(Ue.type),$e=I(Ue.internalFormat,Je,Xe,Ue.colorSpace),vt=ke(D);Ae&&Ge(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,$e,D.width,D.height):Ge(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,$e,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,$e,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(J,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,J),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Se=i.get(D.depthTexture);Se.__renderTarget=D,(!Se.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),Y(D.depthTexture,0);let Ee=Se.__webglTexture,Ue=ke(D);if(D.depthTexture.format===er)Ge(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ee,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ee,0);else if(D.depthTexture.format===ir)Ge(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ee,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Te(J){let D=i.get(J),Ae=J.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==J.depthTexture){let Se=J.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Se){let Ee=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Se.removeEventListener("dispose",Ee)};Se.addEventListener("dispose",Ee),D.__depthDisposeCallback=Ee}D.__boundDepthTexture=Se}if(J.depthTexture&&!D.__autoAllocateDepthBuffer){if(Ae)throw new Error("target.depthTexture not supported in Cube render targets");Pe(D.__webglFramebuffer,J)}else if(Ae){D.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[Se]),D.__webglDepthbuffer[Se]===void 0)D.__webglDepthbuffer[Se]=n.createRenderbuffer(),Me(D.__webglDepthbuffer[Se],J,!1);else{let Ee=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=D.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,Ue)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),Me(D.__webglDepthbuffer,J,!1);else{let Se=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,Ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(J,D,Ae){let Se=i.get(J);D!==void 0&&ae(Se.__webglFramebuffer,J,J.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Ae!==void 0&&Te(J)}function Re(J){let D=J.texture,Ae=i.get(J),Se=i.get(D);J.addEventListener("dispose",G);let Ee=J.textures,Ue=J.isWebGLCubeRenderTarget===!0,Je=Ee.length>1;if(Je||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=D.version,o.memory.textures++),Ue){Ae.__webglFramebuffer=[];for(let Xe=0;Xe<6;Xe++)if(D.mipmaps&&D.mipmaps.length>0){Ae.__webglFramebuffer[Xe]=[];for(let $e=0;$e<D.mipmaps.length;$e++)Ae.__webglFramebuffer[Xe][$e]=n.createFramebuffer()}else Ae.__webglFramebuffer[Xe]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Ae.__webglFramebuffer=[];for(let Xe=0;Xe<D.mipmaps.length;Xe++)Ae.__webglFramebuffer[Xe]=n.createFramebuffer()}else Ae.__webglFramebuffer=n.createFramebuffer();if(Je)for(let Xe=0,$e=Ee.length;Xe<$e;Xe++){let vt=i.get(Ee[Xe]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),o.memory.textures++)}if(J.samples>0&&Ge(J)===!1){Ae.__webglMultisampledFramebuffer=n.createFramebuffer(),Ae.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);for(let Xe=0;Xe<Ee.length;Xe++){let $e=Ee[Xe];Ae.__webglColorRenderbuffer[Xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Xe]);let vt=r.convert($e.format,$e.colorSpace),ze=r.convert($e.type),st=I($e.internalFormat,vt,ze,$e.colorSpace,J.isXRRenderTarget===!0),ft=ke(J);n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,st,J.width,J.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),J.depthBuffer&&(Ae.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(Ae.__webglDepthRenderbuffer,J,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),he(n.TEXTURE_CUBE_MAP,D);for(let Xe=0;Xe<6;Xe++)if(D.mipmaps&&D.mipmaps.length>0)for(let $e=0;$e<D.mipmaps.length;$e++)ae(Ae.__webglFramebuffer[Xe][$e],J,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,$e);else ae(Ae.__webglFramebuffer[Xe],J,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0);m(D)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Je){for(let Xe=0,$e=Ee.length;Xe<$e;Xe++){let vt=Ee[Xe],ze=i.get(vt);t.bindTexture(n.TEXTURE_2D,ze.__webglTexture),he(n.TEXTURE_2D,vt),ae(Ae.__webglFramebuffer,J,vt,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,0),m(vt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Xe=n.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(Xe=J.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Xe,Se.__webglTexture),he(Xe,D),D.mipmaps&&D.mipmaps.length>0)for(let $e=0;$e<D.mipmaps.length;$e++)ae(Ae.__webglFramebuffer[$e],J,D,n.COLOR_ATTACHMENT0,Xe,$e);else ae(Ae.__webglFramebuffer,J,D,n.COLOR_ATTACHMENT0,Xe,0);m(D)&&f(Xe),t.unbindTexture()}J.depthBuffer&&Te(J)}function Fe(J){let D=J.textures;for(let Ae=0,Se=D.length;Ae<Se;Ae++){let Ee=D[Ae];if(m(Ee)){let Ue=A(J),Je=i.get(Ee).__webglTexture;t.bindTexture(Ue,Je),f(Ue),t.unbindTexture()}}}let Ve=[],j=[];function He(J){if(J.samples>0){if(Ge(J)===!1){let D=J.textures,Ae=J.width,Se=J.height,Ee=n.COLOR_BUFFER_BIT,Ue=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Je=i.get(J),Xe=D.length>1;if(Xe)for(let $e=0;$e<D.length;$e++)t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Je.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let $e=0;$e<D.length;$e++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(Ee|=n.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(Ee|=n.STENCIL_BUFFER_BIT)),Xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Je.__webglColorRenderbuffer[$e]);let vt=i.get(D[$e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,Ae,Se,0,0,Ae,Se,Ee,n.NEAREST),l===!0&&(Ve.length=0,j.length=0,Ve.push(n.COLOR_ATTACHMENT0+$e),J.depthBuffer&&J.resolveDepthBuffer===!1&&(Ve.push(Ue),j.push(Ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Xe)for(let $e=0;$e<D.length;$e++){t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.RENDERBUFFER,Je.__webglColorRenderbuffer[$e]);let vt=i.get(D[$e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Je.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$e,n.TEXTURE_2D,vt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Je.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.resolveDepthBuffer===!1&&l){let D=J.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function ke(J){return Math.min(s.maxSamples,J.samples)}function Ge(J){let D=i.get(J);return J.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Oe(J){let D=o.render.frame;d.get(J)!==D&&(d.set(J,D),J.update())}function Qe(J,D){let Ae=J.colorSpace,Se=J.format,Ee=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||Ae!==sr&&Ae!==Ti&&(Ht.getTransfer(Ae)===Xt?(Se!==pi||Ee!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Ae)),D}function je(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=S,this.setTexture2D=Y,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=Ne,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ge}function kx(n,e){function t(i,s=Ti){let r,o=Ht.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.BYTE;if(i===eu)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Ls)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===lo)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===pi)return n.RGBA;if(i===su)return n.LUMINANCE;if(i===ru)return n.LUMINANCE_ALPHA;if(i===er)return n.DEPTH_COMPONENT;if(i===ir)return n.DEPTH_STENCIL;if(i===ou)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===au)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Xl)return n.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===aa)if(o===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yl||i===Zl||i===Jl||i===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===jl||i===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===jl)return o===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ql)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===la||i===pc||i===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===la)return o===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===gc||i===xc||i===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===la)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Wn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Sn({vertexShader:Bx,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends is{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,p=null,g=null,v=null,w=new Cu,m=t.getContextAttributes(),f=null,A=null,I=[],M=[],P=new Rt,B=null,G=new Ln;G.viewport=new un;let V=new Ln;V.viewport=new un;let T=[G,V],R=new Rl,E=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ue=I[le];return ue===void 0&&(ue=new to,I[le]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(le){let ue=I[le];return ue===void 0&&(ue=new to,I[le]=ue),ue.getGripSpace()},this.getHand=function(le){let ue=I[le];return ue===void 0&&(ue=new to,I[le]=ue),ue.getHandSpace()};function C(le){let ue=M.indexOf(le.inputSource);if(ue===-1)return;let ae=I[ue];ae!==void 0&&(ae.update(le.inputSource,le.frame,c||o),ae.dispatchEvent({type:le.type,data:le.inputSource}))}function F(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let le=0;le<I.length;le++){let ue=M[le];ue!==null&&(M[le]=null,I[le].disconnect(ue))}E=null,S=null,w.reset(),e.setRenderTarget(f),g=null,p=null,u=null,s=null,A=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(B),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Me=null,Pe=null;m.depth&&(Pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?ir:er,Me=m.stencil?hr:Ls);let Te={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(Te),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new fi(p.textureWidth,p.textureHeight,{format:pi,type:Bi,depthTexture:new Ko(p.textureWidth,p.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new fi(g.framebufferWidth,g.framebufferHeight,{format:pi,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),we.setContext(s),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Y(le){for(let ue=0;ue<le.removed.length;ue++){let ae=le.removed[ue],Me=M.indexOf(ae);Me>=0&&(M[Me]=null,I[Me].disconnect(ae))}for(let ue=0;ue<le.added.length;ue++){let ae=le.added[ue],Me=M.indexOf(ae);if(Me===-1){for(let Te=0;Te<I.length;Te++)if(Te>=M.length){M.push(ae),Me=Te;break}else if(M[Te]===null){M[Te]=ae,Me=Te;break}if(Me===-1)break}let Pe=I[Me];Pe&&Pe.connect(ae)}}let N=new Ce,q=new Ce;function W(le,ue,ae){N.setFromMatrixPosition(ue.matrixWorld),q.setFromMatrixPosition(ae.matrixWorld);let Me=N.distanceTo(q),Pe=ue.projectionMatrix.elements,Te=ae.projectionMatrix.elements,Ne=Pe[14]/(Pe[10]-1),Re=Pe[14]/(Pe[10]+1),Fe=(Pe[9]+1)/Pe[5],Ve=(Pe[9]-1)/Pe[5],j=(Pe[8]-1)/Pe[0],He=(Te[8]+1)/Te[0],ke=Ne*j,Ge=Ne*He,Oe=Me/(-j+He),Qe=Oe*-j;if(ue.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(Qe),le.translateZ(Oe),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),Pe[10]===-1)le.projectionMatrix.copy(ue.projectionMatrix),le.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let je=Ne+Oe,J=Re+Oe,D=ke-Qe,Ae=Ge+(Me-Qe),Se=Fe*Re/J*je,Ee=Ve*Re/J*je;le.projectionMatrix.makePerspective(D,Ae,Se,Ee,je,J),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function $(le,ue){ue===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ue.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ue=le.near,ae=le.far;w.texture!==null&&(w.depthNear>0&&(ue=w.depthNear),w.depthFar>0&&(ae=w.depthFar)),R.near=V.near=G.near=ue,R.far=V.far=G.far=ae,(E!==R.near||S!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),E=R.near,S=R.far),G.layers.mask=le.layers.mask|2,V.layers.mask=le.layers.mask|4,R.layers.mask=G.layers.mask|V.layers.mask;let Me=le.parent,Pe=R.cameras;$(R,Me);for(let Te=0;Te<Pe.length;Te++)$(Pe[Te],Me);Pe.length===2?W(R,G,V):R.projectionMatrix.copy(G.projectionMatrix),K(le,R,Me)};function K(le,ue,ae){ae===null?le.matrix.copy(ue.matrixWorld):(le.matrix.copy(ae.matrixWorld),le.matrix.invert(),le.matrix.multiply(ue.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ue.projectionMatrix),le.projectionMatrixInverse.copy(ue.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=hl*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(le){l=le,p!==null&&(p.fixedFoveation=le),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=le)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let ve=null;function he(le,ue){if(d=ue.getViewerPose(c||o),v=ue,d!==null){let ae=d.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let Me=!1;ae.length!==R.cameras.length&&(R.cameras.length=0,Me=!0);for(let Ne=0;Ne<ae.length;Ne++){let Re=ae[Ne],Fe=null;if(g!==null)Fe=g.getViewport(Re);else{let j=u.getViewSubImage(p,Re);Fe=j.viewport,Ne===0&&(e.setRenderTargetTextures(A,j.colorTexture,p.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(A))}let Ve=T[Ne];Ve===void 0&&(Ve=new Ln,Ve.layers.enable(Ne),Ve.viewport=new un,T[Ne]=Ve),Ve.matrix.fromArray(Re.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Re.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ne===0&&(R.matrix.copy(Ve.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Me===!0&&R.cameras.push(Ve)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Ne=u.getDepthInformation(ae[0]);Ne&&Ne.isValid&&Ne.texture&&w.init(e,Ne,s.renderState)}}for(let ae=0;ae<I.length;ae++){let Me=M[ae],Pe=I[ae];Me!==null&&Pe!==void 0&&Pe.update(Me,ue,c||o)}ve&&ve(le,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),v=null}let we=new dp;we.setAnimationLoop(he),this.setAnimationLoop=function(le){ve=le},this.dispose=function(){}}},dr=new Oi,Vx=new on;function Hx(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,fu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,A,I,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&g(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),v(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),w(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,I):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===qn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===qn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),I=A.envMap,M=A.envMapRotation;I&&(m.envMap.value=I,dr.copy(M),dr.x*=-1,dr.y*=-1,dr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(dr)),m.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,I){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=I*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function w(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gx(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,I){let M=I.program;i.uniformBlockBinding(A,M)}function c(A,I){let M=s[A.id];M===void 0&&(v(A),M=d(A),s[A.id]=M,A.addEventListener("dispose",m));let P=I.program;i.updateUBOMapping(A,P);let B=e.render.frame;r[A.id]!==B&&(p(A),r[A.id]=B)}function d(A){let I=u();A.__bindingPointIndex=I;let M=n.createBuffer(),P=A.__size,B=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,B),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,M),M}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let I=s[A.id],M=A.uniforms,P=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let B=0,G=M.length;B<G;B++){let V=Array.isArray(M[B])?M[B]:[M[B]];for(let T=0,R=V.length;T<R;T++){let E=V[T];if(g(E,B,T,P)===!0){let S=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],F=0;for(let Y=0;Y<C.length;Y++){let N=C[Y],q=w(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,S+F,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(A,I,M,P){let B=A.value,G=I+"_"+M;if(P[G]===void 0)return typeof B=="number"||typeof B=="boolean"?P[G]=B:P[G]=B.clone(),!0;{let V=P[G];if(typeof B=="number"||typeof B=="boolean"){if(V!==B)return P[G]=B,!0}else if(V.equals(B)===!1)return V.copy(B),!0}return!1}function v(A){let I=A.uniforms,M=0,P=16;for(let G=0,V=I.length;G<V;G++){let T=Array.isArray(I[G])?I[G]:[I[G]];for(let R=0,E=T.length;R<E;R++){let S=T[R],C=Array.isArray(S.value)?S.value:[S.value];for(let F=0,Y=C.length;F<Y;F++){let N=C[F],q=w(N),W=M%P,$=W%q.boundary,K=W+$;M+=$,K!==0&&P-K<q.storage&&(M+=P-K),S.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=M,M+=q.storage}}}let B=M%P;return B>0&&(M+=P-B),A.__size=M,A.__cache={},this}function w(A){let I={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(I.boundary=4,I.storage=4):A.isVector2?(I.boundary=8,I.storage=8):A.isVector3||A.isColor?(I.boundary=16,I.storage=12):A.isVector4?(I.boundary=16,I.storage=16):A.isMatrix3?(I.boundary=48,I.storage=48):A.isMatrix4?(I.boundary=64,I.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),I}function m(A){let I=A.target;I.removeEventListener("dispose",m);let M=o.indexOf(I.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function f(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var wc=class{constructor(e={}){let{canvas:t=Od(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=new Uint32Array(4),w=new Int32Array(4),m=null,f=null,A=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=as,this.toneMappingExposure=1;let M=this,P=!1,B=0,G=0,V=null,T=-1,R=null,E=new un,S=new un,C=null,F=new Ft(0),Y=0,N=t.width,q=t.height,W=1,$=null,K=null,ve=new un(0,0,N,q),he=new un(0,0,N,q),we=!1,le=new so,ue=!1,ae=!1;this.transmissionResolutionScale=1;let Me=new on,Pe=new on,Te=new Ce,Ne=new un,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ve(){return V===null?W:1}let j=i;function He(H,pe){return t.getContext(H,pe)}try{let H={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",re,!1),j===null){let pe="webgl2";if(j=He(pe,H),j===null)throw He(pe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let ke,Ge,Oe,Qe,je,J,D,Ae,Se,Ee,Ue,Je,Xe,$e,vt,ze,st,ft,ct,nt,k,oe,_e,L;function Q(){ke=new a2(j),ke.init(),oe=new kx(j,ke),Ge=new e2(j,ke,e,oe),Oe=new Fx(j,ke),Ge.reverseDepthBuffer&&p&&Oe.buffers.depth.setReversed(!0),Qe=new h2(j),je=new Sx,J=new Ox(j,ke,Oe,je,Ge,oe,Qe),D=new n2(M),Ae=new o2(M),Se=new g1(j),_e=new jg(j,Se),Ee=new l2(j,Se,Qe,_e),Ue=new f2(j,Ee,Se,Qe),ct=new u2(j,Ge,J),ze=new t2(je),Je=new bx(M,D,Ae,ke,Ge,_e,ze),Xe=new Hx(M,je),$e=new Tx,vt=new Px(ke),ft=new Kg(M,D,Ae,Oe,Ue,g,l),st=new Ux(M,Ue,Ge),L=new Gx(j,Qe,Ge,Oe),nt=new Qg(j,ke,Qe),k=new c2(j,ke,Qe),Qe.programs=Je.programs,M.capabilities=Ge,M.extensions=ke,M.properties=je,M.renderLists=$e,M.shadowMap=st,M.state=Oe,M.info=Qe}Q();let ne=new Ru(M,j);this.xr=ne,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let H=ke.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=ke.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(H){H!==void 0&&(W=H,this.setSize(N,q,!1))},this.getSize=function(H){return H.set(N,q)},this.setSize=function(H,pe,Ie=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=H,q=pe,t.width=Math.floor(H*W),t.height=Math.floor(pe*W),Ie===!0&&(t.style.width=H+"px",t.style.height=pe+"px"),this.setViewport(0,0,H,pe)},this.getDrawingBufferSize=function(H){return H.set(N*W,q*W).floor()},this.setDrawingBufferSize=function(H,pe,Ie){N=H,q=pe,W=Ie,t.width=Math.floor(H*Ie),t.height=Math.floor(pe*Ie),this.setViewport(0,0,H,pe)},this.getCurrentViewport=function(H){return H.copy(E)},this.getViewport=function(H){return H.copy(ve)},this.setViewport=function(H,pe,Ie,Le){H.isVector4?ve.set(H.x,H.y,H.z,H.w):ve.set(H,pe,Ie,Le),Oe.viewport(E.copy(ve).multiplyScalar(W).round())},this.getScissor=function(H){return H.copy(he)},this.setScissor=function(H,pe,Ie,Le){H.isVector4?he.set(H.x,H.y,H.z,H.w):he.set(H,pe,Ie,Le),Oe.scissor(S.copy(he).multiplyScalar(W).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(H){Oe.setScissorTest(we=H)},this.setOpaqueSort=function(H){$=H},this.setTransparentSort=function(H){K=H},this.getClearColor=function(H){return H.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(H=!0,pe=!0,Ie=!0){let Le=0;if(H){let ye=!1;if(V!==null){let We=V.texture.format;ye=We===Xl||We===ql||We===Wl}if(ye){let We=V.texture.type,qe=We===Bi||We===Ls||We===ao||We===hr||We===Hl||We===Gl,it=ft.getClearColor(),at=ft.getClearAlpha(),_t=it.r,bt=it.g,pt=it.b;qe?(v[0]=_t,v[1]=bt,v[2]=pt,v[3]=at,j.clearBufferuiv(j.COLOR,0,v)):(w[0]=_t,w[1]=bt,w[2]=pt,w[3]=at,j.clearBufferiv(j.COLOR,0,w))}else Le|=j.COLOR_BUFFER_BIT}pe&&(Le|=j.DEPTH_BUFFER_BIT),Ie&&(Le|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(Le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",re,!1),ft.dispose(),$e.dispose(),vt.dispose(),je.dispose(),D.dispose(),Ae.dispose(),Ue.dispose(),_e.dispose(),L.dispose(),Je.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",U),ne.removeEventListener("sessionend",O),z.stop()};function ie(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let H=Qe.autoReset,pe=st.enabled,Ie=st.autoUpdate,Le=st.needsUpdate,ye=st.type;Q(),Qe.autoReset=H,st.enabled=pe,st.autoUpdate=Ie,st.needsUpdate=Le,st.type=ye}function re(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function be(H){let pe=H.target;pe.removeEventListener("dispose",be),h(pe)}function h(H){x(H),je.remove(H)}function x(H){let pe=je.get(H).programs;pe!==void 0&&(pe.forEach(function(Ie){Je.releaseProgram(Ie)}),H.isShaderMaterial&&Je.releaseShaderCache(H))}this.renderBufferDirect=function(H,pe,Ie,Le,ye,We){pe===null&&(pe=Re);let qe=ye.isMesh&&ye.matrixWorld.determinant()<0,it=me(H,pe,Ie,Le,ye);Oe.setMaterial(Le,qe);let at=Ie.index,_t=1;if(Le.wireframe===!0){if(at=Ee.getWireframeAttribute(Ie),at===void 0)return;_t=2}let bt=Ie.drawRange,pt=Ie.attributes.position,Ot=bt.start*_t,Ut=(bt.start+bt.count)*_t;We!==null&&(Ot=Math.max(Ot,We.start*_t),Ut=Math.min(Ut,(We.start+We.count)*_t)),at!==null?(Ot=Math.max(Ot,0),Ut=Math.min(Ut,at.count)):pt!=null&&(Ot=Math.max(Ot,0),Ut=Math.min(Ut,pt.count));let Yt=Ut-Ot;if(Yt<0||Yt===1/0)return;_e.setup(ye,Le,it,Ie,at);let Vt,kt=nt;if(at!==null&&(Vt=Se.get(at),kt=k,kt.setIndex(Vt)),ye.isMesh)Le.wireframe===!0?(Oe.setLineWidth(Le.wireframeLinewidth*Ve()),kt.setMode(j.LINES)):kt.setMode(j.TRIANGLES);else if(ye.isLine){let mt=Le.linewidth;mt===void 0&&(mt=1),Oe.setLineWidth(mt*Ve()),ye.isLineSegments?kt.setMode(j.LINES):ye.isLineLoop?kt.setMode(j.LINE_LOOP):kt.setMode(j.LINE_STRIP)}else ye.isPoints?kt.setMode(j.POINTS):ye.isSprite&&kt.setMode(j.TRIANGLES);if(ye.isBatchedMesh)if(ye._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),kt.renderMultiDrawInstances(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount,ye._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))kt.renderMultiDraw(ye._multiDrawStarts,ye._multiDrawCounts,ye._multiDrawCount);else{let mt=ye._multiDrawStarts,pn=ye._multiDrawCounts,Gt=ye._multiDrawCount,Mi=at?Se.get(at).bytesPerElement:1,Rr=je.get(Le).currentProgram.getUniforms();for(let ti=0;ti<Gt;ti++)Rr.setValue(j,"_gl_DrawID",ti),kt.render(mt[ti]/Mi,pn[ti])}else if(ye.isInstancedMesh)kt.renderInstances(Ot,Yt,ye.count);else if(Ie.isInstancedBufferGeometry){let mt=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,pn=Math.min(Ie.instanceCount,mt);kt.renderInstances(Ot,Yt,pn)}else kt.render(Ot,Yt)};function y(H,pe,Ie){H.transparent===!0&&H.side===Xn&&H.forceSinglePass===!1?(H.side=qn,H.needsUpdate=!0,te(H,pe,Ie),H.side=ts,H.needsUpdate=!0,te(H,pe,Ie),H.side=Xn):te(H,pe,Ie)}this.compile=function(H,pe,Ie=null){Ie===null&&(Ie=H),f=vt.get(Ie),f.init(pe),I.push(f),Ie.traverseVisible(function(ye){ye.isLight&&ye.layers.test(pe.layers)&&(f.pushLight(ye),ye.castShadow&&f.pushShadow(ye))}),H!==Ie&&H.traverseVisible(function(ye){ye.isLight&&ye.layers.test(pe.layers)&&(f.pushLight(ye),ye.castShadow&&f.pushShadow(ye))}),f.setupLights();let Le=new Set;return H.traverse(function(ye){if(!(ye.isMesh||ye.isPoints||ye.isLine||ye.isSprite))return;let We=ye.material;if(We)if(Array.isArray(We))for(let qe=0;qe<We.length;qe++){let it=We[qe];y(it,Ie,ye),Le.add(it)}else y(We,Ie,ye),Le.add(We)}),f=I.pop(),Le},this.compileAsync=function(H,pe,Ie=null){let Le=this.compile(H,pe,Ie);return new Promise(ye=>{function We(){if(Le.forEach(function(qe){je.get(qe).currentProgram.isReady()&&Le.delete(qe)}),Le.size===0){ye(H);return}setTimeout(We,10)}ke.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let _=null;function b(H){_&&_(H)}function U(){z.stop()}function O(){z.start()}let z=new dp;z.setAnimationLoop(b),typeof self<"u"&&z.setContext(self),this.setAnimationLoop=function(H){_=H,ne.setAnimationLoop(H),H===null?z.stop():z.start()},ne.addEventListener("sessionstart",U),ne.addEventListener("sessionend",O),this.render=function(H,pe){if(pe!==void 0&&pe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.parent===null&&pe.matrixWorldAutoUpdate===!0&&pe.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(pe),pe=ne.getCamera()),H.isScene===!0&&H.onBeforeRender(M,H,pe,V),f=vt.get(H,I.length),f.init(pe),I.push(f),Pe.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),le.setFromProjectionMatrix(Pe),ae=this.localClippingEnabled,ue=ze.init(this.clippingPlanes,ae),m=$e.get(H,A.length),m.init(),A.push(m),ne.enabled===!0&&ne.isPresenting===!0){let We=M.xr.getDepthSensingMesh();We!==null&&X(We,pe,-1/0,M.sortObjects)}X(H,pe,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort($,K),Fe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Fe&&ft.addToRenderList(m,H),this.info.render.frame++,ue===!0&&ze.beginShadows();let Ie=f.state.shadowsArray;st.render(Ie,H,pe),ue===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let Le=m.opaque,ye=m.transmissive;if(f.setupLights(),pe.isArrayCamera){let We=pe.cameras;if(ye.length>0)for(let qe=0,it=We.length;qe<it;qe++){let at=We[qe];fe(Le,ye,H,at)}Fe&&ft.render(H);for(let qe=0,it=We.length;qe<it;qe++){let at=We[qe];ce(m,H,at,at.viewport)}}else ye.length>0&&fe(Le,ye,H,pe),Fe&&ft.render(H),ce(m,H,pe);V!==null&&G===0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V)),H.isScene===!0&&H.onAfterRender(M,H,pe),_e.resetDefaultState(),T=-1,R=null,I.pop(),I.length>0?(f=I[I.length-1],ue===!0&&ze.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function X(H,pe,Ie,Le){if(H.visible===!1)return;if(H.layers.test(pe.layers)){if(H.isGroup)Ie=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(pe);else if(H.isLight)f.pushLight(H),H.castShadow&&f.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||le.intersectsSprite(H)){Le&&Ne.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Pe);let qe=Ue.update(H),it=H.material;it.visible&&m.push(H,qe,it,Ie,Ne.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||le.intersectsObject(H))){let qe=Ue.update(H),it=H.material;if(Le&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),Ne.copy(H.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Ne.copy(qe.boundingSphere.center)),Ne.applyMatrix4(H.matrixWorld).applyMatrix4(Pe)),Array.isArray(it)){let at=qe.groups;for(let _t=0,bt=at.length;_t<bt;_t++){let pt=at[_t],Ot=it[pt.materialIndex];Ot&&Ot.visible&&m.push(H,qe,Ot,Ie,Ne.z,pt)}}else it.visible&&m.push(H,qe,it,Ie,Ne.z,null)}}let We=H.children;for(let qe=0,it=We.length;qe<it;qe++)X(We[qe],pe,Ie,Le)}function ce(H,pe,Ie,Le){let ye=H.opaque,We=H.transmissive,qe=H.transparent;f.setupLightsView(Ie),ue===!0&&ze.setGlobalState(M.clippingPlanes,Ie),Le&&Oe.viewport(E.copy(Le)),ye.length>0&&se(ye,pe,Ie),We.length>0&&se(We,pe,Ie),qe.length>0&&se(qe,pe,Ie),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function fe(H,pe,Ie,Le){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Le.id]===void 0&&(f.state.transmissionRenderTarget[Le.id]=new fi(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?lo:Bi,minFilter:Ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let We=f.state.transmissionRenderTarget[Le.id],qe=Le.viewport||E;We.setSize(qe.z*M.transmissionResolutionScale,qe.w*M.transmissionResolutionScale);let it=M.getRenderTarget();M.setRenderTarget(We),M.getClearColor(F),Y=M.getClearAlpha(),Y<1&&M.setClearColor(16777215,.5),M.clear(),Fe&&ft.render(Ie);let at=M.toneMapping;M.toneMapping=as;let _t=Le.viewport;if(Le.viewport!==void 0&&(Le.viewport=void 0),f.setupLightsView(Le),ue===!0&&ze.setGlobalState(M.clippingPlanes,Le),se(H,Ie,Le),J.updateMultisampleRenderTarget(We),J.updateRenderTargetMipmap(We),ke.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let pt=0,Ot=pe.length;pt<Ot;pt++){let Ut=pe[pt],Yt=Ut.object,Vt=Ut.geometry,kt=Ut.material,mt=Ut.group;if(kt.side===Xn&&Yt.layers.test(Le.layers)){let pn=kt.side;kt.side=qn,kt.needsUpdate=!0,ge(Yt,Ie,Le,Vt,kt,mt),kt.side=pn,kt.needsUpdate=!0,bt=!0}}bt===!0&&(J.updateMultisampleRenderTarget(We),J.updateRenderTargetMipmap(We))}M.setRenderTarget(it),M.setClearColor(F,Y),_t!==void 0&&(Le.viewport=_t),M.toneMapping=at}function se(H,pe,Ie){let Le=pe.isScene===!0?pe.overrideMaterial:null;for(let ye=0,We=H.length;ye<We;ye++){let qe=H[ye],it=qe.object,at=qe.geometry,_t=Le===null?qe.material:Le,bt=qe.group;it.layers.test(Ie.layers)&&ge(it,pe,Ie,at,_t,bt)}}function ge(H,pe,Ie,Le,ye,We){H.onBeforeRender(M,pe,Ie,Le,ye,We),H.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ye.onBeforeRender(M,pe,Ie,Le,H,We),ye.transparent===!0&&ye.side===Xn&&ye.forceSinglePass===!1?(ye.side=qn,ye.needsUpdate=!0,M.renderBufferDirect(Ie,pe,Le,ye,H,We),ye.side=ts,ye.needsUpdate=!0,M.renderBufferDirect(Ie,pe,Le,ye,H,We),ye.side=Xn):M.renderBufferDirect(Ie,pe,Le,ye,H,We),H.onAfterRender(M,pe,Ie,Le,ye,We)}function te(H,pe,Ie){pe.isScene!==!0&&(pe=Re);let Le=je.get(H),ye=f.state.lights,We=f.state.shadowsArray,qe=ye.state.version,it=Je.getParameters(H,ye.state,We,pe,Ie),at=Je.getProgramCacheKey(it),_t=Le.programs;Le.environment=H.isMeshStandardMaterial?pe.environment:null,Le.fog=pe.fog,Le.envMap=(H.isMeshStandardMaterial?Ae:D).get(H.envMap||Le.environment),Le.envMapRotation=Le.environment!==null&&H.envMap===null?pe.environmentRotation:H.envMapRotation,_t===void 0&&(H.addEventListener("dispose",be),_t=new Map,Le.programs=_t);let bt=_t.get(at);if(bt!==void 0){if(Le.currentProgram===bt&&Le.lightsStateVersion===qe)return ee(H,it),bt}else it.uniforms=Je.getUniforms(H),H.onBeforeCompile(it,M),bt=Je.acquireProgram(it,at),_t.set(at,bt),Le.uniforms=it.uniforms;let pt=Le.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(pt.clippingPlanes=ze.uniform),ee(H,it),Le.needsLights=Ye(H),Le.lightsStateVersion=qe,Le.needsLights&&(pt.ambientLightColor.value=ye.state.ambient,pt.lightProbe.value=ye.state.probe,pt.directionalLights.value=ye.state.directional,pt.directionalLightShadows.value=ye.state.directionalShadow,pt.spotLights.value=ye.state.spot,pt.spotLightShadows.value=ye.state.spotShadow,pt.rectAreaLights.value=ye.state.rectArea,pt.ltc_1.value=ye.state.rectAreaLTC1,pt.ltc_2.value=ye.state.rectAreaLTC2,pt.pointLights.value=ye.state.point,pt.pointLightShadows.value=ye.state.pointShadow,pt.hemisphereLights.value=ye.state.hemi,pt.directionalShadowMap.value=ye.state.directionalShadowMap,pt.directionalShadowMatrix.value=ye.state.directionalShadowMatrix,pt.spotShadowMap.value=ye.state.spotShadowMap,pt.spotLightMatrix.value=ye.state.spotLightMatrix,pt.spotLightMap.value=ye.state.spotLightMap,pt.pointShadowMap.value=ye.state.pointShadowMap,pt.pointShadowMatrix.value=ye.state.pointShadowMatrix),Le.currentProgram=bt,Le.uniformsList=null,bt}function Z(H){if(H.uniformsList===null){let pe=H.currentProgram.getUniforms();H.uniformsList=uo.seqWithValue(pe.seq,H.uniforms)}return H.uniformsList}function ee(H,pe){let Ie=je.get(H);Ie.outputColorSpace=pe.outputColorSpace,Ie.batching=pe.batching,Ie.batchingColor=pe.batchingColor,Ie.instancing=pe.instancing,Ie.instancingColor=pe.instancingColor,Ie.instancingMorph=pe.instancingMorph,Ie.skinning=pe.skinning,Ie.morphTargets=pe.morphTargets,Ie.morphNormals=pe.morphNormals,Ie.morphColors=pe.morphColors,Ie.morphTargetsCount=pe.morphTargetsCount,Ie.numClippingPlanes=pe.numClippingPlanes,Ie.numIntersection=pe.numClipIntersection,Ie.vertexAlphas=pe.vertexAlphas,Ie.vertexTangents=pe.vertexTangents,Ie.toneMapping=pe.toneMapping}function me(H,pe,Ie,Le,ye){pe.isScene!==!0&&(pe=Re),J.resetTextureUnits();let We=pe.fog,qe=Le.isMeshStandardMaterial?pe.environment:null,it=V===null?M.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:sr,at=(Le.isMeshStandardMaterial?Ae:D).get(Le.envMap||qe),_t=Le.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,bt=!!Ie.attributes.tangent&&(!!Le.normalMap||Le.anisotropy>0),pt=!!Ie.morphAttributes.position,Ot=!!Ie.morphAttributes.normal,Ut=!!Ie.morphAttributes.color,Yt=as;Le.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Yt=M.toneMapping);let Vt=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,kt=Vt!==void 0?Vt.length:0,mt=je.get(Le),pn=f.state.lights;if(ue===!0&&(ae===!0||H!==R)){let zn=H===R&&Le.id===T;ze.setState(Le,H,zn)}let Gt=!1;Le.version===mt.__version?(mt.needsLights&&mt.lightsStateVersion!==pn.state.version||mt.outputColorSpace!==it||ye.isBatchedMesh&&mt.batching===!1||!ye.isBatchedMesh&&mt.batching===!0||ye.isBatchedMesh&&mt.batchingColor===!0&&ye.colorTexture===null||ye.isBatchedMesh&&mt.batchingColor===!1&&ye.colorTexture!==null||ye.isInstancedMesh&&mt.instancing===!1||!ye.isInstancedMesh&&mt.instancing===!0||ye.isSkinnedMesh&&mt.skinning===!1||!ye.isSkinnedMesh&&mt.skinning===!0||ye.isInstancedMesh&&mt.instancingColor===!0&&ye.instanceColor===null||ye.isInstancedMesh&&mt.instancingColor===!1&&ye.instanceColor!==null||ye.isInstancedMesh&&mt.instancingMorph===!0&&ye.morphTexture===null||ye.isInstancedMesh&&mt.instancingMorph===!1&&ye.morphTexture!==null||mt.envMap!==at||Le.fog===!0&&mt.fog!==We||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==ze.numPlanes||mt.numIntersection!==ze.numIntersection)||mt.vertexAlphas!==_t||mt.vertexTangents!==bt||mt.morphTargets!==pt||mt.morphNormals!==Ot||mt.morphColors!==Ut||mt.toneMapping!==Yt||mt.morphTargetsCount!==kt)&&(Gt=!0):(Gt=!0,mt.__version=Le.version);let Mi=mt.currentProgram;Gt===!0&&(Mi=te(Le,pe,ye));let Rr=!1,ti=!1,Ao=!1,rn=Mi.getUniforms(),ai=mt.uniforms;if(Oe.useProgram(Mi.program)&&(Rr=!0,ti=!0,Ao=!0),Le.id!==T&&(T=Le.id,ti=!0),Rr||R!==H){Oe.buffers.depth.getReversed()?(Me.copy(H.projectionMatrix),Bd(Me),zd(Me),rn.setValue(j,"projectionMatrix",Me)):rn.setValue(j,"projectionMatrix",H.projectionMatrix),rn.setValue(j,"viewMatrix",H.matrixWorldInverse);let Zn=rn.map.cameraPosition;Zn!==void 0&&Zn.setValue(j,Te.setFromMatrixPosition(H.matrixWorld)),Ge.logarithmicDepthBuffer&&rn.setValue(j,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(Le.isMeshPhongMaterial||Le.isMeshToonMaterial||Le.isMeshLambertMaterial||Le.isMeshBasicMaterial||Le.isMeshStandardMaterial||Le.isShaderMaterial)&&rn.setValue(j,"isOrthographic",H.isOrthographicCamera===!0),R!==H&&(R=H,ti=!0,Ao=!0)}if(ye.isSkinnedMesh){rn.setOptional(j,ye,"bindMatrix"),rn.setOptional(j,ye,"bindMatrixInverse");let zn=ye.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),rn.setValue(j,"boneTexture",zn.boneTexture,J))}ye.isBatchedMesh&&(rn.setOptional(j,ye,"batchingTexture"),rn.setValue(j,"batchingTexture",ye._matricesTexture,J),rn.setOptional(j,ye,"batchingIdTexture"),rn.setValue(j,"batchingIdTexture",ye._indirectTexture,J),rn.setOptional(j,ye,"batchingColorTexture"),ye._colorsTexture!==null&&rn.setValue(j,"batchingColorTexture",ye._colorsTexture,J));let li=Ie.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&ct.update(ye,Ie,Mi),(ti||mt.receiveShadow!==ye.receiveShadow)&&(mt.receiveShadow=ye.receiveShadow,rn.setValue(j,"receiveShadow",ye.receiveShadow)),Le.isMeshGouraudMaterial&&Le.envMap!==null&&(ai.envMap.value=at,ai.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),Le.isMeshStandardMaterial&&Le.envMap===null&&pe.environment!==null&&(ai.envMapIntensity.value=pe.environmentIntensity),ti&&(rn.setValue(j,"toneMappingExposure",M.toneMappingExposure),mt.needsLights&&Be(ai,Ao),We&&Le.fog===!0&&Xe.refreshFogUniforms(ai,We),Xe.refreshMaterialUniforms(ai,Le,W,q,f.state.transmissionRenderTarget[H.id]),uo.upload(j,Z(mt),ai,J)),Le.isShaderMaterial&&Le.uniformsNeedUpdate===!0&&(uo.upload(j,Z(mt),ai,J),Le.uniformsNeedUpdate=!1),Le.isSpriteMaterial&&rn.setValue(j,"center",ye.center),rn.setValue(j,"modelViewMatrix",ye.modelViewMatrix),rn.setValue(j,"normalMatrix",ye.normalMatrix),rn.setValue(j,"modelMatrix",ye.matrixWorld),Le.isShaderMaterial||Le.isRawShaderMaterial){let zn=Le.uniformsGroups;for(let Zn=0,nh=zn.length;Zn<nh;Zn++){let Xs=zn[Zn];L.update(Xs,Mi),L.bind(Xs,Mi)}}return Mi}function Be(H,pe){H.ambientLightColor.needsUpdate=pe,H.lightProbe.needsUpdate=pe,H.directionalLights.needsUpdate=pe,H.directionalLightShadows.needsUpdate=pe,H.pointLights.needsUpdate=pe,H.pointLightShadows.needsUpdate=pe,H.spotLights.needsUpdate=pe,H.spotLightShadows.needsUpdate=pe,H.rectAreaLights.needsUpdate=pe,H.hemisphereLights.needsUpdate=pe}function Ye(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(H,pe,Ie){je.get(H.texture).__webglTexture=pe,je.get(H.depthTexture).__webglTexture=Ie;let Le=je.get(H);Le.__hasExternalTextures=!0,Le.__autoAllocateDepthBuffer=Ie===void 0,Le.__autoAllocateDepthBuffer||ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(H,pe){let Ie=je.get(H);Ie.__webglFramebuffer=pe,Ie.__useDefaultFramebuffer=pe===void 0};let ht=j.createFramebuffer();this.setRenderTarget=function(H,pe=0,Ie=0){V=H,B=pe,G=Ie;let Le=!0,ye=null,We=!1,qe=!1;if(H){let at=je.get(H);if(at.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(j.FRAMEBUFFER,null),Le=!1;else if(at.__webglFramebuffer===void 0)J.setupRenderTarget(H);else if(at.__hasExternalTextures)J.rebindTextures(H,je.get(H.texture).__webglTexture,je.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let pt=H.depthTexture;if(at.__boundDepthTexture!==pt){if(pt!==null&&je.has(pt)&&(H.width!==pt.image.width||H.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(H)}}let _t=H.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(qe=!0);let bt=je.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(bt[pe])?ye=bt[pe][Ie]:ye=bt[pe],We=!0):H.samples>0&&J.useMultisampledRTT(H)===!1?ye=je.get(H).__webglMultisampledFramebuffer:Array.isArray(bt)?ye=bt[Ie]:ye=bt,E.copy(H.viewport),S.copy(H.scissor),C=H.scissorTest}else E.copy(ve).multiplyScalar(W).floor(),S.copy(he).multiplyScalar(W).floor(),C=we;if(Ie!==0&&(ye=ht),Oe.bindFramebuffer(j.FRAMEBUFFER,ye)&&Le&&Oe.drawBuffers(H,ye),Oe.viewport(E),Oe.scissor(S),Oe.setScissorTest(C),We){let at=je.get(H.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+pe,at.__webglTexture,Ie)}else if(qe){let at=je.get(H.texture),_t=pe;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,at.__webglTexture,Ie,_t)}else if(H!==null&&Ie!==0){let at=je.get(H.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,at.__webglTexture,Ie)}T=-1},this.readRenderTargetPixels=function(H,pe,Ie,Le,ye,We,qe){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=je.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&qe!==void 0&&(it=it[qe]),it){Oe.bindFramebuffer(j.FRAMEBUFFER,it);try{let at=H.texture,_t=at.format,bt=at.type;if(!Ge.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pe>=0&&pe<=H.width-Le&&Ie>=0&&Ie<=H.height-ye&&j.readPixels(pe,Ie,Le,ye,oe.convert(_t),oe.convert(bt),We)}finally{let at=V!==null?je.get(V).__webglFramebuffer:null;Oe.bindFramebuffer(j.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(H,pe,Ie,Le,ye,We,qe){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=je.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&qe!==void 0&&(it=it[qe]),it){let at=H.texture,_t=at.format,bt=at.type;if(!Ge.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(pe>=0&&pe<=H.width-Le&&Ie>=0&&Ie<=H.height-ye){Oe.bindFramebuffer(j.FRAMEBUFFER,it);let pt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,pt),j.bufferData(j.PIXEL_PACK_BUFFER,We.byteLength,j.STREAM_READ),j.readPixels(pe,Ie,Le,ye,oe.convert(_t),oe.convert(bt),0);let Ot=V!==null?je.get(V).__webglFramebuffer:null;Oe.bindFramebuffer(j.FRAMEBUFFER,Ot);let Ut=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await kd(j,Ut,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,pt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,We),j.deleteBuffer(pt),j.deleteSync(Ut),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(H,pe=null,Ie=0){H.isTexture!==!0&&(Ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),pe=arguments[0]||null,H=arguments[1]);let Le=Math.pow(2,-Ie),ye=Math.floor(H.image.width*Le),We=Math.floor(H.image.height*Le),qe=pe!==null?pe.x:0,it=pe!==null?pe.y:0;J.setTexture2D(H,0),j.copyTexSubImage2D(j.TEXTURE_2D,Ie,0,0,qe,it,ye,We),Oe.unbindTexture()};let ut=j.createFramebuffer(),Et=j.createFramebuffer();this.copyTextureToTexture=function(H,pe,Ie=null,Le=null,ye=0,We=null){H.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture function signature has changed."),Le=arguments[0]||null,H=arguments[1],pe=arguments[2],We=arguments[3]||0,Ie=null),We===null&&(ye!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),We=ye,ye=0):We=0);let qe,it,at,_t,bt,pt,Ot,Ut,Yt,Vt=H.isCompressedTexture?H.mipmaps[We]:H.image;if(Ie!==null)qe=Ie.max.x-Ie.min.x,it=Ie.max.y-Ie.min.y,at=Ie.isBox3?Ie.max.z-Ie.min.z:1,_t=Ie.min.x,bt=Ie.min.y,pt=Ie.isBox3?Ie.min.z:0;else{let li=Math.pow(2,-ye);qe=Math.floor(Vt.width*li),it=Math.floor(Vt.height*li),H.isDataArrayTexture?at=Vt.depth:H.isData3DTexture?at=Math.floor(Vt.depth*li):at=1,_t=0,bt=0,pt=0}Le!==null?(Ot=Le.x,Ut=Le.y,Yt=Le.z):(Ot=0,Ut=0,Yt=0);let kt=oe.convert(pe.format),mt=oe.convert(pe.type),pn;pe.isData3DTexture?(J.setTexture3D(pe,0),pn=j.TEXTURE_3D):pe.isDataArrayTexture||pe.isCompressedArrayTexture?(J.setTexture2DArray(pe,0),pn=j.TEXTURE_2D_ARRAY):(J.setTexture2D(pe,0),pn=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,pe.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,pe.unpackAlignment);let Gt=j.getParameter(j.UNPACK_ROW_LENGTH),Mi=j.getParameter(j.UNPACK_IMAGE_HEIGHT),Rr=j.getParameter(j.UNPACK_SKIP_PIXELS),ti=j.getParameter(j.UNPACK_SKIP_ROWS),Ao=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Vt.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Vt.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,_t),j.pixelStorei(j.UNPACK_SKIP_ROWS,bt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,pt);let rn=H.isDataArrayTexture||H.isData3DTexture,ai=pe.isDataArrayTexture||pe.isData3DTexture;if(H.isDepthTexture){let li=je.get(H),zn=je.get(pe),Zn=je.get(li.__renderTarget),nh=je.get(zn.__renderTarget);Oe.bindFramebuffer(j.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Oe.bindFramebuffer(j.DRAW_FRAMEBUFFER,nh.__webglFramebuffer);for(let Xs=0;Xs<at;Xs++)rn&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,je.get(H).__webglTexture,ye,pt+Xs),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,je.get(pe).__webglTexture,We,Yt+Xs)),j.blitFramebuffer(_t,bt,qe,it,Ot,Ut,qe,it,j.DEPTH_BUFFER_BIT,j.NEAREST);Oe.bindFramebuffer(j.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ye!==0||H.isRenderTargetTexture||je.has(H)){let li=je.get(H),zn=je.get(pe);Oe.bindFramebuffer(j.READ_FRAMEBUFFER,ut),Oe.bindFramebuffer(j.DRAW_FRAMEBUFFER,Et);for(let Zn=0;Zn<at;Zn++)rn?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,li.__webglTexture,ye,pt+Zn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,li.__webglTexture,ye),ai?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,zn.__webglTexture,We,Yt+Zn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,zn.__webglTexture,We),ye!==0?j.blitFramebuffer(_t,bt,qe,it,Ot,Ut,qe,it,j.COLOR_BUFFER_BIT,j.NEAREST):ai?j.copyTexSubImage3D(pn,We,Ot,Ut,Yt+Zn,_t,bt,qe,it):j.copyTexSubImage2D(pn,We,Ot,Ut,_t,bt,qe,it);Oe.bindFramebuffer(j.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else ai?H.isDataTexture||H.isData3DTexture?j.texSubImage3D(pn,We,Ot,Ut,Yt,qe,it,at,kt,mt,Vt.data):pe.isCompressedArrayTexture?j.compressedTexSubImage3D(pn,We,Ot,Ut,Yt,qe,it,at,kt,Vt.data):j.texSubImage3D(pn,We,Ot,Ut,Yt,qe,it,at,kt,mt,Vt):H.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,We,Ot,Ut,qe,it,kt,mt,Vt.data):H.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,We,Ot,Ut,Vt.width,Vt.height,kt,Vt.data):j.texSubImage2D(j.TEXTURE_2D,We,Ot,Ut,qe,it,kt,mt,Vt);j.pixelStorei(j.UNPACK_ROW_LENGTH,Gt),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Mi),j.pixelStorei(j.UNPACK_SKIP_PIXELS,Rr),j.pixelStorei(j.UNPACK_SKIP_ROWS,ti),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Ao),We===0&&pe.generateMipmaps&&j.generateMipmap(pn),Oe.unbindTexture()},this.copyTextureToTexture3D=function(H,pe,Ie=null,Le=null,ye=0){return H.isTexture!==!0&&(Ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ie=arguments[0]||null,Le=arguments[1]||null,H=arguments[2],pe=arguments[3],ye=arguments[4]||0),Ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(H,pe,Ie,Le,ye)},this.initRenderTarget=function(H){je.get(H).__webglFramebuffer===void 0&&J.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?J.setTextureCube(H,0):H.isData3DTexture?J.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?J.setTexture2DArray(H,0):J.setTexture2D(H,0),Oe.unbindTexture()},this.resetState=function(){B=0,G=0,V=null,Oe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};var vp=`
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
`;var{sin:lt,cos:yt,PI:dt,pow:St,abs:Pt,max:Kt,min:mi,sqrt:Ai}=Math,gt=dt*2,De=(n,e,t)=>n+(e-n)*t,nn=n=>Kt(0,mi(1,n));function Dn(n,e,t){let i=nn((t-n)/(e-n));return i*i*(3-2*i)}var Pu=n=>new Ce(...n),En=(n,e)=>n.map((t,i)=>t+e[i]);function fn(n,e,t){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[i],r=n[i+1],o=n[Kt(0,i-1)],a=n[mi(i+2,n.length-1)],l=r[0]-s[0],c=nn((t-s[0])/l),d=1-c,u=(w,m)=>(m[e]-w[e])/(m[0]-w[0]),p=(w,m,f)=>{let A=u(w,m),I=u(m,f);return A*I>0?2*A*I/(A+I):0},g=o===s?u(s,r):p(o,s,r),v=r===a?u(s,r):p(s,r,a);return De(s[e],r[e],c*c*(3-2*c))+c*d*l*(d*g-c*v)}function oi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Cs(i);return s.anisotropy=2,s}var Lu;function Wx(){Lu||(Lu=oi(1024,256,(e,t,i)=>{let s=87634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=e.createLinearGradient(0,0,0,i);for(let[l,c]of[[0,"#354458"],[.09,"#243045"],[.25,"#83a5c5"],[.381,"#d2dce8"],[.45,"#5e7892"],[.47,"#20354b"],[.5,"#111c2e"],[.57,"#060b15"],[.66,"#3d4350"],[.9,"#161c28"],[1,"#10141c"]])o.addColorStop(l,c);e.fillStyle=o,e.fillRect(0,0,t,i);function a(l,c,d,u,p,g=0){e.fillStyle=p,e.shadowColor=p,e.shadowBlur=g,e.fillRect(l,c,d,u),e.shadowBlur=0}for(let l=0;l<3;l++)for(let c=0;c<120;c++){let d=Math.floor(r()*t),u=Math.floor(76+l*8+r()*28),p=Math.floor(4+r()*14);a(d,u,p,130-u,["#253650","#162139","#070e1a"][l]),a(d+1,u+1,p*.25,126-u,"#3a485e77");for(let g=d+1;g<d+p-1;g+=3)for(let v=u+2;v<124;v+=4)r()>.56&&a(g,v,1.55,2,r()>.41?"#ffd79c":"#b1dafa")}for(let l=0;l<t;l+=128)if(a(l+4,50,2,89,"#0c1825"),a(l+9,50,.8,82,"#bfdcf2"),a(l+6,132,123,1,r()>.5?"#ffc584":"#9bcfe3",5),l%256!==0){a(l+18,86,93,32,"#08101b");for(let c=0;c<6;c++)a(l+20+c*15,88,12,14,c===2?"#5c7284":"#c9d9ed"),a(l+20+c*15,104,12,11,c===2?"#344357":"#7088a1")}for(let[l,c,d,u,p]of[[3,23,174,8,"#d8eaff"],[235,40,186,11,"#f4f8ff"],[445,16,180,13,"#fff0ca"],[719,37,242,9,"#e5f6ff"],[45,68,192,4,"#ffffff"],[339,84,88,3,"#ffe3c0"],[535,67,117,5,"#e5fbff"],[777,72,177,5,"#f2f6ff"],[95,78,5,41,"#f4d2a5"],[511,73,3,61,"#e2f6ff"],[649,80,6,48,"#ffc473"],[838,74,4,51,"#b8e0ff"],[198,120,54,1.4,"#fd3c14"]])a(l,c,d,u,p,7),d>u&&a(l,c+u+4,d,1.2,p,2);for(let l=0;l<1200;l++){let c=r()*t;a(c,145+r()*80,.5+r()*5,r(),r()>.85?"#efd8ba30":"#0b0f19aa")}}).image);let n=new Cs(Lu);return n.anisotropy=2,n.wrapS=ns,n}function mo(n,e,t=0){let i=yc.clone(ot.fog);return Object.assign(i,{env:{value:Wx()},carId:{value:t},showroom:{value:0},wrap:{value:n},wingShade:{value:+e},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new Ce},power:{value:0},progress:{value:0}}),new Sn({side:Xn,fog:!0,uniforms:i,vertexShader:`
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
      uniform sampler2D env;
      uniform float wrap,carId,showroom;
      ${vp}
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
           vec3 cab=cabinWindow(panel,normalize(localD),carId);
           c=cab*(1.-.5*night)*(1.-.55*fresnel)+
              (environment*(.18+.42*fresnel)+overhead*.21+vec3(.032,.056,.083)*(.36+up*up))*(1.-.31*night);
           c+=street*(.2*pow(hot,21.)+.72*pow(hot,260.));
        }else{
           c+=min(1.1,gloss)*glossy;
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
      }`})}function Us(n){let e=[],t=[],i=[],s=[],r=(d,u,p,g)=>{let v=e.length/3;for(let w=0;w<=u;w++)for(let m=0;m<=d;m++){let f=m/d,A=w/u;e.push(...p(f,A));let[I,M=0,P=0]=typeof g=="function"?g(f,A):g;if(t.push((I>>16)/255,(I>>8&255)/255,(I&255)/255),i.push(M,P),m&&w){let B=v+m+w*(d+1),G=B-d-2;s.push(G,G+1,B,B,B-1,G)}}};function o(d,u){r(d[0].length-1,d.length-1,(p,g)=>d[Math.round(g*(d.length-1))][Math.round(p*(d[0].length-1))],u)}function a(d,u,p,g=5){let v,w=[];for(let m=0;m<d.length;m++){let f=Pu(d[m]),A=Pu(d[mi(m+1,d.length-1)]).sub(Pu(d[Kt(m-1,0)])).normalize();v||(v=Pt(A.y)>.9?new Ce(1,0,0):new Ce(0,1,0));let I=new Ce().crossVectors(A,v).normalize();v=new Ce().crossVectors(I,A).normalize(),w.push(Array.from({length:g+1},(M,P)=>f.clone().addScaledVector(v,u*yt(P*gt/g)).addScaledVector(I,u*lt(P*gt/g)).toArray()))}o(w,p)}function l([d,u,p],g,v,w,m,f=12){r(f,6,(A,I)=>[d+g*yt(A*gt)*lt(I*dt),u+v*yt(I*dt),p+w*lt(A*gt)*lt(I*dt)],m)}function c(){let d=new gn;for(let[p,g,v]of[["position",e,3],["tint",t,3],["shine",i,2]])d.setAttribute(p,new hn(g,v));d.setIndex(s),d.computeVertexNormals();let u=d.attributes.normal.array;for(let p=0,g=0;p<e.length;p+=3,g+=2)if(Pt(e[p])<1e-4&&e[p+1]>.41&&i[g+1]>=5&&Pt(u[p])<.24){u[p]=0;let v=Math.hypot(u[p+1],u[p+2])||1;u[p+1]/=v,u[p+2]/=v}return new Bt(d,n)}return{surface:r,strip:o,pipe:a,ellipse:l,mesh:c}}var tt=[790295,.07],xt=[66057,0],rt=[1580329,.18],qt=[11977427,1.12],Du=[1120552,1.28],Ns=[659744,1.53],At=[5331306,.8],xe=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i));var qx=[15835978,1.11],_p=[16776691,1],Mp=[2304310,.82],Xx=[[5,22,9,37,[9542314,1.07]],[5,15,5,-47,qt],[6,26,3,0,[7899299,1.04]],[8,17,19,0,[12107209,.91]],[7,18,34,0,[9936563,1.09]],[8,20,0,0,[5398126,.91]],[9,15,-21,0,[10003644,1]],[11,12,0,0,[15907664,1.04]],[5,19,-21,27,[11910861,1.06]],[5,26,31,0,_p]],Yx=[null,[6,24,0,0,qx],[14,10,0,0,_p],[5,19,9,32,Mp]],Zx=[2303018,.19],Jx=[2171691,.22],yp=[3356224,.25],$x=[16464163,16758063,14886437,16074274,16755998,15615271,15939113,16066590,16750625,16133668];function go(n,e,t,i=0){let s=Us(n),r=[],o=0,a=(S,C,F=!1)=>{let Y=S[0].length;if(F)for(let N=0;N<S.length;N++){let q=o+N*Y;r.push([q,q+Y-1])}o+=Y*S.length,s.strip(S,C)},[l,c,d,u,p]=Yx[i]||Xx[t],g=!i&&t===5,v=i===3||g,m=!i&&t!==7||i===3?qt:p,f=(S,C,F)=>[e*C*.001,S*yt(F)*.001,S*lt(F)*.001],A=(S,C,F=36)=>a(S.map(([Y,N])=>xe(F,q=>f(Y,N,q*gt))),C,!0),I=[[0,-116],[299,-116],[324,-101],[337,-78],[338,-51],[333,-47],[338,-43],[338,-4],[333,0],[338,4],[338,43],[333,47],[338,51],[337,78],[328,103],[312,120],[299,125],[278,126],[250,121],[240,108]];A(I,(S,C)=>{let F=Math.round(C*(I.length-1));return[5,8,11].includes(F)?xt:F<14?Zx:Jx},36);for(let S of[-1,1])for(let C=0;C<36;C+=S<0?2:1){let F=C*gt/36;a([[338,51,.002],[336.8,78,.031],[S<0?323.5:327.4,S<0?101:103,.071]].map(([Y,N,q])=>[f(Y,S*N,F+q),f(Y-.36,S*N,F+q+.023)]),xt)}A([[309,120.9],[304,125],[301,124.4]],yp,36),A([[266,123],[258,127],[251,121]],tt,36);for(let S=0;S<36;S++){let C=(Math.floor(S/6)+S%6*.042)*gt/6;a([[271,125.7],[291,126.25]].map(([F,Y],N)=>[0,.019].map(q=>f(F,Y,C+q+N*.029))),yp)}A([[252,116],[247,130],[241,131],[238,126]],m,36),A([[238,126],[235,121],[229,122]],v?At:p,36);let M=v?199:221;if(A([[229,122],[M+2,v?99:116],[M,87],[M,18],[0,18]],(S,C)=>C===0?m:C===.25&&v?qt:C<1?rt:xt,36),v){A([[217,108],[211,112],[200,98]],qt,36);for(let S=0;S<18;S++){let C=S*gt/18;a([1,-1].map(F=>[-1,0,1].map(Y=>[e*(.1125+(1-Y*Y)*.002),(211*yt(C)+Y*4.5)*.001,(211*lt(C)+F*(4.5-2*Y*Y))*.001])),At)}}let P=[9013903,.37],G=[tt,At,At,xt,At,[12435392,.59],P,P,[7829628,.36],P,tt];A([[95,26],[181,26],[183,32],[180,36],[183,40],[182,50],[175,52],[147,52],[145,52],[103,52],[96,51]],(S,C)=>G[Math.round(C*10)],32),A([[101,51],[95,57],[92,59],[62,59]],At,24);for(let S=0;S<32;S++){let C=S*gt/32;a([32,40].map(F=>[.009,.066].map(Y=>f(182.75,F,C+Y))),At)}for(let S=0;S<14;S++)for(let C=0;C<3;C++){let F=gt*S/14+C*.105+C*C*.015,Y=117+C*23,N=Y*yt(F),q=Y*lt(F);a([1,-1].map(W=>[-1,0,1].map($=>[e*.05245,(N+$*4.3)*.001,(q+W*(4.3-2*$*$))*.001])),tt)}let V=v?97:109;for(let S=0;S<l;S++){let C=gt*S/l,F=yt(C),Y=lt(C),N=(q,W,$)=>[e*$*.001,(q*F-W*Y)*.001,(q*Y+W*F)*.001];for(let q of u?[-1,1]:[0]){let W=u<0?11:0,$=c*(u<0?.79:u?.83:1.06),K=d+q*Math.abs(u),ve=u?c*.58:c*1.11,he=[[61,$,q*W,V-4],[95,$*.94,d*.12+q*(u<0?20:9),V+4],[M-37,c*(u?.54:.82),K*.69,v?108:130],[M+4,ve,K,v?103:120]];a(he.map(([we,le,ue,ae])=>{let Me=mi(6,le*.43);return[[-le,79],[-le,ae-9],[-le+Me,ae],[le-Me,ae],[le,ae-9],[le,79]].map(([Pe,Te])=>N(we,ue+Pe,Te))}),(we,le)=>we===0||we===1?rt:(we===.2||we===.8)&&i===3?At:p)}}A([[71,57],[75,V-6],[69,V+1],[33,V+1]],p,24),A([[34,V],[31,V+6],[27,V+7]],i===3?[16202787,.79]:qt,20),A([[27,V+7],[22,V+10],[0,V+10]],Mp,20);for(let S of[-7,4])a([-10,10].map(C=>[0,6].map(F=>[e*(V+10.7)*.001,C*.001,(S+F+.44*C)*.001])),m);let T=[3,5,9].includes(t)?4:5;for(let S=0;S<T;S++){let C=gt*(S+.5)/T;a([[13,1],[11,3],[8,3],[8,8],[6,10],[0,10]].map(([Y,N])=>xe(6,q=>[e*(V+N)*.001,(51*yt(C)+Y*yt(gt*q))*.001,(51*lt(C)+Y*lt(gt*q))*.001])),(Y,N)=>N<.4?tt:N===1?At:qt)}let R=s.mesh(),E=R.geometry.attributes.normal;for(let[S,C]of r){let F=E.getX(S)+E.getX(C),Y=E.getY(S)+E.getY(C),N=E.getZ(S)+E.getZ(C),q=Math.hypot(F,Y,N)||1;E.setXYZ(S,F/q,Y/q,N/q),E.setXYZ(C,F/q,Y/q,N/q)}return R}function xo({surface:n,strip:e,pipe:t,ellipse:i},s,r,o,a,l,c){let d=[$x[l],.78],u=(v,w,m)=>[r+s*v*.001,o+w*.001,a+m*.001],p=[[-75,125,165,65],[-62,119,180,70],[-36,124,188,75],[0,134,193,71],[36,124,188,75],[62,119,180,70],[75,125,165,65]],g=([v,w,m,f])=>[[53,w+8],[60,w],[f-4,w+5],[f,w+13],[f,m-11],[f-6,m],[32,m],[28,m-8],[29,m-16],[53,m-17],[53,w+8]].map(([A,I])=>u(A,v,I));e(p.map(g),d);for(let v of[-1,1])e(g([75*v,125,165,65]).map(w=>[w,u(58,75*v,150)]),d),t([u(75,29*v,145),u(72,52*v,146)],.004,qt,4),e([1,-1].map(w=>[-1,0,1].map(m=>u(74-m*m*1.4,54*v+m*7,163+w*(7-m*m*3)))),At);e([-17,17].map(v=>[146,170].map(w=>u(74,v,w))),tt);for(let v of[-10,0,10])e([0,5].map(w=>[-8,8].map(m=>u(75,v+w+m*.3,158+m))),qt)}function bp(n=5,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===5,a=n===7,l=n===9,c=new Gn,d=mo(+t,!l&&s!==1,n),u=[e?.paint??(o?16117211:a?2510779:10143282),o?.82:.99,5],p=[1055015,1.18,7],g=[10070195,.96],v=[526862,.16],w=[4607062,.5],m=[1258297,.61],f=[u[0],u[1],6],A=[1120037,.5],I=[1580587,.64],M=[a?16360987:o?16088355:16661031,.72],P=k=>k-Math.sign(k)*(.048*nn(Pt(k)/.89)+(k>0?.282:.122)*nn((Pt(k)-1.68)/(k>0?.55:.535))),{surface:B,pipe:G,strip:V,ellipse:T,mesh:R}=Us(d),E=-1.285,S=1.285,C=.338,F=.375,Y=-2.215,N=2.23,q=o?[[Y,.825,.604,.6],[-2.139,.884,.654,.648],[-1.313,.916,.768,.785],[-.814,.901,.838,.816],[.34,.899,.858,.855],[1.281,.918,.887,.894],[2.136,.904,.928,.904],[N,.891,.916,.897]]:a?[[Y,.857,.734,.714],[-2.094,.93,.795,.776],[-1.34,.961,.862,.855],[-.849,.9,.887,.872],[.2,.914,.901,.882],[1.36,.971,.949,.932],[1.891,.944,.968,.936],[N,.91,.944,.915]]:[[Y,.771,.556,.556],[-2.136,.836,.623,.621],[-1.679,.896,.761,.774],[-1.283,.913,.804,.806],[-.862,.874,.818,.806],[.05,.877,.852,.855],[1.3,.931,.884,.915],[2.095,.919,.928,.907],[N,.835,.94,.875]],W=k=>fn(q,1,k),$=k=>fn(q,2,k),K=k=>fn(q,3,k);function ve(k,oe,_e){let L=St(Pt(k)/.932,o?7:a?5:4);return oe+Dn(-1.73,Y,oe)*(L*(o?.108:a?.143:.18)+.024*St((_e-.39)/.29,2))-Dn(1.74,N,oe)*(L*(o?.084:a?.126:.158)+.018*St((_e-.51)/.38,2))}function he(k,oe,_e){return[k,oe,ve(k,_e,oe)]}function we(k){let oe=W(k),_e=$(k),L=K(k),Q=Pt(Pt(k)-S),ne=1-Dn(.38,.55,Q),ie=Q<F?C+Ai(Kt(0,F*F-Q*Q)):.133,de=L-.05,re=Kt(ie,de-.205),be=(1-ne)*(o?.035:.047);return[[0,_e],[oe*.36,_e-.004],[oe*.6,_e-.013],[oe*.74,_e-.017],[oe*.85,De(L,_e,.28)-.007],[oe*.92,L],[oe*.966,L-.009],[oe*.987,L-.027],[oe*.996,de],[oe,De(de,re,.23)],[oe-.008*(1-ne),De(de,re,.68)],[oe-.004,re],[oe-be*.43,De(re,ie,.33)],[oe-be,De(re,ie,.73)],[oe-be*.7,De(re,ie,.84)],[oe-.012,De(re,ie,.92)],[oe-.024,ie]]}let le=[...xe(8,k=>De(Y,E-F-.002,k)),...xe(26,k=>E-F*yt(k*dt)),...xe(19,k=>De(E+F+.002,S-F-.002,k)),...xe(26,k=>S-F*yt(k*dt)),...xe(9,k=>De(S+F+.002,N,k))];for(let k of[-1,1]){let oe=le.map(h=>we(h).map(([x,y])=>he(k*x,y,h)));V(oe,o?(h,x)=>{let[,y,_]=oe[Math.round(x*(oe.length-1))][Math.round(h*16)];return y<.43&&Pt(_)>1.68?m:u}:u);for(let h of[E,S]){let x=xe(26,y=>{let _=h-F*yt(y*dt),b=C+F*lt(y*dt);return[k*(W(_)-.024),b,_]});V([x,x.map(([y,_,b])=>[k*.69,_,b])],tt),V([x,x.map(([y,_,b],U)=>[k*(W(b)-.003),_+.015*lt(U*dt/26),b-.015*yt(U*dt/26)])],u),V([x.map(([y,_,b])=>[k*.7,_,b]),x.map(([y,_,b])=>[k*.7,.136,b])],xt)}for(let h of[E,S])V(xe(23,x=>{let y=lt(x*dt),_=yt(x*dt),b=h-F*_,U=C+F*y,O=k*(W(b)-.02);return[[O-.04*k,U-.006*y,b+.006*_],[O+.005*k,U-.006*y,b+.006*_],[O+.011*k,U+.001*y,b-.001*_]]}),v),G(xe(24,x=>{let y=h-(F+.017)*yt(dt*x);return[k*(W(y)+.001),C+(F+.017)*lt(dt*x),y]}),.0031,o?w:f,4);let _e=xe(9,h=>{let x=De(-.906,.906,h),y=k*(W(x)-.015);return[[y-k*.03,.205,x],[y+.014*k,.167,x],[y+.033*k,.135,x],[y+.02*k,.108,x],[y-.02*k,.11,x]]});V(_e,o?m:u),V([_e.map(h=>h[3]),_e.map(h=>[h[3][0],.098,h[3][2]])],rt);let L=(h,x,y=0)=>{let _=we(h).slice(8),b=0;for(;b<_.length-2&&x<_[b+1][1];)b++;let U=_[b],O=_[b+1];return he(k*(De(U[0],O[0],nn((U[1]-x)/Kt(1e-4,U[1]-O[1])))+y),x,h)},Q=h=>G(h.map(([x,y])=>L(x,y,.008)),.004,tt,4),ne=(h,x)=>{let y=(b,U,O,z)=>V(xe(11,X=>{let ce=2*X-1,fe=U*Ai(Kt(0,1-St(ce,6))),se=h+ce*b;return[L(se,x-fe,O),L(se,x,O+.003),L(se,x+fe,O)]}),z);y(.102,.034,.007,v),y(.091,.025,.009,rt),V(xe(9,b=>{let U=h+De(-.085,.083,b),O=.014+.011*lt(b*dt);return[L(U,x-.004,O),L(U,x+.01,O+.002),L(U,x+.014,O-.004),L(U,x+.013,.013)]}),o?g:f);let _=L(h-.073,x-.014,.017);T(_,.004,.008,.008,At,6),G([En(_,[.005*k,-.005,0]),En(_,[.005*k,.005,0])],.0018,xt,3)};a?(Q([[-.733,.824],[-.741,.459],[-.723,.292],[-.644,.236],[.115,.239],[.133,.704],[.156,.841]]),Q([[.115,.239],[.69,.239],[.818,.31],[.902,.517],[.99,.669],[1.135,.767],[1.167,.848]]),ne(-.028,.761),ne(.876,.762)):(Q([[-.806,.77],[-.802,.45],[-.748,.273],[-.627,.225],[.477,.231],[.594,.307],[.673,.695],[.681,.826]]),ne(.51,.735));let ie=xe(52,h=>{let x=De(-1.943,2.125,h);return L(x,K(x)-.062,.003)});G(ie,.0028,o?w:f,4);let de=a?1.736:1.61,re=a?.793:o?.774:.769;if(k===-1){let h=x=>Math.sign(x)*Ai(Pt(x));G(xe(20,x=>L(de+.105*h(yt(gt*x)),re+.079*h(lt(gt*x)),.006)),.0034,tt,4),G([L(de-.104,re-.016,.011),L(de-.104,re+.015,.011)],.005,rt,4)}for(let h of a?[-.732,.15,1.166]:[-.806,.68]){let x=K(h)-.068;G([L(h,x-.019,.006),L(h,x+.01,.005),he(k*(W(h)*.987),x+.043,h),he(k*(W(h)*.922),x+.072,h)],.0033,rt,4)}let be=(h,x,y,_)=>{for(let[b,U]of[[Y,-1.665],[-.904,.904],[1.666,N]])V(xe(23,O=>{let z=De(b,U,O);return[L(z,h,.001),L(z,h-.006,_),L(z,h-x,_),L(z,h-x-.008,.001)]}),y)};o?(be(.459,.286,m,.018),be(.475,.039,tt,.025),be(.516,.013,m,.016),be(.352,.011,At,.026),be(.165,.035,rt,.021)):a?(be(.505,.04,f,.014),be(.467,.011,tt,.012)):be(.494,.036,rt,.016);for(let h of[-1.823,1.849]){let x=L(h,.571,.004);T(x,.008,.02,.072,tt),T(En(x,[k*.005,0,0]),.007,.013,.063,[h<0?14912035:14292250,.63,-.61])}for(let h of[-1.823,1.849])for(let y=-3;y<=3;y++){let _=h+y*.014;G([L(_,.571-.009,.016),L(_,.571+.009,.016)],.0022,h<0?[16757547,.33,-.82]:[16732467,.4,.71],3)}G(xe(12,h=>L(De(1.604,2.225,h),.555+.004*lt(dt*h),.002)),.0028,tt,4),G(xe(12,h=>L(De(-2.195,-1.67,h),.38+.022*h,.002)),.0028,rt,4),V(xe(10,h=>{let x=De(1.668,2.223,h),y=k*(W(x)-.025);return[he(y,.137,x),he(y-.017*k,.115,x),he(k*.671,.126,x)]}),rt),V(xe(17,h=>{let x=De(-2.09,-1.01,h),y=W(x)*(.331+.144*h);return[-.024,0,.027].map(_=>he(k*(y+_),$(x)-.003-.006*h+(.011-Pt(_)*.41)*lt(dt*h),x))}),u),G(xe(12,h=>he(k*W(-2.043)*.589*h,$(-2.043)-.012*h*h+.002,-2.043)),.003,rt,4),G(xe(17,h=>{let x=De(-2.03,-.906,h);return he(k*W(x)*.59,$(x)-.011,x)}),.003,rt,4)}for(let k of[Y,N]){let oe=we(k).slice(0,9);oe.unshift(...oe.slice(1).reverse().map(([L,Q])=>[-L,Q]));let _e=xe(5,L=>oe.map(([Q,ne])=>he(Q*(1-L*.014),De(ne,.133,L),k)));V(_e,o?(L,Q)=>Q>=.65?m:u:u),V([_e[5],_e[5].map(([L,Q,ne])=>[L,.103,ne])],tt);for(let L of[-1,1]){let Q=we(k).slice(8),ne=Q[0][0],ie=Q[0][1];V(Q.map(([be,h])=>[he(L*be,h,k),he(L*ne*(1-.014*(ie-h)/(ie-.133)),h,k)]),o?(be,h)=>h>.49?m:u:u);let de=L*(W(k)-.018),re=k>0?.16:.186;V([[[de,.14,k-Math.sign(k)*re],[de,.103,k-Math.sign(k)*re]],[he(de,.14,k),he(de,.103,k)]],o?m:u)}}B(1,1,(k,oe)=>[De(-.754,.754,k),.142,De(Y+.14,N-.14,oe)],xt);let ue=o?[[0,-.98,.797,.781],[.19,-.51,1.117,.687],[.315,-.206,1.302,.616],[.347,-.109,1.333,.613],[.54,.707,1.351,.631],[.629,1.073,1.34,.637],[.666,1.178,1.306,.645],[.932,1.945,.978,.739],[1,2.081,.896,.772]]:a?[[0,-1.001,.839,.748],[.14,-.643,1.193,.668],[.301,-.309,1.413,.642],[.406,-.024,1.455,.643],[.598,.67,1.45,.658],[.705,.978,1.403,.67],[.872,1.391,1.139,.706],[1,1.625,.913,.754]]:[[0,-1.286,.734,.755],[.119,-.942,1.004,.703],[.312,-.287,1.299,.627],[.451,.134,1.367,.632],[.592,.878,1.373,.641],[.723,1.506,1.353,.663],[.788,1.731,1.302,.683],[.881,2.021,1.152,.725],[1,2.206,.898,.771]];function ae(k,oe,_e,L=0){let Q=fn(ue,1,k),ne=fn(ue,2,k),ie=fn(ue,3,k),de=nn(oe/.76),re=nn((oe-.76)/.24),be=Q+St(oe,2.5)*(o?.122-.253*k:.203-.437*k),h=De($(be),K(be),.62)-.016,x=ie*de,y=ne-(o?.022:.042)*de*de;if(oe>.76){let _=W(be)*.908;x=ie+(_-ie)*St(re,o?.96:.75),y=De(y,h,re*re*.57+re*.43)}return[_e*(x+L*oe),y+L*(1-.58*re),be]}for(let k of[-1,1]){let oe=function(b,U,O,z){for(let X of[!0,!1])B(14,12,(ce,fe)=>{let se=ce*(X?.75:.728),ge=ce**11,te=X?0:.012;return ae(De(b+O*ce*ce+te+.019*ge,U+z*ce*ce-te-.022*ge,fe),se,k,X?.006:.011)},X?v:p)},_e=function(b,U,O){let z=O?0:.01,X=O?0:.008;B(21,8,(ce,fe)=>{let se=.8+X,ge=.985-X,te=b+z+(b<.33?.073*St(1-fe,3):.007*(1-fe)),Z=U-z-(U>.65?.087*St(1-fe,2):.005*fe),ee=De(te,Z,ce),me=De(se,ge,fe);return me+=St(1-ce,11)*.015*(.58-fe)+St(ce,11)*.023*(.46-fe),ae(ee,me,k,O?.006:.012)},O?xt:p)};B(40,24,(b,U)=>ae(b,U,k),u),oe(.026,o?.324:.329,.02,-.006),oe(l?.758:o?.639:.718,.958,.019,-.034);let L=o?.549:a?.45:.541,Q=o?.837:a?.866:.815;_e(.082,Q,!0),_e(.083,L,!1),_e(L,Q,!1),a&&G(xe(9,b=>ae(.789,.8+b*.184,k,.011)),.012,rt,4);for(let b of xe(6,U=>De(l?.79:o?.681:.763,.913,U)))G(xe(9,U=>ae(b+.004*U*U,U*.683,k,.014)),.0013,[7032899,.24],3);G(xe(23,b=>ae(De(.085,Q,b),.99,k,.005)),o?.014:.009,rt),G(xe(15,b=>ae(De(.075,.324,b),.764,k,.004)),.009,o?tt:u);let ne=l?.758:o?.639:.718;for(let[b,U]of[[.055,.308],[ne+.041,.898]])G(xe(14,O=>ae(De(b,U,O),.746,k,.011)),.007,v,4),G(xe(14,O=>ae(De(b,U,O),.755,k,.014)),.0025,o?g:w,4);G(xe(29,b=>ae(De(.222,ne+.114,b),.762,k,.012)),.0075,rt,5),G(xe(29,b=>ae(De(.222,ne+.114,b),.76,k,.015)),.004,o?g:f,4),G(xe(18,b=>ae(De(.103,Q-.023,b),.989,k,.014)),.0036,o?g:At,4),G(xe(12,b=>ae(L,.802+b*.181,k,.012)),.004,I,4),B(14,1,(b,U)=>ae(.052+.018*b*b+.013*U,.68*b,k,.013),rt);let ie=(b,U,O)=>ae(b+.019*U*U,Pt(U),U<0?-1:1,O),de=k===1?.078:-.572,re=ie(.054,de,.017);T(re,.016,.012,.014,v,6),G([re,ie(.058,de+.116,.021),ie(.066,de+.291,.026)],.007,v,5),G(xe(12,b=>ie(.059+.014*b+.004*lt(b*dt),de+.028+.541*b,.021)),.009,rt,5),G(xe(10,b=>ie(.062+.014*b,de+.068+.449*b,.026)),.0038,At,4);let be=k*(a?.996:.977),h=a?1.001:.974,x=l?-.791:-.603,y=ae(.132,.962,k,.011);G([y,[k*.881,h-.057,x+.025],[be-.06*k,h-.018,x]],.025,v,7),T(y,.031,.038,.068,rt,8);let _=(b,U,O=0)=>xe(20,z=>{let X=yt(gt*z),ce=lt(gt*z),fe=se=>Math.sign(se)*St(Pt(se),o?.6:.79);return[be+.118*b*fe(X),h+.061*b*fe(ce)+O+.01*X*k,x+U+.022*X*k]});V([_(.06,-.094),_(.46,-.082),_(.83,-.051),_(.992,-.008),_(1,.032)],o?m:f),V([_(1,.028),_(1,.044),_(.916,.051),_(.85,.046)],v),V([_(.85,.046),_(.55,.055),_(.001,.062)],[6519434,1.63]),o||G(xe(7,b=>[be+De(-.07,.07,b),h-.019,x-.091+.04*(b-.5)*(b-.5)]),.0047,At,4)}if(!a){for(let k of[-1,1]){let oe=l?.832:.884;B(10,2,(_e,L)=>ae(oe+.04*L,.219*_e,k,.014),tt),B(27,3,(_e,L)=>ae(oe+.007+.026*L,.195*_e,k,.019+.0015*(Math.round(_e*27)%2)),(_e,L)=>[Math.round(_e*27)%2?16724258:8918553,.2,2.5])}G(xe(10,k=>ae(.94-.049*k-.024*k*k,.631*k,1,.025)),.008,tt,4),G(xe(9,k=>ae(.926-.041*k*k-.013*k,.189+.485*k,1,.024)),.006,rt,4)}if(!l)for(let k of[-1,1])G(xe(18,oe=>{let _e=De(a?1.608:1.925,2.222,oe);return he(k*(.728+.024*oe),$(_e)-.006,_e)}),.004,tt,4);a||T(ae(.939,.009,1,.025),.026,.018,.018,rt,7);function Me(k,oe,_e,L,Q,ne,ie=0){V(xe(24,de=>{let re=De(-k,k,de),be=re*re/(k*k),h=oe+.026*be,x=_e+ie*be;return[[re,h,x-L],[re,h+.033,x-L+.035],[re,h+.036+Q,x],[re,h+Q,x],[re,h,x-L]]}),ne)}if(s===2){let k=l?1.531:1.355;for(let oe of[-1,1]){V(xe(5,ne=>{let ie=oe*(.45+.083*ne),de=De(l?1.272:.877,k+.022,ne),re=(l?1.64:1.917)+(l?.437:.243)*ne;return[[ie-.018,de,re-.08],[ie-.018,de,re+.08],[ie+.018,de,re+.08],[ie+.018,de,re-.08],[ie-.018,de,re-.08]]}),A);let _e=.965*oe,L=[[_e,k-.04,1.97],[_e,k+.072,1.938],[_e,k+.137,2.343],[_e,k-.047,2.358],[_e,k-.093,2.26],[_e,k-.04,1.97]],Q=L.map(([ne,ie,de])=>[ne+.018*oe,ie,de]);V([L,Q],M),V([L,L.map(()=>[_e,k,2.16])],A),V([Q,Q.map(()=>[_e+.018*oe,k,2.16])],A),V([Q.slice(1,3),Q.slice(1,3).map(([ne,ie,de])=>[ne+.005*oe,ie-.029,de])],M)}Me(.97,k,2.325,.32,.052,A,-.038),Me(.939,k+.087,2.329,.052,.009,M,-.038)}else if(s===0&&l){Me(.737,1.33,2.041,.447,.012,f,-.042),Me(.72,1.317,2.037,.158,.011,A,-.042);for(let k of[-1,1])V(xe(9,oe=>{let _e=k*(.593+.087*oe),L=1.244+oe*.117,Q=1.696+.08*oe;return[[_e-.019,L,Q-.104],[_e-.022,L,Q+.141],[_e+.022,L,Q+.141],[_e+.016,L,Q-.104],[_e-.019,L,Q-.104]]}),f)}else if(s===0&&a){for(let k of[-1,1])V(xe(16,oe=>{let _e=k*(.688+.072*oe),L=.878+.535*oe,Q=1.922+.13*oe,ne=.265-.127*lt(oe*dt*.63);return[[_e-.032,L,Q-ne],[_e-.043,L,Q+.127],[_e-.028,L,Q+.144],[_e+.031,L,Q+.144],[_e+.043,L,Q+.126],[_e+.043,L,Q-ne],[_e+.005,L,Q-ne-.025],[_e-.032,L,Q-ne]]}),f);Me(.796,1.358,2.214,.328,.032,f,-.024),Me(.733,1.327,2.216,.108,.027,A,-.02),Me(.702,.941,2.194,.213,.031,f,-.035)}else s===0&&(Me(.876,.903,2.325,.258,.052,m,-.054),Me(.874,.963,2.331,.079,.017,tt,-.06));let Pe=(k,oe,_e,L)=>ve(k,_e?N:Y,oe)+(_e?1:-1)*L;function Te(k,oe,_e,L,Q,ne,ie,de=!0,re=0,be=0){let h=_e>.29?10:6,x=L>.086?6:4;B(h,x,(y,_)=>{let b=2*_-1,U=L*(b*(1.46-.46*b*b)),O=(2*y-1)*(_e-Q+Ai(Kt(0,Q*Q-St(Kt(0,Pt(U)-L+Q),2)))),z=k+O*(1+U*re),X=oe+U+O*be;return[z,X,Pe(z,X,de,ne)]},ie)}let Ne=[[6161680,14947093,16743500,.96],[6435072,16746247,16768105,-.86],[3622744,11057090,15595263,-.65],[6836520,15579979,16773029,-.97],[1847358,10205897,15595519,-1.1],[3605770,10096661,16726045,.79]];function Re(k,oe,_e,L,Q,ne,ie=8,de=!0,re=0){let[be,h,x,y]=Ne[ne];B(2*ie,6,(_,b)=>{let U=k+(_*2-1)*_e*(1-.072*St(2*b-1,6)),O=oe+L*(b*2-1)+re*(U-k),z=Math.round(2*ie*_)%2,X=Pt(b-.5);return[U,O,Pe(U,O,de,Q+.0032*z+.003*(.5-X))]},(_,b)=>{let U=Math.round(2*ie*_)%2,O=Math.round(6*b);return!O||O===6?[be,.56]:O===3&&U?[x,.37,y]:O===5?[h,.37,y*.62]:[h,.55,y*(U?.94:.56)]})}function Fe(k,oe,_e,L,Q=!1){let ne=(ie,de)=>xe(20,re=>{let be=k+yt(gt*re)*_e*ie,h=oe+lt(gt*re)*_e*ie;return[be,h,Pe(be,h,!1,L+de)]});V([ne(1,0),ne(.966,.006),ne(.877,.007)],v),V([ne(.877,.007),ne(.763,.011),ne(.588,.005)],(ie,de)=>[de===1?4405805:Q?16765284:13162460,.85]),V([ne(.588,.005),ne(.525,.008),ne(.308,.013),ne(.001,.015)],(ie,de)=>[Q?de<.33?13270300:16771454:de<.33?7837875:15924479,.72,-.53-.8*de]);for(let ie=0;ie<14;ie++){let de=ie/14*gt;V([[.61,.88],[.61,.88]].map((re,be)=>re.map(h=>{let x=k+_e*h*yt(de+be*.095),y=oe+_e*h*lt(de+be*.095);return[x,y,Pe(x,y,!1,L+.013)]})),[Q?16761670:12242650,.94,-.85])}}function Ve(k,oe,_e,L,Q,ne,ie,de=!1){Te(0,k,oe+.023,_e+.015,.034,L-.009,rt,!1,ie),Te(0,k,oe+.015,_e+.009,.028,L-.005,w,!1,ie),Te(0,k,oe+.008,_e+.003,.023,L,xt,!1,ie);for(let h of[-1,1])V(xe(6,x=>{let y=2*_e*(x-.5),_=h*(oe+.014-.008*St(2*x-1,8))*(1+y*ie);return[[_,k+y,Pe(_,k+y,!1,L-.004)],[_*.974,k+y,Pe(_*.974,k+y,!1,.002)]]}),v),V(xe(14,x=>{let y=(2*x-1)*oe*(1+h*_e*ie),_=k+h*(_e+.009);return[[y,_,Pe(y,_,!1,L-.005)],[y,_,Pe(y,_,!1,.002)]]}),rt);let re=(h,x,y)=>{let _=oe*h*(1+x*_e*ie),b=k+_e*x;return[_,b,Pe(_,b,!1,L+y)]};for(let h=1;h<=ne;h++){let x=2*h/(ne+1)-1;V(xe(14,y=>[re(y*1.972-.986,x-.059,.005),re(y*1.972-.986,x,.011),re(y*1.972-.986,x+.028,.011)]),de?I:w),de||G(xe(10,y=>re(y*1.956-.978,x+.03,.013)),.0018,At,3)}let be=de?Q+Math.ceil(Q*_e/oe):Q;for(let h=-be;h<=be;h++)if(de)for(let x of[-1,1]){let y=h/Q,_=_e/oe,b=x*_,U=Kt(-1,(-.98-x*y)/_),O=mi(1,(.98-x*y)/_);O<=U||V(xe(4,z=>{let X=De(U,O,z);return[re(y+X*b-.004,X,.013),re(y+X*b+.004,X,.014)]}),x<0?w:At)}else{let x=h/(Q+.382);V(xe(3,y=>[re(x-.009,y*1.95-.97,.003),re(x+.009,y*1.95-.97,.004)]),At)}}function j(k,oe,_e,L){let Q={H:["06","28","35"],1:["317","68"],6:["206853"],X:["08","26"],2:["025368"],0:["02860"],F:["602","34"],8:["02860","35"]},ne=o?"H16":a?"X20":"F18";for(let ie=0;ie<3;ie++)for(let de of Q[ne[ie]])for(let re=1;re<de.length;re++){let be=(y,_)=>{let b=.5*(1-Math.floor(y/3)),U=k+_e*((ie-1)*.94+.35*(y%3-1)+.21*b),O=oe+_e*b;return[U,O,Pe(U,O,!0,L+_)]},h=de[re-1],x=de[re];G([be(h,0),be(x,0)],.0049,xt,4),G([be(h,.004),be(x,.004)],.0038,[13949403,1.13,-.84],5)}}function He(k,oe,_e){V(k.map(([L,Q,ne])=>xe(28,ie=>{let de=De(-ne,ne,ie);return[de,L,Pe(de,L,oe,Q)]})),_e)}let ke=o?m:u,Ge=(k,oe,_e)=>{He(k,oe,_e);for(let L of[-1,1])V(k.map(([Q,ne,ie])=>xe(9,de=>{let re=de*dt*.5,x=(oe?N:Y)-(oe?1:-1)*.179,y=Pe(ie,Q,oe,ne),_=W(x)+(o?.006:0)-.034*Dn(.566,.249,Q),b=De(ie,_,lt(re))+Kt(0,ne)*.28*lt(2*re);return[L*b,Q,De(y,x,1-yt(re))]})),_e)};Ge([[.587,-.003,.821],[.565,.016,.823],[.53,.042,.826],[.479,.049,.831],[.31,.047,.819],[.27,.045,.812],[.242,.042,.811],[.233,.058,.809],[.201,.061,.799],[.17,.022,.781],[.148,-.019,.762]],!0,ke);for(let k of[-1,1])Te(k*.661,.27,.108,.015,.013,.053,tt),Te(k*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);He([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,rt),He([[.173,.068,.769],[.156,.07,.759]],!0,tt);for(let k=-2;k<=2;k++){let oe=k*.156;V([[[oe-.008,.184,2.289],[oe-.008,.115,2.311],[oe-.008,.113,2.203]],[[oe+.008,.184,2.289],[oe+.008,.115,2.311],[oe+.008,.113,2.203]]],rt)}if(r){He([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,A),He([[.117,.211,.904],[.097,.208,.913]],!1,M),He([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,A),He([[.096,.139,.904],[.078,.143,.906]],!0,M);for(let k of[-1,1]){V(xe(12,L=>{let Q=De(-.922,.92,L),ne=.958+.043*St(L,6);return[[k*.857,.167,Q],[k*ne,.125,Q],[k*ne,.072,Q],[k*.858,.074,Q]]}),A),V(xe(12,L=>{let Q=De(-.922,.92,L),ne=.961+.043*St(L,6);return[[k*ne,.108,Q],[k*ne,.079,Q]]}),M);let oe=[[.878,.109,-2.238],[.91,.204,-2.066],[.889,.091,-1.97],[.878,.109,-2.238]],_e=[-.011,.011].map(L=>oe.map(([Q,ne,ie])=>[k*(Q+L),ne,ie]));V(_e,A);for(let L of _e)V([L,L.map(()=>[k*.895,.13,-2.09])],rt);V([[[k*.796,.092,-2.31],[k*.92,.092,-2.26],[k*.92,.092,-1.93]],[[k*.796,.117,-2.31],[k*.92,.117,-2.26],[k*.92,.117,-1.93]]],A);for(let L of[-.922,.92]){let Q=L<0?.958:1.001;V([[[k*.857,.167,L],[k*Q,.125,L]],[[k*.858,.074,L],[k*Q,.072,L]]],A)}for(let L=0;L<3;L++){let Q=k*(.083+L*.143);V([[[Q,.178,2.342],[Q,.059,2.416],[Q,.063,2.127]],[[Q+.022,.178,2.342],[Q+.022,.059,2.416],[Q+.022,.063,2.127]]],I)}}}He([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,ke),He([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,rt),Ve(.269,o?.42:.436,.096,.078,o?7:15,4,-.69,!o),Te(0,.361,.374,.153,.044,.059,A,!0,.29),Te(0,.361,.347,.137,.042,.066,rt,!0,.24),Te(0,.363,.276,.084,.008,.076,xt),Te(0,.452,.277,.006,.004,.079,At);for(let k of[-1,1]){let oe=(_e,L,Q,ne,ie,de)=>{let re=(h,x)=>[_e+h*Q,L+x*ne],be=[re(-1,-1),re(-1,1),re(1,1),re(1,-1),re(-1,-1)];V([-.006,de].map(h=>be.map(([x,y])=>[x,y,Pe(x,y,ie,h)])),v)};k===1&&(oe(0,.407,.278,.079,!1,.095),oe(0,.363,.268,.079,!0,.076)),o&&(oe(k*.596,.541,.191,.043,!1,.064),oe(k*.59,.283,.122,.063,!1,.079)),Te(k*.151,.47,.052,.012,.007,.068,w),Te(k*.151,.465,.042,.004,.003,.075,[16773574,.37,-.77]),Re(k*.661,.27,.088,.01,.062,5,7)}Te(0,.407,.283,.083,.011,.094,A,!1),Te(0,.407,.274,.081,.008,.097,w,!1),Te(0,.407,.265,.076,.007,.099,v,!1);function Oe(k,oe){for(let _e of[-1,1]){let L=(Q,ne,ie)=>[Q,k+ne,Pe(Q,k+ne,!1,oe+ie)];V(xe(5,Q=>{let ne=_e*.05*Q;return[L(ne,.003+.022*Q,.002),L(ne,-.008+.025*Q,.006),L(ne,-.026+.033*Q,.001)]}),[13819365,1.36,-.83])}}let Qe=(k,oe,_e,L,Q,ne,ie,de=0)=>{V(xe(12,re=>{let be=k+De(-L,L,re),h=oe-mi(.018,Q*.19)*St(re*2-1,8),x=_e+.009*St(re*2-1,8);return[[be,h-Q,x],[be,h+Q-.011,x],[be,h+Q,x+.014],[be,h+Q-de,x+ne],[be,h-Q,x+ne],[be,h-Q,x]]}),ie);for(let re of[k-L,k+L])V([[[re,oe-Q,_e+.008],[re,oe+Q-.021,_e+.008]],[[re,oe-Q,_e+ne],[re,oe+Q-.018-de,_e+ne]]],ie)};if(o){Ge([[.53,.003,.804],[.519,.034,.818],[.466,.057,.822],[.311,.055,.824],[.156,.032,.796],[.135,-.028,.778]],!1,m),Ge([[.494,.061,.824],[.456,.061,.827]],!1,tt),Ge([[.502,.053,.829],[.464,.059,.832]],!0,tt),Te(0,.71,.854,.113,.021,.021,tt),Te(0,.71,.319,.094,.012,.027,[4334121,.81]);for(let k=-5;k<=5;k++)Te(0,.713+.015*k,.308,.0024,.001,.031,[7090480,.77]);j(0,.708,.071,.036),Ve(.544,.326,.048,.067,9,3,.32),Oe(.551,.091),G(xe(23,k=>{let oe=1.655*(k-.5);return[oe,.844,Pe(oe,.844,!0,.006)]}),.0036,g,4)}else if(a){Qe(0,.825,-1.561,.319,.126,.536,u,.094),Qe(0,.872,-1.568,.273,.057,.086,tt,.015),Qe(0,.867,-1.572,.257,.043,.061,xt);for(let k of[-.19,-.063,.063,.19])Qe(k,.866,-1.574,.006,.041,.025,At);Ve(.583,.313,.089,.037,10,3,1.14,!0),Te(0,.583,.064,.034,.026,.057,At,!1),Te(0,.583,.058,.029,.024,.062,rt,!1),Oe(.588,.071),Te(0,.828,.213,.026,.017,.024,tt),Te(0,.828,.199,.017,.011,.044,[16720914,.1,2.5]),Te(0,.717,.067,.024,.022,.022,qt),Te(0,.717,.057,.018,.016,.027,Ns),j(-.18,.657,.052,.026);for(let k=-8;k<=8;k++)Te(.022*k,.828,.009,.011,.004,.046,[16721179,.2,2.4])}else Ve(.477,.218,.038,.025,9,2,.31,!0),Oe(.505,.052),Te(0,.751,.119,.026,.018,.032,tt),Te(0,.751,.103,.01,.009,.038,At),j(-.237,.645,.057,.029),Ge([[.488,.061,.831],[.452,.062,.829]],!0,rt);for(let k of[-1,1]){if(!o){let oe=l?.412:.329;G([[k*(oe+.024),.858,Pe(oe+.024,.858,!0,.019)],[k*oe,.819,Pe(oe,.819,!0,.017)],[k*(oe-.019),.609,Pe(oe-.019,.609,!0,.018)],[k*(oe-.063),.562,Pe(oe-.063,.562,!0,.021)],[0,.562,Pe(0,.562,!0,.021)]],.0045,I,4)}if(o){let oe=k*.538,_e=(ie,de,re=0)=>{let be=2*ie-1,h=2*de-1,x=oe+be*(.179-.012*h*h),y=.756+.087*h-.009*St(be,6);return[x,y,-2.083-.022*(1-be*be)+.013*h+.004*h*h-re]},L=[[-2.111,.185,.836,.013],[-2.099,.2,.849,.014],[-2.072,.202,.856,.016],[-1.954,.199,.84,.014],[-1.791,.194,.777,.016],[-1.688,.189,.744,.018],[-1.581,.182,.722,.015]],Q=(ie,de,re,be,h)=>{let x=h*2-1;return[oe+de*x,re-be*(.57*x*x+.43*St(x,8)),ie+.021*St(x,4)]};V(L.map(ie=>xe(12,de=>Q(...ie,de))),f);for(let ie of[-1,1])V(L.map(de=>{let re=Q(...de,(ie+1)*.5),[be,h,x]=re;return[re,[be+ie*.003,h-.007,x],[be+ie*.002,h-.014,x+.001],[be+ie*.001,h-.021,x+.002]]}),f),V(L.map(de=>{let[re,be,h]=Q(...de,(ie+1)*.5);return[[re-ie*.007,be-.012,h],[re-ie*.009,be-.03,h],[re-ie*.015,.655,h-.017]]}),v),G(L.slice(1,6).map(de=>{let[re,be,h]=Q(...de,(ie+1)*.5);return[re,be-.024,h]}),.0031,w,4);V([xe(12,ie=>Q(...L[0],ie)),xe(12,ie=>_e(ie,.884)),xe(12,ie=>_e(ie,.05)),xe(12,ie=>{let[de,re,be]=_e(ie,.017);return[de,.632,be+.006]})],v);let ne=(ie,de,re)=>B(12,4,(be,h)=>_e(.5+(be-.5)*ie,.5+(h-.5)*de,re[0]),re[1]);ne(.987,.95,[.007,rt]),ne(.943,.891,[.009,w]),ne(.874,.827,[.012,g]),ne(.824,.772,[.014,v]),B(30,10,(ie,de)=>{let re=Math.round(ie*30)%2;return _e(.103+.794*ie,.14+.705*de,.017+.009*lt(ie*dt)*lt(de*dt)+.002*re)},(ie,de)=>{let re=Math.round(30*ie),be=Math.round(10*de),h=re%2,x=lt(dt*ie)*lt(dt*de);return[be===10||be===0?6583681:!h&&re%4===0?13028818:15921369,.82,-(.49+.85*x+.154*h+.117*(be%2))]});for(let ie of[.29,.616,.767])G(xe(18,de=>_e(.11+de*.78,ie,.029)),.0015,[10859204,.69,-.77],3);for(let ie of[-1,1])T(_e(.5+.454*ie,.47,.018),.005,.006,.004,At,4);Te(k*.596,.541,.198,.045,.012,.064,xt,!1),Re(k*.526,.541,.113,.031,.071,2,11,!1),Re(k*.714,.541,.053,.031,.071,1,5,!1),Te(k*.59,.283,.131,.067,.013,.079,xt,!1),Te(k*.59,.283,.118,.057,.009,.083,w,!1),Re(k*.59,.283,.11,.049,.088,3,13,!1),Te(k*.57,.712,.244,.097,.012,.034,[6558500,.59]);for(let ie of[.666,.733,.782]){let de=ie===.666;Re(k*(de?.574:.537),ie,de?.144:.183,de?.031:.021,.039,0,de?13:17),Re(k*.764,ie,.041,de?.031:.021,.039,de?0:1,4)}Re(k*.385,.666,.036,.031,.041,2,4),Te(k*.828,.718,.009,.064,.005,.034,[7541529,.5])}else if(a){Te(k*.598,.575,.242,.105,.029,.015,tt,!1,.28,k*.104),Te(k*.595,.575,.229,.094,.022,.021,w,!1,.28,k*.104),Te(k*.586,.574,.206,.085,.02,.026,Du,!1,.28,k*.104),Fe(k*.469,.565,.069,.03),Fe(k*.629,.584,.079,.03),Re(k*.769,.596,.045,.079,.035,1,7,!1,k*.13),Te(k*.651,.269,.161,.14,.086,.063,f,!1),Fe(k*.651,.269,.131,.074,!0);for(let oe=-1;oe<=1;oe++)G(xe(9,_e=>{let L=.269+oe*.036,Q=k*.651+(_e-.5)*.227;return[Q,L,Pe(Q,L,!1,.092)]}),.0028,w,4);Te(k*.607,.707,.263,.139,.032,.017,tt,!0,.23,k*.053),Te(k*.607,.707,.253,.126,.023,.026,[7866393,.6],!0,.23,k*.053);for(let oe=0;oe<3;oe++){let _e=k*(.455+.154*oe),L=.711+.009*(oe-1);Re(_e,L+.057,.073,.049,.034,oe===0?2:oe===1?1:0,8,!0,k*.053),Re(_e,L-.049,.072,.046,.034,0,8,!0,k*.053),Te(_e,L-.051,.059,.005,.003,.046,[16731178,.42,1.03])}for(let oe=0;oe<3;oe++){let _e=-1.543+.096*oe;Qe(k*.476,$(_e)-.018,_e,.097,.021,.053,I,.008)}}else{Te(k*.538,.459,.239,.081,.071,.014,tt,!1,.41,k*.157),Te(k*.538,.459,.226,.071,.063,.021,g,!1,.41,k*.157),Te(k*.503,.451,.18,.065,.055,.026,Du,!1,.4,k*.157),Fe(k*.427,.441,.055,.033),Fe(k*.574,.474,.06,.033),Re(k*.704,.483,.031,.044,.038,1,5,!1,.14*k),Te(k*.607,.259,.117,.056,.046,.062,xt,!1);for(let oe=-1;oe<=1;oe++)Te(k*.607,.259+.023*oe,.088,.005,.004,.071,At,!1);Te(k*.633,.712,.202,.149,.068,.017,tt,!0,.25,k*.08),Te(k*.633,.712,.193,.138,.059,.026,[7210521,.51],!0,.25,k*.08),Re(k*.633,.775,.168,.052,.032,0,16,!0,k*.087),Re(k*.565,.698,.093,.023,.035,2,9,!0,k*.087),Re(k*.739,.706,.064,.024,.036,1,6,!0,k*.087),Re(k*.63,.635,.149,.032,.036,0,14,!0,k*.087)}}for(let k=0;k<(l?2:1);k++){let oe=a?.556:-.593+.124*k,_e=a?.073:l?.052:.056,L=(ne,ie)=>xe(26,de=>[oe+_e*ne*yt(de*gt),.149+_e*ne*lt(de*gt),ie+.018*lt(de*gt)]),Q=r?2.413:2.344;V([L(1.38,2.118),L(1.27,Q-.09),L(1.01,Q-.067)],w),V([L(1.012,Q-.068),L(1.02,Q-.028),L(1.014,Q-.009)],r?[4275554,1.19]:At),V([L(1.017,Q-.009),L(.98,Q),L(.912,Q+.002),L(.869,Q-.004)],qt),V([L(.869,Q-.004),L(.833,Q-.019),L(.812,Q-.051),L(.002,Q-.053)],v),V([L(.801,Q-.013),L(.002,Q-.013)],xt)}let je=[],J=k=>go(d,k,n,i);for(let k of[-1,1]){let oe=J(k);for(let _e of[E,S]){let L=_e===E?oe:oe.clone();L.position.set(k*(_e===E?.796:.81),C,_e),L.rotation.order="YXZ",c.add(L),je.push(L),xo({surface:B,strip:V,pipe:G,ellipse:T},k,L.position.x,C,_e,n,i)}}if(c.add(R()),l){let k=c.children.at(-1).geometry,oe=k.attributes.position;for(let _e=0;_e<oe.count;_e++)oe.setZ(_e,P(oe.getZ(_e)));k.computeVertexNormals();for(let _e of je)_e.position.z=P(_e.position.z)}let D=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0085":a?"NP 0207":"NP 0018"),Ae=k=>oi(512,142,(oe,_e,L)=>{oe.fillStyle=k?"#edf0e9":"#f9ae19",oe.fillRect(0,0,_e,L),oe.fillStyle="#121317",oe.font="bold 122px Arial, sans-serif",oe.textAlign="center",oe.textBaseline="middle",oe.fillText(D,256,79,469);for(let Q of[11,501])for(let ne of[12,130])oe.beginPath(),oe.arc(Q,ne,4,0,gt),oe.fill()}),Se=Ae(!1),Ee=Ae(!0);Ee.colorSpace=Qt;let Ue=new Bt(new yn(.516,.143),new vn({map:Ee}));Ue.rotation.y=dt,Ue.position.set(0,.407,Y-.103+(l?.17:0)),c.add(Ue),Se.colorSpace=Qt;let Je=new Bt(new yn(.516,.143),new vn({map:Se}));Je.position.set(0,.363,N+.081-(l?.33:0)),c.add(Je);let Xe=oi(128,256,(k,oe,_e)=>{k.filter="blur(7px)",k.fillStyle="#000",k.fillRect(19,22,oe-38,_e-44)}),$e=new Bt(new yn(2.98,5.68),new vn({transparent:!0,map:Xe,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l&&($e.scale.y=.88),$e.position.y=.013,$e.rotation.x=-dt*.5,$e.renderOrder=-2,c.add($e);let vt=oi(128,256,(k,oe,_e)=>{for(let L of[!1,!0]){let Q=k.createRadialGradient(64,64,0,64,64,64);for(let[ne,ie]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])Q.addColorStop(ne,(L?"rgba(180,218,255,":"rgba(252,18,8,")+ie+")");k.fillStyle=Q,k.fillRect(0,0,oe,_e/2),k.translate(0,_e/2)}});vt.colorSpace=Qt;let ze=new vn({transparent:!0,blending:Kn,map:vt,depthWrite:!1,vertexColors:!0}),st=ze.clone();function ft(k,oe,_e,L,Q,ne,ie){let de=new gn,re=[],be=[],h=[];for(let _ of[-1,1])for(let b of[!1,!0]){let U=re.length/3;for(let O=0;O<4;O++){let z=O%2,X=O>>1,ce=_*(b?.539:.584)+k*(z-.5)*(b&&!ne?-1:1),fe=oe*(X-.5),se=0;b&&ne?fe+=2*Q+.32:b?(fe=fe*.78+(o?.742:a?.575:.467)-L,se=Y-.045-Q+(l?.17:o?.114:0)):l&&(se=-.33),re.push(ce,fe,se),be.push(z,(b?0:.5)+X*.5)}h.push(U,U+1,U+2,U+2,U+1,U+3)}de.setIndex(h),de.setAttribute("position",new hn(re,3)),de.setAttribute("uv",new hn(be,2));let x=new cn(new Float32Array(16*4).fill(1),4);de.setAttribute("color",x);let y=new Bt(de,_e);return y.position.set(0,L,Q),y.rotation.x=ne,y.renderOrder=ie,c.add(y),(_,b)=>{if(!(x.getW(0)===Math.fround(_)&&x.getW(4)===Math.fround(b))){for(let U=0;U<16;U++)x.setW(U,U&4?b:_);x.needsUpdate=!0}}}let ct=ft(.86,.55,ze,.71,N+.079,0,2),nt=ft(.9,3.7,st,.017,2.68,-dt/2,1);return c.userData.update=({speed:k=0,brake:oe=0,steer:_e=0,rain:L=!1,night:Q=!0,dt:ne=.016,s:ie,period:de=40})=>{d.uniforms.stop.value=oe,d.uniforms.dark.value=Q?1:0,d.uniforms.wet.value=L?1:0;let re=(ie??0)%de,be=re>de*.5?re-de:re;d.uniforms.lamp.value.set(-2.15,5.7,be).normalize().applyQuaternion(c.quaternion),d.uniforms.power.value=Q?ie===void 0?.55:Math.exp(-be*be*.007):0,d.uniforms.progress.value=ie??0,ct((Q?.57:.16)+oe*.65,Q?.65:.11),nt(L?(Q?.6:.22)+oe*.35:(Q?.18:.04)+oe*.22,L?Q?.46:.12:Q?.09:.015);for(let h of je)h.rotation.x=(h.rotation.x-ne*k/(3.6*C))%gt,h.position.z<0&&(h.rotation.y=-.35*_e)},c.userData.update({}),c}function Sp(n,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===8,a=new Gn,l=mo(+t,s!==1,n),c=[e?.paint??(o?432011:16738334),o?1.12:.96,5],d=[c[0],c[1],6],u=[1120037,.5],p=[1580587,.64],g=[o?16038980:16728342,.72],v=h=>h-Math.sign(h)*((o?.072:.044)*nn(Pt(h)/.89)+(o?h>0?.168:.119:h>0?.073:.022)*nn((Pt(h)-1.68)/(h>0?.55:.535))),{surface:w,pipe:m,strip:f,ellipse:A,mesh:I}=Us(l),M=-1.285,P=1.285,B=.338,G=.375,V=-2.215,T=2.23,R=o?[[V,.842,.515,.498],[-2.01,.878,.569,.569],[-1.52,.91,.728,.758],[-1.285,.923,.757,.79],[-.88,.88,.777,.788],[.045,.859,.789,.792],[.78,.934,.827,.861],[1.285,.956,.84,.889],[1.766,.926,.856,.893],[T,.865,.867,.855]]:[[V,.785,.529,.52],[-2.062,.854,.573,.581],[-1.713,.906,.662,.706],[-1.287,.942,.737,.793],[-.976,.91,.762,.762],[-.324,.858,.775,.712],[.217,.864,.765,.739],[.852,.935,.809,.849],[1.294,.979,.855,.929],[1.671,.956,.872,.903],[2.025,.905,.859,.858],[T,.848,.821,.806]],E=h=>fn(R,1,h),S=h=>fn(R,2,h),C=h=>fn(R,3,h);function F(h,x,y){let _=St(Pt(h)/.932,o?6:3);return x+Dn(-1.73,V,x)*(_*(o?.078:.232)+.021*St((y-.39)/.29,2))-Dn(1.74,T,x)*(_*(o?.061:.19)+.019*St((y-.51)/.38,2))}function Y(h,x,y){return[h,x,F(h,y,x)]}let N=[1055015,1.18,7],q=[7964313,.86],W=[3621974,.56],$=[14607596,1.1],K=h=>Math.sign(h)*Pt(h)**.72;function ve(h,x,y,_=W){for(let b of[-1,1])for(let U=1;U<x+y;U++){let O=Kt(0,(U-x)/y),z=mi(1,U/y);f(xe(3,X=>{let ce=De(O,z,X),fe=(U-y*ce)/x;return[-.048,.048].map(se=>h(nn((b>0?fe:1-fe)+se/x),ce,b>0?.001:.0025))}),_)}}function he(h,x,y,_=16){f(h.map(([b,U])=>xe(_,O=>x(b*yt(gt*O),b*lt(gt*O),U))),y)}function we(h){let x=E(h),y=S(h),_=C(h),b=Pt(Pt(h)-P),U=1-Dn(.38,.55,b),O=b<G?B+Ai(Kt(0,G*G-b*b)):.133,z=_-.05,X=Kt(O,z-.22),ce=(1-U)*.043,fe=o?.014:.038;return[[0,y],[x*.36,y-.004],[x*.6,y-.013],[x*.74,De(y,_,o?.13:.51)-.011],[x*.85,De(y,_,.85)],[x*.92,_],[x*.966,_-fe*.34],[x*.987,_-fe],[x*.996,z],[x,De(z,X,.33)],[x,De(z,X,.75)],[x-.002,X],[x-ce*.43,De(X,O,.33)],[x-ce,De(X,O,.73)],[x-ce*.7,De(X,O,.84)],[x-.012,De(X,O,.92)],[x-.024,O]]}let le=[...xe(8,h=>De(V,M-G-.002,h)),...xe(26,h=>M-G*yt(h*dt)),...xe(19,h=>De(M+G+.002,P-G-.002,h)),...xe(26,h=>P-G*yt(h*dt)),...xe(9,h=>De(P+G+.002,T,h))];for(let h of[-1,1]){let x=le.map(te=>we(te).map(([Z,ee])=>Y(h*Z,ee,te)));f(x,c);for(let te of[M,P]){let Z=xe(26,ee=>{let me=te-G*yt(ee*dt),Be=B+G*lt(ee*dt);return[h*(E(me)-.024),Be,me]});f([Z,Z.map(([ee,me,Be])=>[h*.69,me,Be])],tt);for(let ee of[0,26]){let[me,Be,Ye]=Z[ee];f([[[me,Be,Ye],[h*.69,Be,Ye]],[[me,.118,Ye],[h*.69,.118,Ye]]],rt)}f([Z,Z.map(([ee,me,Be],Ye)=>[h*(E(Be)-.003),me+.015*lt(Ye*dt/26),Be-.015*yt(Ye*dt/26)])],c),f([Z.map(([ee,me,Be])=>[h*.7,me,Be]),Z.map(([ee,me,Be])=>[h*.7,.136,Be])],xt)}let y=xe(9,te=>{let Z=De(-.906,.906,te),ee=h*(E(Z)-.015);return[[ee-h*.03,.205,Z],[ee+.014*h,.167,Z],[ee+.033*h,.135,Z],[ee+.02*h,.108,Z],[ee-.02*h,.11,Z]]});f(y,c),f([y.map(te=>te[3]),y.map(te=>[te[3][0],.098,te[3][2]])],rt);for(let te of[0,9]){let Z=y[te];f([Z,Z.map(([ee,me,Be])=>[h*.817,me,Be])],rt)}let _=(te,Z,ee=0)=>{let me=we(te).slice(8),Be=0;for(;Be<me.length-2&&Z<me[Be+1][1];)Be++;let Ye=me[Be],ht=me[Be+1];return Y(h*(De(Ye[0],ht[0],nn((Ye[1]-Z)/Kt(1e-4,Ye[1]-ht[1])))+ee),Z,te)},b=o?-.84:-.559,U=o?.246:.697,O=te=>_(b+.033*(1-te)**5,De(.295,o?.763:.702,te),.005),z=te=>_(U+.026*lt(te*dt),De(.321,o?.762:.774,te),.005);m([...xe(8,te=>O(1-te)),_(b+.059,.26,.006),...xe(20,te=>_(De(b+.112,U-.079,te),.236,.006)),_(U-.018,.264,.006),...xe(9,z)],.0044,xt,5),m(xe(14,te=>_(De(b+.131,U-.119,te),.225,.005)),.0028,d,4);for(let[te,Z]of[[b,O],[U,z]]){let me=we(te).slice(4,9).reverse().map(([Be,Ye])=>Y(h*(Be+.004),Ye+.002,te));m([Z(1),...me],.004,xt,4)}let X=U-.13,ce=o?.688:.659,fe=(te,Z,ee)=>_(X+.091*K(te),ce+.026*K(Z),ee);if(he([[1.14,.004],[1,.01],[.86,.012]],fe,rt),he([[.93,.01],[0,.009]],fe,xt),f(xe(9,te=>{let Z=X+.164*(te-.5),ee=.013+.01*lt(dt*te);return[_(Z,ce-.001,ee),_(Z,ce+.012,ee+.002),_(Z,ce+.017,ee-.006)]}),d),A(_(X+.114,ce-.009,.006),.006,.011,.011,q,7),m([_(X+.114,ce-.015,.014),_(X+.114,ce-.005,.014)],.0023,xt,3),h<0){let te=(Z,ee,me)=>_(1.664+.104*(o?K(Z):Z),.701+.098*(o?K(ee):ee),me);he([[1.023,.004],[.972,.006]],te,tt,24),he([[.974,.006],[.919,.007]],te,d,24)}if(o){let te=(Z,ee,me=0)=>{let Be=De(.286+.151*ee,.84-.017*ee,Z),Ye=De(.27+.058*Z,.639+.088*Z,ee),ht=.051*(1-Z)**.35;return _(Be,Ye,ht+me)};w(11,7,(Z,ee)=>te(Z,ee),xt),ve(te,12,9,[2503490,.4]);for(let Z of[0,1])f(xe(12,ee=>[te(ee,Z),te(ee,Z,.027),te(ee,Z+(Z?.15:-.21),.003),te(ee,Z+(Z?.24:-.28),-.074)]),d);f(xe(8,Z=>[te(0,Z),te(0,Z,.023),te(-.153,Z,-.011),te(-.265,Z,-.083)]),c);for(let Z of[.33,.66])f(xe(9,ee=>[te(ee,Z,.006),te(ee,Z+.03,.027),te(ee,Z+.064,.024),te(ee,Z+.082,.003)]),rt),f(xe(9,ee=>[te(ee,Z+.044,.027),te(ee,Z+.058,.026)]),q);m(xe(10,Z=>_(De(-.891,.886,Z),.752+.01*Z,.002)),.006,d)}else{let te=(Z,ee)=>_(-.877+.037*ee+.189*Z*(1-ee*.18),.606-.303*ee-.024*Z,.008+.009*(1-Z));w(5,8,te,tt),ve((Z,ee,me)=>En(te(Z,ee),[h*(me+.002),0,0]),6,10),f(xe(9,Z=>[te(0,Z),_(-.895+.046*Z,.606-.303*Z,.031),_(-.924+.044*Z,.613-.318*Z,-.008)]),d);for(let Z=1;Z<4;Z++){let ee=(me,Be,Ye)=>En(te(me,Z*.239+Be),[h*Ye,0,0]);f(xe(7,me=>[ee(me,-.035,.005),ee(me,-.026,.019),ee(me,.01,.021),ee(me,.038,.008)]),rt),f(xe(7,me=>[ee(me,-.022,.02),ee(me,-.012,.021)]),q)}m(xe(20,Z=>_(De(-.679,.765,Z),.281+.142*St(Z,3),.002)),.006,d,5)}for(let te of[-1.823,1.849]){let Z=(ee,me,Be)=>_(te+.071*K(ee),.443+.018*K(me),Be);he([[1.1,.003],[1,.013],[0,.013]],Z,tt,12),he([[.93,.012],[.88,.016],[0,.017]],Z,te<0?[13454352,.64,-.78]:[10293787,.31,-.6],12);for(let ee=-4;ee<=4;ee++)f([[-.54,.51].map(me=>Z(ee*.176,me,.018)),[-.54,.51].map(me=>Z(ee*.176+.045,me,.018))],te<0?[16757595,.47,-.91]:[15607840,.42,-.67])}m(xe(12,te=>_(De(1.604,2.225,te),.555+.004*lt(dt*te),.002)),.0028,tt,4),m(xe(12,te=>_(De(-2.195,-1.67,te),.38+.022*te,.002)),.0028,rt,4),f(xe(10,te=>{let Z=De(1.668,2.223,te),ee=h*(E(Z)-.025);return[Y(ee,.137,Z),Y(ee-.017*h,.115,Z),Y(h*.671,.126,Z)]}),rt);let se=xe(19,te=>{let Z=De(o?-1.599:-1.897,o?-1.248:-.846,te),ee=E(Z)*(.606+.04*te*te);return Y(h*ee,Qe(ee,Z)+.004,Z)});m(se,.0036,xt,4),m(se.map(te=>En(te,[.009*h,.001,0])),.0026,d,4);let ge=xe(18,te=>{let Z=De(o?1.837:1.788,T,te),ee=De(.565,.663,te);return Y(h*ee,Qe(ee,Z)+.005,Z)});m(ge,.004,tt,4)}for(let h of[V,T]){let x=we(h).slice(0,9);x.unshift(...x.slice(1).reverse().map(([_,b])=>[-_,b]));let y=xe(5,_=>x.map(([b,U])=>Y(b*(1-_*.014),De(U,.133,_),h)));f(y,c),f([y[5],y[5].map(([_,b,U])=>[_,.103,U])],tt);for(let _ of[-1,1]){let b=we(h).slice(8),U=b[0][0],O=b[0][1];f(b.map(([ce,fe])=>[Y(_*ce,fe,h),Y(_*U*(1-.014*(O-fe)/(O-.133)),fe,h)]),c);let z=_*(E(h)-.018),X=h>0?.16:.186;f([[[z,.14,h-Math.sign(h)*X],[z,.103,h-Math.sign(h)*X]],[Y(z,.14,h),Y(z,.103,h)]],c)}}w(1,1,(h,x)=>[De(-.754,.754,h),.142,De(V+.14,T-.14,x)],xt);let ue=o?[[0,-1.391,.695,.702],[.083,-1.17,.85,.669],[.258,-.787,1.086,.617],[.373,-.525,1.227,.606],[.428,-.398,1.255,.608],[.637,.122,1.251,.611],[.716,.36,1.232,.629],[.764,.454,1.211,.632],[.852,.595,1.066,.636],[1,.809,.807,.652]]:[[0,-.944,.73,.696],[.095,-.692,.875,.665],[.259,-.314,1.107,.601],[.368,-.015,1.202,.571],[.473,.244,1.229,.572],[.585,.554,1.21,.598],[.697,.921,1.126,.634],[.938,1.646,.911,.693],[1,1.862,.841,.732]];function ae(h,x,y,_=0){let b=fn(ue,1,h),U=fn(ue,2,h),O=fn(ue,3,h),z=nn(x/.76),X=nn((x-.76)/.24),ce=b+St(x,2.5)*(o?.275-.394*h:.261-.559*h),fe=De(S(ce),C(ce),.62)-.019,se=O*z,ge=U-(o?.029:.065)*z*z;if(x>.76){let te=E(ce)*.908;se=O+(te-O)*St(X,.74),ge=De(ge,fe,X*X*.57+X*.43)}if(o&&ce<-.84&&Pt(ce-M)<G&&se>.58){let te=B+Ai(Kt(0,G*G-(ce-M)**2))+.008;ge=Kt(ge,te)}return[y*(se+_*x),ge+_*(1-.58*X),ce]}function Me(h,x,y,_){let b=(z,X=0)=>ae(_+.023*z*z,Pt(z),Math.sign(z)||1,.023+X),U=ae(.045,Pt(h),Math.sign(h)||1,.024),O=b(De(x,y,.46),.017);A(U,.021,.014,.021,rt,7),m([U,En(U,[0,.011,-.01]),O],.007,rt,5),m(xe(12,z=>b(De(x,y,z))),.0054,xt,4),m(xe(9,z=>b(De(x,y,.16+z*.68),.012*lt(dt*z))),.006,u,4),m([En(O,[-.026,0,0]),En(O,[.021,0,0])],.008,W,5)}Me(-.116,-.044,.552,.069),Me(-.599,-.579,-.015,.088);for(let h of[-1,1]){let x=function(z,X,ce,fe){for(let se of[!0,!1])w(14,10,(ge,te)=>{let Z=ge*(se?.754:.723),ee=ge**11,me=se?0:.012;return ae(De(z+ce*ge*ge+me+.019*ee,X+fe*ge*ge-me-.022*ee,te),Z,h,se?.008:.014)},se?xt:N);m(xe(16,se=>ae(z+ce*se*se+.02*se**11,.75*se,h,.009)),.005,rt,5),m(xe(16,se=>ae(X+fe*se*se-.021*se**11,.75*se,h,.01)),.006,rt,5),m(xe(16,se=>ae(De(z+ce+.018,X+fe-.019,se),.753,h,.008)),.006,W,4)};if(w(36,22,(z,X)=>ae(z,X,h),c),x(.025,o?.375:.344,.016,-.008),x(o?.773:.565,.962,o?.012:.03,-.026),o){w(10,7,(X,ce)=>ae(De(.377,.666,ce),X*.78,h,.008),Ns);for(let X of[.388,.666,.744])m(xe(12,ce=>ae(X,ce*.783,h,.011)),.005,tt);let z=(X,ce)=>{let fe=.241+1.566*X,se=S(fe)-.023,ge=Kt(se,1.216-.347*X);return[h*(.607+.079*X+.15*ce),De(ge,se,St(ce,2.1)),fe]};w(20,6,z,d),f(xe(20,X=>[z(X,0),[h*(.613+.079*X),.819,.241+1.566*X]]),rt),m(xe(20,X=>z(X,.12)),.01,d),m(xe(16,X=>En(z(X,.03),[-h*.011,-.021,0])),.005,W,4),w(8,15,(X,ce)=>{let fe=De(.826,1.858,ce);return[h*X*.603,S(fe)+.008,fe]},tt);for(let X=0;X<9;X++){let ce=.849+X*.108,fe=S(ce)+.017,se=ge=>{let te=h*(.043+ge*.521);return[[te,fe,ce],[te,fe+.023,ce+.061],[te,fe+.017,ce+.072],[te,fe-.002,ce+.071]]};f(xe(4,se),X%3===2?d:At);for(let ge of[0,1])f([[se(ge)[0],se(ge)[1]],[se(ge)[3],se(ge)[2]]],rt)}f(xe(12,X=>{let ce=De(.804,1.882,X),fe=S(ce);return[[0,fe+.042,ce],[h*.031,fe+.041,ce],[h*.042,fe+.036,ce],[h*.043,fe,ce]]}),d);for(let X of[0,1])for(let ce of[.027,.581]){let fe=.891+X*.943,se=S(fe)+(ce<.1?.043:.012);A([h*ce,se,fe],.009,.005,.009,At,6)}}let y=o?.674:.827,_=(z,X,ce)=>{let fe=.077+.071*St(1-X,3),se=y-(o?.024:.082)*St(1-X,2),ge=De(.797,.986,X)+St(1-z,11)*.015*(.58-X)+St(z,11)*.023*(.46-X);return ae(De(fe,se,z),ge,h,ce)};w(22,9,(z,X)=>_(z,X,.006),xt),w(22,9,(z,X)=>_(.015+z*.966,.032+X*.924,.013),N),m(xe(26,z=>_(z,.012,.018)),.006,rt),m(xe(26,z=>_(z,.975,.017)),.009,rt),m(xe(26,z=>_(z,.995,.021)),.0035,q,4),m(xe(26,z=>ae(De(.104,y-.044,z),.777,h,.005)),.005,tt),m(xe(26,z=>ae(De(.104,y-.044,z),.763,h,.004)),.005,d);for(let z of[0,1])m(xe(9,X=>_(z,X,.011)),.008,rt,4);o||(w(1,10,(z,X)=>_(.692+.039*z+.027*X,X,.018),rt),m(xe(12,z=>_(.694+.027*z,z,.022)),.0035,W,4));for(let z=0;z<8;z++)m(xe(9,X=>ae(De(o?.806:.607,.914,z/7)+.012*X*X,X*.685,h,.016)),.0011,[3284510,.16],3);let b=o?-.948:-.538,U=o?.896:.826;A([h*.783,U-.065,b],.043,.045,.07,rt,8),m([[h*.786,U-.066,b],[h*.879,U-.049,b+.013],[h*.927,U-.026,b]],.026,tt,7);let O=(z,X,ce)=>[h*(.956+.117*K(z)),U+.06*K(X)+.006*z,b+ce-.015*z];he([[0,-.079],[.53,-.067],[.892,-.034],[1.05,.009],[1,.046]],O,d,18),he([[1,.046],[.968,.053],[.861,.054],[.815,.046]],O,rt,18),he([[.837,.047],[.796,.049],[.53,.053],[0,.056]],O,[6583696,1.42],18),m(xe(13,z=>O(yt(dt*z)*1.04,-lt(dt*z)*1.04,.016)),.004,W,4)}function Pe(h,x,y,_,b,U,O=0){f(xe(24,z=>{let X=De(-h,h,z),ce=X*X/(h*h),fe=x+.026*ce,se=y+O*ce;return[[X,fe,se-_],[X,fe+.033,se-_+.035],[X,fe+.036+b,se],[X,fe+b,se],[X,fe,se-_]]}),U)}if(s===2){for(let x of[-1,1]){for(let y of[-1,1]){let _=x*.464+y*.043,b=Qe(Pt(_),1.951);A([_,b+.012,1.951],.013,.011,.013,At,6)}A([x*.464,Qe(.464,1.95)+.004,1.95],.078,.016,.139,u,10);for(let y of[2.045,2.231])A([x*.985,1.398,y],.007,.013,.013,qt,6)}for(let x of[-1,1]){f(xe(5,U=>{let O=x*(.45+.083*U),z=De(.813,1.355+.022,U),X=1.917+.243*U;return[[O-.018,z,X-.08],[O-.018,z,X+.08],[O+.018,z,X+.08],[O+.018,z,X-.08],[O-.018,z,X-.08]]}),u);let y=.965*x,_=[[y,1.355-.04,1.97],[y,1.355+.072,1.938],[y,1.355+.137,2.343],[y,1.355-.047,2.358],[y,1.355-.093,2.26],[y,1.355-.04,1.97]],b=_.map(([U,O,z])=>[U+.018*x,O,z]);f([_,b],g),f([_,_.map(()=>[y,1.355,2.16])],u),f([b,b.map(()=>[y+.018*x,1.355,2.16])],u),f([b.slice(1,3),b.slice(1,3).map(([U,O,z])=>[U+.005*x,O-.029,z])],g)}Pe(.97,1.355,2.325,.32,.052,u,-.038),Pe(.939,1.355+.087,2.329,.052,.009,g,-.038)}else if(s===0&&o){for(let h of[-1,1])f(xe(6,x=>{let y=h*(.682+.081*x),_=.83+.17*x,b=1.884+.173*x;return[[y-h*.05,_,b-.195],[y+h*.078,_,b-.122],[y+h*.078,_,b+.102],[y-h*.05,_,b+.165],[y-h*.05,_,b-.195]]}),d);Pe(.855,.972,2.271,.268,.029,d,-.057),Pe(.813,1.021,2.281,.056,.009,u,-.057)}else if(s===0){let h=[[0,.706,.789,1.775,.339,.126],[.22,.753,.921,1.937,.226,.069],[.33,.736,1.02,2.008,.172,.05],[.409,.681,1.079,2.032,.144,.045],[.53,.54,1.089,2.042,.12,.038],[.76,.274,1.065,2.085,.115,.029],[1,0,1.048,2.102,.103,.026]];for(let x of[-1,1])f(xe(25,y=>{let[_,b,U,O,z]=[1,2,3,4,5].map(ce=>fn(h,ce,y)),X=Dn(.27,.445,y)*dt*.5;return xe(14,ce=>{let fe=yt(gt*ce)*z*(1-.37*lt(gt*ce));return[x*(_+fe*yt(X)),b+fe*lt(X)+.025*lt(gt*ce),U+O*lt(gt*ce)]})}),d);for(let x=-8;x<=8;x++){let y=x*.021;f([[-.008,.008].map(_=>[y+_,1.066+y*y*.19,2.219-y*y*.136]),[-.008,.008].map(_=>[y+_,1.08+y*y*.19,2.219-y*y*.136])],[16726045,.26,2.5])}}let Te=(h,x,y,_)=>F(h,y?T:V,x)+(y?1:-1)*_;function Ne(h,x,y,_,b,U,O,z=!0,X=0,ce=0){let fe=[];for(let ge=0;ge<4;ge++)for(let te=0;te<=3;te++){let Z=(ge+te/3)*dt*.5,ee=(ge===0||ge===3?1:-1)*(y-b)+b*yt(Z),me=(ge<2?1:-1)*(_-b)+b*lt(Z);fe.push([ee,me])}fe.push(fe[0]);let se=xe(2,ge=>fe.map(([te,Z])=>{let ee=h+te*ge*(1+Z*X),me=x+ge*(Z+te*ce);return[ee,me,Te(ee,me,z,U)]}));f(se,O)}function Re(h,x,y){f(h.map(([_,b,U])=>xe(28,O=>{let z=De(-U,U,O);return[z,_,Te(z,_,x,b)]})),y)}let Fe=(h,x,y,_=!0)=>[h,x,Te(h,x,_,y)];function Ve(h,x,y,_,b,U,O,z=!0,X=0){let ce=fe=>Math.sign(fe)*St(Pt(fe),b);he(U,(fe,se,ge)=>{let te=ce(se)*_;return Fe(h+ce(fe)*y*(1+X*te),x+te,ge,z)},O,24)}function j(h,x,y,_,b,U,O,z=!0){for(let X=0;X<b;X++){let ce=x+_*2*((X+.5)/b-.5);f(xe(6,fe=>[[ce+.004,U],[ce,U+.005],[ce-.005,U+.003]].map(([se,ge])=>Fe(h+y*(fe*2-1),se,ge,z))),O)}}let He={V:[[[0,1],[.42,0],[1,1]]],M:[[[0,0],[.02,1],[.5,.42],[.98,1],[1,0]]],1:[[[.05,.71],[.47,1],[.47,0]]],2:[[[.02,.918],[.122,1],[.87,1],[.961,.856],[.961,.669],[.081,.166],[.081,0],[.966,0]]],3:[[[0,1],[.84,1],[.978,.856],[.919,.59],[.67,.511],[.943,.409],[.959,.118],[.862,0],[0,0]],[[.224,.511],[.67,.511]]],0:[[[.012,.17],[.012,.833],[.186,1],[.796,1],[.975,.828],[.975,.178],[.804,0],[.174,0],[.012,.17]]]},ke=o?"M20":"V13",Ge=o?.47:.474;for(let h=0;h<3;h++)for(let x of He[ke[h]]){let y=_=>x.map(([b,U])=>Fe(.504+h*.055+.042*b+.009*U,Ge+.038*(U-.5),_));m(y(.053),.0064,u,4),m(y(.061),.0047,h===0?[15396593,1.11]:qt,6)}Re([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,c);for(let h of[-1,1]){f([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([y,_,b])=>[[h*b,y,Te(b,y,!0,_)],[h*(b+.01),y,Te(b+.01,y,!0,-.005)]]),c),m(xe(23,y=>Fe(h*y*.85,.544+.004*y,.037)),.004,xt,4);let x=h*.681;Ve(x,.275,.096,.017,.58,[[1.12,.046],[1,.055],[.84,.058],[0,.059]],rt);for(let y=0;y<8;y++){let _=x+.0185*(y-3.5),b=.009-15e-5*(y-3.5)**2;f(xe(2,U=>[Fe(_-.008,.275+b*(2*U-1),.061),Fe(_+.008,.275+b*(2*U-1),.061)]),[11802898,.38,-.62])}}Re([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,rt),Re([[.173,.068,.769],[.156,.07,.759]],!0,tt);let Oe=r?2.409:2.319;for(let h of[-1,1])for(let x=0;x<(r?3:2);x++){let y=h*(.09+x*(r?.139:.216)),_=r?.065:.096;f([[.187,Oe-.063],[_+.013,Oe],[_,Oe-.03],[_,2.174],[.168,2.129],[.187,Oe-.063]].map(([b,U])=>[[y-.009,b,U],[y+.009,b,U]]),W);for(let b of[-1,1]){let U=y+b*.009;f([[[U,.187,Oe-.063],[U,_+.013,Oe],[U,_,Oe-.03]],[[U,.168,2.129],[U,_+.011,2.159],[U,_,2.174]]],u)}}if(r){Re([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,u),Re([[.117,.211,.904],[.097,.208,.913]],!1,g),Re([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,u),Re([[.096,.139,.904],[.078,.143,.906]],!0,g);for(let h of[-1,1])f(xe(12,x=>{let y=De(-.922,.92,x),_=.958+.043*St(x,6);return[[h*.857,.167,y],[h*_,.125,y],[h*_,.072,y],[h*.858,.074,y]]}),u),f(xe(12,x=>{let y=De(-.922,.92,x),_=.961+.043*St(x,6);return[[h*_,.108,y],[h*_,.079,y]]}),g),f([[[h*.895,.119,-2.242],[h*.924,.226,-2.089],[h*.91,.101,-1.984]],[[h*.88,.12,-2.241],[h*.908,.233,-2.087],[h*.894,.101,-1.988]]],u)}Re([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,c),Re([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,rt);for(let h of[-1,1]){let x=[[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]];f(x.slice(0,4).map(([b,U,O])=>[Fe(h*O,b,U,!1),Fe(h*(O+.018),b,-.021,!1)]),d);let y=Y(h*(E(V)-.028),.146,V);f([x.map(([b,U,O])=>Fe(h*O,b,U,!1)),x.map(()=>y)],d);let _=[[V,.786],[V+.18,.81],[-1.83,E(-1.83)-.047],[-1.662,E(-1.662)-.023]];f(_.map(([b,U])=>[Y(h*U,.144,b),Y(h*(U-.018),.107,b),Y(h*.671,.109,b)]),u)}function Qe(h,x){let y=we(x),_=0;for(;_<7&&h>y[_+1][0];)_++;let[b,U]=y[_],[O,z]=y[_+1];return De(U,z,nn((h-b)/(O-b)))}let je=[15265791,.29,-1.1],J=[12509183,.42,-1.13],D=[16748856,.21,-.98],Ae=[16720148,.28,1.04],Se=[16744800,.21,1.06],Ee=o?.234:.508;Ve(0,.361,.351,.142,Ee,[[1.083,.043],[1,.066],[.965,.068]],d,!0,.18),Ve(0,.361,.351,.142,Ee,[[.965,.068],[.849,.057],[.68,.056],[0,.057]],rt,!0,.18),Ne(0,.363,.275,.082,.01,.078,xt);for(let h of[-1,1]){let x=h*.139;Ne(x,.46,.047,.012,.007,.071,rt),Ne(x,.455,.037,.004,.003,.074,[12441317,.5,-.66])}let Ue=o?.403:.431,Je=.251,Xe=o?.096:.113,$e=o?.27:.663,vt=(h,x,y)=>{let _=(2*x-1)*Xe,b=(2*h-1)*Ue*(o?.91-.072*_/Xe:.921*Ai(1-.643*(_/Xe)**2));return Fe(b,Je+_,y,!1)};Ve(0,Je,Ue,Xe,$e,[[1.14,-.011],[1,.087],[.942,.093]],d,!1,o?-.76:.73),Ve(0,Je,Ue,Xe,$e,[[.942,.093],[.801,.068],[.754,.067],[0,.067]],xt,!1,o?-.76:.73);for(let h=0;h<6;h++){let x=.21+.122*h;f(xe(10,y=>[vt(.094+.812*y,x,.071),vt(.094+.812*y,x+.023,.074),vt(.094+.812*y,x+.041,.072)]),W)}ve((h,x,y)=>vt(.081+.838*h,.137+.726*x,.077+y),27,7,[5330787,.41]);let ze=o?.436:.464;Ve(0,ze,.048,.026,o?.625:.95,[[1.23,.001],[1,.018],[.62,.019],[0,.02]],qt,!1),Ve(0,ze,.038,.02,o?.64:.94,[[1,.021],[0,.021]],u,!1);for(let h of[-1,1])m([Fe(h*.024,ze+.009,.025,!1),Fe(h*.009,ze-.009,.026,!1),Fe(0,ze+.001,.026,!1)],.0044,$,4);let st=o?.337:.338;Ne(0,st,.252,.076,.009,.104,xt,!1);for(let h of[-1,1]){let x=h*.221;f([[[x,st-.049,V-.104],[x,st+.021,V-.104]],[[x,st-.073,V+.012],[x,st+.021,V+.012]]],tt)}let ft=o?.816:.766;o&&Re([[.79,.012,.829],[.816,.023,.832],[.837,.006,.81]],!0,u),Ne(0,ft,.194,.019,.012,.03,[3607572,.5]);for(let h=-8;h<=8;h++)f([-.011,.011].map(x=>[-.008,.008].map(y=>Fe(y+h*.021,ft+x,.036))),[16724504,.15,2.5]);if(o){Ve(0,.658,.835,.134,.18,[[1.052,.001],[1,.027],[.93,.028],[0,.027]],xt),Ve(0,.658,.801,.123,.181,[[1,.028],[.886,.033],[0,.031]],[2626085,.66]),Ne(0,.66,.271,.081,.016,.041,u);for(let h=-5;h<=5;h++){let x=h*.042;f([[-.009,.041],[.001,.052],[.013,.044]].map(([y,_])=>[[x+y-.008,.593,T+_],[x+y+.008,.727,T+_]]),W)}}function ct(h,x,y,_,b,U,O,z=!1,X=0){for(let ce=0;ce<U;ce++){let fe=h-y+(ce+.5)*y*2/U,se=y/U,ge=(te,Z)=>[-1,1].map(ee=>Fe(fe+se*te+ee*X,x+ee*_,b+Z,z));f([ge(-.899,0),ge(-.24,.004)],O[0]),f([ge(-.24,.004),ge(.899,0)],O[1])}}for(let h of[-1,1])if(o){let x=(_,b)=>{let U=De(-2.096,-1.642,b)+_*.084,O=De(.384,.768,_);return Y(h*O,Qe(O,U)+.007,U)};w(10,7,x,c);for(let _ of[0,1])m(xe(9,b=>x(_,b)),.005,tt),m(xe(11,b=>x(b,_)),.005,tt);let y=h*.566;Ve(y,.413,.213,.062,.34,[[1.072,.003],[1,.021],[.84,.03],[0,.022]],xt,!1),Ve(y,.413,.203,.055,.33,[[1,.028],[.815,.032],[.71,.034],[0,.035]],q,!1);for(let _=0;_<2;_++){let b=h*(.472+_*.144);Ve(b,.415,.068,.045,.526,[[1.07,.031],[1,.041],[.86,.045]],qt,!1),Ve(b,.415,.068,.045,.526,[[.86,.045],[.737,.047],[0,.045]],tt,!1),ct(b,.416,.054,.03,.049,9,[_?J:je,[7114421,.51,-1]],!1,h*.002),Ne(b,.416,.032,.012,.011,.056,je,!1)}Ne(h*.733,.414,.028,.043,.009,.04,[9382402,.58,-.64],!1),ct(h*.733,.415,.024,.038,.046,4,[D,[15820046,.6,-.8]]),Ve(h*.588,.245,.145,.078,.32,[[1.109,.038],[1,.075],[.721,.061],[0,.06]],xt,!1),Ve(h*.588,.248,.104,.048,.43,[[1.076,.063],[.91,.082],[0,.08]],qt,!1),ct(h*.588,.249,.093,.036,.083,14,[[16772240,.3,-1],[12022817,.63,-1]]),Ne(h*.588,.249,.063,.017,.01,.089,[16773023,.4,-1.03],!1);for(let _=0;_<3;_++)for(let b=0;b<4;b++){let U=h*(.365+.11*b+.027*(_-1)),O=.591+.066*_,z=b===3&&_===2,X=(ce,fe,se,ge)=>f([-fe,fe].map(te=>[-ce,ce].map(Z=>Fe(U+Z+h*te*.41,O+te,se))),ge);X(.055,.033,.037,[2494233,.67]),X(.051,.03,.041,z?[10038536,.39]:[7276565,.61]),X(.047,.025,.046,z?D:[12125968,.59,.82]),ct(U,O,.046,.021,.049,5,z?[D,[16760143,.32,-1]]:[Ae,[14161440,.26,.83]],!0,h*.009),X(.036,.005,.055,z?[16769400,.31,-1]:Se)}Ve(h*.608,.378,.131,.04,.43,[[1,.05],[.91,.067],[.732,.057],[0,.054]],u),j(h*.608,.377,.11,.029,3,.062,q)}else{let x=(O,z,X)=>{let ce=nn((O-.375)/.625),fe=nn(O/.375),se=Pt(z*2-1)**6,ge=De(.361+.249*ce,.744+.055*ce,z)+.018*(1-fe),te=V+Kt(0,.351*ce+.043*z*ce-.066*se*ce*ce),Z=De(.378+.021*z+.034*se,Qe(ge,te)+.012,fe);return[h*ge,Z+X*fe,F(ge,te,Z)-(.039+X)*(1-Dn(.35,.6,O))]};w(24,12,(O,z)=>x(O,z,.003),xt),w(24,10,(O,z)=>x(.021+.953*O,.032+.936*z,.008),Ns),f(xe(16,O=>[x(0,O,.003),En(x(0,O,.003),[0,-.008,.05])]),tt);for(let O=0;O<=1;O++)f(xe(10,z=>[x(z*.58,O,.003),En(x(z*.58,O,.003),[0,-.01,.046])]),d),m(xe(16,z=>x(z,O,.008)),.004,d,5);for(let O=0;O<4;O++){let z=.57+.088*O;f(xe(10,X=>[x(z,.117+.757*X,.012),x(z+.014,.117+.757*X,.013)]),W)}m(xe(14,O=>x(.047+.866*O,.069,.013)),.0029,qt,4);for(let O of[0,1]){let z=.477+O*.16,X=.452+.012*O,ce=O?.061:.052,fe=(se,ge,te)=>Fe(h*(z+ce*se),X+ce*ge,te-.18*ce*ge,!1);he([[1.112,.045],[1.07,.057],[.952,.061]],fe,W,20),he([[.957,.061],[.913,.065],[.817,.063]],fe,qt,20),he([[.827,.061],[0,.058]],fe,xt,18);for(let se=0;se<14;se++){let ge=gt*se/14;f([ge,ge+.2,ge+.403].map(te=>[fe(yt(te)*.81,lt(te)*.81,.065),fe(yt(te)*.5,lt(te)*.5,.068)]),se%2?[7770802,.87,-.78]:[12900321,.7,-.93])}he([[.629,.07],[.581,.074],[.478,.076]],fe,O?J:qt,18),he([[.503,.076],[.373,.08],[0,.083]],fe,O?je:J,18)}let y=h*.597;Ve(y,.253,.115,.085,.714,[[1.15,.031],[1,.08],[.861,.069],[0,.068]],tt,!1),ct(y,.287,.077,.017,.081,9,[D,[13978640,.42,-.77]]);let _=(O,z,X)=>Fe(y+.042*O,.219+.035*z,X,!1);he([[1.126,.075],[1.037,.087],[.818,.089]],_,q),he([[.82,.089],[.716,.084],[0,.083]],_,tt),he([[.69,.085],[.49,.091],[0,.093]],_,je);let b=(O,z,X)=>{let ce=.839*O,fe=Dn(0,.65,O),ge=.655+.04*(1-fe)+(.041+.067*fe-.026*St(O,5))*(z*2-1);return[h*ce,ge,Te(ce,ge,!0,X)]};w(26,5,(O,z)=>b(O,z,.016),xt),w(26,8,(O,z)=>b(O*.987,.047+.902*z,.025),[2166810,.83]);for(let O of[0,1])m(xe(18,z=>b(z,O,.019)),.004,rt,4);for(let O=0;O<2;O++){let z=(X,ce,fe)=>{let se=De(.152,.531,X),ge=.648+.046*O-.038*X+.014*X*X;return Fe(h*se,ge+ce*(.008+.006*X),fe)};f(xe(14,X=>[z(X,-1.46,.029),z(X,1.46,.029)]),[5244948,.56]);for(let X=0;X<11;X++){let ce=[X/11,(X+.913)/11];f(ce.map(fe=>[z(fe,-1,.036),z(fe,.2,.04),z(fe,1,.037)]),O?Ae:[12978698,.24,.92]),f(ce.map(fe=>[z(fe,.13,.042),z(fe,.32,.042)]),[16740433,.3,1])}}let U=(O,z,X)=>{let ce=.636+.161*O,fe=.651+.098*z+.055*(ce-.636);return Fe(h*ce,fe,X)};he([[1.073,.029],[1,.04],[.952,.046]],U,[3671829,.7],32),he([[.967,.047],[.894,.053],[.841,.051]],U,[9898009,.34,.64],32),he([[.842,.051],[.707,.054],[.617,.052]],U,[13833496,.18,.84],32),he([[.63,.052],[.592,.055],[.521,.048],[0,.044]],U,[2297623,.79],32);for(let O=0;O<30;O++){let z=(X,ce)=>[0,.476,.92].map(fe=>{let se=gt*(O+fe)/30;return U(X*yt(se),X*lt(se),ce)});f([z(.909,.054),z(.816,.062),z(.765,.06)],Ae),f([z(.756,.06),z(.665,.055)],Se),f([z(.595,.057),z(.535,.055)],[9768215,.17,.81])}Ve(h*.636,.652,.06,.024,.68,[[1.17,.048],[.91,.061],[0,.057]],W),ct(h*.636,.652,.052,.017,.065,7,[D,[11683095,.65,-.77]],!0),Ve(h*.488,.388,.071,.025,.46,[[1.08,.052],[.94,.064],[0,.057]],W),ct(h*.488,.389,.061,.014,.066,9,[[10004673,.88],[15267070,.6]],!0)}for(let h of o?[-.56,.56]:[-.564]){let x=o?.066:.084,y=(_,b,U)=>[h+_*x,.164+b*x,U-b*.009];he([[1.32,2.193],[1.217,2.285],[.773,2.287],[0,2.284]],y,xt,20),he([[.85,2.211],[1,2.307],[1.012,2.342]],y,At,24),he([[1,2.339],[1.023,2.355],[1,2.373]],y,o?q:[4608653,.94],24),he([[1,2.372],[.953,2.381],[.895,2.38],[.851,2.373]],y,qt,24),he([[.86,2.373],[.841,2.344],[.839,2.31],[0,2.303]],y,tt,24);for(let _=0;_<18;_++){let b=_*gt/18;f([b,b+.169].map(U=>[y(.871*yt(U),.871*lt(U),2.376),y(.79*yt(U),.79*lt(U),2.373)]),W)}}let nt=[],k=h=>go(l,h,n,i);for(let h of[-1,1]){let x=k(h);for(let y of[M,P]){let _=y===M?x:x.clone();_.position.set(h*(y===M?.796:.81),B,y),_.rotation.order="YXZ",a.add(_),nt.push(_),xo({surface:w,strip:f,pipe:m,ellipse:A},h,_.position.x,B,y,n,i)}}a.add(I());{let h=a.children.at(-1).geometry,x=h.attributes.position;for(let y=0;y<x.count;y++)x.setZ(y,v(x.getZ(y)));if(c[0]===16738334){let{tint:y,shine:_}=h.attributes;for(let b=0;b<y.count;b++)(_.getY(b)===5||_.getY(b)===6)&&y.setXYZ(b,y.getX(b)*1.21,y.getY(b)*1.13,y.getZ(b))}h.computeVertexNormals();for(let y of nt)y.position.z=v(y.position.z)}let oe=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0020":"NP 0013");for(let h of[!1,!0]){let x=oi(512,142,(_,b,U)=>{_.fillStyle=h?"#edf0ef":"#ffb72a",_.fillRect(0,0,b,U),_.strokeStyle="#182031",_.lineWidth=3,_.strokeRect(4,4,b-8,U-8),_.fillStyle="#11151c",_.font="bold 125px Arial, sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText(oe,256,79,461);for(let O of[13,499])for(let z of[14,128])_.fillStyle="#282d36",_.beginPath(),_.arc(O,z,5,0,gt),_.fill(),_.fillStyle="#bcc1be",_.beginPath(),_.arc(O,z-1,3,0,gt),_.fill()});x.colorSpace=Qt;let y=new Bt(new yn(.516,.143),new vn({map:x}));h?(y.position.set(0,st,v(V)-.109),y.rotation.y=dt,y.scale.setScalar(.928)):y.position.set(0,.363,v(T)+.083),a.add(y)}let _e=oi(128,256,(h,x,y)=>{h.filter="blur(7px)",h.fillStyle="#000",h.fillRect(19,22,x-38,y-44)}),L=new Bt(new yn(2.98,5.68),new vn({transparent:!0,map:_e,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));L.scale.y=o?.918:.962,L.position.y=.013,L.rotation.x=-dt*.5,L.renderOrder=-2,a.add(L);let Q=oi(128,256,(h,x,y)=>{for(let _ of[!1,!0]){let b=h.createRadialGradient(64,64,0,64,64,64);for(let[U,O]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])b.addColorStop(U,(_?"rgba(180,218,255,":"rgba(252,18,8,")+O+")");h.fillStyle=b,h.fillRect(0,0,x,y/2),h.translate(0,y/2)}});Q.colorSpace=Qt;let ne=new vn({transparent:!0,blending:Kn,map:Q,depthWrite:!1,vertexColors:!0}),ie=ne.clone();function de(h,x,y,_,b,U,O){let z=new gn,X=[],ce=[],fe=[];for(let te of[-1,1])for(let Z of[!1,!0]){let ee=X.length/3;for(let me=0;me<4;me++){let Be=me%2,Ye=me>>1,ht=te*(Z?.552:.584)+h*(Be-.5)*(Z&&!U?-1:1),ut=x*(Ye-.5),Et=0;Z&&U?ut+=2*b+.32:Z&&(ut=ut*.78+(o?.416:.463)-_,Et=v(V)-.058-b),X.push(ht,ut,Et),ce.push(Be,(Z?0:.5)+Ye*.5)}fe.push(ee,ee+1,ee+2,ee+2,ee+1,ee+3)}z.setIndex(fe),z.setAttribute("position",new hn(X,3)),z.setAttribute("uv",new hn(ce,2));let se=new cn(new Float32Array(16*4).fill(1),4);z.setAttribute("color",se);let ge=new Bt(z,y);return ge.position.set(0,_,b),ge.rotation.x=U,ge.renderOrder=O,a.add(ge),(te,Z)=>{if(!(se.getW(0)===Math.fround(te)&&se.getW(4)===Math.fround(Z))){for(let ee=0;ee<16;ee++)se.setW(ee,ee&4?Z:te);se.needsUpdate=!0}}}let re=de(.86,.55,ne,.65,v(T)+.079,0,2),be=de(.9,3.7,ie,.017,2.68,-dt/2,1);return a.userData.update=({speed:h=0,brake:x=0,steer:y=0,rain:_=!1,night:b=!0,dt:U=.016,s:O,period:z=40})=>{l.uniforms.stop.value=x,l.uniforms.dark.value=b?1:0,l.uniforms.wet.value=_?1:0;let X=(O??0)%z,ce=X>z*.5?X-z:X;l.uniforms.lamp.value.set(-2.15,5.7,ce).normalize().applyQuaternion(a.quaternion),l.uniforms.power.value=b?O===void 0?.55:Math.exp(-ce*ce*.007):0,l.uniforms.progress.value=O??0,re((b?.57:.16)+x*.65,b?.65:.11),be(_?(b?.6:.22)+x*.35:(b?.18:.04)+x*.22,_?b?.46:.12:b?.09:.015);for(let fe of nt)fe.rotation.x=(fe.rotation.x-U*h/(3.6*B))%gt,fe.position.z<0&&(fe.rotation.y=-.35*y)},a.userData.update({}),a}function Ac(n=0,e={}){if(n===5||n===7||n===9)return bp(n,e);if(n===6||n===8)return Sp(n,e);let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===1,a=n===3,l=n===4,c=n===2||a,d=new Gn,u=mo(+t,!a&&s!==1,n),p=[e?.paint??[14942473,2568002,15724524,15907109,2119621][n],1.03,5];p[1]=p[0]===2568002?1.42:n===2?.86:.98;let g=[p[0],p[1],6],v=[1120037,.5],w=[14785094,1.12],m=[1580587,.64],f=[p[0]===14942473?16759617:16071446,.65],A=h=>h-Math.sign(h)*(.125*nn(Pt(h)/.89)+(h>0?.21:.11)*nn((Pt(h)-1.68)/(h>0?.55:.535))),{surface:I,pipe:M,strip:P,ellipse:B,mesh:G}=Us(u),V=[1055015,1.18,7],T=[7569040,.84],R=[10200758,1.15],E=[5003368,.57],S=[16415007,.33,-.91],C=[14939647,.49,-1.17],F=[16725797,.32,1.01],Y=-1.285,N=1.285,q=.338,W=.375,$=-2.215,K=2.23,ve=a?[[$,.811,.709,.674],[-2.073,.877,.773,.734],[-1.37,.893,.808,.792],[-.83,.887,.847,.832],[.2,.891,.857,.856],[1.32,.917,.88,.883],[1.93,.892,.898,.895],[K,.859,.889,.867]]:l?[[$,.812,.485,.482],[-2.04,.896,.549,.578],[-1.63,.937,.664,.708],[-1.282,.948,.755,.8],[-.8,.915,.757,.779],[.12,.894,.775,.759],[.75,.922,.785,.784],[1.23,.963,.829,.848],[1.71,.951,.862,.866],[K,.905,.85,.839]]:c?[[$,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[K,.883,.86,.844]]:[[$,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[K,.873,.857,.803]],he=h=>fn(ve,1,h),we=h=>fn(ve,2,h),le=h=>fn(ve,3,h);function ue(h,x,y){let _=St(Pt(h)/.932,c?6:4);return x+Dn(-1.73,$,x)*(_*(c?.062:.188)+.024*St((y-.39)/.29,2))-Dn(1.74,K,x)*(_*(c?.052:.126)+.018*St((y-.51)/.38,2))}function ae(h,x,y){return[h,x,ue(h,y,x)]}function Me(h){let x=he(h),y=we(h),_=le(h),b=Pt(Pt(h)-N),U=1-Dn(.38,.55,b),O=b<W?q+Ai(Kt(0,W*W-b*b)):.133,z=_-.05,X=Kt(O,z-.22),ce=(1-U)*.043;return[[0,y],[x*.36,y-.004],[x*.6,y-.013],[x*.74,y-.021],[x*.85,De(_,y,.28)],[x*.92,_],[x*.966,_-.011],[x*.987,_-.027],[x*.996,z],[x,De(z,X,.33)],[x,De(z,X,.75)],[x-.002,X],[x-ce*.43,De(X,O,.33)],[x-ce,De(X,O,.73)],[x-ce*.7,De(X,O,.84)],[x-.012,De(X,O,.92)],[x-.024,O]]}function Pe(h,x,y=.004){let _=Me(x),b=Pt(h),U=0;for(;U<7&&_[U+1][0]<b;)U++;let[O,z]=_[U],[X,ce]=_[U+1];return ae(h,De(z,ce,nn((b-O)/(X-O)))+y,x)}let Te=[...xe(8,h=>De($,Y-W-.002,h)),...xe(26,h=>Y-W*yt(h*dt)),...xe(19,h=>De(Y+W+.002,N-W-.002,h)),...xe(26,h=>N-W*yt(h*dt)),...xe(9,h=>De(N+W+.002,K,h))];for(let h of[-1,1]){let x=Te.map(se=>Me(se).map(([ge,te])=>ae(h*ge,te,se)));P(x,p);for(let se of[Y,N]){let ge=xe(26,te=>{let Z=se-W*yt(te*dt),ee=q+W*lt(te*dt);return[h*(he(Z)-.024),ee,Z]});P([ge,ge.map(([te,Z,ee])=>[h*.69,Z,ee])],tt),P([ge,ge.map(([te,Z,ee],me)=>[h*(he(ee)-.003),Z+.015*lt(me*dt/26),ee-.015*yt(me*dt/26)])],p),P([ge.map(([te,Z,ee])=>[h*.7,Z,ee]),ge.map(([te,Z,ee])=>[h*.7,.136,ee])],xt)}let y=xe(9,se=>{let ge=De(-.906,.906,se),te=h*(he(ge)-.015);return[[te-h*.03,.205,ge],[te+.014*h,.167,ge],[te+.033*h,.135,ge],[te+.02*h,.108,ge],[te-.02*h,.11,ge]]});P(y,p),P([y.map(se=>se[3]),y.map(se=>[se[3][0],.098,se[3][2]])],rt);let _=(se,ge,te=0)=>{let Z=Me(se).slice(8),ee=0;for(;ee<Z.length-2&&ge<Z[ee+1][1];)ee++;let me=Z[ee],Be=Z[ee+1];return ae(h*(De(me[0],Be[0],nn((me[1]-ge)/Kt(1e-4,me[1]-Be[1])))+te),ge,se)},b=a?-.801:-.784,U=a?.476:.632;for(let[se,ge]of[[b,-.022],[U,.014]])M([_(se,.55,.003),_(se,le(se)-.054,.003),...xe(7,te=>Pe(h*he(se)*De(.994,.886,te),se+ge*te))],.0037,tt,4);M([_(b,.55,.003),_(b+.008,.387,.004),_(b+.048,.296,.004),...xe(12,se=>_(De(b+.115,U-.155,se),.253,.005)),_(U-.078,.28,.004),_(U-.028,.351,.003),_(U,.55,.003)],.004,tt,4),M(xe(14,se=>_(De(-.866,.86,se),.222,.006)),.0035,m,4);let O=_(U-.155,.702,.005);if(B(O,.014,.026,.109,tt),P(xe(8,se=>{let[ge,te,Z]=En(O,[h*(.014+.013*lt(se*dt)),.004,(se-.5)*.18]);return[[ge-h*.008,te-.011,Z],[ge,te-.013,Z],[ge+h*.008,te+.004,Z],[ge,te+.015,Z],[ge-h*.018,te+.016,Z]]}),a?rt:g),B(En(O,[h*.014,.002,.089]),.008,.012,.012,R,7),h===-1){let se=le(1.616)-.138;M(xe(21,ge=>_(1.616+.081*yt(gt*ge),se+.078*lt(gt*ge),.004)),.0035,tt,3)}if(c){let se=(ge,te)=>P(xe(14,Z=>{let ee=De(ge,te,Z),me=.464+.015*ee;return[_(ee,me+.023,.003),_(ee,me+.017,.012),_(ee,me-.012,.014),_(ee,me-.017,.002)]}),a?rt:g);se(-.886,.889),se(1.672,2.178),se(-2.166,-1.675)}else{let se=(te,Z)=>_(De(.624+.072*te,.79+.051*te,Z),De(.248+.07*Z,.453+.024*Z,te),.007),ge=(te,Z)=>En(se(Z,te),[h*.007,0,0]);I(4,5,ge,xt);for(let te=1;te<5;te++)M(xe(4,Z=>ge(Z,te/5)),.0055,At,4);M(xe(6,te=>se(te,0)),.009,g),M(xe(6,te=>se(te,1)),.012,g)}for(let se of[-1.823,1.849]){let ge=_(se,.442,.004);B(ge,.008,.02,.072,tt),B(En(ge,[h*.005,0,0]),.007,.013,.063,[se<0?14912035:14292250,.63,-.61])}M(xe(12,se=>_(De(1.604,2.225,se),.555+.004*lt(dt*se),.002)),.0028,tt,4),M(xe(12,se=>_(De(-2.195,-1.67,se),.38+.022*se,.002)),.0028,rt,4),P(xe(10,se=>{let ge=De(1.668,2.223,se),te=h*(he(ge)-.025);return[ae(te,.137,ge),ae(te-.017*h,.115,ge),ae(h*.671,.126,ge)]}),rt);let z=a?-2.022:l?-2.12:-2.075,X=(se,ge)=>l?.432+.162*ge:he(se)*(.53+.182*ge);M(xe(22,se=>{let ge=De(z,a?-1.066:-.953,se);return Pe(h*X(ge,se),ge)}),.0035,rt,4),M(xe(14,se=>Pe(h*X(z,0)*se,z-.021*(1-se*se))),.003,rt,4),!a&&!l&&P(xe(19,se=>{let ge=De(-1.98,-1.014,se),te=h*he(ge)*(.49+.16*se),Z=lt(se*dt);return[Pe(te,ge,.002),Pe(te-.017*h,ge,.003+.011*Z),Pe(te-.092*h,ge,.002)]}),p);let fe=a?.452:l?.719:.634;if(M(xe(16,se=>Pe(h*fe,De(a?2.114:1.42,K,se))),.003,tt,4),o)for(let se=0;se<5;se++){let ge=(te,Z)=>{let ee=-1.61+se*.082+te*.065+Z;return ae(h*(.212+te*.259),we(ee)+.001-.011*te,ee)};I(5,1,(te,Z)=>ge(te,Z*.047),xt),M(xe(5,te=>ge(te,.046)),.006,v,4)}if(l){let se=(ge,te)=>Pe(h*(.493+.239*ge+.046*te),-2.013+.306*te+.031*ge,.006);for(let ge of[0,1])M(xe(6,te=>se(ge,te)),.0037,tt,4),M(xe(6,te=>se(te,ge)),.0037,tt,4)}}for(let h of[$,K]){let x=Me(h).slice(0,9);x.unshift(...x.slice(1).reverse().map(([_,b])=>[-_,b]));let y=xe(5,_=>x.map(([b,U])=>ae(b*(1-_*.014),De(U,.133,_),h)));P(y,p),P([y[5],y[5].map(([_,b,U])=>[_,.103,U])],tt);for(let _ of[-1,1]){let b=Me(h).slice(8),U=b[0][0],O=b[0][1];P(b.map(([ce,fe])=>[ae(_*ce,fe,h),ae(_*U*(1-.014*(O-fe)/(O-.133)),fe,h)]),p);let z=_*(he(h)-.018),X=h>0?.16:.186;P([[[z,.14,h-Math.sign(h)*X],[z,.103,h-Math.sign(h)*X]],[ae(z,.14,h),ae(z,.103,h)]],p)}}I(1,1,(h,x)=>[De(-.754,.754,h),.142,De($+.14,K-.14,x)],xt);let Ne=a?[[0,-1.166,.769,.73],[.092,-.963,.966,.691],[.32,-.335,1.395,.641],[.383,-.128,1.442,.639],[.51,.327,1.452,.644],[.775,1.666,1.44,.658],[.802,1.766,1.418,.661],[.884,1.989,1.244,.691],[1,2.222,.882,.807]]:l?[[0,-1.081,.668,.736],[.1,-.831,.859,.659],[.315,-.207,1.13,.596],[.41,.096,1.187,.597],[.518,.463,1.196,.597],[.64,.909,1.136,.634],[.84,1.508,.953,.69],[1,1.928,.812,.739]]:c?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function Re(h,x,y,_=0){let b=fn(Ne,1,h),U=fn(Ne,2,h),O=fn(Ne,3,h),z=nn(x/.76),X=nn((x-.76)/.24),ce=b+St(x,2.5)*(.234-.532*h),fe=De(we(ce),le(ce),.62)-.016,se=O*z,ge=U-.048*z*z;if(x>.76){let te=he(ce)*.908;se=O+(te-O)*St(X,.74),ge=De(ge,fe,X*X*.57+X*.43)}return[y*(se+_*x),ge+_*(1-.58*X),ce]}for(let h of[-1,1]){let x=function(z,X,ce,fe){for(let se of[!0,!1])I(13,12,(ge,te)=>{let Z=ge*(se?.75:.728),ee=ge**11,me=se?0:.012;return Re(De(z+ce*ge*ge+me+.019*ee,X+fe*ge*ge-me-.022*ee,te),Z,h,se?.006:.012)},se?tt:V)},y=function(z,X,ce){let fe=ce?0:.01,se=ce?0:.008;I(19,9,(ge,te)=>{let Z=.8+se,ee=.985-se,me=z+fe+(z<.33?.073*St(1-te,3):.007*(1-te)),Be=X-fe-(X>.65?.087*St(1-te,2):.005*te),Ye=De(me,Be,ge),ht=De(Z,ee,te);return ht+=St(1-ge,11)*.015*(.58-te)+St(ge,11)*.023*(.46-te),Re(Ye,ht,h,ce?.006:.013)},ce?xt:V)};I(32,20,(z,X)=>Re(z,X,h),p),x(.022,c?.331:.33,.02,-.005),x(a?.814:l?.537:c?.647:.55,a?.964:.948,a?.001:.033,a?-.01:-.05),y(.084,.795,!0),y(.084,.56,!1),y(.56,.795,!1);for(let z of a?[.845,.869,.893,.917,.94]:[.62,.653,.686,.719,.752,.785,.818,.851])M(xe(7,X=>Re(z+(a?0:.023)*X*X,X*.666,h,.015)),95e-5,[1382426,.2],3);M(xe(23,z=>Re(De(.085,.792,z),.99,h,.005)),.008,rt),M(xe(15,z=>Re(De(.075,.324,z),.764,h,.004)),.008,p),M(xe(27,z=>Re(De(.074,a?.807:.752,z),.772,h,.009)),.007,tt,4),M(xe(21,z=>Re(De(.11,.776,z),.981,h,.011)),.0036,a?At:T,4),M(xe(7,z=>Re(.562-.007*z,.807+z*.166,h,.012)),.007,m,4);let _=z=>Re(.066+.032*z+.018*z*z,.046+.606*z,h,.021);M(xe(9,_),.0065,rt,4),M([Re(.056,.56,h,.016),Re(.069,.503,h,.026),_(.46)],.009,tt,5);let b=Re(.161,.951,h,.011),U=a?.974:l?.863:.929;B(b,.034,.058,.081,tt,9),M([b,[h*.891,U-.056,-.573],[h*.95,U-.031,-.568]],.026,rt,6);let O=(z,X)=>P(z.map(([ce,fe])=>xe(16,se=>{let ge=yt(gt*se),te=lt(gt*se);return[h*(.989+.138*ce*ge),U+.067*ce*te+.011*ge,fe-.019*ge]})),X);O([[.02,-.676],[.51,-.667],[.879,-.633],[1,-.592],[1,-.56]],o?v:g),O([[1,-.561],[.979,-.544],[.846,-.539],[.804,-.554]],tt),O([[.826,-.551],[.59,-.546],[0,-.543]],[6913426,1.36])}let Fe=h=>Re(.902-.02*h,h*.683,1,.026);M(xe(9,Fe),.007,rt,4),M([Re(.922,.026,1,.025),Re(.911,.188,1,.032),Fe(.599)],.011,tt,4);let Ve=c?rt:g;function j(h,x,y,_,b,U,O=0){P(xe(24,z=>{let X=De(-h,h,z),ce=X*X/(h*h),fe=x+.026*ce,se=y+O*ce;return[[X,fe,se-_],[X,fe+.033,se-_+.035],[X,fe+.036+b,se],[X,fe+b,se],[X,fe,se-_]]}),U)}if(s===2){let h=a?1.645:1.355;for(let x of[-1,1]){P(xe(5,U=>{let O=x*(.45+.083*U),z=De(a?1.378:.813,h+.022,U),X=(a?1.667:1.917)+(a?.437:.243)*U;return[[O-.018,z,X-.08],[O-.018,z,X+.08],[O+.018,z,X+.08],[O+.018,z,X-.08],[O-.018,z,X-.08]]}),v);let y=.965*x,_=[[y,h-.04,1.97],[y,h+.072,1.938],[y,h+.137,2.343],[y,h-.047,2.358],[y,h-.093,2.26],[y,h-.04,1.97]],b=_.map(([U,O,z])=>[U+.018*x,O,z]);P([_,b],f),P([_,_.map(()=>[y,h,2.16])],v),P([b,b.map(()=>[y+.018*x,h,2.16])],v),P([b.slice(1,3),b.slice(1,3).map(([U,O,z])=>[U+.005*x,O-.029,z])],f)}j(.97,h,2.325,.32,.052,v,-.038),j(.939,h+.087,2.329,.052,.009,f,-.038)}else if(s===0&&a){j(.739,1.405,2.044,.43,.005,g,-.024),j(.73,1.392,2.06,.15,.008,v,-.024);for(let h of[-1,1])P([[[h*.72,1.426,1.61],[h*.72,1.426,2.007],[h*.72,1.266,1.814]],[[h*.68,1.426,1.61],[h*.68,1.426,2.007],[h*.68,1.266,1.814]]],g)}else if(s===0&&l)j(.856,.854,2.279,.224,.057,g,-.055),j(.851,.907,2.298,.101,.016,v,-.055);else if(s===0&&o){for(let h of[-1,1])P(xe(9,x=>{let y=h*De(.57,.782,x),_=.85+x*.295,b=1.928+.128*x;return[[y-.038,_,b-.095],[y-.021,_,b+.122],[y+.021,_,b+.122],[y+.038,_,b-.095],[y-.038,_,b-.095]]}),v);j(.868,1.103,2.228,.234,.047,v,-.082),j(.824,1.176,2.243,.075,.021,g,-.082)}else if(s===0&&c){for(let h of[-1,1])P(xe(4,x=>{let y=h*De(.63,.69,x),_=.86+x*.222,b=1.96+.13*x;return[[y-.035,_,b-.156],[y-.024,_,b+.103],[y+.024,_,b+.103],[y+.035,_,b-.156],[y-.035,_,b-.156]]}),Ve);P(xe(14,h=>{let x=De(-.86,.86,h),y=1.06+.025*(x*x);return[[x,y,1.939],[x,y+.034,1.96],[x,y+.046,2.2],[x,y+.019,2.2],[x,y,1.939]]}),Ve)}else if(s===0){let h=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let x of[-1,1]){let y=xe(23,_=>{let[b,U,O,z,X]=[1,2,3,4,5].map(fe=>fn(h,fe,_)),ce=Dn(.25,.45,_)*dt*.5;return xe(12,fe=>{let se=yt(gt*fe)*X*(1-.28*lt(gt*fe));return[x*(b+se*yt(ce)),U+se*lt(ce)+.015*lt(gt*fe),O+z*lt(gt*fe)]})});P(y,Ve)}}let He=(h,x,y,_)=>ue(h,y?K:$,x)+(y?1:-1)*_;function ke(h,x,y,_,b,U,O,z=!0,X=0,ce=0){let fe=[];for(let ge=0;ge<4;ge++)for(let te=0;te<=3;te++){let Z=(ge+te/3)*dt*.5,ee=(ge===0||ge===3?1:-1)*(y-b)+b*yt(Z),me=(ge<2?1:-1)*(_-b)+b*lt(Z);fe.push([ee,me])}fe.push(fe[0]);let se=xe(2,ge=>fe.map(([te,Z])=>{let ee=h+te*ge*(1+Z*X),me=x+ge*(Z+te*ce);return[ee,me,He(ee,me,z,U)]}));P(se,O)}function Ge(h,x,y,_,b,U,O,z,X=!0,ce=0,fe=0){let se=(ge,te)=>{let Z=[],ee=Kt(.002,b-ge),me=(Be,Ye)=>{let ht=h+Be*(1+ce*Ye),ut=x+Ye+fe*Be;Z.push([ht,ut,He(ht,ut,X,te)])};for(let Be=0;Be<4;Be++){let Ye=(Be===0||Be===3?1:-1)*(y-b),ht=(Be<2?1:-1)*(_-b);for(let ut=0;ut<=3;ut++){let Et=(Be+ut/3)*dt/2;me(Ye+ee*yt(Et),ht+ee*lt(Et))}if(!(Be%2)){let ut=Math.ceil(y/.075);for(let Et=1;Et<ut;Et++)me(Ye*(1-Et*2/ut),ht+ee*(Be?-1:1))}}return Z.push(Z[0]),Z};P([se(0,U-.014),se(O*.26,U),se(O,U+.003)],z),P([se(O,U+.003),se(O+.003,U-.009)],tt)}function Oe(h,x,y,_,b,U,O=!0,z=0){let X=(ce,fe)=>{let se=y+_*fe+z*(ce-(h+x)/2);return[ce,se,He(ce,se,O,b)]};P(xe(Math.ceil(Pt(x-h)/.056),ce=>{let fe=De(h,x,ce);return[X(fe,-1),X(fe,1)]}),U)}function Qe(h,x,y,_,b,U,O=!0){let z=(X,ce,fe)=>[h+X,x+ce,He(h+X,x+ce,O,b+fe)];P([-_,_].map(X=>[z(-y,X,0),z(0,X,.003),z(y,X,0)]),U)}function je(h,x,y,_,b,U=16){P(_.map(([O,z])=>xe(U,X=>{let ce=h+O*yt(gt*X),fe=x+O*lt(gt*X);return[ce,fe,He(ce,fe,y,z)]})),b)}function J(h,x,y,_,b,U){let O=[3160393,.54];for(let z of[-1,1]){let X=_*1.12;for(let ce=-Math.floor((y+X)/U);ce<=(y+X)/U;ce++){let fe=ce*U,se=Kt(-y,fe-X),ge=mi(y,fe+X);if(ge-se<.003)continue;let te=Z=>{let ee=h+Z,me=x+(Z-fe)/1.12*z,Be=He(ee,me,!1,b+.001*z);return[[ee,me-.0029,Be],[ee,me+.0029,Be]]};P([te(se),te(ge)],z===1?E:O)}}}function D(h,x,y){P(h.map(([_,b,U])=>xe(28,O=>{let z=De(-U,U,O);return[z,_,He(z,_,x,b)]})),y)}D([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,p);for(let h of[-1,1]){P([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([x,y,_])=>[[h*_,x,He(_,x,!0,y)],[h*(_+.01),x,He(_+.01,x,!0,-.005)]]),p),Ge(h*.652,.265,.114,.022,.017,.063,.007,m),ke(h*.652,.265,.102,.014,.01,.061,[9375770,.56,-.77]);for(let x=-4;x<=4;x++)Qe(h*.652+.019*x,.265,.003,.011,.064,[16400954,.48,-.83])}let Ae=r?.238:.211;D([[Ae+.024,.043,.773],[Ae,.071,.79],[.152,.08,.773],[.102,.071,.751],[.094,-.095,.703]],!0,v);for(let h of[-1,1]){let x=r?.158:.094;for(let y=0;y<3;y++){let _=h*(.073+.133*y),b=K+x-.021*y,U=[[_,Ae-.014,b-.054],[_,Ae-.027,b],[_,.081,b+.025],[_,.09,b-.254],[_,Ae-.014,b-.054]],O=U.map(([z,X,ce])=>[z+h*.017,X,ce]);P([U,O],At);for(let z of[U,O])P([z,z.map(()=>z[0])],rt)}}if(r){D([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,v),D([[.117,.211,.904],[.097,.208,.913]],!1,f),D([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,v),D([[.096,.139,.904],[.078,.143,.906]],!0,f);for(let h of[-1,1]){P(xe(12,x=>{let y=De(-.922,.92,x),_=.958+.043*St(x,6);return[[h*.857,.167,y],[h*_,.125,y],[h*_,.072,y],[h*.858,.074,y]]}),v),P(xe(12,x=>{let y=De(-.922,.92,x),_=.961+.043*St(x,6);return[[h*_,.108,y],[h*_,.079,y]]}),f),P([[[h*.895,.119,-2.242],[h*.924,.226,-2.089],[h*.91,.101,-1.984]],[[h*.88,.12,-2.241],[h*.908,.233,-2.087],[h*.894,.101,-1.988]]],v);for(let x=0;x<3;x++){let y=h*(.083+x*.143);P([[[y,.178,2.342],[y,.059,2.416],[y,.063,2.127]],[[y+.022,.178,2.342],[y+.022,.059,2.416],[y+.022,.063,2.127]]],m)}}}D([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,p),D([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,rt);let Se=a?.464:l?.437:o?.476:.457,Ee=l?.098:.119,Ue=l?.244:.261;ke(0,Ue,Se,Ee,.046,.064,xt,!1,-.52),Ge(0,Ue,Se+.018,Ee+.012,.047,.083,.021,o?v:g,!1,-.52);for(let h=-3;h<=3;h++)Oe(-Se+.057,Se-.057,Ue+Ee*h*.228,.004,.068,At,!1);J(0,Ue,Se-.06,Ee-.014,.076,a?.048:.041);let Je=a?.272:l?.242:.293,Xe=a?.377:.449,$e=Xe*.278;ke(0,Je,Xe*.5+.017,$e*.5+.015,.012,.099,tt,!1),Ge(0,Je,Xe*.5+.014,$e*.5+.011,.009,.102,.006,At,!1);for(let h of[-1,1])Qe(h*.139,Je,.019,.072,.087,rt,!1);ke(0,.361,.374,.153,.044,.059,[p[0]===14942473?6883599:3487811,.44],!0,.29),ke(0,.361,.347,.137,.042,.066,rt,!0,.24),ke(0,.363,.276,.084,.008,.076,xt),Ge(0,.361,.36,.144,.042,.068,.017,m,!0,.24),Ge(0,.363,.277,.087,.014,.079,.008,T);for(let h of[-1,1]){ke(h*.142,.474,.051,.014,.008,.075,xt),Oe(h*.142-.034,h*.142+.034,.471,.004,.077,[16773070,.37,-.7]);let x=a?.451:c?.325:.292,_=Pe(h*(a?.452:.634),K),b=a?[[x-.055,.565],[x-.008,.587],[x,.699],[x,.814]]:[[x-.055,.565],[x-.008,.587],[x,.699],[x+.008,.764],[x+.086,.796],[.568,.812],[.613,.826]];l||M([...b.map(([U,O])=>[h*U,O,He(U,O,!0,.006)]),_],.003,tt,4)}ke(0,.811,.153,.019,.015,.009,tt),ke(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let h of[-1,1])M(xe(10,x=>{let y=h*De(.496,.858,x),_=.553-.006*x;return[y,_,He(y,_,!0,.029)]}),.0028,tt,4);let vt=a?.399:l?.815:c?.271:.238;M(xe(22,h=>{let x=De(-vt,vt,h);return[x,.566,He(x,.566,!0,.021)]}),.004,tt,4);let ze=(h,x,y,_)=>{let b=(h?K:$)+(h?y:-y),U=[[0,-.77],[-1,.517],[-.905,.65],[.905,.65],[1,.517],[0,-.77]],O=(z,X)=>U.map(([ce,fe])=>[_*ce*z,x+_*fe*z,b+X*(h?1:-1)]);P([O(1,-.012),O(1,0),O(.824,.003)],qt),P([O(.837,.003),O(.002,.004)],m),P([O(.57,.005),O(.28,.007)],o?f:R)};ze(!1,l?.431:a?.546:c?.556:.454,a?.057:c?.052:.023,l?.041:.049),l||ze(!0,.709,.021,.051);function st(h,x,y,_){let b={T:["0979","3930"],K:["0009","0379","3470"],R:["00096978756404","3470"],S:["79190806156473716000"],0:["010819697871601001"],1:["173930"],2:["081969787654130170"],3:["096978716000","2474"],4:["290474","5950"],6:["79190801106071736404"]},U=.0046;for(let O=0;O<h.length;O++){let z=h[O],X=x+U*(O*10-5*h.length+1);for(let ce of b[z]){let fe=[];for(let se=0;se<ce.length;se+=2){let ge=X+U*(+ce[se]+.146*ce[se+1]),te=y+U*(ce[se+1]-4.5);fe.push([ge,te,He(ge,te,!0,_)])}M(fe,.0046,z==="S"?f:qt,5)}}}let ft=["T24","T24S","R32","K16","S30"][n];if(l?st(ft,0,.665,.074):st(ft,.588,.437,.063),l){ke(0,.663,.829,.09,.032,.026,xt),ke(0,.66,.812,.066,.024,.033,[6294292,.59]);for(let h of[.637,.674])ke(0,h,.785,.011,.008,.045,[16721430,.46,1.17]);ke(0,.667,.161,.042,.011,.06,rt);for(let h=-16;h<=16;h++)Pt(h)<4||Qe(h*.046,.656,.004,.04,.047,[14957087,.42,.61])}if(a){ke(0,.541,.371,.105,.023,.016,xt,!1),J(0,.541,.328,.088,.021,.04);for(let h of[.484,.53,.576])ke(0,h,.35,.006,.003,.024,At,!1);ke(0,.798,.277,.025,.009,.024,v),ke(0,.809,.141,.011,.009,.036,[16586782,.38,1.19])}else if(c){ke(0,.556,.307,.079,.027,.013,xt,!1,.38),Ge(0,.556,.322,.092,.034,.031,.013,rt,!1,.38),J(0,.556,.295,.068,.024,.037);for(let h of[.531,.584])Oe(-.296,.296,h,.006,.031,At,!1)}for(let h of[-1,1]){let x=h*(l?.597:.638),y=l?.224:.268;ke(x,y,.115,.072,.026,.061,xt,!1,-.36),Ge(x,y,.128,.084,.032,.079,.012,o||l?m:g,!1,-.36);for(let O=-1;O<=1;O++)Oe(x-.093,x+.093,y-.019+O*.021,.005,.071,At,!1);Oe(x-.082,x+.082,y+.039,.014,.071,S,!1);for(let O=-3;O<=3;O++)Qe(x+O*.02,y+.039,.003,.014,.073,[16764514,.43,-.97],!1);let _=a?.55:l?.389:c?.56:.455;if(l){let O=-h*.085;ke(h*.555,_,.225,.055,.016,.028,xt,!1,0,O),ke(h*.56,_,.207,.035,.011,.035,Ns,!1,0,O),Ge(h*.555,_,.234,.061,.02,.036,.011,At,!1,0,O);for(let z=-2;z<=2;z++){let X=h*(.558+z*.075),ce=_-.0065*z;ke(X,ce,.034,.019,.009,.044,[6198715,.91,-.91],!1,0,O),ke(X,ce,.029,.009,.005,.047,C,!1,0,O)}}else if(a){Ge(h*.589,_,.223,.117,.023,.027,.016,tt,!1),ke(h*.589,_,.205,.102,.015,.019,qt,!1),ke(h*.548,_,.146,.082,.012,.028,[9676468,.66,-.83],!1),ke(h*.548,_,.122,.061,.036,.033,C,!1),ke(h*.742,_,.041,.082,.01,.028,S,!1);for(let z=-6;z<=6;z++)Qe(h*(.548+.021*z),_,.003,.077,.035,[11979743,.47,-.88],!1);for(let z=-2;z<=2;z++)Oe(h*.742-.036,h*.742+.036,_+z*.028,.004,.033,[16764529,.52,-.95],!1);let O=h*.343;je(O,.256,!1,[[.097,.073],[.096,.104],[.087,.109]],m,22),je(O,.256,!1,[[.087,.109],[.077,.116],[.071,.114]],qt,22),je(O,.256,!1,[[.072,.114],[.051,.118],[0,.122]],[16757548,.67,-1.06],22);for(let z=-2;z<=2;z++)Qe(O+z*.023,.256,.004,.071-.006*z*z,.124,rt,!1);Oe(O-.068,O+.068,.256,.004,.125,rt,!1)}else{let O=h*(c?.564:.539),z=h*(c?.056:.086),X=c?.089:.078,ce=c?.244:.224;Ge(O,_,ce+.008,X+.007,c?.028:.073,.029,.012,o?rt:At,!1,.26,z),ke(O,_,ce,X,c?.023:.071,.018,tt,!1,.26,z),ke(O,_,ce-.011,X-.01,c?.018:.063,.022,Ns,!1,.26,z),o&&Oe(O-.176,O+.176,_-.044,.008,.055,[9622783,.48,-1.1],!1,z);for(let fe=0;fe<(c?2:3);fe++){let se=h*(c?.431+.152*fe:.426+.111*fe),ge=_+z*(se-O)+(o?.009:0),te=(c?.066:fe===1?.052:.047)*(o?.92:1),Z=(ee,me)=>je(se,ge,!1,ee.map(([Be,Ye])=>[te*Be,Ye]),me,16);Z([[1.05,.022],[1,.035],[.876,.041]],qt),Z([[.886,.041],[.756,.032],[.536,.032]],[3888491,1.11]),Z([[.692,.032],[.647,.042],[.57,.049]],[10473192,.53,-.98]),Z([[.579,.049],[.327,.054],[0,.056]],C);for(let ee=0;ee<7;ee++){let me=gt*ee/7;Qe(se+.806*te*yt(me),ge+.806*te*lt(me),.002,.004,.042,R,!1)}}if(c){let fe=h*.739;ke(fe,_+.013,.047,.057,.013,.033,S,!1);for(let se=-2;se<=2;se++)Qe(fe+se*.016,_+.013,.003,.052,.034,[16763501,.4,-.92],!1)}}let b=h*.59,U=.665;if(a){Ge(h*.665,U,.185,.176,.028,.033,.014,tt),ke(h*.665,U,.173,.169,.022,.02,xt),ke(h*.665,U+.001,.159,.153,.015,.026,[7343379,.63]);for(let O=0;O<3;O++){ke(h*.663,.579+.092*O,.142,.037,.009,.031,O===2?[16023585,.41,-.89]:[16524321,.51,1.02]),ke(h*.663,.571+.092*O,.131,.006,.003,.038,O===2?[16764529,.41,-1]:[16740708,.38,.96]);let z=O===2?[11951385,.51,-.91]:[11999506,.45,.91];for(let X=-5;X<=5;X++)Qe(h*.663+X*.025,.579+.092*O,.004,.032,.04,z)}}else if(l)for(let O=0;O<3;O++)ke(h*(.611+.067*O),U,.016,.054,.01,.053,[16725787,.45,.94]);else if(c){Ge(b,U,.25,.119,.028,.032,.013,tt),ke(b,U,.241,.109,.021,.015,xt),ke(b,U,.228,.098,.016,.022,[6623774,.41]);for(let O=0;O<3;O++){ke(h*(.494+.12*O),U,.051,.079,.014,.033,[15931167,.34,.91]),ke(h*(.494+.12*O),U,.025,.066,.013,.039,[16538679,.12,.94]);for(let z=-3;z<=3;z++)Oe(h*(.494+.12*O)-.046,h*(.494+.12*O)+.046,U+z*.018,.003,.043,z===0?F:[14361626,.48,.76])}ke(h*.401,U,.027,.079,.015,.035,qt)}else{Ge(b,U,.274,.116,.106,.032,.012,m,!0,.015,-h*.031),ke(b,U,.266,.108,.102,.013,xt,!0,.015,-h*.031),ke(b,U,.258,.099,.095,.022,[3215642,.64],!0,.015,-h*.031);for(let O=0;O<4;O++){let z=o||O===1||O===2,X=h*[.389,.514,.67,.791][O],ce=U+.006*(1-O),fe=O===1||O===2?.079:.051,se=(ge,te)=>P(ge.map(([Z,ee])=>xe(20,me=>{let Be=X+fe*Z*yt(gt*me),Ye=ce+fe*Z*lt(gt*me);return[Be,Ye,He(Be,Ye,!0,.026+ee)]})),te);se([[1.045,0],[1,.006],[.952,.011]],tt),se([[1.015,.004],[.985,.011],[.935,.014]],T);for(let ge=0;ge<12;ge++){let te=gt*ge/12,Z=fe*.872,ee=X+Z*yt(te),me=ce+Z*lt(te);Qe(ee,me,.003,.004,.051,z?[16755317,.32,1.08]:O?S:qt)}z?(se([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),se([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),o?(se([[.767,.026],[.682,.029]],[16741690,.1,.93]),se([[.686,.029],[.442,.025],[0,.023]],[4589581,.26,.65])):(se([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),se([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),se([[.23,.031],[0,.032]],[16745057,.1,1]))):(se([[.962,.01],[.74,.021],[.59,.024]],[O?7418161:6580344,.78]),se([[.61,.023],[0,.025]],[O?10105632:2962503,.55]))}}}let ct=l?[-.625,.625]:o?[-.625]:a?[-.598]:[-.656,-.515];for(let h of ct){let x=o?.091:a?.064:l?.077:.061,y=K+(r?.188:.142),_=(b,U)=>P(b.map(([O,z])=>xe(22,X=>{let ce=.163+O*x*lt(gt*X);return[h+O*x*yt(gt*X)*(l?1.31:1),ce,y+z+.157*(ce-.163)]})),U);_([[1.13,-.135],[1.12,-.076],[.993,-.073]],m),_([[1,-.086],[1,-.022],[1.022,-.009]],o?[3762599,1.42]:At),_([[1.023,-.011],[1.013,-.003],[.95,0],[.853,-.003],[.825,-.009]],qt),_([[.831,-.009],[.821,-.022],[.818,-.047]],tt),_([[.83,-.045],[.79,-.087],[0,-.087]],xt)}let nt=[],k=h=>go(u,h,n,i);for(let h of[-1,1]){let x=k(h);for(let y of[Y,N]){let _=y===Y?x:x.clone();_.position.set(h*(y===Y?.796:.81),q,y),_.rotation.order="YXZ",d.add(_),nt.push(_),xo({surface:I,strip:P,pipe:M,ellipse:B},h,_.position.x,q,y,n,i)}}if(d.add(G()),a){let h=d.children.at(-1).geometry,x=h.attributes.position;for(let y=0;y<x.count;y++)x.setZ(y,A(x.getZ(y)));h.computeVertexNormals();for(let y of nt)y.position.z=A(y.position.z)}let oe=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||["NP 0024","NP 0025","NP 0032","NP 0016","NP 0030"][n];for(let h of[!0,!1]){let x=oi(512,142,(_,b,U)=>{_.fillStyle=h?"#f9ae19":"#f5f4ef",_.fillRect(0,0,b,U),_.fillStyle="#121317",_.font="bold 122px Arial, sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText(oe,256,79,469);for(let O of[11,501])for(let z of[12,130])_.beginPath(),_.arc(O,z,4,0,gt),_.fill()});x.colorSpace=Qt;let y=new Bt(new yn(h?.516:Xe,h?.143:$e),new vn({map:x}));h?y.position.set(0,.363,K+.084-(a?.335:0)):(y.rotation.y=dt,y.position.set(0,Je,$-.109+(a?.235:0))),d.add(y)}let _e=oi(128,256,(h,x,y)=>{h.filter="blur(7px)",h.fillStyle="#000",h.fillRect(19,22,x-38,y-44)}),L=new Bt(new yn(2.98,5.68),new vn({transparent:!0,map:_e,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));a&&(L.scale.y=.88),L.position.y=.013,L.rotation.x=-dt*.5,L.renderOrder=-2,d.add(L);let Q=oi(128,256,(h,x,y)=>{for(let _ of[!1,!0]){let b=h.createRadialGradient(64,64,0,64,64,64);for(let[U,O]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])b.addColorStop(U,(_?"rgba(180,218,255,":"rgba(252,18,8,")+O+")");h.fillStyle=b,h.fillRect(0,0,x,y/2),h.translate(0,y/2)}});Q.colorSpace=Qt;let ne=new vn({transparent:!0,blending:Kn,map:Q,depthWrite:!1,vertexColors:!0}),ie=ne.clone();function de(h,x,y,_,b,U,O){let z=new gn,X=[],ce=[],fe=[];for(let te of[-1,1])for(let Z of[!1,!0]){let ee=X.length/3;for(let me=0;me<4;me++){let Be=me%2,Ye=me>>1,ht=te*(Z?.539:.584)+h*(Be-.5)*(Z&&!U?-1:1),ut=x*(Ye-.5),Et=0;Z&&U?ut+=2*b+.32:Z?(ut=ut*.78+(l?.389:c?.56:.455)-_,Et=$-.042-b+(a?.235:0)):a&&(Et=-.335),X.push(ht,ut,Et),ce.push(Be,(Z?0:.5)+Ye*.5)}fe.push(ee,ee+1,ee+2,ee+2,ee+1,ee+3)}z.setIndex(fe),z.setAttribute("position",new hn(X,3)),z.setAttribute("uv",new hn(ce,2));let se=new cn(new Float32Array(16*4).fill(1),4);z.setAttribute("color",se);let ge=new Bt(z,y);return ge.position.set(0,_,b),ge.rotation.x=U,ge.renderOrder=O,d.add(ge),(te,Z)=>{if(!(se.getW(0)===Math.fround(te)&&se.getW(4)===Math.fround(Z))){for(let ee=0;ee<16;ee++)se.setW(ee,ee&4?Z:te);se.needsUpdate=!0}}}let re=de(.86,.55,ne,.665,K+.079,0,2),be=de(.9,3.7,ie,.017,2.68,-dt/2,1);return d.userData.update=({speed:h=0,brake:x=0,steer:y=0,rain:_=!1,night:b=!0,dt:U=.016,s:O,period:z=40})=>{u.uniforms.stop.value=x,u.uniforms.dark.value=b?1:0,u.uniforms.wet.value=_?1:0;let X=(O??0)%z,ce=X>z*.5?X-z:X;u.uniforms.lamp.value.set(-2.15,5.7,ce).normalize().applyQuaternion(d.quaternion),u.uniforms.power.value=b?O===void 0?.55:Math.exp(-ce*ce*.007):0,u.uniforms.progress.value=O??0,re((b?.57:.16)+x*.65,b?.65:.11),be(_?(b?.6:.22)+x*.35:(b?.18:.04)+x*.22,_?b?.46:.12:b?.09:.015);for(let fe of nt)fe.rotation.x=(fe.rotation.x-U*h/(3.6*q))%gt,fe.position.z<0&&(fe.rotation.y=-.35*y)},d.userData.update({}),d}var{PI:Kx,sin:Hi,cos:Tp,max:_n,min:Cn,round:gr,abs:Ke,sqrt:Gi,atan2:jx}=Math,Nu=Kx*2,Fu=.14,vo=(n,e)=>n-e*Math.floor(n/e),xn=n=>Cn(1,_n(0,n));function Qx(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var ha;function wp(n){let{width:e,height:t}=n;return{w:e,h:t,data:n.getContext("2d").getImageData(0,0,e,t).data}}function ev(n,e,t){let i=Ac(n,e),s=[];return i.updateMatrixWorld(!0),i.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry,a=r.material,l=o.attributes;if(!l.position||!o.index)return;!ha&&a.uniforms?.env?.value?.image&&(ha=wp(a.uniforms.env.value.image));let c=a.map?.image?wp(a.map.image):null;if(!c&&!l.tint)return;let d=l.position.clone().applyMatrix4(r.matrixWorld).array,u=l.normal?.clone().applyNormalMatrix(new Tt().getNormalMatrix(r.matrixWorld)).array,p=o.index.array,g=l.tint&&Ke(r.position.x)>.48&&Ke(r.position.z)>.75&&r.position.y>.23?r.position.toArray():null;g&&r.position.x<0&&r.position.z<0&&(t[3]=[r.position.x-.122,r.position.y,r.position.z]),s.push({pos:d,normal:u,index:p,tex:c,wheel:g,wrap:a.uniforms?.wrap?.value||0,wing:a.uniforms?.wingShade?.value||0,uv:l.uv?.array,tint:l.tint?.array,shine:l.shine?.array})}),s}var ls=null;function tv(n,e){if(!ls||ls.face.length<n||ls.xyz.length<e){let t=_n(n,ls?.face.length||0);ls={face:new Int32Array(t),depth:new Float32Array(t),s:new Float32Array(t),t:new Float32Array(t),xyz:new Float32Array(_n(e,ls?.xyz.length||0))}}return ls.face.fill(0,0,n),ls.depth.fill(-100,0,n),ls}function nv(n,e,t,i,s,r,o,a,l,c,d,u){let{pos:p,index:g}=n,{xyz:v,face:w,depth:m,s:f,t:A}=e;if(n.wheel){let[I,M,P]=n.wheel,B=.41*s,G=d+s*(o*I-r*P),V=u+s*(a*(r*I+o*P)-l*M);if(G<-B||G>t+B||V<-B||V>i+B)return}for(let I=0;I<p.length;I+=3){let M=p[I],P=p[I+1],B=p[I+2],G=r*M+o*B;v[I]=d+s*(o*M-r*B),v[I+1]=u+s*(a*G-l*P),v[I+2]=l*G+a*P}for(let I=0;I<g.length;I+=3){let M=g[I]*3,P=g[I+1]*3,B=g[I+2]*3,G=v[M],V=v[M+1],T=v[M+2],R=v[P],E=v[P+1],S=v[B],C=v[B+1],F=_n(0,Math.ceil(Cn(G,R,S))),Y=Cn(t-1,Math.floor(_n(G,R,S)));if(F>Y)continue;let N=_n(0,Math.ceil(Cn(V,E,C))),q=Cn(i-1,Math.floor(_n(V,E,C)));if(N>q)continue;let W=(R-G)*(C-V)-(E-V)*(S-G);if(Ke(W)<1e-5)continue;let $=1/W,K=(C-V)*$,ve=(G-S)*$,he=(V-E)*$,we=(R-G)*$,le=v[P+2]-T,ue=v[B+2]-T;for(let ae=N;ae<=q;ae++){let Me=K*(F-G)+ve*(ae-V),Pe=he*(F-G)+we*(ae-V),Te=ae*t+F;for(let Ne=F;Ne<=Y;Ne++,Te++,Me+=K,Pe+=he){if(Me<-1e-5||Pe<-1e-5||Me+Pe>1.00001)continue;let Re=T+Me*le+Pe*ue;Re<=m[Te]||(m[Te]=Re,w[Te]=c+I,f[Te]=Me,A[Te]=Pe)}}}}function iv(n,e,t,i,s,r,o,a){let l=e.id;i=.82+(i-.82)*e.roofScale,o*=e.roofScale;let c=l===3||l===9,d=l===8,u=d?1.01:c?1.87:l===5?1.77:1.44;s+=d?.31:c?.1:0;let p=Ke(r)<5e-4?100:((r<0?-.782:.782)-t)/r,g=Ke(a)<5e-4?100:((a<0?-.965:u)-s)/a,v=_n(.005,Cn(p,g)),w=p<g,m=i+v*o,f=w?s+a*v:Ke(t+r*v),A=w?Cn(1.231,.834+(f+.84)*.65,.824+(u-f)*.59):1.219-.045*f-.49*xn((f-.49)/.21),I=w?.84+.025*f:a<0?.852:.884,M=xn(Cn(A-m,m-I)*30);w&&(M*=xn((Ke(f-(l===7?.136:.335)-.12*(1.2-m))-.038)*35));let P=.038+M*(.15+.085*xn((m-.84)*2.4))+.06*xn(1-Ke(m-I+.018)*35),B=0,G=(.802-i)/o;if(G>0&&G<v){let R=s+G*a;R<-.394&&(v=G,P=.116-.055*xn(1-Ke(R+.713)*27)),R>.76&&(v=G,P=.059)}for(let R=0;R<4;R++){let E=R>1,S=E?.088:.119,C=E?.104:.278,F=E?.136:.246,Y=(t-(R%2?.356:-.356))/F,N=(i-(E?1.119:.781))/C,q=(s-(E?.348:.286+.26*(i-.81)))/S,W=r/F,$=o/C,K=(a-(E?0:.26*o))/S,ve=W*W+$*$+K*K,he=Y*W+N*$+q*K,we=he*he-ve*(Y*Y+N*N+q*q-1);if(we<=0)continue;let le=(-he-Gi(we))/ve;if(le<=.001||le>=v)continue;v=le;let ue=Y+W*le,ae=N+$*le,Me=q+K*le,Pe=1-xn(-(ue*W+ae*$+Me*K)/Gi(ve));P=.056+.105*_n(0,-.35*ue+.84*ae+.34*Me)+.102*Pe*Pe+.053*xn((Ke(ue)-.55)*3.5),B=.15*xn(1-Ke(Ke(ue)-(E?.72:.61)+.075*ae)*16)}let V=(-.271-s-.415*(i-.834))/(a+.415*o);if(V>0&&V<v){let R=t+V*r-.356,E=(i+V*o-.834)*1.082,S=Gi(R*R+E*E);(Ke(S-.154)<.019||S<.054||S<.15&&Cn(Ke(E+.042-.22*Ke(R)),_n(E,Ke(R)))<.014)&&(v=V,B=0,P=.038+.16*xn((S-.151)*44)+(S>.066&&S<.148?.084:0))}let T=(-.2-s)/a;if(T>0&&T<v){let R=Ke(t+T*r),E=i+T*o-1.148;(R<.11&&Ke(E)<.035||R<.011&&E>.02)&&(P=a<0&&R<.1&&Ke(E)<.027?.17:.035,B=0)}n[0]=P*.84+B,n[1]=P*1.12+B*.36,n[2]=P*1.43+B*.16}var Uu=n=>n>.78?199+57*(n-.78)/(n-.556):255*n;function sv(n,e,t,i,s,r,o,a,l,c,d,u,p){let g=p?4.9:7.7,v=l?.126:0,w=s*a*g+(p?p[0]:0),m=o*g+(p?p[1]:0),f=r*a*g+(p?p[2]:0),A=ha.w,I=ha.h,M=A*4,P=l?1.015:.91,B=[0,0,0],{face:G,s:V,t:T}=t,R=ha.data;for(let E=0;E<i;E++){let S=G[E];if(!S)continue;let C=e[(S>>>24)-1],F=S&16777215,Y=C.index,N=Y[F],q=Y[F+1],W=Y[F+2],$=V[E],K=T[E],ve=1-$-K,he=E*4;if(C.tex){let de=C.uv,re=C.tex,be=xn(ve*de[N*2]+$*de[q*2]+K*de[W*2]),h=1-xn(ve*de[N*2+1]+$*de[q*2+1]+K*de[W*2+1]),x=4*(gr(h*(re.h-1))*re.w+gr(be*(re.w-1)));n[he]=re.data[x],n[he+1]=re.data[x+1],n[he+2]=re.data[x+2],n[he+3]=255;continue}let we=N*3,le=q*3,ue=W*3,ae=C.normal,Me=C.tint,Pe=C.shine,Te=ve*Me[we]+$*Me[le]+K*Me[ue],Ne=ve*Me[we+1]+$*Me[le+1]+K*Me[ue+1],Re=ve*Me[we+2]+$*Me[le+2]+K*Me[ue+2],Fe=Pe[N*2],Ve=Pe[N*2+1];if(Ve!==0&&Ve<3){if(Ve>0&&Ve<2||Ve<0&&Re>Te){let re=(Ve<0?2:0)+(C.pos[N*3]>0?1:0),be=c[re];be.x+=E%d,be.y+=Math.floor(E/d),be.area++}let de=Ve<0?-Ve*(l?.975:1.12):Ve<2?Ve*(l?1:1.12):.25;n[he]=255*Te*de,n[he+1]=255*Ne*de,n[he+2]=255*Re*de,n[he+3]=255;continue}let j=ve*ae[we]+$*ae[le]+K*ae[ue],He=ve*ae[we+1]+$*ae[le+1]+K*ae[ue+1],ke=ve*ae[we+2]+$*ae[le+2]+K*ae[ue+2],Ge=ve*C.pos[we]+$*C.pos[le]+K*C.pos[ue],Oe=ve*C.pos[we+1]+$*C.pos[le+1]+K*C.pos[ue+1],Qe=ve*C.pos[we+2]+$*C.pos[le+2]+K*C.pos[ue+2],je=w-Ge,J=m-Oe,D=f-Qe,Ae=1/Gi(je*je+J*J+D*D);je*=Ae,J*=Ae,D*=Ae;let Se=j*je+He*J+ke*D,Ee=(Se<0?-1:1)/Gi(j*j+He*He+ke*ke+1e-10);j*=Ee,He*=Ee,ke*=Ee,Se=xn(Se*Ee);let Ue=1-Se,Je=.055+.82*Ue*Ue*Ue*Ue*Ue,Xe=2*j*Se-je,$e=2*He*Se-J,vt=2*ke*Se-D,ze=Ke(Ge),st=Ve>4.49&&Ve<6.51,ft=1;if(st){if(Ve>4.5&&Ve<5.5){if(C.wrap===1){let re=Cn(Ke(ze-.16)-.115,Ke(ze-.312)-.012),be=xn(.5-re*(l?130:65));Te+=(.986-Te)*be,Ne+=(.99-Ne)*be,Re+=(1-Re)*be,Fe+=(.68-Fe)*be}else if(C.wrap===2){if(Qe<-.916?Oe>.438&&ze<.715:Qe>1.07?Oe>.536&&ze<.805:Oe>.786&&ze<.777){let re=l?.017*Hi((ze+Oe-Qe*.75)*215)*Hi((ze+Oe+Qe)*133):0;Te=.06+re,Ne=.075+re,Re=.098+re,Fe=.69}}else if(C.wrap===3){let re=0;if(Oe<.83&&ze>.79){let be=Qe+.96-Oe*1.22,h=xn((Qe+.59)/1.52),x=Ke(.195+.42*h*h*(3-2*h)-Oe);x<.163&&Qe<1.28&&Qe>-.94&&(re=1),x<.092&&Qe<1.32&&Qe>-.94&&(re=2),(Ke(be-.49)<.21||Ke(be-.82)<.045)&&(re=3),Ke(be-.16)<.064&&(re=2)}if(Qe>1.69&&Oe<.81){let be=ze-.205-.44*Oe;Ke(be)<.145&&(re=1),Ke(be)<.119&&(re=3),Ke(be-.203)<.034&&(re=2)}if(Qe<-.94&&ze<.75&&Oe>.35){let be=ze+.198*Qe;Ke(be)<.075&&(re=2),Ke(be-.15)<.042&&(re=3)}re===1&&(Te=.05,Ne=.06,Re=.1),re===2&&(Te=.99,Ne=.99,Re=.99),re===3&&(Te=1,Ne=.27,Re=.035)}else if(C.wrap>=4){let re=ve*C.pos[we]+$*C.pos[le]+K*C.pos[ue],be=ze,h=Oe,x=Qe,y=0,_=be>.79&&h<.824&&Ke(x)<1.78;if(C.wrap===4){let b=re-.315;if((Ke(b)<.154||Ke(b+.211)<.021)&&(y=1),_){let U=h-.422-.112*x+.057*Hi(3.8*x);Ke(U)<.187&&Ke(x)<1.28&&(Ke(U)>.168||vo(Math.floor((U+.168)/.112)+Math.floor((x-.38*h)/.135),2)<1)&&(y=1),Ke(U+.24)<.025&&(y=1)}else x>1.68&&h<.84&&re<-.12&&vo(Math.floor(re/.093)+Math.floor(h/.093),2)<1&&h>.255&&h<.81&&(y=1)}else if(C.wrap===5){if(_){let b=x-1.82*h,U=h-.432-.127*x;Ke(U)<.155&&(y=2),Ke(U+.192)<.013&&(y=3);let O=vo(b+.14,.372);Ke(U+.069*Hi(13*b))<.278&&O<.095&&(y=3),Ke(U)<.3&&O>.154&&O<.176&&(y=4)}else if(be<.773){let b=x>1.87||x<-1.97?h:x*.78,U=vo(re+.38*b,.38);U<.139&&(y=2),U<.061&&(y=3),U>.194&&U<.212&&(y=4)}}else if(C.wrap===6)if(_){let b=h-.287-.534*Ke(x+.25);b<.034&&Ke(x)<1.13&&h>.237+.084*x&&(y=1),(Ke(b)<.071||Ke(b-.145)<.017)&&(y=5),Ke(b+.079)<.012&&(y=6)}else{let b=be-.265-.524*Ke(h-.61);(h>.81||Ke(x)<1.78)&&(b=be-.382-.14*(Ke(x)-1.36)),b>.03&&b<.17&&(y=1),(Ke(b)<.052||Ke(b-.16)<.014)&&(y=5),Ke(b+.058)<.01&&(y=6)}else if(C.wrap===7){let b=_?x:re,U=h-.363-.092*Hi(b*5.3+.3)-.043*Hi(b*8.6)-(_?.104*x:0);if(h<.81&&(_||Ke(x)>1.88)&&(U<.107&&(y=2),U<.023&&(y=7),(Ke(U+.049)<.025||Ke(U-.126)<.022)&&(y=3),U<-.128&&(y=2)),be<.768&&h>.61&&Ke(x)<1.9){let O=re+.26+.156*Hi(x*3.61);Ke(O)<.092&&(y=2),Ke(O-.093)<.043&&(y=7),Ke(O+.14)<.019&&(y=3)}}else if(C.wrap===8){let b=re+.319;if(Ke(b)<.113&&(y=6),(Ke(b+.175)<.033||Ke(b-.156)<.014)&&(y=5),_&&Ke(x)<1.55){let U=h-.414-.156*x,O=x-1.29*h+.362;Ke(U)<.149&&(y=8),(Ke(U)<.078||Ke(O)<.106)&&(y=6),(Ke(U-.149)<.021||Ke(O+.24)<.044||Ke(O-.204)<.025)&&(y=5)}}else if(C.wrap===9){if(_){let b=Cn(1,_n(0,(x+.49)*.71)),U=1.13*(h-.558-.168*b*b*(3-2*b));U+=.16*_n(0,Ke(x)-1.09),U<.137&&U>-.141&&(y=8),U<.119&&U>.013&&(y=5),U<.004&&U>-.118&&(y=9),Ke(U-.14)<.016&&(y=6)}else if(be<.78||x>1.78){let b=re-.366;if(Ke(b)<.13&&(y=8),b>.005&&b<.116&&(y=9),b<-.004&&b>-.114&&(y=5),Ke(b+.155)<.017&&(y=6),x>1.78&&re<-.28&&h<.54){let U=h-.236-.14*be;Ke(U)<.112&&(y=9),U>.015&&U<.112&&(y=5),Ke(U-.151)<.016&&(y=6)}}}else if(C.wrap===10){if(_){let b=x+.77,U=h-.245-.088*b-.113*b*b,O=h-.641+.095*b-.092*b*b;U<.113&&U>-.094*b&&(y=10),U<.112&&U>.111-.109*b&&(y=11),Ke(U-.177)<.016&&x>-.76&&(y=10),O<.008&&O>-.174+.101*b&&x>-1.46&&(y=11),O<-.041&&O>-.145+.097*b&&x>-1.49&&(y=10)}else if(be<.802||Ke(x)>1.78){let b=be-.281-.17*Ke(x-.53)-.12*(.62-h);if(b>-.153&&b<.046&&be<.795&&(y=10),b>-.068&&b<.076&&be<.795&&(y=11),Ke(b+.201)<.016&&(y=11),x>1.78&&h<.73){let U=h-.159-.36*be;Ke(U)<.097&&be>.155&&(y=10),Ke(U-.035)<.03&&be>.26&&(y=11)}}}else if(C.wrap===11)if(_){let b=x-1.27*h,U=x+.732*h;b>-.681&&U<1.47&&(y=12),b>-.97&&b<-.728&&(y=13),b>-.565&&b<-.462&&(y=3),U>.77&&U<1.1&&(y=13),h<.225&&x<.93&&(y=13)}else{let b=re+.197*x-.26;b<-.195&&b>-.535&&(y=12),b>-.121&&b<.111&&(y=13),Ke(b+.61)<.025&&(y=13),x>1.82&&re>.093&&re-.64*h>.09&&(y=12),x>1.82&&re-.64*h>.26&&(y=13),x<-1.82&&re<-.31&&re+.71*h<-.07&&(y=13)}else if(C.wrap===12){let b=_?x:re,U=_?h-.414-.21*x:h-.354+.093*re,O=b-.77*U;!_&&Ke(x)<1.87&&(U=re+.139+.172*x,O=x-.77*U),Ke(U)<.196&&(y=15,vo(Math.floor((U+.195)/.13)+Math.floor(O/.151),2)<1&&(y=14)),Ke(U-.233)<.017&&(y=16),Ke(U+.229)<.015&&(y=14)}else if(C.wrap===13)if(_){let b=x-1.26*h,U=x+.82*h;(b<-.76&&U>-1.32||b>-.39&&b<-.095||b>.012&&b<.121)&&(y=1),(b<-.97&&b>-1.16||b>-.71&&b<-.612)&&(y=3),U>.12&&U<.385&&(y=3),(U>.23&&U<.34||h<.197)&&(y=1)}else{let b=re+.14-.16*x;if(x>1.69&&(b=re-.136-.53*(.92-h)),(Ke(b)<.193||Ke(b+.337)<.054)&&(y=1),(Ke(b+.063)<.054||Ke(b-.256)<.024)&&(y=3),x>1.86&&re<-.285&&h<.58){let U=vo(re+.67*h,.249);U>.094&&(y=1),U<.034&&(y=3)}}y===1&&(Te=.038,Ne=.046,Re=.073),y===2&&(Te=.023,Ne=.107,Re=.212),y===3&&(Te=.99,Ne=.999,Re=1),y===4&&(Te=.55,Ne=.93,Re=.984),y===5&&(Te=1,Ne=.69,Re=.147),y===6&&(Te=1,Ne=.932,Re=.786),y===7&&(Te=.02,Ne=.665,Re=.764),y===8&&(Te=.272,Ne=.018,Re=.063),y===9&&(Te=1,Ne=.316,Re=.047),y===10&&(Te=.009,Ne=.876,Re=.849),y===11&&(Te=.786,Ne=.891,Re=.972),y===12&&(Te=.037,Ne=.175,Re=.764),y===13&&(Te=.989,Ne=.056,Re=.101),y===14&&(Te=1,Ne=.182,Re=.521),y===15&&(Te=.123,Ne=.059,Re=.273),y===16&&(Te=1,Ne=.632,Re=.319)}}let de=C.wing*xn((Qe-1.52)/.31)*xn((2.21-Qe)/.29)*xn((1.06-Oe)/.15);ft=(.72+.28*xn((Oe-.1)/.46)-.37*de)*(.79+.21*xn((Oe-.12)/.56))}let ct=.5+.5*He,nt=_n(0,-.312*j+.843*He-.437*ke),k=_n(0,.509*j+.546*He+.666*ke),oe=_n(0,-.72*j+.375*He+.586*ke),_e=(.18+.45*ct+.31*nt+.2*k+.16*oe)*P,L=st?_e*(.7+.36*Gi(Se))*ft+.115*nt*ct:_e*(.89+.1*nt),Q=Te*L,ne=Ne*L,ie=Re*L;if(Fe>.015||Ve===7){let de=Xe+Ge*v,re=$e+(Oe-.75)*v,be=vt+Qe*v,h=(jx(be,de)/Nu+.5)*A,x=xn(.47-.45*re/Gi(de*de+re*re+be*be))*(I-1),y=h|0,_=x|0,b=4*(_*A+y%A),U=4*(_*A+(y+1)%A),O=R[b],z=R[b+1],X=R[b+2];if(l){let me=h-y,Be=x-_,Ye=(1-me)*(1-Be),ht=me*(1-Be),ut=(1-me)*Be,Et=me*Be;O=O*Ye+R[U]*ht+R[b+M]*ut+R[U+M]*Et,z=z*Ye+R[U+1]*ht+R[b+M+1]*ut+R[U+M+1]*Et,X=X*Ye+R[U+2]*ht+R[b+M+2]*ut+R[U+M+2]*Et}O*=O/65025,z*=z/65025,X*=X/65025;let ce=.509*Xe+.546*$e+.666*vt,fe=-.312*Xe+.843*$e-.437*vt,se=-.72*Xe+.375*$e+.586*vt,ge=ce>.88?.7*ce**82+.71*ce**540:0,te=(fe>.89?.39*fe**96+.7*fe**350:0)+(se>.81?.21*se**45+.84*se**410:0),Z=Fe*Fe,ee=ct*ct;if(Ve>6.9&&Ve<7.1){iv(B,u,Ge,Oe,Qe,-s*a,-o,-r*a);let me=(1-.55*Je)*(l?.94:.68),Be=(.18+.42*Je)*(l?1:.78),Ye=.36+ee;Q=B[0]*me+Be*O+.21*(ge+.72*te)+.032*Ye,ne=B[1]*me+Be*z+.21*(.93*ge+.88*te)+.056*Ye,ie=B[2]*me+Be*X+.21*(.87*ge+te)+.083*Ye}else{let me=Cn(1.1,Fe)*(l?.95:.8),Be=me*(.078+.19*Z+.58*Je),Ye=me*(.19+.46*Z),ht=me*Ue*Ue*Ue;if(Q+=O*Be+Ye*(ge+.72*te)+.06*ht,ne+=z*Be+Ye*(.93*ge+.88*te)+.08*ht,ie+=X*Be+Ye*(.87*ge+te)+.121*ht,st){let ut=.19*Cn(1,Fe);Q+=Te*O*ut+.026*ee,ne+=Ne*z*ut+.034*ee,ie+=Re*X*ut+.045*ee}}}n[he]=Uu(Q),n[he+1]=Uu(ne),n[he+2]=Uu(ie),n[he+3]=255}}function rv(n,e,t,i,s){let{parts:r,studio:o}=n,a=Hi(e),l=Tp(e),c=Hi(o?t===3?.068:Fu:.177),d=Gi(1-c*c),u=i/5.5,p=i*.5,g=s*.75,v=null;if(t>=2){v=n.anchors[t];let[P,B,G]=v;u=t===3?Cn(i/1.55,s/1.15):Cn(i/2.4,s/1.47),p=i*.5-u*(l*P-a*G),g=s*.5-u*(c*(a*P+l*G)-d*B)}let w=tv(i*s,n.vertexCount);for(let P=0;P<r.length;P++)nv(r[P],w,i,s,u,a,l,c,d,P+1<<24,p,g);let m=Qx(i,s),f=m.getContext("2d"),A=f.createImageData(i,s),I=Array.from({length:4},(P,B)=>({x:0,y:0,area:0,front:B>=2}));sv(A.data,r,w,i*s,a,l,c,d,o,I,i,n,v),m.lights=I.filter(P=>P.area>u*.08);for(let P of m.lights)P.x=P.x/P.area-p,P.y=P.y/P.area-g;f.putImageData(A,0,0),f.save(),f.globalCompositeOperation="destination-over",f.translate(p,g),f.scale(u,u*c),f.rotate(e);let M=f.createRadialGradient(0,0,.59,0,0,1.2);if(M.addColorStop(0,"#020309fa"),M.addColorStop(.5,"#030409c9"),M.addColorStop(1,"#02030a00"),f.scale(1.14,2.27),f.fillStyle=M,f.fillRect(-1.25,-1.25,2.5,2.5),f.restore(),o){f.save(),f.globalCompositeOperation="destination-over";for(let{wheel:P}of r)if(P){let[B,,G]=P;f.save(),f.translate(p+u*(l*B-a*G),g+u*c*(a*B+l*G)),f.scale(u*.28,u*.083);let V=f.createRadialGradient(0,0,.18,0,0,1);V.addColorStop(0,"#000108f0"),V.addColorStop(1,"#01010600"),f.fillStyle=V,f.fillRect(-1,-1,2,2),f.restore()}f.restore(),f.save(),f.globalCompositeOperation="lighter";for(let P of m.lights){f.save(),f.translate(p+P.x,g+P.y),f.scale(u*.4,u*.24);let B=f.createRadialGradient(0,0,0,0,0,1);B.addColorStop(0,P.front?"#a7d5ff4f":"#ff2e183d"),B.addColorStop(.4,P.front?"#82baff17":"#ff160813"),B.addColorStop(1,"#0000"),f.globalAlpha=Ke(l)*xn(P.area/(u*u*.008)),f.fillStyle=B,f.fillRect(-1,-1,2,2),f.restore()}f.restore()}return m}var ua=class{constructor(e,t,i=!1,s=1){if(this.id=e,this.studio=i,this.frames=new Map,this.small=s===0||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2,this.anchors=[null,null,[-.55,.54,-2.2],[-.91,.34,-1.285],[-.59,.69,2.22]],this.parts=ev(e,t,this.anchors),this.vertexCount=_n(...this.parts.map(u=>u.pos.length)),this.roofScale=.5/([1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37][e]-.82),!i)return;let r=0,o=0,a=Hi(Fu),l=Tp(Fu),c=[0,0,0,0],d=[0,0,0,0];for(let{pos:u,shine:p,tint:g}of this.parts)for(let v=0,w=0;v<u.length;v+=3,w+=2){let m=u[v],f=u[v+1],A=u[v+2],I=Gi(m*m+A*A);if(r=_n(r,I),o=_n(o,l*f+a*I),p&&m<-.28&&m>-.85&&f>.32){let M=p[w+1],P=A<-1.5&&M<0&&g[v+2]>=g[v]?c:A>1.5&&M>0&&M<2?d:null;P&&(P[0]+=m,P[1]+=f,P[2]+=A,P[3]++)}}for(let[u,p]of[[2,c],[4,d]])p[3]&&(this.anchors[u]=[p[0]/p[3],p[1]/p[3],p[2]/p[3]]);this.radius=r,this.top=o}scale(e,t,i){return e?Cn(.448*t/this.radius,.535*i/this.top,.375*i):Cn(.286*t/this.radius,.37*i/this.top,.242*i)}dispose(){for(let e of this.frames.values())e.width=0;this.frames.clear()}image(e,t=0,i=1120,s=630,r=!1){let{small:o,studio:a}=this,l=a?t>=2?720:360:48,c=(gr(e*l/Nu)%l+l)%l,d=this.frames,u,p;if(t>=2){let m=Cn(1.32,Gi((r?o?91e3:148e3:o?392e3:816e3)/(i*s)));u=_n(1,gr(i*m)),p=_n(1,gr(s*m))}else u=a?Cn(r?o?448:576:o?912:t?1400:1170,_n(480,gr(this.scale(t,i,s)*5.5*1.48))):o?316:404,p=gr(u*.54);let g=a?t+":"+u+":"+p+":"+c:c,v=d.get(g);if(v)d.delete(g);else{if(d.size>=(a?o?2:3:o?8:12)){let w=d.keys().next().value;d.get(w).width=0,d.delete(w)}v=rv(this,c*Nu/l,t,u,p)}return d.set(g,v),v}};var{floor:Rp,round:Cc,PI:ov,cos:fa,sin:jn,abs:Ec,atan2:Rc,exp:Ap,min:vr,max:Fs}=Math,xr=(n,e,t)=>n+(e-n)*t,Os=(n,e,t)=>vr(t,Fs(e,n));function av(n){let e=n.points,t=0;for(let i=0;i<e.length;i++){let s=e[Fs(0,i-1)],r=e[vr(i+1,e.length-1)],o=Rc(r.x-s.x,s.z-r.z);t+=Rc(jn(o-t),fa(o-t)),e[i].dir=t}}function cs(n,e,t=0,i=0){let s=Os(Rp(e*.5),0,n.points.length-2),r=e*.5-s,o=n.points[s],a=n.points[s+1],l=xr(o.dir,a.dir,r);return{s:e,x:xr(o.x,a.x,r)+fa(l)*t,y:xr(o.y,a.y,r)+i,z:xr(o.z,a.z,r)+jn(l)*t,d:l,w:xr(o.w,a.w,r),k:o.k}}var Ou={};function Ic(n){if(!Ou[n]){let e=new Image;e.src=ART[n],Ou[n]=e}return Ou[n]}var lv=(...n)=>Promise.all(n.map(e=>Ic(e).decode().catch(()=>null))),Ep=n=>"sky"+(n.day?n.rain?3:2:n.route===1||n.route===4?1:0);function cv(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var ku=[];function hv(n){if(ku[+n])return ku[+n];let e=Ic("trees"),t=cv(720,720),i=t.getContext("2d");if(!e.naturalWidth)return null;i.drawImage(e,0,0,720,720);let s=i.getImageData(0,0,720,720),r=s.data;for(let o=0;o<r.length;o+=4){let a=Os((r[o+3]-116)/60,0,1)*Os((154-vr(r[o],r[o+2]))/28,0,1);r[o+3]=Cc(255*a)}return i.putImageData(s,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=n?"#34314d33":"#051525c8",i.fillRect(0,0,720,720),ku[+n]=t}function Cp(n,e,t,i,s,r,o=!1,a=!1){let l=e.image(r),c=s*5.5/l.width;if(n.drawImage(l,t-l.width*.5*c,i-l.height*.75*c,l.width*c,l.height*c),a||o){n.save(),n.globalCompositeOperation="lighter";for(let d of l.lights)n.globalAlpha=d.front?a?.54:0:o?.95:.39,Ip(n,t+d.x*c,i+d.y*c,s*(d.front?.66:o?.61:.47),d.front?"172,219,255":"255,36,14");n.restore()}}function Ip(n,e,t,i,s){if(i<=0||e+i<0||e-i>n.canvas.width||t+i<0||t-i>n.canvas.height)return;let r=n.createRadialGradient(e,t,0,e,t,i);for(let[o,a]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(o,"rgba("+s+","+a+")");n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var Pc=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,i=1){clearTimeout(this.refine),this.quality=i;let s=vr(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][i]/e/t));this.canvas.width=Cc(e*s),this.canvas.height=Cc(t*s),this.w=e,this.h=t}clear(){clearTimeout(this.refine),this.lastView=null,this.canvas.style.display="none",this.scene=null,this.track=null;for(let e of[this.cart,this.own,this.other])e?.dispose();this.cart=this.own=this.other=this.rival=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e,t={}){this.clear(),this.scene="garage",this.canvas.style.display="block",this.cart=new ua(e,t,!0,this.quality)}showroom(e,t=0){let i=this.ctx,s=i.canvas.width,r=i.canvas.height,o=this.cart;if(!o||!s||!r)return;let a=this.lastView!==null&&performance.now()-this.lastView<115;clearTimeout(this.refine);let l=c=>{let d=o.image(e,t,s,r,c);if(i.clearRect(0,0,s,r),i.save(),i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=c?"low":"high",t>=2)i.drawImage(d,0,0,s,r);else{let u=(t?.5:.64)*s,p=(t?.68:.65)*r,g=5.5*o.scale(t,s,r),v=g*d.height/d.width,w=()=>i.drawImage(d,u-g*.5,p-v*.75,g,v);i.save(),i.translate(0,p*2),i.scale(1,-1),i.globalAlpha=.15,w(),i.restore();let m=i.createLinearGradient(0,p,0,p+r*.25);m.addColorStop(0,"#000"),m.addColorStop(1,"#0000"),i.save(),i.globalCompositeOperation="destination-in",i.fillStyle=m,i.fillRect(0,0,s,r),i.restore(),w()}i.restore()};l(a),this.lastView=performance.now(),a&&(this.refine=setTimeout(()=>{o===this.cart&&l(!1)},130))}setup(e,t,i){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,av(e);let s=["trees",Ep(t),"terrain0"],r=(o,a)=>new ua(o,a,!1,this.quality);this.own=r(t.car,t.look),(i?i.bot:t.ai)&&(this.rival=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1,this.other=r(this.rival,t.rivalLook)),this.files=lv(...s)}async texturesReady(){await this.files,this.trees=hv(this.op.day),this.road=this.ctx.createPattern(Ic("terrain0"),"repeat")}race(e,t,i,s,r=0){let{p:o,bot:a}=e,l=i===1,c=i===2,d=l?0:Os((r-1)*.5,0,1),u=a&&!l?Os(1-o.s/16,0,1):0,p=u*u*(3-2*u)*Os(2.8-this.w/this.h,.3,1.3),g=o.s-(l?-.78:c?10:7.05)-d*1.7,v=cs(this.track,g,o.x*(l?1:.92)-d*2.67+p,l?1.34:(c?3.32:2.42)+d),w=cs(this.track,o.s+10,o.x*.86+o.yaw*4+p,l?.54:c?-.7:-.14),m=[{...o,hide:l,model:this.own}];a&&m.push({...a,model:this.other});let f=this.canvas.width,A=this.canvas.height;if(this.render(v,w,m,f,A,1,l?.87:1.09-o.speed*75e-5),s){let I=this.ctx,M=vr(.234*f,.475*A),P=M/4.18;I.save(),I.translate((f+M)*.5,.034*A),I.scale(-1,1),I.beginPath(),I.rect(0,0,M,P),I.clip(),this.render(cs(this.track,o.s,o.x,1.49),cs(this.track,o.s-18,o.x,.92),m.slice(1),M,P,-1,1.55),I.restore()}}film(e){let t={...e,car:0,ai:1,rival:1};return this.setup(Ys(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(i,s,r)=>{let o=r*r*(3-2*r),a=138+79*r,l=-1.51,c=a-2.1+3.3*o,d=1.57,u=[a+8,-3.5+6.9*o,1.15],p=[a,0,.72],g=1.31,v=-1;i==="launch"?(a=Fs(0,r-.25)**2*31,c=a*.78,u=[-6.5,-3+1.45*o,.84+o],p=[a,-.4,.76],v=1,g=1.08):i==="sweep"?(c=null,l=-1+2*jn(r*ov),u=[a-15+6*o,3-3*o,6.8-4*o],p=[a,l,.47],v=1):i==="park"?(a=97,c=98,v=1,u=[a-7,-4+5*o,1.26+o],p=[a,0,.72],g=1.17):i==="pass"?(a=110+76*r,c=a-2,u=[a-9.2,-4+5*o,1.1+.7*o],p=[a,0,.72],v=1,g=1.39):i==="home"&&(a=this.track.length-53+68*r,c=a-1.2,u=[a-8-o*14,.18,1.6+4*o],p=[a+2,0,.61],v=1);let w=[{s:a,x:l,model:this.own}];c!==null&&w.push({s:c,x:d,model:this.other}),this.render(cs(this.track,...u),cs(this.track,...p),w,this.canvas.width,this.canvas.height,v,g)}}}render(e,t,i,s,r,o,a){let l=this.ctx,c=this.track,d=this.op,u=!d.day,p=Ic(Ep(d)),g=this.trees,v=t.x-e.x,w=e.z-t.z,m=Rc(v,w),f=jn(m),A=fa(m),I=vr(r*a,s*.684),M=r*.5+(t.y-e.y)*I/Math.hypot(v,w);function P(W){let $=W.x-e.x,K=e.z-W.z,ve=$*f+K*A,he=I/Fs(.2,ve);return{x:s*.5+($*A-K*f)*he,y:M+(e.y-W.y)*he,k:he,z:ve}}function B(W,$,K,ve,he){l.fillStyle=he,l.fillRect(W,$,K,ve)}function G(W,$,K,ve,he,we){l.lineWidth=Fs(.65,he),l.strokeStyle=we,l.beginPath(),l.moveTo(W,$),l.lineTo(K,ve),l.stroke()}function V(W,$,K,ve,he,we,le,ue,ae){l.fillStyle=ae,l.beginPath(),l.moveTo(W,$),l.lineTo(K,ve),l.lineTo(he,we),l.lineTo(le,ue),l.fill()}let T=Fs(s*1.52,r*2.06),R=T*.56,E=Os(M-R*.48,r-R,0);B(0,0,s,r,u?"#071420":"#ad9e98"),p.naturalWidth&&l.drawImage(p,(s-T)*(.5+.43*jn(m)),E,T,R);let S=u?"#0d1924":"#364238",C=u?"#183553":"#c5c2b8";B(0,Fs(M+r*.12,r*.46),s,r,S);let F=null,Y=[],N=Rp(e.s/2)*2+o*180;for(let W=N;o*(W-e.s)>.96;W-=2*o){let $=cs(c,W),K=P($);if(K.z<.63){F=null;continue}let ve=(ae,Me=0)=>{let Pe=cs(c,W,ae,Me);return P(Pe)},he=ve(-$.w*o),we=ve($.w*o),le=K.k;if((he.z<.1||we.z<.1)&&K.z>7){F=null;continue}let ue={s:W,q:K,l:he,b:we,a:$,k:le};if(F){let ae=F,Me=Ec((W+16020)%40-20),Pe=Ap(-(Me**2)*.011),Te=u?Ap(-((K.z-21)**2)*.0019):0,Ne=Cc((u?39:77)+Pe*(u?19:5)+Te*21+jn(W*245.3)*1.35),Re="rgb("+Ne+","+(Ne+(u?3:0))+","+(Ne+(d.rain?17:u?12:4))+")";V(he.x,he.y-1,he.x-7*le,he.y+3.6*le,ae.l.x-7*ae.k,ae.l.y+3.6*ae.k,ae.l.x,ae.l.y-1,S),V(we.x,we.y-1,we.x+7*le,we.y+3.6*le,ae.b.x+7*ae.k,ae.b.y+3.6*ae.k,ae.b.x,ae.b.y-1,S),V(he.x,he.y+.65,we.x,we.y+.65,ae.b.x,ae.b.y-.7,ae.l.x,ae.l.y-.7,Re),this.road&&K.z<48&&(l.globalAlpha=d.rain?.13:.14,V(he.x,he.y,we.x,we.y,ae.b.x,ae.b.y,ae.l.x,ae.l.y,this.road),l.globalAlpha=1);let Fe=u?"#c5d2dc":"#e4e1d9";for(let Ve of["l","b"]){let j=ue[Ve],He=ae[Ve],ke=Ve==="l"?1:-1;G(j.x+ke*le*.19,j.y,He.x+ke*ae.k*.19,He.y,.13*le,Fe)}if(Ec($.k)>.006)for(let Ve of[-.11,.11])V(K.x+le*(Ve-.057),K.y,K.x+le*(Ve+.057),K.y,ae.q.x+ae.k*(Ve+.057),ae.q.y,ae.q.x+ae.k*(Ve-.057),ae.q.y,Fe);else W%6===0&&G(K.x,K.y,ae.q.x,ae.q.y,.14*le,Fe);if(W===0||W===c.length)for(let Ve=0;Ve<24;Ve++){let j=Ve/24,He=(Ve+1)/24,ke=(Oe,Qe)=>xr(Oe.l.x,Oe.b.x,Qe),Ge=(Oe,Qe)=>xr(Oe.l.y,Oe.b.y,Qe);V(ke(ue,j),Ge(ue,j),ke(ue,He),Ge(ue,He),ke(ae,He),Ge(ae,He),ke(ae,j),Ge(ae,j),Ve%2?"#17191e":"#ddd")}K.z>65&&(l.globalAlpha=vr(.75,(K.z-65)*.006),V(he.x,he.y+.5,we.x,we.y+.5,ae.b.x,ae.b.y-.5,ae.l.x,ae.l.y-.5,C),l.globalAlpha=1),Y.push({...ue,j:ae})}F=ue}for(let W of i){if(W.hide)continue;let $=cs(c,W.s,W.x),K=P($);if(K.z<1.15||K.z>170||o*(W.s-e.s)<0||Ec(W.s-e.s)>170)continue;let ve=Rc((e.x-$.x)*fa($.d)+(e.z-$.z)*jn($.d),-(e.x-$.x)*jn($.d)+(e.z-$.z)*fa($.d))+(W.yaw||0);Y.push({actor:W,q:K,yaw:ve})}Y.sort((W,$)=>$.q.z-W.q.z);for(let W of Y){let{actor:$,q:K,l:ve,b:he,s:we,k:le,a:ue,j:ae}=W;if($){l.globalAlpha=1,d.rain&&(l.save(),l.translate(0,2*K.y),l.scale(1,-1),l.globalAlpha=.18,Cp(l,$.model,K.x,K.y,K.k,W.yaw),l.restore()),Cp(l,$.model,K.x,K.y,K.k,W.yaw,$.brake>.28,u);continue}l.globalAlpha=Os((180-K.z)*.018,.02,1);for(let Me of[-1,1]){let Pe=Me===-1?ve:he,Te=Me===-1?ae.l:ae.b;if(Pe.z<.45||Te.z<.45)continue;let{x:Ne,y:Re}=Pe,Fe=Pe.k,Ve=(d.reverse?-1:1)*(d.route===1||d.route===4?-1:1)*o===Me||jn((we+90)*.026)>.25;if(Ne<-11*Fe||Ne>s+11*Fe)continue;if(Ve&&V(Ne,Re,Ne+Me*Fe*8,Re-Fe*(4+jn(we*.4)),Te.x+Me*Te.k*8,Te.y-Te.k*(4+jn(ae.s*.4)),Te.x,Te.y,u?"#0b1720":"#223530"),g&&we%4===0&&(Ve||jn(we*.079)>.49)){let Ge=jn(we*6.2+Me*31),Oe=(8.9+2.1*Ge)*Fe,Qe=Re-Oe*.92,je=jn(we*27.5)>.15?1:0;l.drawImage(g,360*je+2,2,356,356,Ne+Me*(.47*Oe+Fe*.46)-Oe*.5,Qe,Oe,Oe),K.z<74&&l.drawImage(g,362,362,356,356,Ne+Me*2.22*Fe-2.15*Fe,Re-Fe*2.12,4.3*Fe,2.4*Fe)}we%4===0&&B(Ne-.08*Fe,Re-.84*Fe,.16*Fe,.84*Fe,u?"#47515d":"#838581");let j=Te.x,He=Te.y*1,ke=Te.k;if(V(Ne,Re-.53*Fe,j,He-.53*ke,j,He-.82*ke,Ne,Re-.82*Fe,u?"#526579":"#9ca5af"),G(Ne,Re-.8*Fe,j,He-.8*ke,.065*Fe,u?"#a6b1bc":"#e3e8ef"),G(Ne,Re-.62*Fe,j,He-.62*ke,.052*Fe,"#2a3340"),we%8===0&&B(Ne-.055*Fe,Re-.91*Fe,.115*Fe,.13*Fe,Me<0?"#ffa095":"#ffdf90"),we%12===0&&ue.k*o*Me<-.007){B(Ne-Fe*.055,Re-Fe*1.47,Fe*.11,Fe*.7,"#82909d"),B(Ne-.49*Fe,Re-Fe*2.03,Fe*.98,Fe,"#10151e");let Ge=Ne+Me*.22*Fe,Oe=Ne-Me*.22*Fe;G(Ge,Re-Fe*1.91,Oe,Re-Fe*1.54,Fe*.18,"#fff8db"),G(Oe,Re-Fe*1.54,Ge,Re-1.16*Fe,Fe*.18,"#fff8db")}if(we%40===0&&Me*o===-1){let Ge=Re-6*Fe,Oe=Ne-Me*1.67*Fe;G(Ne+Me*Fe*.22,Re,Ne+Me*Fe*.22,Ge,.108*Fe,"#677687"),G(Ne+Me*Fe*.22,Ge,Oe,Ge-.44*Fe,.105*Fe,"#868e92"),u&&(Ip(l,Oe,Ge-.42*Fe,Fe*2.9,"255,197,99"),B(Oe-.33*Fe,Ge-.45*Fe,Fe*.65,Fe*.12,"#fff3c9"))}}if(we===c.length||we===0){let Me=Ec(he.x-ve.x),Pe=K.y-4.95*le;G(ve.x,ve.y,ve.x,Pe,.18*le,"#bec6cf"),G(he.x,he.y,he.x,Pe,.18*le,"#bec6cf"),B(ve.x,Pe,Me,1.1*le,"#161c23"),B(ve.x,Pe,Me,.12*le,"#f32b21"),B(ve.x,Pe+le,Me,.1*le,"#f32b21"),l.textAlign="center",l.fillStyle="white",l.font="italic bold "+Fs(2,le*.93)+"px sans-serif",l.fillText(we?"FINISH":"START",(he.x+ve.x)/2,Pe+le*.9)}}l.globalAlpha=1;let q=l.createLinearGradient(0,0,0,r);q.addColorStop(0,"#0407173f"),q.addColorStop(.55,"#07092100"),q.addColorStop(1,"#05091d38"),B(0,0,s,r,q)}};(function(){"use strict";let n=Math.PI*2,e=Math.sin,t=Math.exp,i=(A,I=0,M=1)=>Math.max(I,Math.min(M,A)),s,r=!1,o="menu",a,l=!1,c=()=>typeof document<"u"&&document.hidden,d=12801,u=()=>(d=Math.imul(d,1664525)+1013904223|0)/2147483648;function*p(){function I(N,q,W=1){let $=Math.round(N*16e3),K=s?s.createBuffer(W,$,16e3):new AudioBuffer({length:$,numberOfChannels:W,sampleRate:16e3});for(let ve=0;ve<W;ve++)q(K.getChannelData(ve),ve);return K}function M(N,q){return I(N,W=>{for(let $=0;$<W.length;$++)W[$]=q($/16e3,$)*Math.min(1,(W.length-$-1)/80)})}let P=I(3.2,N=>{let q=0,W=0,$=0;for(let K=0;K<N.length;K++){let ve=u();q+=.029*(ve-q),W+=.35*(ve-W),$+=.69*(ve-$),N[K]=(q*1.84+W*.44+$*.13)*(.9+.1*e(n*K/N.length))}for(let K=0;K<132;K++){let ve=Math.floor((u()*.5+.5)*N.length),he=n*(2400+1670*u())/16e3,we=.21*(1+u()),le=0;for(let ue=0;ue<490;ue++)le+=.4*(u()-le),N[(ve+ue)%N.length]+=we*(le+.39*e(he*ue-.003*ue*ue)),we*=.99}},2);yield;let B=I(1.8,N=>{for(let q=0;q<N.length;q++)N[q]=u()},2);yield;let G=M(2.4,N=>{let q=n*261.6256*N+.035*e(32*N);return(.63*e(q+.75*t(-5*N)*e(2.01*q))+.26*e(q*1.004)+.1*e(2.002*q))*t(-1.81*N)*(1-t(-350*N))});yield;let V=I(3.4,(N,q)=>{let W=q?.997:1.003;for(let $=0;$<N.length;$++){let K=$/16e3,ve=K*n*261.6256,he=ve*W+.22*e(4.2*K+q);N[$]=(.39*e(ve)+.34*e(he)+.14*e(2*he)+.083*e(3*ve)+.048*e(4*he)+.031*e(5*ve))*(1-t(-12*K))*t(-.23*K)}},2);yield;let T=M(1.6,N=>{let q=n*65.4064*N+.13*(1-t(-210*N));return(.71*e(q)+.26*e(2*q)+(.21*e(3*q)+.14*e(4*q)+.08*e(6*q))*t(-8*N))*t(-1.5*N)}),R=M(.47,N=>.95*e(n*(53*N+1.16*(1-t(-64*N))))*t(-10*N)+.2*u()*t(-240*N)),E=M(.36,N=>{let q=t(-19*(N<.031?N%.011:N-.025));return .45*e(n*(178*N+.42*(1-t(-90*N))))*t(-23*N)+u()*(.41*q+.17*t(-9*N))}),S=0,C=M(.34,N=>{let q=u(),W=q-S;return S=q,(W*.51+.11*e(28700*N)+.09*e(36100*N))*t(-16*N)});yield;let F=M(.091,N=>(.28*u()+.62*e(8e3*N)+.43*e(4200*N))*t(-91*N)),Y=M(.68,N=>{let q=e(911*N)+.41*e(2431*N)+.18*e(5170*N);return .47*u()*t(-9*N)+.58*e(296*N+2*e(74*N))*t(-8*N)+.21*q*t(-12*N)+u()*.32*t(-34*(N%.036))*t(-6*N)});return{rain:P,hiss:B,key:G,pad:V,bass:T,kick:R,snap:E,hat:C,tap:F,impact:Y}}let g=p(),v;function w(){if(!(v||c()))try{v=g.next().value,v||window.requestIdleCallback(w)}catch{g=p()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(w);function m(){let A=s;for(;!v;){let Z=g.next();if(Z.done&&!Z.value)throw Error("Audio initialization failed");v=Z.value}let{rain:I,hiss:M,key:P,pad:B,bass:G,kick:V,snap:T,hat:R,tap:E,impact:S}=v;function C(Z,ee){return Z.connect(ee),Z}function F(Z,ee=1){let me=C(A.createGain(),Z);return me.gain.value=ee,me}function Y(Z,ee){if(!A.createStereoPanner)return Z;let me=C(A.createStereoPanner(),Z);return me.pan.value=ee,me}function N(Z,ee,me,Be=.7){let Ye=C(A.createBiquadFilter(),Z);return Ye.type=ee,Ye.frequency.value=me,Ye.Q.value=Be,Ye}function q(Z,ee,me,Be=A.currentTime){Z.setTargetAtTime(ee,Be,me)}function W(Z,ee,me=.1){q(Z.gain,ee,me)}let $=F(A.destination,0),K=C(A.createDynamicsCompressor(),$);K.threshold.value=-9,K.ratio.value=5,K.knee.value=8,K.attack.value=.004,K.release.value=.17;let ve=N(K,"highpass",29),he=F(ve),we=F(ve,0),le=F(ve),ue=F(le,0),ae=F(ue),Me=F(ue),Pe=F(ue),Te=F(ve,0);function Ne(Z,ee,me=0){let Be=F(ee,me),Ye=C(A.createBufferSource(),Be);return Ye.buffer=Z,Ye.loop=!0,Ye.start(0,Math.random()*Z.duration),{amp:Be,speed:Ye.playbackRate,src:Ye}}function Re(Z,ee,me,Be,Ye=1,ht=0,ut=.002,Et=.07){let H=F(ee,0),pe=C(A.createBufferSource(),H);pe.buffer=Z,pe.playbackRate.value=Ye;let Ie=H.gain,Le=Z.duration/Ye;return Ie.setValueAtTime(0,me),Ie.linearRampToValueAtTime(Be,me+ut),pe.start(me),ht&&ht+Et<Le&&(Ie.setValueAtTime(Be,me+ht),Ie.linearRampToValueAtTime(0,me+ht+Et),pe.stop(me+ht+Et+.01)),pe}Ne(I,we,1);let Fe=[[[1,.84,.95,.87,.99,.88],[.32,.27,.13,.08],142,754,7250,1.03,!0],[[1,.9,.94,.98,.85,.95],[.22,.48,.2,.16],169,922,7820,.88,!1],[[1,.8,.91,.83,.99,.84],[.41,.32,.13,.24],123,824,7650,1.08,!0],[[1,.74,.95,.89],[.32,.48,.16,.17],187,1050,6860,1.01,!1],[[1,.84,.99,.78,.91,.74],[.47,.13,.12,.14],105,641,6550,1.17,!0],[[1,.86,.99,.79],[.23,.53,.34,.18],191,1200,7800,.91,!1],[[1,.91,.95,.93],[.12,.79,.18,.66],239,1490,8470,.81,!0],[[1,.67,.87,.57],[.68,.19,.38,.12],119,733,7080,1.14,!0],[[1,.81,.99,.9],[.41,.47,.13,.32],147,953,7530,.94,!1],[[1,.94,.97,.9],[.2,.34,.62,.4],226,1340,8310,.83,!1]],Ve=new Map;function j(Z){if(Ve.has(Z))return Ve.get(Z);let[ee,me]=Fe[Z],Be=Z===6,Ye=Z===7,ht=A.createBuffer(1,12800,16e3),ut=ht.getChannelData(0),Et=24*ee.length,H=ut.length/Et,pe=1121+Z,Ie=0,Le=0,ye=()=>(pe=Math.imul(pe,1664525)+1013904223|0)/2147483648;for(let qe=0;qe<Et;qe++){let it=ee[qe%ee.length]*(1+ye()*(Be?.035:.09)),at=Ye&&qe%2?.108:0,_t=Math.floor(H*(qe+.065+at+ye()*(Be?.013:.04)));for(let bt=0;bt<H*2;bt++){let pt=bt/H;ut[(_t+bt)%ut.length]+=it*((1.53*e(5.9*pt)+.48*e(14*pt)+.24*e(33*pt)+.3*ye())*t(-3.5*pt)-.37*e(3*pt)*t(-1.84*pt))}}for(let qe=0;qe<ut.length;qe++){let it=n*qe/H,at=Be?.63*e(it/6):.13*e(it/ee.length),_t=ut[qe]+me[0]*e(it/2)+me[1]*e(it*2+at)+me[2]*e(it*3+.47)+me[3]*e(it*4-.52+at)+.085*e(it*7+.37*e(it/2));ut[qe]=Math.tanh(1.24*_t),Ie+=ut[qe]}Ie/=ut.length;for(let qe=0;qe<ut.length;qe++)Le+=(ut[qe]-Ie)**2;let We=.55/Math.sqrt(Le/ut.length);for(let qe=0;qe<ut.length;qe++)ut[qe]=(ut[qe]-Ie)*We;return Ve.size===3&&Ve.delete(Ve.keys().next().value),Ve.set(Z,ht),ht}function He(Z,ee,me){let[,,Be,Ye,ht,ut,Et]=Fe[Z],H=ee?.engine===1,pe=ee?.engine===2||!H&&Et,Ie=N(me,"peaking",Be,1.5);Ie.gain.value=3;let Le=N(Ie,"peaking",Ye,1.27);Le.gain.value=H||Z===9?5:3.6;let ye=N(Le,"lowpass",400,.87),We=Ne(j(Z),ye),qe=N(Y(me,.23),"bandpass",540,1.42),it=Ne(M,qe),at=pe&&N(Y(me,-.24),"bandpass",1800,8),_t=pe&&Ne(M,at),bt=pe?[We,it,_t]:[We,it];function pt(Ut,Yt,Vt,kt=.038){let mt=i(Ut/8500),pn=Z===9||H?i((mt-.63)*13):0,Gt=.004*e(Vt*31)+.002*e(Vt*47)+.013*(1-mt)*e(Vt*12);q(We.speed,Ut/3600*(1+Gt),kt,Vt),q(We.amp.gain,.103+Yt*.082+mt*.027+.026*pn*Yt,.043,Vt),q(ye.frequency,231+Ye*.156+mt*820+Yt*(455+mt*Ye*1.82+pn*540),.054,Vt),q(qe.frequency,Ye*(.4+.71*mt)+pn*210,.079,Vt),q(it.amp.gain,.035+Yt*(.15+.07*mt+.15*pn),.061,Vt),pe&&(q(at.frequency,830+mt*2080,.15,Vt),q(_t.amp.gain,mt*Yt*(ee?.engine===2?.35:.245),.09,Vt))}return{set:pt,stop:Ut=>{for(let Yt of bt)Yt.src.stop(Ut)},boost:pe,red:H?Math.min(8500,ht+410):ht,spool:H?ut*.9:ut}}function ke(Z){return Number.isInteger(Z)&&Fe[Z]?Z:0}let Ge=null;function Oe(){if(!Ge)return;let{gate:Z,voice:ee,tails:me,until:Be}=Ge,Ye=A.currentTime;if(Ge=null,Ye<Be){Z.gain.cancelScheduledValues(Ye),q(Z.gain,0,.006,Ye),ee.stop(Ye+.033);for(let ht of me)ht.stop(Ye+.033);le.gain.cancelScheduledValues(Ye),q(le.gain,1,.1,Ye)}}function Qe(Z,ee){if(r||c()||o==="race")return!1;Oe(),Z=ke(Z);let me=F(ve,0),Be=He(Z,ee,me),Ye=[],ht=A.currentTime+.004,ut=Be.red,Et=Be.spool;if(q(le.gain,.29,.078,ht),q(me.gain,1.09,.021,ht),Be.set(1010,0,ht,.008),Be.set(.64*ut,1,ht+.093,.104*Et),Be.set(.33*ut,.06,ht+.279,.152*Et),Be.set(ut,1,ht+.434,.159*Et),Be.set(.968*ut,.79,ht+.83,.064),Be.set(.48*ut,0,ht+.976,.212*Et),Be.set(965,0,ht+1.28,.208*Et),Be.boost){let H=N(Y(me,-.2),"bandpass",1330,1.16);Ye.push(Re(M,H,ht+.982,.25,.88,.06,.018,.235))}return(Z===6||Z===7)&&Ye.push(Re(S,me,ht+1.14,.085,2.13,.014,.001,.05)),q(me.gain,0,.069,ht+1.602),Be.stop(ht+2),q(le.gain,1,.22,ht+1.54),Ge={gate:me,voice:Be,tails:Ye,until:ht+2},!0}let je=N(Te,"lowpass",170),J=Ne(M,je),D=N(Te,"bandpass",950,11),Ae=Ne(M,D),Se=N(Te,"bandpass",720,1.9),Ee=Ne(M,Se),Ue=N(he,"bandpass",1040,1.12),Je=Y(Te,-.55),Xe=N(Je,"lowpass",680),$e=null,vt=-1,ze=null,st=-1,ft=-1,ct=-1,nt=1/0,k=!1,oe=0,_e=-1;function L(Z){let ee=A.currentTime,me=ee-ct;if(me<.023||o!=="race"||r||c())return;ct=ee;let Be=i((+Z.speed||0)/185),Ye=i(+Z.rpm||0,850,8500),ht=i(+Z.throttle||0),ut=i(+Z.brake||0),Et=Ye/8500,H=i(+Z.slip||0)*i(Be*5);k!==!!Z.rain&&(k=!!Z.rain,W(we,k?.143:0,.3));let pe=ke(Z.car),Ie=Z.tune?.engine||0;if((ze===null||st!==pe||Ie!==ft)&&(ze&&ze.stop(ee),st=pe,ft=Ie,ze=He(pe,Z.tune,Te)),ze.boost&&oe>.68&&ht<.26&&Et>.54&&ee-_e>.45&&(Re(M,Ue,ee,.16*Et,.84,.053,.018,.19),(pe===6||pe===7)&&Et>.7&&Re(S,Te,ee+.112,.097*Et,2.13,.014,.001,.05),_e=ee),oe=ht,ze.set(Ye,ht,ee),q(je.frequency,90+280*Be+(k?130:0),.145),W(J.amp,Be*(k?.65:.56),.15),q(D.frequency,750+370*Be+160*H+55*e(ee*17)+20*e(ee*31),.045),W(Ae.amp,H*(k?.54:.99),.052),W(Ee.amp,(.32*H+.13*Be*ut)*(k?1.25:1),.058),Z.rival==null||!Number.isFinite(Z.rival))$e&&W($e.amp,0,.14),nt=1/0;else{let Le=ke(Z.rivalId);vt!==Le&&($e&&$e.src.stop(ee),vt=Le,$e=Ne(j(vt),Xe));let ye=Z.rival,We=Math.abs(ye),qe=me<.3&&isFinite(nt)?i((ye-nt)/me,-27,27):0,it=i(Be+qe*.0195),at=i(1050+it*13300,950,5e3)+it*4%1*1920;q($e.speed,at/3600*(1-Math.sign(ye)*qe/320),.115),W($e.amp,.133/(1+(We/14)**1.5),.075),Je.pan&&q(Je.pan,-.64/(1+We/14),.09),q(Xe.frequency,520+1450/(1+We/10),.14),nt=ye}}let Q=15/94,ne=(Z,ee=60)=>2**((Z-ee)/12),ie=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],de=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],re=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],be=Y(Me,.1),h=Y(ue,.62),x=Y(ue,-.62),y=C(A.createDelay(1),F(x,.3));y.delayTime.value=Q*3;let _=C(A.createDelay(1),F(h,.17));_.delayTime.value=Q*3,Me.connect(y),y.connect(_);let b=Y(ae,.29),U=Y(Pe,-.25),O=Y(ae,-.08);function z(Z,ee){let me=Z%16,Be=Math.floor(Z/16)%32,Ye=Be>>3,ht=ie[de[Ye][Be%8]],ut=Ye===2,Et=Be<2||Be===31;if(me===0)for(let pe=1;pe<5;pe++)Re(B,Pe,ee+.02*pe,.063,ne(ht[pe]),Q*14,.13,.62);if(me===0||!Et&&!ut&&(me===6||me===10||me===14)||ut&&me===10){let pe=me===14?12:me===6&&Be%2?7:0;Re(G,ae,ee,.162,ne(ht[0]+pe,36),Q*(me===0?4.5:me===14?1:2.6),.007,.095)}let H=re[Ye===1?8+Be%8:Ye===2?8+(Be+2)%8:Be%8];for(let[pe,Ie,Le]of H)if(me===pe&&(!ut||Le>=5)){let ye=ut?ht[3]+12:Ie;Re(P,be,ee,.137+(Le>4?.043:0),ne(ye),Q*Le,.008,.22),Ye===3&&Le>4&&Re(P,Me,ee+.017,.064,ne(ye-12),Q*Le,.022,.22)}if(!Et&&(me%4===2||Be%4===3&&me===13)){let pe=ht[[2,3,1,4][me>>2]]+(me===6||me===14?12:0);Re(P,U,ee,.049,ne(pe),.19,.009,.15)}Et||((me===0||me===8||!ut&&((Be%2?me===7:me===10)||Be%4===3&&me===14))&&Re(V,ae,ee,ut?.16:.26),(me===4||me===12)&&(!ut||me===12)&&Re(T,O,ee,.19),(me%2===0||!ut&&me===15&&Be%2)&&(!ut||me%4===2)&&Re(R,b,ee+.013*(me%4===2),me%4===2?.062:.036,1+u()*.04,me===14?.18:.041,.001,.025))}let X=0,ce=0,fe;function se(){if(A.state!=="running"||r||c())return;let Z=A.currentTime;for(ce<Z&&(ce=Z+.025);ce<Z+.24;)z(X++,ce),ce+=Q}function ge(Z){if(r||c())return;let ee=A.currentTime+.002;switch(Z){case"tap":Re(E,he,ee,.138,1+.04*u());break;case"go":Re(M,Ue,ee,.32,.74,.16,.134,.29),Re(V,he,ee+.095,.29,.8),Re(P,he,ee+.113,.12,ne(62));break;case"tick":Re(E,he,ee,.17,.72),Re(P,he,ee,.255,ne(69),.085,.004,.082);break;case"start":Re(P,he,ee,.21,ne(81),.24,.004,.27),Re(P,he,ee,.154,ne(74),.2,.004,.27),Re(V,he,ee,.32);break;case"shift":Re(S,he,ee,.119,1.82,.05,.001,.07),Re(M,Ue,ee,ze?.boost?.23:.079,.91,.046,.016,.14);break;case"hit":Re(S,he,ee,.58,.87+.09*u()),Re(S,he,ee+.094,.2,1.21),Re(V,he,ee,.36,.7);break;case"win":case"loss":{let me=Z==="win";Re(V,he,ee,.29,.8),Re(M,Ue,ee,.12,.72,.37,.21,.63),(me?[62,65,69,72,74,81]:[69,65,64,57]).forEach((Be,Ye)=>{Re(P,he,ee+Ye*(me?.096:.155),.253,ne(Be))});break}}}function te(){let Z=!r&&!c(),ee=o==="story",me=o==="race",Be=o==="pause";if((!Z||o!=="garage")&&Oe(),W($,Z?.9:0,.018),W(ue,Be?.22:me?.31:ee?.55:.97,.23),W(ae,ee?.26:me?1.4:.92,.19),W(Me,ee?.68:me?.48:1,.22),W(Te,me?1:0,.065),W(we,me?k?.143:0:Be?.039:ee?.088:.066,.33),!me&&ct>=0){nt=1/0,ct=-1,oe=0,k=!1,ze&&ze.set(925,0,A.currentTime,.054);for(let Ye of[$e,J,Ae,Ee])Ye&&W(Ye.amp,0,.06)}Z&&!fe&&(se(),fe=setInterval(se,75)),!Z&&fe&&(clearInterval(fe),fe=0)}return{drive:L,fx:ge,update:te,rev:Qe,stopRev:Oe}}function f(){if(!(l||c()))try{if(!s){let A=window.AudioContext||window.webkitAudioContext;if(!A){l=!0;return}s=new A({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),a||(a=m(),a.update())}catch{l=!0}}window.Sound={unlock:f,mute(A){r=!!A,a&&a.update()},scene(A){o!==A&&(o=A,a&&a.update())},rev(A,I){return r||c()?!1:(f(),a?a.rev(A,I):!1)},stopRev(){a&&a.stopRev()},fx(A){a&&a.fx(A)},drive(A){a&&a.drive(A)}},document.addEventListener("visibilitychange",()=>{a&&(!c()&&!r&&f(),a.update())})})();var{sin:Yn,cos:da,atan2:pa,hypot:uv,abs:Bu,PI:Wi,min:yo,max:us}=Math,Pp=n=>us(0,yo(1,n)),Lc=(n,e,t)=>n+(e-n)*t,Lp=n=>n*n*(3-2*n),hs=(n,e,t)=>Lp(Pp((t-n)/(e-n)));function fv(n){let e=Ys(n.route,n.reverse),t=e.points,i=204,s=t.length-1,r=s-150,o=t[i],a=t[r],l=g=>pa(t[g+1].x-t[g-1].x,t[g-1].z-t[g+1].z),c=l(i)-l(r),d=da(c),u=Yn(c),p=t.slice(r+1).map(g=>({...g,x:o.x+d*(g.x-a.x)-u*(g.z-a.z),z:o.z+u*(g.x-a.x)+d*(g.z-a.z),y:o.y+g.y-a.y}));return{length:(i+p.length)*2,points:t.slice(0,i+1).concat(p)}}function dv(n){let e=new yn(1,1),t=()=>new Sn({transparent:!0,blending:Kn,depthWrite:!1,uniforms:{tint:{value:new Ce}},vertexShader:`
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
    }`}),i=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let o=new Bt(e,r);return o.renderOrder=4,n.add(o),o})}),s=new Ce;return(r,o,a,l,c,d)=>{let u=i[o];s.copy(a.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let p=s.z<0,g=Bu(s.z)/us(.01,s.length()),v=hs(.18,.94,g),w=(l?.34:1)*(p?.71:.36+.44*c)*v*(.78+.26*d),m=u[0].material.uniforms.tint.value;p?m.set(.57,.8,1):m.set(1,.075,.023),m.multiplyScalar(w);for(let f=0;f<2;f++){let A=u[f];A.visible=r.visible&&w>.008,A.visible&&(A.position.set((f?1:-1)*(p?.58:.56),p?.485:.663,p?-2.242:2.284),A.position.applyMatrix4(r.matrixWorld),A.quaternion.copy(a.quaternion),A.scale.set(p?4.8:4.1,p?1.02:.95,1))}}}function pv(n){let e=new gn,t=160,i=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let d=0;d<t;d++)i.set([o(),o(),o()],d*3),s.set([o(),d&1?1:-1],d*2);e.setAttribute("position",new cn(i,3)),e.setAttribute("trail",new cn(s,2));let a=()=>{let d=new Sn({transparent:!0,depthWrite:!1,blending:Kn,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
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
     `}),u=new $o(e,d);return u.frustumCulled=!1,u.renderOrder=1,n.add(u),u},l=[a(),a()],c=(d,u,p,g,v,w,m)=>{let f=l[u],A=f.material.uniforms;A.amount.value=v*yo(w/68,1)*.39+m*.54,f.visible=d.visible&&A.amount.value>.005,f.visible&&(f.position.copy(d.position),f.quaternion.copy(d.quaternion),A.clock.value=p,A.distance.value=1.7+w*.045,A.H.value=g)};return c.dispose=()=>{e.dispose();for(let d of l)d.removeFromParent(),d.material.dispose()},c}function Dp(n,e){let t={...e,car:0,tune:0,ai:1},i=fv(t),s=Pa(i,t),{p:r,bot:o}=s;n.setup(i,t,s);let{scene:a,player:l,rival:c}=n,d=dv(a),u=pv(a),p=new Ce,g=new Ce,v=(T,R,E,S)=>{let C=us(0,yo(i.points.length-2,Math.floor(R*.5))),F=i.points[C],Y=i.points[C+1],N=R*.5-C,q=Lc(F.dir,Y.dir,N);T.set(Lc(F.x,Y.x,N)+da(q)*E,Lc(F.y,Y.y,N)+S,Lc(F.z,Y.z,N)+Yn(q)*E)},w="",m=0,f=0,A=!1,I=T=>i.points[us(0,yo(i.points.length-1,Math.round(T/2)))],M=160,P=0;for(let T=160;T<=294;T+=2){let R=Bu(I(T).k)*(1-Bu(T-215)*.001);R>P&&(M=T,P=R)}let B=Math.sign(I(M).k)||1,G=(T,R)=>{for(let E of T.children)E.position.y===.338&&(E.rotation.x=-R/.338)};function V(T,R,E){if(A||n.scene!==a)return;let S=Pp(E??R/3),C=Lp(S),F=R||0,Y=w!==T||F<m,N=0,q=-1.58,W=0,$=1.58,K=0,ve=0,he=44,we=0,le=0,ue=0,ae=0,Me=!0,Pe,Te,Ne,Re,Fe,Ve;switch(T){case"duel":{N=M-64+S*82,W=N-3.4+5.15*C,q=-1.5+.23*Yn(Wi*S),$=1.48+.22*da(Wi*S),K=97,ve=K+9.2*Yn(Wi*S),Pe=N+5.8+1.29*C,Te=-3.35+6.47*C,Ne=.54+.5*Yn(Wi*S)+.26*C,Re=N+.45,Fe=-.66+1.26*C,Ve=.632,he=33.3+8.9*Yn(Wi*S),we=.067-.1*C;break}case"launch":{let He=us(0,S-.29),ke=hs(.26,.31,S);q=-1.78,$=1.76,N=27*He*He,W=23*us(0,He-.027)**2,K=64.8*He,ve=55.2*us(0,He-.027),le=1-ke,ue=1-hs(.305,.36,S),ae=ke*(1-hs(.48,.78,S));let Ge=hs(.16,.81,S),Oe=(1-Ge)*(.003+.008*hs(.06,.3,S));Pe=-1.97-1.22*Ge+N*.32,Te=-3.82+.96*Ge,Ne=.32+.58*C+Oe*Yn(70*F),Re=N-1.24+1.89*Ge,Fe=q+.06+1.34*Ge,Ve=.41+.29*Ge,he=36+6*C,we=-.046+.06*C;break}case"sweep":{N=M-46+84*S,W=N-58,K=95,Me=!1,q=B*(-1.81+3.48*Yn(Wi*S)),le=hs(0,.13,S)*(1-hs(.3,.49,S));let He=1-C;Pe=N-7.19-7.62*He,Te=q*.36-B*2.7*He,Ne=1.44+9.72*He,Re=N+1.4+3.13*He,Fe=q*.86,Ve=.53,he=32+7*C,we=-B*.072*Yn(Wi*S);break}case"pass":{let ke=M-27,Ge=S-.48;N=ke+72*Ge,W=N-4.8+2.2*S,K=86,ve=89,q=-1.39+.36*C,$=1.27+.42*C,Pe=ke+.72*Ge,Te=-3.94,Ne=.4+.43*S,Re=N-.65,Fe=-.36,Ve=.64;let Oe=Math.exp(-Ge*Ge*36);he=14.5+45*Oe+3*S,we=-.073*Oe;break}case"home":{N=i.length-59+77*S,W=N-.68-1.35*Yn(Wi*S),q=-1.73,$=1.68,K=ve=91,Pe=N-7.65-19.32*C,Te=-2.4+4.65*C,Ne=1.34+4.65*C,Re=N+1.2,Fe=0,Ve=.9,he=34-8*C,we=.015*(1-C);break}case"park":default:{N=t.route===1?92:80,W=N+1.3,q=-1.61,$=1.63,le=.14+.34*hs(.61,.75,S),ue=.16;let He=-.73+.89*(.48*S+.52*C);Pe=N-6.6*da(He),Te=6.6*Yn(He),Ne=.6+1.04*C,Re=N+.16,Fe=-.68+.57*C,Ve=.65,he=31.3,we=-.025*(1-C)}}let j=(He,ke,Ge,Oe,Qe)=>{He.s=ke,He.x=Ge,He.brake=Qe,He.speed=Oe,He.steer=I(ke).k*12,He.yaw=-He.steer*.044};j(r,N,q,K,le),j(o,W,$,ve,ue),v(p,Pe,Te,Ne),v(g,Re,Fe,Ve),n.race(s,0,0,!1,0,(He,ke)=>{c.visible=Me;for(let D of n.set.chunks)D.group.visible=D.start-216<Pe&&D.start+312>Pe;let Ge=pa(g.x-p.x,p.z-g.z);f=Y?Ge:f+pa(Yn(Ge-f),da(Ge-f)),He.position.copy(p),He.lookAt(g);let Oe=K/110*.0027;He.rotateZ(we+Oe*Yn(29*F)),He.rotateX(Oe*.37*Yn(23*F)),He.fov=2*pa(Math.tan(he*Wi/360)*us(1,1.9/He.aspect),1)*180/Wi,He.updateProjectionMatrix();let Qe=pa(g.y-p.y,uv(g.x-p.x,g.z-p.z));ke(f,He.aspect,He.fov,Qe*.79);let je=a.background;je.repeat.y=yo(1,je.repeat.y),je.offset.y=us(0,yo(1-je.repeat.y,.5-je.repeat.y*.5+Qe*.79)),G(l,N),G(c,W);let J=1+.15*Yn(F*18);d(l,0,He,t.day,le,J),d(c,1,He,t.day,ue,J),u(l,0,F,n.r.domElement.height,+!!t.rain,K,ae),u(c,1,F,n.r.domElement.height,+!!t.rain,ve,ae)}),w=T,m=F}return{draw:V,dispose(){A||(u.dispose(),n.scene===a&&n.clear(),A=!0)}}}function Up(){let e=2*Math.PI,{sin:t,exp:i,min:s,max:r,abs:o}=Math,a=new Map,l,c,d,u=!1,p=705041,g=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,v=()=>2*g()-1;function w(E,S,C=!1){let F=l.createBuffer(C?2:1,Math.round(E*24e3),24e3);for(let Y=0;Y<F.numberOfChannels;Y++){let N=F.getChannelData(Y);S(N,Y);let q=0,W=0,$=.01;for(let K=0;K<N.length;K++)W=N[K]-q+.992*W,q=N[K],N[K]=W*s(1,K/14,(N.length-K-1)/92),$=r($,o(N[K]));for(let K=0;K<N.length;K++)N[K]/=$}return F}function m(E,S,C,F,Y,N=0,q=0){let W=C*e/24e3,$=i(-1/(24e3*Y)),K=Math.floor(S*24e3),ve=s(E.length,K+Math.ceil(Y*24e3*6));if(N){let he=0,we=N*e/24e3;for(let le=K;le<ve;le++)he+=W+we,we*=.996,E[le]+=F*t(he),F*=$}else{let he=2*$*Math.cos(W),we=$*$,le=i(-1/(24e3*r(1e-4,q))),ue=F*t(W),ae=0,Me=q?1:0;for(let Pe=K;Pe<ve;Pe++){E[Pe]+=ue*(1-Me);let Te=he*ue-we*ae;ae=ue,ue=Te,Me*=le}}}function f(E,S,C,F,Y=.8,N=.001){let q=Math.floor(S*24e3),W=s(E.length,q+Math.ceil(F*24e3*6)),$=i(-1/(24e3*F)),K=1/(N*24e3),ve=0,he=0;for(let we=q;we<W;we++)ve+=Y*(v()-ve),he+=Y*.15*(ve-he),E[we]+=(ve-he)*C*s(1,(we-q)*K),C*=$}function A(E,S,C,F){f(E,S,.95*C,.012,.72),m(E,S,F,.38*C,.023,F*.28),m(E,S,F*2.48,.17*C,.012)}function I(E,S,C){f(E,S,C,.018,.59),f(E,S+.004,C*.53,.032,.23),m(E,S+.002,172,C*.18,.021,152)}let M={hum:()=>w(1.2,E=>{let S=0;for(let C=0;C<E.length;C++){let F=e*50*C/24e3;S+=.035*(v()-S),E[C]=.36*t(F)+.25*t(2*F)+.13*t(4*F)+S*.72+(.026*t(13*F)+.015*t(42*F)+v()*.036)*(.5+.44*t(2*F))}}),spanner:()=>w(1.3,E=>{for(let[S,C]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){A(E,S,C,347);for(let[F,Y]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])m(E,S,F,C*Y,.086+.057*g())}f(E,.25,.25,.13,.41,.04)}),keys:()=>w(.94,E=>{for(let[S,C]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let F=.96+g()*.16;f(E,S,C*.5,.009),m(E,S,875*F,C*.17,.02);for(let Y of[2130,3284,4705,6623,7551])m(E,S,Y*F,.165*C,.032+g()*.055)}f(E,.09,.12,.16,.38,.04),A(E,.31,.31,310)}),shutter:()=>w(1.87,E=>{let S=0;for(let C=0;C<1.22;C+=.037+g()*.021+.02*i(-C*3)){let F=(.64+.2*v())*(1-.2*t(C*9));f(E,C,F*.66,.028,.46),m(E,C,158+11*v(),.24*F,.065),m(E,C+.01,812+103*v(),.12*F,.04),m(E,C+.009,393+18*v(),.115*F,.075),S++%3===0&&A(E,C,.5*F,410)}for(let[C,F]of[[1.226,1],[1.292,.36],[1.348,.18]])f(E,C,F*.81,.055),m(E,C,77,F*.84,.106,70),m(E,C,316,F*.38,.17),m(E,C,1047,F*.21,.09)}),starter:()=>w(.89,E=>{A(E,0,.83,285),A(E,.058,.37,987);let S=0;for(let C=1800;C<16400;C++){let F=(C-1800)/14600,Y=t(e*(4*F+1.38*F*F));S+=(.046+.032*Y+.043*F)*s(1,12*F),E[C]+=(.17*t(S)+.064*t(S*4)+.04*t(S*6.4)+v()*.091)*(.65+.34*Y)*s(1,F*20,(1-F)*12)}for(let C of[.57,.65,.708])m(E,C,59,.42,.055,138);f(E,.64,.52,.066,.22)}),engine:()=>w(1,E=>{for(let S=0;S<180;S++){let C=Math.round((S+.04*v())*24e3/180),F=[1,.92,.87,1,.83,.93][S%6]*(1+.1*v());for(let Y=0;Y<236;Y++){let N=Y*180/24e3;E[(C+Y+E.length)%E.length]+=F*(.72*t(N*5.57)+.47*t(N*12.31)+.31*t(N*21)+v()*.36)*i(-N*3.52)}}for(let S=0;S<E.length;S++){let C=e*180*S/24e3;E[S]=Math.tanh(2*E[S]+.63*t(C)+.24*t(C*.5)+.21*t(2*C)+.13*t(3*C+.3*t(C/6))+.081*t(4*C)+.052*t(9*C))}}),phone:()=>w(1.06,E=>{for(let S of[.025,.449]){let C=Math.floor(S*24e3),F=0;for(let Y=0;Y<8800;Y++){let N=Y/24e3,q=s(1,N*29,r(0,(.365-N)*10));F+=e/24e3*(116+29*q+4*t(46*N)),E[Y+C]+=q*(.54*t(F)+.25*t(F*2)+.14*t(F*3.03)+r(0,t(F*2)-.46)*(.29+v()*.51))}A(E,S,.25,211)}}),tape:()=>w(1,E=>{f(E,0,.45,.117,.27,.036);for(let[S,C,F]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])A(E,S,C,F);m(E,.41,203,.25,.051,226);for(let S=0;S<12;S++)m(E,.482+.04*S,852+v()*23,.031,.02)}),radio:()=>w(.69,E=>{A(E,0,.86,510);let S=0,C=0;for(let F=0;F<E.length;F++){let Y=F/24e3,N=s(1,Y*170)*(i(-Y*7)+.46*i(-o(Y-.309)*27));S+=.73*(v()-S),C+=.27*(S-C),E[F]+=N*(S-C+.081*t(11231*Y+.9*S))}A(E,.383,.47,673)}),gloves:()=>w(.74,E=>{f(E,.01,.43,.073,.29,.05),I(E,.123,.9),I(E,.162,.61),m(E,.119,88,.37,.057,80),m(E,.124,314,.17,.045),f(E,.195,.24,.108,.25,.069)}),click:()=>w(.23,E=>{A(E,0,1,1180),A(E,.044,.71,476),m(E,.001,235,.28,.036,73)}),camera:()=>w(.56,E=>{for(let[S,C,F]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])A(E,S,C,F);f(E,.039,.55,.026,.66),f(E,.134,.22,.076,.32),m(E,.114,1159,.034,.066,-215)}),rain:()=>w(2.18,(E,S)=>{let C=0,F=0;for(let N=0;N<E.length;N++)C+=.088*(v()-C),F+=.29*(v()-F),E[N]=.31*C+.18*F+.056*v();let Y=Array.from({length:7},(N,q)=>{let W=new Float32Array(2200);return f(W,0,1,.015,.6),m(W,0,1300+350*q,.42,.026,580),m(W,0,[393,502][S],.47,.041,40),W});for(let N=0;N<93;N++){let q=Y[N%7],W=.23*g()**1.5,$=Math.floor(g()*(E.length-q.length));for(let K=0;K<q.length;K++)E[$+K]+=W*q[K]}},!0),crowd:()=>w(2.41,(E,S)=>{let C=0,F=0,Y=0;for(let q=0;q<E.length;q++){let W=q/24e3;C+=.3*(v()-C),F+=.14*(C-F),Y+=.07*(F-Y),E[q]+=(.44*(F-Y)+.13*C)*(.94+.21*t(W*5.1+S))}let N=Array.from({length:5},()=>{let q=new Float32Array(2520);return I(q,0,1),I(q,.008+.01*g(),.47),q});for(let q=0;q<51;q++){let W=N[q%5],$=.21+.37*g(),K=Math.floor(g()*(E.length-W.length));for(let ve=0;ve<W.length;ve++)E[K+ve]+=$*W[ve]}for(let q=0;q<8;q++){let W=0,$=Math.floor(g()*1.67*24e3),K=218+g()*178,ve=11800+Math.floor(g()*5e3);for(let he=0;he<ve;he+=3){let we=he/ve,le=4*we*(1-we);W+=3*e*K/24e3*(.86+.34*le+.022*t(31*we+q));let ue=t(W),ae=Math.cos(W),Me=.032*le*(ue+.76*ue*ae+.24*(3*ue-4*ue*ue*ue)+.48*v());E[he+$]+=Me,E[he+$+1]+=Me,E[he+$+2]+=Me}}},!0),impact:()=>w(1.68,E=>{for(let C=0;C<3250;C++)E[C]=v()*.2*(C/3250)**3;let S=.136;m(E,S,51,.83,.302,149),m(E,S,104,.42,.161,52),m(E,S+.005,146,.19,.31,12),f(E,S,.84,.16,.36),f(E,S+.025,.45,.21,.054),f(E,S+.109,.16,.086,.27),m(E,S+.04,890,.046,.27,-110)}),end:()=>w(3.9,(E,S)=>{[38,57,62,65,69,76,74].forEach((F,Y)=>{let N=[.03,.076,.11,.21,.37,.61,.99][Y],q=440*2**((F-69)/12)*(S?.9992:1.0008),W=[.33,.16,.18,.12,.18,.095,.19][Y];for(let[$,K]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])m(E,N,q*$,W*K,1/(Y<2?1.34:1.03),0,.021)})},!0),noise:()=>w(1.18,E=>{for(let S=0;S<E.length;S++)E[S]=v()})};function P(E){return a.has(E)||a.set(E,M[E]()),a.get(E)}function B(){let E=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function S(){!l||!u||!E.length||(P(E.shift()),E.length&&window.requestIdleCallback(S,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(S,{timeout:500})}function G(){let E=window.AudioContext||window.webkitAudioContext;E&&(l=new E({latencyHint:"interactive"}),c=l.createGain(),c.gain.value=.85,c.connect(l.destination),B())}function V(E){if(u=!!E,!u){T();return}try{l||G(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{u=!1}}function T(){if(!d)return;let E=l.currentTime;d.cut.gain.setTargetAtTime(0,E,.012);for(let S of d.voices)try{S.stop(E+.072)}catch{}d=null}function R(E,S=2.5){if(!u||!l||document.hidden)return;T();let C=l,F=r(.1,s(20,Number(S)||2.5)),Y={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(Y,E)&&!Object.hasOwn(M,E))return;for(let ue of Y[E]||[E])P(ue);let N=C.createGain(),q=C.createGain(),W=C.createGain(),$=new Set;d={cut:N,voices:$},N.connect(c),q.connect(N);let K=C.currentTime+.004;q.gain.setValueAtTime(1,K),q.gain.setValueAtTime(1,K+F-s(.115,F*.4)),q.gain.linearRampToValueAtTime(0,K+F);let ve=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(E);if(ve)for(let[ue,ae,Me]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let Pe=C.createDelay(.25),Te=C.createGain();if(Pe.delayTime.value=ue,Te.gain.value=ae,W.connect(Pe),Pe.connect(Te),C.createStereoPanner){let Ne=C.createStereoPanner();Ne.pan.value=Me,Te.connect(Ne),Ne.connect(q)}else Te.connect(q)}function he(ue,ae,Me=K){if(typeof ae=="number"){ue.value=ae;return}ae.forEach(([Pe,Te],Ne)=>Ne?ue.linearRampToValueAtTime(Te,Me+Pe):ue.setValueAtTime(Te,Me+Pe))}function we(ue,ae,Me=0,Pe=1,Te=0,Ne=!1,Re=null){if(Me>=F)return;let Fe=C.createBufferSource(),Ve=C.createGain(),j=K+Me;Fe.buffer=P(ue),Fe.loop=Ne,he(Fe.playbackRate,Pe,j),he(Ve.gain,ae,j),Fe.connect(Ve);let He=Ve;if(Re){let ke=C.createBiquadFilter();ke.type=Re[0],ke.Q.value=Re[2]||.7,he(ke.frequency,Re[1],j),He.connect(ke),He=ke}if(Te!==0&&C.createStereoPanner){let ke=C.createStereoPanner();he(ke.pan,Te,j),He.connect(ke),He=ke}He.connect(q),ve&&He.connect(W),$.add(Fe),Fe.onended=()=>$.delete(Fe),Fe.start(j,Ne?g()*Fe.buffer.duration:0),Fe.stop(K+F+.01)}let le=(ue,ae=.2)=>[[0,0],[s(F*.18,ae),ue],[F*.86,ue],[F,0]];switch(E){case"garage":we("hum",le(.042),0,1,0,!0),we("spanner",.31,s(.37,F*.22),.96,-.37);break;case"keys":we("keys",.308,.01,1,.14);break;case"shutter":we("shutter",.39,0,r(.94,1.52/F),.15);break;case"ignition":{let ue=s(1,F/1.96),ae=.581*ue;we("starter",.29,0,1/ue,-.14),we("engine",[[0,0],[.09*ue,.22],[.51*ue,.21],[1.03*ue,.135],[1.39*ue,.11]],ae,[[0,.22],[.15*ue,.59],[.44*ue,1.1],[.98*ue,.51],[1.42*ue,.31]],.08,!0,["lowpass",[[0,610],[.48*ue,2e3],[1.21*ue,634]]]),we("noise",[[0,0],[.33*ue,.121],[.69*ue,.06],[1.2*ue,0]],ae,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let ue=Ne=>Ne.map(([Re,Fe])=>[Re*F,Fe]),ae=ue([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),Me=ue([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),Pe=ue([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),Te=ue([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);we("engine",Te,0,Me,ae,!0,["lowpass",ue([[0,450],[.5,3590],[.68,1260],[1,410]])]),we("noise",Pe,0,1,ae,!0,["bandpass",1263,1.3]),we("noise",Pe,0,.7,ae,!0,["lowpass",212]);break}case"duel":{for(let[ue,ae,Me]of[[-.55,.39,1],[.58,.64,.89]]){let Pe=ae*F,Te=[[0,1.19*Me],[Pe,1.83*Me],[Pe+F*.054,1.214*Me],[F,1.74*Me]],Ne=[[0,.035],[Pe*.61,.139],[Pe,.164],[Pe+.016*F,.046],[Pe+.085*F,.136],[F,.114]];we("engine",Ne,0,Te,[[0,ue],[F*.55,.52*ue],[F,ue]],!0,["lowpass",[[0,885],[Pe,2006],[F,1737]]]),we("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],Pe,1,ue,!0,["bandpass",1270,1.23])}we("noise",le(.145),0,1,0,!0,["lowpass",320]);break}case"phone":we("phone",.211,.02,.96,-.1);break;case"tape":we("tape",.267,.01,1,.15),we("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":we("radio",.262,.008,1,-.14);break;case"rain":we("rain",le(.161),0,1,0,!0);break;case"gloves":we("gloves",.348,.01,.934,.22);break;case"camera":we("camera",.31,.01,1,.04);break;case"click":we("click",.31,.01,.89,.13);break;case"crowd":we("crowd",le(.237),0,.97,0,!0),we("camera",.241,.09,.97,-.58),we("camera",.18,.55,1.14,.48),we("camera",.124,1.68,1.04,-.45);break;case"end":we("end",.242,.014);break;case"impact":we("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&T()}),{enable:V,cue:R,stop:T}}var gi=n=>document.getElementById(n),ds=Up();function Uc(n){ds.enable(n)}var zu=new Map;function Dc(n){if(!zu.has(n)){let e=new Image;e.src=ART[n],zu.set(n,e.decode().catch(()=>null))}return zu.get(n)}var mv=["duel","pass","sweep","launch","park","home"],Np={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},Vu=n=>("0"+n).slice(-2),Hu=(n,e)=>'<span class="persona"><i></i>'+n+"</span><strong>"+e+"</strong>",fs=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',ks={key:fs("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:fs("M6 3l14 9-14 9z"),flip:fs("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:fs("M20 12H4m6-7-7 7 7 7"),pause:fs("M8 5v14m8-14v14"),skip:fs("M5 5l10 7-10 7zm14 0v14"),again:fs("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:fs("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:fs("M3 12l6 6L21 5")},yr=(n,e,t,i="")=>'<button class="'+i+'" data-film="'+n+'" aria-label="'+t+'">'+e+"</button>";function gv(n){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(n)?"amber":"cool"}function xv(n){return[2,4,17,24,29].includes(n)?"ting":[1,14,18,27,28].includes(n)?"cheung":"both"}function vv(n){return[2,4,17,18,1,14,24,27,28,29,15].includes(n)}function Fp(n,e,t){return Array.isArray(n)?Fp(n[e]||n[2]||"",e,t):typeof n=="object"?t[n.k]===1?n.b:n.a:n||""}var Op=n=>n.replace(/[，。！？、]/g,"").length,yv=(n,e)=>n.sec||Math.max(2.2,Math.min(5.8,1.02+Op(e)*.175)),_v=Array.from({length:120},(n,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function Gu(n){let e=n.pre.concat(n.post,n.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(n.day?2:n.route===1?1:0)]))Dc(t)}function kp({ch:n,chapter:e,part:t,watch:i,choices:s,outcome:r,done:o,exit:a,getView:l}){let c=i&&t==="pre"?[...n.pre,...n.raceShots]:n[t],d=gi("app"),u=gi("fx"),p=u.getContext("2d"),g=Vu(e);u.style.zIndex="2";let v=-1,w=-1,m=0,f=null,A=1,I=!1,M=!1,P=!1,B=null,G=0,V=!0,T=0,R=null,E=!1,S,C,F=null,Y=0,N="",q=!1,W=Array.from({length:43},(Se,Ee)=>'<b style="--k:'+Ee+";--v:"+(16+Math.round(Math.abs(Math.cos(Ee*9.21)+.82*Math.sin(Ee*4.53))*38))+'%"></b>').join("");d.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+yr("back",ks.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+g+'</span><span class="reelTitle">'+n.title+"</span></div><div>"+yr("skip","\u7565\u904E"+ks.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+yr("prev",ks.again,"\u4E0A\u4E00\u93E1")+yr("pause",ks.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(i?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+yr("next",ks.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+n.title+"</span></div></div>";let $=gi("film"),K=gi("stock"),ve=gi("handles"),he=gi("subtitle"),we=gi("onAir"),le=gi("cineNote"),ue=gi("cutFx"),ae=gi("elapsed"),Me=$.querySelector("[data-film=pause]"),Pe=()=>{T=0,$.classList.remove("quiet")},Te=()=>$.classList.add("quiet");function Ne(Se){M=Se,Pe(),$.classList.toggle("paused",M),Me.innerHTML=ks[M?"play":"pause"],Me.setAttribute("aria-label",M?"\u7E7C\u7E8C":"\u66AB\u505C"),R&&(Se?R.pause():R.play().catch(()=>{})),Se?ds.stop():f?.fx&&!I&&ds.cue(f.fx,Math.max(.1,A-m))}function Re(){P||(P=!0,R?.pause(),R=null,G++,ds.stop(),u.style.zIndex="",p.clearRect(0,0,u.width,u.height),B?.dispose(),B=null,d.removeEventListener("click",je),d.removeEventListener("pointermove",He),window.removeEventListener("keydown",J,!0),document.removeEventListener("visibilitychange",j))}function Fe(){P||(Re(),o())}function Ve(){Re(),a()}function j(){document.hidden&&!P&&!M&&Ne(!0)}function He(Se){Se.pointerType==="mouse"&&Pe()}function ke(Se){let Ee=xv(Se);return'<div class="still '+gv(Se)+" "+Ee+'" style="background-image:url('+ART["frame"+Se]+')"></div>'}function Ge(){let Se=S.image;if(K.innerHTML=q?"":Se==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+g+"</span><strong>"+S.label+"</strong><em>"+S.at+"</em></div>":ke(typeof Se=="number"?Se:Np[Se]),E){let Je=document.createElement("video");R=Je,Je.muted=!0,Je.playsInline=!0,Je.preload="auto",Je.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",Je.onplaying=()=>Je.style.visibility="visible",Je.src="./assets/duel.mp4",K.appendChild(Je),M||Je.play().catch(()=>{R===Je&&(Je.remove(),R=null)})}S.split&&(K.innerHTML='<div class="phonePair">'+ke(1)+ke(2)+"</div>"),gi("view").style.display=q?"block":"none",$.classList.toggle("has3d",q),$.classList.toggle("withSignal",!!S.signal),$.classList.toggle("callShot",!!S.call),$.classList.toggle("interact",I),$.classList.toggle("exitShot",!!S.last),$.classList.toggle("wideshot",vv(Se));let Ee="";S.stamp&&(Ee+='<div class="stamp"><i></i>'+S.stamp+"</div>"),S.signal&&(Ee+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+W+"</div></div>"),S.split&&(Ee+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),S.call&&(Ee+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+S.call+"</b></span></div>"),S.slip&&(Ee+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),S.last&&(Ee+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),le.innerHTML=Ee,he.innerHTML=C?Hu(S.who,C):"",he.className=(S.who==="\u963F\u5A77"?"jade":S.who==="\u963F\u7FD4"?"fire":"warm")+(C.length>25?" long":""),ve.innerHTML="",S.options&&(ve.innerHTML='<div class="answerZone"><span class="chooseTitle">'+S.prompt+'</span><div class="answers">'+S.options.map((Je,Xe)=>yr("pick"+Xe,"<b>0"+(Xe+1)+"</b>"+Je,Je,"answer")).join("")+"</div></div>"),S.action&&(ve.innerHTML='<div class="objectCue" style="left:'+S.at[0]+"%;top:"+S.at[1]+'%">'+yr("touch","<span>"+ks[S.action]+"</span><b>"+S.label+"</b>",S.label,"useObj")+"</div>"),!I&&i&&S.options&&(ve.innerHTML="",he.className="fire",he.innerHTML=Hu("\u963F\u7FD4",S.options[s[S.id]||0])),!I&&i&&S.action&&(ve.innerHTML="");let Ue=S.flash?"blink":S.slip?"flash":Se==="slate"?"black":S.last?"low":"";ue.innerHTML=Ue?'<div class="'+Ue+'"></div>':"",!M&&S.fx?ds.cue(S.fx,A):!M&&S.weather&&ds.cue("rain",I?6:A),gi("shotId").textContent=Vu(v+1)+" / "+Vu(c.length),ae.style.width=v/c.length*100+"%",we.hidden=!0,!M&&i&&(S.options||S.action)&&ds.cue(S.action==="play"?"tape":S.action==="key"?"keys":"click",A)}async function Oe(Se){if(P)return;if(Se>=c.length){Fe();return}let Ee=++G;if(R?.pause(),R=null,E=!1,Se=Math.max(0,Se),w=v,v=Se,f=c[Se],S=f,C=Fp(S.words,r,s),m=0,V=!0,q=!1,Y=0,F=null,I=!!(S.options||S.action)&&!i,i&&S.options&&s[S.id]===void 0&&(s[S.id]=0),A=yv(S,S.options?S.options[s[S.id]||0]:C),mv.includes(S.image)){if(!B){Se===0&&(we.hidden=!1);let Ue=l();if(Ue)try{if(B=Ue.lite?Ue.film(n):Dp(Ue,n),Ue.canvas.style.display="none",Ue.texturesReady&&await Ue.texturesReady(),Ee!==G||P)return}catch(Je){console.warn("3D scene fallback",Je),B?.dispose(),B=null}}if(Ee!==G||P)return;if(E=!!B&&e===0&&v===0&&S.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),B)try{B.draw(S.image,0,0)}catch{B.dispose(),B=null}q=!!B}S.split&&await Promise.all([Dc("frame1"),Dc("frame2")]),!q&&S.image!=="slate"&&await Dc("frame"+(typeof S.image=="number"?S.image:Np[S.image])),!(Ee!==G||P)&&(!M&&v!==0&&!I&&T>2.45&&Te(),I&&Pe(),p.clearRect(0,0,u.width,u.height),Ge(),V=!1)}function Qe(Se){if(!(!I||M||V)){if(Pe(),I=!1,$.classList.remove("interact"),S.options)s[S.id]=Se,F=Se,he.innerHTML=Hu("\u963F\u7FD4",S.options[Se]),he.className="fire",ve.innerHTML="",ds.cue("click",.38),Y=Math.max(1.14,Op(S.options[Se])*.152);else{let Ee=S.action==="flip";N=S.action,ds.cue(Ee?"tape":S.action==="key"?"keys":"click",.9),ve.innerHTML='<div class="confirmed">'+ks.tick+"</div>",ue.innerHTML='<div class="'+(Ee?"splice":"blink")+'"></div>',Y=Ee?.74:.45}m=0,A=Y}}function je(Se){if(P)return;let Ee=Se.target.closest("[data-film]")?.dataset.film;if(Ee&&(Se.preventDefault(),Se.stopPropagation()),Ee==="skip"){Fe();return}if(Ee==="back"){Ve();return}if(Ee==="pause"){Ne(!M);return}if(Ee==="prev"&&!V){Pe(),Oe(v-1);return}if(!V){if(I&&M&&Ee&&Ne(!1),I&&Ee?.startsWith("pick")){Qe(Number(Ee.slice(-1)));return}if(I&&Ee==="touch"){Qe(0);return}if(I){Pe(),M&&Ne(!1);return}if(Ee==="next"){Oe(v+1);return}if(M||$.classList.contains("quiet")){M?Ne(!1):Pe();return}!Ee&&Se.target.closest("#transport")||Oe(v+1)}}function J(Se){if(Se.repeat||P)return;let Ee=Se.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(Ee)){if(Se.stopImmediatePropagation(),Se.preventDefault(),Ee==="Escape"){Ve();return}if(Ee==="Space"||Ee==="KeyP"){Ne(!M);return}if(!V){if(Ee==="ArrowLeft"){Oe(v-1);return}if(M){Ne(!1);return}if(I){(Ee==="Digit1"||Ee==="Digit2"||Ee==="Enter")&&Qe(Ee==="Digit2"||Ee==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}V||Oe(v+1)}}}function D(Se){let Ee=u.width,Ue=u.height;p.clearRect(0,0,Ee,Ue),p.strokeStyle="rgba(245,229,201,.22)",p.lineWidth=.9,p.beginPath();for(let[Je,Xe,$e]of _v){let vt=(Xe+Se*(8e-4+$e*77e-5))%1*Ue,ze=(Je+.05*(1-vt/Ue))%1*Ee;p.moveTo(ze,vt),p.lineTo(ze-Ee*.002,vt+(.014+$e*.029)*Ue)}p.stroke()}function Ae(Se,Ee){P||V||M||(T+=Se,T>2.45&&!I&&Te(),q&&(!R||R.readyState<2)&&B.draw(S.image,m,Math.min(1,m/A)),S.weather&&D(Ee),!I&&(m+=Se,R&&R.currentTime>0&&(m=Math.max(m,R.currentTime)),ae.style.width=100*(v+Math.min(1,m/A))/c.length+"%",m>=A&&Oe(v+1)))}return d.addEventListener("click",je),d.addEventListener("pointermove",He),window.addEventListener("keydown",J,!0),document.addEventListener("visibilitychange",j),Gu(n),Oe(0),{tick:Ae,dispose:Re,back:Ve,pause:()=>Ne(!0),skip:Fe}}var qi=Math.PI,Nc=(n,e,t)=>Math.min(t,Math.max(e,n)),_o=(n,e,t)=>n+(e-n)*t,Wu=new Map,Vp=new Map,Mv=new Qo;function Hp(n){if(!Wu.has(n)){let e;Vp.set(n,new Promise(i=>e=i));let t=Mv.load(ART[n],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=ns,t.anisotropy=4,Wu.set(n,t)}return Wu.get(n)}function Fc(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Cs(i);return s.colorSpace=Qt,s.anisotropy=4,s}function Bp(){let n=new no,e=new oo(16770501,2);return e.position.set(5,8,1),n.add(e,new ta(14084863,5462388,1.45)),n}function xi(n,e,t=0,i=0){let s=n.points,r=Nc(Math.floor(e/2),0,s.length-2),o=e*.5-r,a=s[r],l=s[r+1],c=_o(a.dir,l.dir,o),d=_o(a.x,l.x,o),u=_o(a.y,l.y,o)+i,p=_o(a.z,l.z,o);return{x:d+Math.cos(c)*t,y:u,z:p+Math.sin(c)*t,a:c,w:_o(a.w,l.w,o),k:_o(a.k,l.k,o),s:e}}function bv(n){let e=n.points,t=0;e.forEach((i,s)=>{let r=e[Math.min(s+1,e.length-1)],o=e[Math.max(s-1,0)],a=Math.atan2(r.x-o.x,o.z-r.z);for(;a-t>qi;)a-=2*qi;for(;a-t<-qi;)a+=2*qi;i.dir=t=a})}function Sv(n){let e=new Set;n.removeFromParent(),n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[t.material].flat())if(i){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s);for(let s of Object.values(i.uniforms||{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose()}var Gp=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,wv=`
precision highp float;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
uniform sampler2D asphalt,rock,grass,cement,leaves,skyTex;
uniform vec2 skyScale,skyOffset;
uniform vec3 carLoc,dir,fog;
uniform float wet,night,period;
void main(){
 float s=vP.x, d=vP.y, w=vP.z, ty=vT.x;
 vec3 col;
 vec3 dif=vPos-carLoc;
 float r=length(vPos-cameraPosition);
 float forward=dot(dif,dir);
 float across=dot(dif,vec3(-dir.z,0.,dir.x));
 float lampS=abs(mod(s+period*.5,period)-period*.5);
 float lampD=d+3.4;
 float lightPool=exp(-lampS*lampS*.012-lampD*lampD*.026);
 vec3 gold=vec3(1.,.57,.23);
 vec3 blue=vec3(.45,.74,1.);
 float beam=(1.-smoothstep(2.2+max(0.,forward)*.16,4.6+max(0.,forward)*.29,abs(across)))*smoothstep(.4,4.,forward)*(1.-smoothstep(18.,56.,forward));
 beam*=1.-smoothstep(3.,10.,abs(dif.y));
 float distFog=smoothstep(40.,256.,r);
 vec3 lux=mix(vec3(.99,.94,.88),vec3(.19,.28,.415),night);
 if(night<.5){
    float sunPatch=texture2D(grass,vec2((d+s*.7)*.026,s*.04)).g;
    float sunlit=smoothstep(.20,.55,sunPatch+.07*sin(s*.41+d*.33)+.08*sin(s*.063));
    lux*=mix(vec3(.71,.78,.93),vec3(1.14,1.07,.99),sunlit);
 }
 lux+=night*(gold*lightPool*1.16+vec3(.72,.84,1.)*beam*.83);
 if(ty<.5){
    float edge=w-abs(d);
    vec2 uv=vec2(d,s)*.15;
    vec3 stone=texture2D(asphalt,uv).rgb;
    float g=texture2D(asphalt,uv*3.32).g;
    float grain=texture2D(cement,uv*.45).g;
    col=(stone*.88+vec3(g*.25))*vec3(.9,.97,1.);
    col*=.95+.23*(grain-.5);
    float mid=abs(d);
    float white=max(1.-smoothstep(.055,.07,abs(edge-.28)),1.-smoothstep(.047,.06,abs(mid-.126)));
    float tyre=sin((mid/w-.1)*6.28318);
    col*=.94+.06*tyre;
    col=mix(col,vec3(1.,.985,.89)*(.75+g*.57),white*.99);
    col*=1.-.31*(1.-smoothstep(.03,.7,edge));
    float rough=(g+stone.r*1.65+grain*.5)-.92;
    float strip=exp(-abs(lampD+rough*1.85)*1.97);
    float gloss=strip*exp(-lampS*.052);
    col=col*lux*(1.-.28*wet);
    col+=night*gold*gloss*(.24+wet*.84)*max(.12,.7+rough*2.);
    col+=night*(.18+wet*.32)*blue*(.45+rough*.57)*smoothstep(2.,40.,r);
    col+=wet*(.14+beam*.16)*vec3(.61,.73,.85)*max(.1,grain+rough*1.6);
    float line=min(abs(s-5.),abs(s-FINISH));
    if(line<.92){
      float square=mod(floor(s*2.5)+floor(d*2.5),2.);
      col=mix(col,vec3(.13+.68*square)*min(vec3(1.),lux+.3),.85);
    }
 } else if(ty<1.5){
   vec4 leaf=texture2D(leaves,vUv);
   if(leaf.a<.58||min(leaf.r,leaf.b)>.57)discard;
   col=(leaf.rgb*max(.33,1.-min(leaf.r,leaf.b)*.88))*lux*vT.y*vec3(.85,.96,.91);
   col+=vec3(.006,.022,.038)*night;
 } else if(ty<2.5){
   col=texture2D(rock,vUv).rgb*lux*vT.y;
 } else if(ty<3.5){
   col=texture2D(grass,vUv).rgb*lux*vT.y;
 } else if(ty<4.5){
   col=texture2D(cement,vUv).rgb*lux*vT.y;
 } else if(ty<5.5){
   col=vec3(.73,.78,.82)*lux*vT.y;
   col+=night*vT.y*(.12*blue+.04*gold);
 } else {
   col=vT.y>.5?vec3(1.,.19,.055):vec3(1.,.92,.62);
   col*=.78+.28*beam;
 }
 col=mix(col,fog,distFog*.85);
 if(r>110.){
   vec2 coord=skyOffset+(projected.xy/projected.w*.5+.5)*skyScale;
   vec3 horizon=pow(texture2D(skyTex,coord).rgb,vec3(.4545));
   col=mix(col,horizon,smoothstep(110.,206.,r));
 }
 gl_FragColor=vec4(col,1.);
}`;function Wp(n){let e=[],t=[],i=[],s=[],r=[];return{quad(o,a,l,c,d,u=1,p=[0,0,1,0,1,1,0,1]){let g=e.length/3;for(let v of[o,a,l,c])e.push(v.x,v.y,v.z),i.push(v.s,v.d,v.w),s.push(d,Array.isArray(u)?u[s.length/3-g]:u,0);t.push(...p),r.push(g,g+1,g+2,g,g+2,g+3)},finish(){let o=new gn;for(let[a,l,c]of[["position",e,3],["uv",t,2],["param",i,3],["tint",s,3]])o.setAttribute(a,new hn(l,c));return o.setIndex(r),o.computeBoundingSphere(),new Bt(o,n)}}}function Tv(n,e,t,i){let s=t.route===3,r=!t.day,o=s?7371:1711,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=Fc(s?768:1,s?768:1,(f,A,I)=>{if(s)for(let M=0;M<4;M++){let P=M*192;f.fillStyle=(r?["#10192e","#142133","#152137","#242a37"]:["#879095","#939592","#8f918e","#968b80"])[M],f.fillRect(P,0,192,I);for(let B=0;B<32;B++){let G=B*24,V=!1;f.fillStyle=r?"#354157":"#d3c8b5",f.fillRect(P,G+21,192,2);for(let T=0;T<8;T++){let R=P+T*24;T%2===0&&(V=a()>.57),f.fillStyle=r?"#060d1a":"#4b6070",f.fillRect(R+2,G+2,20,17);let E=r?["#ffd693","#97d2ff","#edd4b3","#74a8d2","#ffad63"]:["#b7c2c5","#d7b892","#a7b3b7","#496377","#7893a7"];f.fillStyle=E[Math.floor(a()*5)],f.globalAlpha=V?.65+a()*.35:.045+a()*.1,f.fillRect(R+3,G+4,18,14),f.globalAlpha=1,f.fillStyle=r?"#19212e":"#564e46",f.fillRect(R+12,G+4,1,14),a()<.38&&(f.fillStyle=r?"#3c4a5d":"#c0bfbb",f.fillRect(R+14,G+15,8,6))}}f.fillStyle=r?"#32425d":"#ccc0b2";for(let B=0;B<192;B+=48)f.fillRect(P+B,0,3,I)}});l.colorSpace=Ti,l.wrapT=ns;let c=new Sn({side:Xn,uniforms:{...i,facades:{value:l}},vertexShader:Gp,fragmentShader:`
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
   }`});c.map=l;let d=Wp(c),u=(f,A,I)=>({x:f,y:A,z:I,s:0,d:0,w:0});function p(f,A,I,M,P,B=1){let{x:G,y:V,z:T}=f,R=u(G-A/2,V,T-M/2),E=u(G+A/2,V,T-M/2),S=u(G+A/2,V,T+M/2),C=u(G-A/2,V,T+M/2),F=Y=>({...Y,y:Y.y+I});for(let[Y,N,q]of[[R,E,.85],[E,S,.69],[S,C,1],[C,R,.77]]){let W=Math.floor(a()*4)*.25+.002,$=W+.246,K=I/84;d.quad(Y,N,F(N),F(Y),P,q*B,[W,0,$,0,$,K,W,K])}d.quad(F(R),F(E),F(S),F(C),1,B)}let g=Math.min(...e.points.map(f=>f.y))-5;s||d.quad(u(-2100,g,480),u(2100,g,480),u(2100,g,-4250),u(-2100,g,-4250),2);let v=[];function w(f,A,I){if(v.some(M=>Math.hypot(f-M.x,A-M.z)<I))return!1;for(let M=0;M<e.points.length;M+=3){let P=e.points[M];if(Math.abs(A-P.z)<I+4&&Math.abs(f-P.x)<I+4)return!1}return v.push({x:f,z:A}),!0}let m=(t.reverse?-1:1)*(s?-1:1);if(s)for(let f=14;f<e.length+85;f+=36){if(a()<.24)continue;let A=xi(e,f,m*(49+a()*68));for(let I=0;I<4;I++){let M=A.x+a()*40-20,P=A.z+a()*73-36;if(!w(M,P,19))continue;let B=10+a()*6,G=B*(.61+a()*.38),V=A.y-11+a()*31;p(u(M,V-70,P),B,70,G,0,.78+a()*.42),p(u(M,V,P),B+.35,.68,G+.35,1,1.21),p(u(M,V+.64,P),B*.48,2.34,G*.62,1,1.48),a()>.54&&(p(u(M,V+2.95,P),.26,3.8,.26,1,1.86),p(u(M,V+6.73,P),.37,.47,.37,3,0))}}else for(let f=0;f<e.length+140;f+=80){let A=xi(e,f,m*(75+a()*65)),{x:I,z:M}=A;if(w(I,M,30))if(a()<.48){let P=null,B;for(let G=0;G<=24;G++){let V=G*qi/12,T=Math.cos(V)*29,R=Math.sin(V)*24,E=[u(I+T,g-.7,M+R),u(I+T*.74,g+4+a()*3,M+R*.67),u(I+T*.33+3,g+8+a()*3,M+R*.38),u(I+4,g+14,M-3)];if(G||(B=E),G===24&&(E=B),P)for(let S=0;S<3;S++)d.quad(P[S],E[S],E[S+1],P[S+1],4,.68+a()*.43);P=E}}else p(u(I,g-.3,M),9,1.42,3,1,1.11),p(u(I-1.31,g+1.1,M),4.2,1.52,2.75,1,2.72),p(u(I-1.31,g+1.78,M),4.34,.52,2.84,3,1),p(u(I-1.31,g+2.54,M),.11,6.6,.11,1,2.8),p(u(I-1.31,g+9.12,M),.27,.29,.27,3,0)}n.add(d.finish())}function Av(n,e,t){let i=1801+t.route*87,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=t.day?0:1,o=t.route===1?46:40,a={carLoc:{value:new Ce},dir:{value:new Ce},night:{value:r},wet:{value:t.rain?1:0},period:{value:o},fog:{value:r?new Ce(.078,.16,.25):new Ce(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((m,f)=>a[m]={value:Hp(f===4?"trees":"terrain"+f)}),a.skyTex={value:n.background},a.skyScale={value:n.background.repeat},a.skyOffset={value:n.background.offset};let l=t.route===3,c=t.route===4;(l||c)&&Tv(n,e,t,a);let d=new Sn({uniforms:a,vertexShader:Gp,fragmentShader:wv.replace("FINISH",e.length.toFixed(1)),side:Xn}),u=Fc(128,128,m=>{let f=m.createRadialGradient(64,64,0,64,64,64);for(let[A,I]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])f.addColorStop(A,"rgba(255,187,94,"+I+")");m.fillStyle=f,m.fillRect(0,0,128,128)}),p=new io({map:u,blending:Kn,transparent:!0,depthWrite:!1}),g={},v=(m,f,A)=>{let I=m+f+A;if(g[I])return g[I];let M=Fc(A===1?128:768,A===1?128:192,(P,B,G)=>{if(P.fillStyle=A===1?"#0d1115":A===2?"#121a24":"#09518d",P.fillRect(0,0,B,G),P.fillStyle="#fffefa",P.textAlign="center",A===1){P.fillRect(0,0,B,4),P.fillRect(0,124,B,4),m==="L"&&(P.translate(128,0),P.scale(-1,1)),P.beginPath(),P.moveTo(7,6),P.lineTo(62,6),P.lineTo(122,64),P.lineTo(62,122),P.lineTo(7,122),P.lineTo(67,64),P.fill();return}if(A===2){P.fillStyle="#ee2925",P.fillRect(0,0,B,13),P.fillRect(0,G-13,B,13),P.fillStyle="#fff",P.font="italic bold 88px sans-serif",P.fillText(m,B*.5,125);for(let V=0;V<4;V++)for(let T=0;T<4;T++)(V+T)%2===0&&(P.fillRect(24+V*30,36+T*30,30,30),P.fillRect(624+V*30,36+T*30,30,30));return}P.strokeStyle="white",P.lineWidth=6,P.strokeRect(6,6,B-12,G-12),P.font="bold 72px sans-serif",P.fillText(m,380,88),P.font="bold 46px sans-serif",P.fillText(f,380,156)});return g[I]=new vn({map:M})},w=[];for(let m=-96;m<e.length+62;m+=96){let P=function(T,R,E,S,C,F){let Y=xi(e,T,R,E),N=new Bt(new yn(S,C),F);N.position.set(Y.x,Y.y,Y.z),N.rotation.y=-Y.a,f.add(N)},B=function(T,R,E,S,C,F=1,Y=5){let N=I(T-S,R-S,E),q=I(T+S,R+S,E),W=I(T-S,R+S,E),$=ve=>({...ve,y:ve.y+C});A.quad(N,W,$(W),$(N),Y,F),A.quad(W,q,$(q),$(W),Y,F*.72);let K=I(T+S,R-S,E);A.quad(K,N,$(N),$(K),Y,F*.58),A.quad(q,K,$(K),$(q),Y,F*.87)},G=function(T,R,E,S,C,F,Y=0,N=1){let q=I(T,R,E),W=q.a+Y,$=Math.cos(W)*S*.5,K=Math.sin(W)*S*.5,ve={...q,x:q.x-$,z:q.z-K},he={...q,x:q.x+$,z:q.z+K},we=F%2*.5+.005,le=we+.49,ue=F<2?.505:.005,ae=ue+.49;s()<.5&&([we,le]=[le,we]),A.quad(ve,he,{...he,y:he.y+C},{...ve,y:ve.y+C},1,[N*.52,N*.52,N,N],[we,ue,le,ue,le,ae,we,ae])},f=new Gn,A=Wp(d),I=(T,R,E)=>({...xi(e,T,R,E),d:R}),M=(T,R,E=0,S=0)=>I(T,(xi(e,T).w+E)*R,S),V=T=>(t.route===1||c?-1:1)*(t.reverse?-1:1);for(let T=m;T<m+96;T+=2){let R=T+2,E=xi(e,T),S=E.w;A.quad(M(T,-1),M(T,1),M(R,1),M(R,-1),0);for(let C of[-1,1]){let N=function(W,$,K,ve,he,we,le=4,ue=1){A.quad(M(T,C,W,typeof $=="function"?$(T):$),M(R,C,W,typeof $=="function"?$(R):$),M(R,C,K,typeof ve=="function"?ve(R):ve),M(T,C,K,typeof ve=="function"?ve(T):ve),he,we,[T/le,0,R/le,0,R/le,ue,T/le,ue])},F=C===V(T),Y=W=>3.7+Math.sin(W*.024)*1.43+Math.sin(W*.075)*.5;N(0,0,.09,.105,4,1.24,3,.08),N(.09,.105,.68,.115,4,.92,4,.22),F?(N(.68,.115,.88,.77,4,.8,3,.28),N(.88,.77,3.9,Y,2,[.57,.57,1,1],6),N(3.9,Y,16,W=>Y(W)+6,3,.74,7,1.7)):(N(.68,.115,2,-.42,3,.8),N(2,-.42,17,-9,3,.64,7,2.5)),(!F||Math.abs(E.k)>.012)&&(N(.35,.52,.29,.615,5,.42),N(.29,.615,.36,.7,5,.92),N(.36,.7,.29,.79,5,.52),N(.29,.79,.36,.87,5,1.25),T%4===0&&B(T,C*(S+.5),.06,.07,.79,.65),T%8===0&&B(T,C*(S+.37),.85,.058,.09,C<0?1:0,6));let q=F||(l||c?Math.sin(T*.019+(l?-.95:2.784))>.77:Math.sin((T-136)*.014+t.route*.8)>.12||Math.cos((T-98)*.041)>.82);if(T%4===0&&(q||s()<(l||c?.12:.45))&&G(T+s(),C*(S+(F?1.65:1.32)),F?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,C*(.54+s()*.83),.88+s()*.2),q&&T%6===0){let W=C*(S+3+s()*2.9),$=6+s()*5.3;(l||c)&&(W=C*Math.max(Math.abs(W),S+.57+$*.5)),G(T,W,F?1.1:-1.9,$,$*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),G(T+s()*4,C*(S+7.8),F?1.9:-3.7,11+s()*6,7+s()*5,2,C*1.14,.81)}T%12===0&&E.k*C<-.012&&(B(T,C*(S+.49),.1,.058,1.35,.95),P(T,C*(S+.44),1.53,.98,.98,v(E.k>0?"R":"L","",1)))}if(T%o===0){let C=-S-.63;if(B(T,C,0,.082,6.75,.7),A.quad(I(T,C,6.68),I(T,C+1.84,7.04),I(T,C+1.84,7.13),I(T,C,6.79),5,.91),A.quad(I(T,C+1.55,6.94),I(T,C+2.48,6.94),I(T,C+2.48,7.12),I(T,C+1.55,7.12),6,0),r){let F=new Jo(p),Y=I(T-.22,C+2,6.91);F.position.set(Y.x,Y.y,Y.z),F.scale.set(6.6,6.6,1),f.add(F)}}if(T>0&&(T===56||T%500===0)&&T<e.length-80){let C=-S-1.52;B(T,C,0,.072,2.67),P(T,C,2.81,3.9,1,v(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053","\u5C71\u9802\u9053","\u6E05\u6C34\u7063\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road","Peak Road","Clear Water Bay Rd"][t.route]+"   "+((e.length-T)/1e3).toFixed(1)+" km",0))}if((T>=14&&T<=54||T>e.length-60&&T<e.length+24)&&T%8===0)for(let C of[-1,1]){let F=C*(S+.72),Y=F-C*.78;B(T,F,0,.038,3.42,.86);let N=T%16===0?1:0;A.quad(I(T,F,3.38),I(T-.15,Y,3.28),I(T-.15,Y,2.9),I(T,F,2.65),6,N)}if(T===6||T===e.length){for(let C of[-1,1]){B(T,C*(S+.14),0,.132,5.4,.5);for(let F=0;F<4;F++)B(T-.17,C*(S+.14),F+1,.134,.23,1,6)}P(T,0,5.22,2*S+.55,1.31,v(T===6?"START":"FINISH","",2))}}f.add(A.finish()),n.add(f),w.push({group:f,start:m})}return{u:a,chunks:w}}var qp=Math.tan(16*qi/180),ma=.14;function Ev(n){let e=new Ce,t=.37*2*qp,i=0,s=6.55;return n.updateMatrixWorld(!0),n.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry.attributes.position;for(let a=0;a<o.count;a++){e.fromBufferAttribute(o,a).applyMatrix4(r.matrixWorld);let l=Math.sqrt(e.x*e.x+e.z*e.z);i=Math.max(i,l),s=Math.max(s,(l+ma*e.y+(e.y-ma*l)/t)/(1+ma*ma))}}),{radius:i,distance:s}}function Cv(){let n=new fi(8,8,{minFilter:$n,magFilter:$n}),e=new no,t=new ar(-1,1,1,-1,0,1),i=new Sn({uniforms:{mirror:{value:n.texture},stepSize:{value:new Rt(.001,.002)},baseY:{value:.35}},depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   }`}),s=new Bt(new yn(2,2),i);return s.frustumCulled=!1,e.add(s),{mirror:n,scene:e,screen:t,mat:i}}function Rv(n){let e=n.children.filter(s=>s.rotation.order==="YXZ"&&s.isMesh&&s.position.y>.3&&s.position.y<.39),t=Fc(256,384,(s,r,o)=>{function a(l,c,d,u,p){s.save(),s.translate(r*(.5+l/3.65),o*(.5+c/5.92)),s.scale(r*d/3.65,o*u/5.92);let g=s.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,"rgba(0,0,0,"+p+")"),g.addColorStop(.43,"rgba(0,0,0,"+p*.77+")"),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(-1,-1,2,2),s.restore()}a(0,0,1.64,2.86,.6);for(let l of e){let c=l.position;a(c.x,c.z,.48,.52,.8),a(c.x,c.z,.25,.19,1)}}),i=new Bt(new yn(3.65,5.92),new vn({map:t,transparent:!0,depthWrite:!1}));return i.position.y=.011,i.rotation.x=-qi*.5,i.renderOrder=-3,i}function zp(n,e){for(let t of n.children)t.material?.uniforms?.showroom&&(t.material.uniforms.showroom.value=e),t.rotation.order==="YXZ"&&t.rotation.set(0,0,0,"YXZ")}var Oc=class{async texturesReady(){await Promise.all(Vp.values())}constructor(e){this.canvas=e,this.r=new wc({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new Ln(50,1,.08,375),this.m=new Ln(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e,t={},i=0){let{paint:s,rims:r,wing:o,wrap:a,kit:l,plate:c}=t||{},d=JSON.stringify([i,e,s,r||0,o||0,a||0,l||0,c||""]),u=this.cars.get(d),p=u||Ac(e,t||{});if(u&&this.cars.delete(d),this.cars.set(d,p),this.cars.size>4){let g=this.cars.keys().next().value;Sv(this.cars.get(g)),this.cars.delete(g)}return zp(p,0),p}resize(e,t,i=1){this.w=e,this.h=t,this.quality=i,this.c.aspect=e/t,this.sizeFor(!!this.fit)}sizeFor(e){let{w:t,h:i,quality:s}=this,r=e?Math.min(Math.max(devicePixelRatio||1,[1.08,1.85,2.3][s]),3,Math.sqrt([95e4,225e4,36e5][s]/t/i)):Math.min(devicePixelRatio||1,2.5,Math.sqrt([55e4,105e4,22e5][s]/t/i));this.canvas.width===Math.floor(t*r)&&this.canvas.height===Math.floor(i*r)||(this.r.setSize(Math.floor(t*r),Math.floor(i*r),!1),this.c.updateProjectionMatrix())}clear(){for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(i){i&&!e.has(i)&&(i.dispose(),e.add(i))},e=new Set;this.scene.traverse(i=>{(i.isMesh||i.isSprite)&&(i.isMesh&&t(i.geometry),t(i.material.map),t(i.material))})}this.fit=null,this.floor=null,this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null,this.player=null,this.rival=null}garage(e,t={}){this.clear(),this.canvas.style.display="block",this.scene=Bp(),this.player=this.car(e,t),this.scene.add(this.player),this.player.visible=!0;let i=new oo(16737088,2.2);i.position.set(-1,2,-6),this.scene.add(i),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015}),zp(this.player,1),this.garageId=e,this.fit=Ev(this.player),this.floor=Rv(this.player),this.scene.add(this.floor),this.sizeFor(!0)}showroom(e,t=0){let i=this.c,s=this.r,r=Math.pow(Math.cos(e),10),o=Math.max(this.fit.distance,this.fit.radius*Math.hypot(1,1/(.565*qp*Math.min(2.42,i.aspect)))*(1-.15*r));if(t===0)i.fov=32,i.position.set(o*Math.sin(e),o*ma,o*Math.cos(e)),i.lookAt(0,0,0),i.setViewOffset(this.w,this.h,-this.w*.14,-this.h*.15,this.w,this.h);else{let a=this.garageId,l=[2.215,2.215,2.215,1.98,2.215,2.079,2.14,2.215,2.015,2.045][a],c=[2.23,2.23,2.23,1.895,2.23,2.23,2.17,2.23,2.02,1.9][a],d=t===1,u=t===3,p=t===2,g=this.player.children.find(A=>A.rotation.order==="YXZ"&&A.position.x<0&&A.position.z<0),v=d?[0,i.aspect>1.75?.574:.631,0]:u?[-.82,.39,g?.position.z??-1.285]:p?[-.32,[.455,.455,.56,.55,.4,.605,.475,.57,.5,.47][a],-l+.17]:[-.29,.555,c-.15],w=d?Math.max(2.94,5.69/i.aspect):u?Math.max(1.14,1.62/i.aspect):Math.max(1.63,2.44/i.aspect),m=d?8.5:u?2.85:3.65,f=d?.164:u?.095:p?.19:.155;i.fov=Math.atan(w*.5/m)*360/qi,i.position.set(v[0]+m*Math.sin(e),v[1]+m*f,v[2]+m*Math.cos(e)),i.lookAt(...v),i.updateProjectionMatrix()}if(this.quality!==0&&t<2){let a=this.reflection||(this.reflection=Cv()),l=a.mirror,c=Math.min(1,820/this.w),d=Math.max(64,Math.round(this.w*c)),u=Math.max(40,Math.round(this.h*c));l.setSize(d,u),a.mat.uniforms.stepSize.value.set(1/d,1/u),a.mat.uniforms.baseY.value=t===1?.305:.35,this.floor.visible=!1,this.player.scale.y=-1,s.setRenderTarget(l),s.render(this.scene,i),this.player.scale.y=1,this.floor.visible=!0,s.setRenderTarget(null),s.render(a.scene,a.screen),s.autoClear=!1,s.clearDepth()}s.render(this.scene,i),s.autoClear=!0,i.clearViewOffset()}setup(e,t,i){this.clear(),this.sizeFor(!1),this.canvas.style.display="block",bv(e),this.track=e,this.opt=t,this.scene=Bp(),this.player=this.car(t.car,t.look),this.scene.add(this.player);let s=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1;this.rival=i.bot?this.car(s,t.rivalLook,1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let r=Hp("sky"+(t.day?t.rain?3:2:t.route===1||t.route===4?1:0));r.wrapT=Ni,r.wrapS=Kr,r.colorSpace=Qt,r.image&&(r.needsUpdate=!0),this.scene.background=r,this.set=Av(this.scene,e,t)}race(e,t,i,s=!1,r=0,o=null){let a=this.c,{p:l,bot:c}=e,d=this.track,{day:u,rain:p}=this.opt,{u:g,chunks:v}=this.set,w=(W,$)=>{let K=xi(d,$.s,$.x,.024),ve=Math.atan2(xi(d,$.s+1,$.x).y-xi(d,$.s-1,$.x).y,2);return W.position.set(K.x,K.y,K.z),W.rotation.set(ve,-K.a-$.yaw,$.steer*$.speed*32e-5,"YXZ"),W.userData.update({s:$.s,period:this.opt.route===1?46:40,speed:$.speed,brake:$.brake,steer:$.steer,rain:p,night:!u,dt:t}),K},m=w(this.player,l),f=m.a,A=i===1,I=i===2;if(c){let W=c;if(c.finishTime!=null){let $=e.time-c.finishTime;W={...c,s:d.length+Math.min(41,$*c.speed/3.6),brake:1,speed:Math.max(0,c.speed-$*16)}}w(this.rival,W),this.rival.visible=W.s>l.s-130&&W.s<l.s+195}for(let W of v)W.group.visible=W.start-238<l.s&&W.start+(s?208:116)>l.s;g.carLoc.value.set(m.x,m.y,m.z),g.dir.value.set(Math.sin(f+l.yaw),0,-Math.cos(f+l.yaw));let M=l.speed/155,P=A?0:Nc((r-1)*.5,0,1),B=c&&!A&&!o?Nc(1-l.s/16,0,1):0,G=B*B*(3-2*B),V=Nc(2-a.aspect,0,1),T=G*(.75+1.2*V),R=(A?-.72:I?8.85:6.55+M*.3)+P*1.8+G*(.97+1.7*V*V),E=f+l.yaw*(A?.82:.42)-P*(.33-.16*V),S=A?1.31:I?3.73:2.16+.16*M,C=xi(d,l.s-R,0,S+P*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),a.position.set(m.x+Math.cos(f)*T-Math.sin(E)*R,C.y+(Math.random()-.5)*this.shake,m.z+Math.sin(f)*T+Math.cos(E)*R);let F=xi(d,l.s+(A?14:12)-P*5,l.x*(A?.95:.85)+T,A?.54:I?-.78:-.15);a.lookAt(F.x+Math.cos(f)*l.yaw*4,F.y,F.z+Math.sin(f)*l.yaw*4),a.rotateZ(.016*l.steer*M),a.fov=(A?62:I?49:48)+5*M+Math.max(0,1.65-a.aspect)*13,a.updateProjectionMatrix();let Y=this.scene.background,N=(W,$,K,ve)=>{let he=2*Math.atan(Math.tan(K*qi/360)*$)/2.05,we=K/72;Y.repeat.set(he,we),Y.offset.set(.5-he/2+W/2.05,.5-we/2+ve)};N(f,a.aspect,a.fov,(F.y-a.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),this.player.visible=!A,o&&o(a,N);let q=this.r;if(q.render(this.scene,a),s){let W=q.domElement.width,$=q.domElement.height,K=Math.floor(Math.min(.234*W,.475*$)),ve=Math.floor(K/4.18),he=Math.round((W-K)*.5),we=Math.floor($*.966-ve),le=this.m;le.aspect=K/ve,le.updateProjectionMatrix();let ue=xi(d,l.s-22,l.x,.8);le.position.set(m.x,m.y+1.46,m.z),le.lookAt(ue.x,ue.y,ue.z),le.projectionMatrix.elements[0]*=-1,this.player.visible=!1,N(f+qi,le.aspect,31,0),q.setViewport(he,we,K,ve),q.setScissor(he,we,K,ve),q.setScissorTest(!0),q.render(this.scene,le),q.setScissorTest(!1),q.setViewport(0,0,W,$),this.player.visible=!A}}};var jt="\u963F\u7FD4",Wt="\u963F\u5A77",vi="\u5FB7\u53D4",kc="\u5609\u96EF",et=(n,e="",t="",i="",s={})=>({image:n,who:e,words:t,fx:i,...s}),Dt=(n,e,t,i={})=>et(n,"","",t,{sec:e,...i}),wn=(n,e,t,i={})=>Dt(n,e,t,i),Bc=(n,e,t,i,s={})=>et(n,"","","",{id:i,prompt:e,options:t,...s}),qu=(n,e,t,i={})=>et(n,"","","",{label:e,action:t,...i}),Ei=(n,e,t)=>({k:n,a:e,b:t}),Bs=(n,e,t)=>[n,e,t],Iv=(n,e,t=1.85)=>Dt("slate",t,"impact",{label:n,at:e}),_r=(n,e,t,i,s,r,o,a,l,c,d,u)=>({title:n,spot:e,at:t,cover:i,route:s,reverse:r,day:o,rain:a,ai:l,pre:c,post:d,tag:u}),Mo=[_r("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[wn("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),Dt(24,.68,"click",{flash:!0}),Dt(23,.56,"ignition"),wn("pass",2.23,"pass"),Iv("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),Dt(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),et(15,vi,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),Dt(13,1.1,"keys"),et(14,jt,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),et(0,vi,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),qu(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),Dt(25,1.45,"ignition"),et(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),et(2,Wt,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),Bc(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),et(2,Wt,Ei("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),et(1,jt,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),et(2,Wt,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),Dt(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[Dt(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),et(17,Wt,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),et(18,jt,"\u6574\u597D\u5497\u5587\u3002"),et(3,Wt,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),Dt(18,1.38,""),et(19,jt,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),et(17,Wt,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),et(4,Wt,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),_r("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[wn("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),et(5,kc,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),et(4,Wt,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),Bc(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),et(17,Wt,Ei("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),et(1,jt,Ei("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),Dt(24,1.4,"radio"),wn("launch",2.8,"ignition")],[et(17,Wt,Bs(Ei("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),et(18,jt,Bs(Ei("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),et(17,Wt,Bs(Ei("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),Dt(19,1.8,"rain",{weather:!0}),et(3,Wt,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),et(1,jt,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),et(2,Wt,"\u2026\u2026\u5187\u558E\u3002"),Dt(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),_r("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[et(5,kc,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),et(3,jt,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),et(5,kc,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),Dt(14,1.75,"rain"),et(15,vi,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),et(1,jt,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),et(15,vi,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),Dt(25,1.3,"ignition")],[Dt(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),et(7,vi,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),qu(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),et(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),et(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),et(7,vi,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),et(14,jt,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),et(7,jt,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),Dt(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),_r("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[wn("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),et(6,jt,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),et(26,Wt,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),et(27,jt,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),et(4,Wt,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),Dt(24,1.12,"click"),wn("pass",2.6,"pass")],[et(6,Wt,Bs("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),et(27,jt,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),et(26,Wt,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),et(6,Wt,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),Bc(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),et(6,Wt,Ei("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),et(27,jt,"\u5C0D\u5514\u4F4F\u3002"),Dt(26,2.5,"rain",{weather:!0}),et(6,Wt,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),_r("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[et(18,jt,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),et(17,Wt,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),et(18,jt,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),et(3,jt,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),et(4,Wt,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),Dt(23,.83,"click"),et(5,kc,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),wn("duel",2.87,"duel")],[et(17,Wt,Bs("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),et(18,jt,Bs("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),Dt(19,1.44,""),et(17,Wt,"\u597D\u5440\u3002"),et(18,jt,"\u2026\u2026\u5413\uFF1F"),et(3,Wt,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),Dt(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),_r("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[Dt(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),et(8,vi,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),et(29,Wt,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),et(28,jt,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),et(8,vi,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),wn("sweep",3.15,"pass")],[qu(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),Dt(21,1.2,"click"),et(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),et(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),et(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),Dt(28,2.5,""),et(8,vi,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),et(28,jt,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),Dt(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),_r("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[Dt(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),et(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),et(29,Wt,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),et(28,jt,"\u9EDE\u89E3\u5440\uFF1F"),et(29,Wt,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),Bc(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),et(29,Wt,Ei("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),wn("launch",2.6,"ignition")],[et(10,Wt,Bs("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),et(28,jt,Bs("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),et(29,Wt,Ei("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),Dt(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),et(30,vi,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),et(11,jt,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),et(30,vi,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),Dt(12,1.4,"garage"),et(11,jt,Ei("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),Dt(13,1.12,"keys"),et(11,Wt,Ei("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),et(31,vi,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),et(12,jt,"\u7559\u591A\u9663\u5566\u3002","garage"),Dt(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],Pv=[[wn("sweep",3.35,"pass")],[wn("duel",2.8,"duel"),Dt(24,.62,"click"),wn("home",3.05,"pass")],[wn("sweep",3.2,"pass",{weather:!0})],[Dt(23,.65,"ignition"),wn("duel",2.7,"duel",{weather:!0}),wn("home",2.9,"pass",{weather:!0})],[wn("pass",2.55,"pass"),Dt(24,.8,"click"),wn("home",2.65,"duel")],[Dt(28,1.56,"crowd")],[wn("duel",3.15,"duel"),Dt(23,.56,"click"),wn("pass",2.27,"pass"),wn("home",3.47,"duel")]];Mo.forEach((n,e)=>n.raceShots=Pv[e]);var Jt=n=>document.getElementById(n),Qc=Jt("app"),xs=Jt("over"),Xu=Jt("cover"),$u=Jt("fx"),zs=$u.getContext("2d"),wr=(n,e,t)=>Math.max(e,Math.min(t,n)),Gs=n=>("0"+n).slice(-2),Kp=n=>Gs(Math.floor(n/6e4))+":"+Gs(Math.floor(n/1e3)%60)+"."+("000"+n%1e3).slice(-3),ei=n=>n==null?"\u2014":Kp(Math.floor(n*1e3)),jp=new FontFace("Race","url("+ART.race+")");document.fonts.add(jp);jp.load();var Lv={inspect:"M21 21l-6-6m2.5-5A7.5 7.5 0 1 1 2.5 10a7.5 7.5 0 0 1 15 0ZM10 6.5v7M6.5 10h7",league:"M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v5M6 21h12M9 19h6",car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},$t=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Lv[n]+'"/></svg>',It=(n,e,t="",i="")=>'<button data-a="'+n+'" class="'+t+'" '+(i?'aria-label="'+i+'"':"")+">"+e+"</button>",ms=(n,e,t)=>It(n,$t(e),"round",t),Vs=$t("go"),wo=n=>'<div class="eyebrow">'+n+"</div>",eh=(n,e,t="")=>'<header class="top"><div class="row">'+It("back",$t("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+n+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",To=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"],["\u5C71\u9802","THE PEAK",3.2,"\u5C71\u9802\u5EE3\u5834","\u8584\u6276\u6797\u9053"],["\u6E05\u6C34\u7063","CLEAR WATER BAY",3.8,"\u9F8D\u8766\u7063","\u5927\u5773\u9580"]],Qp=n=>n.route===1||n.route===4?n.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":n.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",Er=n=>To[n.route][0]+" \xB7 "+Qp(n),va=n=>(n.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(n.rain?"\u96E8\u5929":"\u4E7E\u5730"),Dv=n=>Er(n)+"\u3000"+To[n.route][2].toFixed(2)+" km\u3000"+va(n),ya=null,e0={},Uv={badges:{},choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},Ze={...Uv};try{Object.assign(Ze,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function Tr(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(Ze))}catch{}}hh(Ze,Na(Ze));(!Ze.badges||typeof Ze.badges!="object")&&(Ze.badges={});Sound.mute(Ze.muted);var Un=0,rf="story",qc=!1,Xp="",Xc=null,zc=0,Ku=new Map;function t0(n,e){return[n.route,+n.reverse,+n.day,+n.rain,+n.assist,n.car,e,Ua(dn.bank[n.car][e].tune)].join(".")}function n0(n){return["A","B"].map((e,t)=>e+"\u3000"+ei(Ku.get(t0(n,t)))).join("\u3000\uFF0F\u3000")}var Yc={route:0,reverse:!1,day:!1,rain:!1,ai:0},Lt="home",Ii="",wt="story",an=Ze.ch,Nv="pre";var Zc=2,Qn=!1,Ri,_i,_a,ju,Bn,Xi,zt,Mt,br=0,ga=0,Qu=1,ef=0,Vc,Jc=0,Mr=0,tf=0,i0={route:0,reverse:!1,day:!1,rain:!1,ai:2},$c="home",dn={car:0,tune:0},sn=-.87,Hs=null,Ar=new Map,ps=new Set,Ma={throttle:0,brake:0},bo=null;function of(){let n=innerWidth,e=innerHeight;_a=n<e,Ri=Math.max(n,e),_i=Math.min(n,e),ju=Math.min(Ri/100,_i/51),document.documentElement.style.fontSize=ju+"px",Jt("game").classList.toggle("turn",_a),Jt("game").style.width=Ri+"px",Jt("game").style.height=_i+"px",$u.width=Ri,$u.height=_i,Bn?.resize(Ri,_i,Ze.quality),Xc=null,(Lt==="pause"||Lt==="finish")&&zt&&Bn.race(zt,0,Ze.cam,Ze.cam===1&&Ze.mirror)}addEventListener("resize",of);of();function Cr(){Ar.clear(),ps.clear(),bo=null,Ma={throttle:0,brake:0},Hs=null}function qs(n,e,t="",i="center",s=""){ya?.dispose(),ya=null,Cr(),xs.innerHTML="",Ii="",zs.clearRect(0,0,Ri,_i),Bn?.scene&&n!=="race"&&n!=="garage"&&Bn.clear(),Lt=n,Xu.className=s,Xu.style.backgroundImage=t?"url("+ART[t]+")":"",Xu.style.backgroundPosition=i,Qc.innerHTML=e}function Sr(){Sound.scene("menu"),wt="story",Qn=!1,qs("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+ms("audio",Ze.muted?"muted":"sound","\u97F3\u6548")+ms("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?ms("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["league","\u8ECA\u624B\u6311\u6230","RIVALS"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([n,e,t])=>It(n,"<b>"+$t(n)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner"><div class="garageLinks">'+It("classic","<small>NEW</small> \u5C71\u8DEF\u7D93\u5178","hotGarage")+It("garage",$t("car")+"\u6211\u7684\u8ECA\u623F"+$t("right"),"smallBtn openShop")+'</div><div class="en" style="margin-top:.7rem">'+en[Ze.car][0]+" \xB7 "+(Ze.slots[Ze.car]?"B":"A")+"\u3000"+Mf(Ze.tune,Ze.car)+"</div></div></section>","hero","77% 50%")}function ba(){wt="story",Qn=!1,Sound.scene("story");let n=Mo[an],e=an===6?"TEAM":n.ai?"DUEL":"SOLO";qs("selector",'<div class="veil darkside storyVeil"></div>'+eh("\u56DE\u7A0B\u7559\u71C8","STORY",It("watch",$t("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+wo("CHAPTER "+Gs(an)+"\u3000/\u3000"+e)+"<h1>"+n.title+"</h1><p>"+n.tag+'</p><div class="sub">'+$t("pin")+n.spot+'\u3000<span class="num">'+n.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(Ze.clears).length+" / 7\u3000"+(Ze.clears[an]?ei(Ze.clears[an].time):"")+'</div><div class="chIdx">'+Mo.map((t,i)=>It("ch"+i,i>Ze.ch?$t("lock"):Gs(i),(i===an?"on ":"")+(Ze.clears[i]?"done":""),"\u7AE0\u7BC0 "+i)).join("")+'</div></div><div class="chBtns">'+(Ze.clears[an]?It("brief","\u91CD\u8DD1","flat"):"")+It("chapter",(Ze.clears[an]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+Vs,"primary")+"</div></div>","frame"+n.cover,"center 40%"),Gu(n)}function xa(n="pre"){Nv=n,Sound.scene("story"),qs("dialogue","");let e=Mo[an];ya=kp({ch:e,chapter:an,part:n,watch:Qn,choices:Qn?e0:Ze.choices,outcome:Qn?2:Zc,getView:()=>af(!0)?Bn:null,exit:()=>{Qn=!1,an=Math.min(Ze.ch,an),ba()},done:()=>{Qn||Tr(),n==="pre"?Qn?(Zc=2,xa("post")):yi():an===6?(Qn||(Ze.end=!0,Tr()),Fv()):(an++,Qn?xa():ba())}})}function Fv(){Sound.scene("story"),qs("end",'<div class="veil darkside"></div><div class="chS enter">'+wo("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+It("home","\u56DE\u4E3B\u9078\u55AE","flat")+It("story","\u7AE0\u7BC0\u9078\u64C7"+Vs,"primary")+"</div>","frame31")}function s0(n,e,t){return'<div class="buttons">'+e.map((i,s)=>It(n+s,i,s===Number(t)?"on":"")).join("")+"</div>"}var Ci=(n,e,t,i)=>'<div class="buttonrow"><span>'+n+"</span>"+s0(e,t,i)+"</div>";function Ov(n){let e=Ys(n.route,n.reverse).points.filter((c,d)=>d%6===0),t=e.map(c=>-c.z),i=e.map(c=>c.x),s=Math.min(...t),r=Math.min(...i),o=Math.min(385/(Math.max(...t)-s),120/(Math.max(...i)-r)),a=e.map(c=>[13+(-c.z-s)*o,14+(c.x-r)*o].map(Math.round)),l=a.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+a.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+a[0][0]+'" cy="'+a[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var r0=n=>n===1?0:1,Sa=n=>[wt,n.route,+n.reverse,+n.day,+n.rain,n.ai,n.car,Ua(n.tune),+n.assist].join(".")+(wt==="duel"&&n.rival!=null&&n.rival!==r0(n.car)?".vs"+n.rival:""),wa=null;function kv(){Ii="duelCar";let n=en.map((e,t)=>It("opp"+t,'<img src="'+ART["model"+t]+'" alt=""><b>'+e[0]+"<i>"+Lr[t][0]+"</i></b><span>"+e[2]+"</span>",t===wa?"on":"",e[0]+" "+e[2])).join("");xs.innerHTML='<div class="panelShade"><section class="panel rivalPicker"><h2>\u5C0D\u624B\u5EA7\u99D5 <span class="en">VERSUS</span>'+It("oppAuto","\u9810\u8A2D\u5C0D\u624B","smallBtn"+(wa===null?" on":""))+ms("close","close","\u95DC\u9589")+'</h2><div class="rivalGrid">'+n+"</div></section></div>"}var o0=["\u91D1","\u9280","\u9285"];function a0(n){let e=[123,112,134,137,132][n.route]*(n.reverse?1.028:1)*(n.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function l0(n,e){return'<div class="medals">'+a0(n).map((t,i)=>'<span class="m'+i+(e&&e<=t?" earned":"")+'"><i>'+o0[i]+'</i><b class="num">'+ei(t).slice(0,5)+"</b></span>").join("")+"</div>"}var c0=n=>"sky"+(n.day?n.rain?3:2:[1,4].includes(n.route)?1:0),nf=["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B","\u738B\u724C"];function So(){wt="league",Sound.scene("menu");let n=Vn[Un],e=Yi(Ze,Un),t=Vn.reduce((a,l,c)=>a+fh(Yi(Ze,c)),0),i=Math.floor(Un/5),s=Vn.map((a,l)=>Math.floor(l/5)!==i?"":It("event"+l,'<b class="en">'+Gs(l+1)+'</b><img src="'+ART["rival"+l]+'" alt=""><span><strong>'+a.name+"</strong><em>"+To[a.route][0]+"\u3000"+en[a.rival][0]+'</em></span><span class="starLine">'+uh(Yi(Ze,l))+"</span>",l===Un?"focus":"")).join(""),r=["\u7387\u5148\u885D\u7DDA","\u9650\u6642 "+ei(n.limit).slice(0,5),"\u5168\u7A0B\u96F6\u78B0\u649E"].map((a,l)=>'<span class="'+(e&1<<l?"won":"")+'"><i>\u2605</i>'+a+"</span>").join(""),o='<article class="fighter enter" style="--rival:'+Ro(n.rivalLook.paint)+'">'+wo("RIVAL\u3000"+Gs(Un+1)+"\u3000 /\u3000"+en[n.rival][0])+'<div class="fighterName"><img class="rivalShow" src="'+ART["rival"+Un]+'" alt="'+n.alias+" "+en[n.rival][0]+'"><strong>'+n.name+"</strong><em>"+n.alias+"</em></div><p>"+n.quote+'</p><div class="fighterCourse">'+Er(n)+"\u3000\uFF0F\u3000"+va(n)+"\u3000\uFF0F\u3000"+nf[n.ai-1]+'</div><div class="goals">'+r+'</div><div class="leagueFoot"><span class="bonus">'+$t("car")+(e&1?"\u5DF2\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F":"\u8D0F\u53D6 "+en[n.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F")+"</span>"+It("challenge","\u6311\u6230"+n.name+Vs,"primary")+"</div></article>";qs("league",'<div class="veil leagueShade"></div>'+eh("\u8ECA\u624B\u6311\u6230","RIVALS",'<span class="tally"><b>\u2605</b> '+t+" / 30</span>"+It("garage",$t("car")+Zs(Ze),"smallBtn"))+'<div class="lineup">'+dh(i,"cup")+s+"</div>"+o,c0(n),"center 43%")}function yi(){let n=wt==="story",e=wt==="test",t=wt==="league",i=n?Mo[an]:t?Vn[Un]:e?Yc:i0,s=To[i.route],r=n&&!qc,o=e?Li(dn):Ze;if(Mt={...i,car:r?0:e?dn.car:Ze.car,tune:r?0:o.tune,look:r?{}:Io(o.look),ai:wt==="clock"||e?0:i.ai,assist:Ze.assist},Sound.scene(n?"story":"menu"),n&&i.ai&&(Mt.rival=1),wt==="duel"&&(Mt.rival=wa??r0(Mt.car),Mt.rival===Mt.car)){let v=Vn.find(w=>w.rival===Mt.car);Mt.rivalLook={...v.rivalLook},Mt.look.paint===Mt.rivalLook.paint&&(Mt.rivalLook.paint=13821420)}let a=n?"\u51FA\u767C\u524D":e?"\u8A66\u8ECA":t?"\u8ECA\u624B\u6311\u6230":wt==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",l=n?"CH. "+Gs(an)+" \u30FB "+i.title:e?"TEST DRIVE":t?"RIVALS\u3000\uFF0F\u3000"+i.name:wt==="clock"?"TIME ATTACK":"VERSUS",c=Ze.times[Sa(Mt)],d=wo("ROUTE\u3000"+Gs(i.route+1)+"\u3000/\u3000"+s[1])+"<h2>"+Er(i)+'</h2><div class="sub">'+s[i.reverse?4:3]+"\u3000\u2192\u3000"+s[i.reverse?3:4]+"\u3000 /\u3000 "+s[2].toFixed(2)+" km</div>"+Ov(i)+'<div class="tiny">'+(e?"\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000"+n0(Mt):'\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+ei(c)+"</b>")+"</div>",u=n?'<div class="sub">'+va(i)+"\u3000\uFF0F\u3000"+(r?"\u539F\u88DD T24":Zs(Ze))+'</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(an===6?"\u62CD\u6A94\u3000\u963F\u5A77":i.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA"+Qp(i))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(an===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":i.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':t?wo("VS\u3000"+en[i.rival][0])+"<h2>"+i.name+"\u3000\uFF0F\u3000"+nf[i.ai-1]+"</h2><p>"+va(i)+"\u3000\u30FB\u3000"+Zs(Ze)+'</p><div class="goalrows">\u7387\u5148\u885D\u7DDA\u53EF\u7372\u5F97\u5C0D\u624B\u7684\u8ECA\u968A\u6B3E\u5F0F\u3002<br>\u9650\u6642 '+ei(i.limit).slice(0,5)+" \u53CA\u96F6\u78B0\u649E\u5404\u6709\u4E00\u661F\u3002<br>\u6BCF\u9805\u76EE\u6A19\u53EF\u5206\u958B\u5B8C\u6210\u3002</div>":'<div class="routeOptions">'+s0("route",To.map(v=>v[0]),i.route)+"</div>"+Ci("\u65B9\u5411","rev",[1,4].includes(i.route)?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],i.reverse)+Ci("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],i.day)+Ci("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],i.rain)+(wt==="duel"?Ci("\u96E3\u5EA6","level",nf,i.ai-1):e?'<div class="tryNote">'+Zs(dn)+"\u3000\u30FB\u3000\u8A66\u8ECA\u4E0D\u8A08\u5165\u500B\u4EBA\u7D00\u9304</div>":l0(Mt,c)),p=wt==="duel"?It("duelCar",'<img alt="" src="'+ART["model"+Mt.rival]+'">\u5C0D\u624B\u3000'+en[Mt.rival][0]+$t("right"),"smallBtn oppCard","\u9078\u64C7\u5C0D\u624B\u5EA7\u99D5"):"",g=n?It("own",$t("car")+(qc?"\u7528\u5287\u60C5\u539F\u8ECA":"\u7528\u6211\u7684 "+en[Ze.car][0]),"smallBtn"):e?"":It("garage",$t("car")+Zs(Ze)+"\u3000\u6539\u8ECA","smallBtn");qs("brief",'<div class="veil menuBg"></div>'+eh(a,l,p+g+ms("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+d+'</div><div class="optionList">'+u+It("start",(e?"\u958B\u59CB\u8A66\u8ECA":"\u958B\u59CB\u6BD4\u8CFD")+Vs,"primary")+"</div></section>",n?"frame"+(i.day?9:i.ai?4:1):c0(i))}function af(n=!1){if(Bn)return!0;try{let e=Jt("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?Bn=new Oc(e):Bn=new Pc(e),Bn.resize(Ri,_i,Ze.quality),!0}catch(e){return n||(console.error(e),Aa("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}var Mn=0,Yp=0,Yu=0,h0=[0,0,-2.72,-1.51,-.43],Bv=[0,0,.62,.65,.65];function lf(n){if(Mn<2)return n;let e=h0[Mn],t=Bv[Mn];return wr(n,e-t,e+t)}function zv(){let n=en[dn.car],e=Lr[dn.car],t=It("rotateL",$t("left"),"round","\u5411\u5DE6\u8F49")+It("rotateR",$t("right"),"round","\u5411\u53F3\u8F49");return'<div class="viewer"><div id="spin" aria-label="\u62D6\u52D5\u4EE5\u8F49\u52D5\u8996\u89D2"></div><header>'+It("back",$t("left")+" \u8ECA\u623F","back")+'<span class="en">'+n[0]+"</span><span>"+n[2]+"\u3000"+e[0]+"</span><div>"+It("revSound",$t(Ze.muted?"muted":"sound")+" \u8A66\u807D","smallBtn listenFull")+t+"</div></header><nav>"+It("previousCar",$t("left")+" \u4E0A\u4E00\u6B3E","browse")+["\u5168\u8ECA","\u8ECA\u982D","\u8F2A\u5708","\u8ECA\u5C3E"].map((i,s)=>It("detail"+(s+1),i,Mn===s+1?"active":"")).join("")+It("nextCar","\u4E0B\u4E00\u6B3E "+$t("right"),"browse")+"</nav></div>"}function Ta(n){!Mn&&n&&(Yp=sn,Yu=sn),Mn===1&&(Yu=sn),Mn=n,sn=Mn===1?Yu:Mn===0?Yp:h0[Mn],Ws()}function Ws(){if(!af())return;Sound.scene("garage");let n=Li(dn),e=JSON.stringify([dn.car,n.look]),t=Lt==="garage"&&e===Xp,i=Object.fromEntries(["left","right","check","replay","duel","sound","muted","inspect"].map(s=>[s,$t(s)]));qs("garage",Mn?zv():Tf(dn,Ze,i),"workshop","center 52%",Mn?"shopRoom viewRoom":"shopRoom"),t||(Bn.garage(dn.car,n.look),Xp=e),Xc=sn,Bn.showroom(sn,Mn)}function Vv(n){let e=dn,t=Li(e),i=t.look;if(n==="inspect")return Ta(1),!0;if(n==="revSound"){if(Ze.muted)return Aa("\u904A\u6232\u5DF2\u975C\u97F3","\u8ACB\u5148\u5728\u4E3B\u9078\u55AE\u6216\u8A2D\u5B9A\u958B\u555F\u97F3\u6548\uFF0C\u5373\u53EF\u8A66\u807D\u5F15\u64CE\u8072\u3002"),!0;if(!Sound.rev(e.car,t.tune))return Aa("\u97F3\u6548\u672A\u5C31\u7DD2","\u8ACB\u5148\u958B\u555F\u700F\u89BD\u5668\u97F3\u6548\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),!0;let r=Qc.querySelector(".listen,.listenFull");return r.classList.remove("roar"),r.offsetWidth,r.classList.add("roar"),!0}if(n.startsWith("rotate")||Sound.stopRev(),Mn&&(n==="previousCar"||n==="nextCar"))return e.car=(e.car+en.length+(n==="nextCar"?1:-1))%en.length,Ws(),!0;let s=/^([a-z]+)(\d+)$/.exec(n);if(s&&!n.startsWith("letter")){let r=s[1],o=+s[2];if(r==="detail")return Ta(o),!0;if(r==="car"||r==="fleet")r==="car"?e.car=o:Math.floor(e.car/5)!==o&&(e.car=5*o),sn=e.car===5?-2.24:-.97;else if(r==="tab")e.tab=o,o===3?sn=0:Math.abs(sn)<.05&&(sn=-.97);else if(r==="slot")e.slots[e.car]=o;else if(r==="surface")e.rain=!!o;else if(r==="preset")t.tune={...Sf[o]},e.focus="tyres",e.rain=o===1;else if(["engine","tyres","gears","brakes"].includes(r))t.tune={...Dr(t.tune),[r]:o},e.focus=r;else if(r==="paint")wf(i,o);else if(["wrap","rims","wing","kit"].includes(r))i[r]=o,r==="rims"||r==="wrap"&&o===3?sn=-1.32:r==="wing"?sn=-.86:(r==="kit"||r==="wrap")&&(sn=-2.25);else return!1}else if(/^letter[A-Z0-9]$/.test(n))i.plate=Da(i.plate+n.slice(-1));else if(n==="plateSpace")i.plate=Da(i.plate+" ");else if(n==="eraseplate")i.plate="";else if(n==="eraseOne")i.plate=i.plate.slice(0,-1);else if(n==="team"){let r=Vn.findIndex(o=>o.rival===e.car);Yi(Ze,r)&1&&(t.look=Io({...Vn[r].rivalLook,plate:t.look.plate})),sn=-1.01}else if(n==="factory")t.look=Io(),t.tune=0;else return n==="rotateL"||n==="rotateR"?(sn=lf(sn+(n==="rotateR"?1:-1)*(Mn>1?.23:Math.PI/4)),!0):n==="test"?(rf=wt,Yc.rain=e.rain,wt="test",yi(),!0):!1;return Ws(),!0}document.addEventListener("change",n=>{if(Lt==="garage"&&n.target.id==="mixPaint"){let e=parseInt(n.target.value.slice(1),16);Number.isFinite(e)&&(Li(dn).look.paint=e,Ws())}});function Zp(){Ii="settings",xs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+ms("close","close","\u95DC\u9589")+"</h2>"+Ci("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],Ze.quality)+Ci("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],Ze.assist)+Ci("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F"],Ze.cam)+Ci("\u8ECA\u982D\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],Ze.mirror)+Ci("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],Ze.auto)+Ci("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],Ze.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function Aa(n,e){Ii="notice",xs.innerHTML='<div class="panelShade"><section class="panel"><h2>'+n+"</h2><p>"+e+'</p><div class="op">'+It("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function Hc(){Ii="",xs.innerHTML="",Lt==="brief"&&yi(),Lt==="home"&&Sr()}var u0=()=>'<div class="race"><div class="hudL">'+(zt.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+Er(Mt)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+ms("camera","cam","\u66F4\u63DB\u93E1\u982D")+ms("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+$t("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+$t("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+$t("up")+(Ze.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+$t("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',cf=[],Gc=0,Wc=0,sf="",Ea=0,hf=0,Kc=5,uf=0,Zu=!1,Ju=()=>new Promise(n=>requestAnimationFrame(n));async function Hv(){if(!af())return;Sound.scene("race"),Sound.fx("go");let n=++ga;if(Lt="loading",Cr(),Ii="",xs.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+Er(Mt)+'</h2><div class="sub">'+va(Mt)+"\u3000 /\u3000"+To[Mt.route][2].toFixed(2)+" km</div></div>",await Ju(),await Ju(),ga===n)try{if(Xi=Ys(Mt.route,Mt.reverse),zt=Pa(Xi,Mt),Bn.setup(Xi,Mt,zt),await Bn.texturesReady(),ga!==n||(Bn.race(zt,0,Ze.cam,Ze.cam===1&&Ze.mirror,3),await Ju(),ga!==n))return;cf=[],Gc=Wc=0,sf="",Vc=Ze.times[Sa(Mt)],Qu=1,ef=Jc=Mr=tf=0,Kc=5,uf=0,hf=performance.now()+3210,Ea=performance.now(),br=-3.21,qs("race",u0()),th(),document.hidden&&gs()}catch(e){console.error(e),yi(),Aa("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function gs(){Lt==="race"&&(Lt="pause",Cr(),Sound.scene("pause"),xs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+ei(zt.time)+"</span></h2><p>"+Dv(Mt)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+Ci("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],Ze.auto)+'<div class="op">'+It("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+It("retry","\u91CD\u65B0\u958B\u59CB","flat")+It("resume","\u7E7C\u7E8C"+$t("play"),"primary")+"</div></section></div>")}function ff(){Lt==="pause"&&(xs.innerHTML="",Lt="race",Cr(),Sound.scene("race"),Ea=performance.now(),hf=Ea+Math.max(0,-br)*1e3,Qc.innerHTML=u0(),Kc=6,th())}function f0(){if(ga++,zt=null,Xi=null,Sound.scene(wt==="story"?"story":"menu"),wt==="test"){wt=rf,Ws();return}if(wt==="league"){So();return}yi()}function d0(){Ze.cam=(Ze.cam+1)%3,Tr(),uf=zt.time+1.45,th()}function p0(){let n=Array.from(Ar.values()),e=(a,l,c)=>!!(n.includes(a)||ps.has(l)||ps.has(c)),t=e("left","ArrowLeft","KeyA"),i=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=ps.has("ArrowDown")||ps.has("KeyS")?1:Ma.brake,o=r?0:Ze.auto||ps.has("ArrowUp")||ps.has("KeyW")?1:Ma.throttle;for(let[a,l]of[["left",t],["right",i],["hand",s]])Jt(a).classList.toggle("on",l);return Jt("pedal").className=r?"brake":o?"gas":"",{steer:Number(i)-Number(t),throttle:o,brake:r,hand:s}}function Gv(){let n=Jt("map").getContext("2d"),e=Xi.points,t=zt.p,i=e[Math.floor(t.s/2)],s=i.dir;n.clearRect(0,0,240,280),n.save(),n.translate(120,221),n.rotate(-s);let r=n.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),n.beginPath();for(let o=Math.max(0,Math.floor(t.s/2)-18);o<Math.min(e.length,t.s/2+125);o+=2)n.lineTo((e[o].x-i.x)*1.22,(e[o].z-i.z)*1.22);if(n.lineCap="round",n.lineJoin="round",n.lineWidth=13,n.strokeStyle="#0005",n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.stroke(),zt.bot&&Math.abs(zt.bot.s-t.s)<180){let o=e[Math.floor(zt.bot.s/2)];n.beginPath(),n.arc((o.x-i.x)*1.22+zt.bot.x,(o.z-i.z)*1.22,8,0,7),n.fillStyle="#ffc160",n.fill()}n.restore(),n.translate(120+t.x,221),n.rotate(t.yaw),n.beginPath(),n.moveTo(0,-19),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fillStyle="#fe2924",n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.setTransform(1,0,0,1,0,0)}function Wv(){let n=zt.p,e=Math.floor(n.s/2),t=Xi.points,i=0,s=0;for(let c=e;c<Math.min(e+57,t.length);c++){let d=t[c].k;if(i&&d*i<=0)break;Math.abs(d)>.0048&&(i||(s=(c-e)*2),Math.abs(d)>Math.abs(i)&&(i=d))}let r=vf(i,Mt.rain,Mt.car,Mt.tune),o=i&&n.speed>r+2&&s<Math.max(14,(n.speed*n.speed-r*r)/(25.92*n.spec.brakes*.83)+19),a=Jt("turnHint");a.className=o?"warn":"";let l=i?$t(i>0?"bendR":"bendL")+(o?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";a._markup!==l&&(a.innerHTML=l,a._markup=l)}function th(){let{p:n,bot:e,time:t}=zt;if(Jt("timer").textContent=ei(t),Jt("speed").textContent=Math.round(n.speed),Jt("gear").textContent="D"+n.gear,Jt("rpm").style.width=wr(n.rpm/80,0,100)+"%",Jt("loc").textContent=Er(Mt)+"\u3000"+((Xi.length-n.s)/1e3).toFixed(2)+" km",Jt("progress").style.width=100*n.s/Xi.length+"%",Jt("hit").style.opacity=wr(n.impact*3,0,1),Jt("mirror").className=Ze.cam===1&&Ze.mirror?"mirror":"",e){let s=n.s-e.s;Math.abs(s)<.5&&(s=0),Jt("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let i=Math.ceil(-br);for(i!==Kc&&(Kc=i,Jt("count").innerHTML=i>3||i<0?"":"<span>"+(i||"GO")+"</span>",i>=0&&i<=3&&Sound.fx(i?"tick":"start"));n.s>=Xi.length*(Mr+1)/3&&Mr<2;){let s=Xi.length*(Mr+1)/3,r=Wc+(t-Wc)*wr((s-Gc)/Math.max(1e-5,n.s-Gc),0,1),o=Ze.sectors[Sa(Mt)]?.[Mr],a=o==null?null:r-o;cf.push(r),Mr++,tf=t+2.5,sf="\u7B2C "+Mr+" \u6BB5\u3000"+ei(r)+(a==null?"":"\u3000"+(a>0?"+":"")+a.toFixed(2)+" s"),Jt("split").style.color=a==null?"white":a<=0?"#7effd6":"#ffd491"}Wc=t,Gc=n.s,tf>t?Jt("split").textContent=sf:Jt("split").textContent=uf>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2"][Ze.cam]:t>1.15&&t<7.4&&n.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",Gv(),Wv()}function qv(){let n=zt.p,e=zt.bot,t=zt.time;if(Zc=zt.won?0:1,Zu=Vc==null||t<Vc,wt==="test"){let l=t0(Mt,dn.slots[Mt.car]);Ku.set(l,Math.min(t,Ku.get(l)??1/0))}if(Zu&&wt!=="test"&&(Ze.times[Sa(Mt)]=t,Ze.sectors[Sa(Mt)]=cf.slice()),wt!=="test"&&(Ze.plays++,e&&zt.won&&Ze.wins++),wt==="league"){let l=(zt.won?1:0)|(t<=Mt.limit?2:0)|(n.hit===0?4:0),c=Yi(Ze,Un);zc=l&~c,Ze.badges[Un]=c|l}if(wt==="story"){let l=Ze.clears[an];Ze.clears[an]={time:Math.min(t,l?.time??1/0),won:zt.won},Ze.ch=wr(Math.max(Ze.ch,an+1),0,6)}Tr(),Cr(),Lt="finish",Sound.scene("finish"),Sound.fx(zt.won?"win":"loss");let i=(l,c)=>"<span>"+l+"<b>"+c+"</b></span>",s=a0(Mt).findIndex(l=>t<=l),r=wt==="story"&&an===6,o=wt==="test"?"\u8A66\u8ECA\u5B8C\u6210":wt==="league"?zt.won?"\u64CA\u6557"+Mt.name:"\u6311\u6230\u672A\u6210":r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?zt.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":wt==="clock"&&s>=0?o0[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",a=wt==="test"?It("exit","\u8FD4\u56DE\u8ECA\u623F"+Vs,"primary"):wt==="league"?It("exit","\u8ECA\u624B\u6311\u6230"+Vs,"primary"):wt==="story"?It("post","\u7E7C\u7E8C\u5287\u60C5"+Vs,"primary"):It("exit","\u9078\u64C7\u8CFD\u9053"+Vs,"primary");Qc.innerHTML='<div class="veil menuBg"></div>'+eh("\u8CFD\u4E8B\u7D50\u679C","RESULTS",wt==="test"?"":ms("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+wo(wt==="test"?"TEST DRIVE":wt==="league"?"RIVALS\u3000/\u3000"+(Un+1):Zu?"PERSONAL BEST":"FINISH")+"<h1>"+o+'</h1><div class="num">'+ei(t)+"</div>"+(wt==="clock"?l0(Mt,t):wt==="league"?'<div class="resultsStars">'+uh(Yi(Ze,Un))+" <span>"+(zc&1?"\u5DF2\u89E3\u9396 "+en[Mt.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F":zc?"\u65B0\u589E "+fh(zc)+" \u661F":"\u7D2F\u7A4D\u9032\u5EA6")+"</span></div>":wt==="test"?'<div class="practiceNote">\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000'+n0(Mt)+"</div>":"")+'<div class="op">'+(wt==="test"?It("retry","\u91CD\u8A66","flat")+It("swapTrial","\u8A66\u8DD1 "+(dn.slots[Mt.car]?"A":"B"),"flat"):It("retry","\u518D\u8DD1\u4E00\u6B21","flat"))+a+'</div></div><div class="stats"><h3>'+Er(Mt)+"</h3>"+(r?i("\u963F\u7FD4",ei(t))+i("\u963F\u5A77",ei(zt.otherTime()))+i("\u5FB7\u8A18\u5408\u8A08",Kp(Math.floor(t*1e3)+Math.floor(zt.otherTime()*1e3))):i("\u5EA7\u99D5",en[Mt.car][0])+(wt==="test"?i("\u65B9\u6848",Zs(dn)):i("\u5148\u524D\u6700\u4F73",ei(Vc)))+(e?i("\u5C0D\u624B\u6642\u9593",ei(zt.otherTime())):""))+i("\u6700\u9AD8\u8ECA\u901F",Math.round(Jc)+" km/h")+i("\u78B0\u649E\u6B21\u6578",n.hit)+"</div></section>"}function Jp(n,e){if(zs.clearRect(0,0,Ri,_i),!e&&Lt!=="home")return;let t=e?zt.p.speed:0;if(!(e&&!Mt.rain)){zs.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",zs.lineWidth=Math.max(.65,ju*.075),zs.beginPath();for(let i=0;i<(e?156:90);i++){let s=i*.48747%1,r=i*.614087%1,o=(r+n*(45e-5+s*45e-5))%1,a=(i*.72743+(1-o)*.077)%1,l=_i*(.006+s*.022);zs.moveTo(a*Ri,o*_i),zs.lineTo(a*Ri-l*.15+(a-.5)*t*.11,o*_i+l+(o-.43)*t*.094)}zs.stroke()}}function m0(n){requestAnimationFrame(m0);let e=Math.max(1e-4,Math.min(.095,(n-Ea)*.001));if(Ea=n,Lt==="home"){Ii||Jp(n,!1);return}if(Lt==="dialogue"){ya?.tick(e,n);return}if(Lt==="garage"){Xc!==sn&&(Bn.showroom(sn,Mn),Xc=sn);return}if(Lt!=="race")return;let t=p0();br<0?br=Math.min(0,(n-hf)*.001):(br+=e,zt.step(e,t));let{p:i,bot:s}=zt;Jc=Math.max(Jc,i.speed),Qu!==i.gear&&(Qu=i.gear,Sound.fx("shift")),i.hit!==ef&&(ef=i.hit,Sound.fx("hit")),Sound.drive({car:Mt.car,tune:Mt.tune,rivalId:Mt.rival,speed:i.speed,rpm:i.rpm,throttle:t.throttle,brake:i.brake,slip:i.slip,rain:Mt.rain,rival:s&&!s.finishTime?s.s-i.s:null}),Bn.race(zt,e,Ze.cam,Ze.cam===1&&Ze.mirror,Math.max(0,-br)),th(),Jp(n,!0),zt.done&&qv()}function jc(){if(Ii)return Hc(),!0;switch(Lt){case"home":return!1;case"garage":if(Mn){Ta(0);break}$c==="brief"?yi():$c==="league"?So():Sr();break;case"league":Sr();break;case"selector":case"end":Sr();break;case"dialogue":ya?.back();break;case"brief":wt==="story"?ba():wt==="test"?(wt=rf,Ws()):wt==="league"?So():Sr();break;case"loading":case"finish":f0();break;case"race":gs();break;case"pause":ff();break}return!0}window.nightPassBack=jc;window.nightPassPause=gs;function g0(n){if(Sound.unlock(),["chapter","post","watch"].includes(n)&&Uc(!Ze.muted),n!=="audio"&&Sound.fx("tap"),Lt==="garage"&&Vv(n))return;let e=/^([a-z]+)(\d+)$/.exec(n);if(e){let t=e[1],i=+e[2];if(t==="ch"){i>Ze.ch?Aa("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(an=i,ba());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(Ze.muted=!!i,Sound.mute(Ze.muted),Uc(!Ze.muted)):t==="quality"||t==="cam"?(Ze[t]=i,of()):Ze[t]=!!i,Tr(),Lt==="pause"?(Lt="race",gs()):Zp();return}if(t==="event"){Un=i,So();return}if(t==="cup"){Math.floor(Un/5)!==i&&(Un=i*5),So();return}if(t==="opp"){wa=i,Hc();return}let s=wt==="test"?Yc:i0;wt==="test"&&t==="rain"&&(dn.rain=!!i),t==="level"?s.ai=i+1:t==="route"?s.route=i:s[t==="rev"?"reverse":t]=!!i,yi();return}switch(n){case"home":Sr();break;case"back":jc();break;case"story":an=Ze.ch,ba();break;case"chapter":Qn=!1,xa();break;case"watch":Qn=!0,e0={...Ze.choices},Zc=2,xa();break;case"post":Qn=!1,xa("post");break;case"league":Un=Math.max(0,Vn.findIndex((t,i)=>!(Yi(Ze,i)&1))),So();break;case"challenge":wt="league",yi();break;case"own":qc=!qc,yi();break;case"duel":case"clock":wt=n,yi();break;case"brief":Qn=!1,yi();break;case"swapTrial":Lt==="finish"&&wt==="test"&&(dn.slots[Mt.car]^=1,yi());break;case"duelCar":kv();break;case"oppAuto":wa=null,Hc();break;case"classic":y0(5);break;case"garage":if(Lt==="brief"||Lt==="league"){let t=Lt==="brief"?Mt:Vn[Un];for(let i of["route","day","reverse","rain"])Yc[i]=t[i]}$c=Lt,sn=-.97,dn=Na(Ze),dn.rain=Lt==="brief"?Mt.rain:Lt==="league"?Vn[Un].rain:!1,Ws();break;case"equip":hh(Ze,dn),Tr(),jc();break;case"settings":Zp();break;case"close":Hc();break;case"audio":Ze.muted=!Ze.muted,Tr(),Sound.mute(Ze.muted),Uc(!Ze.muted),document.querySelector("[data-a=audio]").innerHTML=$t(Ze.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"start":case"retry":Hv();break;case"pause":gs();break;case"resume":ff();break;case"exit":f0();break;case"camera":d0();break}}document.addEventListener("click",n=>{let e=n.target.closest("button[data-a]");e&&(!Ii||xs.contains(e))&&Lt!=="loading"&&g0(e.dataset.a)});var x0=n=>_a?[n.clientY,_i-n.clientX]:[n.clientX,n.clientY];function v0(n){let e=Jt("pedal").getBoundingClientRect(),t=_a?(e.right-n.clientX)/e.width:(n.clientY-e.top)/e.height;Ma={throttle:t<.47?wr((.49-t)*4.8,.52,1):0,brake:t>.53?wr((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",n=>{Sound.unlock();let e=n.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||Ii)){if(e.id==="spin"&&Lt==="garage"){Hs={id:n.pointerId,x:x0(n)[0],angle:sn},e.setPointerCapture(n.pointerId);return}Lt==="race"&&(n.preventDefault(),e.setPointerCapture(n.pointerId),e.id==="pedal"?(bo=n.pointerId,v0(n)):Ar.set(n.pointerId,e.id))}});document.addEventListener("pointermove",n=>{if(Hs&&n.pointerId===Hs.id){sn=lf(Hs.angle+(x0(n)[0]-Hs.x)*(Mn>1?1.6:6)/Ri);return}if(Lt==="race"&&(n.pointerId===bo&&v0(n),["left","right"].includes(Ar.get(n.pointerId)))){let e=Jt("left").parentElement.getBoundingClientRect();Ar.set(n.pointerId,(_a?n.clientY<(e.top+e.bottom)/2:n.clientX<(e.left+e.right)/2)?"left":"right")}});function Xv(n){let e=Ar.has(n.pointerId)||bo===n.pointerId;Ar.delete(n.pointerId),bo===n.pointerId&&(Ma={throttle:0,brake:0},bo=null),Hs?.id===n.pointerId&&(Hs=null),e&&Lt==="race"&&p0()}for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,Xv);document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){n.preventDefault(),jc();return}if(Lt==="garage"&&!Ii&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(["ArrowLeft","ArrowRight"].includes(n.code)){n.preventDefault(),sn=lf(sn+(n.code==="ArrowRight"?1:-1)*(Mn>1?.14:Math.PI/12));return}if(Mn&&/^Digit[1-4]$/.test(n.code)){Ta(Number(n.code.at(-1)));return}if(!Mn&&dn.tab===3&&document.activeElement?.tagName!=="INPUT"){let e=n.key.toUpperCase();if(/^[A-Z0-9]$/.test(e)||e==="BACKSPACE"||e===" "){n.preventDefault(),g0(e==="BACKSPACE"?"eraseOne":e===" "?"plateSpace":"letter"+e);return}}}if(Sound.unlock(),n.code==="KeyP"&&["race","pause"].includes(Lt)){Lt==="pause"?ff():gs();return}Lt==="race"&&(n.code==="KeyC"&&d0(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(n.code)&&(n.preventDefault(),ps.add(n.code)))}});document.addEventListener("keyup",n=>ps.delete(n.code));addEventListener("blur",()=>{Cr(),gs()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Cr(),gs())});Jt("view").addEventListener("webglcontextlost",n=>{n.preventDefault(),gs()});function y0(n){$c="home",dn=Na(Ze),dn.car=n,sn=n===5?-2.24:-.97,Ws()}Sr();requestAnimationFrame(m0);var $p=en.findIndex(([n])=>n===new URLSearchParams(location.search).get("car"));if($p>=0){y0($p),new URLSearchParams(location.search).get("view")==="1"&&Ta(1);try{let n=new URL(location.href);n.searchParams.delete("car"),n.searchParams.delete("view"),history.replaceState(null,"",n)}catch{}}})();
