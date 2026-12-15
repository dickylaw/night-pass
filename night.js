const ART={"classics":"./assets/classics.webp","frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","model0":"./assets/model0.webp","model1":"./assets/model1.webp","model2":"./assets/model2.webp","model3":"./assets/model3.webp","model4":"./assets/model4.webp","model5":"./assets/model5.webp","model6":"./assets/model6.webp","model7":"./assets/model7.webp","model8":"./assets/model8.webp","model9":"./assets/model9.webp","race":"./assets/race.ttf","rival0":"./assets/rival0.webp","rival1":"./assets/rival1.webp","rival2":"./assets/rival2.webp","rival3":"./assets/rival3.webp","rival4":"./assets/rival4.webp","rival5":"./assets/rival5.webp","rival6":"./assets/rival6.webp","rival7":"./assets/rival7.webp","rival8":"./assets/rival8.webp","rival9":"./assets/rival9.webp","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp","workshop":"./assets/workshop.webp"};
(()=>{var vn=(n,e,t)=>Math.max(e,Math.min(t,n)),Vn=n=>vn(n,0,1),vr=(n,e,t)=>n+(e-n)*t,Nn=n=>(1-Math.cos(Math.PI*Vn(n)))*.5,ls=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),{abs:Gt,min:un,max:Kt,sign:va,sin:th,cos:ff,sqrt:_r,PI:a0}=Math,Zn=2,lf=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]},{length:3200,bends:[[46,148,-52],[164,286,48],[302,396,-22],[414,520,73],[552,682,-76],[702,792,-7],[806,912,-63],[936,1050,60],[1076,1166,-14],[1186,1296,78],[1310,1446,-75],[1476,1600,4],[1740,1842,-54],[1860,1948,34],[1962,2050,-22],[2076,2166,76],[2186,2312,-78],[2344,2476,74],[2496,2616,-70],[2654,2794,76],[2822,2926,-23],[2956,3032,36],[3048,3140,0]],profile:[[0,-2,5.35],[170,-6.2,4.55],[364,-5.8,4.4],[604,-9,4.35],[876,-7,4.55],[1090,-5.7,4.4],[1360,-8.9,4.4],[1590,-2.3,5.05],[1760,-3.4,4.9],[1960,-6.8,4.45],[2120,-8.5,4.3],[2360,-6,4.4],[2530,-7.4,4.35],[2720,-8.8,4.45],[2930,-4.7,4.5],[3200,-1.6,5.4]]},{length:3800,bends:[[74,218,24],[286,490,-40],[534,722,52],[746,870,-26],[922,1050,45],[1068,1214,-70],[1252,1384,6],[1450,1652,-36],[1730,1932,46],[1962,2100,-24],[2120,2228,66],[2254,2396,-64],[2428,2554,17],[2592,2754,-49],[2836,3004,8],[3260,3376,75],[3394,3516,-61],[3534,3650,35],[3670,3750,0]],profile:[[0,-.5,5.5],[344,-2.7,5],[632,1.4,5.15],[856,4.2,4.8],[1110,1.7,4.5],[1310,-3.6,4.7],[1630,-1.1,5.15],[1920,2.8,5],[2100,4.4,4.75],[2280,-1.6,4.45],[2560,-4.2,4.8],[2760,1.3,4.95],[3020,.8,5.2],[3240,-2,5.15],[3454,-2.3,4.5],[3620,1.7,4.65],[3800,-.8,5.45]]}];function Os(n=0,e=!1){let{length:t,bends:i,profile:s}=lf[n]||lf[0],r=0,a=new Float64Array(t/Zn+1);for(let[M,D,g]of i){let f=Zn*Math.round((D-M)*.205/Zn),S=(g-r)*a0/(180*(D-M-f));for(let P=M;P<D;P+=Zn)a[P/Zn]=S*Nn(un(P-M,D-P)/f);r=g}let o=0,l=0,c=0,u=0,h=0,p=0,x=[];for(let M=0;M<a.length;M++){let D=e?a.length-1-M:M,g=D*Zn,f=e?-a[D]:a[D],S=1;for(;s[S][0]<g;)S++;let P=s[S-1],b=s[S],B=Nn((g-P[0])/(b[0]-P[0])),G=vr(P[1],b[1],B)*(e?-.01:.01),X=vr(P[2],b[2],B);if(M){let Y=(f+h)*Zn*.5,T=(G+p)*.5,A=Zn/_r(1+T*T);o+=th(u+Y*.5)*A,c-=ff(u+Y*.5)*A,l+=T*A,u+=Y}x.push({x:o,y:l,z:c,w:X,k:f}),h=f,p=G}return{length:t,points:x}}var To=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95},{top:145,power:5.6,grip:11.36,agility:1.23},{top:181,power:5.47,grip:9.93,agility:.9},{top:149,power:5.49,grip:11.09,agility:1.15},{top:179,power:5.36,grip:10.23,agility:1.01},{top:159,power:5.86,grip:10.49,agility:.97},{top:153,power:5.18,grip:11.43,agility:1.18},{top:157,power:5.59,grip:11.02,agility:1.08}];function o0(n){let e=t=>t===2?2:t===1?1:0;return{engine:e(n?.engine),tyres:e(n?.tyres),gears:e(n?.gears),brakes:e(n?.brakes)}}function Ao(n,e,t){let i=To[n]||To[0],{engine:s,tyres:r,gears:a,brakes:o}=o0(e),l=[1,.89,1.1][a],c=(t?[1,.89,1.16]:[1,1.105,.95])[r],u=(t?[1,.94,1.08]:[1,1.04,.97])[r],h=(t?[1,1.1,1.04]:[1,1.095,1.19])[o],p=n===7&&t;return{top:i.top/3.6*(t?.975:1)*l*[1,1.01,1.075][s],power:i.power*(e===2?1.115:1)*(t&&!p?.965:1)*[1,1.092,1.17][s]*[1,1.145,.9][a],grip:i.grip*(e===1?1.095:1)*(p?.873:t?.79:1)*c,agility:i.agility*(e===1?1.045:1)*(t?.944:1)*u,brakes:(t?9.5:11.5)*h*_r(c),ratio:l,engine:s,compact:n===3,mid:n===4?.36:n===3?-.065:0,model:Number.isInteger(n)&&To[n]?n:0}}function nh(n=0,e=0,t=!1){let{top:i,power:s,grip:r,brakes:a,agility:o}=Ao(n,e,t);return{top:i*3.6,power:s,grip:r,brakes:a,agility:o}}function df(n,e=!1,t=0,i=0){let s=Ao(t,i,e);return Math.round(3.6*un(s.top,_r(s.grip*.91/Kt(1e-5,Gt(n)))))}function jc(n,e){let t=vn(e/Zn,0,n.points.length-1),i=un(t|0,n.points.length-2),s=n.points[i],r=n.points[i+1];return{k:vr(s.k,r.k,t-i),w:vr(s.w,r.w,t-i),grade:(r.y-s.y)/Zn}}function cf(n,e){return{x:n,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0,boost:0}}var l0=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16},{limit:205,grip:.949,power:1,brake:10.6,delay:.065,apex:1.24}];function c0(n,e,t,i){let s=l0[t],r=e.spec,a=n.points,o=a.length,l=new Float32Array(o),c=new Float32Array(o),u=s.brake*(i?.82:1),h=un(s.limit/3.6,r.top);for(let p=o-1;p>=0;p--){let x=a[p],M=Gt(x.k),D=_r(r.grip*s.grip/Kt(1e-5,M)),g=p===o-1?h:_r(l[p+1]**2+2*Zn*u);l[p]=un(h,D,g);let f=vn(x.k*82,-1,1),S=vn(a[un(o-1,p+26)].k*82,-1,1);c[p]=(f*1.12-S*.82)*s.apex}return{pace:s,speeds:l,lines:c,side:1}}function hf(n,e){let t=vn(e/Zn,0,n.length-1),i=un(t|0,n.length-2);return vr(n[i],n[i+1],t-i)}function uf(n,e,t,i,s){let{pace:r,speeds:a,lines:o}=n,{v:l,s:c,x:u}=e,h=t?t.s-c:1/0,p=hf(a,c+1.8+l*.11),x=hf(o,c+l*.32+1)+th(c*.023)*.12,M=t?Kt(17,(l-t.v)*2+10):0;if(h>M||h<-12)n.side=0;else{(!n.side||h>6&&t.x*n.side>1.2)&&(n.side=Gt(t.x)>.6?-va(t.x):va(u-t.x)||1),Gt(h)<4.6&&Gt(u-t.x)>1.65&&(n.side=va(u-t.x));let B=1-Nn((Gt(h)-6)/((h>0?M:12)-6)),G=n.side*Kt(1.93,t.x*n.side+2.38);x=vr(x,G,B)}x=vn(x,1.57-i.w,i.w-1.57);let D=x-u,g=i.k*l*l/e.spec.grip,f=vn(g+D*.51-e.lateral*.055,-1,1),S=p-l,P=vn(.64+S*.7,0,1)*r.power,b=vn(-S*.57,0,1);return h>0&&h<9&&Gt(u-t.x)<2.1&&l>t.v+.5&&(P=0,b=Kt(b,Vn((l-t.v)*.3-(h-4.5)*.1))),{steer:f,throttle:s<r.delay?0:P,brake:b,hand:!1}}function h0(n,e,t){let{model:i,engine:s}=n.spec;if(i===6||i===7){let a=i===6,o=s===2,l=s===1,c=n.rpm,u=a?.55*Nn((c-2050)/1700)+.45*Nn((c-4090)/1700):Nn((c-1950)/2400),h=l?10:o?3.8:6.3;n.boost=ls(n.boost,u*e,e>.5?h:6,t);let p=l?.046:o?.22:.116,x=1-p+p*n.boost;return a?x*(1+.36*n.boost*Nn((n.v-10)/13)):x*(1+.23*(1-Nn((n.v-5)/14)))}s===2&&(n.boost=ls(n.boost,e*Nn((n.v-7)/15),e>.5?3.9:5.2,t));let r=s===2?.74+.26*n.boost:1;return i===9?r*(.882+.214*Nn((n.rpm-5250)/1050)):r}function wo(n,e,t,i,s,r,a){let o=n.spec,l=o.model,c=vn(+e.steer||0,-1,1),u=Vn(+e.brake||0),h=Vn(+e.throttle||0)*(1-u);n.throttle=h,n.steer=ls(n.steer,c,o.agility*(a?13:c===0?12:9.4),i),n.hand=ls(n.hand,e.hand?Vn((n.v-3)*.18):0,e.hand?9:5,i),n.brake=Kt(u,n.hand*.95),n.shift=Kt(0,n.shift-i),n.impact=Kt(0,n.impact-i);let p=n.v/o.top,x=h0(n,h,i),M=o.power*h*(n.shift>0?.56:1)*x,D=o.mid&&Nn((p-.22)/.39)*(1-Nn((p-.76)/.24)),g=M*(1-.47*p-.36*p**2)*(1+o.mid*D),f=.26+.69*p**2+(1-h)*.74,S=o.brakes*u+n.hand*4.4,P=-t.grade*8.25,b=t.k*n.v*n.v/o.grip,B=un(Gt(b)**2,4)*.5,G=Gt(n.steer)*.27+Kt(0,Gt(b)-1)*2.4,X=g-f-S+P-B-G;n.v=vn(n.v+X*i,0,o.top*1.016);let Y=Vn(n.v/8),T=1+n.hand*.12*Gt(n.steer),A=b/T,C=Gt(A),I=va(A),U=n.steer*I,z=n.steer-A,ee=0,F=0;if(l>=5&&U>0){let re=Nn((C-.22)/.72)*U,he=re*Nn((h-.28)/.72)*(n.shift>0?.56:1);if(l===5||l===6){let se=l===5?.125:.031+.045*n.boost;F=I*he*se*(s?1.16:1),ee=Gt(F)*2.7,z+=F*.81}else if(l===9){let se=he*(s?.158:.132);z-=I*se,F=-I*se*.27,ee=se*.65}else l===8&&(F=I*re*.035)}if(r){let re=un(.46,C*.51)*I;z+=re*(1-Kt(0,U));let he=Vn(Gt(t.k)*126)*Vn((n.v-7)/9);if(U>0&&z*I>0){let ve=Vn((n.x*I+2.7)/5.25);z*=1-he*(.39+.54*ve)}let se=Vn((Gt(n.x)-(t.w-2.25))/1.15);z*n.x>0&&C<1&&(z*=1-se*.62)}C>1&&(z-=I*(C-1)*.68);let J=o.agility*(a?7.8:6.35)*(1-n.hand*.39)*(l===8?1.32:1),W=un(n.v*.31,4.25+n.v*.041)*o.agility,Q=vn(z,-1.48,1.48)*W;n.lateral=ls(n.lateral,Q,J,i),n.lateral=vn(n.lateral,-n.v*.36,n.v*.36),n.x+=n.lateral*i;let K=l>=5?Kt(0,(C-.86)*1.4):(C-.86)*1.4;n.slip=ls(n.slip,Vn(K+n.hand*.8+u*.08+ee)*Y,9,i);let oe=n.hand*.3*n.steer,ue=Math.atan2(n.lateral,Kt(6,n.v))*(1-.71*n.slip)+Y*n.steer*(.048+.09*n.slip)+oe+F;n.yaw=ls(n.yaw,vn(ue,-.53,.53),l===8?19:11,i);let ne=_r(Kt(0,n.v*n.v-n.lateral*n.lateral));n.distance=i*ne/(1-n.x*t.k),n.s+=n.distance,p0(n,t,i)}function xa(n){n.impact<=0&&(n.hit++,n.impact=.72)}var u0=[0,0,0,.235,0,0,.066,0,.191,.17],f0=[0,0,0,.335,0,0,.117,0,.24,.33],d0=[2.19,2.19,2.19,1.96,2.19,2.19,2.12,2.19,2,2.01];function eh(n,e){return e.w-(.96*ff(n.yaw)+d0[n.spec.model]*Gt(th(n.yaw)))}function p0(n,e,t){let i=eh(n,e),s=va(n.x);if(Gt(n.x)<=i){Gt(n.x)<un(i-.25,e.w-1.65)&&(n.rail=0);return}if(n.rail!==s&&n.v>3){let r=Vn(Gt(n.lateral)*.2);xa(n),n.v*=1-(.24+.34*r),n.lateral=-s*un(1.5,n.v*.18)}else n.lateral=s*un(0,n.lateral*s);n.rail=s,n.x=s*i,n.v=Kt(0,n.v-t*Kt(0,n.v-7)*1.12)}function m0(n,e,t,i){let s=Gt(n.s-e.s),r=Gt(n.x-e.x),a=n.s<e.s?n:e,o=a===n?e:n,l=4.52-u0[a.spec.model]-f0[o.spec.model];if(s>=l||r>3.45)return;let c=Gt(n.yaw-e.yaw)*1.95+Gt(n.yaw+e.yaw)*.4*s,u=1.94+un(1.5,c);if(r>=u)return;if(l-s<u-r&&s>l-.82){let f=a,S=o,P=Kt(0,f.v-S.v);P>1.65&&(xa(f),xa(S)),f.v=Kt(0,un(f.v,S.v+P*.24-.15)),S.v=un(S.spec.top*1.016,S.v+P*.26),f.s=Kt(0,S.s-l);return}let h=n.x>e.x?n:e,p=h===n?e:n,x=eh(h,h===n?t:i),M=eh(p,p===n?t:i),D=vn((p.x+h.x)*.5,-M+u*.5,x-u*.5);p.x=D-u*.5,h.x=D+u*.5;let g=Kt(0,p.lateral-h.lateral);g>1.85&&(p.impact<=0&&(p.v*=.965),h.impact<=0&&(h.v*=.965),xa(p),xa(h)),p.lateral=un(p.lateral-g*.58,0),h.lateral=Kt(h.lateral+g*.58,0)}var g0=[0,52,84,114,143,178],x0={5:[0,44,71,98,127,155],6:[0,56,91,124,156,185],7:[0,48,79,106,136,164],8:[0,50,78,106,134,160],9:[0,48,73,101,130,161]};function Qc(n,e){n.speed=n.v*3.6;let t=n.spec.model,i=x0[t]||g0,s=n.speed/n.spec.ratio,r=n.gear;n.shift<=0&&(r<5&&s>i[r]&&r++,r>1&&s<i[r-1]*.83&&r--,r!==n.gear&&(n.shift=t===6?.079:.115,n.gear=r));let a=925+n.throttle*1250,o=t===6?7890:t===9?7790:t===7?6960:7310,l=Kt(a,s/i[r]*o+n.throttle*310+n.hand*360);n.rpm=ls(n.rpm,un(8250,l),t===6?32:16,e)}function Eo(n,{car:e=0,tune:t=0,ai:i=0,rain:s=!1,assist:r=!0,rival:a}={}){let o=vn(i|0,0,4),l=cf(o?-1.95:0,Ao(e,t,s)),c=Number.isInteger(a)&&To[a]?a:e===1?0:1,h=o?cf(1.95,Ao(c,o===4?{engine:2,tyres:s?2:1,brakes:s?1:2}:o===3?1:0,s)):null,p=h?c0(n,h,o,s):null,x={p:l,bot:h,time:0,done:!1,won:!1,step:S,otherTime:f},M=0,D=null;function g(P,b,B,G){return P+b*Vn((n.length-B)/Kt(1e-6,G-B))}function f(){if(!h||!x.done)return null;if(h.finishTime!==null)return h.finishTime;if(D!==null)return D;let P={...h,spec:{...h.spec}},b={...p},B=1/120,G=M;for(;P.s<n.length;){let X=P.s,Y=jc(n,X),T=uf(b,P,null,Y,G);if(wo(P,T,Y,B,s,!1,!0),Qc(P,B),P.s>=n.length)return D=g(G,B,X,P.s),D;G+=B}return null}function S(P,b={}){if(!(P>0)||!Number.isFinite(P)||x.done)return;let B=Math.ceil(P*120),G=P/B;for(let X=0;X<B&&!x.done;X++){let Y=jc(n,l.s),T=l.s;if(h&&h.finishTime===null){let A=jc(n,h.s),C=h.s,I=uf(p,h,l,A,x.time);wo(h,I,A,G,s,!1,!0),wo(l,b,Y,G,s,r,!1),m0(l,h,Y,A),Qc(h,G),h.s>=n.length&&(h.finishTime=g(x.time,G,C,h.s),h.s=n.length)}else wo(l,b,Y,G,s,r,!1);Qc(l,G),l.s>=n.length?(l.finishTime=g(x.time,G,T,l.s),l.s=n.length,x.done=!0,x.won=!h||h.finishTime===null||l.finishTime<=h.finishTime,M=x.time+G,h&&h.finishTime>l.finishTime&&(D=h.finishTime,h.finishTime=null),x.time=l.finishTime):x.time+=G}}return x}var jt=[["T24","\u7DCB\u7D05","\u5168\u80FD\u8DD1\u8ECA",14942473,"NP 0024","\u5E73\u8861\u51FA\u5F4E\u52A0\u901F\u8207\u9AD8\u901F\u7A69\u5B9A\u6027\u3002"],["T24 S","\u66DC\u9ED1","\u8F15\u91CF\u8DD1\u8ECA",2568002,"NP 0025","\u8F49\u5411\u76F4\u63A5\uFF0C\u9069\u5408\u9023\u7E8C\u5F4E\u3002"],["R32","\u6708\u767D","\u9AD8\u901F\u96D9\u9580",15724524,"NP 0032","\u4E2D\u5F8C\u6BB5\u6709\u529B\uFF0C\u9069\u5408\u9577\u76F4\u8DEF\u3002"],["K16","\u7425\u73C0","\u77ED\u8EF8\u6380\u80CC",15907109,"NP 0016","\u8ECA\u8EAB\u8F15\u5DE7\uFF0C\u6700\u64C5\u9577\u7A84\u5F4E\u3002"],["S30","\u6DF1\u85CD","\u9577\u9014 GT",2119621,"NP 0030","\u9577\u76F4\u8DEF\u5C3E\u901F\u9AD8\uFF0C\u5165\u5F4E\u8981\u65E9\u715E\u8ECA\u3002"],["H16","\u6696\u74F7\u767D","\u8DF3\u71C8\u659C\u80CC",16117211,"NP 0085","\u5F4E\u4E2D\u88DC\u6CB9\uFF0C\u8ECA\u5C3E\u6703\u9010\u6B65\u5E36\u51FA\u3002"],["V13","\u70C8\u6A59","\u96D9\u8F49\u5B50\u8DD1\u8ECA",16738334,"NP 0013","\u96D9\u6E26\u8F2A\u5206\u6BB5\u767C\u529B\uFF0C\u64C5\u9577\u9AD8\u901F\u8DEF\u6BB5\u3002"],["X20","\u9237\u85CD","\u56DB\u9A45\u623F\u8ECA",2510779,"NP 0207","\u8D77\u6B65\u5FEB\uFF0C\u6FD5\u5730\u51FA\u5F4E\u6642\u5C24\u5176\u7A69\u5B9A\u3002"],["M20","\u78A7\u7DA0","\u4E2D\u7F6E\u96D9\u5EA7",432011,"NP 0020","\u8F49\u5411\u53CD\u61C9\u5FEB\uFF0C\u5165\u5F4E\u8F15\u9EDE\u65B9\u5411\u3002"],["F18","\u9752\u6AB8","\u9AD8\u8F49\u6380\u80CC",10143282,"NP 0018","\u9AD8\u8F49\u6709\u529B\uFF0C\u51FA\u5F4E\u592A\u65E9\u8E29\u76E1\u6703\u63A8\u982D\u3002"]],_a=[["FR","3.0 L \u76F4\u516D"],["FR","3.0 L \u76F4\u516D"],["AWD","2.6 L \u76F4\u516D"],["FF","1.6 L \u76F4\u56DB"],["FR","3.0 L \u516D\u7F38"],["FR","1.6 L \u76F4\u56DB"],["FR","1.3 L \u96D9\u8F49\u5B50"],["AWD","2.0 L \u6E26\u8F2A"],["MR","2.0 L \u76F4\u56DB"],["FF","1.8 L \u76F4\u56DB"]],mf=n=>[0,2,6,7].includes(n),An=[{name:"\u963F\u6D1B",alias:"\u534A\u5C71\u901F\u905E",quote:"\u300C\u4F60\u67B6\u8ECA\u5FEB\u904E\u6211\u3002\u53EF\u60DC\u5462\u5EA6\u5187\u4E5C\u76F4\u8DEF\u3002\u300D",route:3,reverse:!1,day:!1,rain:!1,ai:1,rival:3,limit:154,rivalLook:{paint:16757530,wrap:4,wing:1,kit:1,rims:3,plate:"LOK 16"}},{name:"\u6674\u59D0",alias:"\u77F3\u6FB3\u96E8\u71D5",quote:"\u300C\u5481\u5927\u96E8\uFF0C\u4F60\u4EF2\u7528\u55F0\u5957\u80CE\u5440\uFF1F\u300D",route:1,reverse:!0,day:!1,rain:!0,ai:2,rival:1,limit:139,rivalLook:{paint:1293231,wrap:5,kit:1,wing:2,rims:2,plate:"RAIN 25"}},{name:"\u5353\u4ED4",alias:"\u6668\u5149\u8ECA\u6703",quote:"\u300C\u7B49\u9663\u904E\u5497\u500B\u9AEE\u593E\u5F4E\uFF0C\u4E00\u9F4A\u7747\u65E5\u51FA\u5416\u3002\u300D",route:2,reverse:!1,day:!0,rain:!1,ai:3,rival:2,limit:132,rivalLook:{paint:5387449,wrap:6,kit:1,wing:2,rims:1,plate:"DAWN 32"}},{name:"\u68EE\u54E5",alias:"\u6771\u5CB8\u5FEB\u7DDA",quote:"\u300C\u898B\u5230\u500B\u6D77\uFF0C\u671B\u4E0B\u5012\u5F8C\u93E1\u3002\u5230\u6642\u6211\u5C31\u904E\u4F60\u3002\u300D",route:4,reverse:!1,day:!0,rain:!1,ai:3,rival:4,limit:129,rivalLook:{paint:16733206,wrap:7,kit:1,rims:3,wing:1,plate:"EAST 30"}},{name:"\u963F\u5A77",alias:"\u5FB7\u8A18\u8ECA\u623F",quote:"\u300C\u67B6\u8ECA\u6539\u5230\u5481\uFF0C\u4EF2\u4F7F\u5514\u4F7F\u6211\u8B93\u4F60\u4E09\u79D2\uFF1F\u300D",route:0,reverse:!0,day:!1,rain:!0,ai:4,rival:0,limit:138,rivalLook:{paint:10423586,wrap:8,wing:2,rims:1,kit:1,plate:"TING 24"}},{name:"\u57F9\u53D4",alias:"\u8001\u53CB\u8A18",quote:"\u300C\u7576\u5E74\u6211\u63F8\u5462\u67B6\u8ECA\uFF0C\u4EF2\u672A\u6709\u4F60\u5440\u3002\u300D",route:0,reverse:!1,day:!0,rain:!1,ai:2,rival:5,limit:138,rivalLook:{paint:12067887,wrap:9,wing:0,rims:1,kit:1,plate:"PUI 85"}},{name:"\u963F\u7199",alias:"\u6771\u5CB8\u8F49\u5B50",quote:"\u300C\u6211\u4E00\u64BB\u8ECA\uFF0C\u6210\u689D\u8857\u90FD\u77E5\u6211\u51FA\u5497\u9580\u3002\u300D",route:4,reverse:!0,day:!1,rain:!1,ai:3,rival:6,limit:137,rivalLook:{paint:1385812,wrap:10,wing:2,rims:1,kit:1,plate:"HEI 13"}},{name:"\u5BB6\u742A",alias:"\u96E8\u591C\u5FEB\u8ECA",quote:"\u300C\u807D\u671D\u5148\u505C\u96E8\u558E\u3002\u4E0D\u5982\u4F9D\u5BB6\u8DD1\uFF1F\u300D",route:2,reverse:!0,day:!1,rain:!0,ai:3,rival:7,limit:155,rivalLook:{paint:15198181,wrap:11,wing:0,rims:2,kit:1,plate:"KAY 20"}},{name:"\u963F\u8B19",alias:"\u5C71\u9802\u591C\u66F4",quote:"\u300C\u982D\u5148\u55F0\u500B\u5F4E\uFF0C\u4F60\u65E9\u5497\u5C11\u5C11\u626D\u8EDA\u3002\u300D",route:3,reverse:!0,day:!1,rain:!1,ai:4,rival:8,limit:141,rivalLook:{paint:7022203,wrap:12,wing:0,rims:3,kit:1,plate:"HIM 2"}},{name:"\u5C0F\u55AC",alias:"\u5357\u5340\u9AD8\u8F49",quote:"\u300C\u4F60\u807D\u5230\u6211\u8F49\u6CE2\uFF0C\u5C31\u77E5\u6211\u8FFD\u5230\u569F\u5587\u3002\u300D",route:1,reverse:!1,day:!0,rain:!1,ai:4,rival:9,limit:115,rivalLook:{paint:11193638,wrap:13,wing:2,rims:3,kit:1,plate:"KIU 18"}}],pf=["\u539F\u5EE0","\u8CFD\u8ECA\u7D05","\u73CA\u745A\u6A59","\u7425\u73C0\u9EC3","\u677E\u8449\u7DA0","\u6E56\u6C34\u7DA0","\u51B0\u5DDD\u85CD","\u8CFD\u9053\u85CD","\u7D2B\u7F85\u862D","\u6AFB\u82B1\u7C89","\u73CD\u73E0\u767D","\u9226\u9280","\u66DC\u9ED1"],ih=[null,15536406,16404753,16235796,946753,771754,6472951,1527772,8010708,16014999,15725291,8752535,1646124],Co=[["engine","\u5F15\u64CE",["\u539F\u88DD","\u9AD8\u8F49 NA","\u6E26\u8F2A"],["\u7DDA\u6027\u8F38\u51FA\uFF0C\u5BB9\u6613\u638C\u63E1\u6CB9\u9580\u3002","\u6CB9\u9580\u53CD\u61C9\u76F4\u63A5\uFF0C\u8D77\u6B65\u8F03\u5FEB\u3002","\u4E2D\u9AD8\u901F\u63A8\u529B\u5F37\uFF0C\u4F4E\u8F49\u6642\u6709\u9072\u6EEF\u3002"]],["tyres","\u8F2A\u80CE",["\u8857\u80CE","\u534A\u71B1\u7194","\u96E8\u80CE"],["\u517C\u9867\u4E7E\u5730\u53CA\u6FD5\u5730\u3002","\u4E7E\u5730\u54AC\u5730\u66F4\u597D\uFF0C\u96E8\u5730\u5BB9\u6613\u6253\u6ED1\u3002","\u96E8\u5730\u6293\u5730\u63D0\u5347\uFF0C\u4E7E\u5730\u7A0D\u5F31\u3002"]],["gears","\u9F52\u6BD4",["\u539F\u88DD","\u5BC6\u9F52","\u758F\u9F52"],["\u517C\u9867\u52A0\u901F\u8207\u5C3E\u901F\u3002","\u51FA\u5F4E\u52A0\u901F\u66F4\u5FEB\uFF0C\u72A7\u7272\u5C3E\u901F\u3002","\u76F4\u8DEF\u6975\u901F\u8F03\u9AD8\uFF0C\u8D77\u6B65\u8F03\u6162\u3002"]],["brakes","\u715E\u8ECA",["\u539F\u88DD","\u904B\u52D5","\u7AF6\u8CFD"],["\u539F\u88DD\u715E\u8ECA\u529B\u5EA6\u3002","\u4E7E\u6FD5\u5730\u8868\u73FE\u5747\u8861\uFF0C\u96E8\u5730\u5236\u52D5\u6700\u5F37\u3002","\u4E7E\u5730\u5236\u52D5\u6700\u5F37\uFF0C\u96E8\u5730\u5B9C\u9078\u904B\u52D5\u3002"]]],v0=[["wrap","\u62C9\u82B1",["\u6DE8\u8272","\u96D9\u7DDA","\u78B3\u7E96","\u659C\u7D0B"]],["rims","\u8F2A\u5708",["\u539F\u88DD","\u9285\u516D\u5E45","\u767D\u5BC6\u5E45","\u9ED1\u6DF1\u5507"]],["wing","\u5C3E\u7FFC",["\u539F\u88DD","\u7121\u7FFC","GT \u7FFC"]],["kit","\u5305\u570D",["\u539F\u88DD","\u4E0B\u64FE\u6D41\u5957\u4EF6"]]],ya=n=>"#"+(n>>>0).toString(16).padStart(6,"0"),vi=(n,e=2)=>Number.isInteger(n)&&n>0&&n<=e?n:0,Ro=n=>typeof n=="string"?n.toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/  +/g," ").trimStart().slice(0,8):"";function yr(n={}){return Object.fromEntries(Co.map(([e])=>[e,vi(n?.[e])]))}function Io(n){if(typeof n=="number")return vi(n);let e=Object.values(yr(n)).join("");return e==="0000"?0:"T"+e}function gf(n,e){let t=Io(n);return typeof t=="number"?["STOCK","GRIP","POWER"][t]:(mf(e)?["BOOST","SPORT","BOOST+"]:["STREET","NA","TURBO"])[n.engine||0]+" \xB7 "+["ROAD","DRY","WET"][n.tyres||0]}function Ma(n={}){let e=n?.paint;return{...Number.isInteger(e)&&e>=0&&e<16777216?{paint:e}:{},wrap:vi(n?.wrap,An.length+3),rims:vi(n?.rims,3),wing:vi(n?.wing),kit:vi(n?.kit,1),plate:Ro(n?.plate)}}function Po(n){let e=vi(n.car,jt.length-1),t={},i={};for(let s=0;s<jt.length;s++)i[s]=vi(n.slots?.[s],1),t[s]=[0,1].map(r=>{let a=n.bank?.[s]?.[r]||(s===e&&r===i[s]?n:{});return{tune:typeof a.tune=="number"?vi(a.tune):yr(a.tune),look:Ma(a.look)}});return{bank:t,slots:i,car:e,tab:0,rain:!1,focus:"engine"}}var _i=n=>n.bank[n.car][n.slots[n.car]];function rh(n,e){for(let i of Object.values(e.bank))for(let s of i)s.look.plate=s.look.plate.trim();let t=_i(e);Object.assign(n,{car:e.car,bank:e.bank,slots:e.slots,tune:t.tune,look:t.look})}var Bs=n=>jt[n.car][0]+"  /  "+(n.slots?.[n.car]===1?"B":"A"),ah=n=>[1,2,4].map(e=>'<i class="'+(e&n?"lit":"")+'">\u2605</i>').join(""),Ui=(n,e)=>vi(n.badges?.[e],7),oh=n=>(n&1)+(n>>1&1)+(n>>2&1),_0=n=>("0"+n).slice(-2),Hn=(n,e,t=!1,i="",s="")=>'<button type="button" data-a="'+n+'" class="'+(t?"picked":"")+'" aria-pressed="'+!!t+'" '+(i?'aria-label="'+i+'" ':"")+s+">"+e+"</button>";function sh(n,e,t){return'<div class="picks">'+e.map((i,s)=>Hn(n+s,i,s===t)).join("")+"</div>"}function xf(n,e,t,i){return'<div class="partRow"><b>'+e+"</b>"+sh(n,t,i)+"</div>"}function lh(n,e){return'<div class="divisions">'+["\u8857\u8DD1\u8ECA\u7CFB","\u5C71\u8DEF\u7D93\u5178"].map((t,i)=>Hn(e+i,"<span>"+t+"</span><b>"+(i?"06\u201310":"01\u201305")+"</b>",n===i)).join("")+"</div>"}function y0(n){let e=Math.floor(n.car/5);return'<div class="fleet">'+lh(e,"fleet")+'<div class="catalogue">'+jt.map(([t,i,s],r)=>{if(Math.floor(r/5)!==e)return"";let a=n.bank[r][n.slots[r]],o=r===n.car;return Hn("car"+r,"<em>"+_0(r+1)+'</em><img src="'+ART["model"+r]+'" alt=""><span><strong>'+t+" <sup>"+_a[r][0]+"</sup></strong><small>"+s+'</small></span><i style="--tone:'+ya(a.look.paint??jt[r][3])+'"></i>',o,t+" "+s)}).join("")+"</div></div>"}function M0(n){let e=_i(n),t=typeof e.tune=="number"&&e.tune>0,i=Co.find(([s])=>s===n.focus)||Co[0];return'<div class="tuneBox">'+Co.map(([s,r,a])=>xf(s,r,s==="engine"&&mf(n.car)?["\u539F\u88DD","\u9748\u654F","\u9AD8\u589E\u58D3"]:a,t?-1:yr(e.tune)[s])).join("")+'<div class="tipBand"><i></i>'+(t?"\u6CBF\u7528\u820A\u7248"+(e.tune===1?"\u6293\u5730":"\u52D5\u529B")+"\u5957\u88DD\u3002\u9078\u96F6\u4EF6\u5F8C\u6539\u70BA\u7368\u7ACB\u8A2D\u5B9A\u3002":i[3][yr(e.tune)[i[0]]])+'</div><div class="presets"><b>\u5FEB\u9078</b>'+["\u5C71\u8DEF","\u96E8\u6230","\u9AD8\u901F"].map((s,r)=>Hn("preset"+r,s)).join("")+"</div></div>"}var vf=[{engine:1,tyres:1,gears:1,brakes:2},{engine:1,tyres:2,gears:0,brakes:1},{engine:2,tyres:1,gears:2,brakes:2}];function b0(n,e){let{look:t}=_i(n),i=t.paint,s=i===void 0?0:ih.indexOf(i),r=ya(i??jt[n.car][3]),a=An.findIndex(l=>l.rival===n.car),o=Ui(e,a)&1;return'<div class="looks"><div class="paintcap"><b>\u8ECA\u6F06\u3000<span>'+(pf[s]||r.toUpperCase())+"</span></b>"+(o?Hn("team",(t.wrap===a+4?"\u2713 ":"\u5957\u7528")+An[a].name+"\u6B3E\u5F0F",t.wrap===a+4):"<span>\u8D0F"+An[a].name+"\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F</span>")+'</div><div class="palette">'+ih.map((l,c)=>Hn("paint"+c,'<i style="--tone:'+ya(l??jt[n.car][3])+'">'+(c===0?"\u539F":"")+"</i>",s===c,pf[c])).join("")+'<label class="paintMix" aria-label="\u81EA\u8A02\u984F\u8272"><input type="color" value="'+r+'" id="mixPaint" aria-label="\u81EA\u8A02\u984F\u8272"><b>\uFF0B</b></label></div>'+v0.map(([l,c,u])=>xf(l,c,u,t[l])).join("")+"</div>"}function _f(n,e){e?n.paint=ih[e]:delete n.paint}function S0(n){let{look:e}=_i(n);return'<div class="plateBox"><div class="plateTop"><div class="tagPlate">'+(e.plate||jt[n.car][4])+"</div><em>"+e.plate.length+' / 8</em></div><div class="typePad">'+Array.from("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(t=>Hn("letter"+t,t)).join("")+Hn("plateSpace","\u7A7A\u683C")+Hn("eraseplate","\u6E05\u7A7A")+Hn("eraseOne","\u232B",!1,"\u522A\u9664\u4E00\u500B\u5B57\u5143")+"</div></div>"}function w0(n){let e=_i(n),t=nh(n.car,e.tune,n.rain),i=nh(n.car,0,n.rain);return'<div class="meters">'+[["top","\u6975\u901F",225],["power","\u52A0\u901F",8],["grip","\u6293\u5730",14],["brakes","\u5236\u52D5",16]].map(([s,r,a])=>{let o=t[s],l=o-i[s],c=s==="top"?0:2;return'<div><div class="meterTop"><span>'+r+"</span><b>"+o.toFixed(c)+"</b><small>"+(s==="top"?"km/h":"m/s\xB2")+'</small><em class="'+(l>.001?"more":l<-.001?"less":"")+'">'+(Math.abs(l)<.001?"\u2014":(l>0?"+":"")+l.toFixed(c))+'</em></div><div class="meterLine"><i style="width:'+Math.min(100,100*o/a)+'%"></i><s style="left:'+Math.min(99.3,100*i[s]/a)+'%"></s></div></div>'}).join("")+"</div>"}function yf(n,e,t){let i=jt[n.car],s=n.slots[n.car];return'<div class="shop"><header class="shopHeader"><button data-a="back" class="round" aria-label="\u53D6\u6D88\u4E26\u8FD4\u56DE">'+t.left+'</button><strong>\u5FB7\u8A18\u8ECA\u623F</strong><div class="benches">'+["\u63C0\u8ECA","\u6027\u80FD","\u5916\u89C0","\u8ECA\u724C"].map((r,a)=>Hn("tab"+a,r,n.tab===a)).join("")+'</div><button class="resetCar" data-a="factory">'+t.replay+' \u539F\u88DD</button><button class="commitCar" data-a="equip">'+t.check+' \u5132\u5B58\u4E26\u4F7F\u7528</button></header><div class="bench">'+[y0,M0,b0,S0][n.tab](n,e)+'</div><div class="shopModel"><span class="en">'+i[0]+"</span><div><strong>"+i[2]+"<em>"+_a[n.car][0]+"</em><small>"+_a[n.car][1]+"</small></strong><span>"+i[5]+'</span></div></div><div class="slotBox"><span>\u65B9\u6848</span>'+sh("slot",["A","B"],s)+'</div><div id="spin" aria-label="\u62D6\u52D5\u8ECA\u8F1B\u65CB\u8F49"></div><div class="inspect">'+Hn("rotateL",t.left,!1,"\u5411\u5DE6\u8F49")+"<span>\u62D6\u52D5\u65CB\u8F49</span>"+Hn("rotateR",t.right,!1,"\u5411\u53F3\u8F49")+'</div><button data-a="revSound" class="listen" aria-label="\u8A66\u807D\u5F15\u64CE\u8072">'+(e.muted?t.muted:t.sound)+'<span>\u8A66\u807D</span><i></i><i></i><i></i><i></i></button><div class="shopBottom"><div class="weatherBench"><div>\u5C0D\u6BD4\u539F\u88DD</div>'+sh("surface",["\u4E7E\u5730","\u96E8\u5730"],+n.rain)+"</div>"+w0(n)+'<button data-a="test" class="trycar">'+t.duel+" \u8A66\u8ECA</button></div></div>"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Al="174";var Wf=0,Hh=1,qf=2;var Gh=1,Xf=2,Ai=3,Hi=0,In=1,Pn=2,Yi=0,qs=1,Fn=2,Wh=3,qh=4,Yf=5,gs=100,Zf=101,Jf=102,$f=103,Kf=104,jf=200,Qf=201,ed=202,td=203,nl=204,il=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,El=0,Cl=1,Rl=2,Xs=3,Il=4,Pl=5,Ll=6,Dl=7,Xh=0,ud=1,fd=2,Zi=0,dd=1,pd=2,md=3,gd=4,xd=5,vd=6,_d=7;var Yh=300,js=301,Qs=302,Ul=303,Nl=304,Ja=306,Gi=1e3,bi=1001,Br=1002,$n=1003,yd=1004;var $a=1005;var hi=1006,Fl=1007;var ys=1008;var Ei=1009,Zh=1010,Jh=1011,Yr=1012,Ol=1013,Ms=1014,Ci=1015,Zr=1016,Bl=1017,kl=1018,er=1020,$h=35902,Kh=1021,jh=1022,jn=1023,Qh=1024,eu=1025,Ws=1026,Ys=1027,tu=1028,zl=1029,nu=1030,Vl=1031;var Hl=1033,Ka=33776,ja=33777,Qa=33778,eo=33779,Gl=35840,Wl=35841,ql=35842,Xl=35843,Yl=36196,Zl=37492,Jl=37496,$l=37808,Kl=37809,jl=37810,Ql=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,to=36492,hc=36494,uc=36495,iu=36283,fc=36284,dc=36285,pc=36286;var Ra=2300,sl=2301,tl=2302,Dh=2400,Uh=2401,Nh=2402;var Md=3200,bd=3201;var Sd=0,wd=1,ui="",kt="srgb",Zs="srgb-linear",Ia="linear",Lt="srgb";var Gs=7680;var Fh=519,Td=512,Ad=513,Ed=514,su=515,Cd=516,Rd=517,Id=518,Pd=519,rl=35044;var ru="300 es",Si=2e3,Pa=2001;var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ch=Math.PI/180,al=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function T0(n,e){return(n%e+e)%e}function hh(n,e,t){return(1-t)*n+t*e}function Mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],x=i[5],M=i[8],D=s[0],g=s[3],f=s[6],S=s[1],P=s[4],b=s[7],B=s[2],G=s[5],X=s[8];return r[0]=a*D+o*S+l*B,r[3]=a*g+o*P+l*G,r[6]=a*f+o*b+l*X,r[1]=c*D+u*S+h*B,r[4]=c*g+u*P+h*G,r[7]=c*f+u*b+h*X,r[2]=p*D+x*S+M*B,r[5]=p*g+x*P+M*G,r[8]=p*f+x*b+M*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*r,x=c*r-a*l,M=t*h+i*p+s*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/M;return e[0]=h*D,e[1]=(s*c-u*i)*D,e[2]=(o*i-s*a)*D,e[3]=p*D,e[4]=(u*t-s*l)*D,e[5]=(s*r-o*t)*D,e[6]=x*D,e[7]=(i*l-c*t)*D,e[8]=(a*t-i*r)*D,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uh.makeScale(e,t)),this}rotate(e){return this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uh=new at;function au(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){let n=kr("canvas");return n.style.display="block",n}var Mf={};function bs(n){n in Mf||(Mf[n]=!0,console.warn(n))}function Dd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ud(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var bf=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function A0(){let n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}var At=A0();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,ol=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mr===void 0&&(Mr=kr("canvas")),Mr.width=e.width,Mr.height=e.height;let i=Mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},E0=0,zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fh(s[a].image)):r.push(fh(s[a]))}else r=fh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var C0=0,Rn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bi,s=bi,r=hi,a=ys,o=jn,l=Ei,c=n.DEFAULT_ANISOTROPY,u=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ms(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Yh;Rn.DEFAULT_ANISOTROPY=1;var Xt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],x=l[5],M=l[9],D=l[2],g=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-D)<.01&&Math.abs(M-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+D)<.1&&Math.abs(M+g)<.1&&Math.abs(c+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,b=(x+1)/2,B=(f+1)/2,G=(u+p)/4,X=(h+D)/4,Y=(M+g)/4;return P>b&&P>B?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=G/i,r=X/i):b>B?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=G/s,r=Y/s):B<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),i=X/r,s=Y/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-M)*(g-M)+(h-D)*(h-D)+(p-u)*(p-u));return Math.abs(S)<.001&&(S=1),this.x=(g-M)/S,this.y=(h-D)/S,this.z=(p-u)/S,this.w=Math.acos((c+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends Wi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],p=r[a+0],x=r[a+1],M=r[a+2],D=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=x,e[t+2]=M,e[t+3]=D;return}if(h!==D||l!==p||c!==x||u!==M){let g=1-o,f=l*p+c*x+u*M+h*D,S=f>=0?1:-1,P=1-f*f;if(P>Number.EPSILON){let B=Math.sqrt(P),G=Math.atan2(B,f*S);g=Math.sin(g*G)/B,o=Math.sin(o*G)/B}let b=o*S;if(l=l*g+p*b,c=c*g+x*b,u=u*g+M*b,h=h*g+D*b,g===1-o){let B=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=B,c*=B,u*=B,h*=B}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],p=r[a+1],x=r[a+2],M=r[a+3];return e[t]=o*M+u*h+l*x-c*p,e[t+1]=l*M+u*p+c*h-o*x,e[t+2]=c*M+u*x+o*p-l*h,e[t+3]=u*M-o*h-l*p-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),p=l(i/2),x=l(s/2),M=l(r/2);switch(a){case"XYZ":this._x=p*u*h+c*x*M,this._y=c*x*h-p*u*M,this._z=c*u*M+p*x*h,this._w=c*u*h-p*x*M;break;case"YXZ":this._x=p*u*h+c*x*M,this._y=c*x*h-p*u*M,this._z=c*u*M-p*x*h,this._w=c*u*h+p*x*M;break;case"ZXY":this._x=p*u*h-c*x*M,this._y=c*x*h+p*u*M,this._z=c*u*M+p*x*h,this._w=c*u*h-p*x*M;break;case"ZYX":this._x=p*u*h-c*x*M,this._y=c*x*h+p*u*M,this._z=c*u*M-p*x*h,this._w=c*u*h+p*x*M;break;case"YZX":this._x=p*u*h+c*x*M,this._y=c*x*h+p*u*M,this._z=c*u*M-p*x*h,this._w=c*u*h-p*x*M;break;case"XZY":this._x=p*u*h-c*x*M,this._y=c*x*h-p*u*M,this._z=c*u*M+p*x*h,this._w=c*u*h+p*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+o+h;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(i>o&&i>h){let x=2*Math.sqrt(1+i-o-h);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>h){let x=2*Math.sqrt(1+o-i-h);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+h-i-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let x=1-t;return this._w=x*a+t*this._w,this._x=x*i+t*this._x,this._y=x*s+t*this._y,this._z=x*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},de=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new de,wf=new qi,xs=class{constructor(e=new de(1/0,1/0,1/0),t=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Do.subVectors(this.max,ba),br.subVectors(e.a,ba),Sr.subVectors(e.b,ba),wr.subVectors(e.c,ba),cs.subVectors(Sr,br),hs.subVectors(wr,Sr),ks.subVectors(br,wr);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-ks.z,ks.y,cs.z,0,-cs.x,hs.z,0,-hs.x,ks.z,0,-ks.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-ks.y,ks.x,0];return!ph(t,br,Sr,wr,Do)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,br,Sr,wr,Do))?!1:(Uo.crossVectors(cs,hs),t=[Uo.x,Uo.y,Uo.z],ph(t,br,Sr,wr,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new de,new de,new de,new de,new de,new de,new de,new de],oi=new de,Lo=new xs,br=new de,Sr=new de,wr=new de,cs=new de,hs=new de,ks=new de,ba=new de,Do=new de,Uo=new de,zs=new de;function ph(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zs.fromArray(n,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=e.dot(zs),c=t.dot(zs),u=i.dot(zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var R0=new xs,Sa=new de,mh=new de,Js=class{constructor(e=new de,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):R0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(mh)),this.expandByPoint(Sa.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new de,gh=new de,No=new de,us=new de,xh=new de,Fo=new de,vh=new de,Da=class{constructor(e=new de,t=new de(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gh.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),us.copy(this.origin).sub(gh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=us.dot(this.direction),l=-us.dot(No),c=us.lengthSq(),u=Math.abs(1-a*a),h,p,x,M;if(u>0)if(h=a*l-o,p=a*o-l,M=r*u,h>=0)if(p>=-M)if(p<=M){let D=1/u;h*=D,p*=D,x=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=r,h=Math.max(0,-(a*p+o)),x=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(a*p+o)),x=-h*h+p*(p+2*l)+c;else p<=-M?(h=Math.max(0,-(-a*r+o)),p=h>0?-r:Math.min(Math.max(-r,-l),r),x=-h*h+p*(p+2*l)+c):p<=M?(h=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(h=Math.max(0,-(a*r+o)),p=h>0?r:Math.min(Math.max(-r,-l),r),x=-h*h+p*(p+2*l)+c);else p=a>0?-r:r,h=Math.max(0,-(a*p+o)),x=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(gh).addScaledVector(No,p),x}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,s,r){xh.subVectors(t,e),Fo.subVectors(i,e),vh.crossVectors(xh,Fo);let a=this.direction.dot(vh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;us.subVectors(this.origin,e);let l=o*this.direction.dot(Fo.crossVectors(us,Fo));if(l<0)return null;let c=o*this.direction.dot(xh.cross(us));if(c<0||l+c>a)return null;let u=-o*us.dot(vh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,p,x,M,D,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,p,x,M,D,g)}set(e,t,i,s,r,a,o,l,c,u,h,p,x,M,D,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=x,f[7]=M,f[11]=D,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=a*u,x=a*h,M=o*u,D=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=x+M*c,t[5]=p-D*c,t[9]=-o*l,t[2]=D-p*c,t[6]=M+x*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,x=l*h,M=c*u,D=c*h;t[0]=p+D*o,t[4]=M*o-x,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=x*o-M,t[6]=D+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,x=l*h,M=c*u,D=c*h;t[0]=p-D*o,t[4]=-a*h,t[8]=M+x*o,t[1]=x+M*o,t[5]=a*u,t[9]=D-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,x=a*h,M=o*u,D=o*h;t[0]=l*u,t[4]=M*c-x,t[8]=p*c+D,t[1]=l*h,t[5]=D*c+p,t[9]=x*c-M,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,x=a*c,M=o*l,D=o*c;t[0]=l*u,t[4]=D-p*h,t[8]=M*h+x,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=x*h+M,t[10]=p-D*h}else if(e.order==="XZY"){let p=a*l,x=a*c,M=o*l,D=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+D,t[5]=a*u,t[9]=x*h-M,t[2]=M*h-x,t[6]=o*u,t[10]=D*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,P0)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),fs.crossVectors(i,Gn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),fs.crossVectors(i,Gn)),fs.normalize(),Oo.crossVectors(Gn,fs),s[0]=fs.x,s[4]=Oo.x,s[8]=Gn.x,s[1]=fs.y,s[5]=Oo.y,s[9]=Gn.y,s[2]=fs.z,s[6]=Oo.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],x=i[13],M=i[2],D=i[6],g=i[10],f=i[14],S=i[3],P=i[7],b=i[11],B=i[15],G=s[0],X=s[4],Y=s[8],T=s[12],A=s[1],C=s[5],I=s[9],U=s[13],z=s[2],ee=s[6],F=s[10],J=s[14],W=s[3],Q=s[7],K=s[11],oe=s[15];return r[0]=a*G+o*A+l*z+c*W,r[4]=a*X+o*C+l*ee+c*Q,r[8]=a*Y+o*I+l*F+c*K,r[12]=a*T+o*U+l*J+c*oe,r[1]=u*G+h*A+p*z+x*W,r[5]=u*X+h*C+p*ee+x*Q,r[9]=u*Y+h*I+p*F+x*K,r[13]=u*T+h*U+p*J+x*oe,r[2]=M*G+D*A+g*z+f*W,r[6]=M*X+D*C+g*ee+f*Q,r[10]=M*Y+D*I+g*F+f*K,r[14]=M*T+D*U+g*J+f*oe,r[3]=S*G+P*A+b*z+B*W,r[7]=S*X+P*C+b*ee+B*Q,r[11]=S*Y+P*I+b*F+B*K,r[15]=S*T+P*U+b*J+B*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],x=e[14],M=e[3],D=e[7],g=e[11],f=e[15];return M*(+r*l*h-s*c*h-r*o*p+i*c*p+s*o*x-i*l*x)+D*(+t*l*x-t*c*p+r*a*p-s*a*x+s*c*u-r*l*u)+g*(+t*c*h-t*o*x-r*a*h+i*a*x+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*p+s*a*h-i*a*p+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],x=e[11],M=e[12],D=e[13],g=e[14],f=e[15],S=h*g*c-D*p*c+D*l*x-o*g*x-h*l*f+o*p*f,P=M*p*c-u*g*c-M*l*x+a*g*x+u*l*f-a*p*f,b=u*D*c-M*h*c+M*o*x-a*D*x-u*o*f+a*h*f,B=M*h*l-u*D*l-M*o*p+a*D*p+u*o*g-a*h*g,G=t*S+i*P+s*b+r*B;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return e[0]=S*X,e[1]=(D*p*r-h*g*r-D*s*x+i*g*x+h*s*f-i*p*f)*X,e[2]=(o*g*r-D*l*r+D*s*c-i*g*c-o*s*f+i*l*f)*X,e[3]=(h*l*r-o*p*r-h*s*c+i*p*c+o*s*x-i*l*x)*X,e[4]=P*X,e[5]=(u*g*r-M*p*r+M*s*x-t*g*x-u*s*f+t*p*f)*X,e[6]=(M*l*r-a*g*r-M*s*c+t*g*c+a*s*f-t*l*f)*X,e[7]=(a*p*r-u*l*r+u*s*c-t*p*c-a*s*x+t*l*x)*X,e[8]=b*X,e[9]=(M*h*r-u*D*r-M*i*x+t*D*x+u*i*f-t*h*f)*X,e[10]=(a*D*r-M*o*r+M*i*c-t*D*c-a*i*f+t*o*f)*X,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*x-t*o*x)*X,e[12]=B*X,e[13]=(u*D*s-M*h*s+M*i*p-t*D*p-u*i*g+t*h*g)*X,e[14]=(M*o*s-a*D*s-M*i*l+t*D*l+a*i*g-t*o*g)*X,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*p+t*o*p)*X,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,p=r*c,x=r*u,M=r*h,D=a*u,g=a*h,f=o*h,S=l*c,P=l*u,b=l*h,B=i.x,G=i.y,X=i.z;return s[0]=(1-(D+f))*B,s[1]=(x+b)*B,s[2]=(M-P)*B,s[3]=0,s[4]=(x-b)*G,s[5]=(1-(p+f))*G,s[6]=(g+S)*G,s[7]=0,s[8]=(M+P)*X,s[9]=(g-S)*X,s[10]=(1-(p+D))*X,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),o=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let c=1/r,u=1/a,h=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Si){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),p=(i+s)/(i-s),x,M;if(o===Si)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Pa)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Si){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),p=(t+e)*c,x=(i+s)*u,M,D;if(o===Si)M=(a+r)*h,D=-2*h;else if(o===Pa)M=r*h,D=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-x,l[2]=0,l[6]=0,l[10]=D,l[14]=-M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Tr=new de,li=new Vt,I0=new de(0,0,0),P0=new de(1,1,1),fs=new de,Oo=new de,Gn=new de,Tf=new Vt,Af=new qi,Ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L0=0,Ef=new de,Ar=new qi,Oi=new Vt,Bo=new de,wa=new de,D0=new de,U0=new qi,Cf=new de(1,0,0),Rf=new de(0,1,0),If=new de(0,0,1),Pf={type:"added"},N0={type:"removed"},Er={type:"childadded",child:null},_h={type:"childremoved",child:null},dn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new de,t=new Ti,i=new qi,s=new de(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new at}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(wa,Bo,this.up):Oi.lookAt(Bo,wa,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,D0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),x=a(e.animations),M=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),M.length>0&&(i.nodes=M)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new de(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new de,Bi=new de,yh=new de,ki=new de,Cr=new de,Rr=new de,Lf=new de,Mh=new de,bh=new de,Sh=new de,wh=new Xt,Th=new Xt,Ah=new Xt,zi=class n{constructor(e=new de,t=new de,i=new de){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),Bi.subVectors(i,t),yh.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Bi),l=ci.dot(yh),c=Bi.dot(Bi),u=Bi.dot(yh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let p=1/h,x=(c*l-o*u)*p,M=(a*u-o*l)*p;return r.set(1-x-M,M,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return wh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),wh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wh,r.x),a.addScaledVector(Th,r.y),a.addScaledVector(Ah,r.z),a}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),Bi.subVectors(e,t),ci.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ci.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,i),Rr.subVectors(r,i),Mh.subVectors(e,i);let l=Cr.dot(Mh),c=Rr.dot(Mh);if(l<=0&&c<=0)return t.copy(i);bh.subVectors(e,s);let u=Cr.dot(bh),h=Rr.dot(bh);if(u>=0&&h<=u)return t.copy(s);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Cr,a);Sh.subVectors(e,r);let x=Cr.dot(Sh),M=Rr.dot(Sh);if(M>=0&&x<=M)return t.copy(r);let D=x*c-l*M;if(D<=0&&c>=0&&M<=0)return o=c/(c-M),t.copy(i).addScaledVector(Rr,o);let g=u*M-x*h;if(g<=0&&h-u>=0&&x-M>=0)return Lf.subVectors(r,s),o=(h-u)/(h-u+(x-M)),t.copy(s).addScaledVector(Lf,o);let f=1/(g+D+p);return a=D*f,o=p*f,t.copy(i).addScaledVector(Cr,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=T0(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Eh(a,r,e+1/3),this.g=Eh(a,r,e),this.b=Eh(a,r,e-1/3)}return At.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=Fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return At.fromWorkingColorSpace(yn.copy(this),e),Math.round(vt(yn.r*255,0,255))*65536+Math.round(vt(yn.g*255,0,255))*256+Math.round(vt(yn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=kt){At.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(ko);let i=hh(ds.h,ko.h,t),s=hh(ds.s,ko.s,t),r=hh(ds.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new _t;_t.NAMES=Fd;var F0=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=qs,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},an=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new de,zo=new pt,O0=0,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rl,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}};var Na=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},B0=0,Jn=new Vt,Ch=new dn,Ir=new de,Wn=new xs,Ta=new xs,fn=new de,Qt=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return Ch.lookAt(e),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Wn.min,Ta.min),Wn.expandByPoint(fn),fn.addVectors(Wn.max,Ta.max),Wn.expandByPoint(fn)):(Wn.expandByPoint(Ta.min),Wn.expandByPoint(Ta.max))}Wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fn.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),fn.add(Ir)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let Y=0;Y<i.count;Y++)o[Y]=new de,l[Y]=new de;let c=new de,u=new de,h=new de,p=new pt,x=new pt,M=new pt,D=new de,g=new de;function f(Y,T,A){c.fromBufferAttribute(i,Y),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,A),p.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,T),M.fromBufferAttribute(r,A),u.sub(c),h.sub(c),x.sub(p),M.sub(p);let C=1/(x.x*M.y-M.x*x.y);isFinite(C)&&(D.copy(u).multiplyScalar(M.y).addScaledVector(h,-x.y).multiplyScalar(C),g.copy(h).multiplyScalar(x.x).addScaledVector(u,-M.x).multiplyScalar(C),o[Y].add(D),o[T].add(D),o[A].add(D),l[Y].add(g),l[T].add(g),l[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let Y=0,T=S.length;Y<T;++Y){let A=S[Y],C=A.start,I=A.count;for(let U=C,z=C+I;U<z;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let P=new de,b=new de,B=new de,G=new de;function X(Y){B.fromBufferAttribute(s,Y),G.copy(B);let T=o[Y];P.copy(T),P.sub(B.multiplyScalar(B.dot(T))).normalize(),b.crossVectors(G,T);let C=b.dot(l[Y])<0?-1:1;a.setXYZW(Y,P.x,P.y,P.z,C)}for(let Y=0,T=S.length;Y<T;++Y){let A=S[Y],C=A.start,I=A.count;for(let U=C,z=C+I;U<z;U+=3)X(e.getX(U+0)),X(e.getX(U+1)),X(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new de,r=new de,a=new de,o=new de,l=new de,c=new de,u=new de,h=new de;if(e)for(let p=0,x=e.count;p<x;p+=3){let M=e.getX(p+0),D=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,D),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,M),l.fromBufferAttribute(i,D),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(D,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u),x=0,M=0;for(let D=0,g=l.length;D<g;D++){o.isInterleavedBufferAttribute?x=l[D]*o.data.stride+o.offset:x=l[D]*u;for(let f=0;f<u;f++)p[M++]=c[x++]}return new Wt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let p=c[u],x=e(p,i);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let x=c[h];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let p=0,x=h.length;p<x;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Df=new Vt,Vs=new Da,Vo=new Js,Uf=new de,Ho=new de,Go=new de,Wo=new de,Rh=new de,qo=new de,Nf=new de,Xo=new de,It=class extends dn{constructor(e=new Qt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Rh.fromBufferAttribute(h,e),a?qo.addScaledVector(Rh,u):qo.addScaledVector(Rh.sub(t),u))}t.add(qo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Vo.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Vo,Uf)===null||Vs.origin.distanceToSquared(Uf)>(e.far-e.near)**2))&&(Df.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Df),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,D=p.length;M<D;M++){let g=p[M],f=a[g.materialIndex],S=Math.max(g.start,x.start),P=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let b=S,B=P;b<B;b+=3){let G=o.getX(b),X=o.getX(b+1),Y=o.getX(b+2);s=Yo(this,f,e,i,c,u,h,G,X,Y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let M=Math.max(0,x.start),D=Math.min(o.count,x.start+x.count);for(let g=M,f=D;g<f;g+=3){let S=o.getX(g),P=o.getX(g+1),b=o.getX(g+2);s=Yo(this,a,e,i,c,u,h,S,P,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let M=0,D=p.length;M<D;M++){let g=p[M],f=a[g.materialIndex],S=Math.max(g.start,x.start),P=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let b=S,B=P;b<B;b+=3){let G=b,X=b+1,Y=b+2;s=Yo(this,f,e,i,c,u,h,G,X,Y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let M=Math.max(0,x.start),D=Math.min(l.count,x.start+x.count);for(let g=M,f=D;g<f;g+=3){let S=g,P=g+1,b=g+2;s=Yo(this,a,e,i,c,u,h,S,P,b),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function k0(n,e,t,i,s,r,a,o){let l;if(e.side===In?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hi,o),l===null)return null;Xo.copy(o),Xo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:n}}function Yo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ho),n.getVertexPosition(l,Go),n.getVertexPosition(c,Wo);let u=k0(n,e,t,i,Ho,Go,Wo,Nf);if(u){let h=new de;zi.getBarycoord(Nf,Ho,Go,Wo,h),s&&(u.uv=zi.getInterpolatedAttribute(s,o,l,c,h,new pt)),r&&(u.uv1=zi.getInterpolatedAttribute(r,o,l,c,h,new pt)),a&&(u.normal=zi.getInterpolatedAttribute(a,o,l,c,h,new de),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new de,materialIndex:0};zi.getNormal(Ho,Go,Wo,p.normal),u.face=p,u.barycoord=h}return u}var Vr=class n extends Qt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],p=0,x=0;M("z","y","x",-1,-1,i,t,e,a,r,0),M("z","y","x",1,-1,i,t,-e,a,r,1),M("x","z","y",1,1,e,i,t,s,a,2),M("x","z","y",1,-1,e,i,-t,s,a,3),M("x","y","z",1,-1,e,t,i,s,r,4),M("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(h,2));function M(D,g,f,S,P,b,B,G,X,Y,T){let A=b/X,C=B/Y,I=b/2,U=B/2,z=G/2,ee=X+1,F=Y+1,J=0,W=0,Q=new de;for(let K=0;K<F;K++){let oe=K*C-U;for(let ce=0;ce<ee;ce++){let ue=ce*A-I;Q[D]=ue*S,Q[g]=oe*P,Q[f]=z,c.push(Q.x,Q.y,Q.z),Q[D]=0,Q[g]=0,Q[f]=G>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(ce/X),h.push(1-K/Y),J+=1}}for(let K=0;K<Y;K++)for(let oe=0;oe<X;oe++){let ce=p+oe+ee*K,ue=p+oe+ee*(K+1),ne=p+(oe+1)+ee*(K+1),re=p+(oe+1)+ee*K;l.push(ce,ue,re),l.push(ue,ne,re),W+=6}o.addGroup(x,W,T),x+=W,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let s in i)e[s]=i[s]}return e}function z0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var mc={clone:tr,merge:Mn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Oa=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new de,Ff=new pt,Of=new pt,mn=class extends Oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ch*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Of),t.subVectors(Of,Ff)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ch*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pr=-90,Lr=1,hl=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Pr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new mn(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let a=new mn(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let o=new mn(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let l=new mn(Pr,Lr,e,t);l.layers=this.layers,this.add(l);let c=new mn(Pr,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let D=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=D,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,p,x),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},Ba=class extends Rn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ul=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ba(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Yi});r.uniforms.tEquirect.value=t;let a=new It(s,r),o=t.minFilter;return t.minFilter===ys&&(t.minFilter=hi),new hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Cn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let D of e.hand.values()){let g=t.getJointPose(D,i),f=this._getHandJoint(c,D);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),x=.02,M=.005;c.inputState.pinching&&p>x+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=x-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ka=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},fl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ms()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new de,za=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gr=class extends Xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dr,Aa=new de,Ur=new de,Nr=new de,Fr=new pt,Ea=new pt,Od=new Vt,Zo=new de,Ca=new de,Jo=new de,Bf=new pt,Ih=new pt,kf=new pt,Va=class extends dn{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fl(t,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new za(i,3,0,!1)),Dr.setAttribute("uv",new za(i,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new pt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;$o(Zo.set(-.5,-.5,0),Nr,a,Ur,s,r),$o(Ca.set(.5,-.5,0),Nr,a,Ur,s,r),$o(Jo.set(.5,.5,0),Nr,a,Ur,s,r),Bf.set(0,0),Ih.set(1,0),kf.set(1,1);let o=e.ray.intersectTriangle(Zo,Ca,Jo,!1,Aa);if(o===null&&($o(Ca.set(-.5,.5,0),Nr,a,Ur,s,r),Ih.set(0,1),o=e.ray.intersectTriangle(Zo,Jo,Ca,!1,Aa),o===null))return;let l=e.ray.origin.distanceTo(Aa);l<e.near||l>e.far||t.push({distance:l,point:Aa.clone(),uv:zi.getInterpolation(Aa,Zo,Ca,Jo,Bf,Ih,kf,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $o(n,e,t,i,s,r){Fr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ea.x=r*Fr.x-s*Fr.y,Ea.y=s*Fr.x+r*Fr.y):Ea.copy(Fr),n.copy(e),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(Od)}var Ph=new de,W0=new de,q0=new at,yi=class{constructor(e=new de(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ph.subVectors(i,t).cross(W0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ph),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||q0.getNormalMatrix(e),s=this.coplanarPoint(Ph).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new Js,Ko=new de,Wr=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],p=s[7],x=s[8],M=s[9],D=s[10],g=s[11],f=s[12],S=s[13],P=s[14],b=s[15];if(i[0].setComponents(l-r,p-c,g-x,b-f).normalize(),i[1].setComponents(l+r,p+c,g+x,b+f).normalize(),i[2].setComponents(l+a,p+u,g+M,b+S).normalize(),i[3].setComponents(l-a,p-u,g-M,b-S).normalize(),i[4].setComponents(l-o,p-h,g-D,b-P).normalize(),t===Si)i[5].setComponents(l+o,p+h,g+D,b+P).normalize();else if(t===Pa)i[5].setComponents(o,h,D,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dl=class extends Xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new Vt,Oh=new Da,jo=new Js,Qo=new de,Ha=class extends dn{constructor(e=new Qt,t=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;zf.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let M=p,D=x;M<D;M++){let g=c.getX(M);Qo.fromBufferAttribute(h,g),Vf(Qo,g,l,s,e,t,this)}}else{let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let M=p,D=x;M<D;M++)Qo.fromBufferAttribute(h,M),Vf(Qo,M,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vf(n,e,t,i,s,r,a){let o=Oh.distanceSqToPoint(n);if(o<t){let l=new de;Oh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var $s=class extends Rn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ga=class extends Rn{constructor(e,t,i,s,r,a,o,l,c,u=Ws){if(u!==Ws&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ws&&(i=Ms),i===void 0&&u===Ys&&(i=er),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var pn=class n extends Qt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,p=t/l,x=[],M=[],D=[],g=[];for(let f=0;f<u;f++){let S=f*p-a;for(let P=0;P<c;P++){let b=P*h-r;M.push(b,-S,0),D.push(0,0,1),g.push(P/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<o;S++){let P=S+c*f,b=S+c*(f+1),B=S+1+c*(f+1),G=S+1+c*f;x.push(P,b,G),x.push(b,B,G)}this.setIndex(x),this.setAttribute("position",new qt(M,3)),this.setAttribute("normal",new qt(D,3)),this.setAttribute("uv",new qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pl=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function el(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function X0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,o=2*t-i;break;case Nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:a=e,l=2*i-t;break;case Nh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,x=this._weightNext,M=(i-t)/(s-t),D=M*M,g=D*M,f=-p*g+2*p*D-p*M,S=(1+p)*g+(-1.5-2*p)*D+(-.5+p)*M+1,P=(-1-x)*g+(1.5+x)*D+.5*M,b=x*g-x*D;for(let B=0;B!==o;++B)r[B]=f*a[u+B]+S*a[c+B]+P*a[l+B]+b*a[h+B];return r}},xl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*h+a[l+p]*u;return r}},vl=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&X0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,p=h-i,x=h+i;for(let M=0;M!==i;++M){let D=t[h+M];if(D!==t[p+M]||D!==t[x+M]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,p=a*i;for(let x=0;x!==i;++x)t[p+x]=t[h+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=sl;var vs=class extends Kn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ra;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Kn{};_l.prototype.ValueTypeName="color";var yl=class extends Kn{};yl.prototype.ValueTypeName="number";var Ml=class extends Ks{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)qi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends Kn{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Kn{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ra;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Kn{};bl.prototype.ValueTypeName="vector";var Bh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Sl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let x=c[h],M=c[h+1];if(x.global&&(x.lastIndex=0),x.test(u))return M}return null}}},Bd=new Sl,qr=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wl=class extends qr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bh.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=kr("img");function l(){u(),Bh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var qa=class extends qr{constructor(e){super(e)}load(e,t,i,s){let r=new Rn,a=new wl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Xa=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ya=class extends Xa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lh=new Vt,Hf=new de,Gf=new de,kh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Za=class extends Oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends kh{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Tl=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var lu="\\[\\]\\.:\\/",Y0=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",Z0="[^"+lu.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",cu),$0=/(WCOD+)?/.source.replace("WCOD",Z0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Q0=new RegExp("^"+J0+$0+K0+j0+"$"),em=["material","materials","bones","map"],Vh=class{constructor(e,t,i){let s=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(e){let t=Q0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);em.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Vh;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);function hu(n,e,t,i){let s=tm(i);switch(t){case Kh:return n*e;case Qh:return n*e;case eu:return n*e*2;case tu:return n*e/s.components*s.byteLength;case zl:return n*e/s.components*s.byteLength;case nu:return n*e*2/s.components*s.byteLength;case Vl:return n*e*2/s.components*s.byteLength;case jh:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Hl:return n*e*4/s.components*s.byteLength;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Xl:return Math.max(n,16)*Math.max(e,8)/4;case Gl:case ql:return Math.max(n,8)*Math.max(e,8)/2;case Yl:case Zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case to:case hc:case uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case iu:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dc:case pc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(n){switch(n){case Ei:case Zh:return{byteLength:1,components:1};case Yr:case Jh:case Zr:return{byteLength:2,components:1};case Bl:case kl:return{byteLength:2,components:4};case Ms:case Ol:case Ci:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Al}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Al);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nm(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((x,M)=>x.start-M.start);let p=0;for(let x=1;x<h.length;x++){let M=h[p],D=h[x];D.start<=M.start+M.count+1?M.count=Math.max(M.count,D.start+D.count-M.start):(++p,h[p]=D)}h.length=p+1;for(let x=0,M=h.length;x<M;x++){let D=h[x];n.bufferSubData(c,D.start*u.BYTES_PER_ELEMENT,u,D.start,D.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e1=`PhysicalMaterial material;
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
#endif`,t1=`struct PhysicalMaterial {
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
}`,n1=`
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T1=`#ifdef USE_NORMALMAP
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
#endif`,A1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V1=`float getShadowMask() {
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
}`,H1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:am,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:cm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:fm,begin_vertex:dm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:xm,clipping_planes_fragment:vm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:bm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Tm,common:Am,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Rm,displacementmap_vertex:Im,emissivemap_fragment:Pm,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Jm,envmap_vertex:km,fog_vertex:zm,fog_pars_vertex:Vm,fog_fragment:Hm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:qm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:$m,lights_toon_pars_fragment:Km,lights_phong_fragment:jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:e1,lights_physical_pars_fragment:t1,lights_fragment_begin:n1,lights_fragment_maps:i1,lights_fragment_end:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:l1,map_fragment:c1,map_pars_fragment:h1,map_particle_fragment:u1,map_particle_pars_fragment:f1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:x1,morphtarget_pars_vertex:v1,morphtarget_vertex:_1,normal_fragment_begin:y1,normal_fragment_maps:M1,normal_pars_fragment:b1,normal_pars_vertex:S1,normal_vertex:w1,normalmap_pars_fragment:T1,clearcoat_normal_fragment_begin:A1,clearcoat_normal_fragment_maps:E1,clearcoat_pars_fragment:C1,iridescence_pars_fragment:R1,opaque_fragment:I1,packing:P1,premultiplied_alpha_fragment:L1,project_vertex:D1,dithering_fragment:U1,dithering_pars_fragment:N1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:O1,shadowmap_pars_fragment:B1,shadowmap_pars_vertex:k1,shadowmap_vertex:z1,shadowmask_pars_fragment:V1,skinbase_vertex:H1,skinning_pars_vertex:G1,skinning_vertex:W1,skinnormal_vertex:q1,specularmap_fragment:X1,specularmap_pars_fragment:Y1,tonemapping_fragment:Z1,tonemapping_pars_fragment:J1,transmission_fragment:$1,transmission_pars_fragment:K1,uv_pars_fragment:j1,uv_pars_vertex:Q1,uv_vertex:eg,worldpos_vertex:tg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:ag,cube_frag:og,depth_vert:lg,depth_frag:cg,distanceRGBA_vert:hg,distanceRGBA_frag:ug,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:vg,meshlambert_frag:_g,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:bg,meshnormal_frag:Sg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Eg,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Ig,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:Ng},He={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ri={basic:{uniforms:Mn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Mn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new _t(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Mn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Mn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Mn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new _t(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Mn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Mn([He.points,He.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Mn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Mn([He.common,He.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Mn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Mn([He.sprite,He.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Mn([He.common,He.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Mn([He.lights,He.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ri.physical={uniforms:Mn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var gc={r:0,b:0,g:0},nr=new Ti,Fg=new Vt;function Og(n,e,t,i,s,r,a){let o=new _t(0),l=r===!0?0:1,c,u,h=null,p=0,x=null;function M(P){let b=P.isScene===!0?P.background:null;return b&&b.isTexture&&(b=(P.backgroundBlurriness>0?t:e).get(b)),b}function D(P){let b=!1,B=M(P);B===null?f(o,l):B&&B.isColor&&(f(B,1),b=!0);let G=n.xr.getEnvironmentBlendMode();G==="additive"?i.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(P,b){let B=M(b);B&&(B.isCubeTexture||B.mapping===Ja)?(u===void 0&&(u=new It(new Vr(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:tr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(G,X,Y){this.matrixWorld.copyPosition(Y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),nr.copy(b.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(nr)),u.material.toneMapped=At.getTransfer(B.colorSpace)!==Lt,(h!==B||p!==B.version||x!==n.toneMapping)&&(u.material.needsUpdate=!0,h=B,p=B.version,x=n.toneMapping),u.layers.enableAll(),P.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new It(new pn(2,2),new on({name:"BackgroundMaterial",uniforms:tr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=At.getTransfer(B.colorSpace)!==Lt,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(h!==B||p!==B.version||x!==n.toneMapping)&&(c.material.needsUpdate=!0,h=B,p=B.version,x=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function f(P,b){P.getRGB(gc,ou(n)),i.buffers.color.setClear(gc.r,gc.g,gc.b,b,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(P,b=1){o.set(P),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,f(o,l)},render:D,addToRenderList:g,dispose:S}}function Bg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(A,C,I,U,z){let ee=!1,F=h(U,I,C);r!==F&&(r=F,c(r.object)),ee=x(A,U,I,z),ee&&M(A,U,I,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(ee||a)&&(a=!1,b(A,C,I,U),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,C,I){let U=I.wireframe===!0,z=i[A.id];z===void 0&&(z={},i[A.id]=z);let ee=z[C.id];ee===void 0&&(ee={},z[C.id]=ee);let F=ee[U];return F===void 0&&(F=p(l()),ee[U]=F),F}function p(A){let C=[],I=[],U=[];for(let z=0;z<t;z++)C[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:A,attributes:{},index:null}}function x(A,C,I,U){let z=r.attributes,ee=C.attributes,F=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let K=z[W],oe=ee[W];if(oe===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),K===void 0||K.attribute!==oe||oe&&K.data!==oe.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function M(A,C,I,U){let z={},ee=C.attributes,F=0,J=I.getAttributes();for(let W in J)if(J[W].location>=0){let K=ee[W];K===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(K=A.instanceColor));let oe={};oe.attribute=K,K&&K.data&&(oe.data=K.data),z[W]=oe,F++}r.attributes=z,r.attributesNum=F,r.index=U}function D(){let A=r.newAttributes;for(let C=0,I=A.length;C<I;C++)A[C]=0}function g(A){f(A,0)}function f(A,C){let I=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;I[A]=1,U[A]===0&&(n.enableVertexAttribArray(A),U[A]=1),z[A]!==C&&(n.vertexAttribDivisor(A,C),z[A]=C)}function S(){let A=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==A[I]&&(n.disableVertexAttribArray(I),C[I]=0)}function P(A,C,I,U,z,ee,F){F===!0?n.vertexAttribIPointer(A,C,I,z,ee):n.vertexAttribPointer(A,C,I,U,z,ee)}function b(A,C,I,U){D();let z=U.attributes,ee=I.getAttributes(),F=C.defaultAttributeValues;for(let J in ee){let W=ee[J];if(W.location>=0){let Q=z[J];if(Q===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let K=Q.normalized,oe=Q.itemSize,ce=e.get(Q);if(ce===void 0)continue;let ue=ce.buffer,ne=ce.type,re=ce.bytesPerElement,he=ne===n.INT||ne===n.UNSIGNED_INT||Q.gpuType===Ol;if(Q.isInterleavedBufferAttribute){let se=Q.data,ve=se.stride,xe=Q.offset;if(se.isInstancedInterleavedBuffer){for(let _e=0;_e<W.locationSize;_e++)f(W.location+_e,se.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<W.locationSize;_e++)g(W.location+_e);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let _e=0;_e<W.locationSize;_e++)P(W.location+_e,oe/W.locationSize,ne,K,ve*re,(xe+oe/W.locationSize*_e)*re,he)}else{if(Q.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)f(W.location+se,Q.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<W.locationSize;se++)g(W.location+se);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let se=0;se<W.locationSize;se++)P(W.location+se,oe/W.locationSize,ne,K,oe*re,oe/W.locationSize*se*re,he)}}else if(F!==void 0){let K=F[J];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(W.location,K);break;case 3:n.vertexAttrib3fv(W.location,K);break;case 4:n.vertexAttrib4fv(W.location,K);break;default:n.vertexAttrib1fv(W.location,K)}}}}S()}function B(){Y();for(let A in i){let C=i[A];for(let I in C){let U=C[I];for(let z in U)u(U[z].object),delete U[z];delete C[I]}delete i[A]}}function G(A){if(i[A.id]===void 0)return;let C=i[A.id];for(let I in C){let U=C[I];for(let z in U)u(U[z].object),delete U[z];delete C[I]}delete i[A.id]}function X(A){for(let C in i){let I=i[C];if(I[A.id]===void 0)continue;let U=I[A.id];for(let z in U)u(U[z].object),delete U[z];delete I[A.id]}}function Y(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Y,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:G,releaseStatesOfProgram:X,initAttributes:D,enableAttribute:g,disableUnusedAttributes:S}}function kg(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let x=0;for(let M=0;M<h;M++)x+=u[M];t.update(x,i,1)}function l(c,u,h,p){if(h===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<c.length;M++)a(c[M],u[M],p[M]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,h);let M=0;for(let D=0;D<h;D++)M+=u[D]*p[D];t.update(M,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let X=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(X.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(X){return!(X!==jn&&i.convert(X)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(X){let Y=X===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(X!==Ei&&i.convert(X)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&X!==Ci&&!Y)}function l(X){if(X==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";X="mediump"}return X==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=M>0,G=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:x,maxVertexTextures:M,maxTextureSize:D,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:b,vertexTextures:B,maxSamples:G}}function Vg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yi,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let x=h.length!==0||p||i!==0||s;return s=p,i=h.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,x){let M=h.clippingPlanes,D=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!s||M===null||M.length===0||r&&!g)r?u(null):c();else{let S=r?0:i,P=S*4,b=f.clippingState||null;l.value=b,b=u(M,p,P,x);for(let B=0;B!==P;++B)b[B]=t[B];f.clippingState=b,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,x,M){let D=h!==null?h.length:0,g=null;if(D!==0){if(g=l.value,M!==!0||g===null){let f=x+D*4,S=p.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<f)&&(g=new Float32Array(f));for(let P=0,b=x;P!==D;++P,b+=4)a.copy(h[P]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,g}}function Hg(n){let e=new WeakMap;function t(a,o){return o===Ul?a.mapping=js:o===Nl&&(a.mapping=Qs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ul||o===Nl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ul(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $r=4,kd=[.125,.215,.35,.446,.526,.582],rr=20,uu=new Za,zd=new _t,fu=null,du=0,pu=0,mu=!1,sr=(1+Math.sqrt(5))/2,Jr=1/sr,Vd=[new de(-sr,Jr,0),new de(sr,Jr,0),new de(-Jr,0,sr),new de(Jr,0,sr),new de(0,sr,-Jr),new de(0,sr,Jr),new de(-1,1,-1),new de(1,1,-1),new de(-1,1,1),new de(1,1,1)],Gg=new de,_c=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Gg}=r;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Zr,format:jn,colorSpace:Zs,depthBuffer:!1},s=Hd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(r)),this._blurMaterial=qg(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,uu)}_sceneToCubeUV(e,t,i,s,r){let l=new mn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,x=h.toneMapping;h.getClearColor(zd),h.toneMapping=Zi,h.autoClear=!1;let M=new an({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),D=new It(new Vr,M),g=!1,f=e.background;f?f.isColor&&(M.color.copy(f),e.background=null,g=!0):(M.color.copy(zd),g=!0);for(let S=0;S<6;S++){let P=S%3;P===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[S],r.y,r.z)):P===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[S]));let b=this._cubeSize;xc(s,P*b,S>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(D,l),h.render(e,l)}D.geometry.dispose(),D.material.dispose(),h.toneMapping=x,h.autoClear=p,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new It(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;xc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,uu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vd[(s-r-1)%Vd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new It(this._lodPlanes[s],c),p=c.uniforms,x=this._sizeLods[i]-1,M=isFinite(r)?Math.PI/(2*x):2*Math.PI/(2*rr-1),D=r/M,g=isFinite(r)?1+Math.floor(u*D):rr;g>rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rr}`);let f=[],S=0;for(let X=0;X<rr;++X){let Y=X/D,T=Math.exp(-Y*Y/2);f.push(T),X===0?S+=T:X<g&&(S+=2*T)}for(let X=0;X<f.length;X++)f[X]=f[X]/S;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:P}=this;p.dTheta.value=M,p.mipInt.value=P-i;let b=this._sizeLods[s],B=3*b*(s>P-$r?s-P+$r:0),G=4*(this._cubeSize-b);xc(t,B,G,3*b,2*b),l.setRenderTarget(t),l.render(h,uu)}};function Wg(n){let e=[],t=[],i=[],s=n,r=n-$r+1+kd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-$r?l=kd[a-n+$r-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],x=6,M=6,D=3,g=2,f=1,S=new Float32Array(D*M*x),P=new Float32Array(g*M*x),b=new Float32Array(f*M*x);for(let G=0;G<x;G++){let X=G%3*2/3-1,Y=G>2?0:-1,T=[X,Y,0,X+2/3,Y,0,X+2/3,Y+1,0,X,Y,0,X+2/3,Y+1,0,X,Y+1,0];S.set(T,D*M*G),P.set(p,g*M*G);let A=[G,G,G,G,G,G];b.set(A,f*M*G)}let B=new Qt;B.setAttribute("position",new Wt(S,D)),B.setAttribute("uv",new Wt(P,g)),B.setAttribute("faceIndex",new Wt(b,f)),e.push(B),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Hd(n,e,t){let i=new wi(n,e,t);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function qg(n,e,t){let i=new Float32Array(rr),s=new de(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Gd(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Wd(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function Xg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ul||l===Nl,u=l===js||l===Qs;if(c||u){let h=e.get(o),p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new _c(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let x=o.image;return c&&x&&x.height>0||u&&x&&s(x)?(t===null&&(t=new _c(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Yg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&bs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zg(n,e,t,i){let s={},r=new WeakMap;function a(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let M in p.attributes)e.remove(p.attributes[M]);p.removeEventListener("dispose",a),delete s[p.id];let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let x in p)e.update(p[x],n.ARRAY_BUFFER)}function c(h){let p=[],x=h.index,M=h.attributes.position,D=0;if(x!==null){let S=x.array;D=x.version;for(let P=0,b=S.length;P<b;P+=3){let B=S[P+0],G=S[P+1],X=S[P+2];p.push(B,G,G,X,X,B)}}else if(M!==void 0){let S=M.array;D=M.version;for(let P=0,b=S.length/3-1;P<b;P+=3){let B=P+0,G=P+1,X=P+2;p.push(B,G,G,X,X,B)}}else return;let g=new(au(p)?Fa:Na)(p,1);g.version=D;let f=r.get(h);f&&e.remove(f),r.set(h,g)}function u(h){let p=r.get(h);if(p){let x=h.index;x!==null&&p.version<x.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Jg(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,x){n.drawElements(i,x,r,p*a),t.update(x,i,1)}function c(p,x,M){M!==0&&(n.drawElementsInstanced(i,x,r,p*a,M),t.update(x,i,M))}function u(p,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,r,p,0,M);let g=0;for(let f=0;f<M;f++)g+=x[f];t.update(g,i,1)}function h(p,x,M,D){if(M===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/a,x[f],D[f]);else{g.multiDrawElementsInstancedWEBGL(i,x,0,r,p,0,D,0,M);let f=0;for(let S=0;S<M;S++)f+=x[S]*D[S];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $g(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kg(n,e,t){let i=new WeakMap,s=new Xt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(o);if(p===void 0||p.count!==h){let T=function(){X.dispose(),i.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,D=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],P=0;x===!0&&(P=1),M===!0&&(P=2),D===!0&&(P=3);let b=o.attributes.position.count*P,B=1;b>e.maxTextureSize&&(B=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let G=new Float32Array(b*B*4*h),X=new La(G,b,B,h);X.type=Ci,X.needsUpdate=!0;let Y=P*4;for(let A=0;A<h;A++){let C=g[A],I=f[A],U=S[A],z=b*B*4*A;for(let ee=0;ee<C.count;ee++){let F=ee*Y;x===!0&&(s.fromBufferAttribute(C,ee),G[z+F+0]=s.x,G[z+F+1]=s.y,G[z+F+2]=s.z,G[z+F+3]=0),M===!0&&(s.fromBufferAttribute(I,ee),G[z+F+4]=s.x,G[z+F+5]=s.y,G[z+F+6]=s.z,G[z+F+7]=0),D===!0&&(s.fromBufferAttribute(U,ee),G[z+F+8]=s.x,G[z+F+9]=s.y,G[z+F+10]=s.z,G[z+F+11]=U.itemSize===4?s.w:1)}}p={count:h,texture:X,size:new pt(b,B)},i.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let D=0;D<c.length;D++)x+=c[D];let M=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function jg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var cp=new Rn,qd=new Ga(1,1),hp=new La,up=new cl,fp=new Ba,Xd=[],Yd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),$d=new Float32Array(4);function jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mc(n,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function n2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function i2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;$d.set(i),n.uniformMatrix2fv(this.addr,!1,$d),cn(t,i)}}function s2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Jd.set(i),n.uniformMatrix3fv(this.addr,!1,Jd),cn(t,i)}}function r2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Zd.set(i),n.uniformMatrix4fv(this.addr,!1,Zd),cn(t,i)}}function a2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function h2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function d2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function p2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qd.compareFunction=su,r=qd):r=cp,t.setTexture2D(e||r,s)}function m2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||up,s)}function g2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fp,s)}function x2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||hp,s)}function v2(n){switch(n){case 5126:return Qg;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return a2;case 35667:case 35671:return o2;case 35668:case 35672:return l2;case 35669:case 35673:return c2;case 5125:return h2;case 36294:return u2;case 36295:return f2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return x2}}function _2(n,e){n.uniform1fv(this.addr,e)}function y2(n,e){let t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function M2(n,e){let t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function b2(n,e){let t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function S2(n,e){let t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w2(n,e){let t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T2(n,e){let t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A2(n,e){n.uniform1iv(this.addr,e)}function E2(n,e){n.uniform2iv(this.addr,e)}function C2(n,e){n.uniform3iv(this.addr,e)}function R2(n,e){n.uniform4iv(this.addr,e)}function I2(n,e){n.uniform1uiv(this.addr,e)}function P2(n,e){n.uniform2uiv(this.addr,e)}function L2(n,e){n.uniform3uiv(this.addr,e)}function D2(n,e){n.uniform4uiv(this.addr,e)}function U2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||cp,r[a])}function N2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||up,r[a])}function F2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||fp,r[a])}function O2(n,e,t){let i=this.cache,s=e.length,r=Mc(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hp,r[a])}function B2(n){switch(n){case 5126:return _2;case 35664:return y2;case 35665:return M2;case 35666:return b2;case 35674:return S2;case 35675:return w2;case 35676:return T2;case 5124:case 35670:return A2;case 35667:case 35671:return E2;case 35668:case 35672:return C2;case 35669:case 35673:return R2;case 5125:return I2;case 36294:return P2;case 36295:return L2;case 36296:return D2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return F2;case 36289:case 36303:case 36311:case 36292:return O2}}var xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v2(t.type)}},vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B2(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Kd(n,e){n.seq.push(e),n.map[e.id]=e}function k2(n,e,t){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),a=gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kd(t,c===void 0?new xu(o,n,e):new vu(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new _u(o),Kd(t,h)),t=h}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);k2(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function jd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var z2=37297,V2=0;function H2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Qd=new at;function G2(n){At._getMatrix(Qd,At.workingColorSpace,n);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ep(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+H2(n.getShaderSource(e),a)}else return s}function W2(n,e){let t=G2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q2(n,e){let t;switch(e){case dd:t="Linear";break;case pd:t="Reinhard";break;case md:t="Cineon";break;case gd:t="ACESFilmic";break;case vd:t="AgX";break;case _d:t="Neutral";break;case xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new de;function X2(){At.getLuminanceCoefficients(vc);let n=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function Z2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function no(n){return n!==""}function tp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace($2,j2)}var K2=new Map;function j2(n,e){let t=ht[e];if(t===void 0){let i=K2.get(e);if(i!==void 0)t=ht[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var Q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(n){return n.replace(Q2,ex)}function ex(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function tx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function nx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Qs:e="ENVMAP_TYPE_CUBE";break;case Ja:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ix(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function sx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xh:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function rx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ax(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tx(t),c=nx(t),u=ix(t),h=sx(t),p=rx(t),x=Y2(t),M=Z2(r),D=s.createProgram(),g,f,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(no).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(no).join(`
`),f.length>0&&(f+=`
`)):(g=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),f=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?ht.tonemapping_pars_fragment:"",t.toneMapping!==Zi?q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,W2("linearToOutputTexel",t.outputColorSpace),X2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),a=yu(a),a=tp(a,t),a=np(a,t),o=yu(o),o=tp(o,t),o=np(o,t),a=ip(a),o=ip(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let P=S+g+a,b=S+f+o,B=jd(s,s.VERTEX_SHADER,P),G=jd(s,s.FRAGMENT_SHADER,b);s.attachShader(D,B),s.attachShader(D,G),t.index0AttributeName!==void 0?s.bindAttribLocation(D,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(D,0,"position"),s.linkProgram(D);function X(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(D).trim(),U=s.getShaderInfoLog(B).trim(),z=s.getShaderInfoLog(G).trim(),ee=!0,F=!0;if(s.getProgramParameter(D,s.LINK_STATUS)===!1)if(ee=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,D,B,G);else{let J=ep(s,B,"vertex"),W=ep(s,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(D,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+J+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||z==="")&&(F=!1);F&&(C.diagnostics={runnable:ee,programLog:I,vertexShader:{log:U,prefix:g},fragmentShader:{log:z,prefix:f}})}s.deleteShader(B),s.deleteShader(G),Y=new Kr(s,D),T=J2(s,D)}let Y;this.getUniforms=function(){return Y===void 0&&X(this),Y};let T;this.getAttributes=function(){return T===void 0&&X(this),T};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(D,z2)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V2++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=B,this.fragmentShader=G,this}var ox=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bu(e),t.set(e,i)),i}},bu=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function lx(n,e,t,i,s,r,a){let o=new Ua,l=new Mu,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures,x=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,A,C,I,U){let z=I.fog,ee=U.geometry,F=T.isMeshStandardMaterial?I.environment:null,J=(T.isMeshStandardMaterial?t:e).get(T.envMap||F),W=J&&J.mapping===Ja?J.image.height:null,Q=M[T.type];T.precision!==null&&(x=s.getMaxPrecision(T.precision),x!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",x,"instead."));let K=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,oe=K!==void 0?K.length:0,ce=0;ee.morphAttributes.position!==void 0&&(ce=1),ee.morphAttributes.normal!==void 0&&(ce=2),ee.morphAttributes.color!==void 0&&(ce=3);let ue,ne,re,he;if(Q){let wt=Ri[Q];ue=wt.vertexShader,ne=wt.fragmentShader}else ue=T.vertexShader,ne=T.fragmentShader,l.update(T),re=l.getVertexShaderID(T),he=l.getFragmentShaderID(T);let se=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,_e=U.isBatchedMesh===!0,Te=!!T.map,ye=!!T.matcap,Ie=!!J,te=!!T.aoMap,De=!!T.lightMap,Le=!!T.bumpMap,Pe=!!T.normalMap,Ae=!!T.displacementMap,Ze=!!T.emissiveMap,ke=!!T.metalnessMap,Z=!!T.roughnessMap,m=T.anisotropy>0,q=T.clearcoat>0,v=T.dispersion>0,E=T.iridescence>0,d=T.sheen>0,y=T.transmission>0,_=m&&!!T.anisotropyMap,R=q&&!!T.clearcoatMap,H=q&&!!T.clearcoatNormalMap,w=q&&!!T.clearcoatRoughnessMap,L=E&&!!T.iridescenceMap,N=E&&!!T.iridescenceThicknessMap,k=d&&!!T.sheenColorMap,V=d&&!!T.sheenRoughnessMap,ie=!!T.specularMap,j=!!T.specularColorMap,le=!!T.specularIntensityMap,$=y&&!!T.transmissionMap,be=y&&!!T.thicknessMap,pe=!!T.gradientMap,Me=!!T.alphaMap,Oe=T.alphaTest>0,ze=!!T.alphaHash,it=!!T.extensions,Pt=Zi;T.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let Jt={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:ue,fragmentShader:ne,defines:T.defines,customVertexShaderID:re,customFragmentShaderID:he,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:x,batching:_e,batchingColor:_e&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Zs,alphaToCoverage:!!T.alphaToCoverage,map:Te,matcap:ye,envMap:Ie,envMapMode:Ie&&J.mapping,envMapCubeUVHeight:W,aoMap:te,lightMap:De,bumpMap:Le,normalMap:Pe,displacementMap:p&&Ae,emissiveMap:Ze,normalMapObjectSpace:Pe&&T.normalMapType===wd,normalMapTangentSpace:Pe&&T.normalMapType===Sd,metalnessMap:ke,roughnessMap:Z,anisotropy:m,anisotropyMap:_,clearcoat:q,clearcoatMap:R,clearcoatNormalMap:H,clearcoatRoughnessMap:w,dispersion:v,iridescence:E,iridescenceMap:L,iridescenceThicknessMap:N,sheen:d,sheenColorMap:k,sheenRoughnessMap:V,specularMap:ie,specularColorMap:j,specularIntensityMap:le,transmission:y,transmissionMap:$,thicknessMap:be,gradientMap:pe,opaque:T.transparent===!1&&T.blending===qs&&T.alphaToCoverage===!1,alphaMap:Me,alphaTest:Oe,alphaHash:ze,combine:T.combine,mapUv:Te&&D(T.map.channel),aoMapUv:te&&D(T.aoMap.channel),lightMapUv:De&&D(T.lightMap.channel),bumpMapUv:Le&&D(T.bumpMap.channel),normalMapUv:Pe&&D(T.normalMap.channel),displacementMapUv:Ae&&D(T.displacementMap.channel),emissiveMapUv:Ze&&D(T.emissiveMap.channel),metalnessMapUv:ke&&D(T.metalnessMap.channel),roughnessMapUv:Z&&D(T.roughnessMap.channel),anisotropyMapUv:_&&D(T.anisotropyMap.channel),clearcoatMapUv:R&&D(T.clearcoatMap.channel),clearcoatNormalMapUv:H&&D(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:w&&D(T.clearcoatRoughnessMap.channel),iridescenceMapUv:L&&D(T.iridescenceMap.channel),iridescenceThicknessMapUv:N&&D(T.iridescenceThicknessMap.channel),sheenColorMapUv:k&&D(T.sheenColorMap.channel),sheenRoughnessMapUv:V&&D(T.sheenRoughnessMap.channel),specularMapUv:ie&&D(T.specularMap.channel),specularColorMapUv:j&&D(T.specularColorMap.channel),specularIntensityMapUv:le&&D(T.specularIntensityMap.channel),transmissionMapUv:$&&D(T.transmissionMap.channel),thicknessMapUv:be&&D(T.thicknessMap.channel),alphaMapUv:Me&&D(T.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(Pe||m),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!ee.attributes.uv&&(Te||Me),fog:!!z,useFog:T.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ce,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Te&&T.map.isVideoTexture===!0&&At.getTransfer(T.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ze&&T.emissiveMap.isVideoTexture===!0&&At.getTransfer(T.emissiveMap.colorSpace)===Lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Pn,flipSided:T.side===In,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:it&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&T.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function f(T){let A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)A.push(C),A.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(S(A,T),P(A,T),A.push(n.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function S(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function P(T,A){o.disableAll(),A.supportsVertexTextures&&o.enable(0),A.instancing&&o.enable(1),A.instancingColor&&o.enable(2),A.instancingMorph&&o.enable(3),A.matcap&&o.enable(4),A.envMap&&o.enable(5),A.normalMapObjectSpace&&o.enable(6),A.normalMapTangentSpace&&o.enable(7),A.clearcoat&&o.enable(8),A.iridescence&&o.enable(9),A.alphaTest&&o.enable(10),A.vertexColors&&o.enable(11),A.vertexAlphas&&o.enable(12),A.vertexUv1s&&o.enable(13),A.vertexUv2s&&o.enable(14),A.vertexUv3s&&o.enable(15),A.vertexTangents&&o.enable(16),A.anisotropy&&o.enable(17),A.alphaHash&&o.enable(18),A.batching&&o.enable(19),A.dispersion&&o.enable(20),A.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reverseDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){let A=M[T.type],C;if(A){let I=Ri[A];C=mc.clone(I.uniforms)}else C=T.uniforms;return C}function B(T,A){let C;for(let I=0,U=u.length;I<U;I++){let z=u[I];if(z.cacheKey===A){C=z,++C.usedTimes;break}}return C===void 0&&(C=new ax(n,A,T,r),u.push(C)),C}function G(T){if(--T.usedTimes===0){let A=u.indexOf(T);u[A]=u[u.length-1],u.pop(),T.destroy()}}function X(T){l.remove(T)}function Y(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:b,acquireProgram:B,releaseProgram:G,releaseShaderCache:X,programs:u,dispose:Y}}function cx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,p,x,M,D,g){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:x,groupOrder:M,renderOrder:h.renderOrder,z:D,group:g},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=x,f.groupOrder=M,f.renderOrder=h.renderOrder,f.z=D,f.group=g),e++,f}function o(h,p,x,M,D,g){let f=a(h,p,x,M,D,g);x.transmission>0?i.push(f):x.transparent===!0?s.push(f):t.push(f)}function l(h,p,x,M,D,g){let f=a(h,p,x,M,D,g);x.transmission>0?i.unshift(f):x.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||hx),i.length>1&&i.sort(p||rp),s.length>1&&s.sort(p||rp)}function u(){for(let h=e,p=n.length;h<p;h++){let x=n[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ux(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new ap,n.set(i,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function fx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new de,color:new _t};break;case"SpotLight":t={position:new de,direction:new de,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new de,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new de,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new de,halfWidth:new de,halfHeight:new de};break}return n[e.id]=t,t}}}function dx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var px=0;function mx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gx(n){let e=new fx,t=dx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new de);let s=new de,r=new Vt,a=new Vt;function o(c){let u=0,h=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let x=0,M=0,D=0,g=0,f=0,S=0,P=0,b=0,B=0,G=0,X=0;c.sort(mx);for(let T=0,A=c.length;T<A;T++){let C=c[T],I=C.color,U=C.intensity,z=C.distance,ee=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*U,h+=I.g*U,p+=I.b*U;else if(C.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(C.sh.coefficients[F],U);X++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[x]=W,i.directionalShadowMap[x]=ee,i.directionalShadowMatrix[x]=C.shadow.matrix,S++}i.directional[x]=F,x++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(I).multiplyScalar(U),F.distance=z,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,i.spot[D]=F;let J=C.shadow;if(C.map&&(i.spotLightMap[B]=C.map,B++,J.updateMatrices(C),C.castShadow&&G++),i.spotLightMatrix[D]=J.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[D]=W,i.spotShadowMap[D]=ee,b++}D++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(I).multiplyScalar(U),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=F,g++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[M]=W,i.pointShadowMap[M]=ee,i.pointShadowMatrix[M]=C.shadow.matrix,P++}i.point[M]=F,M++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(U),F.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[f]=F,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let Y=i.hash;(Y.directionalLength!==x||Y.pointLength!==M||Y.spotLength!==D||Y.rectAreaLength!==g||Y.hemiLength!==f||Y.numDirectionalShadows!==S||Y.numPointShadows!==P||Y.numSpotShadows!==b||Y.numSpotMaps!==B||Y.numLightProbes!==X)&&(i.directional.length=x,i.spot.length=D,i.rectArea.length=g,i.point.length=M,i.hemi.length=f,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=P,i.pointShadowMap.length=P,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=P,i.spotLightMatrix.length=b+B-G,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=G,i.numLightProbes=X,Y.directionalLength=x,Y.pointLength=M,Y.spotLength=D,Y.rectAreaLength=g,Y.hemiLength=f,Y.numDirectionalShadows=S,Y.numPointShadows=P,Y.numSpotShadows=b,Y.numSpotMaps=B,Y.numLightProbes=X,i.version=px++)}function l(c,u){let h=0,p=0,x=0,M=0,D=0,g=u.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){let P=c[f];if(P.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(P.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),x++}else if(P.isRectAreaLight){let b=i.rectArea[M];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(P.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(P.width*.5,0,0),b.halfHeight.set(0,P.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),M++}else if(P.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(g),p++}else if(P.isHemisphereLight){let b=i.hemi[D];b.direction.setFromMatrixPosition(P.matrixWorld),b.direction.transformDirection(g),D++}}}return{setup:o,setupView:l,state:i}}function op(n){let e=new gx(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function xx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(n),e.set(s,[o])):r>=a.length?(o=new op(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`;function yx(n,e,t){let i=new Wr,s=new pt,r=new pt,a=new Xt,o=new pl({depthPacking:bd}),l=new ml,c={},u=t.maxTextureSize,h={[Hi]:In,[In]:Hi,[Pn]:Pn},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:vx,fragmentShader:_x}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let M=new Qt;M.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new It(M,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let f=this.type;this.render=function(G,X,Y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||G.length===0)return;let T=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Yi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=f!==Ai&&this.type===Ai,z=f===Ai&&this.type!==Ai;for(let ee=0,F=G.length;ee<F;ee++){let J=G[ee],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Q=W.getFrameExtents();if(s.multiply(Q),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,W.mapSize.y=r.y)),W.map===null||U===!0||z===!0){let oe=this.type!==Ai?{minFilter:$n,magFilter:$n}:{};W.map!==null&&W.map.dispose(),W.map=new wi(s.x,s.y,oe),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let K=W.getViewportCount();for(let oe=0;oe<K;oe++){let ce=W.getViewport(oe);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),I.viewport(a),W.updateMatrices(J,oe),i=W.getFrustum(),b(X,Y,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Ai&&S(W,Y),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(T,A,C)};function S(G,X){let Y=e.update(D);p.defines.VSM_SAMPLES!==G.blurSamples&&(p.defines.VSM_SAMPLES=G.blurSamples,x.defines.VSM_SAMPLES=G.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new wi(s.x,s.y)),p.uniforms.shadow_pass.value=G.map.texture,p.uniforms.resolution.value=G.mapSize,p.uniforms.radius.value=G.radius,n.setRenderTarget(G.mapPass),n.clear(),n.renderBufferDirect(X,null,Y,p,D,null),x.uniforms.shadow_pass.value=G.mapPass.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,n.setRenderTarget(G.map),n.clear(),n.renderBufferDirect(X,null,Y,x,D,null)}function P(G,X,Y,T){let A=null,C=Y.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(C!==void 0)A=C;else if(A=Y.isPointLight===!0?l:o,n.localClippingEnabled&&X.clipShadows===!0&&Array.isArray(X.clippingPlanes)&&X.clippingPlanes.length!==0||X.displacementMap&&X.displacementScale!==0||X.alphaMap&&X.alphaTest>0||X.map&&X.alphaTest>0){let I=A.uuid,U=X.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let ee=z[U];ee===void 0&&(ee=A.clone(),z[U]=ee,X.addEventListener("dispose",B)),A=ee}if(A.visible=X.visible,A.wireframe=X.wireframe,T===Ai?A.side=X.shadowSide!==null?X.shadowSide:X.side:A.side=X.shadowSide!==null?X.shadowSide:h[X.side],A.alphaMap=X.alphaMap,A.alphaTest=X.alphaTest,A.map=X.map,A.clipShadows=X.clipShadows,A.clippingPlanes=X.clippingPlanes,A.clipIntersection=X.clipIntersection,A.displacementMap=X.displacementMap,A.displacementScale=X.displacementScale,A.displacementBias=X.displacementBias,A.wireframeLinewidth=X.wireframeLinewidth,A.linewidth=X.linewidth,Y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=Y}return A}function b(G,X,Y,T,A){if(G.visible===!1)return;if(G.layers.test(X.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&A===Ai)&&(!G.frustumCulled||i.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,G.matrixWorld);let U=e.update(G),z=G.material;if(Array.isArray(z)){let ee=U.groups;for(let F=0,J=ee.length;F<J;F++){let W=ee[F],Q=z[W.materialIndex];if(Q&&Q.visible){let K=P(G,Q,T,A);G.onBeforeShadow(n,G,X,Y,U,K,W),n.renderBufferDirect(Y,null,U,K,G,W),G.onAfterShadow(n,G,X,Y,U,K,W)}}}else if(z.visible){let ee=P(G,z,T,A);G.onBeforeShadow(n,G,X,Y,U,ee,null),n.renderBufferDirect(Y,null,U,ee,G,null),G.onAfterShadow(n,G,X,Y,U,ee,null)}}let I=G.children;for(let U=0,z=I.length;U<z;U++)b(I[U],X,Y,T,A)}function B(G){G.target.removeEventListener("dispose",B);for(let Y in c){let T=c[Y],A=G.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}var Mx={[El]:Cl,[Rl]:Ll,[Il]:Dl,[Xs]:Pl,[Cl]:El,[Ll]:Rl,[Dl]:Il,[Pl]:Xs};function bx(n,e){function t(){let $=!1,be=new Xt,pe=null,Me=new Xt(0,0,0,0);return{setMask:function(Oe){pe!==Oe&&!$&&(n.colorMask(Oe,Oe,Oe,Oe),pe=Oe)},setLocked:function(Oe){$=Oe},setClear:function(Oe,ze,it,Pt,Jt){Jt===!0&&(Oe*=Pt,ze*=Pt,it*=Pt),be.set(Oe,ze,it,Pt),Me.equals(be)===!1&&(n.clearColor(Oe,ze,it,Pt),Me.copy(be))},reset:function(){$=!1,pe=null,Me.set(-1,0,0,0)}}}function i(){let $=!1,be=!1,pe=null,Me=null,Oe=null;return{setReversed:function(ze){if(be!==ze){let it=e.get("EXT_clip_control");be?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Pt=Oe;Oe=null,this.setClear(Pt)}be=ze},getReversed:function(){return be},setTest:function(ze){ze?se(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(ze){pe!==ze&&!$&&(n.depthMask(ze),pe=ze)},setFunc:function(ze){if(be&&(ze=Mx[ze]),Me!==ze){switch(ze){case El:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=ze}},setLocked:function(ze){$=ze},setClear:function(ze){Oe!==ze&&(be&&(ze=1-ze),n.clearDepth(ze),Oe=ze)},reset:function(){$=!1,pe=null,Me=null,Oe=null,be=!1}}}function s(){let $=!1,be=null,pe=null,Me=null,Oe=null,ze=null,it=null,Pt=null,Jt=null;return{setTest:function(wt){$||(wt?se(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function(wt){be!==wt&&!$&&(n.stencilMask(wt),be=wt)},setFunc:function(wt,Dn,ri){(pe!==wt||Me!==Dn||Oe!==ri)&&(n.stencilFunc(wt,Dn,ri),pe=wt,Me=Dn,Oe=ri)},setOp:function(wt,Dn,ri){(ze!==wt||it!==Dn||Pt!==ri)&&(n.stencilOp(wt,Dn,ri),ze=wt,it=Dn,Pt=ri)},setLocked:function(wt){$=wt},setClear:function(wt){Jt!==wt&&(n.clearStencil(wt),Jt=wt)},reset:function(){$=!1,be=null,pe=null,Me=null,Oe=null,ze=null,it=null,Pt=null,Jt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},p=new WeakMap,x=[],M=null,D=!1,g=null,f=null,S=null,P=null,b=null,B=null,G=null,X=new _t(0,0,0),Y=0,T=!1,A=null,C=null,I=null,U=null,z=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=J>=2);let Q=null,K={},oe=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),ue=new Xt().fromArray(oe),ne=new Xt().fromArray(ce);function re($,be,pe,Me){let Oe=new Uint8Array(4),ze=n.createTexture();n.bindTexture($,ze),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<pe;it++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(be+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return ze}let he={};he[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Xs),Le(!1),Pe(Hh),se(n.CULL_FACE),te(Yi);function se($){u[$]!==!0&&(n.enable($),u[$]=!0)}function ve($){u[$]!==!1&&(n.disable($),u[$]=!1)}function xe($,be){return h[$]!==be?(n.bindFramebuffer($,be),h[$]=be,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=be),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=be),!0):!1}function _e($,be){let pe=x,Me=!1;if($){pe=p.get(be),pe===void 0&&(pe=[],p.set(be,pe));let Oe=$.textures;if(pe.length!==Oe.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let ze=0,it=Oe.length;ze<it;ze++)pe[ze]=n.COLOR_ATTACHMENT0+ze;pe.length=Oe.length,Me=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(pe)}function Te($){return M!==$?(n.useProgram($),M=$,!0):!1}let ye={[gs]:n.FUNC_ADD,[Zf]:n.FUNC_SUBTRACT,[Jf]:n.FUNC_REVERSE_SUBTRACT};ye[$f]=n.MIN,ye[Kf]=n.MAX;let Ie={[jf]:n.ZERO,[Qf]:n.ONE,[ed]:n.SRC_COLOR,[nl]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[nd]:n.DST_ALPHA,[td]:n.ONE_MINUS_SRC_COLOR,[il]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[id]:n.ONE_MINUS_DST_ALPHA,[od]:n.CONSTANT_COLOR,[ld]:n.ONE_MINUS_CONSTANT_COLOR,[cd]:n.CONSTANT_ALPHA,[hd]:n.ONE_MINUS_CONSTANT_ALPHA};function te($,be,pe,Me,Oe,ze,it,Pt,Jt,wt){if($===Yi){D===!0&&(ve(n.BLEND),D=!1);return}if(D===!1&&(se(n.BLEND),D=!0),$!==Yf){if($!==g||wt!==T){if((f!==gs||b!==gs)&&(n.blendEquation(n.FUNC_ADD),f=gs,b=gs),wt)switch($){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}S=null,P=null,B=null,G=null,X.set(0,0,0),Y=0,g=$,T=wt}return}Oe=Oe||be,ze=ze||pe,it=it||Me,(be!==f||Oe!==b)&&(n.blendEquationSeparate(ye[be],ye[Oe]),f=be,b=Oe),(pe!==S||Me!==P||ze!==B||it!==G)&&(n.blendFuncSeparate(Ie[pe],Ie[Me],Ie[ze],Ie[it]),S=pe,P=Me,B=ze,G=it),(Pt.equals(X)===!1||Jt!==Y)&&(n.blendColor(Pt.r,Pt.g,Pt.b,Jt),X.copy(Pt),Y=Jt),g=$,T=!1}function De($,be){$.side===Pn?ve(n.CULL_FACE):se(n.CULL_FACE);let pe=$.side===In;be&&(pe=!pe),Le(pe),$.blending===qs&&$.transparent===!1?te(Yi):te($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let Me=$.stencilWrite;o.setTest(Me),Me&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Ze($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le($){A!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),A=$)}function Pe($){$!==Wf?(se(n.CULL_FACE),$!==C&&($===Hh?n.cullFace(n.BACK):$===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),C=$}function Ae($){$!==I&&(F&&n.lineWidth($),I=$)}function Ze($,be,pe){$?(se(n.POLYGON_OFFSET_FILL),(U!==be||z!==pe)&&(n.polygonOffset(be,pe),U=be,z=pe)):ve(n.POLYGON_OFFSET_FILL)}function ke($){$?se(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function Z($){$===void 0&&($=n.TEXTURE0+ee-1),Q!==$&&(n.activeTexture($),Q=$)}function m($,be,pe){pe===void 0&&(Q===null?pe=n.TEXTURE0+ee-1:pe=Q);let Me=K[pe];Me===void 0&&(Me={type:void 0,texture:void 0},K[pe]=Me),(Me.type!==$||Me.texture!==be)&&(Q!==pe&&(n.activeTexture(pe),Q=pe),n.bindTexture($,be||he[$]),Me.type=$,Me.texture=be)}function q(){let $=K[Q];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function E(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function d(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function y(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function R(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function H(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function w(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function L(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function N(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function k($){ue.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),ue.copy($))}function V($){ne.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),ne.copy($))}function ie($,be){let pe=c.get(be);pe===void 0&&(pe=new WeakMap,c.set(be,pe));let Me=pe.get($);Me===void 0&&(Me=n.getUniformBlockIndex(be,$.name),pe.set($,Me))}function j($,be){let Me=c.get(be).get($);l.get(be)!==Me&&(n.uniformBlockBinding(be,Me,$.__bindingPointIndex),l.set(be,Me))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,K={},h={},p=new WeakMap,x=[],M=null,D=!1,g=null,f=null,S=null,P=null,b=null,B=null,G=null,X=new _t(0,0,0),Y=0,T=!1,A=null,C=null,I=null,U=null,z=null,ue.set(0,0,n.canvas.width,n.canvas.height),ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:ve,bindFramebuffer:xe,drawBuffers:_e,useProgram:Te,setBlending:te,setMaterial:De,setFlipSided:Le,setCullFace:Pe,setLineWidth:Ae,setPolygonOffset:Ze,setScissorTest:ke,activeTexture:Z,bindTexture:m,unbindTexture:q,compressedTexImage2D:v,compressedTexImage3D:E,texImage2D:L,texImage3D:N,updateUBOMapping:ie,uniformBlockBinding:j,texStorage2D:H,texStorage3D:w,texSubImage2D:d,texSubImage3D:y,compressedTexSubImage2D:_,compressedTexSubImage3D:R,scissor:k,viewport:V,reset:le}}function Sx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,h,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(Z,m){return x?new OffscreenCanvas(Z,m):kr("canvas")}function D(Z,m,q){let v=1,E=ke(Z);if((E.width>q||E.height>q)&&(v=q/Math.max(E.width,E.height)),v<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let d=Math.floor(v*E.width),y=Math.floor(v*E.height);h===void 0&&(h=M(d,y));let _=m?M(d,y):h;return _.width=d,_.height=y,_.getContext("2d").drawImage(Z,0,0,d,y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+d+"x"+y+")."),_}else return"data"in Z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),Z;return Z}function g(Z){return Z.generateMipmaps}function f(Z){n.generateMipmap(Z)}function S(Z){return Z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?n.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(Z,m,q,v,E=!1){if(Z!==null){if(n[Z]!==void 0)return n[Z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let d=m;if(m===n.RED&&(q===n.FLOAT&&(d=n.R32F),q===n.HALF_FLOAT&&(d=n.R16F),q===n.UNSIGNED_BYTE&&(d=n.R8)),m===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(d=n.R8UI),q===n.UNSIGNED_SHORT&&(d=n.R16UI),q===n.UNSIGNED_INT&&(d=n.R32UI),q===n.BYTE&&(d=n.R8I),q===n.SHORT&&(d=n.R16I),q===n.INT&&(d=n.R32I)),m===n.RG&&(q===n.FLOAT&&(d=n.RG32F),q===n.HALF_FLOAT&&(d=n.RG16F),q===n.UNSIGNED_BYTE&&(d=n.RG8)),m===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(d=n.RG8UI),q===n.UNSIGNED_SHORT&&(d=n.RG16UI),q===n.UNSIGNED_INT&&(d=n.RG32UI),q===n.BYTE&&(d=n.RG8I),q===n.SHORT&&(d=n.RG16I),q===n.INT&&(d=n.RG32I)),m===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(d=n.RGB8UI),q===n.UNSIGNED_SHORT&&(d=n.RGB16UI),q===n.UNSIGNED_INT&&(d=n.RGB32UI),q===n.BYTE&&(d=n.RGB8I),q===n.SHORT&&(d=n.RGB16I),q===n.INT&&(d=n.RGB32I)),m===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(d=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(d=n.RGBA16UI),q===n.UNSIGNED_INT&&(d=n.RGBA32UI),q===n.BYTE&&(d=n.RGBA8I),q===n.SHORT&&(d=n.RGBA16I),q===n.INT&&(d=n.RGBA32I)),m===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(d=n.RGB9_E5),m===n.RGBA){let y=E?Ia:At.getTransfer(v);q===n.FLOAT&&(d=n.RGBA32F),q===n.HALF_FLOAT&&(d=n.RGBA16F),q===n.UNSIGNED_BYTE&&(d=y===Lt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(d=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(d=n.RGB5_A1)}return(d===n.R16F||d===n.R32F||d===n.RG16F||d===n.RG32F||d===n.RGBA16F||d===n.RGBA32F)&&e.get("EXT_color_buffer_float"),d}function b(Z,m){let q;return Z?m===null||m===Ms||m===er?q=n.DEPTH24_STENCIL8:m===Ci?q=n.DEPTH32F_STENCIL8:m===Yr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Ms||m===er?q=n.DEPTH_COMPONENT24:m===Ci?q=n.DEPTH_COMPONENT32F:m===Yr&&(q=n.DEPTH_COMPONENT16),q}function B(Z,m){return g(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==$n&&Z.minFilter!==hi?Math.log2(Math.max(m.width,m.height))+1:Z.mipmaps!==void 0&&Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?m.mipmaps.length:1}function G(Z){let m=Z.target;m.removeEventListener("dispose",G),Y(m),m.isVideoTexture&&u.delete(m)}function X(Z){let m=Z.target;m.removeEventListener("dispose",X),A(m)}function Y(Z){let m=i.get(Z);if(m.__webglInit===void 0)return;let q=Z.source,v=p.get(q);if(v){let E=v[m.__cacheKey];E.usedTimes--,E.usedTimes===0&&T(Z),Object.keys(v).length===0&&p.delete(q)}i.remove(Z)}function T(Z){let m=i.get(Z);n.deleteTexture(m.__webglTexture);let q=Z.source,v=p.get(q);delete v[m.__cacheKey],a.memory.textures--}function A(Z){let m=i.get(Z);if(Z.depthTexture&&(Z.depthTexture.dispose(),i.remove(Z.depthTexture)),Z.isWebGLCubeRenderTarget)for(let v=0;v<6;v++){if(Array.isArray(m.__webglFramebuffer[v]))for(let E=0;E<m.__webglFramebuffer[v].length;E++)n.deleteFramebuffer(m.__webglFramebuffer[v][E]);else n.deleteFramebuffer(m.__webglFramebuffer[v]);m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer[v])}else{if(Array.isArray(m.__webglFramebuffer))for(let v=0;v<m.__webglFramebuffer.length;v++)n.deleteFramebuffer(m.__webglFramebuffer[v]);else n.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&n.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let v=0;v<m.__webglColorRenderbuffer.length;v++)m.__webglColorRenderbuffer[v]&&n.deleteRenderbuffer(m.__webglColorRenderbuffer[v]);m.__webglDepthRenderbuffer&&n.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let q=Z.textures;for(let v=0,E=q.length;v<E;v++){let d=i.get(q[v]);d.__webglTexture&&(n.deleteTexture(d.__webglTexture),a.memory.textures--),i.remove(q[v])}i.remove(Z)}let C=0;function I(){C=0}function U(){let Z=C;return Z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Z+" texture units while this GPU supports only "+s.maxTextures),C+=1,Z}function z(Z){let m=[];return m.push(Z.wrapS),m.push(Z.wrapT),m.push(Z.wrapR||0),m.push(Z.magFilter),m.push(Z.minFilter),m.push(Z.anisotropy),m.push(Z.internalFormat),m.push(Z.format),m.push(Z.type),m.push(Z.generateMipmaps),m.push(Z.premultiplyAlpha),m.push(Z.flipY),m.push(Z.unpackAlignment),m.push(Z.colorSpace),m.join()}function ee(Z,m){let q=i.get(Z);if(Z.isVideoTexture&&Ae(Z),Z.isRenderTargetTexture===!1&&Z.version>0&&q.__version!==Z.version){let v=Z.image;if(v===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(v.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(q,Z,m);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+m)}function F(Z,m){let q=i.get(Z);if(Z.version>0&&q.__version!==Z.version){ne(q,Z,m);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+m)}function J(Z,m){let q=i.get(Z);if(Z.version>0&&q.__version!==Z.version){ne(q,Z,m);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+m)}function W(Z,m){let q=i.get(Z);if(Z.version>0&&q.__version!==Z.version){re(q,Z,m);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+m)}let Q={[Gi]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Br]:n.MIRRORED_REPEAT},K={[$n]:n.NEAREST,[yd]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[hi]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},oe={[Td]:n.NEVER,[Pd]:n.ALWAYS,[Ad]:n.LESS,[su]:n.LEQUAL,[Ed]:n.EQUAL,[Id]:n.GEQUAL,[Cd]:n.GREATER,[Rd]:n.NOTEQUAL};function ce(Z,m){if(m.type===Ci&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===hi||m.magFilter===Fl||m.magFilter===$a||m.magFilter===ys||m.minFilter===hi||m.minFilter===Fl||m.minFilter===$a||m.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(Z,n.TEXTURE_WRAP_S,Q[m.wrapS]),n.texParameteri(Z,n.TEXTURE_WRAP_T,Q[m.wrapT]),(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Z,n.TEXTURE_WRAP_R,Q[m.wrapR]),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,K[m.magFilter]),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,K[m.minFilter]),m.compareFunction&&(n.texParameteri(Z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Z,n.TEXTURE_COMPARE_FUNC,oe[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===$n||m.minFilter!==$a&&m.minFilter!==ys||m.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(Z,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function ue(Z,m){let q=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,m.addEventListener("dispose",G));let v=m.source,E=p.get(v);E===void 0&&(E={},p.set(v,E));let d=z(m);if(d!==Z.__cacheKey){E[d]===void 0&&(E[d]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),E[d].usedTimes++;let y=E[Z.__cacheKey];y!==void 0&&(E[Z.__cacheKey].usedTimes--,y.usedTimes===0&&T(m)),Z.__cacheKey=d,Z.__webglTexture=E[d].texture}return q}function ne(Z,m,q){let v=n.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(v=n.TEXTURE_2D_ARRAY),m.isData3DTexture&&(v=n.TEXTURE_3D);let E=ue(Z,m),d=m.source;t.bindTexture(v,Z.__webglTexture,n.TEXTURE0+q);let y=i.get(d);if(d.version!==y.__version||E===!0){t.activeTexture(n.TEXTURE0+q);let _=At.getPrimaries(At.workingColorSpace),R=m.colorSpace===ui?null:At.getPrimaries(m.colorSpace),H=m.colorSpace===ui||_===R?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let w=D(m.image,!1,s.maxTextureSize);w=Ze(m,w);let L=r.convert(m.format,m.colorSpace),N=r.convert(m.type),k=P(m.internalFormat,L,N,m.colorSpace,m.isVideoTexture);ce(v,m);let V,ie=m.mipmaps,j=m.isVideoTexture!==!0,le=y.__version===void 0||E===!0,$=d.dataReady,be=B(m,w);if(m.isDepthTexture)k=b(m.format===Ys,m.type),le&&(j?t.texStorage2D(n.TEXTURE_2D,1,k,w.width,w.height):t.texImage2D(n.TEXTURE_2D,0,k,w.width,w.height,0,L,N,null));else if(m.isDataTexture)if(ie.length>0){j&&le&&t.texStorage2D(n.TEXTURE_2D,be,k,ie[0].width,ie[0].height);for(let pe=0,Me=ie.length;pe<Me;pe++)V=ie[pe],j?$&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,V.width,V.height,L,N,V.data):t.texImage2D(n.TEXTURE_2D,pe,k,V.width,V.height,0,L,N,V.data);m.generateMipmaps=!1}else j?(le&&t.texStorage2D(n.TEXTURE_2D,be,k,w.width,w.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,L,N,w.data)):t.texImage2D(n.TEXTURE_2D,0,k,w.width,w.height,0,L,N,w.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){j&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,k,ie[0].width,ie[0].height,w.depth);for(let pe=0,Me=ie.length;pe<Me;pe++)if(V=ie[pe],m.format!==jn)if(L!==null)if(j){if($)if(m.layerUpdates.size>0){let Oe=hu(V.width,V.height,m.format,m.type);for(let ze of m.layerUpdates){let it=V.data.subarray(ze*Oe/V.data.BYTES_PER_ELEMENT,(ze+1)*Oe/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,ze,V.width,V.height,1,L,it)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,V.width,V.height,w.depth,L,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,k,V.width,V.height,w.depth,0,V.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,V.width,V.height,w.depth,L,N,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,k,V.width,V.height,w.depth,0,L,N,V.data)}else{j&&le&&t.texStorage2D(n.TEXTURE_2D,be,k,ie[0].width,ie[0].height);for(let pe=0,Me=ie.length;pe<Me;pe++)V=ie[pe],m.format!==jn?L!==null?j?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,V.width,V.height,L,V.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,k,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?$&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,V.width,V.height,L,N,V.data):t.texImage2D(n.TEXTURE_2D,pe,k,V.width,V.height,0,L,N,V.data)}else if(m.isDataArrayTexture)if(j){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,k,w.width,w.height,w.depth),$)if(m.layerUpdates.size>0){let pe=hu(w.width,w.height,m.format,m.type);for(let Me of m.layerUpdates){let Oe=w.data.subarray(Me*pe/w.data.BYTES_PER_ELEMENT,(Me+1)*pe/w.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,w.width,w.height,1,L,N,Oe)}m.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,w.width,w.height,w.depth,L,N,w.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,w.width,w.height,w.depth,0,L,N,w.data);else if(m.isData3DTexture)j?(le&&t.texStorage3D(n.TEXTURE_3D,be,k,w.width,w.height,w.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,w.width,w.height,w.depth,L,N,w.data)):t.texImage3D(n.TEXTURE_3D,0,k,w.width,w.height,w.depth,0,L,N,w.data);else if(m.isFramebufferTexture){if(le)if(j)t.texStorage2D(n.TEXTURE_2D,be,k,w.width,w.height);else{let pe=w.width,Me=w.height;for(let Oe=0;Oe<be;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,k,pe,Me,0,L,N,null),pe>>=1,Me>>=1}}else if(ie.length>0){if(j&&le){let pe=ke(ie[0]);t.texStorage2D(n.TEXTURE_2D,be,k,pe.width,pe.height)}for(let pe=0,Me=ie.length;pe<Me;pe++)V=ie[pe],j?$&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,L,N,V):t.texImage2D(n.TEXTURE_2D,pe,k,L,N,V);m.generateMipmaps=!1}else if(j){if(le){let pe=ke(w);t.texStorage2D(n.TEXTURE_2D,be,k,pe.width,pe.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,L,N,w)}else t.texImage2D(n.TEXTURE_2D,0,k,L,N,w);g(m)&&f(v),y.__version=d.version,m.onUpdate&&m.onUpdate(m)}Z.__version=m.version}function re(Z,m,q){if(m.image.length!==6)return;let v=ue(Z,m),E=m.source;t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+q);let d=i.get(E);if(E.version!==d.__version||v===!0){t.activeTexture(n.TEXTURE0+q);let y=At.getPrimaries(At.workingColorSpace),_=m.colorSpace===ui?null:At.getPrimaries(m.colorSpace),R=m.colorSpace===ui||y===_?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let H=m.isCompressedTexture||m.image[0].isCompressedTexture,w=m.image[0]&&m.image[0].isDataTexture,L=[];for(let Me=0;Me<6;Me++)!H&&!w?L[Me]=D(m.image[Me],!0,s.maxCubemapSize):L[Me]=w?m.image[Me].image:m.image[Me],L[Me]=Ze(m,L[Me]);let N=L[0],k=r.convert(m.format,m.colorSpace),V=r.convert(m.type),ie=P(m.internalFormat,k,V,m.colorSpace),j=m.isVideoTexture!==!0,le=d.__version===void 0||v===!0,$=E.dataReady,be=B(m,N);ce(n.TEXTURE_CUBE_MAP,m);let pe;if(H){j&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,ie,N.width,N.height);for(let Me=0;Me<6;Me++){pe=L[Me].mipmaps;for(let Oe=0;Oe<pe.length;Oe++){let ze=pe[Oe];m.format!==jn?k!==null?j?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,0,0,ze.width,ze.height,k,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,ie,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,0,0,ze.width,ze.height,k,V,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe,ie,ze.width,ze.height,0,k,V,ze.data)}}}else{if(pe=m.mipmaps,j&&le){pe.length>0&&be++;let Me=ke(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,ie,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(w){j?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,L[Me].width,L[Me].height,k,V,L[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ie,L[Me].width,L[Me].height,0,k,V,L[Me].data);for(let Oe=0;Oe<pe.length;Oe++){let it=pe[Oe].image[Me].image;j?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,0,0,it.width,it.height,k,V,it.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,ie,it.width,it.height,0,k,V,it.data)}}else{j?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,k,V,L[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ie,k,V,L[Me]);for(let Oe=0;Oe<pe.length;Oe++){let ze=pe[Oe];j?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,0,0,k,V,ze.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Oe+1,ie,k,V,ze.image[Me])}}}g(m)&&f(n.TEXTURE_CUBE_MAP),d.__version=E.version,m.onUpdate&&m.onUpdate(m)}Z.__version=m.version}function he(Z,m,q,v,E,d){let y=r.convert(q.format,q.colorSpace),_=r.convert(q.type),R=P(q.internalFormat,y,_,q.colorSpace),H=i.get(m),w=i.get(q);if(w.__renderTarget=m,!H.__hasExternalTextures){let L=Math.max(1,m.width>>d),N=Math.max(1,m.height>>d);E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?t.texImage3D(E,d,R,L,N,m.depth,0,y,_,null):t.texImage2D(E,d,R,L,N,0,y,_,null)}t.bindFramebuffer(n.FRAMEBUFFER,Z),Pe(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,v,E,w.__webglTexture,0,Le(m)):(E===n.TEXTURE_2D||E>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,v,E,w.__webglTexture,d),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(Z,m,q){if(n.bindRenderbuffer(n.RENDERBUFFER,Z),m.depthBuffer){let v=m.depthTexture,E=v&&v.isDepthTexture?v.type:null,d=b(m.stencilBuffer,E),y=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=Le(m);Pe(m)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_,d,m.width,m.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,_,d,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,d,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,y,n.RENDERBUFFER,Z)}else{let v=m.textures;for(let E=0;E<v.length;E++){let d=v[E],y=r.convert(d.format,d.colorSpace),_=r.convert(d.type),R=P(d.internalFormat,y,_,d.colorSpace),H=Le(m);q&&Pe(m)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,H,R,m.width,m.height):Pe(m)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,H,R,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,R,m.width,m.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(Z,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,Z),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let v=i.get(m.depthTexture);v.__renderTarget=m,(!v.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),ee(m.depthTexture,0);let E=v.__webglTexture,d=Le(m);if(m.depthTexture.format===Ws)Pe(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,E,0);else if(m.depthTexture.format===Ys)Pe(m)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,E,0);else throw new Error("Unknown depthTexture format")}function xe(Z){let m=i.get(Z),q=Z.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==Z.depthTexture){let v=Z.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),v){let E=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,v.removeEventListener("dispose",E)};v.addEventListener("dispose",E),m.__depthDisposeCallback=E}m.__boundDepthTexture=v}if(Z.depthTexture&&!m.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");ve(m.__webglFramebuffer,Z)}else if(q){m.__webglDepthbuffer=[];for(let v=0;v<6;v++)if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[v]),m.__webglDepthbuffer[v]===void 0)m.__webglDepthbuffer[v]=n.createRenderbuffer(),se(m.__webglDepthbuffer[v],Z,!1);else{let E=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,d=m.__webglDepthbuffer[v];n.bindRenderbuffer(n.RENDERBUFFER,d),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,d)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=n.createRenderbuffer(),se(m.__webglDepthbuffer,Z,!1);else{let v=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=m.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,E),n.framebufferRenderbuffer(n.FRAMEBUFFER,v,n.RENDERBUFFER,E)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(Z,m,q){let v=i.get(Z);m!==void 0&&he(v.__webglFramebuffer,Z,Z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&xe(Z)}function Te(Z){let m=Z.texture,q=i.get(Z),v=i.get(m);Z.addEventListener("dispose",X);let E=Z.textures,d=Z.isWebGLCubeRenderTarget===!0,y=E.length>1;if(y||(v.__webglTexture===void 0&&(v.__webglTexture=n.createTexture()),v.__version=m.version,a.memory.textures++),d){q.__webglFramebuffer=[];for(let _=0;_<6;_++)if(m.mipmaps&&m.mipmaps.length>0){q.__webglFramebuffer[_]=[];for(let R=0;R<m.mipmaps.length;R++)q.__webglFramebuffer[_][R]=n.createFramebuffer()}else q.__webglFramebuffer[_]=n.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){q.__webglFramebuffer=[];for(let _=0;_<m.mipmaps.length;_++)q.__webglFramebuffer[_]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(y)for(let _=0,R=E.length;_<R;_++){let H=i.get(E[_]);H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture(),a.memory.textures++)}if(Z.samples>0&&Pe(Z)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _=0;_<E.length;_++){let R=E[_];q.__webglColorRenderbuffer[_]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[_]);let H=r.convert(R.format,R.colorSpace),w=r.convert(R.type),L=P(R.internalFormat,H,w,R.colorSpace,Z.isXRRenderTarget===!0),N=Le(Z);n.renderbufferStorageMultisample(n.RENDERBUFFER,N,L,Z.width,Z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_,n.RENDERBUFFER,q.__webglColorRenderbuffer[_])}n.bindRenderbuffer(n.RENDERBUFFER,null),Z.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),se(q.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(d){t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture),ce(n.TEXTURE_CUBE_MAP,m);for(let _=0;_<6;_++)if(m.mipmaps&&m.mipmaps.length>0)for(let R=0;R<m.mipmaps.length;R++)he(q.__webglFramebuffer[_][R],Z,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_,R);else he(q.__webglFramebuffer[_],Z,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_,0);g(m)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(y){for(let _=0,R=E.length;_<R;_++){let H=E[_],w=i.get(H);t.bindTexture(n.TEXTURE_2D,w.__webglTexture),ce(n.TEXTURE_2D,H),he(q.__webglFramebuffer,Z,H,n.COLOR_ATTACHMENT0+_,n.TEXTURE_2D,0),g(H)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let _=n.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(_=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_,v.__webglTexture),ce(_,m),m.mipmaps&&m.mipmaps.length>0)for(let R=0;R<m.mipmaps.length;R++)he(q.__webglFramebuffer[R],Z,m,n.COLOR_ATTACHMENT0,_,R);else he(q.__webglFramebuffer,Z,m,n.COLOR_ATTACHMENT0,_,0);g(m)&&f(_),t.unbindTexture()}Z.depthBuffer&&xe(Z)}function ye(Z){let m=Z.textures;for(let q=0,v=m.length;q<v;q++){let E=m[q];if(g(E)){let d=S(Z),y=i.get(E).__webglTexture;t.bindTexture(d,y),f(d),t.unbindTexture()}}}let Ie=[],te=[];function De(Z){if(Z.samples>0){if(Pe(Z)===!1){let m=Z.textures,q=Z.width,v=Z.height,E=n.COLOR_BUFFER_BIT,d=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,y=i.get(Z),_=m.length>1;if(_)for(let R=0;R<m.length;R++)t.bindFramebuffer(n.FRAMEBUFFER,y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,y.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,y.__webglFramebuffer);for(let R=0;R<m.length;R++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(E|=n.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(E|=n.STENCIL_BUFFER_BIT)),_){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,y.__webglColorRenderbuffer[R]);let H=i.get(m[R]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,H,0)}n.blitFramebuffer(0,0,q,v,0,0,q,v,E,n.NEAREST),l===!0&&(Ie.length=0,te.length=0,Ie.push(n.COLOR_ATTACHMENT0+R),Z.depthBuffer&&Z.resolveDepthBuffer===!1&&(Ie.push(d),te.push(d),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_)for(let R=0;R<m.length;R++){t.bindFramebuffer(n.FRAMEBUFFER,y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,y.__webglColorRenderbuffer[R]);let H=i.get(m[R]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,H,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,y.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.resolveDepthBuffer===!1&&l){let m=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[m])}}}function Le(Z){return Math.min(s.maxSamples,Z.samples)}function Pe(Z){let m=i.get(Z);return Z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Ae(Z){let m=a.render.frame;u.get(Z)!==m&&(u.set(Z,m),Z.update())}function Ze(Z,m){let q=Z.colorSpace,v=Z.format,E=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||q!==Zs&&q!==ui&&(At.getTransfer(q)===Lt?(v!==jn||E!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),m}function ke(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=ee,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=_e,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Pe}function wx(n,e){function t(i,s=ui){let r,a=At.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.BYTE;if(i===Jh)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===Ms)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===jh)return n.RGB;if(i===jn)return n.RGBA;if(i===Qh)return n.LUMINANCE;if(i===eu)return n.LUMINANCE_ALPHA;if(i===Ws)return n.DEPTH_COMPONENT;if(i===Ys)return n.DEPTH_STENCIL;if(i===tu)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===nu)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Hl)return n.RGBA_INTEGER;if(i===Ka||i===ja||i===Qa||i===eo)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Wl||i===ql||i===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yl||i===Zl)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$l||i===Kl||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$l)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ql)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ic)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===to||i===hc||i===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===to)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===fc||i===dc||i===pc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===to)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,x=null,M=null,D=new Su,g=t.getContextAttributes(),f=null,S=null,P=[],b=[],B=new pt,G=null,X=new mn;X.viewport=new Xt;let Y=new mn;Y.viewport=new Xt;let T=[X,Y],A=new Tl,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let re=P[ne];return re===void 0&&(re=new Hr,P[ne]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ne){let re=P[ne];return re===void 0&&(re=new Hr,P[ne]=re),re.getGripSpace()},this.getHand=function(ne){let re=P[ne];return re===void 0&&(re=new Hr,P[ne]=re),re.getHandSpace()};function U(ne){let re=b.indexOf(ne.inputSource);if(re===-1)return;let he=P[re];he!==void 0&&(he.update(ne.inputSource,ne.frame,c||a),he.dispatchEvent({type:ne.type,data:ne.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ee);for(let ne=0;ne<P.length;ne++){let re=b[ne];re!==null&&(b[ne]=null,P[ne].disconnect(re))}C=null,I=null,D.reset(),e.setRenderTarget(f),x=null,p=null,h=null,s=null,S=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(G),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return h},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await t.makeXRCompatible(),G=e.getPixelRatio(),e.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,se=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=g.stencil?Ys:Ws,se=g.stencil?er:Ms);let xe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=new XRWebGLBinding(s,t),p=h.createProjectionLayer(xe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new wi(p.textureWidth,p.textureHeight,{format:jn,type:Ei,depthTexture:new Ga(p.textureWidth,p.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let he={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new wi(x.framebufferWidth,x.framebufferHeight,{format:jn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function ee(ne){for(let re=0;re<ne.removed.length;re++){let he=ne.removed[re],se=b.indexOf(he);se>=0&&(b[se]=null,P[se].disconnect(he))}for(let re=0;re<ne.added.length;re++){let he=ne.added[re],se=b.indexOf(he);if(se===-1){for(let xe=0;xe<P.length;xe++)if(xe>=b.length){b.push(he),se=xe;break}else if(b[xe]===null){b[xe]=he,se=xe;break}if(se===-1)break}let ve=P[se];ve&&ve.connect(he)}}let F=new de,J=new de;function W(ne,re,he){F.setFromMatrixPosition(re.matrixWorld),J.setFromMatrixPosition(he.matrixWorld);let se=F.distanceTo(J),ve=re.projectionMatrix.elements,xe=he.projectionMatrix.elements,_e=ve[14]/(ve[10]-1),Te=ve[14]/(ve[10]+1),ye=(ve[9]+1)/ve[5],Ie=(ve[9]-1)/ve[5],te=(ve[8]-1)/ve[0],De=(xe[8]+1)/xe[0],Le=_e*te,Pe=_e*De,Ae=se/(-te+De),Ze=Ae*-te;if(re.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Ze),ne.translateZ(Ae),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),ve[10]===-1)ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let ke=_e+Ae,Z=Te+Ae,m=Le-Ze,q=Pe+(se-Ze),v=ye*Te/Z*ke,E=Ie*Te/Z*ke;ne.projectionMatrix.makePerspective(m,q,v,E,ke,Z),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Q(ne,re){re===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(re.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let re=ne.near,he=ne.far;D.texture!==null&&(D.depthNear>0&&(re=D.depthNear),D.depthFar>0&&(he=D.depthFar)),A.near=Y.near=X.near=re,A.far=Y.far=X.far=he,(C!==A.near||I!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,I=A.far),X.layers.mask=ne.layers.mask|2,Y.layers.mask=ne.layers.mask|4,A.layers.mask=X.layers.mask|Y.layers.mask;let se=ne.parent,ve=A.cameras;Q(A,se);for(let xe=0;xe<ve.length;xe++)Q(ve[xe],se);ve.length===2?W(A,X,Y):A.projectionMatrix.copy(X.projectionMatrix),K(ne,A,se)};function K(ne,re,he){he===null?ne.matrix.copy(re.matrixWorld):(ne.matrix.copy(he.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(re.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(re.projectionMatrix),ne.projectionMatrixInverse.copy(re.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=al*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(ne){l=ne,p!==null&&(p.fixedFoveation=ne),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ne)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(A)};let oe=null;function ce(ne,re){if(u=re.getViewerPose(c||a),M=re,u!==null){let he=u.views;x!==null&&(e.setRenderTargetFramebuffer(S,x.framebuffer),e.setRenderTarget(S));let se=!1;he.length!==A.cameras.length&&(A.cameras.length=0,se=!0);for(let _e=0;_e<he.length;_e++){let Te=he[_e],ye=null;if(x!==null)ye=x.getViewport(Te);else{let te=h.getViewSubImage(p,Te);ye=te.viewport,_e===0&&(e.setRenderTargetTextures(S,te.colorTexture,p.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(S))}let Ie=T[_e];Ie===void 0&&(Ie=new mn,Ie.layers.enable(_e),Ie.viewport=new Xt,T[_e]=Ie),Ie.matrix.fromArray(Te.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Te.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ye.x,ye.y,ye.width,ye.height),_e===0&&(A.matrix.copy(Ie.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),se===!0&&A.cameras.push(Ie)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let _e=h.getDepthInformation(he[0]);_e&&_e.isValid&&_e.texture&&D.init(e,_e,s.renderState)}}for(let he=0;he<P.length;he++){let se=b[he],ve=P[he];se!==null&&ve!==void 0&&ve.update(se,re,c||a)}oe&&oe(ne,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),M=null}let ue=new lp;ue.setAnimationLoop(ce),this.setAnimationLoop=function(ne){oe=ne},this.dispose=function(){}}},ir=new Ti,Ex=new Vt;function Cx(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,ou(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,S,P,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&x(g,f,b)):f.isMeshMatcapMaterial?(r(g,f),M(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),D(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,S,P):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===In&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===In&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let S=e.get(f),P=S.envMap,b=S.envMapRotation;P&&(g.envMap.value=P,ir.copy(b),ir.x*=-1,ir.y*=-1,ir.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(ir)),g.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,S,P){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*S,g.scale.value=P*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function x(g,f,S){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function M(g,f){f.matcap&&(g.matcap.value=f.matcap)}function D(g,f){let S=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,P){let b=P.program;i.uniformBlockBinding(S,b)}function c(S,P){let b=s[S.id];b===void 0&&(M(S),b=u(S),s[S.id]=b,S.addEventListener("dispose",g));let B=P.program;i.updateUBOMapping(S,B);let G=e.render.frame;r[S.id]!==G&&(p(S),r[S.id]=G)}function u(S){let P=h();S.__bindingPointIndex=P;let b=n.createBuffer(),B=S.__size,G=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,B,G),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,P,b),b}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let P=s[S.id],b=S.uniforms,B=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let G=0,X=b.length;G<X;G++){let Y=Array.isArray(b[G])?b[G]:[b[G]];for(let T=0,A=Y.length;T<A;T++){let C=Y[T];if(x(C,G,T,B)===!0){let I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],z=0;for(let ee=0;ee<U.length;ee++){let F=U[ee],J=D(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,I+z,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(S,P,b,B){let G=S.value,X=P+"_"+b;if(B[X]===void 0)return typeof G=="number"||typeof G=="boolean"?B[X]=G:B[X]=G.clone(),!0;{let Y=B[X];if(typeof G=="number"||typeof G=="boolean"){if(Y!==G)return B[X]=G,!0}else if(Y.equals(G)===!1)return Y.copy(G),!0}return!1}function M(S){let P=S.uniforms,b=0,B=16;for(let X=0,Y=P.length;X<Y;X++){let T=Array.isArray(P[X])?P[X]:[P[X]];for(let A=0,C=T.length;A<C;A++){let I=T[A],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,ee=U.length;z<ee;z++){let F=U[z],J=D(F),W=b%B,Q=W%J.boundary,K=W+Q;b+=Q,K!==0&&B-K<J.storage&&(b+=B-K),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=J.storage}}}let G=b%B;return G>0&&(b+=B-G),S.__size=b,S.__cache={},this}function D(S){let P={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(P.boundary=4,P.storage=4):S.isVector2?(P.boundary=8,P.storage=8):S.isVector3||S.isColor?(P.boundary=16,P.storage=12):S.isVector4?(P.boundary=16,P.storage=16):S.isMatrix3?(P.boundary=48,P.storage=48):S.isMatrix4?(P.boundary=64,P.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),P}function g(S){let P=S.target;P.removeEventListener("dispose",g);let b=a.indexOf(P.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function f(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var yc=class{constructor(e={}){let{canvas:t=Ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let M=new Uint32Array(4),D=new Int32Array(4),g=null,f=null,S=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=Zi,this.toneMappingExposure=1;let b=this,B=!1,G=0,X=0,Y=null,T=-1,A=null,C=new Xt,I=new Xt,U=null,z=new _t(0),ee=0,F=t.width,J=t.height,W=1,Q=null,K=null,oe=new Xt(0,0,F,J),ce=new Xt(0,0,F,J),ue=!1,ne=new Wr,re=!1,he=!1;this.transmissionResolutionScale=1;let se=new Vt,ve=new Vt,xe=new de,_e=new Xt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ie(){return Y===null?W:1}let te=i;function De(O,ae){return t.getContext(O,ae)}try{let O={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Al}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ze,!1),te===null){let ae="webgl2";if(te=De(ae,O),te===null)throw De(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Le,Pe,Ae,Ze,ke,Z,m,q,v,E,d,y,_,R,H,w,L,N,k,V,ie,j,le,$;function be(){Le=new Yg(te),Le.init(),j=new wx(te,Le),Pe=new zg(te,Le,e,j),Ae=new bx(te,Le),Pe.reverseDepthBuffer&&p&&Ae.buffers.depth.setReversed(!0),Ze=new $g(te),ke=new cx,Z=new Sx(te,Le,Ae,ke,Pe,j,Ze),m=new Hg(b),q=new Xg(b),v=new nm(te),le=new Bg(te,v),E=new Zg(te,v,Ze,le),d=new jg(te,E,v,Ze),k=new Kg(te,Pe,Z),w=new Vg(ke),y=new lx(b,m,q,Le,Pe,le,w),_=new Cx(b,ke),R=new ux,H=new xx(Le),N=new Og(b,m,q,Ae,d,x,l),L=new yx(b,d,Pe),$=new Rx(te,Ze,Pe,Ae),V=new kg(te,Le,Ze),ie=new Jg(te,Le,Ze),Ze.programs=y.programs,b.capabilities=Pe,b.extensions=Le,b.properties=ke,b.renderLists=R,b.shadowMap=L,b.state=Ae,b.info=Ze}be();let pe=new wu(b,te);this.xr=pe,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let O=Le.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Le.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(O){O!==void 0&&(W=O,this.setSize(F,J,!1))},this.getSize=function(O){return O.set(F,J)},this.setSize=function(O,ae,me=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=O,J=ae,t.width=Math.floor(O*W),t.height=Math.floor(ae*W),me===!0&&(t.style.width=O+"px",t.style.height=ae+"px"),this.setViewport(0,0,O,ae)},this.getDrawingBufferSize=function(O){return O.set(F*W,J*W).floor()},this.setDrawingBufferSize=function(O,ae,me){F=O,J=ae,W=me,t.width=Math.floor(O*me),t.height=Math.floor(ae*me),this.setViewport(0,0,O,ae)},this.getCurrentViewport=function(O){return O.copy(C)},this.getViewport=function(O){return O.copy(oe)},this.setViewport=function(O,ae,me,ge){O.isVector4?oe.set(O.x,O.y,O.z,O.w):oe.set(O,ae,me,ge),Ae.viewport(C.copy(oe).multiplyScalar(W).round())},this.getScissor=function(O){return O.copy(ce)},this.setScissor=function(O,ae,me,ge){O.isVector4?ce.set(O.x,O.y,O.z,O.w):ce.set(O,ae,me,ge),Ae.scissor(I.copy(ce).multiplyScalar(W).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(O){Ae.setScissorTest(ue=O)},this.setOpaqueSort=function(O){Q=O},this.setTransparentSort=function(O){K=O},this.getClearColor=function(O){return O.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(O=!0,ae=!0,me=!0){let ge=0;if(O){let fe=!1;if(Y!==null){let Ee=Y.texture.format;fe=Ee===Hl||Ee===Vl||Ee===zl}if(fe){let Ee=Y.texture.type,Ce=Ee===Ei||Ee===Ms||Ee===Yr||Ee===er||Ee===Bl||Ee===kl,Be=N.getClearColor(),qe=N.getClearAlpha(),Ke=Be.r,et=Be.g,Xe=Be.b;Ce?(M[0]=Ke,M[1]=et,M[2]=Xe,M[3]=qe,te.clearBufferuiv(te.COLOR,0,M)):(D[0]=Ke,D[1]=et,D[2]=Xe,D[3]=qe,te.clearBufferiv(te.COLOR,0,D))}else ge|=te.COLOR_BUFFER_BIT}ae&&(ge|=te.DEPTH_BUFFER_BIT),me&&(ge|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),N.dispose(),R.dispose(),H.dispose(),ke.dispose(),m.dispose(),q.dispose(),d.dispose(),le.dispose(),$.dispose(),y.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Mo),pe.removeEventListener("sessionend",bo),Di.stop()};function Me(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let O=Ze.autoReset,ae=L.enabled,me=L.autoUpdate,ge=L.needsUpdate,fe=L.type;be(),Ze.autoReset=O,L.enabled=ae,L.autoUpdate=me,L.needsUpdate=ge,L.type=fe}function ze(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function it(O){let ae=O.target;ae.removeEventListener("dispose",it),Pt(ae)}function Pt(O){Jt(O),ke.remove(O)}function Jt(O){let ae=ke.get(O).programs;ae!==void 0&&(ae.forEach(function(me){y.releaseProgram(me)}),O.isShaderMaterial&&y.releaseShaderCache(O))}this.renderBufferDirect=function(O,ae,me,ge,fe,Ee){ae===null&&(ae=Te);let Ce=fe.isMesh&&fe.matrixWorld.determinant()<0,Be=Ue(O,ae,me,ge,fe);Ae.setMaterial(ge,Ce);let qe=me.index,Ke=1;if(ge.wireframe===!0){if(qe=E.getWireframeAttribute(me),qe===void 0)return;Ke=2}let et=me.drawRange,Xe=me.attributes.position,yt=et.start*Ke,xt=(et.start+et.count)*Ke;Ee!==null&&(yt=Math.max(yt,Ee.start*Ke),xt=Math.min(xt,(Ee.start+Ee.count)*Ke)),qe!==null?(yt=Math.max(yt,0),xt=Math.min(xt,qe.count)):Xe!=null&&(yt=Math.max(yt,0),xt=Math.min(xt,Xe.count));let Dt=xt-yt;if(Dt<0||Dt===1/0)return;le.setup(fe,ge,Be,me,qe);let Tt,Mt=V;if(qe!==null&&(Tt=v.get(qe),Mt=ie,Mt.setIndex(Tt)),fe.isMesh)ge.wireframe===!0?(Ae.setLineWidth(ge.wireframeLinewidth*Ie()),Mt.setMode(te.LINES)):Mt.setMode(te.TRIANGLES);else if(fe.isLine){let Ye=ge.linewidth;Ye===void 0&&(Ye=1),Ae.setLineWidth(Ye*Ie()),fe.isLineSegments?Mt.setMode(te.LINES):fe.isLineLoop?Mt.setMode(te.LINE_LOOP):Mt.setMode(te.LINE_STRIP)}else fe.isPoints?Mt.setMode(te.POINTS):fe.isSprite&&Mt.setMode(te.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))Mt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let Ye=fe._multiDrawStarts,$t=fe._multiDrawCounts,Et=fe._multiDrawCount,ai=qe?v.get(qe).bytesPerElement:1,xr=ke.get(ge).currentProgram.getUniforms();for(let zn=0;zn<Et;zn++)xr.setValue(te,"_gl_DrawID",zn),Mt.render(Ye[zn]/ai,$t[zn])}else if(fe.isInstancedMesh)Mt.renderInstances(yt,Dt,fe.count);else if(me.isInstancedBufferGeometry){let Ye=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,$t=Math.min(me.instanceCount,Ye);Mt.renderInstances(yt,Dt,$t)}else Mt.render(yt,Dt)};function wt(O,ae,me){O.transparent===!0&&O.side===Pn&&O.forceSinglePass===!1?(O.side=In,O.needsUpdate=!0,gr(O,ae,me),O.side=Hi,O.needsUpdate=!0,gr(O,ae,me),O.side=Pn):gr(O,ae,me)}this.compile=function(O,ae,me=null){me===null&&(me=O),f=H.get(me),f.init(ae),P.push(f),me.traverseVisible(function(fe){fe.isLight&&fe.layers.test(ae.layers)&&(f.pushLight(fe),fe.castShadow&&f.pushShadow(fe))}),O!==me&&O.traverseVisible(function(fe){fe.isLight&&fe.layers.test(ae.layers)&&(f.pushLight(fe),fe.castShadow&&f.pushShadow(fe))}),f.setupLights();let ge=new Set;return O.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Ee=fe.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){let Be=Ee[Ce];wt(Be,me,fe),ge.add(Be)}else wt(Ee,me,fe),ge.add(Ee)}),f=P.pop(),ge},this.compileAsync=function(O,ae,me=null){let ge=this.compile(O,ae,me);return new Promise(fe=>{function Ee(){if(ge.forEach(function(Ce){ke.get(Ce).currentProgram.isReady()&&ge.delete(Ce)}),ge.size===0){fe(O);return}setTimeout(Ee,10)}Le.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Dn=null;function ri(O){Dn&&Dn(O)}function Mo(){Di.stop()}function bo(){Di.start()}let Di=new lp;Di.setAnimationLoop(ri),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(O){Dn=O,pe.setAnimationLoop(O),O===null?Di.stop():Di.start()},pe.addEventListener("sessionstart",Mo),pe.addEventListener("sessionend",bo),this.render=function(O,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(ae),ae=pe.getCamera()),O.isScene===!0&&O.onBeforeRender(b,O,ae,Y),f=H.get(O,P.length),f.init(ae),P.push(f),ve.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),ne.setFromProjectionMatrix(ve),he=this.localClippingEnabled,re=w.init(this.clippingPlanes,he),g=R.get(O,S.length),g.init(),S.push(g),pe.enabled===!0&&pe.isPresenting===!0){let Ee=b.xr.getDepthSensingMesh();Ee!==null&&ma(Ee,ae,-1/0,b.sortObjects)}ma(O,ae,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Q,K),ye=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,ye&&N.addToRenderList(g,O),this.info.render.frame++,re===!0&&w.beginShadows();let me=f.state.shadowsArray;L.render(me,O,ae),re===!0&&w.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=g.opaque,fe=g.transmissive;if(f.setupLights(),ae.isArrayCamera){let Ee=ae.cameras;if(fe.length>0)for(let Ce=0,Be=Ee.length;Ce<Be;Ce++){let qe=Ee[Ce];os(ge,fe,O,qe)}ye&&N.render(O);for(let Ce=0,Be=Ee.length;Ce<Be;Ce++){let qe=Ee[Ce];as(g,O,qe,qe.viewport)}}else fe.length>0&&os(ge,fe,O,ae),ye&&N.render(O),as(g,O,ae);Y!==null&&X===0&&(Z.updateMultisampleRenderTarget(Y),Z.updateRenderTargetMipmap(Y)),O.isScene===!0&&O.onAfterRender(b,O,ae),le.resetDefaultState(),T=-1,A=null,P.pop(),P.length>0?(f=P[P.length-1],re===!0&&w.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function ma(O,ae,me,ge){if(O.visible===!1)return;if(O.layers.test(ae.layers)){if(O.isGroup)me=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ae);else if(O.isLight)f.pushLight(O),O.castShadow&&f.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||ne.intersectsSprite(O)){ge&&_e.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ve);let Ce=d.update(O),Be=O.material;Be.visible&&g.push(O,Ce,Be,me,_e.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||ne.intersectsObject(O))){let Ce=d.update(O),Be=O.material;if(ge&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),_e.copy(O.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),_e.copy(Ce.boundingSphere.center)),_e.applyMatrix4(O.matrixWorld).applyMatrix4(ve)),Array.isArray(Be)){let qe=Ce.groups;for(let Ke=0,et=qe.length;Ke<et;Ke++){let Xe=qe[Ke],yt=Be[Xe.materialIndex];yt&&yt.visible&&g.push(O,Ce,yt,me,_e.z,Xe)}}else Be.visible&&g.push(O,Ce,Be,me,_e.z,null)}}let Ee=O.children;for(let Ce=0,Be=Ee.length;Ce<Be;Ce++)ma(Ee[Ce],ae,me,ge)}function as(O,ae,me,ge){let fe=O.opaque,Ee=O.transmissive,Ce=O.transparent;f.setupLightsView(me),re===!0&&w.setGlobalState(b.clippingPlanes,me),ge&&Ae.viewport(C.copy(ge)),fe.length>0&&Ns(fe,ae,me),Ee.length>0&&Ns(Ee,ae,me),Ce.length>0&&Ns(Ce,ae,me),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function os(O,ae,me,ge){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ge.id]===void 0&&(f.state.transmissionRenderTarget[ge.id]=new wi(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?Zr:Ei,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let Ee=f.state.transmissionRenderTarget[ge.id],Ce=ge.viewport||C;Ee.setSize(Ce.z*b.transmissionResolutionScale,Ce.w*b.transmissionResolutionScale);let Be=b.getRenderTarget();b.setRenderTarget(Ee),b.getClearColor(z),ee=b.getClearAlpha(),ee<1&&b.setClearColor(16777215,.5),b.clear(),ye&&N.render(me);let qe=b.toneMapping;b.toneMapping=Zi;let Ke=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),f.setupLightsView(ge),re===!0&&w.setGlobalState(b.clippingPlanes,ge),Ns(O,me,ge),Z.updateMultisampleRenderTarget(Ee),Z.updateRenderTargetMipmap(Ee),Le.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Xe=0,yt=ae.length;Xe<yt;Xe++){let xt=ae[Xe],Dt=xt.object,Tt=xt.geometry,Mt=xt.material,Ye=xt.group;if(Mt.side===Pn&&Dt.layers.test(ge.layers)){let $t=Mt.side;Mt.side=In,Mt.needsUpdate=!0,So(Dt,me,ge,Tt,Mt,Ye),Mt.side=$t,Mt.needsUpdate=!0,et=!0}}et===!0&&(Z.updateMultisampleRenderTarget(Ee),Z.updateRenderTargetMipmap(Ee))}b.setRenderTarget(Be),b.setClearColor(z,ee),Ke!==void 0&&(ge.viewport=Ke),b.toneMapping=qe}function Ns(O,ae,me){let ge=ae.isScene===!0?ae.overrideMaterial:null;for(let fe=0,Ee=O.length;fe<Ee;fe++){let Ce=O[fe],Be=Ce.object,qe=Ce.geometry,Ke=ge===null?Ce.material:ge,et=Ce.group;Be.layers.test(me.layers)&&So(Be,ae,me,qe,Ke,et)}}function So(O,ae,me,ge,fe,Ee){O.onBeforeRender(b,ae,me,ge,fe,Ee),O.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),fe.onBeforeRender(b,ae,me,ge,O,Ee),fe.transparent===!0&&fe.side===Pn&&fe.forceSinglePass===!1?(fe.side=In,fe.needsUpdate=!0,b.renderBufferDirect(me,ae,ge,fe,O,Ee),fe.side=Hi,fe.needsUpdate=!0,b.renderBufferDirect(me,ae,ge,fe,O,Ee),fe.side=Pn):b.renderBufferDirect(me,ae,ge,fe,O,Ee),O.onAfterRender(b,ae,me,ge,fe,Ee)}function gr(O,ae,me){ae.isScene!==!0&&(ae=Te);let ge=ke.get(O),fe=f.state.lights,Ee=f.state.shadowsArray,Ce=fe.state.version,Be=y.getParameters(O,fe.state,Ee,ae,me),qe=y.getProgramCacheKey(Be),Ke=ge.programs;ge.environment=O.isMeshStandardMaterial?ae.environment:null,ge.fog=ae.fog,ge.envMap=(O.isMeshStandardMaterial?q:m).get(O.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&O.envMap===null?ae.environmentRotation:O.envMapRotation,Ke===void 0&&(O.addEventListener("dispose",it),Ke=new Map,ge.programs=Ke);let et=Ke.get(qe);if(et!==void 0){if(ge.currentProgram===et&&ge.lightsStateVersion===Ce)return Ve(O,Be),et}else Be.uniforms=y.getUniforms(O),O.onBeforeCompile(Be,b),et=y.acquireProgram(Be,qe),Ke.set(qe,et),ge.uniforms=Be.uniforms;let Xe=ge.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Xe.clippingPlanes=w.uniform),Ve(O,Be),ge.needsLights=st(O),ge.lightsStateVersion=Ce,ge.needsLights&&(Xe.ambientLightColor.value=fe.state.ambient,Xe.lightProbe.value=fe.state.probe,Xe.directionalLights.value=fe.state.directional,Xe.directionalLightShadows.value=fe.state.directionalShadow,Xe.spotLights.value=fe.state.spot,Xe.spotLightShadows.value=fe.state.spotShadow,Xe.rectAreaLights.value=fe.state.rectArea,Xe.ltc_1.value=fe.state.rectAreaLTC1,Xe.ltc_2.value=fe.state.rectAreaLTC2,Xe.pointLights.value=fe.state.point,Xe.pointLightShadows.value=fe.state.pointShadow,Xe.hemisphereLights.value=fe.state.hemi,Xe.directionalShadowMap.value=fe.state.directionalShadowMap,Xe.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Xe.spotShadowMap.value=fe.state.spotShadowMap,Xe.spotLightMatrix.value=fe.state.spotLightMatrix,Xe.spotLightMap.value=fe.state.spotLightMap,Xe.pointShadowMap.value=fe.state.pointShadowMap,Xe.pointShadowMatrix.value=fe.state.pointShadowMatrix),ge.currentProgram=et,ge.uniformsList=null,et}function Fe(O){if(O.uniformsList===null){let ae=O.currentProgram.getUniforms();O.uniformsList=Kr.seqWithValue(ae.seq,O.uniforms)}return O.uniformsList}function Ve(O,ae){let me=ke.get(O);me.outputColorSpace=ae.outputColorSpace,me.batching=ae.batching,me.batchingColor=ae.batchingColor,me.instancing=ae.instancing,me.instancingColor=ae.instancingColor,me.instancingMorph=ae.instancingMorph,me.skinning=ae.skinning,me.morphTargets=ae.morphTargets,me.morphNormals=ae.morphNormals,me.morphColors=ae.morphColors,me.morphTargetsCount=ae.morphTargetsCount,me.numClippingPlanes=ae.numClippingPlanes,me.numIntersection=ae.numClipIntersection,me.vertexAlphas=ae.vertexAlphas,me.vertexTangents=ae.vertexTangents,me.toneMapping=ae.toneMapping}function Ue(O,ae,me,ge,fe){ae.isScene!==!0&&(ae=Te),Z.resetTextureUnits();let Ee=ae.fog,Ce=ge.isMeshStandardMaterial?ae.environment:null,Be=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Zs,qe=(ge.isMeshStandardMaterial?q:m).get(ge.envMap||Ce),Ke=ge.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,et=!!me.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),Xe=!!me.morphAttributes.position,yt=!!me.morphAttributes.normal,xt=!!me.morphAttributes.color,Dt=Zi;ge.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Dt=b.toneMapping);let Tt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Mt=Tt!==void 0?Tt.length:0,Ye=ke.get(ge),$t=f.state.lights;if(re===!0&&(he===!0||O!==A)){let Tn=O===A&&ge.id===T;w.setState(ge,O,Tn)}let Et=!1;ge.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==$t.state.version||Ye.outputColorSpace!==Be||fe.isBatchedMesh&&Ye.batching===!1||!fe.isBatchedMesh&&Ye.batching===!0||fe.isBatchedMesh&&Ye.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&Ye.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&Ye.instancing===!1||!fe.isInstancedMesh&&Ye.instancing===!0||fe.isSkinnedMesh&&Ye.skinning===!1||!fe.isSkinnedMesh&&Ye.skinning===!0||fe.isInstancedMesh&&Ye.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&Ye.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&Ye.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&Ye.instancingMorph===!1&&fe.morphTexture!==null||Ye.envMap!==qe||ge.fog===!0&&Ye.fog!==Ee||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==w.numPlanes||Ye.numIntersection!==w.numIntersection)||Ye.vertexAlphas!==Ke||Ye.vertexTangents!==et||Ye.morphTargets!==Xe||Ye.morphNormals!==yt||Ye.morphColors!==xt||Ye.toneMapping!==Dt||Ye.morphTargetsCount!==Mt)&&(Et=!0):(Et=!0,Ye.__version=ge.version);let ai=Ye.currentProgram;Et===!0&&(ai=gr(ge,ae,fe));let xr=!1,zn=!1,ga=!1,zt=ai.getUniforms(),Xn=Ye.uniforms;if(Ae.useProgram(ai.program)&&(xr=!0,zn=!0,ga=!0),ge.id!==T&&(T=ge.id,zn=!0),xr||A!==O){Ae.buffers.depth.getReversed()?(se.copy(O.projectionMatrix),Ud(se),Nd(se),zt.setValue(te,"projectionMatrix",se)):zt.setValue(te,"projectionMatrix",O.projectionMatrix),zt.setValue(te,"viewMatrix",O.matrixWorldInverse);let Un=zt.map.cameraPosition;Un!==void 0&&Un.setValue(te,xe.setFromMatrixPosition(O.matrixWorld)),Pe.logarithmicDepthBuffer&&zt.setValue(te,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&zt.setValue(te,"isOrthographic",O.isOrthographicCamera===!0),A!==O&&(A=O,zn=!0,ga=!0)}if(fe.isSkinnedMesh){zt.setOptional(te,fe,"bindMatrix"),zt.setOptional(te,fe,"bindMatrixInverse");let Tn=fe.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),zt.setValue(te,"boneTexture",Tn.boneTexture,Z))}fe.isBatchedMesh&&(zt.setOptional(te,fe,"batchingTexture"),zt.setValue(te,"batchingTexture",fe._matricesTexture,Z),zt.setOptional(te,fe,"batchingIdTexture"),zt.setValue(te,"batchingIdTexture",fe._indirectTexture,Z),zt.setOptional(te,fe,"batchingColorTexture"),fe._colorsTexture!==null&&zt.setValue(te,"batchingColorTexture",fe._colorsTexture,Z));let Yn=me.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&k.update(fe,me,ai),(zn||Ye.receiveShadow!==fe.receiveShadow)&&(Ye.receiveShadow=fe.receiveShadow,zt.setValue(te,"receiveShadow",fe.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(Xn.envMap.value=qe,Xn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&ae.environment!==null&&(Xn.envMapIntensity.value=ae.environmentIntensity),zn&&(zt.setValue(te,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&Je(Xn,ga),Ee&&ge.fog===!0&&_.refreshFogUniforms(Xn,Ee),_.refreshMaterialUniforms(Xn,ge,W,J,f.state.transmissionRenderTarget[O.id]),Kr.upload(te,Fe(Ye),Xn,Z)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(Kr.upload(te,Fe(Ye),Xn,Z),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&zt.setValue(te,"center",fe.center),zt.setValue(te,"modelViewMatrix",fe.modelViewMatrix),zt.setValue(te,"normalMatrix",fe.normalMatrix),zt.setValue(te,"modelMatrix",fe.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let Tn=ge.uniformsGroups;for(let Un=0,Kc=Tn.length;Un<Kc;Un++){let Fs=Tn[Un];$.update(Fs,ai),$.bind(Fs,ai)}}return ai}function Je(O,ae){O.ambientLightColor.needsUpdate=ae,O.lightProbe.needsUpdate=ae,O.directionalLights.needsUpdate=ae,O.directionalLightShadows.needsUpdate=ae,O.pointLights.needsUpdate=ae,O.pointLightShadows.needsUpdate=ae,O.spotLights.needsUpdate=ae,O.spotLightShadows.needsUpdate=ae,O.rectAreaLights.needsUpdate=ae,O.hemisphereLights.needsUpdate=ae}function st(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(O,ae,me){ke.get(O.texture).__webglTexture=ae,ke.get(O.depthTexture).__webglTexture=me;let ge=ke.get(O);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=me===void 0,ge.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ae){let me=ke.get(O);me.__webglFramebuffer=ae,me.__useDefaultFramebuffer=ae===void 0};let lt=te.createFramebuffer();this.setRenderTarget=function(O,ae=0,me=0){Y=O,G=ae,X=me;let ge=!0,fe=null,Ee=!1,Ce=!1;if(O){let qe=ke.get(O);if(qe.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(te.FRAMEBUFFER,null),ge=!1;else if(qe.__webglFramebuffer===void 0)Z.setupRenderTarget(O);else if(qe.__hasExternalTextures)Z.rebindTextures(O,ke.get(O.texture).__webglTexture,ke.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Xe=O.depthTexture;if(qe.__boundDepthTexture!==Xe){if(Xe!==null&&ke.has(Xe)&&(O.width!==Xe.image.width||O.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(O)}}let Ke=O.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ce=!0);let et=ke.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(et[ae])?fe=et[ae][me]:fe=et[ae],Ee=!0):O.samples>0&&Z.useMultisampledRTT(O)===!1?fe=ke.get(O).__webglMultisampledFramebuffer:Array.isArray(et)?fe=et[me]:fe=et,C.copy(O.viewport),I.copy(O.scissor),U=O.scissorTest}else C.copy(oe).multiplyScalar(W).floor(),I.copy(ce).multiplyScalar(W).floor(),U=ue;if(me!==0&&(fe=lt),Ae.bindFramebuffer(te.FRAMEBUFFER,fe)&&ge&&Ae.drawBuffers(O,fe),Ae.viewport(C),Ae.scissor(I),Ae.setScissorTest(U),Ee){let qe=ke.get(O.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+ae,qe.__webglTexture,me)}else if(Ce){let qe=ke.get(O.texture),Ke=ae;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,qe.__webglTexture,me,Ke)}else if(O!==null&&me!==0){let qe=ke.get(O.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,qe.__webglTexture,me)}T=-1},this.readRenderTargetPixels=function(O,ae,me,ge,fe,Ee,Ce){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ke.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){Ae.bindFramebuffer(te.FRAMEBUFFER,Be);try{let qe=O.texture,Ke=qe.format,et=qe.type;if(!Pe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=O.width-ge&&me>=0&&me<=O.height-fe&&te.readPixels(ae,me,ge,fe,j.convert(Ke),j.convert(et),Ee)}finally{let qe=Y!==null?ke.get(Y).__webglFramebuffer:null;Ae.bindFramebuffer(te.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(O,ae,me,ge,fe,Ee,Ce){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ke.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){let qe=O.texture,Ke=qe.format,et=qe.type;if(!Pe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ae>=0&&ae<=O.width-ge&&me>=0&&me<=O.height-fe){Ae.bindFramebuffer(te.FRAMEBUFFER,Be);let Xe=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,Xe),te.bufferData(te.PIXEL_PACK_BUFFER,Ee.byteLength,te.STREAM_READ),te.readPixels(ae,me,ge,fe,j.convert(Ke),j.convert(et),0);let yt=Y!==null?ke.get(Y).__webglFramebuffer:null;Ae.bindFramebuffer(te.FRAMEBUFFER,yt);let xt=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await Dd(te,xt,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,Xe),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,Ee),te.deleteBuffer(Xe),te.deleteSync(xt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ae=null,me=0){O.isTexture!==!0&&(bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ae=arguments[0]||null,O=arguments[1]);let ge=Math.pow(2,-me),fe=Math.floor(O.image.width*ge),Ee=Math.floor(O.image.height*ge),Ce=ae!==null?ae.x:0,Be=ae!==null?ae.y:0;Z.setTexture2D(O,0),te.copyTexSubImage2D(te.TEXTURE_2D,me,0,0,Ce,Be,fe,Ee),Ae.unbindTexture()};let ft=te.createFramebuffer(),Ot=te.createFramebuffer();this.copyTextureToTexture=function(O,ae,me=null,ge=null,fe=0,Ee=null){O.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,O=arguments[1],ae=arguments[2],Ee=arguments[3]||0,me=null),Ee===null&&(fe!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=fe,fe=0):Ee=0);let Ce,Be,qe,Ke,et,Xe,yt,xt,Dt,Tt=O.isCompressedTexture?O.mipmaps[Ee]:O.image;if(me!==null)Ce=me.max.x-me.min.x,Be=me.max.y-me.min.y,qe=me.isBox3?me.max.z-me.min.z:1,Ke=me.min.x,et=me.min.y,Xe=me.isBox3?me.min.z:0;else{let Yn=Math.pow(2,-fe);Ce=Math.floor(Tt.width*Yn),Be=Math.floor(Tt.height*Yn),O.isDataArrayTexture?qe=Tt.depth:O.isData3DTexture?qe=Math.floor(Tt.depth*Yn):qe=1,Ke=0,et=0,Xe=0}ge!==null?(yt=ge.x,xt=ge.y,Dt=ge.z):(yt=0,xt=0,Dt=0);let Mt=j.convert(ae.format),Ye=j.convert(ae.type),$t;ae.isData3DTexture?(Z.setTexture3D(ae,0),$t=te.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(Z.setTexture2DArray(ae,0),$t=te.TEXTURE_2D_ARRAY):(Z.setTexture2D(ae,0),$t=te.TEXTURE_2D),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ae.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ae.unpackAlignment);let Et=te.getParameter(te.UNPACK_ROW_LENGTH),ai=te.getParameter(te.UNPACK_IMAGE_HEIGHT),xr=te.getParameter(te.UNPACK_SKIP_PIXELS),zn=te.getParameter(te.UNPACK_SKIP_ROWS),ga=te.getParameter(te.UNPACK_SKIP_IMAGES);te.pixelStorei(te.UNPACK_ROW_LENGTH,Tt.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Tt.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,Ke),te.pixelStorei(te.UNPACK_SKIP_ROWS,et),te.pixelStorei(te.UNPACK_SKIP_IMAGES,Xe);let zt=O.isDataArrayTexture||O.isData3DTexture,Xn=ae.isDataArrayTexture||ae.isData3DTexture;if(O.isDepthTexture){let Yn=ke.get(O),Tn=ke.get(ae),Un=ke.get(Yn.__renderTarget),Kc=ke.get(Tn.__renderTarget);Ae.bindFramebuffer(te.READ_FRAMEBUFFER,Un.__webglFramebuffer),Ae.bindFramebuffer(te.DRAW_FRAMEBUFFER,Kc.__webglFramebuffer);for(let Fs=0;Fs<qe;Fs++)zt&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,ke.get(O).__webglTexture,fe,Xe+Fs),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,ke.get(ae).__webglTexture,Ee,Dt+Fs)),te.blitFramebuffer(Ke,et,Ce,Be,yt,xt,Ce,Be,te.DEPTH_BUFFER_BIT,te.NEAREST);Ae.bindFramebuffer(te.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(fe!==0||O.isRenderTargetTexture||ke.has(O)){let Yn=ke.get(O),Tn=ke.get(ae);Ae.bindFramebuffer(te.READ_FRAMEBUFFER,ft),Ae.bindFramebuffer(te.DRAW_FRAMEBUFFER,Ot);for(let Un=0;Un<qe;Un++)zt?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Yn.__webglTexture,fe,Xe+Un):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Yn.__webglTexture,fe),Xn?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Tn.__webglTexture,Ee,Dt+Un):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Tn.__webglTexture,Ee),fe!==0?te.blitFramebuffer(Ke,et,Ce,Be,yt,xt,Ce,Be,te.COLOR_BUFFER_BIT,te.NEAREST):Xn?te.copyTexSubImage3D($t,Ee,yt,xt,Dt+Un,Ke,et,Ce,Be):te.copyTexSubImage2D($t,Ee,yt,xt,Ke,et,Ce,Be);Ae.bindFramebuffer(te.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else Xn?O.isDataTexture||O.isData3DTexture?te.texSubImage3D($t,Ee,yt,xt,Dt,Ce,Be,qe,Mt,Ye,Tt.data):ae.isCompressedArrayTexture?te.compressedTexSubImage3D($t,Ee,yt,xt,Dt,Ce,Be,qe,Mt,Tt.data):te.texSubImage3D($t,Ee,yt,xt,Dt,Ce,Be,qe,Mt,Ye,Tt):O.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,Ee,yt,xt,Ce,Be,Mt,Ye,Tt.data):O.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,Ee,yt,xt,Tt.width,Tt.height,Mt,Tt.data):te.texSubImage2D(te.TEXTURE_2D,Ee,yt,xt,Ce,Be,Mt,Ye,Tt);te.pixelStorei(te.UNPACK_ROW_LENGTH,Et),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,ai),te.pixelStorei(te.UNPACK_SKIP_PIXELS,xr),te.pixelStorei(te.UNPACK_SKIP_ROWS,zn),te.pixelStorei(te.UNPACK_SKIP_IMAGES,ga),Ee===0&&ae.generateMipmaps&&te.generateMipmap($t),Ae.unbindTexture()},this.copyTextureToTexture3D=function(O,ae,me=null,ge=null,fe=0){return O.isTexture!==!0&&(bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,ge=arguments[1]||null,O=arguments[2],ae=arguments[3],fe=arguments[4]||0),bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ae,me,ge,fe)},this.initRenderTarget=function(O){ke.get(O).__webglFramebuffer===void 0&&Z.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Z.setTextureCube(O,0):O.isData3DTexture?Z.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Z.setTexture2DArray(O,0):Z.setTexture2D(O,0),Ae.unbindTexture()},this.resetState=function(){G=0,X=0,Y=null,Ae.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var{sin:je,cos:tt,PI:ut,pow:ct,abs:sn,max:gn,min:Eu,sqrt:ea}=Math,$e=ut*2,Se=(n,e,t)=>n+(e-n)*t,Yt=n=>gn(0,Eu(1,n));function bn(n,e,t){let i=Yt((t-n)/(e-n));return i*i*(3-2*i)}var Au=n=>new de(...n),fi=(n,e)=>n.map((t,i)=>t+e[i]);function Zt(n,e,t){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[i],r=n[i+1],a=n[gn(0,i-1)],o=n[Eu(i+2,n.length-1)],l=r[0]-s[0],c=Yt((t-s[0])/l),u=1-c,h=(D,g)=>(g[e]-D[e])/(g[0]-D[0]),p=(D,g,f)=>{let S=h(D,g),P=h(g,f);return S*P>0?2*S*P/(S+P):0},x=a===s?h(s,r):p(a,s,r),M=r===o?h(s,r):p(s,r,o);return Se(s[e],r[e],c*c*(3-2*c))+c*u*l*(u*x-c*M)}function qn(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new $s(i);return s.anisotropy=2,s}function Ix(){let n=qn(1024,256,(e,t,i)=>{let s=99491,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=e.createLinearGradient(0,0,0,i);[["0","#101e37"],[".25","#45628a"],[".429","#c4e0f2"],[".46","#405178"],[".48","#121828"],[".51","#040811"],[".54","#21293a"],[".58","#070918"],[".75","#526171"],["1","#000307"]].forEach(([o,l])=>a.addColorStop(+o,l)),e.fillStyle=a,e.fillRect(0,0,t,i);for(let o=0;o<135;o++){let l=Math.floor(r()*t),c=Math.floor(72+r()*43),u=6+Math.floor(r()*18);e.fillStyle=["#091224","#1f2a42","#20304c","#162132"][o%4],e.fillRect(l,c,u,130-c);let h=r()>.5?"#ffc99e":"#89d6ff";for(let p=c+2;p<128;p+=4)for(let x=l+1;x<l+u-1;x+=3)r()>.59&&(e.fillStyle=h,e.globalAlpha=.25+r()*.74,e.fillRect(x,p,2,2));e.globalAlpha=1}for(let[o,l,c,u,h]of[[0,45,95,3,"#9cd9ff"],[120,90,133,3,"#fff0da"],[85,18,260,4,"#88cbff"],[315,51,76,4,"#ffc79d"],[365,73,46,43,"#79ceff"],[440,30,160,3,"#b3e2ff"],[570,59,107,5,"#f6d5ba"],[660,80,40,28,"#fee2ad"],[830,93,155,3,"#aecaff"],[722,29,258,3,"#81acdc"],[960,45,65,3,"#9cd9ff"],[0,132,1024,1,"#e6e8ff"]])e.fillStyle=h,e.shadowColor=h,e.shadowBlur=9,e.fillRect(o,l,c,u),e.shadowBlur=0});return n.wrapS=Gi,n}function ta(n,e){let t=mc.clone(He.fog);return Object.assign(t,{env:{value:Ix()},wrap:{value:n},wingShade:{value:+e},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new de},power:{value:0},progress:{value:0}}),new on({side:Pn,fog:!0,uniforms:t,vertexShader:`
      #include <fog_pars_vertex>
      uniform float wingShade;
      attribute vec3 tint;
      attribute vec2 shine;
      varying vec3 normalW, toEye, base;
      varying vec2 polish;
      varying float occlusion;
      varying vec3 panel;
      void main(){
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        normalW=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        toEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        base=tint;polish=shine;panel=position;
        // Baked-in sill occlusion and the wing's soft shadow across the deck.
        float foot=.72+.28*smoothstep(.10,.56,position.y);
        float wing=.37*smoothstep(1.52,1.83,position.z)*(1.-smoothstep(1.92,2.21,position.z))*(1.-smoothstep(.91,1.06,position.y));
        occlusion=mix(1.,foot-wing*wingShade,step(4.,shine.y));
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform sampler2D env;
      uniform float wrap;
      uniform float dark,stop,wet,power,progress;
      uniform vec3 lamp;
      varying vec3 normalW, toEye,base;
      varying vec2 polish;
      varying float occlusion;
      varying vec3 panel;
      void main(){
        vec3 v=normalize(toEye), n=normalize(normalW);
        if(dot(v,n)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float rim=pow(max(0.,1.-dot(v,n)),3.);
        float gloss=polish.x;
        float lit=dot(n,normalize(vec3(-.38,.83,.46)));
        vec3 light=vec3(.36,.36,.4)+vec3(.55,.53,.55)*max(lit,0.)+vec3(.15,.15,.18)*n.y;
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
        vec3 c=coat*light*(1.08-.28*dark);
        vec3 natural=vec3(1.,.69,.40);
        float under=max(dot(n,lamp),0.);
        float metallic=step(4.,polish.y);
        float ruby=step(.4,coat.r-coat.g);
        c+=coat*power*natural*under*.16;
        c*=1.-metallic*dark*.11;
        c*=1.-ruby*metallic*(.13-.02*dark);
        c+=coat*.13*(1.-abs(n.y))*metallic;
        c*=occlusion;
        vec3 refl=texture2D(env,vec2(atan(r.z,r.x)*.15915494+.5+progress*.002,clamp(r.y*.45+.53,0.,1.))).rgb;
        refl*=refl;
        refl+=vec3(.114,.166,.28)*(1.-dark)*max(0.,r.y);
        float a=max(0.,dot(r,normalize(vec3(-.5,.35,.57))));
        float b=max(0.,dot(r,normalize(vec3(.7,.75,-.38))));
        vec3 spec=vec3(1.,.74,.50)*(pow(a,90.)*.60+pow(a,500.)*1.7)+vec3(.64,.87,1.)*(pow(b,75.)*.5+pow(b,880.)*2.);
        float spot=max(dot(r,lamp),0.);
        spec+=natural*power*(.34*pow(spot,21.)+2.8*pow(spot,420.));
        c+=gloss*((.21+.48*rim+.046*wet)*refl*(.68+.72*coat)+(.102+.048*wet)*rim*vec3(.72,.84,1.)+spec);
        c+=metallic*pow(max(0.,1.-abs(n.y-.033)),12.)*(.035+.14*wet)*refl;
        c-=smoothstep(.76,1.52,c)*(c-.76)*.61;
        if(polish.y>0.&&polish.y<2.) c=base*polish.y*(.99+1.08*stop)+gloss*.08*refl;
        if(polish.y>1.99&&polish.y<3.) c=base*(.16+1.45*stop);
        if(polish.y<0.) c=base*(-polish.y)*(.72+.42*dark);
        gl_FragColor=vec4(c,1.);
        #include <fog_fragment>
      }`})}function Ji(n){let e=[],t=[],i=[],s=[],r=(u,h,p,x)=>{let M=e.length/3;for(let D=0;D<=h;D++)for(let g=0;g<=u;g++){let f=g/u,S=D/h;e.push(...p(f,S));let[P,b=0,B=0]=typeof x=="function"?x(f,S):x;if(t.push((P>>16)/255,(P>>8&255)/255,(P&255)/255),i.push(b,B),g&&D){let G=M+g+D*(u+1),X=G-u-2;s.push(X,X+1,G,G,G-1,X)}}};function a(u,h){r(u[0].length-1,u.length-1,(p,x)=>u[Math.round(x*(u.length-1))][Math.round(p*(u[0].length-1))],h)}function o(u,h,p,x=5){let M,D=[];for(let g=0;g<u.length;g++){let f=Au(u[g]),S=Au(u[Eu(g+1,u.length-1)]).sub(Au(u[gn(g-1,0)])).normalize();M||(M=sn(S.y)>.9?new de(1,0,0):new de(0,1,0));let P=new de().crossVectors(S,M).normalize();M=new de().crossVectors(P,S).normalize(),D.push(Array.from({length:x+1},(b,B)=>f.clone().addScaledVector(M,h*tt(B*$e/x)).addScaledVector(P,h*je(B*$e/x)).toArray()))}a(D,p)}function l([u,h,p],x,M,D,g,f=12){r(f,6,(S,P)=>[u+x*tt(S*$e)*je(P*ut),h+M*tt(P*ut),p+D*je(S*$e)*je(P*ut)],g)}function c(){let u=new Qt;for(let[h,p,x]of[["position",e,3],["tint",t,3],["shine",i,2]])u.setAttribute(h,new qt(p,x));return u.setIndex(s),u.computeVertexNormals(),new It(u,n)}return{surface:r,strip:a,pipe:o,ellipse:l,mesh:c}}var Ge=[790295,.07],ot=[66057,0],rt=[1580329,.18],mt=[11977427,1.12],na=[1120552,1.28],Qn=[659744,1.53],bt=[5331306,.8],we=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i));function dp(n=5,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},a=n===5,o=n===7,l=n===9,c=new Cn,u=ta(+t,!l&&s!==1),h=[e?.paint??(a?16117211:o?2510779:10143282),a?.82:.99,5],p=[1258297,.61],x=[16749340,.5,-.91],M=[16721436,.46,1.03],D=[15529471,.68,-1.1],g=[h[0],h[1],6],f=[1120037,.5],S=[14785094,1.12],P=[1580587,.64],b=[o?16360987:a?16088355:16661031,.72],B=d=>d-Math.sign(d)*(.048*Yt(sn(d)/.89)+(d>0?.282:.122)*Yt((sn(d)-1.68)/(d>0?.55:.535))),{surface:G,pipe:X,strip:Y,ellipse:T,mesh:A}=Ji(u),C=-1.285,I=1.285,U=.338,z=.375,ee=-2.215,F=2.23,J=a?[[ee,.825,.604,.6],[-2.139,.884,.654,.648],[-1.313,.916,.768,.785],[-.814,.901,.838,.816],[.34,.899,.858,.855],[1.281,.918,.887,.894],[2.136,.904,.928,.904],[F,.891,.916,.897]]:o?[[ee,.857,.734,.714],[-2.094,.93,.795,.776],[-1.34,.961,.862,.855],[-.849,.9,.887,.872],[.2,.914,.901,.882],[1.36,.971,.949,.932],[1.891,.944,.968,.936],[F,.91,.944,.915]]:[[ee,.771,.556,.556],[-2.136,.836,.623,.621],[-1.679,.896,.761,.774],[-1.283,.913,.804,.806],[-.862,.874,.818,.806],[.05,.877,.852,.855],[1.3,.931,.884,.915],[2.095,.919,.928,.907],[F,.835,.94,.875]],W=d=>Zt(J,1,d),Q=d=>Zt(J,2,d),K=d=>Zt(J,3,d);function oe(d,y,_){let R=ct(sn(d)/.932,a?10:o?6:4);return y+bn(-1.73,ee,y)*(R*(a?.034:o?.116:.189)+.024*ct((_-.39)/.29,2))-bn(1.74,F,y)*(R*(a?.028:o?.098:.158)+.018*ct((_-.51)/.38,2))}function ce(d,y,_){return[d,y,oe(d,_,y)]}function ue(d){let y=W(d),_=Q(d),R=K(d),H=sn(sn(d)-I),w=1-bn(.38,.55,H),L=H<z?U+ea(gn(0,z*z-H*H)):.133,N=R-.05,k=gn(L,N-.22),V=(1-w)*.043;return[[0,_],[y*.36,_-.004],[y*.6,_-.013],[y*.74,_-.021],[y*.85,Se(R,_,.28)],[y*.92,R],[y*.966,R-.011],[y*.987,R-.027],[y*.996,N],[y,Se(N,k,.33)],[y,Se(N,k,.75)],[y-.002,k],[y-V*.43,Se(k,L,.33)],[y-V,Se(k,L,.73)],[y-V*.7,Se(k,L,.84)],[y-.012,Se(k,L,.92)],[y-.024,L]]}let ne=[...we(8,d=>Se(ee,C-z-.002,d)),...we(26,d=>C-z*tt(d*ut)),...we(19,d=>Se(C+z+.002,I-z-.002,d)),...we(26,d=>I-z*tt(d*ut)),...we(9,d=>Se(I+z+.002,F,d))];for(let d of[-1,1]){let y=ne.map(N=>ue(N).map(([k,V])=>ce(d*k,V,N)));Y(y,h);for(let N of[C,I]){let k=we(26,V=>{let ie=N-z*tt(V*ut),j=U+z*je(V*ut);return[d*(W(ie)-.024),j,ie]});Y([k,k.map(([V,ie,j])=>[d*.69,ie,j])],Ge),Y([k,k.map(([V,ie,j],le)=>[d*(W(j)-.003),ie+.015*je(le*ut/26),j-.015*tt(le*ut/26)])],h),Y([k.map(([V,ie,j])=>[d*.7,ie,j]),k.map(([V,ie,j])=>[d*.7,.136,j])],ot)}let _=we(9,N=>{let k=Se(-.906,.906,N),V=d*(W(k)-.015);return[[V-d*.03,.205,k],[V+.014*d,.167,k],[V+.033*d,.135,k],[V+.02*d,.108,k],[V-.02*d,.11,k]]});Y(_,a?p:h),Y([_.map(N=>N[3]),_.map(N=>[N[3][0],.098,N[3][2]])],rt);let R=(N,k,V=0)=>{let ie=ue(N).slice(8),j=0;for(;j<ie.length-2&&k<ie[j+1][1];)j++;let le=ie[j],$=ie[j+1];return ce(d*(Se(le[0],$[0],Yt((le[1]-k)/gn(1e-4,le[1]-$[1])))+V),k,N)},H=N=>X(N.map(([k,V])=>R(k,V,.008)),.004,Ge,4),w=(N,k)=>{let V=R(N,k,.006);T(V,.014,.03,.091,Ge),T(fi(V,[d*.015,.004,0]),.014,.017,.079,a?bt:g)};o?(H([[-.733,.824],[-.741,.459],[-.723,.292],[-.644,.236],[.115,.239],[.133,.704],[.156,.841]]),H([[.115,.239],[.69,.239],[.818,.31],[.902,.517],[.99,.669],[1.135,.767],[1.167,.848]]),w(-.028,.761),w(.876,.762)):(H([[-.806,.77],[-.802,.45],[-.748,.273],[-.627,.225],[.477,.231],[.594,.307],[.673,.695],[.681,.826]]),w(.51,.735));let L=(N,k,V,ie)=>{for(let[j,le]of[[ee,-1.665],[-.904,.904],[1.666,F]])Y(we(23,$=>{let be=Se(j,le,$);return[R(be,N,.001),R(be,N-.006,ie),R(be,N-k,ie),R(be,N-k-.008,.001)]}),V)};a?(L(.459,.286,p,.018),L(.475,.039,Ge,.025),L(.516,.013,p,.016),L(.352,.012,bt,.021)):o?(L(.505,.04,g,.014),L(.467,.011,Ge,.012)):L(.494,.036,rt,.016);for(let N of[-1.823,1.849]){let k=R(N,.571,.004);T(k,.008,.02,.072,Ge),T(fi(k,[d*.005,0,0]),.007,.013,.063,[N<0?14912035:14292250,.63,-.61])}X(we(12,N=>R(Se(1.604,2.225,N),.555+.004*je(ut*N),.002)),.0028,Ge,4),X(we(12,N=>R(Se(-2.195,-1.67,N),.38+.022*N,.002)),.0028,rt,4),Y(we(10,N=>{let k=Se(1.668,2.223,N),V=d*(W(k)-.025);return[ce(V,.137,k),ce(V-.017*d,.115,k),ce(d*.671,.126,k)]}),rt),X(we(17,N=>{let k=Se(-2.03,-.906,N);return ce(d*W(k)*.59,Q(k)-.011,k)}),.003,rt,4)}for(let d of[ee,F]){let y=ue(d).slice(0,9);y.unshift(...y.slice(1).reverse().map(([R,H])=>[-R,H]));let _=we(5,R=>y.map(([H,w])=>ce(H*(1-R*.014),Se(w,.133,R),d)));Y(_,h),Y([_[5],_[5].map(([R,H,w])=>[R,.103,w])],Ge);for(let R of[-1,1]){let H=ue(d).slice(8),w=H[0][0],L=H[0][1];Y(H.map(([V,ie])=>[ce(R*V,ie,d),ce(R*w*(1-.014*(L-ie)/(L-.133)),ie,d)]),h);let N=R*(W(d)-.018),k=d>0?.16:.186;Y([[[N,.14,d-Math.sign(d)*k],[N,.103,d-Math.sign(d)*k]],[ce(N,.14,d),ce(N,.103,d)]],h)}}G(1,1,(d,y)=>[Se(-.754,.754,d),.142,Se(ee+.14,F-.14,y)],ot);let re=a?[[0,-.98,.797,.781],[.19,-.51,1.117,.687],[.315,-.206,1.302,.616],[.347,-.109,1.333,.613],[.54,.707,1.351,.631],[.629,1.073,1.34,.637],[.666,1.178,1.306,.645],[.932,1.945,.978,.739],[1,2.081,.896,.772]]:o?[[0,-1.001,.839,.748],[.14,-.643,1.193,.668],[.301,-.309,1.413,.642],[.406,-.024,1.455,.643],[.598,.67,1.45,.658],[.705,.978,1.403,.67],[.872,1.391,1.139,.706],[1,1.625,.913,.754]]:[[0,-1.286,.734,.755],[.119,-.942,1.004,.703],[.312,-.287,1.299,.627],[.451,.134,1.367,.632],[.592,.878,1.373,.641],[.723,1.506,1.353,.663],[.788,1.731,1.302,.683],[.881,2.021,1.152,.725],[1,2.206,.898,.771]];function he(d,y,_,R=0){let H=Zt(re,1,d),w=Zt(re,2,d),L=Zt(re,3,d),N=Yt(y/.76),k=Yt((y-.76)/.24),V=H+ct(y,2.5)*(a?.122-.253*d:.203-.437*d),ie=Se(Q(V),K(V),.62)-.016,j=L*N,le=w-(a?.022:.042)*N*N;if(y>.76){let $=W(V)*.908;j=L+($-L)*ct(k,a?.96:.75),le=Se(le,ie,k*k*.57+k*.43)}return[_*(j+R*y),le+R*(1-.58*k),V]}for(let d of[-1,1]){let y=function(w,L,N,k){for(let V of[!0,!1])G(10,8,(ie,j)=>{let le=ie*(V?.75:.728),$=ie**11,be=V?0:.012;return he(Se(w+N*ie*ie+be+.019*$,L+k*ie*ie-be-.022*$,j),le,d,V?.004:.007)},V?Ge:Qn)},_=function(w,L,N){let k=N?0:.01,V=N?0:.008;G(15,7,(ie,j)=>{let le=.8+V,$=.985-V,be=w+k+(w<.33?.073*ct(1-j,3):.007*(1-j)),pe=L-k-(L>.65?.087*ct(1-j,2):.005*j),Me=Se(be,pe,ie),Oe=Se(le,$,j);return Oe+=ct(1-ie,11)*.015*(.58-j)+ct(ie,11)*.023*(.46-j),he(Me,Oe,d,N?.004:.008)},N?ot:na)};G(32,20,(w,L)=>he(w,L,d),h),y(.026,a?.324:.329,.02,-.006),y(l?.758:a?.639:.718,.958,.019,-.034);let R=a?.549:o?.45:.541,H=a?.837:o?.866:.815;_(.082,H,!0),_(.083,R,!1),_(R,H,!1),o&&X(we(9,w=>he(.789,.8+w*.184,d,.011)),.012,rt,4);for(let w of we(6,L=>Se(l?.79:a?.681:.763,.913,L)))X(we(7,L=>he(w+.004*L*L,L*.683,d,.009)),.001,[1645344,.18],3);X(we(23,w=>he(Se(.085,H,w),.99,d,.005)),a?.014:.009,rt),X(we(15,w=>he(Se(.075,.324,w),.764,d,.004)),.009,a?Ge:h),X([[d*.776,o?.927:.85,-.614],[d*.921,.872,-.59],[d*.958,.902,-.594]],.028,Ge),T([d*.964,.928,-.596],.123,.064,.079,a?p:h,14),T([d*.966,.92,-.554],.112,.054,.044,rt),T([d*.966,.921,-.548],.105,.047,.044,[6254984,1.24])}if(!o){for(let d of[-1,1]){let y=l?.832:.884;G(10,2,(_,R)=>he(y+.04*R,.219*_,d,.014),Ge),G(10,2,(_,R)=>he(y+.007+.026*R,.195*_,d,.019),[16717586,.2,2.5])}X(we(10,d=>he(.94-.064*d,.631*d,1,.023)),.008,Ge,4),X(we(9,d=>he(.915-.009*d,.189+.485*d,1,.024)),.006,rt,4)}function se(d,y,_,R,H,w,L=0){Y(we(24,N=>{let k=Se(-d,d,N),V=k*k/(d*d),ie=y+.026*V,j=_+L*V;return[[k,ie,j-R],[k,ie+.033,j-R+.035],[k,ie+.036+H,j],[k,ie+H,j],[k,ie,j-R]]}),w)}if(s===2){let d=l?1.531:1.355;for(let y of[-1,1]){Y(we(5,w=>{let L=y*(.45+.083*w),N=Se(l?1.272:.877,d+.022,w),k=(l?1.64:1.917)+(l?.437:.243)*w;return[[L-.018,N,k-.08],[L-.018,N,k+.08],[L+.018,N,k+.08],[L+.018,N,k-.08],[L-.018,N,k-.08]]}),f);let _=.965*y,R=[[_,d-.04,1.97],[_,d+.072,1.938],[_,d+.137,2.343],[_,d-.047,2.358],[_,d-.093,2.26],[_,d-.04,1.97]],H=R.map(([w,L,N])=>[w+.018*y,L,N]);Y([R,H],b),Y([R,R.map(()=>[_,d,2.16])],f),Y([H,H.map(()=>[_+.018*y,d,2.16])],f),Y([H.slice(1,3),H.slice(1,3).map(([w,L,N])=>[w+.005*y,L-.029,N])],b)}se(.97,d,2.325,.32,.052,f,-.038),se(.939,d+.087,2.329,.052,.009,b,-.038)}else if(s===0&&l){se(.737,1.33,2.041,.447,.012,g,-.042),se(.72,1.317,2.037,.158,.011,f,-.042);for(let d of[-1,1])Y(we(9,y=>{let _=d*(.593+.087*y),R=1.244+y*.117,H=1.696+.08*y;return[[_-.019,R,H-.104],[_-.022,R,H+.141],[_+.022,R,H+.141],[_+.016,R,H-.104],[_-.019,R,H-.104]]}),g)}else if(s===0&&o){for(let d of[-1,1])Y(we(16,y=>{let _=d*(.688+.072*y),R=.878+.535*y,H=1.922+.13*y,w=.265-.127*je(y*ut*.63);return[[_-.032,R,H-w],[_-.043,R,H+.127],[_-.028,R,H+.144],[_+.031,R,H+.144],[_+.043,R,H+.126],[_+.043,R,H-w],[_+.005,R,H-w-.025],[_-.032,R,H-w]]}),g);se(.796,1.358,2.214,.328,.032,g,-.024),se(.733,1.327,2.216,.108,.027,f,-.02),se(.702,.941,2.194,.213,.031,g,-.035)}else s===0&&(se(.876,.903,2.325,.258,.052,p,-.054),se(.874,.963,2.331,.079,.017,Ge,-.06));let ve=(d,y,_,R)=>oe(d,_?F:ee,y)+(_?1:-1)*R;function xe(d,y,_,R,H,w,L,N=!0,k=0,V=0){let ie=[];for(let le=0;le<4;le++)for(let $=0;$<=3;$++){let be=(le+$/3)*ut*.5,pe=(le===0||le===3?1:-1)*(_-H)+H*tt(be),Me=(le<2?1:-1)*(R-H)+H*je(be);ie.push([pe,Me])}ie.push(ie[0]);let j=we(2,le=>ie.map(([$,be])=>{let pe=d+$*le*(1+be*k),Me=y+le*(be+$*V);return[pe,Me,ve(pe,Me,N,w)]}));Y(j,L)}function _e(d,y,_){Y(d.map(([R,H,w])=>we(28,L=>{let N=Se(-w,w,L);return[N,R,ve(N,R,y,H)]})),_)}let Te=a?p:h;_e([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,Te);for(let d of[-1,1])Y([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([y,_,R])=>[[d*R,y,ve(R,y,!0,_)],[d*(R+.01),y,ve(R+.01,y,!0,-.005)]]),Te),xe(d*.661,.27,.108,.015,.013,.053,Ge),xe(d*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);_e([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,rt),_e([[.173,.068,.769],[.156,.07,.759]],!0,Ge);for(let d=-2;d<=2;d++){let y=d*.156;Y([[[y-.008,.184,2.289],[y-.008,.115,2.311],[y-.008,.113,2.203]],[[y+.008,.184,2.289],[y+.008,.115,2.311],[y+.008,.113,2.203]]],rt)}if(r){_e([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,f),_e([[.117,.211,.904],[.097,.208,.913]],!1,b),_e([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,f),_e([[.096,.139,.904],[.078,.143,.906]],!0,b);for(let d of[-1,1]){Y(we(12,y=>{let _=Se(-.922,.92,y),R=.958+.043*ct(y,6);return[[d*.857,.167,_],[d*R,.125,_],[d*R,.072,_],[d*.858,.074,_]]}),f),Y(we(12,y=>{let _=Se(-.922,.92,y),R=.961+.043*ct(y,6);return[[d*R,.108,_],[d*R,.079,_]]}),b),Y([[[d*.895,.119,-2.242],[d*.924,.226,-2.089],[d*.91,.101,-1.984]],[[d*.88,.12,-2.241],[d*.908,.233,-2.087],[d*.894,.101,-1.988]]],f);for(let y=0;y<3;y++){let _=d*(.083+y*.143);Y([[[_,.178,2.342],[_,.059,2.416],[_,.063,2.127]],[[_+.022,.178,2.342],[_+.022,.059,2.416],[_+.022,.063,2.127]]],P)}}}_e([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,Te),_e([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,rt),xe(0,.26,.464,.116,.053,.072,ot,!1,-.65);for(let d=0;d<5;d++)xe(0,.195+.031*d,.412,.004,.003,.077,bt,!1);xe(0,.361,.374,.153,.044,.059,f,!0,.29),xe(0,.361,.347,.137,.042,.066,rt,!0,.24),xe(0,.363,.276,.084,.008,.076,ot);let ye=(d,y,_,R,H,w,L,N=0)=>{Y(we(12,k=>{let V=d+Se(-R,R,k),ie=y-.018*ct(k*2-1,8),j=_+.009*ct(k*2-1,8);return[[V,ie-H,j],[V,ie+H-.011,j],[V,ie+H,j+.014],[V,ie+H-N,j+w],[V,ie-H,j+w],[V,ie-H,j]]}),L);for(let k of[d-R,d+R])Y([[[k,y-H,_+.008],[k,y+H-.021,_+.008]],[[k,y-H,_+w],[k,y+H-.018-N,_+w]]],L)};if(a){_e([[.541,.003,.819],[.52,.034,.864],[.466,.057,.865],[.311,.055,.873],[.156,.032,.848],[.134,-.032,.81]],!1,p),_e([[.494,.061,.862],[.456,.061,.858]],!1,Ge),_e([[.502,.053,.853],[.464,.059,.853]],!0,Ge),xe(0,.71,.854,.113,.021,.021,Ge),xe(0,.71,.319,.094,.012,.027,[4334121,.81]);for(let d of[-.158,-.081,0,.081,.158])xe(d,.709,.022,.012,.004,.032,mt);xe(0,.543,.362,.061,.011,.061,ot,!1);for(let d of[.501,.529,.557,.585])xe(0,d,.351,.004,.003,.065,bt,!1)}else if(o){ye(0,.825,-1.561,.319,.126,.536,h,.094),ye(0,.872,-1.568,.273,.057,.086,Ge,.015),ye(0,.867,-1.572,.257,.043,.061,ot);for(let d of[-.19,-.063,.063,.19])ye(d,.866,-1.574,.006,.041,.025,bt);xe(0,.586,.345,.112,.043,.024,Ge,!1,1.31);for(let d of[.514,.553,.592,.631,.67])xe(0,d,.285,.006,.005,.032,bt,!1);xe(0,.583,.064,.027,.026,.037,mt,!1),xe(0,.583,.054,.02,.018,.041,Qn,!1),xe(0,.828,.213,.026,.017,.024,Ge),xe(0,.828,.199,.014,.011,.031,[16720914,.1,2.5]),xe(0,.717,.067,.024,.022,.022,mt),xe(0,.717,.057,.018,.016,.027,Qn)}else xe(0,.452,.252,.047,.036,.018,Ge,!1,.83),xe(0,.45,.215,.007,.005,.024,bt,!1),xe(0,.751,.119,.026,.018,.032,Ge),xe(0,.751,.103,.01,.009,.038,bt),_e([[.488,.061,.843],[.452,.062,.848]],!0,rt);for(let d of[-1,1]){if(!a){let y=l?.412:.329;X([[d*(y+.024),.858,ve(y+.024,.858,!0,.019)],[d*y,.819,ve(y,.819,!0,.017)],[d*(y-.019),.609,ve(y-.019,.609,!0,.018)],[d*(y-.063),.562,ve(y-.063,.562,!0,.021)],[0,.562,ve(0,.562,!0,.021)]],.0045,P,4)}if(a){let y=d*.548;ye(y,.696,-2.076,.203,.166,.482,Ge,.163),ye(y,.845,-2.093,.209,.023,.461,g,.156),ye(y,.742,-2.086,.169,.099,.074,bt),ye(y,.742,-2.092,.15,.087,.037,mt),ye(y,.741,-2.098,.137,.077,.012,[15857919,.39,-1.13]);for(let _=-3;_<=3;_++){let R=y+.034*_;X([[R,.682,-2.1],[R,.799,-2.1]],.002,[12702685,.74,-.83],4)}xe(d*.596,.541,.198,.045,.012,.064,ot,!1),xe(d*.526,.541,.116,.03,.008,.068,[15981238,.58,-.83],!1),xe(d*.714,.541,.053,.03,.008,.068,x,!1),xe(d*.59,.289,.136,.068,.012,.079,ot,!1),xe(d*.59,.289,.115,.054,.009,.086,[16764530,.46,-.94],!1),xe(d*.57,.712,.244,.097,.012,.034,[6558500,.59]);for(let _ of[.667,.733,.782])xe(d*.537,_,.183,_===.667?.028:.018,.005,.039,M),xe(d*.764,_,.043,_===.667?.028:.018,.005,.039,_===.667?M:x);xe(d*.378,.668,.036,.023,.005,.042,mt)}else if(o){xe(d*.598,.575,.242,.105,.029,.015,Ge,!1,.28,d*.104),xe(d*.595,.575,.229,.094,.022,.021,mt,!1,.28,d*.104),xe(d*.551,.575,.175,.081,.019,.027,D,!1,.28,d*.104),xe(d*.779,.598,.037,.082,.017,.028,x,!1,.28,d*.1),xe(d*.651,.269,.161,.14,.086,.063,g,!1),xe(d*.651,.269,.128,.128,.128,.072,ot,!1),xe(d*.651,.269,.11,.11,.11,.079,mt,!1),xe(d*.651,.269,.097,.097,.097,.084,[16767059,.63,-.97],!1),xe(d*.607,.707,.263,.139,.032,.017,Ge,!0,.23,d*.053),xe(d*.607,.707,.253,.126,.023,.026,[8718617,.6],!0,.23,d*.053);for(let y=0;y<3;y++){let _=d*(.455+.154*y),R=.711+.009*(y-1);xe(_,R+.057,.073,.048,.011,.036,y===0?mt:y===1?x:M),xe(_,R-.049,.072,.042,.009,.038,M),xe(_,R-.04,.065,.01,.008,.042,[16745306,.42,.94])}for(let y=0;y<3;y++){let _=-1.543+.096*y;ye(d*.476,Q(_)-.018,_,.097,.021,.053,P,.008)}}else xe(d*.538,.467,.239,.081,.071,.014,Ge,!1,.41,d*.157),xe(d*.538,.467,.223,.071,.063,.021,mt,!1,.41,d*.157),xe(d*.49,.459,.169,.061,.054,.029,D,!1,.4,d*.157),xe(d*.704,.495,.043,.047,.038,.032,x,!1,.4,d*.157),xe(d*.607,.259,.117,.056,.046,.062,ot,!1),xe(d*.607,.259,.088,.018,.014,.068,bt,!1),xe(d*.633,.712,.202,.149,.068,.017,Ge,!0,.25,d*.08),xe(d*.633,.712,.193,.138,.059,.026,[7210521,.51],!0,.25,d*.08),xe(d*.633,.775,.171,.054,.036,.034,M,!0,0,d*.087),xe(d*.637,.698,.162,.023,.016,.034,mt,!0,0,d*.087),xe(d*.739,.706,.064,.024,.018,.038,x,!0,0,d*.087),xe(d*.63,.635,.149,.032,.026,.035,M,!0,0,d*.087)}for(let d=0;d<(l?2:1);d++){let y=o?.563:-.624+.128*d,_=(R,H,w)=>Y([R,H].map(([L,N])=>we(18,k=>[y+(o?1.31:1)*L*tt(k*$e),.158+(o?1.31:1)*L*je(k*$e),N])),w);_([.063,2.121],[.063,2.337],bt),_([.063,2.337],[.052,2.341],mt),_([.052,2.341],[.05,2.261],Ge),_([.05,2.261],[0,2.259],ot)}let Ie=[];function te(d){let y=Ji(u),_=(L,N,k=28)=>y.strip(L.map(([V,ie])=>we(k,j=>[d*ie,tt($e*j)*V,je($e*j)*V])),N);_([[0,-.116],[.297,-.116],[.324,-.103],[.338,-.078],[.338,.068],[.328,.101],[.314,.121],[.295,.127],[.263,.123],[.243,.12],[.244,.071]],[1513761,.21]),_([[.304,.126],[.302,.128],[.298,.128]],[2369594,.2]),_([[.263,.123],[.257,.125],[.254,.126]],Ge),_([[.25,.113],[.246,.129],[.233,.129],[.225,.121]],i===1||!i&&o?S:i===2?[16185076,.98]:mt),_([[.225,.121],[.221,.107],[.221,.065],[0,.065]],rt),_([[.186,.073],[.163,.076],[.108,.076],[.077,.071]],[4277844,.19]),_([[.078,.075],[.062,.118],[.048,.122]],bt,18),_([[.048,.122],[.037,.131],[0,.132]],Ge,18);let R=a?8:o?11:5,H=a?[4739930,.8]:o?[16039256,1.1]:[14277846,.95];if(!i&&a&&(_([[.229,.125],[.218,.13],[.202,.118],[.183,.111]],mt),_([[.09,.119],[.064,.124],[.057,.126]],bt)),i===1&&(R=6,H=S),i===2&&(R=14,H=[16316653,1.04]),i===3){R=5,H=[1251623,.58],_([[.227,.119],[.216,.127],[.195,.114],[.18,.105]],mt),_([[.069,.124],[.049,.124],[.047,.129]],b);for(let L=0;L<18;L++){let N=$e*L/18;y.ellipse([d*.128,.218*tt(N),.218*je(N)],.004,.006,.006,bt,4)}}for(let L=0;L<R;L++){let N=L*$e/R,k=(j,le,$)=>[d*$,j*tt(N)+le*je(N),j*je(N)-le*tt(N)],ie=[[.042,.035,.012,.111],[.072,.037,.011,.124],[.192,.022,.026,.132],[.228,.03,.024,.116]].map(([j,le,$,be])=>(i===2?le*=.43:i===1?(le*=.87,be-=j<.1?.009:0):i===3?(le*=1.12,be=.097+.04*j):o?le*=.56:a?(le*=.82,$=0,be=.099+j*.064):(le*=1.26,$-=j*j*1.3),[[-le,.081],[-le,be-.016],[-le+.007,be],[le-.007,be],[le,be-.016],[le,.081]].map(([pe,Me])=>k(j,pe+$*.3,Me))));y.strip(ie,H)}for(let L=0;L<5;L++)w(L*$e/5);function w(L){let N=[[.008,.122],[.007,.128],[0,.128]].map(([k,V])=>we(6,ie=>[d*V,.052*tt(L)+k*tt($e*ie),.052*je(L)+k*je($e*ie)]));y.strip(N,mt)}return y.mesh()}for(let d of[-1,1]){let y=te(d);for(let _ of[C,I]){let R=_===C?y:y.clone();R.position.set(d*(_===C?.796:.81),U,_),R.rotation.order="YXZ",c.add(R),Ie.push(R),T([R.position.x+d*.084,U+.018,_+.139],.014,.087,.035,[11605772,.4],9)}}if(c.add(A()),l){let d=c.children.at(-1).geometry,y=d.attributes.position;for(let _=0;_<y.count;_++)y.setZ(_,B(y.getZ(_)));d.computeVertexNormals();for(let _ of Ie)_.position.z=B(_.position.z)}let De=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(a?"NP 0085":o?"NP 0207":"NP 0018"),Le=qn(512,142,(d,y,_)=>{d.fillStyle="#f9ae19",d.fillRect(0,0,y,_),d.fillStyle="#121317",d.font="bold 122px Arial, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(De,256,79,469);for(let R of[11,501])for(let H of[12,130])d.beginPath(),d.arc(R,H,4,0,$e),d.fill()});Le.colorSpace=kt;let Pe=new It(new pn(.516,.143),new an({map:Le}));Pe.position.set(0,.363,F+.081-(l?.33:0)),c.add(Pe);let Ae=qn(128,256,(d,y,_)=>{d.filter="blur(7px)",d.fillStyle="#000",d.fillRect(19,22,y-38,_-44)}),Ze=new It(new pn(2.98,5.68),new an({transparent:!0,map:Ae,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l&&(Ze.scale.y=.88),Ze.position.y=.013,Ze.rotation.x=-ut*.5,Ze.renderOrder=-2,c.add(Ze);let ke=qn(128,256,(d,y,_)=>{for(let R of[!1,!0]){let H=d.createRadialGradient(64,64,0,64,64,64);for(let[w,L]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])H.addColorStop(w,(R?"rgba(180,218,255,":"rgba(252,18,8,")+L+")");d.fillStyle=H,d.fillRect(0,0,y,_/2),d.translate(0,_/2)}});ke.colorSpace=kt;let Z=new an({transparent:!0,blending:Fn,map:ke,depthWrite:!1,vertexColors:!0}),m=Z.clone();function q(d,y,_,R,H,w,L){let N=new Qt,k=[],V=[],ie=[];for(let $ of[-1,1])for(let be of[!1,!0]){let pe=k.length/3;for(let Me=0;Me<4;Me++){let Oe=Me%2,ze=Me>>1,it=$*(be?.539:.584)+d*(Oe-.5)*(be&&!w?-1:1),Pt=y*(ze-.5),Jt=0;be&&w?Pt+=2*H+.32:be?(Pt=Pt*.78+(a?.742:o?.575:.467)-R,Jt=ee-.045-H+(l?.17:a?.136:0)):l&&(Jt=-.33),k.push(it,Pt,Jt),V.push(Oe,(be?0:.5)+ze*.5)}ie.push(pe,pe+1,pe+2,pe+2,pe+1,pe+3)}N.setIndex(ie),N.setAttribute("position",new qt(k,3)),N.setAttribute("uv",new qt(V,2));let j=new Wt(new Float32Array(16*4).fill(1),4);N.setAttribute("color",j);let le=new It(N,_);return le.position.set(0,R,H),le.rotation.x=w,le.renderOrder=L,c.add(le),($,be)=>{if(!(j.getW(0)===Math.fround($)&&j.getW(4)===Math.fround(be))){for(let pe=0;pe<16;pe++)j.setW(pe,pe&4?be:$);j.needsUpdate=!0}}}let v=q(.86,.55,Z,.71,F+.079,0,2),E=q(.9,3.7,m,.017,2.68,-ut/2,1);return c.userData.update=({speed:d=0,brake:y=0,steer:_=0,rain:R=!1,night:H=!0,dt:w=.016,s:L,period:N=40})=>{u.uniforms.stop.value=y,u.uniforms.dark.value=H?1:0,u.uniforms.wet.value=R?1:0;let k=(L??0)%N,V=k>N*.5?k-N:k;u.uniforms.lamp.value.set(-2.15,5.7,V).normalize().applyQuaternion(c.quaternion),u.uniforms.power.value=H?L===void 0?.55:Math.exp(-V*V*.007):0,u.uniforms.progress.value=L??0,v((H?.57:.16)+y*.65,H?.65:.11),E(R?(H?.6:.22)+y*.35:(H?.18:.04)+y*.22,R?H?.46:.12:H?.09:.015);for(let ie of Ie)ie.rotation.x=(ie.rotation.x-w*d/(3.6*U))%$e,ie.position.z<0&&(ie.rotation.y=-.35*_)},c.userData.update({}),c}function pp(n,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},a=n===8,o=new Cn,l=ta(+t,s!==1),c=[e?.paint??(a?432011:16738334),a?1.12:.96,5],u=[c[0],c[1],6],h=[1120037,.5],p=[14785094,1.12],x=[1580587,.64],M=[a?16038980:16728342,.72],D=v=>v-Math.sign(v)*((a?.072:.044)*Yt(sn(v)/.89)+(a?v>0?.168:.119:v>0?.073:.022)*Yt((sn(v)-1.68)/(v>0?.55:.535))),{surface:g,pipe:f,strip:S,ellipse:P,mesh:b}=Ji(l),B=-1.285,G=1.285,X=.338,Y=.375,T=-2.215,A=2.23,C=a?[[T,.842,.515,.498],[-2.01,.878,.569,.569],[-1.52,.91,.728,.758],[-1.285,.923,.757,.79],[-.88,.88,.777,.788],[.045,.859,.789,.792],[.78,.934,.827,.861],[1.285,.956,.84,.889],[1.766,.926,.856,.893],[A,.865,.867,.855]]:[[T,.785,.529,.52],[-2.062,.854,.573,.581],[-1.713,.906,.662,.706],[-1.287,.942,.737,.793],[-.976,.91,.762,.762],[-.324,.858,.775,.712],[.217,.864,.765,.739],[.852,.935,.809,.849],[1.294,.979,.855,.929],[1.671,.956,.872,.903],[2.025,.905,.859,.858],[A,.848,.821,.806]],I=v=>Zt(C,1,v),U=v=>Zt(C,2,v),z=v=>Zt(C,3,v);function ee(v,E,d){let y=ct(sn(v)/.932,a?6:3);return E+bn(-1.73,T,E)*(y*(a?.078:.232)+.021*ct((d-.39)/.29,2))-bn(1.74,A,E)*(y*(a?.061:.19)+.019*ct((d-.51)/.38,2))}function F(v,E,d){return[v,E,ee(v,d,E)]}function J(v){let E=I(v),d=U(v),y=z(v),_=sn(sn(v)-G),R=1-bn(.38,.55,_),H=_<Y?X+ea(gn(0,Y*Y-_*_)):.133,w=y-.05,L=gn(H,w-.22),N=(1-R)*.043,k=a?.014:.038;return[[0,d],[E*.36,d-.004],[E*.6,d-.013],[E*.74,Se(d,y,a?.13:.51)-.011],[E*.85,Se(d,y,.85)],[E*.92,y],[E*.966,y-k*.34],[E*.987,y-k],[E*.996,w],[E,Se(w,L,.33)],[E,Se(w,L,.75)],[E-.002,L],[E-N*.43,Se(L,H,.33)],[E-N,Se(L,H,.73)],[E-N*.7,Se(L,H,.84)],[E-.012,Se(L,H,.92)],[E-.024,H]]}let W=[...we(8,v=>Se(T,B-Y-.002,v)),...we(26,v=>B-Y*tt(v*ut)),...we(19,v=>Se(B+Y+.002,G-Y-.002,v)),...we(26,v=>G-Y*tt(v*ut)),...we(9,v=>Se(G+Y+.002,A,v))];for(let v of[-1,1]){let E=W.map(w=>J(w).map(([L,N])=>F(v*L,N,w)));S(E,c);for(let w of[B,G]){let L=we(26,N=>{let k=w-Y*tt(N*ut),V=X+Y*je(N*ut);return[v*(I(k)-.024),V,k]});S([L,L.map(([N,k,V])=>[v*.69,k,V])],Ge),S([L,L.map(([N,k,V],ie)=>[v*(I(V)-.003),k+.015*je(ie*ut/26),V-.015*tt(ie*ut/26)])],c),S([L.map(([N,k,V])=>[v*.7,k,V]),L.map(([N,k,V])=>[v*.7,.136,V])],ot)}let d=we(9,w=>{let L=Se(-.906,.906,w),N=v*(I(L)-.015);return[[N-v*.03,.205,L],[N+.014*v,.167,L],[N+.033*v,.135,L],[N+.02*v,.108,L],[N-.02*v,.11,L]]});S(d,c),S([d.map(w=>w[3]),d.map(w=>[w[3][0],.098,w[3][2]])],rt);let y=(w,L,N=0)=>{let k=J(w).slice(8),V=0;for(;V<k.length-2&&L<k[V+1][1];)V++;let ie=k[V],j=k[V+1];return F(v*(Se(ie[0],j[0],Yt((ie[1]-L)/gn(1e-4,ie[1]-j[1])))+N),L,w)},_=a?-.84:-.559,R=a?.246:.697;f([y(_,.701,.005),y(_,.47,.006),y(_+.04,.301,.006),...we(13,w=>y(Se(_+.126,R-.071,w),.239,.007)),y(R,.321,.007),y(R+.026,.543,.006),y(R,.72,.006)],.0043,Ge,4);let H=y(R-.126,a?.694:.676,.01);if(P(H,.013,.023,.096,Ge),P(fi(H,[v*.013,.003,0]),.015,.016,.079,u),a){let w=(L,N,k=0)=>{let V=Se(.286+.151*N,.84-.017*N,L),ie=Se(.27+.058*L,.639+.088*L,N),j=.051*(1-L)**.35;return y(V,ie,j+k)};g(11,7,(L,N)=>w(L,N),ot);for(let L of[0,1])S(we(12,N=>[w(N,L),w(N,L,.027),w(N,L+(L?.15:-.21),.003),w(N,L+(L?.24:-.28),-.074)]),u);S(we(8,L=>[w(0,L),w(0,L,.023),w(-.153,L,-.011),w(-.265,L,-.083)]),c);for(let L of[.33,.66])S(we(8,N=>[w(N,L,.012),w(N,L+.05,.018),w(N,L+.06,0)]),rt);f(we(10,L=>y(Se(-.891,.886,L),.752+.01*L,.002)),.006,u)}else{let w=(L,N)=>y(-.877+.037*N+.189*L*(1-N*.18),.606-.303*N-.024*L,.008+.009*(1-L));g(5,8,w,Ge),S(we(9,L=>[w(0,L),y(-.895+.046*L,.606-.303*L,.031),y(-.924+.044*L,.613-.318*L,-.008)]),u);for(let L=1;L<4;L++)f(we(6,N=>w(N,L*.24)),.006,bt,4);f(we(20,L=>y(Se(-.679,.765,L),.281+.142*ct(L,3),.002)),.006,u,5)}for(let w of[-1.823,1.849]){let L=y(w,.442,.004);P(L,.008,.02,.072,Ge),P(fi(L,[v*.005,0,0]),.007,.013,.063,[w<0?14912035:14292250,.63,-.61])}f(we(12,w=>y(Se(1.604,2.225,w),.555+.004*je(ut*w),.002)),.0028,Ge,4),f(we(12,w=>y(Se(-2.195,-1.67,w),.38+.022*w,.002)),.0028,rt,4),S(we(10,w=>{let L=Se(1.668,2.223,w),N=v*(I(L)-.025);return[F(N,.137,L),F(N-.017*v,.115,L),F(v*.671,.126,L)]}),rt),f(we(17,w=>{let L=Se(-2.03,-.906,w);return F(v*I(L)*.59,U(L)-.011,L)}),.003,rt,4)}for(let v of[T,A]){let E=J(v).slice(0,9);E.unshift(...E.slice(1).reverse().map(([y,_])=>[-y,_]));let d=we(5,y=>E.map(([_,R])=>F(_*(1-y*.014),Se(R,.133,y),v)));S(d,c),S([d[5],d[5].map(([y,_,R])=>[y,.103,R])],Ge);for(let y of[-1,1]){let _=J(v).slice(8),R=_[0][0],H=_[0][1];S(_.map(([N,k])=>[F(y*N,k,v),F(y*R*(1-.014*(H-k)/(H-.133)),k,v)]),c);let w=y*(I(v)-.018),L=v>0?.16:.186;S([[[w,.14,v-Math.sign(v)*L],[w,.103,v-Math.sign(v)*L]],[F(w,.14,v),F(w,.103,v)]],c)}}g(1,1,(v,E)=>[Se(-.754,.754,v),.142,Se(T+.14,A-.14,E)],ot);let Q=a?[[0,-1.391,.695,.702],[.083,-1.17,.85,.669],[.258,-.787,1.086,.617],[.373,-.525,1.227,.606],[.428,-.398,1.255,.608],[.637,.122,1.251,.611],[.716,.36,1.232,.629],[.764,.454,1.211,.632],[.852,.595,1.066,.636],[1,.809,.807,.652]]:[[0,-.944,.73,.696],[.095,-.692,.875,.665],[.259,-.314,1.107,.601],[.368,-.015,1.202,.571],[.473,.244,1.229,.572],[.585,.554,1.21,.598],[.697,.921,1.126,.634],[.938,1.646,.911,.693],[1,1.862,.841,.732]];function K(v,E,d,y=0){let _=Zt(Q,1,v),R=Zt(Q,2,v),H=Zt(Q,3,v),w=Yt(E/.76),L=Yt((E-.76)/.24),N=_+ct(E,2.5)*(a?.275-.394*v:.261-.559*v),k=Se(U(N),z(N),.62)-.019,V=H*w,ie=R-(a?.029:.065)*w*w;if(E>.76){let j=I(N)*.908;V=H+(j-H)*ct(L,.74),ie=Se(ie,k,L*L*.57+L*.43)}return[d*(V+y*E),ie+y*(1-.58*L),N]}for(let v of[-1,1]){let E=function(H,w,L,N){for(let k of[!0,!1])g(10,8,(V,ie)=>{let j=V*(k?.75:.728),le=V**11,$=k?0:.012;return K(Se(H+L*V*V+$+.019*le,w+N*V*V-$-.022*le,ie),j,v,k?.004:.007)},k?Ge:Qn)},d=function(H,w,L){let N=L?0:.01,k=L?0:.008;g(15,7,(V,ie)=>{let j=.8+k,le=.985-k,$=H+N+(H<.33?.073*ct(1-ie,3):.007*(1-ie)),be=w-N-(w>.65?.087*ct(1-ie,2):.005*ie),pe=Se($,be,V),Me=Se(j,le,ie);return Me+=ct(1-V,11)*.015*(.58-ie)+ct(V,11)*.023*(.46-ie),K(pe,Me,v,L?.004:.008)},L?ot:na)};if(g(32,20,(H,w)=>K(H,w,v),c),E(.025,a?.375:.344,.016,-.008),E(a?.773:.565,.962,a?.012:.03,-.026),a){g(10,7,(w,L)=>K(Se(.377,.666,L),w*.78,v,.008),Qn);for(let w of[.388,.666,.744])f(we(12,L=>K(w,L*.783,v,.011)),.005,Ge);let H=(w,L)=>{let N=.241+1.566*w,k=U(N)-.023,V=gn(k,1.216-.347*w);return[v*(.607+.079*w+.15*L),Se(V,k,ct(L,2.1)),N]};g(20,6,H,u),S(we(20,w=>[H(w,0),[v*(.613+.079*w),.819,.241+1.566*w]]),rt),f(we(20,w=>H(w,.12)),.01,u),g(8,15,(w,L)=>{let N=Se(.826,1.858,L);return[v*w*.603,U(N)+.008,N]},Ge);for(let w=0;w<9;w++)S(we(8,L=>{let N=.849+w*.108,k=v*(.043+L*.521),V=U(N)+.017;return[[k,V,N],[k,V+.023,N+.061],[k,V+.017,N+.072],[k,V-.002,N+.071]]}),w%3===2?u:bt);f(we(9,w=>{let L=Se(.861,1.854,w);return[v*.033,U(L)+.033,L]}),.016,c)}let y=a?.674:.827;d(.077,y,!0),d(.077,a?.674:.624,!1),a||d(.625,.827,!1);for(let H=0;H<7;H++)f(we(8,w=>K(Se(a?.799:.616,.907,H/6)+.012*w*w,w*.68,v,.01)),.0013,[2367008,.19],3);f(we(23,H=>K(Se(.077,y,H),.99,v,.005)),.007,rt),f(we(16,H=>K(Se(.076,.355,H),.761,v,.005)),.007,u);let _=a?-.937:-.536,R=a?.892:.831;f([[v*.744,R-.081,_],[v*.899,R-.062,_+.013],[v*.937,R-.017,_]],.026,Ge),P([v*.956,R,_],.114,.058,.083,u,14),P([v*.96,R,_+.044],.104,.049,.04,rt),P([v*.96,R,_+.049],.097,.043,.04,[6254984,1.24])}function oe(v,E,d,y,_,R,H=0){S(we(24,w=>{let L=Se(-v,v,w),N=L*L/(v*v),k=E+.026*N,V=d+H*N;return[[L,k,V-y],[L,k+.033,V-y+.035],[L,k+.036+_,V],[L,k+_,V],[L,k,V-y]]}),R)}if(s===2){for(let E of[-1,1]){S(we(5,R=>{let H=E*(.45+.083*R),w=Se(.813,1.355+.022,R),L=1.917+.243*R;return[[H-.018,w,L-.08],[H-.018,w,L+.08],[H+.018,w,L+.08],[H+.018,w,L-.08],[H-.018,w,L-.08]]}),h);let d=.965*E,y=[[d,1.355-.04,1.97],[d,1.355+.072,1.938],[d,1.355+.137,2.343],[d,1.355-.047,2.358],[d,1.355-.093,2.26],[d,1.355-.04,1.97]],_=y.map(([R,H,w])=>[R+.018*E,H,w]);S([y,_],M),S([y,y.map(()=>[d,1.355,2.16])],h),S([_,_.map(()=>[d+.018*E,1.355,2.16])],h),S([_.slice(1,3),_.slice(1,3).map(([R,H,w])=>[R+.005*E,H-.029,w])],M)}oe(.97,1.355,2.325,.32,.052,h,-.038),oe(.939,1.355+.087,2.329,.052,.009,M,-.038)}else if(s===0&&a){for(let v of[-1,1])S(we(6,E=>{let d=v*(.682+.081*E),y=.83+.17*E,_=1.884+.173*E;return[[d-v*.05,y,_-.195],[d+v*.078,y,_-.122],[d+v*.078,y,_+.102],[d-v*.05,y,_+.165],[d-v*.05,y,_-.195]]}),u);oe(.855,.972,2.271,.268,.029,u,-.057),oe(.813,1.021,2.281,.056,.009,h,-.057)}else if(s===0){let v=[[0,.706,.789,1.775,.339,.126],[.22,.753,.921,1.937,.226,.069],[.33,.736,1.02,2.008,.172,.05],[.409,.681,1.079,2.032,.144,.045],[.53,.54,1.089,2.042,.12,.038],[.76,.274,1.065,2.085,.115,.029],[1,0,1.048,2.102,.103,.026]];for(let E of[-1,1])S(we(25,d=>{let[y,_,R,H,w]=[1,2,3,4,5].map(N=>Zt(v,N,d)),L=bn(.27,.445,d)*ut*.5;return we(14,N=>{let k=tt($e*N)*w*(1-.37*je($e*N));return[E*(y+k*tt(L)),_+k*je(L)+.025*je($e*N),R+H*je($e*N)]})}),u);f(we(14,E=>{let d=.38*(E-.5);return[d,1.072+d*d*.19,2.206-d*d*.136]}),.01,[16717837,.16,2.5],6)}let ce=(v,E,d,y)=>ee(v,d?A:T,E)+(d?1:-1)*y;function ue(v,E,d,y,_,R,H,w=!0,L=0,N=0){let k=[];for(let ie=0;ie<4;ie++)for(let j=0;j<=3;j++){let le=(ie+j/3)*ut*.5,$=(ie===0||ie===3?1:-1)*(d-_)+_*tt(le),be=(ie<2?1:-1)*(y-_)+_*je(le);k.push([$,be])}k.push(k[0]);let V=we(2,ie=>k.map(([j,le])=>{let $=v+j*ie*(1+le*L),be=E+ie*(le+j*N);return[$,be,ce($,be,w,R)]}));S(V,H)}function ne(v,E,d){S(v.map(([y,_,R])=>we(28,H=>{let w=Se(-R,R,H);return[w,y,ce(w,y,E,_)]})),d)}ne([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,c);for(let v of[-1,1])S([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([E,d,y])=>[[v*y,E,ce(y,E,!0,d)],[v*(y+.01),E,ce(y+.01,E,!0,-.005)]]),c),ue(v*.661,.27,.108,.015,.013,.053,Ge),ue(v*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);ne([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,rt),ne([[.173,.068,.769],[.156,.07,.759]],!0,Ge);for(let v=-2;v<=2;v++){let E=v*.156;S([[[E-.008,.184,2.289],[E-.008,.115,2.311],[E-.008,.113,2.203]],[[E+.008,.184,2.289],[E+.008,.115,2.311],[E+.008,.113,2.203]]],rt)}if(r){ne([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,h),ne([[.117,.211,.904],[.097,.208,.913]],!1,M),ne([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,h),ne([[.096,.139,.904],[.078,.143,.906]],!0,M);for(let v of[-1,1]){S(we(12,E=>{let d=Se(-.922,.92,E),y=.958+.043*ct(E,6);return[[v*.857,.167,d],[v*y,.125,d],[v*y,.072,d],[v*.858,.074,d]]}),h),S(we(12,E=>{let d=Se(-.922,.92,E),y=.961+.043*ct(E,6);return[[v*y,.108,d],[v*y,.079,d]]}),M),S([[[v*.895,.119,-2.242],[v*.924,.226,-2.089],[v*.91,.101,-1.984]],[[v*.88,.12,-2.241],[v*.908,.233,-2.087],[v*.894,.101,-1.988]]],h);for(let E=0;E<3;E++){let d=v*(.083+E*.143);S([[[d,.178,2.342],[d,.059,2.416],[d,.063,2.127]],[[d+.022,.178,2.342],[d+.022,.059,2.416],[d+.022,.063,2.127]]],x)}}}ne([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,c),ne([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,rt);function re(v,E){let d=J(E),y=0;for(;y<7&&v>d[y+1][0];)y++;let[_,R]=d[y],[H,w]=d[y+1];return Se(R,w,Yt((v-_)/(H-_)))}if(ue(0,.361,.351,.142,a?.019:.116,.059,[3421766,.55],!0,.23),ue(0,.361,.339,.131,a?.011:.098,.066,rt,!0,.21),ue(0,.363,.275,.083,.008,.076,ot),a){ne([[.791,.014,.827],[.81,.019,.831],[.833,.006,.824]],!0,h),ue(0,.819,.184,.013,.008,.026,[16717327,.18,2.5]),ue(0,.249,.394,.096,.023,.069,ot,!1,-.8);for(let v of[.19,.221,.252,.283,.314])ue(0,v,.343,.005,.005,.074,bt,!1);ue(0,.65,.804,.13,.032,.017,ot),ue(0,.652,.783,.118,.027,.022,[2757666,.88]),ue(0,.668,.277,.083,.012,.033,h);for(let v=-4;v<=4;v++){let E=v*.056;S([[[E-.015,.61,A+.035],[E,.728,A+.035]],[[E-.004,.61,A+.041],[E+.011,.728,A+.041]]],bt)}}else{ue(0,.254,.434,.12,.103,.066,Ge,!1,.74),ue(0,.25,.416,.106,.096,.073,ot,!1,.69);for(let v=0;v<6;v++)ue(0,.189+v*.025,.338,.004,.004,.079,v%2?bt:rt,!1);ue(0,.761,.179,.016,.013,.026,[16721178,.2,2.5])}let he=[15265791,.29,-1.12],se=[12707071,.42,-1.14],ve=[16748856,.21,-.98],xe=[16720405,.32,1.07],_e=[16740944,.21,1.08];for(let v of[-1,1])if(a){let E=(y,_)=>{let R=Se(-2.096,-1.642,_)+y*.084,H=Se(.384,.768,y);return F(v*H,re(H,R)+.007,R)};g(10,7,E,c);for(let y of[0,1])f(we(9,_=>E(y,_)),.005,Ge),f(we(11,_=>E(_,y)),.005,Ge);let d=v*.039;ue(v*.573,.417,.204,.054,.016,.026,Ge,!1,-.04,d),ue(v*.558,.415,.164,.041,.012,.039,mt,!1,-.015,d),ue(v*.557,.415,.15,.032,.008,.045,se,!1,0,d),ue(v*.744,.424,.027,.042,.012,.045,ve,!1),ue(v*.595,.248,.143,.077,.023,.064,ot,!1,.3),ue(v*.593,.251,.11,.044,.017,.073,mt,!1),ue(v*.593,.251,.097,.03,.012,.079,[16766580,.31,-1.05],!1),ue(v*.546,.654,.251,.11,.019,.031,[6689572,.66]);for(let y=0;y<3;y++){let _=.59+.066*y;for(let R=0;R<4;R++){let H=.366+.11*R+.028*(y-1),w=(L,N,k,V,ie)=>S(we(6,j=>{let le=Se(L,N,j)+H;return[[v*(le-k),_-.023,ce(le-k,_-.023,!0,V)],[v*(le+k),_+.023,ce(le+k,_+.023,!0,V)]]}),ie);w(-.049,.05,.01,.041,R===3&&y===2?ve:xe),w(-.044,.043,.011,.045,R===3&&y===2?[16762447,.3,-1.03]:[16463652,.4,1.02]),ue(v*H,_+.01,.036,.005,.004,.049,R===3&&y===2?he:_e)}}ue(v*.608,.39,.127,.033,.012,.057,rt);for(let y=0;y<2;y++)ue(v*.613,.381+y*.015,.109,.004,.003,.064,bt)}else{let E=(_,R,H)=>{let w=Yt((_-.375)/.625),L=Yt(_/.375),N=sn(R*2-1)**6,k=Se(.361+.249*w,.744+.055*w,R)+.018*(1-L),V=T+gn(0,.351*w+.043*R*w-.066*N*w*w),ie=Se(.378+.021*R+.034*N,re(k,V)+.012,L);return[v*k,ie+H*L,ee(k,V,ie)-(.039+H)*(1-bn(.35,.6,_))]};g(24,12,(_,R)=>E(_,R,.003),ot),g(24,10,(_,R)=>E(.021+.953*_,.032+.936*R,.008),Qn),S(we(16,_=>[E(0,_,.003),fi(E(0,_,.003),[0,-.008,.05])]),Ge);for(let _=0;_<=1;_++)S(we(10,R=>[E(R*.58,_,.003),fi(E(R*.58,_,.003),[0,-.01,.046])]),u),f(we(16,R=>E(R,_,.008)),.004,u,5);for(let _ of[0,1]){let R=.477+_*.16,H=.452+.012*_,w=_?.061:.052,L=(N,k)=>S(N.map(([V,ie])=>we(18,j=>{let le=R+V*w*tt($e*j),$=H+V*w*je($e*j);return[v*le,$,ce(le,$,!1,ie-($-H)*.19)]})),k);L([[1.1,.047],[1.05,.058],[.88,.062]],mt),L([[.89,.062],[.71,.066]],bt),L([[.72,.066],[.45,.073],[0,.078]],_?se:he)}ue(v*.585,.262,.107,.085,.069,.07,ot,!1,-.31),ue(v*.589,.282,.08,.014,.013,.076,ve,!1),ue(v*.575,.217,.043,.033,.031,.079,se,!1);let d=(_,R,H)=>{let w=.839*_,L=bn(0,.65,_),k=.644+.04*(1-L)+(.044+.084*L-.031*ct(_,5))*(R*2-1);return[v*w,k,ce(w,k,!0,H)]};g(26,5,(_,R)=>d(_,R,.016),ot),g(26,8,(_,R)=>d(_*.987,.047+.902*R,.025),[2166810,.83]);for(let _=0;_<2;_++){let R=(H,w)=>{let L=Se(.16,.535,H),N=.649+.045*_-.038*H;return[v*L,N+w*(.008+.006*H),ce(L,N,!0,.037)]};S(we(14,H=>[R(H,-1),R(H,1)]),_?xe:[15670032,.24,.9])}let y=(_,R)=>S(_.map(([H,w])=>we(32,L=>{let N=.636+.161*H*tt($e*L),k=.645+.103*H*je($e*L)+.055*(N-.636);return[v*N,k,ce(N,k,!0,w)]})),R);y([[1.067,.035],[1,.041],[.94,.046]],[3475477,.38]),y([[.95,.045],[.874,.05]],[12718864,.28,.91]),y([[.878,.05],[.818,.054],[.701,.056]],xe),y([[.707,.056],[.637,.057]],_e),y([[.646,.057],[.539,.052],[.445,.047]],[8588050,.17,.86]),y([[.449,.047],[0,.044]],[2495002,.89]),ue(v*.636,.646,.045,.013,.011,.056,ve,!0,0,v*.058),ue(v*.496,.394,.07,.021,.018,.057,[14539996,.64])}for(let v of a?[-.56,.56]:[-.564]){let E=a?.066:.093,d=E-.012,y=(_,R,H)=>S([_,R].map(([w,L])=>we(22,N=>[v+w*tt(N*$e),.167+w*je(N*$e),L])),H);y([E,2.103],[E,2.344],bt),y([E,2.344],[d,2.351],mt),y([d,2.351],[d-.005,2.302],Ge),y([d-.005,2.302],[0,2.302],ot)}let Te=[];function ye(v){let E=Ji(l),d=(H,w,L=28)=>E.strip(H.map(([N,k])=>we(L,V=>[v*k,tt($e*V)*N,je($e*V)*N])),w);d([[0,-.116],[.297,-.116],[.324,-.103],[.338,-.078],[.338,.068],[.328,.101],[.314,.121],[.295,.127],[.263,.123],[.243,.12],[.244,.071]],[1513761,.21]),d([[.304,.126],[.302,.128],[.298,.128]],[2369594,.2]),d([[.263,.123],[.257,.125],[.254,.126]],Ge),d([[.25,.113],[.246,.129],[.233,.129],[.225,.121]],i===1?p:i===2?[16185076,.98]:mt),d([[.225,.121],[.221,.107],[.221,.065],[0,.065]],rt),d([[.186,.073],[.163,.076],[.108,.076],[.077,.071]],[4277844,.19]),d([[.078,.075],[.062,.118],[.048,.122]],bt,18),d([[.048,.122],[.037,.131],[0,.132]],Ge,18);let y=a?5:9,_=a?[10331570,1.13]:[7831696,1.03];if(i===1&&(y=6,_=p),i===2&&(y=14,_=[16316653,1.04]),i===3){y=5,_=[1251623,.58],d([[.227,.119],[.216,.127],[.195,.114],[.18,.105]],mt),d([[.069,.124],[.049,.124],[.047,.129]],M);for(let H=0;H<18;H++){let w=$e*H/18;E.ellipse([v*.128,.218*tt(w),.218*je(w)],.004,.006,.006,bt,4)}}for(let H=0;H<y;H++){let w=H*$e/y,L=(V,ie,j)=>[v*j,V*tt(w)+ie*je(w),V*je(w)-ie*tt(w)],k=[[.042,.035,.012,.111],[.072,.037,.011,.124],[.192,.022,.026,.132],[.228,.03,.024,.116]].map(([V,ie,j,le])=>(i===2?ie*=.43:i===1?(ie*=.87,le-=V<.1?.009:0):i===3?(ie*=1.12,le=.097+.04*V):a?(ie*=1.112,j-=V*V*1.1):(ie*=.577,j+=V*V*.97),[[-ie,.081],[-ie,le-.016],[-ie+.007,le],[ie-.007,le],[ie,le-.016],[ie,.081]].map(([$,be])=>L(V,$+j*.3,be))));E.strip(k,_)}for(let H=0;H<5;H++)R(H*$e/5);function R(H){let w=[[.008,.122],[.007,.128],[0,.128]].map(([L,N])=>we(6,k=>[v*N,.052*tt(H)+L*tt($e*k),.052*je(H)+L*je($e*k)]));E.strip(w,mt)}return E.mesh()}for(let v of[-1,1]){let E=ye(v);for(let d of[B,G]){let y=d===B?E:E.clone();y.position.set(v*(d===B?.796:.81),X,d),y.rotation.order="YXZ",o.add(y),Te.push(y),P([y.position.x+v*.084,X+.018,d+.139],.014,.087,.035,[11605772,.4],9)}}o.add(b());{let v=o.children.at(-1).geometry,E=v.attributes.position;for(let d=0;d<E.count;d++)E.setZ(d,D(E.getZ(d)));if(c[0]===16738334){let{tint:d,shine:y}=v.attributes;for(let _=0;_<d.count;_++)y.getY(_)>=5&&d.setXYZ(_,d.getX(_)*1.21,d.getY(_)*1.13,d.getZ(_))}v.computeVertexNormals();for(let d of Te)d.position.z=D(d.position.z)}let Ie=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(a?"NP 0020":"NP 0013"),te=qn(512,142,(v,E,d)=>{v.fillStyle="#f9ae19",v.fillRect(0,0,E,d),v.fillStyle="#121317",v.font="bold 122px Arial, sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText(Ie,256,79,469);for(let y of[11,501])for(let _ of[12,130])v.beginPath(),v.arc(y,_,4,0,$e),v.fill()});te.colorSpace=kt;let De=new It(new pn(.516,.143),new an({map:te}));De.position.set(0,.363,D(A)+.081),o.add(De);let Le=qn(128,256,(v,E,d)=>{v.filter="blur(7px)",v.fillStyle="#000",v.fillRect(19,22,E-38,d-44)}),Pe=new It(new pn(2.98,5.68),new an({transparent:!0,map:Le,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Pe.scale.y=a?.918:.962,Pe.position.y=.013,Pe.rotation.x=-ut*.5,Pe.renderOrder=-2,o.add(Pe);let Ae=qn(128,256,(v,E,d)=>{for(let y of[!1,!0]){let _=v.createRadialGradient(64,64,0,64,64,64);for(let[R,H]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])_.addColorStop(R,(y?"rgba(180,218,255,":"rgba(252,18,8,")+H+")");v.fillStyle=_,v.fillRect(0,0,E,d/2),v.translate(0,d/2)}});Ae.colorSpace=kt;let Ze=new an({transparent:!0,blending:Fn,map:Ae,depthWrite:!1,vertexColors:!0}),ke=Ze.clone();function Z(v,E,d,y,_,R,H){let w=new Qt,L=[],N=[],k=[];for(let j of[-1,1])for(let le of[!1,!0]){let $=L.length/3;for(let be=0;be<4;be++){let pe=be%2,Me=be>>1,Oe=j*(le?.552:.584)+v*(pe-.5)*(le&&!R?-1:1),ze=E*(Me-.5),it=0;le&&R?ze+=2*_+.32:le&&(ze=ze*.78+(a?.416:.463)-y,it=D(T)-.058-_),L.push(Oe,ze,it),N.push(pe,(le?0:.5)+Me*.5)}k.push($,$+1,$+2,$+2,$+1,$+3)}w.setIndex(k),w.setAttribute("position",new qt(L,3)),w.setAttribute("uv",new qt(N,2));let V=new Wt(new Float32Array(16*4).fill(1),4);w.setAttribute("color",V);let ie=new It(w,d);return ie.position.set(0,y,_),ie.rotation.x=R,ie.renderOrder=H,o.add(ie),(j,le)=>{if(!(V.getW(0)===Math.fround(j)&&V.getW(4)===Math.fround(le))){for(let $=0;$<16;$++)V.setW($,$&4?le:j);V.needsUpdate=!0}}}let m=Z(.86,.55,Ze,.65,D(A)+.079,0,2),q=Z(.9,3.7,ke,.017,2.68,-ut/2,1);return o.userData.update=({speed:v=0,brake:E=0,steer:d=0,rain:y=!1,night:_=!0,dt:R=.016,s:H,period:w=40})=>{l.uniforms.stop.value=E,l.uniforms.dark.value=_?1:0,l.uniforms.wet.value=y?1:0;let L=(H??0)%w,N=L>w*.5?L-w:L;l.uniforms.lamp.value.set(-2.15,5.7,N).normalize().applyQuaternion(o.quaternion),l.uniforms.power.value=_?H===void 0?.55:Math.exp(-N*N*.007):0,l.uniforms.progress.value=H??0,m((_?.57:.16)+E*.65,_?.65:.11),q(y?(_?.6:.22)+E*.35:(_?.18:.04)+E*.22,y?_?.46:.12:_?.09:.015);for(let k of Te)k.rotation.x=(k.rotation.x-R*v/(3.6*X))%$e,k.position.z<0&&(k.rotation.y=-.35*d)},o.userData.update({}),o}function bc(n=0,e={}){if(n===5||n===7||n===9)return dp(n,e);if(n===6||n===8)return pp(n,e);let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},a=n===1,o=n===3,l=n===4,c=n===2||o,u=new Cn,h=ta(+t,!o&&s!==1),p=[e?.paint??[14942473,2568002,15724524,15907109,2119621][n],1.03,5];p[1]=p[0]===2568002?1.42:n===2?.86:.98;let x=[p[0],p[1],6],M=[1120037,.5],D=[14785094,1.12],g=[1580587,.64],f=[p[0]===14942473?16759617:16071446,.65],S=m=>m-Math.sign(m)*(.125*Yt(sn(m)/.89)+(m>0?.21:.11)*Yt((sn(m)-1.68)/(m>0?.55:.535))),{surface:P,pipe:b,strip:B,ellipse:G,mesh:X}=Ji(h),Y=-1.285,T=1.285,A=.338,C=.375,I=-2.215,U=2.23,z=o?[[I,.811,.709,.674],[-2.073,.877,.773,.734],[-1.37,.893,.808,.792],[-.83,.887,.847,.832],[.2,.891,.857,.856],[1.32,.917,.88,.883],[1.93,.892,.898,.895],[U,.859,.889,.867]]:l?[[I,.812,.485,.482],[-2.04,.896,.549,.578],[-1.63,.937,.664,.708],[-1.282,.948,.755,.8],[-.8,.915,.757,.779],[.12,.894,.775,.759],[.75,.922,.785,.784],[1.23,.963,.829,.848],[1.71,.951,.862,.866],[U,.905,.85,.839]]:c?[[I,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[U,.883,.86,.844]]:[[I,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[U,.873,.857,.803]],ee=m=>Zt(z,1,m),F=m=>Zt(z,2,m),J=m=>Zt(z,3,m);function W(m,q,v){let E=ct(sn(m)/.932,c?6:4);return q+bn(-1.73,I,q)*(E*(c?.062:.188)+.024*ct((v-.39)/.29,2))-bn(1.74,U,q)*(E*(c?.052:.126)+.018*ct((v-.51)/.38,2))}function Q(m,q,v){return[m,q,W(m,v,q)]}function K(m){let q=ee(m),v=F(m),E=J(m),d=sn(sn(m)-T),y=1-bn(.38,.55,d),_=d<C?A+ea(gn(0,C*C-d*d)):.133,R=E-.05,H=gn(_,R-.22),w=(1-y)*.043;return[[0,v],[q*.36,v-.004],[q*.6,v-.013],[q*.74,v-.021],[q*.85,Se(E,v,.28)],[q*.92,E],[q*.966,E-.011],[q*.987,E-.027],[q*.996,R],[q,Se(R,H,.33)],[q,Se(R,H,.75)],[q-.002,H],[q-w*.43,Se(H,_,.33)],[q-w,Se(H,_,.73)],[q-w*.7,Se(H,_,.84)],[q-.012,Se(H,_,.92)],[q-.024,_]]}let oe=[...we(8,m=>Se(I,Y-C-.002,m)),...we(26,m=>Y-C*tt(m*ut)),...we(19,m=>Se(Y+C+.002,T-C-.002,m)),...we(26,m=>T-C*tt(m*ut)),...we(9,m=>Se(T+C+.002,U,m))];for(let m of[-1,1]){let q=oe.map(y=>K(y).map(([_,R])=>Q(m*_,R,y)));B(q,p);for(let y of[Y,T]){let _=we(26,R=>{let H=y-C*tt(R*ut),w=A+C*je(R*ut);return[m*(ee(H)-.024),w,H]});B([_,_.map(([R,H,w])=>[m*.69,H,w])],Ge),B([_,_.map(([R,H,w],L)=>[m*(ee(w)-.003),H+.015*je(L*ut/26),w-.015*tt(L*ut/26)])],p),B([_.map(([R,H,w])=>[m*.7,H,w]),_.map(([R,H,w])=>[m*.7,.136,w])],ot)}let v=we(9,y=>{let _=Se(-.906,.906,y),R=m*(ee(_)-.015);return[[R-m*.03,.205,_],[R+.014*m,.167,_],[R+.033*m,.135,_],[R+.02*m,.108,_],[R-.02*m,.11,_]]});B(v,p),B([v.map(y=>y[3]),v.map(y=>[y[3][0],.098,y[3][2]])],rt);let E=(y,_,R=0)=>{let H=K(y).slice(8),w=0;for(;w<H.length-2&&_<H[w+1][1];)w++;let L=H[w],N=H[w+1];return Q(m*(Se(L[0],N[0],Yt((L[1]-_)/gn(1e-4,L[1]-N[1])))+R),_,y)};if(b([E(-.804,.72,.004),E(-.802,.5,.005),E(-.764,.31,.006),E(-.65,.25,.007),...we(9,y=>E(Se(-.62,.42,y),.247,.006)),E(.505,.27,.007),E(.58,.34,.005),E(.645,.57,.004),E(.644,.767,.002),[m*.852,.819,.628],[m*.771,.848,.61]],.0045,Ge,4),!c){let y=(_,R)=>E(Se(.624+.072*_,.79+.051*_,R),Se(.248+.07*R,.453+.024*R,_),.007);P(4,5,(_,R)=>y(R,_),Ge),b(we(6,_=>y(_,0)),.009,p),b(we(6,_=>y(_,1)),.012,p)}let d=E(.428,.706,.006);G(d,.012,.028,.097,Ge),G(fi(d,[m*.013,.004,0]),.014,.018,.081,p);for(let y of[-1.823,1.849]){let _=E(y,.442,.004);G(_,.008,.02,.072,Ge),G(fi(_,[m*.005,0,0]),.007,.013,.063,[y<0?14912035:14292250,.63,-.61])}if(b(we(12,y=>E(Se(1.604,2.225,y),.555+.004*je(ut*y),.002)),.0028,Ge,4),b(we(12,y=>E(Se(-2.195,-1.67,y),.38+.022*y,.002)),.0028,rt,4),B(we(10,y=>{let _=Se(1.668,2.223,y),R=m*(ee(_)-.025);return[Q(R,.137,_),Q(R-.017*m,.115,_),Q(m*.671,.126,_)]}),rt),b(we(17,y=>{let _=Se(-2.03,-.906,y);return Q(m*ee(_)*.59,F(_)-.011,_)}),.003,rt,4),a)for(let y=0;y<5;y++){let _=(R,H)=>{let w=-1.61+y*.082+R*.065+H;return Q(m*(.212+R*.259),F(w)+.001-.011*R,w)};P(5,1,(R,H)=>_(R,H*.047),ot),b(we(5,R=>_(R,.046)),.006,M,4)}}for(let m of[I,U]){let q=K(m).slice(0,9);q.unshift(...q.slice(1).reverse().map(([E,d])=>[-E,d]));let v=we(5,E=>q.map(([d,y])=>Q(d*(1-E*.014),Se(y,.133,E),m)));B(v,p),B([v[5],v[5].map(([E,d,y])=>[E,.103,y])],Ge);for(let E of[-1,1]){let d=K(m).slice(8),y=d[0][0],_=d[0][1];B(d.map(([w,L])=>[Q(E*w,L,m),Q(E*y*(1-.014*(_-L)/(_-.133)),L,m)]),p);let R=E*(ee(m)-.018),H=m>0?.16:.186;B([[[R,.14,m-Math.sign(m)*H],[R,.103,m-Math.sign(m)*H]],[Q(R,.14,m),Q(R,.103,m)]],p)}}P(1,1,(m,q)=>[Se(-.754,.754,m),.142,Se(I+.14,U-.14,q)],ot);let ce=o?[[0,-1.166,.769,.73],[.092,-.963,.966,.691],[.32,-.335,1.395,.641],[.383,-.128,1.442,.639],[.51,.327,1.452,.644],[.775,1.666,1.44,.658],[.802,1.766,1.418,.661],[.884,1.989,1.244,.691],[1,2.222,.882,.807]]:l?[[0,-1.081,.668,.736],[.1,-.831,.859,.659],[.315,-.207,1.13,.596],[.41,.096,1.187,.597],[.518,.463,1.196,.597],[.64,.909,1.136,.634],[.84,1.508,.953,.69],[1,1.928,.812,.739]]:c?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function ue(m,q,v,E=0){let d=Zt(ce,1,m),y=Zt(ce,2,m),_=Zt(ce,3,m),R=Yt(q/.76),H=Yt((q-.76)/.24),w=d+ct(q,2.5)*(.234-.532*m),L=Se(F(w),J(w),.62)-.016,N=_*R,k=y-.048*R*R;if(q>.76){let V=ee(w)*.908;N=_+(V-_)*ct(H,.74),k=Se(k,L,H*H*.57+H*.43)}return[v*(N+E*q),k+E*(1-.58*H),w]}for(let m of[-1,1]){let q=function(E,d,y,_){for(let R of[!0,!1])P(10,8,(H,w)=>{let L=H*(R?.75:.728),N=H**11,k=R?0:.012;return ue(Se(E+y*H*H+k+.019*N,d+_*H*H-k-.022*N,w),L,m,R?.004:.007)},R?Ge:Qn)},v=function(E,d,y){let _=y?0:.01,R=y?0:.008;P(15,7,(H,w)=>{let L=.8+R,N=.985-R,k=E+_+(E<.33?.073*ct(1-w,3):.007*(1-w)),V=d-_-(d>.65?.087*ct(1-w,2):.005*w),ie=Se(k,V,H),j=Se(L,N,w);return j+=ct(1-H,11)*.015*(.58-w)+ct(H,11)*.023*(.46-w),ue(ie,j,m,y?.004:.008)},y?ot:na)};P(32,20,(E,d)=>ue(E,d,m),p),q(.022,c?.331:.33,.02,-.005),q(o?.814:l?.537:c?.647:.55,o?.964:.948,o?.001:.033,o?-.01:-.05),v(.084,.795,!0),v(.084,.56,!1),v(.56,.795,!1);for(let E of o?[.845,.869,.893,.917,.94]:[.62,.653,.686,.719,.752,.785,.818,.851])b(we(7,d=>ue(E+(o?0:.023)*d*d,d*.666,m,.009)),95e-5,[1382426,.2],3);b(we(23,E=>ue(Se(.085,.792,E),.99,m,.005)),.008,rt),b(we(15,E=>ue(Se(.075,.324,E),.764,m,.004)),.008,p),b([[m*.776,.844,-.614],[m*.921,.872,-.59],[m*.958,.902,-.594]],.028,Ge),G([m*.964,.921,-.596],.123,.064,.079,p,14),G([m*.966,.92,-.554],.112,.054,.044,rt),G([m*.966,.921,-.548],.105,.047,.044,[6254984,1.24])}b(we(10,m=>ue(.866,m*.61,1,.018)),.007,Ge,4);let ne=c?rt:x;function re(m,q,v,E,d,y,_=0){B(we(24,R=>{let H=Se(-m,m,R),w=H*H/(m*m),L=q+.026*w,N=v+_*w;return[[H,L,N-E],[H,L+.033,N-E+.035],[H,L+.036+d,N],[H,L+d,N],[H,L,N-E]]}),y)}if(s===2){let m=o?1.645:1.355;for(let q of[-1,1]){B(we(5,y=>{let _=q*(.45+.083*y),R=Se(o?1.378:.813,m+.022,y),H=(o?1.667:1.917)+(o?.437:.243)*y;return[[_-.018,R,H-.08],[_-.018,R,H+.08],[_+.018,R,H+.08],[_+.018,R,H-.08],[_-.018,R,H-.08]]}),M);let v=.965*q,E=[[v,m-.04,1.97],[v,m+.072,1.938],[v,m+.137,2.343],[v,m-.047,2.358],[v,m-.093,2.26],[v,m-.04,1.97]],d=E.map(([y,_,R])=>[y+.018*q,_,R]);B([E,d],f),B([E,E.map(()=>[v,m,2.16])],M),B([d,d.map(()=>[v+.018*q,m,2.16])],M),B([d.slice(1,3),d.slice(1,3).map(([y,_,R])=>[y+.005*q,_-.029,R])],f)}re(.97,m,2.325,.32,.052,M,-.038),re(.939,m+.087,2.329,.052,.009,f,-.038)}else if(s===0&&o){re(.739,1.405,2.044,.43,.005,x,-.024),re(.73,1.392,2.06,.15,.008,M,-.024);for(let m of[-1,1])B([[[m*.72,1.426,1.61],[m*.72,1.426,2.007],[m*.72,1.266,1.814]],[[m*.68,1.426,1.61],[m*.68,1.426,2.007],[m*.68,1.266,1.814]]],x)}else if(s===0&&l)re(.856,.854,2.279,.224,.057,x,-.055),re(.851,.907,2.298,.101,.016,M,-.055);else if(s===0&&a){for(let m of[-1,1])B(we(9,q=>{let v=m*Se(.57,.782,q),E=.85+q*.295,d=1.928+.128*q;return[[v-.038,E,d-.095],[v-.021,E,d+.122],[v+.021,E,d+.122],[v+.038,E,d-.095],[v-.038,E,d-.095]]}),M);re(.868,1.103,2.228,.234,.047,M,-.082),re(.824,1.176,2.243,.075,.021,x,-.082)}else if(s===0&&c){for(let m of[-1,1])B(we(4,q=>{let v=m*Se(.63,.69,q),E=.86+q*.222,d=1.96+.13*q;return[[v-.035,E,d-.156],[v-.024,E,d+.103],[v+.024,E,d+.103],[v+.035,E,d-.156],[v-.035,E,d-.156]]}),ne);B(we(14,m=>{let q=Se(-.86,.86,m),v=1.06+.025*(q*q);return[[q,v,1.939],[q,v+.034,1.96],[q,v+.046,2.2],[q,v+.019,2.2],[q,v,1.939]]}),ne)}else if(s===0){let m=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let q of[-1,1]){let v=we(23,E=>{let[d,y,_,R,H]=[1,2,3,4,5].map(L=>Zt(m,L,E)),w=bn(.25,.45,E)*ut*.5;return we(12,L=>{let N=tt($e*L)*H*(1-.28*je($e*L));return[q*(d+N*tt(w)),y+N*je(w)+.015*je($e*L),_+R*je($e*L)]})});B(v,ne)}}let he=(m,q,v,E)=>W(m,v?U:I,q)+(v?1:-1)*E;function se(m,q,v,E,d,y,_,R=!0,H=0,w=0){let L=[];for(let k=0;k<4;k++)for(let V=0;V<=3;V++){let ie=(k+V/3)*ut*.5,j=(k===0||k===3?1:-1)*(v-d)+d*tt(ie),le=(k<2?1:-1)*(E-d)+d*je(ie);L.push([j,le])}L.push(L[0]);let N=we(2,k=>L.map(([V,ie])=>{let j=m+V*k*(1+ie*H),le=q+k*(ie+V*w);return[j,le,he(j,le,R,y)]}));B(N,_)}function ve(m,q,v){B(m.map(([E,d,y])=>we(28,_=>{let R=Se(-y,y,_);return[R,E,he(R,E,q,d)]})),v)}ve([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,p);for(let m of[-1,1])B([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([q,v,E])=>[[m*E,q,he(E,q,!0,v)],[m*(E+.01),q,he(E+.01,q,!0,-.005)]]),p),se(m*.661,.27,.108,.015,.013,.053,Ge),se(m*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);ve([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,rt),ve([[.173,.068,.769],[.156,.07,.759]],!0,Ge);for(let m=-2;m<=2;m++){let q=m*.156;B([[[q-.008,.184,2.289],[q-.008,.115,2.311],[q-.008,.113,2.203]],[[q+.008,.184,2.289],[q+.008,.115,2.311],[q+.008,.113,2.203]]],rt)}if(r){ve([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,M),ve([[.117,.211,.904],[.097,.208,.913]],!1,f),ve([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,M),ve([[.096,.139,.904],[.078,.143,.906]],!0,f);for(let m of[-1,1]){B(we(12,q=>{let v=Se(-.922,.92,q),E=.958+.043*ct(q,6);return[[m*.857,.167,v],[m*E,.125,v],[m*E,.072,v],[m*.858,.074,v]]}),M),B(we(12,q=>{let v=Se(-.922,.92,q),E=.961+.043*ct(q,6);return[[m*E,.108,v],[m*E,.079,v]]}),f),B([[[m*.895,.119,-2.242],[m*.924,.226,-2.089],[m*.91,.101,-1.984]],[[m*.88,.12,-2.241],[m*.908,.233,-2.087],[m*.894,.101,-1.988]]],M);for(let q=0;q<3;q++){let v=m*(.083+q*.143);B([[[v,.178,2.342],[v,.059,2.416],[v,.063,2.127]],[[v+.022,.178,2.342],[v+.022,.059,2.416],[v+.022,.063,2.127]]],g)}}}ve([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,p),ve([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,rt),se(0,.26,.464,.116,.053,.072,ot,!1,-.65);for(let m=0;m<5;m++)se(0,.195+.031*m,.412,.004,.003,.077,bt,!1);se(0,.361,.374,.153,.044,.059,[p[0]===14942473?6883599:3487811,.44],!0,.29),se(0,.361,.347,.137,.042,.066,rt,!0,.24),se(0,.363,.276,.084,.008,.076,ot),se(0,.811,.153,.019,.015,.009,Ge),se(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let m of[-1,1])b(we(10,q=>{let v=m*Se(.496,.858,q),E=.553-.006*q;return[v,E,he(v,E,!0,.029)]}),.0028,Ge,4);if(b(we(25,m=>{let q=Se(-.42,.42,m);return[q,.568+.022*q*q,he(q,.568,!0,.021)]}),.006,Ge,4),b([[-.048,.45,I-.004],[.048,.45,I-.004],[0,.413,I-.004],[-.048,.45,I-.004]],.005,mt,5),b([[-.048,.714,U+.002],[.047,.714,U+.002],[0,.673,U+.002],[-.048,.714,U+.002]],.006,mt,5),b([[-.026,.714,U+.002],[0,.694,U+.009],[.023,.714,U+.002]],.004,bt,4),l){se(0,.663,.829,.09,.032,.026,ot),se(0,.66,.812,.066,.024,.033,[6294292,.59]);for(let m of[.637,.674])se(0,m,.785,.011,.008,.045,[16721430,.46,1.17]);se(0,.667,.161,.042,.011,.06,rt);for(let m of[-.112,-.054,0,.054,.112])se(m,.665,.014,.017,.008,.063,mt)}if(o){se(0,.541,.371,.105,.023,.016,ot,!1);for(let m of[.484,.53,.576])se(0,m,.35,.006,.003,.024,bt,!1);se(0,.798,.277,.025,.009,.024,M),se(0,.809,.141,.011,.009,.036,[16586782,.38,1.19])}for(let m of[-1,1]){se(m*.615,.265,.112,.079,.031,.064,ot,!1,-.36),se(m*.613,.31,.083,.013,.012,.069,[16756819,.25,-1],!1);let q=o?.55:l?.389:c?.56:.455;if(l){let d=-m*.085;se(m*.555,q,.225,.055,.016,.028,ot,!1,0,d),se(m*.56,q,.207,.035,.011,.035,Qn,!1,0,d),se(m*.56,q,.194,.011,.009,.043,[13561599,.74,-1.22],!1,0,d);for(let y of[.371,.666])b(we(10,_=>{let R=Se(-1.937,-1.66,_);return Q(m*y,F(R)-(.003+(y-.371)*.035),R)}),.004,Ge,4)}else if(o)se(m*.589,q,.214,.106,.018,.014,rt,!1),se(m*.589,q,.199,.094,.015,.021,mt,!1),se(m*.548,q,.146,.082,.012,.028,[14872319,.5,-1],!1),se(m*.742,q,.041,.082,.01,.028,[16683550,.43,-.86],!1),se(m*.313,.256,.087,.084,.083,.088,mt,!1),se(m*.313,.256,.072,.068,.066,.095,[16761391,.61,-.96],!1);else{se(m*.539,q,.218,.072,c?.021:.07,.01,Ge,!1,.26,m*.086),se(m*.539,q,.208,.063,c?.015:.062,.017,Qn,!1,.26,m*.086),a&&se(m*.539,q-.036,.173,.009,.009,.031,[9622783,.48,-1.1],!1,.26,m*.086);for(let d=0;d<3;d++){let y=m*(.427+.112*d),_=q+.008*(d-1)+(a?.009:0);se(y,_,.053,.049,.049,.023,mt,!1),se(y,_,.042,.041,.04,.026,bt,!1),se(y,_,.033,.033,.033,.03,[12182783,.51,-1.1],!1)}}let v=m*.59,E=.665;if(o){se(m*.665,E,.173,.169,.022,.02,ot),se(m*.665,E+.001,.159,.153,.015,.026,[7343379,.63]);for(let d=0;d<3;d++)se(m*.663,.579+.092*d,.142,.037,.009,.031,d===2?[16023585,.41,-.89]:[16524321,.51,1.02]),se(m*.663,.571+.092*d,.131,.006,.003,.038,d===2?[16764529,.41,-1]:[16740708,.38,.96])}else if(l)for(let d=0;d<3;d++)se(m*(.611+.067*d),E,.016,.054,.01,.053,[16725787,.45,.94]);else if(c){se(v,E,.241,.109,.021,.015,ot),se(v,E,.228,.098,.016,.022,[6623774,.41]);for(let d=0;d<3;d++)se(m*(.494+.12*d),E,.051,.079,.014,.033,[15931167,.34,.91]),se(m*(.494+.12*d),E,.025,.066,.013,.039,[16538679,.12,.94]);se(m*.401,E,.027,.079,.015,.035,mt)}else{se(v,E,.266,.108,.102,.013,ot,!0,.015,-m*.031),se(v,E,.258,.099,.095,.022,[3215642,.64],!0,.015,-m*.031);for(let d=0;d<4;d++){let y=a||d===1||d===2,_=m*[.389,.514,.67,.791][d],R=E+.006*(1-d),H=d===1||d===2?.079:.051,w=(L,N)=>B(L.map(([k,V])=>we(20,ie=>{let j=_+H*k*tt($e*ie),le=R+H*k*je($e*ie);return[j,le,he(j,le,!0,.026+V)]})),N);w([[1.045,0],[1,.006],[.952,.011]],Ge),y?(w([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),w([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),a?(w([[.767,.026],[.682,.029]],[16741690,.1,.93]),w([[.686,.029],[.442,.025],[0,.023]],[4589581,.26,.65])):(w([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),w([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),w([[.23,.031],[0,.032]],[16745057,.1,1]))):(w([[.962,.01],[.74,.021],[.59,.024]],[d?7418161:6580344,.78]),w([[.61,.023],[0,.025]],[d?10105632:2962503,.55]))}}}for(let m=0;m<2;m++){let q=-.63+m*.126,v=(E,d,y)=>B([E,d].map(([_,R])=>we(18,H=>[q+_*tt(H*$e),.149+_*je(H*$e),R])),y);v([.063,2.121],[.063,2.337],bt),v([.063,2.337],[.052,2.341],mt),v([.052,2.341],[.05,2.261],Ge),v([.05,2.261],[0,2.259],ot)}let xe=[];function _e(m){let q=Ji(h),v=(_,R,H=28)=>q.strip(_.map(([w,L])=>we(H,N=>[m*L,tt($e*N)*w,je($e*N)*w])),R);v([[0,-.116],[.297,-.116],[.324,-.103],[.338,-.078],[.338,.068],[.328,.101],[.314,.121],[.295,.127],[.263,.123],[.243,.12],[.244,.071]],[1513761,.21]),v([[.304,.126],[.302,.128],[.298,.128]],[2369594,.2]),v([[.263,.123],[.257,.125],[.254,.126]],Ge),v([[.25,.113],[.246,.129],[.233,.129],[.225,.121]],i===1?D:i===2?[16185076,.98]:mt),v([[.225,.121],[.221,.107],[.221,.065],[0,.065]],rt),v([[.186,.073],[.163,.076],[.108,.076],[.077,.071]],[4277844,.19]),v([[.078,.075],[.062,.118],[.048,.122]],bt,18),v([[.048,.122],[.037,.131],[0,.132]],Ge,18);let E=[5,10,6,8,7][n],d=[[6581633,.96],[10660022,1.08],[5529207,.96],[10922934,.96],[7898774,1.04]][n];if(i===1&&(E=6,d=D),i===2&&(E=14,d=[16316653,1.04]),i===3){E=5,d=[1251623,.58],v([[.227,.119],[.216,.127],[.195,.114],[.18,.105]],mt),v([[.069,.124],[.049,.124],[.047,.129]],f);for(let _=0;_<18;_++){let R=$e*_/18;q.ellipse([m*.128,.218*tt(R),.218*je(R)],.004,.006,.006,bt,4)}}for(let _=0;_<E;_++){let R=_*$e/E,H=(N,k,V)=>[m*V,N*tt(R)+k*je(R),N*je(R)-k*tt(R)],L=[[.042,.035,.012,.111],[.072,.037,.011,.124],[.192,.022,.026,.132],[.228,.03,.024,.116]].map(([N,k,V,ie])=>(i===2?k*=.43:i===1?(k*=.87,ie-=N<.1?.009:0):i===3?(k*=1.12,ie=.097+.04*N):n===1||o?k*=.53:l&&(k*=.74,V+=N*N*1.48),[[-k,.081],[-k,ie-.016],[-k+.007,ie],[k-.007,ie],[k,ie-.016],[k,.081]].map(([j,le])=>H(N,j+V*.3,le))));q.strip(L,d)}for(let _=0;_<5;_++)y(_*$e/5);function y(_){let R=[[.008,.122],[.007,.128],[0,.128]].map(([H,w])=>we(6,L=>[m*w,.052*tt(_)+H*tt($e*L),.052*je(_)+H*je($e*L)]));q.strip(R,mt)}return q.mesh()}for(let m of[-1,1]){let q=_e(m);for(let v of[Y,T]){let E=v===Y?q:q.clone();E.position.set(m*(v===Y?.796:.81),A,v),E.rotation.order="YXZ",u.add(E),xe.push(E),G([E.position.x+m*.084,A+.018,v+.139],.014,.087,.035,[11605772,.4],9)}}if(u.add(X()),o){let m=u.children.at(-1).geometry,q=m.attributes.position;for(let v=0;v<q.count;v++)q.setZ(v,S(q.getZ(v)));m.computeVertexNormals();for(let v of xe)v.position.z=S(v.position.z)}let Te=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||["NP 0024","NP 0025","NP 0032","NP 0016","NP 0030"][n],ye=qn(512,142,(m,q,v)=>{m.fillStyle="#f9ae19",m.fillRect(0,0,q,v),m.fillStyle="#121317",m.font="bold 122px Arial, sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(Te,256,79,469);for(let E of[11,501])for(let d of[12,130])m.beginPath(),m.arc(E,d,4,0,$e),m.fill()});ye.colorSpace=kt;let Ie=new It(new pn(.516,.143),new an({map:ye}));Ie.position.set(0,.363,U+.081-(o?.335:0)),u.add(Ie);let te=qn(128,256,(m,q,v)=>{m.filter="blur(7px)",m.fillStyle="#000",m.fillRect(19,22,q-38,v-44)}),De=new It(new pn(2.98,5.68),new an({transparent:!0,map:te,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));o&&(De.scale.y=.88),De.position.y=.013,De.rotation.x=-ut*.5,De.renderOrder=-2,u.add(De);let Le=qn(128,256,(m,q,v)=>{for(let E of[!1,!0]){let d=m.createRadialGradient(64,64,0,64,64,64);for(let[y,_]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])d.addColorStop(y,(E?"rgba(180,218,255,":"rgba(252,18,8,")+_+")");m.fillStyle=d,m.fillRect(0,0,q,v/2),m.translate(0,v/2)}});Le.colorSpace=kt;let Pe=new an({transparent:!0,blending:Fn,map:Le,depthWrite:!1,vertexColors:!0}),Ae=Pe.clone();function Ze(m,q,v,E,d,y,_){let R=new Qt,H=[],w=[],L=[];for(let V of[-1,1])for(let ie of[!1,!0]){let j=H.length/3;for(let le=0;le<4;le++){let $=le%2,be=le>>1,pe=V*(ie?.539:.584)+m*($-.5)*(ie&&!y?-1:1),Me=q*(be-.5),Oe=0;ie&&y?Me+=2*d+.32:ie?(Me=Me*.78+(l?.389:c?.56:.455)-E,Oe=I-.042-d+(o?.235:0)):o&&(Oe=-.335),H.push(pe,Me,Oe),w.push($,(ie?0:.5)+be*.5)}L.push(j,j+1,j+2,j+2,j+1,j+3)}R.setIndex(L),R.setAttribute("position",new qt(H,3)),R.setAttribute("uv",new qt(w,2));let N=new Wt(new Float32Array(16*4).fill(1),4);R.setAttribute("color",N);let k=new It(R,v);return k.position.set(0,E,d),k.rotation.x=y,k.renderOrder=_,u.add(k),(V,ie)=>{if(!(N.getW(0)===Math.fround(V)&&N.getW(4)===Math.fround(ie))){for(let j=0;j<16;j++)N.setW(j,j&4?ie:V);N.needsUpdate=!0}}}let ke=Ze(.86,.55,Pe,.665,U+.079,0,2),Z=Ze(.9,3.7,Ae,.017,2.68,-ut/2,1);return u.userData.update=({speed:m=0,brake:q=0,steer:v=0,rain:E=!1,night:d=!0,dt:y=.016,s:_,period:R=40})=>{h.uniforms.stop.value=q,h.uniforms.dark.value=d?1:0,h.uniforms.wet.value=E?1:0;let H=(_??0)%R,w=H>R*.5?H-R:H;h.uniforms.lamp.value.set(-2.15,5.7,w).normalize().applyQuaternion(u.quaternion),h.uniforms.power.value=d?_===void 0?.55:Math.exp(-w*w*.007):0,h.uniforms.progress.value=_??0,ke((d?.57:.16)+q*.65,d?.65:.11),Z(E?(d?.6:.22)+q*.35:(d?.18:.04)+q*.22,E?d?.46:.12:d?.09:.015);for(let L of xe)L.rotation.x=(L.rotation.x-y*m/(3.6*A))%$e,L.position.z<0&&(L.rotation.y=-.35*v)},u.userData.update({}),u}var{PI:Px,sin:Ii,cos:gp,max:Sn,min:Ss,round:sa,abs:We,sqrt:Pu,atan2:Lx}=Math,Cu=Px*2,Ru=.14,ia=(n,e)=>n-e*Math.floor(n/e),di=n=>Ss(1,Sn(0,n));function Dx(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var Iu;function mp(n){let{width:e,height:t}=n;return{w:e,h:t,data:n.getContext("2d").getImageData(0,0,e,t).data}}function Ux(n,e){let t=bc(n,e),i=[];return t.updateMatrixWorld(!0),t.traverseVisible(s=>{if(!s.isMesh||s.material.transparent)return;let r=s.geometry,a=s.material,o=r.attributes;if(!o.position||!r.index)return;!Iu&&a.uniforms?.env?.value?.image&&(Iu=mp(a.uniforms.env.value.image));let l=a.map?.image?mp(a.map.image):null;if(!l&&!o.tint)return;let c=o.position.clone().applyMatrix4(s.matrixWorld).array,u=o.normal?.clone().applyNormalMatrix(new at().getNormalMatrix(s.matrixWorld)).array,h=r.index.array;i.push({pos:c,normal:u,index:h,tex:l,wrap:a.uniforms?.wrap?.value||0,wing:a.uniforms?.wingShade?.value||0,uv:o.uv?.array,tint:o.tint?.array,shine:o.shine?.array})}),i}var $i=null;function Nx(n,e){if(!$i||$i.face.length<n||$i.xyz.length<e){let t=Sn(n,$i?.face.length||0);$i={face:new Int32Array(t),depth:new Float32Array(t),s:new Float32Array(t),t:new Float32Array(t),xyz:new Float32Array(Sn(e,$i?.xyz.length||0))}}return $i.face.fill(0,0,n),$i.depth.fill(-100,0,n),$i}function Fx(n,e,t,i,s,r,a,o,l,c){let{pos:u,index:h}=n,{xyz:p,face:x,depth:M,s:D,t:g}=e,f=i*.75;for(let S=0;S<u.length;S+=3){let P=u[S],b=u[S+1],B=u[S+2],G=r*P+a*B;p[S]=t*.5+s*(a*P-r*B),p[S+1]=f+s*(o*G-l*b),p[S+2]=l*G+o*b}for(let S=0;S<h.length;S+=3){let P=h[S]*3,b=h[S+1]*3,B=h[S+2]*3,G=p[P],X=p[P+1],Y=p[P+2],T=p[b],A=p[b+1],C=p[B],I=p[B+1],U=Sn(0,Math.ceil(Ss(G,T,C))),z=Ss(t-1,Math.floor(Sn(G,T,C)));if(U>z)continue;let ee=Sn(0,Math.ceil(Ss(X,A,I))),F=Ss(i-1,Math.floor(Sn(X,A,I)));if(ee>F)continue;let J=(T-G)*(I-X)-(A-X)*(C-G);if(We(J)<1e-5)continue;let W=1/J,Q=(I-X)*W,K=(G-C)*W,oe=(X-A)*W,ce=(T-G)*W,ue=p[b+2]-Y,ne=p[B+2]-Y;for(let re=ee;re<=F;re++){let he=Q*(U-G)+K*(re-X),se=oe*(U-G)+ce*(re-X),ve=re*t+U;for(let xe=U;xe<=z;xe++,ve++,he+=Q,se+=oe){if(he<-1e-5||se<-1e-5||he+se>1.00001)continue;let _e=Y+he*ue+se*ne;_e<=M[ve]||(M[ve]=_e,x[ve]=c+S,D[ve]=he,g[ve]=se)}}}}function Ox(n,e,t,i,s,r,a,o,l,c,u){let h=s*o,p=a,x=r*o,{face:M,s:D,t:g}=t,f=Iu.data;for(let S=0;S<i;S++){let P=M[S];if(!P)continue;let b=e[(P>>>24)-1],B=P&16777215,G=b.index,X=G[B],Y=G[B+1],T=G[B+2],A=D[S],C=g[S],I=1-A-C,U=S*4;if(b.tex){let y=b.uv,_=b.tex,R=di(I*y[X*2]+A*y[Y*2]+C*y[T*2]),H=1-di(I*y[X*2+1]+A*y[Y*2+1]+C*y[T*2+1]),w=4*(sa(H*(_.h-1))*_.w+sa(R*(_.w-1)));n[U]=_.data[w],n[U+1]=_.data[w+1],n[U+2]=_.data[w+2],n[U+3]=255;continue}let z=X*3,ee=Y*3,F=T*3,J=b.normal,W=b.tint,Q=b.shine,K=I*W[z]+A*W[ee]+C*W[F],oe=I*W[z+1]+A*W[ee+1]+C*W[F+1],ce=I*W[z+2]+A*W[ee+2]+C*W[F+2],ue=Q[X*2],ne=Q[X*2+1];if(ne!==0&&ne<3){if(ne>0&&ne<2||ne<0&&ce>K){let _=(ne<0?2:0)+(b.pos[X*3]>0?1:0),R=c[_];R.x+=S%u,R.y+=Math.floor(S/u),R.area++}let y=ne<0?-ne*1.24:ne<2?ne*1.32:.35;n[U]=255*K*y,n[U+1]=255*oe*y,n[U+2]=255*ce*y,n[U+3]=255;continue}let re=I*J[z]+A*J[ee]+C*J[F],he=I*J[z+1]+A*J[ee+1]+C*J[F+1],se=I*J[z+2]+A*J[ee+2]+C*J[F+2],ve=re*h+he*p+se*x,xe=(ve<0?-1:1)/Pu(re*re+he*he+se*se+1e-10);re*=xe,he*=xe,se*=xe,ve*=xe;let _e=(1-ve)*(1-ve)*(1-ve),Te=2*re*ve-h,ye=2*he*ve-p,Ie=2*se*ve-x,te=sa((Lx(Ie,Te)/Cu+.55)*1024)&1023,De=sa(di(.47-.45*ye)*255),Le=(De*1024+te)*4,Pe=ne>=4,Ze=(l?.48:.39)+.42*Sn(0,he*.84-re*.34+se*.34)+.2*he+.11*ve;if(Pe){let y=I*b.pos[z+1]+A*b.pos[ee+1]+C*b.pos[F+1],_=We(I*b.pos[z]+A*b.pos[ee]+C*b.pos[F]),R=I*b.pos[z+2]+A*b.pos[ee+2]+C*b.pos[F+2];if(ne>4.5&&ne<5.5){if(b.wrap===1){let w=Ss(We(_-.16)-.115,We(_-.312)-.012),L=di(.5-w*(l?130:65));K+=(.986-K)*L,oe+=(.99-oe)*L,ce+=(1-ce)*L,ue+=(.68-ue)*L}else if(b.wrap===2){if(R<-.916?y>.438&&_<.715:R>1.07?y>.536&&_<.805:y>.786&&_<.777){let w=l?.017*Ii((_+y-R*.75)*215)*Ii((_+y+R)*133):0;K=.06+w,oe=.075+w,ce=.098+w,ue=.69}}else if(b.wrap===3){let w=0;if(y<.83&&_>.79){let L=R+.96-y*1.22,N=di((R+.59)/1.52),k=We(.195+.42*N*N*(3-2*N)-y);k<.163&&R<1.28&&R>-.94&&(w=1),k<.092&&R<1.32&&R>-.94&&(w=2),(We(L-.49)<.21||We(L-.82)<.045)&&(w=3),We(L-.16)<.064&&(w=2)}if(R>1.69&&y<.81){let L=_-.205-.44*y;We(L)<.145&&(w=1),We(L)<.119&&(w=3),We(L-.203)<.034&&(w=2)}if(R<-.94&&_<.75&&y>.35){let L=_+.198*R;We(L)<.075&&(w=2),We(L-.15)<.042&&(w=3)}w===1&&(K=.05,oe=.06,ce=.1),w===2&&(K=.99,oe=.99,ce=.99),w===3&&(K=1,oe=.27,ce=.035)}else if(b.wrap>=4){let w=I*b.pos[z]+A*b.pos[ee]+C*b.pos[F],L=_,N=y,k=R,V=0,ie=L>.79&&N<.824&&We(k)<1.78;if(b.wrap===4){let j=w-.315;if((We(j)<.154||We(j+.211)<.021)&&(V=1),ie){let le=N-.422-.112*k+.057*Ii(3.8*k);We(le)<.187&&We(k)<1.28&&(We(le)>.168||ia(Math.floor((le+.168)/.112)+Math.floor((k-.38*N)/.135),2)<1)&&(V=1),We(le+.24)<.025&&(V=1)}else k>1.68&&N<.84&&w<-.12&&ia(Math.floor(w/.093)+Math.floor(N/.093),2)<1&&N>.255&&N<.81&&(V=1)}else if(b.wrap===5){if(ie){let j=k-1.82*N,le=N-.432-.127*k;We(le)<.155&&(V=2),We(le+.192)<.013&&(V=3);let $=ia(j+.14,.372);We(le+.069*Ii(13*j))<.278&&$<.095&&(V=3),We(le)<.3&&$>.154&&$<.176&&(V=4)}else if(L<.773){let j=k>1.87||k<-1.97?N:k*.78,le=ia(w+.38*j,.38);le<.139&&(V=2),le<.061&&(V=3),le>.194&&le<.212&&(V=4)}}else if(b.wrap===6)if(ie){let j=N-.287-.534*We(k+.25);j<.034&&We(k)<1.13&&N>.237+.084*k&&(V=1),(We(j)<.071||We(j-.145)<.017)&&(V=5),We(j+.079)<.012&&(V=6)}else{let j=L-.265-.524*We(N-.61);(N>.81||We(k)<1.78)&&(j=L-.382-.14*(We(k)-1.36)),j>.03&&j<.17&&(V=1),(We(j)<.052||We(j-.16)<.014)&&(V=5),We(j+.058)<.01&&(V=6)}else if(b.wrap===7){let j=ie?k:w,le=N-.363-.092*Ii(j*5.3+.3)-.043*Ii(j*8.6)-(ie?.104*k:0);if(N<.81&&(ie||We(k)>1.88)&&(le<.107&&(V=2),le<.023&&(V=7),(We(le+.049)<.025||We(le-.126)<.022)&&(V=3),le<-.128&&(V=2)),L<.768&&N>.61&&We(k)<1.9){let $=w+.26+.156*Ii(k*3.61);We($)<.092&&(V=2),We($-.093)<.043&&(V=7),We($+.14)<.019&&(V=3)}}else if(b.wrap===8){let j=w+.319;if(We(j)<.113&&(V=6),(We(j+.175)<.033||We(j-.156)<.014)&&(V=5),ie&&We(k)<1.55){let le=N-.414-.156*k,$=k-1.29*N+.362;We(le)<.149&&(V=8),(We(le)<.078||We($)<.106)&&(V=6),(We(le-.149)<.021||We($+.24)<.044||We($-.204)<.025)&&(V=5)}}else if(b.wrap===9){if(ie){let j=Ss(1,Sn(0,(k+.49)*.71)),le=1.13*(N-.558-.168*j*j*(3-2*j));le+=.16*Sn(0,We(k)-1.09),le<.137&&le>-.141&&(V=8),le<.119&&le>.013&&(V=5),le<.004&&le>-.118&&(V=9),We(le-.14)<.016&&(V=6)}else if(L<.78||k>1.78){let j=w-.366;if(We(j)<.13&&(V=8),j>.005&&j<.116&&(V=9),j<-.004&&j>-.114&&(V=5),We(j+.155)<.017&&(V=6),k>1.78&&w<-.28&&N<.54){let le=N-.236-.14*L;We(le)<.112&&(V=9),le>.015&&le<.112&&(V=5),We(le-.151)<.016&&(V=6)}}}else if(b.wrap===10){if(ie){let j=k+.77,le=N-.245-.088*j-.113*j*j,$=N-.641+.095*j-.092*j*j;le<.113&&le>-.094*j&&(V=10),le<.112&&le>.111-.109*j&&(V=11),We(le-.177)<.016&&k>-.76&&(V=10),$<.008&&$>-.174+.101*j&&k>-1.46&&(V=11),$<-.041&&$>-.145+.097*j&&k>-1.49&&(V=10)}else if(L<.802||We(k)>1.78){let j=L-.281-.17*We(k-.53)-.12*(.62-N);if(j>-.153&&j<.046&&L<.795&&(V=10),j>-.068&&j<.076&&L<.795&&(V=11),We(j+.201)<.016&&(V=11),k>1.78&&N<.73){let le=N-.159-.36*L;We(le)<.097&&L>.155&&(V=10),We(le-.035)<.03&&L>.26&&(V=11)}}}else if(b.wrap===11)if(ie){let j=k-1.27*N,le=k+.732*N;j>-.681&&le<1.47&&(V=12),j>-.97&&j<-.728&&(V=13),j>-.565&&j<-.462&&(V=3),le>.77&&le<1.1&&(V=13),N<.225&&k<.93&&(V=13)}else{let j=w+.197*k-.26;j<-.195&&j>-.535&&(V=12),j>-.121&&j<.111&&(V=13),We(j+.61)<.025&&(V=13),k>1.82&&w>.093&&w-.64*N>.09&&(V=12),k>1.82&&w-.64*N>.26&&(V=13),k<-1.82&&w<-.31&&w+.71*N<-.07&&(V=13)}else if(b.wrap===12){let j=ie?k:w,le=ie?N-.414-.21*k:N-.354+.093*w,$=j-.77*le;!ie&&We(k)<1.87&&(le=w+.139+.172*k,$=k-.77*le),We(le)<.196&&(V=15,ia(Math.floor((le+.195)/.13)+Math.floor($/.151),2)<1&&(V=14)),We(le-.233)<.017&&(V=16),We(le+.229)<.015&&(V=14)}else if(b.wrap===13)if(ie){let j=k-1.26*N,le=k+.82*N;(j<-.76&&le>-1.32||j>-.39&&j<-.095||j>.012&&j<.121)&&(V=1),(j<-.97&&j>-1.16||j>-.71&&j<-.612)&&(V=3),le>.12&&le<.385&&(V=3),(le>.23&&le<.34||N<.197)&&(V=1)}else{let j=w+.14-.16*k;if(k>1.69&&(j=w-.136-.53*(.92-N)),(We(j)<.193||We(j+.337)<.054)&&(V=1),(We(j+.063)<.054||We(j-.256)<.024)&&(V=3),k>1.86&&w<-.285&&N<.58){let le=ia(w+.67*N,.249);le>.094&&(V=1),le<.034&&(V=3)}}V===1&&(K=.038,oe=.046,ce=.073),V===2&&(K=.023,oe=.107,ce=.212),V===3&&(K=.99,oe=.999,ce=1),V===4&&(K=.55,oe=.93,ce=.984),V===5&&(K=1,oe=.69,ce=.147),V===6&&(K=1,oe=.932,ce=.786),V===7&&(K=.02,oe=.665,ce=.764),V===8&&(K=.272,oe=.018,ce=.063),V===9&&(K=1,oe=.316,ce=.047),V===10&&(K=.009,oe=.876,ce=.849),V===11&&(K=.786,oe=.891,ce=.972),V===12&&(K=.037,oe=.175,ce=.764),V===13&&(K=.989,oe=.056,ce=.101),V===14&&(K=1,oe=.182,ce=.521),V===15&&(K=.123,oe=.059,ce=.273),V===16&&(K=1,oe=.632,ce=.319)}}let H=b.wing*di((R-1.52)/.31)*di((2.21-R)/.29)*di((1.06-y)/.15);Ze*=.65+.35*di((y-.1)/.46)-.28*H}let ke=di(1-2.7*We(.74-.51*Te+.27*Ie-ye)),Z=ke*ke*ke*ke*Sn(0,.6-.7*Ie),m=Sn(0,-.53*Te+.56*ye+.63*Ie),q=Sn(0,.72*Te+.58*ye-.38*Ie),v=ue*((m>.87?m**70:0)+(q>.88?q**80:0)*.72+Z*.21),E=ue*(.225+.39*_e+(Pe?.139*di(1-6*We(he-.015)):0))/255,d=ue*_e*36;n[U]=K*Ze*255+E*f[Le]**2*(.71+.58*K)+v*235+d*.77,n[U+1]=oe*Ze*255+E*f[Le+1]**2*(.71+.58*oe)+v*244+d*.82,n[U+2]=ce*(Ze+.055)*255+E*f[Le+2]**2*(.71+.58*ce)+v*255+d,n[U+3]=255}}function Bx(n,e,t){let i=t?870:386,s=sa(i*.54),r=i/5.5,a=Ii(e),o=gp(e),l=Ii(t?Ru:.177),c=Pu(1-l*l),u=Nx(i*s,Sn(...n.map(g=>g.pos.length)));for(let g=0;g<n.length;g++)Fx(n[g],u,i,s,r,a,o,l,c,g+1<<24);let h=Dx(i,s),p=h.getContext("2d"),x=p.createImageData(i,s),M=Array.from({length:4},(g,f)=>({x:0,y:0,area:0,front:f>=2}));Ox(x.data,n,u,i*s,a,o,l,c,t,M,i),h.lights=M.filter(g=>g.area>r*.08);for(let g of h.lights)g.x=g.x/g.area-i*.5,g.y=g.y/g.area-s*.75;p.putImageData(x,0,0),p.save(),p.globalCompositeOperation="destination-over",p.translate(i*.5,s*.75),p.scale(r,r*l),p.rotate(e);let D=p.createRadialGradient(0,0,.59,0,0,1.2);return D.addColorStop(0,"#020309fa"),D.addColorStop(.5,"#030409c9"),D.addColorStop(1,"#02030a00"),p.scale(1.14,2.42),p.fillStyle=D,p.fillRect(-1.25,-1.25,2.5,2.5),p.restore(),h}var io=class{constructor(e,t,i=!1){if(this.parts=Ux(e,t),this.studio=i,this.frames=new Map,!i)return;let s=0,r=0,a=Ii(Ru),o=gp(Ru);for(let{pos:l}of this.parts)for(let c=0;c<l.length;c+=3){let u=Pu(l[c]**2+l[c+2]**2);s=Sn(s,u),r=Sn(r,o*l[c+1]+a*u)}this.span=.286/s,this.zoom=Ss(.242,.37/r)}dispose(){for(let e of this.frames.values())e.width=0;this.frames.clear()}image(e){let t=this.studio?240:48,i=(sa(e*t/Cu)%t+t)%t,s=this.frames,r=s.get(i);if(r)s.delete(i);else{if(s.size>=(this.studio?4:14)){let a=s.keys().next().value;s.get(a).width=0,s.delete(a)}r=Bx(this.parts,i*Cu/t,this.studio)}return s.set(i,r),r}};var{floor:Uu,round:so,PI:_p,cos:ra,sin:On,abs:Sc,atan2:Ac,exp:xp,min:Ts,max:ws}=Math,ar=(n,e,t)=>n+(e-n)*t,As=(n,e,t)=>Ts(t,ws(e,n)),kx=_p*2;function zx(n){let e=n.points,t=0;for(let i=0;i<e.length;i++){let s=e[ws(0,i-1)],r=e[Ts(i+1,e.length-1)],a=Ac(r.x-s.x,s.z-r.z);t+=Ac(On(a-t),ra(a-t)),e[i].dir=t}}function Ki(n,e,t=0,i=0){let s=As(Uu(e*.5),0,n.points.length-2),r=e*.5-s,a=n.points[s],o=n.points[s+1],l=ar(a.dir,o.dir,r);return{s:e,x:ar(a.x,o.x,r)+ra(l)*t,y:ar(a.y,o.y,r)+i,z:ar(a.z,o.z,r)+On(l)*t,d:l,w:ar(a.w,o.w,r),k:a.k}}var Lu={};function ro(n){if(!Lu[n]){let e=new Image;e.src=ART[n],Lu[n]=e}return Lu[n]}var Vx=(...n)=>Promise.all(n.map(e=>ro(e).decode().catch(()=>null))),vp=n=>"sky"+(n.day?n.rain?3:2:n.route===1||n.route===4?1:0);function Hx(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var Du=[];function Gx(n){if(Du[+n])return Du[+n];let e=ro("trees"),t=Hx(720,720),i=t.getContext("2d");if(!e.naturalWidth)return null;i.drawImage(e,0,0,720,720);let s=i.getImageData(0,0,720,720),r=s.data;for(let a=0;a<r.length;a+=4){let o=As((r[a+3]-116)/60,0,1)*As((154-Ts(r[a],r[a+2]))/28,0,1);r[a+3]=so(255*o)}return i.putImageData(s,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=n?"#34314d33":"#051525c8",i.fillRect(0,0,720,720),Du[+n]=t}function wc(n,e,t,i,s,r,a=!1,o=null,l=!1){if(o){let c=o.image(r),u=s*5.5/c.width;if(n.drawImage(c,t-c.width*.5*u,i-c.height*.75*u,c.width*u,c.height*u),l||a){n.save(),n.globalCompositeOperation="lighter";for(let h of c.lights)n.globalAlpha=h.front?l?.69:0:a?.92:.46,Tc(n,t+h.x*u,i+h.y*u,s*(h.front?.66:a?.61:.47),h.front?"172,219,255":"255,36,14");n.restore()}}else{let c=ro("roadcar"+e);if(!c.naturalWidth)return;let u=(so(r/kx*24)%24+24)%24,h=c.naturalWidth/6,p=c.naturalHeight/4,x=s*5.5/h;n.drawImage(c,h*(u%6),p*Uu(u/6),h,p,t-h*.5*x,i-p*.75*x,h*x,p*x)}!o&&a&&ra(r)>.989&&(Tc(n,t-s*.61,i-s*.56,s*.55,"255,18,2"),Tc(n,t+s*.61,i-s*.56,s*.55,"255,18,2"))}function Wx(n,e={}){return n>2||e?.rims||e?.wrap||e?.kit||e?.wing||e?.plate||e?.paint!=null&&e.paint!==[14942473,2568002,15724524][n]}function Tc(n,e,t,i,s){if(i<=0||e+i<0||e-i>n.canvas.width||t+i<0||t-i>n.canvas.height)return;let r=n.createRadialGradient(e,t,0,e,t,i);for(let[a,o]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(a,"rgba("+s+","+o+")");n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var Ec=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,i=1){let s=Ts(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][i]/e/t));this.canvas.width=so(e*s),this.canvas.height=so(t*s),this.w=e,this.h=t}clear(){this.canvas.style.display="none",this.scene=null,this.track=null;for(let e of[this.cart,this.own,this.other])e?.dispose();this.cart=this.own=this.other=this.rival=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e,t={}){this.clear(),this.scene="garage",this.canvas.style.display="block",this.cart=new io(e,t,!0)}showroom(e){let t=this.ctx,i=t.canvas.width,s=t.canvas.height,r=.64*i,a=.65*s,o=Ts(this.cart.span*i,this.cart.zoom*s),l=e;t.clearRect(0,0,i,s),t.save(),t.translate(0,a*2),t.scale(1,-1),t.globalAlpha=.115,wc(t,0,r,a,o,l,!1,this.cart),t.restore(),wc(t,0,r,a,o,l,!1,this.cart)}setup(e,t,i){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,zx(e);let s=["trees",vp(t),"terrain0"],r=(a,o)=>Wx(a,o)?new io(a,o):(s.push("roadcar"+a),null);this.own=r(t.car,t.look),(i?i.bot:t.ai)&&(this.rival=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1,this.other=r(this.rival,t.rivalLook)),this.files=Vx(...s)}async texturesReady(){await this.files,this.trees=Gx(this.op.day),this.road=this.ctx.createPattern(ro("terrain0"),"repeat")}race(e,t,i,s,r=0){let{p:a,bot:o}=e,l=i===1,c=i===2,u=l?0:As((r-1)*.5,0,1),h=o&&!l?As(1-a.s/16,0,1):0,p=h*h*(3-2*h)*As(2.8-this.w/this.h,.3,1.3),x=a.s-(l?-.78:c?10:7.05)-u*1.7,M=Ki(this.track,x,a.x*(l?1:.92)-u*2.67+p,l?1.34:(c?3.32:2.42)+u),D=Ki(this.track,a.s+10,a.x*.86+a.yaw*4+p,l?.54:c?-.7:-.14),g=[{...a,id:this.op.car,hide:l,model:this.own}];o&&g.push({...o,id:this.rival,model:this.other});let f=this.canvas.width,S=this.canvas.height;if(this.render(M,D,g,f,S,1,l?.87:1.09-a.speed*75e-5),s){let P=this.ctx,b=Ts(.234*f,.475*S),B=b/4.18;P.save(),P.translate((f+b)*.5,.034*S),P.scale(-1,1),P.beginPath(),P.rect(0,0,b,B),P.clip(),this.render(Ki(this.track,a.s,a.x,1.49),Ki(this.track,a.s-18,a.x,.92),g.slice(1),b,B,-1,1.55),P.restore()}}film(e){let t={...e,car:0,ai:1,rival:1};return this.setup(Os(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(i,s,r)=>{let a=r*r*(3-2*r),o=138+79*r,l=-1.51,c=o-2.1+3.3*a,u=1.57,h=[o+8,-3.5+6.9*a,1.15],p=[o,0,.72],x=1.31,M=-1;i==="launch"?(o=ws(0,r-.25)**2*31,c=o*.78,h=[-6.5,-3+1.45*a,.84+a],p=[o,-.4,.76],M=1,x=1.08):i==="sweep"?(c=null,l=-1+2*On(r*_p),h=[o-15+6*a,3-3*a,6.8-4*a],p=[o,l,.47],M=1):i==="park"?(o=97,c=98,M=1,h=[o-7,-4+5*a,1.26+a],p=[o,0,.72],x=1.17):i==="pass"?(o=110+76*r,c=o-2,h=[o-9.2,-4+5*a,1.1+.7*a],p=[o,0,.72],M=1,x=1.39):i==="home"&&(o=this.track.length-53+68*r,c=o-1.2,h=[o-8-a*14,.18,1.6+4*a],p=[o+2,0,.61],M=1);let D=[{s:o,x:l,id:0}];c!==null&&D.push({s:c,x:u,id:1}),this.render(Ki(this.track,...h),Ki(this.track,...p),D,this.canvas.width,this.canvas.height,M,x)}}}render(e,t,i,s,r,a,o){let l=this.ctx,c=this.track,u=this.op,h=!u.day,p=ro(vp(u)),x=this.trees,M=t.x-e.x,D=e.z-t.z,g=Ac(M,D),f=On(g),S=ra(g),P=Ts(r*o,s*.684),b=r*.5+(t.y-e.y)*P/Math.hypot(M,D);function B(W){let Q=W.x-e.x,K=e.z-W.z,oe=Q*f+K*S,ce=P/ws(.2,oe);return{x:s*.5+(Q*S-K*f)*ce,y:b+(e.y-W.y)*ce,k:ce,z:oe}}function G(W,Q,K,oe,ce){l.fillStyle=ce,l.fillRect(W,Q,K,oe)}function X(W,Q,K,oe,ce,ue){l.lineWidth=ws(.65,ce),l.strokeStyle=ue,l.beginPath(),l.moveTo(W,Q),l.lineTo(K,oe),l.stroke()}function Y(W,Q,K,oe,ce,ue,ne,re,he){l.fillStyle=he,l.beginPath(),l.moveTo(W,Q),l.lineTo(K,oe),l.lineTo(ce,ue),l.lineTo(ne,re),l.fill()}let T=ws(s*1.52,r*2.06),A=T*.56,C=As(b-A*.48,r-A,0);G(0,0,s,r,h?"#071420":"#ad9e98"),p.naturalWidth&&l.drawImage(p,(s-T)*(.5+.43*On(g)),C,T,A);let I=h?"#0d1924":"#364238",U=h?"#183553":"#c5c2b8";G(0,ws(b+r*.12,r*.46),s,r,I);let z=null,ee=[],F=Uu(e.s/2)*2+a*180;for(let W=F;a*(W-e.s)>.96;W-=2*a){let Q=Ki(c,W),K=B(Q);if(K.z<.63){z=null;continue}let oe=(he,se=0)=>{let ve=Ki(c,W,he,se);return B(ve)},ce=oe(-Q.w*a),ue=oe(Q.w*a),ne=K.k;if((ce.z<.1||ue.z<.1)&&K.z>7){z=null;continue}let re={s:W,q:K,l:ce,b:ue,a:Q,k:ne};if(z){let he=z,se=Sc((W+16020)%40-20),ve=xp(-(se**2)*.011),xe=h?xp(-((K.z-21)**2)*.0019):0,_e=so((h?39:77)+ve*(h?19:5)+xe*21+On(W*245.3)*1.35),Te="rgb("+_e+","+(_e+(h?3:0))+","+(_e+(u.rain?17:h?12:4))+")";Y(ce.x,ce.y-1,ce.x-7*ne,ce.y+3.6*ne,he.l.x-7*he.k,he.l.y+3.6*he.k,he.l.x,he.l.y-1,I),Y(ue.x,ue.y-1,ue.x+7*ne,ue.y+3.6*ne,he.b.x+7*he.k,he.b.y+3.6*he.k,he.b.x,he.b.y-1,I),Y(ce.x,ce.y+.65,ue.x,ue.y+.65,he.b.x,he.b.y-.7,he.l.x,he.l.y-.7,Te),this.road&&K.z<48&&(l.globalAlpha=u.rain?.13:.14,Y(ce.x,ce.y,ue.x,ue.y,he.b.x,he.b.y,he.l.x,he.l.y,this.road),l.globalAlpha=1);let ye=h?"#c5d2dc":"#e4e1d9";for(let Ie of["l","b"]){let te=re[Ie],De=he[Ie],Le=Ie==="l"?1:-1;X(te.x+Le*ne*.19,te.y,De.x+Le*he.k*.19,De.y,.13*ne,ye)}if(Sc(Q.k)>.006)for(let Ie of[-.11,.11])Y(K.x+ne*(Ie-.057),K.y,K.x+ne*(Ie+.057),K.y,he.q.x+he.k*(Ie+.057),he.q.y,he.q.x+he.k*(Ie-.057),he.q.y,ye);else W%6===0&&X(K.x,K.y,he.q.x,he.q.y,.14*ne,ye);if(W===0||W===c.length)for(let Ie=0;Ie<24;Ie++){let te=Ie/24,De=(Ie+1)/24,Le=(Ae,Ze)=>ar(Ae.l.x,Ae.b.x,Ze),Pe=(Ae,Ze)=>ar(Ae.l.y,Ae.b.y,Ze);Y(Le(re,te),Pe(re,te),Le(re,De),Pe(re,De),Le(he,De),Pe(he,De),Le(he,te),Pe(he,te),Ie%2?"#17191e":"#ddd")}K.z>65&&(l.globalAlpha=Ts(.75,(K.z-65)*.006),Y(ce.x,ce.y+.5,ue.x,ue.y+.5,he.b.x,he.b.y-.5,he.l.x,he.l.y-.5,U),l.globalAlpha=1),ee.push({...re,j:he})}z=re}for(let W of i){if(W.hide)continue;let Q=Ki(c,W.s,W.x),K=B(Q);if(K.z<1.15||K.z>170||a*(W.s-e.s)<0||Sc(W.s-e.s)>170)continue;let oe=Ac((e.x-Q.x)*ra(Q.d)+(e.z-Q.z)*On(Q.d),-(e.x-Q.x)*On(Q.d)+(e.z-Q.z)*ra(Q.d))+(W.yaw||0);ee.push({actor:W,q:K,yaw:oe})}ee.sort((W,Q)=>Q.q.z-W.q.z);for(let W of ee){let{actor:Q,q:K,l:oe,b:ce,s:ue,k:ne,a:re,j:he}=W;if(Q){l.globalAlpha=1,u.rain&&(l.save(),l.translate(0,2*K.y),l.scale(1,-1),l.globalAlpha=.18,wc(l,Q.id,K.x,K.y,K.k,W.yaw,!1,Q.model),l.restore()),wc(l,Q.id,K.x,K.y,K.k,W.yaw,Q.brake>.28,Q.model,h);continue}l.globalAlpha=As((180-K.z)*.018,.02,1);for(let se of[-1,1]){let ve=se===-1?oe:ce,xe=se===-1?he.l:he.b;if(ve.z<.45||xe.z<.45)continue;let{x:_e,y:Te}=ve,ye=ve.k,Ie=(u.reverse?-1:1)*(u.route===1||u.route===4?-1:1)*a===se||On((ue+90)*.026)>.25;if(_e<-11*ye||_e>s+11*ye)continue;if(Ie&&Y(_e,Te,_e+se*ye*8,Te-ye*(4+On(ue*.4)),xe.x+se*xe.k*8,xe.y-xe.k*(4+On(he.s*.4)),xe.x,xe.y,h?"#0b1720":"#223530"),x&&ue%4===0&&(Ie||On(ue*.079)>.49)){let Pe=On(ue*6.2+se*31),Ae=(8.9+2.1*Pe)*ye,Ze=Te-Ae*.92,ke=On(ue*27.5)>.15?1:0;l.drawImage(x,360*ke+2,2,356,356,_e+se*(.47*Ae+ye*.46)-Ae*.5,Ze,Ae,Ae),K.z<74&&l.drawImage(x,362,362,356,356,_e+se*2.22*ye-2.15*ye,Te-ye*2.12,4.3*ye,2.4*ye)}ue%4===0&&G(_e-.08*ye,Te-.84*ye,.16*ye,.84*ye,h?"#47515d":"#838581");let te=xe.x,De=xe.y*1,Le=xe.k;if(Y(_e,Te-.53*ye,te,De-.53*Le,te,De-.82*Le,_e,Te-.82*ye,h?"#526579":"#9ca5af"),X(_e,Te-.8*ye,te,De-.8*Le,.065*ye,h?"#a6b1bc":"#e3e8ef"),X(_e,Te-.62*ye,te,De-.62*Le,.052*ye,"#2a3340"),ue%8===0&&G(_e-.055*ye,Te-.91*ye,.115*ye,.13*ye,se<0?"#ffa095":"#ffdf90"),ue%12===0&&re.k*a*se<-.007){G(_e-ye*.055,Te-ye*1.47,ye*.11,ye*.7,"#82909d"),G(_e-.49*ye,Te-ye*2.03,ye*.98,ye,"#10151e");let Pe=_e+se*.22*ye,Ae=_e-se*.22*ye;X(Pe,Te-ye*1.91,Ae,Te-ye*1.54,ye*.18,"#fff8db"),X(Ae,Te-ye*1.54,Pe,Te-1.16*ye,ye*.18,"#fff8db")}if(ue%40===0&&se*a===-1){let Pe=Te-6*ye,Ae=_e-se*1.67*ye;X(_e+se*ye*.22,Te,_e+se*ye*.22,Pe,.108*ye,"#677687"),X(_e+se*ye*.22,Pe,Ae,Pe-.44*ye,.105*ye,"#868e92"),h&&(Tc(l,Ae,Pe-.42*ye,ye*2.9,"255,197,99"),G(Ae-.33*ye,Pe-.45*ye,ye*.65,ye*.12,"#fff3c9"))}}if(ue===c.length||ue===0){let se=Sc(ce.x-oe.x),ve=K.y-4.95*ne;X(oe.x,oe.y,oe.x,ve,.18*ne,"#bec6cf"),X(ce.x,ce.y,ce.x,ve,.18*ne,"#bec6cf"),G(oe.x,ve,se,1.1*ne,"#161c23"),G(oe.x,ve,se,.12*ne,"#f32b21"),G(oe.x,ve+ne,se,.1*ne,"#f32b21"),l.textAlign="center",l.fillStyle="white",l.font="italic bold "+ws(2,ne*.93)+"px sans-serif",l.fillText(ue?"FINISH":"START",(ce.x+oe.x)/2,ve+ne*.9)}}l.globalAlpha=1;let J=l.createLinearGradient(0,0,0,r);J.addColorStop(0,"#0407173f"),J.addColorStop(.55,"#07092100"),J.addColorStop(1,"#05091d38"),G(0,0,s,r,J)}};(function(){"use strict";let n=Math.PI*2,e=Math.sin,t=Math.exp,i=(S,P=0,b=1)=>Math.max(P,Math.min(b,S)),s,r=!1,a="menu",o,l=!1,c=()=>typeof document<"u"&&document.hidden,u=12801,h=()=>(u=Math.imul(u,1664525)+1013904223|0)/2147483648;function*p(){function P(F,J,W=1){let Q=Math.round(F*16e3),K=s?s.createBuffer(W,Q,16e3):new AudioBuffer({length:Q,numberOfChannels:W,sampleRate:16e3});for(let oe=0;oe<W;oe++)J(K.getChannelData(oe),oe);return K}function b(F,J){return P(F,W=>{for(let Q=0;Q<W.length;Q++)W[Q]=J(Q/16e3,Q)*Math.min(1,(W.length-Q-1)/80)})}let B=P(3.2,F=>{let J=0,W=0,Q=0;for(let K=0;K<F.length;K++){let oe=h();J+=.029*(oe-J),W+=.35*(oe-W),Q+=.69*(oe-Q),F[K]=(J*1.84+W*.44+Q*.13)*(.9+.1*e(n*K/F.length))}for(let K=0;K<132;K++){let oe=Math.floor((h()*.5+.5)*F.length),ce=n*(2400+1670*h())/16e3,ue=.21*(1+h()),ne=0;for(let re=0;re<490;re++)ne+=.4*(h()-ne),F[(oe+re)%F.length]+=ue*(ne+.39*e(ce*re-.003*re*re)),ue*=.99}},2);yield;let G=P(1.8,F=>{for(let J=0;J<F.length;J++)F[J]=h()},2);yield;let X=b(2.4,F=>{let J=n*261.6256*F+.035*e(32*F);return(.63*e(J+.75*t(-5*F)*e(2.01*J))+.26*e(J*1.004)+.1*e(2.002*J))*t(-1.81*F)*(1-t(-350*F))});yield;let Y=P(3.4,(F,J)=>{let W=J?.997:1.003;for(let Q=0;Q<F.length;Q++){let K=Q/16e3,oe=K*n*261.6256,ce=oe*W+.22*e(4.2*K+J);F[Q]=(.39*e(oe)+.34*e(ce)+.14*e(2*ce)+.083*e(3*oe)+.048*e(4*ce)+.031*e(5*oe))*(1-t(-12*K))*t(-.23*K)}},2);yield;let T=b(1.6,F=>{let J=n*65.4064*F+.13*(1-t(-210*F));return(.71*e(J)+.26*e(2*J)+(.21*e(3*J)+.14*e(4*J)+.08*e(6*J))*t(-8*F))*t(-1.5*F)}),A=b(.47,F=>.95*e(n*(53*F+1.16*(1-t(-64*F))))*t(-10*F)+.2*h()*t(-240*F)),C=b(.36,F=>{let J=t(-19*(F<.031?F%.011:F-.025));return .45*e(n*(178*F+.42*(1-t(-90*F))))*t(-23*F)+h()*(.41*J+.17*t(-9*F))}),I=0,U=b(.34,F=>{let J=h(),W=J-I;return I=J,(W*.51+.11*e(28700*F)+.09*e(36100*F))*t(-16*F)});yield;let z=b(.091,F=>(.28*h()+.62*e(8e3*F)+.43*e(4200*F))*t(-91*F)),ee=b(.68,F=>{let J=e(911*F)+.41*e(2431*F)+.18*e(5170*F);return .47*h()*t(-9*F)+.58*e(296*F+2*e(74*F))*t(-8*F)+.21*J*t(-12*F)+h()*.32*t(-34*(F%.036))*t(-6*F)});return{rain:B,hiss:G,key:X,pad:Y,bass:T,kick:A,snap:C,hat:U,tap:z,impact:ee}}let x=p(),M;function D(){if(!(M||c()))try{M=x.next().value,M||window.requestIdleCallback(D)}catch{x=p()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(D);function g(){let S=s;for(;!M;){let Fe=x.next();if(Fe.done&&!Fe.value)throw Error("Audio initialization failed");M=Fe.value}let{rain:P,hiss:b,key:B,pad:G,bass:X,kick:Y,snap:T,hat:A,tap:C,impact:I}=M;function U(Fe,Ve){return Fe.connect(Ve),Fe}function z(Fe,Ve=1){let Ue=U(S.createGain(),Fe);return Ue.gain.value=Ve,Ue}function ee(Fe,Ve){if(!S.createStereoPanner)return Fe;let Ue=U(S.createStereoPanner(),Fe);return Ue.pan.value=Ve,Ue}function F(Fe,Ve,Ue,Je=.7){let st=U(S.createBiquadFilter(),Fe);return st.type=Ve,st.frequency.value=Ue,st.Q.value=Je,st}function J(Fe,Ve,Ue,Je=S.currentTime){Fe.setTargetAtTime(Ve,Je,Ue)}function W(Fe,Ve,Ue=.1){J(Fe.gain,Ve,Ue)}let Q=z(S.destination,0),K=U(S.createDynamicsCompressor(),Q);K.threshold.value=-9,K.ratio.value=5,K.knee.value=8,K.attack.value=.004,K.release.value=.17;let oe=F(K,"highpass",29),ce=z(oe),ue=z(oe,0),ne=z(oe),re=z(ne,0),he=z(re),se=z(re),ve=z(re),xe=z(oe,0);function _e(Fe,Ve,Ue=0){let Je=z(Ve,Ue),st=U(S.createBufferSource(),Je);return st.buffer=Fe,st.loop=!0,st.start(0,Math.random()*Fe.duration),{amp:Je,speed:st.playbackRate,src:st}}function Te(Fe,Ve,Ue,Je,st=1,lt=0,ft=.002,Ot=.07){let O=z(Ve,0),ae=U(S.createBufferSource(),O);ae.buffer=Fe,ae.playbackRate.value=st;let me=O.gain,ge=Fe.duration/st;return me.setValueAtTime(0,Ue),me.linearRampToValueAtTime(Je,Ue+ft),ae.start(Ue),lt&&lt+Ot<ge&&(me.setValueAtTime(Je,Ue+lt),me.linearRampToValueAtTime(0,Ue+lt+Ot),ae.stop(Ue+lt+Ot+.01)),ae}_e(P,ue,1);let ye=[[[1,.84,.95,.87,.99,.88],[.32,.27,.13,.08],142,754,7250,1.03,!0],[[1,.9,.94,.98,.85,.95],[.22,.48,.2,.16],169,922,7820,.88,!1],[[1,.8,.91,.83,.99,.84],[.41,.32,.13,.24],123,824,7650,1.08,!0],[[1,.74,.95,.89],[.32,.48,.16,.17],187,1050,6860,1.01,!1],[[1,.84,.99,.78,.91,.74],[.47,.13,.12,.14],105,641,6550,1.17,!0],[[1,.86,.99,.79],[.23,.53,.34,.18],191,1200,7800,.91,!1],[[1,.91,.95,.93],[.12,.79,.18,.66],239,1490,8470,.81,!0],[[1,.67,.87,.57],[.68,.19,.38,.12],119,733,7080,1.14,!0],[[1,.81,.99,.9],[.41,.47,.13,.32],147,953,7530,.94,!1],[[1,.94,.97,.9],[.2,.34,.62,.4],226,1340,8310,.83,!1]],Ie=new Map;function te(Fe){if(Ie.has(Fe))return Ie.get(Fe);let[Ve,Ue]=ye[Fe],Je=Fe===6,st=Fe===7,lt=S.createBuffer(1,12800,16e3),ft=lt.getChannelData(0),Ot=24*Ve.length,O=ft.length/Ot,ae=1121+Fe,me=0,ge=0,fe=()=>(ae=Math.imul(ae,1664525)+1013904223|0)/2147483648;for(let Ce=0;Ce<Ot;Ce++){let Be=Ve[Ce%Ve.length]*(1+fe()*(Je?.035:.09)),qe=st&&Ce%2?.108:0,Ke=Math.floor(O*(Ce+.065+qe+fe()*(Je?.013:.04)));for(let et=0;et<O*2;et++){let Xe=et/O;ft[(Ke+et)%ft.length]+=Be*((1.53*e(5.9*Xe)+.48*e(14*Xe)+.24*e(33*Xe)+.3*fe())*t(-3.5*Xe)-.37*e(3*Xe)*t(-1.84*Xe))}}for(let Ce=0;Ce<ft.length;Ce++){let Be=n*Ce/O,qe=Je?.63*e(Be/6):.13*e(Be/Ve.length),Ke=ft[Ce]+Ue[0]*e(Be/2)+Ue[1]*e(Be*2+qe)+Ue[2]*e(Be*3+.47)+Ue[3]*e(Be*4-.52+qe)+.085*e(Be*7+.37*e(Be/2));ft[Ce]=Math.tanh(1.24*Ke),me+=ft[Ce]}me/=ft.length;for(let Ce=0;Ce<ft.length;Ce++)ge+=(ft[Ce]-me)**2;let Ee=.55/Math.sqrt(ge/ft.length);for(let Ce=0;Ce<ft.length;Ce++)ft[Ce]=(ft[Ce]-me)*Ee;return Ie.size===3&&Ie.delete(Ie.keys().next().value),Ie.set(Fe,lt),lt}function De(Fe,Ve,Ue){let[,,Je,st,lt,ft,Ot]=ye[Fe],O=Ve?.engine===1,ae=Ve?.engine===2||!O&&Ot,me=F(Ue,"peaking",Je,1.5);me.gain.value=3;let ge=F(me,"peaking",st,1.27);ge.gain.value=O||Fe===9?5:3.6;let fe=F(ge,"lowpass",400,.87),Ee=_e(te(Fe),fe),Ce=F(ee(Ue,.23),"bandpass",540,1.42),Be=_e(b,Ce),qe=ae&&F(ee(Ue,-.24),"bandpass",1800,8),Ke=ae&&_e(b,qe),et=ae?[Ee,Be,Ke]:[Ee,Be];function Xe(xt,Dt,Tt,Mt=.038){let Ye=i(xt/8500),$t=Fe===9||O?i((Ye-.63)*13):0,Et=.004*e(Tt*31)+.002*e(Tt*47)+.013*(1-Ye)*e(Tt*12);J(Ee.speed,xt/3600*(1+Et),Mt,Tt),J(Ee.amp.gain,.103+Dt*.082+Ye*.027+.026*$t*Dt,.043,Tt),J(fe.frequency,231+st*.156+Ye*820+Dt*(455+Ye*st*1.82+$t*540),.054,Tt),J(Ce.frequency,st*(.4+.71*Ye)+$t*210,.079,Tt),J(Be.amp.gain,.035+Dt*(.15+.07*Ye+.15*$t),.061,Tt),ae&&(J(qe.frequency,830+Ye*2080,.15,Tt),J(Ke.amp.gain,Ye*Dt*(Ve?.engine===2?.35:.245),.09,Tt))}return{set:Xe,stop:xt=>{for(let Dt of et)Dt.src.stop(xt)},boost:ae,red:O?Math.min(8500,lt+410):lt,spool:O?ft*.9:ft}}function Le(Fe){return Number.isInteger(Fe)&&ye[Fe]?Fe:0}let Pe=null;function Ae(){if(!Pe)return;let{gate:Fe,voice:Ve,tails:Ue,until:Je}=Pe,st=S.currentTime;if(Pe=null,st<Je){Fe.gain.cancelScheduledValues(st),J(Fe.gain,0,.006,st),Ve.stop(st+.033);for(let lt of Ue)lt.stop(st+.033);ne.gain.cancelScheduledValues(st),J(ne.gain,1,.1,st)}}function Ze(Fe,Ve){if(r||c()||a==="race")return!1;Ae(),Fe=Le(Fe);let Ue=z(oe,0),Je=De(Fe,Ve,Ue),st=[],lt=S.currentTime+.004,ft=Je.red,Ot=Je.spool;if(J(ne.gain,.29,.078,lt),J(Ue.gain,1.09,.021,lt),Je.set(1010,0,lt,.008),Je.set(.64*ft,1,lt+.093,.104*Ot),Je.set(.33*ft,.06,lt+.279,.152*Ot),Je.set(ft,1,lt+.434,.159*Ot),Je.set(.968*ft,.79,lt+.83,.064),Je.set(.48*ft,0,lt+.976,.212*Ot),Je.set(965,0,lt+1.28,.208*Ot),Je.boost){let O=F(ee(Ue,-.2),"bandpass",1330,1.16);st.push(Te(b,O,lt+.982,.25,.88,.06,.018,.235))}return(Fe===6||Fe===7)&&st.push(Te(I,Ue,lt+1.14,.085,2.13,.014,.001,.05)),J(Ue.gain,0,.069,lt+1.602),Je.stop(lt+2),J(ne.gain,1,.22,lt+1.54),Pe={gate:Ue,voice:Je,tails:st,until:lt+2},!0}let ke=F(xe,"lowpass",170),Z=_e(b,ke),m=F(xe,"bandpass",950,11),q=_e(b,m),v=F(xe,"bandpass",720,1.9),E=_e(b,v),d=F(ce,"bandpass",1040,1.12),y=ee(xe,-.55),_=F(y,"lowpass",680),R=null,H=-1,w=null,L=-1,N=-1,k=-1,V=1/0,ie=!1,j=0,le=-1;function $(Fe){let Ve=S.currentTime,Ue=Ve-k;if(Ue<.023||a!=="race"||r||c())return;k=Ve;let Je=i((+Fe.speed||0)/185),st=i(+Fe.rpm||0,850,8500),lt=i(+Fe.throttle||0),ft=i(+Fe.brake||0),Ot=st/8500,O=i(+Fe.slip||0)*i(Je*5);ie!==!!Fe.rain&&(ie=!!Fe.rain,W(ue,ie?.143:0,.3));let ae=Le(Fe.car),me=Fe.tune?.engine||0;if((w===null||L!==ae||me!==N)&&(w&&w.stop(Ve),L=ae,N=me,w=De(ae,Fe.tune,xe)),w.boost&&j>.68&&lt<.26&&Ot>.54&&Ve-le>.45&&(Te(b,d,Ve,.16*Ot,.84,.053,.018,.19),(ae===6||ae===7)&&Ot>.7&&Te(I,xe,Ve+.112,.097*Ot,2.13,.014,.001,.05),le=Ve),j=lt,w.set(st,lt,Ve),J(ke.frequency,90+280*Je+(ie?130:0),.145),W(Z.amp,Je*(ie?.65:.56),.15),J(m.frequency,750+370*Je+160*O+55*e(Ve*17)+20*e(Ve*31),.045),W(q.amp,O*(ie?.54:.99),.052),W(E.amp,(.32*O+.13*Je*ft)*(ie?1.25:1),.058),Fe.rival==null||!Number.isFinite(Fe.rival))R&&W(R.amp,0,.14),V=1/0;else{let ge=Le(Fe.rivalId);H!==ge&&(R&&R.src.stop(Ve),H=ge,R=_e(te(H),_));let fe=Fe.rival,Ee=Math.abs(fe),Ce=Ue<.3&&isFinite(V)?i((fe-V)/Ue,-27,27):0,Be=i(Je+Ce*.0195),qe=i(1050+Be*13300,950,5e3)+Be*4%1*1920;J(R.speed,qe/3600*(1-Math.sign(fe)*Ce/320),.115),W(R.amp,.133/(1+(Ee/14)**1.5),.075),y.pan&&J(y.pan,-.64/(1+Ee/14),.09),J(_.frequency,520+1450/(1+Ee/10),.14),V=fe}}let be=15/94,pe=(Fe,Ve=60)=>2**((Fe-Ve)/12),Me=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],Oe=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],ze=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],it=ee(se,.1),Pt=ee(re,.62),Jt=ee(re,-.62),wt=U(S.createDelay(1),z(Jt,.3));wt.delayTime.value=be*3;let Dn=U(S.createDelay(1),z(Pt,.17));Dn.delayTime.value=be*3,se.connect(wt),wt.connect(Dn);let ri=ee(he,.29),Mo=ee(ve,-.25),bo=ee(he,-.08);function Di(Fe,Ve){let Ue=Fe%16,Je=Math.floor(Fe/16)%32,st=Je>>3,lt=Me[Oe[st][Je%8]],ft=st===2,Ot=Je<2||Je===31;if(Ue===0)for(let ae=1;ae<5;ae++)Te(G,ve,Ve+.02*ae,.063,pe(lt[ae]),be*14,.13,.62);if(Ue===0||!Ot&&!ft&&(Ue===6||Ue===10||Ue===14)||ft&&Ue===10){let ae=Ue===14?12:Ue===6&&Je%2?7:0;Te(X,he,Ve,.162,pe(lt[0]+ae,36),be*(Ue===0?4.5:Ue===14?1:2.6),.007,.095)}let O=ze[st===1?8+Je%8:st===2?8+(Je+2)%8:Je%8];for(let[ae,me,ge]of O)if(Ue===ae&&(!ft||ge>=5)){let fe=ft?lt[3]+12:me;Te(B,it,Ve,.137+(ge>4?.043:0),pe(fe),be*ge,.008,.22),st===3&&ge>4&&Te(B,se,Ve+.017,.064,pe(fe-12),be*ge,.022,.22)}if(!Ot&&(Ue%4===2||Je%4===3&&Ue===13)){let ae=lt[[2,3,1,4][Ue>>2]]+(Ue===6||Ue===14?12:0);Te(B,Mo,Ve,.049,pe(ae),.19,.009,.15)}Ot||((Ue===0||Ue===8||!ft&&((Je%2?Ue===7:Ue===10)||Je%4===3&&Ue===14))&&Te(Y,he,Ve,ft?.16:.26),(Ue===4||Ue===12)&&(!ft||Ue===12)&&Te(T,bo,Ve,.19),(Ue%2===0||!ft&&Ue===15&&Je%2)&&(!ft||Ue%4===2)&&Te(A,ri,Ve+.013*(Ue%4===2),Ue%4===2?.062:.036,1+h()*.04,Ue===14?.18:.041,.001,.025))}let ma=0,as=0,os;function Ns(){if(S.state!=="running"||r||c())return;let Fe=S.currentTime;for(as<Fe&&(as=Fe+.025);as<Fe+.24;)Di(ma++,as),as+=be}function So(Fe){if(r||c())return;let Ve=S.currentTime+.002;switch(Fe){case"tap":Te(C,ce,Ve,.138,1+.04*h());break;case"go":Te(b,d,Ve,.32,.74,.16,.134,.29),Te(Y,ce,Ve+.095,.29,.8),Te(B,ce,Ve+.113,.12,pe(62));break;case"tick":Te(C,ce,Ve,.17,.72),Te(B,ce,Ve,.255,pe(69),.085,.004,.082);break;case"start":Te(B,ce,Ve,.21,pe(81),.24,.004,.27),Te(B,ce,Ve,.154,pe(74),.2,.004,.27),Te(Y,ce,Ve,.32);break;case"shift":Te(I,ce,Ve,.119,1.82,.05,.001,.07),Te(b,d,Ve,w?.boost?.23:.079,.91,.046,.016,.14);break;case"hit":Te(I,ce,Ve,.58,.87+.09*h()),Te(I,ce,Ve+.094,.2,1.21),Te(Y,ce,Ve,.36,.7);break;case"win":case"loss":{let Ue=Fe==="win";Te(Y,ce,Ve,.29,.8),Te(b,d,Ve,.12,.72,.37,.21,.63),(Ue?[62,65,69,72,74,81]:[69,65,64,57]).forEach((Je,st)=>{Te(B,ce,Ve+st*(Ue?.096:.155),.253,pe(Je))});break}}}function gr(){let Fe=!r&&!c(),Ve=a==="story",Ue=a==="race",Je=a==="pause";if((!Fe||a!=="garage")&&Ae(),W(Q,Fe?.9:0,.018),W(re,Je?.22:Ue?.31:Ve?.55:.97,.23),W(he,Ve?.26:Ue?1.4:.92,.19),W(se,Ve?.68:Ue?.48:1,.22),W(xe,Ue?1:0,.065),W(ue,Ue?ie?.143:0:Je?.039:Ve?.088:.066,.33),!Ue&&k>=0){V=1/0,k=-1,j=0,ie=!1,w&&w.set(925,0,S.currentTime,.054);for(let st of[R,Z,q,E])st&&W(st.amp,0,.06)}Fe&&!os&&(Ns(),os=setInterval(Ns,75)),!Fe&&os&&(clearInterval(os),os=0)}return{drive:$,fx:So,update:gr,rev:Ze,stopRev:Ae}}function f(){if(!(l||c()))try{if(!s){let S=window.AudioContext||window.webkitAudioContext;if(!S){l=!0;return}s=new S({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),o||(o=g(),o.update())}catch{l=!0}}window.Sound={unlock:f,mute(S){r=!!S,o&&o.update()},scene(S){a!==S&&(a=S,o&&o.update())},rev(S,P){return r||c()?!1:(f(),o?o.rev(S,P):!1)},stopRev(){o&&o.stopRev()},fx(S){o&&o.fx(S)},drive(S){o&&o.drive(S)}},document.addEventListener("visibilitychange",()=>{o&&(!c()&&!r&&f(),o.update())})})();var{sin:Ln,cos:ao,atan2:oo,hypot:qx,abs:Nu,PI:Pi,min:aa,max:Qi}=Math,yp=n=>Qi(0,aa(1,n)),Cc=(n,e,t)=>n+(e-n)*t,Mp=n=>n*n*(3-2*n),ji=(n,e,t)=>Mp(yp((t-n)/(e-n)));function Xx(n){let e=Os(n.route,n.reverse),t=e.points,i=204,s=t.length-1,r=s-150,a=t[i],o=t[r],l=x=>oo(t[x+1].x-t[x-1].x,t[x-1].z-t[x+1].z),c=l(i)-l(r),u=ao(c),h=Ln(c),p=t.slice(r+1).map(x=>({...x,x:a.x+u*(x.x-o.x)-h*(x.z-o.z),z:a.z+h*(x.x-o.x)+u*(x.z-o.z),y:a.y+x.y-o.y}));return{length:(i+p.length)*2,points:t.slice(0,i+1).concat(p)}}function Yx(n){let e=new pn(1,1),t=()=>new on({transparent:!0,blending:Fn,depthWrite:!1,uniforms:{tint:{value:new de}},vertexShader:`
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
    }`}),i=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let a=new It(e,r);return a.renderOrder=4,n.add(a),a})}),s=new de;return(r,a,o,l,c,u)=>{let h=i[a];s.copy(o.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let p=s.z<0,x=Nu(s.z)/Qi(.01,s.length()),M=ji(.18,.94,x),D=(l?.34:1)*(p?.71:.36+.44*c)*M*(.78+.26*u),g=h[0].material.uniforms.tint.value;p?g.set(.57,.8,1):g.set(1,.075,.023),g.multiplyScalar(D);for(let f=0;f<2;f++){let S=h[f];S.visible=r.visible&&D>.008,S.visible&&(S.position.set((f?1:-1)*(p?.58:.56),p?.485:.663,p?-2.242:2.284),S.position.applyMatrix4(r.matrixWorld),S.quaternion.copy(o.quaternion),S.scale.set(p?4.8:4.1,p?1.02:.95,1))}}}function Zx(n){let e=new Qt,t=160,i=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<t;u++)i.set([a(),a(),a()],u*3),s.set([a(),u&1?1:-1],u*2);e.setAttribute("position",new Wt(i,3)),e.setAttribute("trail",new Wt(s,2));let o=()=>{let u=new on({transparent:!0,depthWrite:!1,blending:Fn,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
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
     `}),h=new Ha(e,u);return h.frustumCulled=!1,h.renderOrder=1,n.add(h),h},l=[o(),o()],c=(u,h,p,x,M,D,g)=>{let f=l[h],S=f.material.uniforms;S.amount.value=M*aa(D/68,1)*.39+g*.54,f.visible=u.visible&&S.amount.value>.005,f.visible&&(f.position.copy(u.position),f.quaternion.copy(u.quaternion),S.clock.value=p,S.distance.value=1.7+D*.045,S.H.value=x)};return c.dispose=()=>{e.dispose();for(let u of l)u.removeFromParent(),u.material.dispose()},c}function bp(n,e){let t={...e,car:0,tune:0,ai:1},i=Xx(t),s=Eo(i,t),{p:r,bot:a}=s;n.setup(i,t,s);let{scene:o,player:l,rival:c}=n,u=Yx(o),h=Zx(o),p=new de,x=new de,M=(T,A,C,I)=>{let U=Qi(0,aa(i.points.length-2,Math.floor(A*.5))),z=i.points[U],ee=i.points[U+1],F=A*.5-U,J=Cc(z.dir,ee.dir,F);T.set(Cc(z.x,ee.x,F)+ao(J)*C,Cc(z.y,ee.y,F)+I,Cc(z.z,ee.z,F)+Ln(J)*C)},D="",g=0,f=0,S=!1,P=T=>i.points[Qi(0,aa(i.points.length-1,Math.round(T/2)))],b=160,B=0;for(let T=160;T<=294;T+=2){let A=Nu(P(T).k)*(1-Nu(T-215)*.001);A>B&&(b=T,B=A)}let G=Math.sign(P(b).k)||1,X=(T,A)=>{for(let C of T.children)C.position.y===.338&&(C.rotation.x=-A/.338)};function Y(T,A,C){if(S||n.scene!==o)return;let I=yp(C??A/3),U=Mp(I),z=A||0,ee=D!==T||z<g,F=0,J=-1.58,W=0,Q=1.58,K=0,oe=0,ce=44,ue=0,ne=0,re=0,he=0,se=!0,ve,xe,_e,Te,ye,Ie;switch(T){case"duel":{F=b-64+I*82,W=F-3.4+5.15*U,J=-1.5+.23*Ln(Pi*I),Q=1.48+.22*ao(Pi*I),K=97,oe=K+9.2*Ln(Pi*I),ve=F+5.8+1.29*U,xe=-3.35+6.47*U,_e=.54+.5*Ln(Pi*I)+.26*U,Te=F+.45,ye=-.66+1.26*U,Ie=.632,ce=33.3+8.9*Ln(Pi*I),ue=.067-.1*U;break}case"launch":{let De=Qi(0,I-.29),Le=ji(.26,.31,I);J=-1.78,Q=1.76,F=27*De*De,W=23*Qi(0,De-.027)**2,K=64.8*De,oe=55.2*Qi(0,De-.027),ne=1-Le,re=1-ji(.305,.36,I),he=Le*(1-ji(.48,.78,I));let Pe=ji(.16,.81,I),Ae=(1-Pe)*(.003+.008*ji(.06,.3,I));ve=-1.97-1.22*Pe+F*.32,xe=-3.82+.96*Pe,_e=.32+.58*U+Ae*Ln(70*z),Te=F-1.24+1.89*Pe,ye=J+.06+1.34*Pe,Ie=.41+.29*Pe,ce=36+6*U,ue=-.046+.06*U;break}case"sweep":{F=b-46+84*I,W=F-58,K=95,se=!1,J=G*(-1.81+3.48*Ln(Pi*I)),ne=ji(0,.13,I)*(1-ji(.3,.49,I));let De=1-U;ve=F-7.19-7.62*De,xe=J*.36-G*2.7*De,_e=1.44+9.72*De,Te=F+1.4+3.13*De,ye=J*.86,Ie=.53,ce=32+7*U,ue=-G*.072*Ln(Pi*I);break}case"pass":{let Le=b-27,Pe=I-.48;F=Le+72*Pe,W=F-4.8+2.2*I,K=86,oe=89,J=-1.39+.36*U,Q=1.27+.42*U,ve=Le+.72*Pe,xe=-3.94,_e=.4+.43*I,Te=F-.65,ye=-.36,Ie=.64;let Ae=Math.exp(-Pe*Pe*36);ce=14.5+45*Ae+3*I,ue=-.073*Ae;break}case"home":{F=i.length-59+77*I,W=F-.68-1.35*Ln(Pi*I),J=-1.73,Q=1.68,K=oe=91,ve=F-7.65-19.32*U,xe=-2.4+4.65*U,_e=1.34+4.65*U,Te=F+1.2,ye=0,Ie=.9,ce=34-8*U,ue=.015*(1-U);break}case"park":default:{F=t.route===1?92:80,W=F+1.3,J=-1.61,Q=1.63,ne=.14+.34*ji(.61,.75,I),re=.16;let De=-.73+.89*(.48*I+.52*U);ve=F-6.6*ao(De),xe=6.6*Ln(De),_e=.6+1.04*U,Te=F+.16,ye=-.68+.57*U,Ie=.65,ce=31.3,ue=-.025*(1-U)}}let te=(De,Le,Pe,Ae,Ze)=>{De.s=Le,De.x=Pe,De.brake=Ze,De.speed=Ae,De.steer=P(Le).k*12,De.yaw=-De.steer*.044};te(r,F,J,K,ne),te(a,W,Q,oe,re),M(p,ve,xe,_e),M(x,Te,ye,Ie),n.race(s,0,0,!1,0,(De,Le)=>{c.visible=se;for(let m of n.set.chunks)m.group.visible=m.start-216<ve&&m.start+312>ve;let Pe=oo(x.x-p.x,p.z-x.z);f=ee?Pe:f+oo(Ln(Pe-f),ao(Pe-f)),De.position.copy(p),De.lookAt(x);let Ae=K/110*.0027;De.rotateZ(ue+Ae*Ln(29*z)),De.rotateX(Ae*.37*Ln(23*z)),De.fov=2*oo(Math.tan(ce*Pi/360)*Qi(1,1.9/De.aspect),1)*180/Pi,De.updateProjectionMatrix();let Ze=oo(x.y-p.y,qx(x.x-p.x,x.z-p.z));Le(f,De.aspect,De.fov,Ze*.79);let ke=o.background;ke.repeat.y=aa(1,ke.repeat.y),ke.offset.y=Qi(0,aa(1-ke.repeat.y,.5-ke.repeat.y*.5+Ze*.79)),X(l,F),X(c,W);let Z=1+.15*Ln(z*18);u(l,0,De,t.day,ne,Z),u(c,1,De,t.day,re,Z),h(l,0,z,n.r.domElement.height,+!!t.rain,K,he),h(c,1,z,n.r.domElement.height,+!!t.rain,oe,he)}),D=T,g=z}return{draw:Y,dispose(){S||(h.dispose(),n.scene===o&&n.clear(),S=!0)}}}function Sp(){let e=2*Math.PI,{sin:t,exp:i,min:s,max:r,abs:a}=Math,o=new Map,l,c,u,h=!1,p=705041,x=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,M=()=>2*x()-1;function D(C,I,U=!1){let z=l.createBuffer(U?2:1,Math.round(C*24e3),24e3);for(let ee=0;ee<z.numberOfChannels;ee++){let F=z.getChannelData(ee);I(F,ee);let J=0,W=0,Q=.01;for(let K=0;K<F.length;K++)W=F[K]-J+.992*W,J=F[K],F[K]=W*s(1,K/14,(F.length-K-1)/92),Q=r(Q,a(F[K]));for(let K=0;K<F.length;K++)F[K]/=Q}return z}function g(C,I,U,z,ee,F=0,J=0){let W=U*e/24e3,Q=i(-1/(24e3*ee)),K=Math.floor(I*24e3),oe=s(C.length,K+Math.ceil(ee*24e3*6));if(F){let ce=0,ue=F*e/24e3;for(let ne=K;ne<oe;ne++)ce+=W+ue,ue*=.996,C[ne]+=z*t(ce),z*=Q}else{let ce=2*Q*Math.cos(W),ue=Q*Q,ne=i(-1/(24e3*r(1e-4,J))),re=z*t(W),he=0,se=J?1:0;for(let ve=K;ve<oe;ve++){C[ve]+=re*(1-se);let xe=ce*re-ue*he;he=re,re=xe,se*=ne}}}function f(C,I,U,z,ee=.8,F=.001){let J=Math.floor(I*24e3),W=s(C.length,J+Math.ceil(z*24e3*6)),Q=i(-1/(24e3*z)),K=1/(F*24e3),oe=0,ce=0;for(let ue=J;ue<W;ue++)oe+=ee*(M()-oe),ce+=ee*.15*(oe-ce),C[ue]+=(oe-ce)*U*s(1,(ue-J)*K),U*=Q}function S(C,I,U,z){f(C,I,.95*U,.012,.72),g(C,I,z,.38*U,.023,z*.28),g(C,I,z*2.48,.17*U,.012)}function P(C,I,U){f(C,I,U,.018,.59),f(C,I+.004,U*.53,.032,.23),g(C,I+.002,172,U*.18,.021,152)}let b={hum:()=>D(1.2,C=>{let I=0;for(let U=0;U<C.length;U++){let z=e*50*U/24e3;I+=.035*(M()-I),C[U]=.36*t(z)+.25*t(2*z)+.13*t(4*z)+I*.72+(.026*t(13*z)+.015*t(42*z)+M()*.036)*(.5+.44*t(2*z))}}),spanner:()=>D(1.3,C=>{for(let[I,U]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){S(C,I,U,347);for(let[z,ee]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])g(C,I,z,U*ee,.086+.057*x())}f(C,.25,.25,.13,.41,.04)}),keys:()=>D(.94,C=>{for(let[I,U]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let z=.96+x()*.16;f(C,I,U*.5,.009),g(C,I,875*z,U*.17,.02);for(let ee of[2130,3284,4705,6623,7551])g(C,I,ee*z,.165*U,.032+x()*.055)}f(C,.09,.12,.16,.38,.04),S(C,.31,.31,310)}),shutter:()=>D(1.87,C=>{let I=0;for(let U=0;U<1.22;U+=.037+x()*.021+.02*i(-U*3)){let z=(.64+.2*M())*(1-.2*t(U*9));f(C,U,z*.66,.028,.46),g(C,U,158+11*M(),.24*z,.065),g(C,U+.01,812+103*M(),.12*z,.04),g(C,U+.009,393+18*M(),.115*z,.075),I++%3===0&&S(C,U,.5*z,410)}for(let[U,z]of[[1.226,1],[1.292,.36],[1.348,.18]])f(C,U,z*.81,.055),g(C,U,77,z*.84,.106,70),g(C,U,316,z*.38,.17),g(C,U,1047,z*.21,.09)}),starter:()=>D(.89,C=>{S(C,0,.83,285),S(C,.058,.37,987);let I=0;for(let U=1800;U<16400;U++){let z=(U-1800)/14600,ee=t(e*(4*z+1.38*z*z));I+=(.046+.032*ee+.043*z)*s(1,12*z),C[U]+=(.17*t(I)+.064*t(I*4)+.04*t(I*6.4)+M()*.091)*(.65+.34*ee)*s(1,z*20,(1-z)*12)}for(let U of[.57,.65,.708])g(C,U,59,.42,.055,138);f(C,.64,.52,.066,.22)}),engine:()=>D(1,C=>{for(let I=0;I<180;I++){let U=Math.round((I+.04*M())*24e3/180),z=[1,.92,.87,1,.83,.93][I%6]*(1+.1*M());for(let ee=0;ee<236;ee++){let F=ee*180/24e3;C[(U+ee+C.length)%C.length]+=z*(.72*t(F*5.57)+.47*t(F*12.31)+.31*t(F*21)+M()*.36)*i(-F*3.52)}}for(let I=0;I<C.length;I++){let U=e*180*I/24e3;C[I]=Math.tanh(2*C[I]+.63*t(U)+.24*t(U*.5)+.21*t(2*U)+.13*t(3*U+.3*t(U/6))+.081*t(4*U)+.052*t(9*U))}}),phone:()=>D(1.06,C=>{for(let I of[.025,.449]){let U=Math.floor(I*24e3),z=0;for(let ee=0;ee<8800;ee++){let F=ee/24e3,J=s(1,F*29,r(0,(.365-F)*10));z+=e/24e3*(116+29*J+4*t(46*F)),C[ee+U]+=J*(.54*t(z)+.25*t(z*2)+.14*t(z*3.03)+r(0,t(z*2)-.46)*(.29+M()*.51))}S(C,I,.25,211)}}),tape:()=>D(1,C=>{f(C,0,.45,.117,.27,.036);for(let[I,U,z]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])S(C,I,U,z);g(C,.41,203,.25,.051,226);for(let I=0;I<12;I++)g(C,.482+.04*I,852+M()*23,.031,.02)}),radio:()=>D(.69,C=>{S(C,0,.86,510);let I=0,U=0;for(let z=0;z<C.length;z++){let ee=z/24e3,F=s(1,ee*170)*(i(-ee*7)+.46*i(-a(ee-.309)*27));I+=.73*(M()-I),U+=.27*(I-U),C[z]+=F*(I-U+.081*t(11231*ee+.9*I))}S(C,.383,.47,673)}),gloves:()=>D(.74,C=>{f(C,.01,.43,.073,.29,.05),P(C,.123,.9),P(C,.162,.61),g(C,.119,88,.37,.057,80),g(C,.124,314,.17,.045),f(C,.195,.24,.108,.25,.069)}),click:()=>D(.23,C=>{S(C,0,1,1180),S(C,.044,.71,476),g(C,.001,235,.28,.036,73)}),camera:()=>D(.56,C=>{for(let[I,U,z]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])S(C,I,U,z);f(C,.039,.55,.026,.66),f(C,.134,.22,.076,.32),g(C,.114,1159,.034,.066,-215)}),rain:()=>D(2.18,(C,I)=>{let U=0,z=0;for(let F=0;F<C.length;F++)U+=.088*(M()-U),z+=.29*(M()-z),C[F]=.31*U+.18*z+.056*M();let ee=Array.from({length:7},(F,J)=>{let W=new Float32Array(2200);return f(W,0,1,.015,.6),g(W,0,1300+350*J,.42,.026,580),g(W,0,[393,502][I],.47,.041,40),W});for(let F=0;F<93;F++){let J=ee[F%7],W=.23*x()**1.5,Q=Math.floor(x()*(C.length-J.length));for(let K=0;K<J.length;K++)C[Q+K]+=W*J[K]}},!0),crowd:()=>D(2.41,(C,I)=>{let U=0,z=0,ee=0;for(let J=0;J<C.length;J++){let W=J/24e3;U+=.3*(M()-U),z+=.14*(U-z),ee+=.07*(z-ee),C[J]+=(.44*(z-ee)+.13*U)*(.94+.21*t(W*5.1+I))}let F=Array.from({length:5},()=>{let J=new Float32Array(2520);return P(J,0,1),P(J,.008+.01*x(),.47),J});for(let J=0;J<51;J++){let W=F[J%5],Q=.21+.37*x(),K=Math.floor(x()*(C.length-W.length));for(let oe=0;oe<W.length;oe++)C[K+oe]+=Q*W[oe]}for(let J=0;J<8;J++){let W=0,Q=Math.floor(x()*1.67*24e3),K=218+x()*178,oe=11800+Math.floor(x()*5e3);for(let ce=0;ce<oe;ce+=3){let ue=ce/oe,ne=4*ue*(1-ue);W+=3*e*K/24e3*(.86+.34*ne+.022*t(31*ue+J));let re=t(W),he=Math.cos(W),se=.032*ne*(re+.76*re*he+.24*(3*re-4*re*re*re)+.48*M());C[ce+Q]+=se,C[ce+Q+1]+=se,C[ce+Q+2]+=se}}},!0),impact:()=>D(1.68,C=>{for(let U=0;U<3250;U++)C[U]=M()*.2*(U/3250)**3;let I=.136;g(C,I,51,.83,.302,149),g(C,I,104,.42,.161,52),g(C,I+.005,146,.19,.31,12),f(C,I,.84,.16,.36),f(C,I+.025,.45,.21,.054),f(C,I+.109,.16,.086,.27),g(C,I+.04,890,.046,.27,-110)}),end:()=>D(3.9,(C,I)=>{[38,57,62,65,69,76,74].forEach((z,ee)=>{let F=[.03,.076,.11,.21,.37,.61,.99][ee],J=440*2**((z-69)/12)*(I?.9992:1.0008),W=[.33,.16,.18,.12,.18,.095,.19][ee];for(let[Q,K]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])g(C,F,J*Q,W*K,1/(ee<2?1.34:1.03),0,.021)})},!0),noise:()=>D(1.18,C=>{for(let I=0;I<C.length;I++)C[I]=M()})};function B(C){return o.has(C)||o.set(C,b[C]()),o.get(C)}function G(){let C=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function I(){!l||!h||!C.length||(B(C.shift()),C.length&&window.requestIdleCallback(I,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(I,{timeout:500})}function X(){let C=window.AudioContext||window.webkitAudioContext;C&&(l=new C({latencyHint:"interactive"}),c=l.createGain(),c.gain.value=.85,c.connect(l.destination),G())}function Y(C){if(h=!!C,!h){T();return}try{l||X(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{h=!1}}function T(){if(!u)return;let C=l.currentTime;u.cut.gain.setTargetAtTime(0,C,.012);for(let I of u.voices)try{I.stop(C+.072)}catch{}u=null}function A(C,I=2.5){if(!h||!l||document.hidden)return;T();let U=l,z=r(.1,s(20,Number(I)||2.5)),ee={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(ee,C)&&!Object.hasOwn(b,C))return;for(let re of ee[C]||[C])B(re);let F=U.createGain(),J=U.createGain(),W=U.createGain(),Q=new Set;u={cut:F,voices:Q},F.connect(c),J.connect(F);let K=U.currentTime+.004;J.gain.setValueAtTime(1,K),J.gain.setValueAtTime(1,K+z-s(.115,z*.4)),J.gain.linearRampToValueAtTime(0,K+z);let oe=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(C);if(oe)for(let[re,he,se]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let ve=U.createDelay(.25),xe=U.createGain();if(ve.delayTime.value=re,xe.gain.value=he,W.connect(ve),ve.connect(xe),U.createStereoPanner){let _e=U.createStereoPanner();_e.pan.value=se,xe.connect(_e),_e.connect(J)}else xe.connect(J)}function ce(re,he,se=K){if(typeof he=="number"){re.value=he;return}he.forEach(([ve,xe],_e)=>_e?re.linearRampToValueAtTime(xe,se+ve):re.setValueAtTime(xe,se+ve))}function ue(re,he,se=0,ve=1,xe=0,_e=!1,Te=null){if(se>=z)return;let ye=U.createBufferSource(),Ie=U.createGain(),te=K+se;ye.buffer=B(re),ye.loop=_e,ce(ye.playbackRate,ve,te),ce(Ie.gain,he,te),ye.connect(Ie);let De=Ie;if(Te){let Le=U.createBiquadFilter();Le.type=Te[0],Le.Q.value=Te[2]||.7,ce(Le.frequency,Te[1],te),De.connect(Le),De=Le}if(xe!==0&&U.createStereoPanner){let Le=U.createStereoPanner();ce(Le.pan,xe,te),De.connect(Le),De=Le}De.connect(J),oe&&De.connect(W),Q.add(ye),ye.onended=()=>Q.delete(ye),ye.start(te,_e?x()*ye.buffer.duration:0),ye.stop(K+z+.01)}let ne=(re,he=.2)=>[[0,0],[s(z*.18,he),re],[z*.86,re],[z,0]];switch(C){case"garage":ue("hum",ne(.042),0,1,0,!0),ue("spanner",.31,s(.37,z*.22),.96,-.37);break;case"keys":ue("keys",.308,.01,1,.14);break;case"shutter":ue("shutter",.39,0,r(.94,1.52/z),.15);break;case"ignition":{let re=s(1,z/1.96),he=.581*re;ue("starter",.29,0,1/re,-.14),ue("engine",[[0,0],[.09*re,.22],[.51*re,.21],[1.03*re,.135],[1.39*re,.11]],he,[[0,.22],[.15*re,.59],[.44*re,1.1],[.98*re,.51],[1.42*re,.31]],.08,!0,["lowpass",[[0,610],[.48*re,2e3],[1.21*re,634]]]),ue("noise",[[0,0],[.33*re,.121],[.69*re,.06],[1.2*re,0]],he,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let re=_e=>_e.map(([Te,ye])=>[Te*z,ye]),he=re([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),se=re([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),ve=re([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),xe=re([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);ue("engine",xe,0,se,he,!0,["lowpass",re([[0,450],[.5,3590],[.68,1260],[1,410]])]),ue("noise",ve,0,1,he,!0,["bandpass",1263,1.3]),ue("noise",ve,0,.7,he,!0,["lowpass",212]);break}case"duel":{for(let[re,he,se]of[[-.55,.39,1],[.58,.64,.89]]){let ve=he*z,xe=[[0,1.19*se],[ve,1.83*se],[ve+z*.054,1.214*se],[z,1.74*se]],_e=[[0,.035],[ve*.61,.139],[ve,.164],[ve+.016*z,.046],[ve+.085*z,.136],[z,.114]];ue("engine",_e,0,xe,[[0,re],[z*.55,.52*re],[z,re]],!0,["lowpass",[[0,885],[ve,2006],[z,1737]]]),ue("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],ve,1,re,!0,["bandpass",1270,1.23])}ue("noise",ne(.145),0,1,0,!0,["lowpass",320]);break}case"phone":ue("phone",.211,.02,.96,-.1);break;case"tape":ue("tape",.267,.01,1,.15),ue("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":ue("radio",.262,.008,1,-.14);break;case"rain":ue("rain",ne(.161),0,1,0,!0);break;case"gloves":ue("gloves",.348,.01,.934,.22);break;case"camera":ue("camera",.31,.01,1,.04);break;case"click":ue("click",.31,.01,.89,.13);break;case"crowd":ue("crowd",ne(.237),0,.97,0,!0),ue("camera",.241,.09,.97,-.58),ue("camera",.18,.55,1.14,.48),ue("camera",.124,1.68,1.04,-.45);break;case"end":ue("end",.242,.014);break;case"impact":ue("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&T()}),{enable:Y,cue:A,stop:T}}var ei=n=>document.getElementById(n),ts=Sp();function Ic(n){ts.enable(n)}var Fu=new Map;function Rc(n){if(!Fu.has(n)){let e=new Image;e.src=ART[n],Fu.set(n,e.decode().catch(()=>null))}return Fu.get(n)}var Jx=["duel","pass","sweep","launch","park","home"],wp={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},Ou=n=>("0"+n).slice(-2),Bu=(n,e)=>'<span class="persona"><i></i>'+n+"</span><strong>"+e+"</strong>",es=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',Es={key:es("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:es("M6 3l14 9-14 9z"),flip:es("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:es("M20 12H4m6-7-7 7 7 7"),pause:es("M8 5v14m8-14v14"),skip:es("M5 5l10 7-10 7zm14 0v14"),again:es("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:es("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:es("M3 12l6 6L21 5")},or=(n,e,t,i="")=>'<button class="'+i+'" data-film="'+n+'" aria-label="'+t+'">'+e+"</button>";function $x(n){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(n)?"amber":"cool"}function Kx(n){return[2,4,17,24,29].includes(n)?"ting":[1,14,18,27,28].includes(n)?"cheung":"both"}function jx(n){return[2,4,17,18,1,14,24,27,28,29,15].includes(n)}function Tp(n,e,t){return Array.isArray(n)?Tp(n[e]||n[2]||"",e,t):typeof n=="object"?t[n.k]===1?n.b:n.a:n||""}var Ap=n=>n.replace(/[，。！？、]/g,"").length,Qx=(n,e)=>n.sec||Math.max(2.2,Math.min(5.8,1.02+Ap(e)*.175)),ev=Array.from({length:120},(n,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function ku(n){let e=n.pre.concat(n.post,n.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(n.day?2:n.route===1?1:0)]))Rc(t)}function Ep({ch:n,chapter:e,part:t,watch:i,choices:s,outcome:r,done:a,exit:o,getView:l}){let c=i&&t==="pre"?[...n.pre,...n.raceShots]:n[t],u=ei("app"),h=ei("fx"),p=h.getContext("2d"),x=Ou(e);h.style.zIndex="2";let M=-1,D=-1,g=0,f=null,S=1,P=!1,b=!1,B=!1,G=null,X=0,Y=!0,T=0,A=null,C=!1,I,U,z=null,ee=0,F="",J=!1,W=Array.from({length:43},(v,E)=>'<b style="--k:'+E+";--v:"+(16+Math.round(Math.abs(Math.cos(E*9.21)+.82*Math.sin(E*4.53))*38))+'%"></b>').join("");u.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+or("back",Es.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+x+'</span><span class="reelTitle">'+n.title+"</span></div><div>"+or("skip","\u7565\u904E"+Es.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+or("prev",Es.again,"\u4E0A\u4E00\u93E1")+or("pause",Es.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(i?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+or("next",Es.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+n.title+"</span></div></div>";let Q=ei("film"),K=ei("stock"),oe=ei("handles"),ce=ei("subtitle"),ue=ei("onAir"),ne=ei("cineNote"),re=ei("cutFx"),he=ei("elapsed"),se=Q.querySelector("[data-film=pause]"),ve=()=>{T=0,Q.classList.remove("quiet")},xe=()=>Q.classList.add("quiet");function _e(v){b=v,ve(),Q.classList.toggle("paused",b),se.innerHTML=Es[b?"play":"pause"],se.setAttribute("aria-label",b?"\u7E7C\u7E8C":"\u66AB\u505C"),A&&(v?A.pause():A.play().catch(()=>{})),v?ts.stop():f?.fx&&!P&&ts.cue(f.fx,Math.max(.1,S-g))}function Te(){B||(B=!0,A?.pause(),A=null,X++,ts.stop(),h.style.zIndex="",p.clearRect(0,0,h.width,h.height),G?.dispose(),G=null,u.removeEventListener("click",ke),u.removeEventListener("pointermove",De),window.removeEventListener("keydown",Z,!0),document.removeEventListener("visibilitychange",te))}function ye(){B||(Te(),a())}function Ie(){Te(),o()}function te(){document.hidden&&!B&&!b&&_e(!0)}function De(v){v.pointerType==="mouse"&&ve()}function Le(v){let E=Kx(v);return'<div class="still '+$x(v)+" "+E+'" style="background-image:url('+ART["frame"+v]+')"></div>'}function Pe(){let v=I.image;if(K.innerHTML=J?"":v==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+x+"</span><strong>"+I.label+"</strong><em>"+I.at+"</em></div>":Le(typeof v=="number"?v:wp[v]),C){let y=document.createElement("video");A=y,y.muted=!0,y.playsInline=!0,y.preload="auto",y.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",y.onplaying=()=>y.style.visibility="visible",y.src="./assets/duel.mp4",K.appendChild(y),b||y.play().catch(()=>{A===y&&(y.remove(),A=null)})}I.split&&(K.innerHTML='<div class="phonePair">'+Le(1)+Le(2)+"</div>"),ei("view").style.display=J?"block":"none",Q.classList.toggle("has3d",J),Q.classList.toggle("withSignal",!!I.signal),Q.classList.toggle("callShot",!!I.call),Q.classList.toggle("interact",P),Q.classList.toggle("exitShot",!!I.last),Q.classList.toggle("wideshot",jx(v));let E="";I.stamp&&(E+='<div class="stamp"><i></i>'+I.stamp+"</div>"),I.signal&&(E+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+W+"</div></div>"),I.split&&(E+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),I.call&&(E+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+I.call+"</b></span></div>"),I.slip&&(E+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),I.last&&(E+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),ne.innerHTML=E,ce.innerHTML=U?Bu(I.who,U):"",ce.className=(I.who==="\u963F\u5A77"?"jade":I.who==="\u963F\u7FD4"?"fire":"warm")+(U.length>25?" long":""),oe.innerHTML="",I.options&&(oe.innerHTML='<div class="answerZone"><span class="chooseTitle">'+I.prompt+'</span><div class="answers">'+I.options.map((y,_)=>or("pick"+_,"<b>0"+(_+1)+"</b>"+y,y,"answer")).join("")+"</div></div>"),I.action&&(oe.innerHTML='<div class="objectCue" style="left:'+I.at[0]+"%;top:"+I.at[1]+'%">'+or("touch","<span>"+Es[I.action]+"</span><b>"+I.label+"</b>",I.label,"useObj")+"</div>"),!P&&i&&I.options&&(oe.innerHTML="",ce.className="fire",ce.innerHTML=Bu("\u963F\u7FD4",I.options[s[I.id]||0])),!P&&i&&I.action&&(oe.innerHTML="");let d=I.flash?"blink":I.slip?"flash":v==="slate"?"black":I.last?"low":"";re.innerHTML=d?'<div class="'+d+'"></div>':"",!b&&I.fx?ts.cue(I.fx,S):!b&&I.weather&&ts.cue("rain",P?6:S),ei("shotId").textContent=Ou(M+1)+" / "+Ou(c.length),he.style.width=M/c.length*100+"%",ue.hidden=!0,!b&&i&&(I.options||I.action)&&ts.cue(I.action==="play"?"tape":I.action==="key"?"keys":"click",S)}async function Ae(v){if(B)return;if(v>=c.length){ye();return}let E=++X;if(A?.pause(),A=null,C=!1,v=Math.max(0,v),D=M,M=v,f=c[v],I=f,U=Tp(I.words,r,s),g=0,Y=!0,J=!1,ee=0,z=null,P=!!(I.options||I.action)&&!i,i&&I.options&&s[I.id]===void 0&&(s[I.id]=0),S=Qx(I,I.options?I.options[s[I.id]||0]:U),Jx.includes(I.image)){if(!G){v===0&&(ue.hidden=!1);let d=l();if(d)try{if(G=d.lite?d.film(n):bp(d,n),d.canvas.style.display="none",d.texturesReady&&await d.texturesReady(),E!==X||B)return}catch(y){console.warn("3D scene fallback",y),G?.dispose(),G=null}}if(E!==X||B)return;if(C=!!G&&e===0&&M===0&&I.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),G)try{G.draw(I.image,0,0)}catch{G.dispose(),G=null}J=!!G}I.split&&await Promise.all([Rc("frame1"),Rc("frame2")]),!J&&I.image!=="slate"&&await Rc("frame"+(typeof I.image=="number"?I.image:wp[I.image])),!(E!==X||B)&&(!b&&M!==0&&!P&&T>2.45&&xe(),P&&ve(),p.clearRect(0,0,h.width,h.height),Pe(),Y=!1)}function Ze(v){if(!(!P||b||Y)){if(ve(),P=!1,Q.classList.remove("interact"),I.options)s[I.id]=v,z=v,ce.innerHTML=Bu("\u963F\u7FD4",I.options[v]),ce.className="fire",oe.innerHTML="",ts.cue("click",.38),ee=Math.max(1.14,Ap(I.options[v])*.152);else{let E=I.action==="flip";F=I.action,ts.cue(E?"tape":I.action==="key"?"keys":"click",.9),oe.innerHTML='<div class="confirmed">'+Es.tick+"</div>",re.innerHTML='<div class="'+(E?"splice":"blink")+'"></div>',ee=E?.74:.45}g=0,S=ee}}function ke(v){if(B)return;let E=v.target.closest("[data-film]")?.dataset.film;if(E&&(v.preventDefault(),v.stopPropagation()),E==="skip"){ye();return}if(E==="back"){Ie();return}if(E==="pause"){_e(!b);return}if(E==="prev"&&!Y){ve(),Ae(M-1);return}if(!Y){if(P&&b&&E&&_e(!1),P&&E?.startsWith("pick")){Ze(Number(E.slice(-1)));return}if(P&&E==="touch"){Ze(0);return}if(P){ve(),b&&_e(!1);return}if(E==="next"){Ae(M+1);return}if(b||Q.classList.contains("quiet")){b?_e(!1):ve();return}!E&&v.target.closest("#transport")||Ae(M+1)}}function Z(v){if(v.repeat||B)return;let E=v.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(E)){if(v.stopImmediatePropagation(),v.preventDefault(),E==="Escape"){Ie();return}if(E==="Space"||E==="KeyP"){_e(!b);return}if(!Y){if(E==="ArrowLeft"){Ae(M-1);return}if(b){_e(!1);return}if(P){(E==="Digit1"||E==="Digit2"||E==="Enter")&&Ze(E==="Digit2"||E==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}Y||Ae(M+1)}}}function m(v){let E=h.width,d=h.height;p.clearRect(0,0,E,d),p.strokeStyle="rgba(245,229,201,.22)",p.lineWidth=.9,p.beginPath();for(let[y,_,R]of ev){let H=(_+v*(8e-4+R*77e-5))%1*d,w=(y+.05*(1-H/d))%1*E;p.moveTo(w,H),p.lineTo(w-E*.002,H+(.014+R*.029)*d)}p.stroke()}function q(v,E){B||Y||b||(T+=v,T>2.45&&!P&&xe(),J&&(!A||A.readyState<2)&&G.draw(I.image,g,Math.min(1,g/S)),I.weather&&m(E),!P&&(g+=v,A&&A.currentTime>0&&(g=Math.max(g,A.currentTime)),he.style.width=100*(M+Math.min(1,g/S))/c.length+"%",g>=S&&Ae(M+1)))}return u.addEventListener("click",ke),u.addEventListener("pointermove",De),window.addEventListener("keydown",Z,!0),document.addEventListener("visibilitychange",te),ku(n),Ae(0),{tick:q,dispose:Te,back:Ie,pause:()=>_e(!0),skip:ye}}var Cs=Math.PI,Pc=(n,e,t)=>Math.min(t,Math.max(e,n)),oa=(n,e,t)=>n+(e-n)*t,zu=new Map,Rp=new Map,tv=new qa;function Ip(n){if(!zu.has(n)){let e;Rp.set(n,new Promise(i=>e=i));let t=tv.load(ART[n],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=Gi,t.anisotropy=4,zu.set(n,t)}return zu.get(n)}function Vu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new $s(i);return s.colorSpace=kt,s.anisotropy=4,s}function Cp(){let n=new ka,e=new Xr(16770501,2);return e.position.set(5,8,1),n.add(e,new Ya(14084863,5462388,1.45)),n}function ti(n,e,t=0,i=0){let s=n.points,r=Pc(Math.floor(e/2),0,s.length-2),a=e*.5-r,o=s[r],l=s[r+1],c=oa(o.dir,l.dir,a),u=oa(o.x,l.x,a),h=oa(o.y,l.y,a)+i,p=oa(o.z,l.z,a);return{x:u+Math.cos(c)*t,y:h,z:p+Math.sin(c)*t,a:c,w:oa(o.w,l.w,a),k:oa(o.k,l.k,a),s:e}}function nv(n){let e=n.points,t=0;e.forEach((i,s)=>{let r=e[Math.min(s+1,e.length-1)],a=e[Math.max(s-1,0)],o=Math.atan2(r.x-a.x,a.z-r.z);for(;o-t>Cs;)o-=2*Cs;for(;o-t<-Cs;)o+=2*Cs;i.dir=t=o})}function iv(n){let e=new Set;n.removeFromParent(),n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[t.material].flat())if(i){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s);for(let s of Object.values(i.uniforms||{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose()}var Pp=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,sv=`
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
}`;function Lp(n){let e=[],t=[],i=[],s=[],r=[];return{quad(a,o,l,c,u,h=1,p=[0,0,1,0,1,1,0,1]){let x=e.length/3;for(let M of[a,o,l,c])e.push(M.x,M.y,M.z),i.push(M.s,M.d,M.w),s.push(u,Array.isArray(h)?h[s.length/3-x]:h,0);t.push(...p),r.push(x,x+1,x+2,x,x+2,x+3)},finish(){let a=new Qt;for(let[o,l,c]of[["position",e,3],["uv",t,2],["param",i,3],["tint",s,3]])a.setAttribute(o,new qt(l,c));return a.setIndex(r),a.computeBoundingSphere(),new It(a,n)}}}function rv(n,e,t,i){let s=t.route===3,r=!t.day,a=s?7371:1711,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Vu(s?768:1,s?768:1,(f,S,P)=>{if(s)for(let b=0;b<4;b++){let B=b*192;f.fillStyle=(r?["#10192e","#142133","#152137","#242a37"]:["#879095","#939592","#8f918e","#968b80"])[b],f.fillRect(B,0,192,P);for(let G=0;G<32;G++){let X=G*24,Y=!1;f.fillStyle=r?"#354157":"#d3c8b5",f.fillRect(B,X+21,192,2);for(let T=0;T<8;T++){let A=B+T*24;T%2===0&&(Y=o()>.57),f.fillStyle=r?"#060d1a":"#4b6070",f.fillRect(A+2,X+2,20,17);let C=r?["#ffd693","#97d2ff","#edd4b3","#74a8d2","#ffad63"]:["#b7c2c5","#d7b892","#a7b3b7","#496377","#7893a7"];f.fillStyle=C[Math.floor(o()*5)],f.globalAlpha=Y?.65+o()*.35:.045+o()*.1,f.fillRect(A+3,X+4,18,14),f.globalAlpha=1,f.fillStyle=r?"#19212e":"#564e46",f.fillRect(A+12,X+4,1,14),o()<.38&&(f.fillStyle=r?"#3c4a5d":"#c0bfbb",f.fillRect(A+14,X+15,8,6))}}f.fillStyle=r?"#32425d":"#ccc0b2";for(let G=0;G<192;G+=48)f.fillRect(B+G,0,3,P)}});l.colorSpace=ui,l.wrapT=Gi;let c=new on({side:Pn,uniforms:{...i,facades:{value:l}},vertexShader:Pp,fragmentShader:`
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
   }`});c.map=l;let u=Lp(c),h=(f,S,P)=>({x:f,y:S,z:P,s:0,d:0,w:0});function p(f,S,P,b,B,G=1){let{x:X,y:Y,z:T}=f,A=h(X-S/2,Y,T-b/2),C=h(X+S/2,Y,T-b/2),I=h(X+S/2,Y,T+b/2),U=h(X-S/2,Y,T+b/2),z=ee=>({...ee,y:ee.y+P});for(let[ee,F,J]of[[A,C,.85],[C,I,.69],[I,U,1],[U,A,.77]]){let W=Math.floor(o()*4)*.25+.002,Q=W+.246,K=P/84;u.quad(ee,F,z(F),z(ee),B,J*G,[W,0,Q,0,Q,K,W,K])}u.quad(z(A),z(C),z(I),z(U),1,G)}let x=Math.min(...e.points.map(f=>f.y))-5;s||u.quad(h(-2100,x,480),h(2100,x,480),h(2100,x,-4250),h(-2100,x,-4250),2);let M=[];function D(f,S,P){if(M.some(b=>Math.hypot(f-b.x,S-b.z)<P))return!1;for(let b=0;b<e.points.length;b+=3){let B=e.points[b];if(Math.abs(S-B.z)<P+4&&Math.abs(f-B.x)<P+4)return!1}return M.push({x:f,z:S}),!0}let g=(t.reverse?-1:1)*(s?-1:1);if(s)for(let f=14;f<e.length+85;f+=36){if(o()<.24)continue;let S=ti(e,f,g*(49+o()*68));for(let P=0;P<4;P++){let b=S.x+o()*40-20,B=S.z+o()*73-36;if(!D(b,B,19))continue;let G=10+o()*6,X=G*(.61+o()*.38),Y=S.y-11+o()*31;p(h(b,Y-70,B),G,70,X,0,.78+o()*.42),p(h(b,Y,B),G+.35,.68,X+.35,1,1.21),p(h(b,Y+.64,B),G*.48,2.34,X*.62,1,1.48),o()>.54&&(p(h(b,Y+2.95,B),.26,3.8,.26,1,1.86),p(h(b,Y+6.73,B),.37,.47,.37,3,0))}}else for(let f=0;f<e.length+140;f+=80){let S=ti(e,f,g*(75+o()*65)),{x:P,z:b}=S;if(D(P,b,30))if(o()<.48){let B=null,G;for(let X=0;X<=24;X++){let Y=X*Cs/12,T=Math.cos(Y)*29,A=Math.sin(Y)*24,C=[h(P+T,x-.7,b+A),h(P+T*.74,x+4+o()*3,b+A*.67),h(P+T*.33+3,x+8+o()*3,b+A*.38),h(P+4,x+14,b-3)];if(X||(G=C),X===24&&(C=G),B)for(let I=0;I<3;I++)u.quad(B[I],C[I],C[I+1],B[I+1],4,.68+o()*.43);B=C}}else p(h(P,x-.3,b),9,1.42,3,1,1.11),p(h(P-1.31,x+1.1,b),4.2,1.52,2.75,1,2.72),p(h(P-1.31,x+1.78,b),4.34,.52,2.84,3,1),p(h(P-1.31,x+2.54,b),.11,6.6,.11,1,2.8),p(h(P-1.31,x+9.12,b),.27,.29,.27,3,0)}n.add(u.finish())}function av(n,e,t){let i=1801+t.route*87,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=t.day?0:1,a=t.route===1?46:40,o={carLoc:{value:new de},dir:{value:new de},night:{value:r},wet:{value:t.rain?1:0},period:{value:a},fog:{value:r?new de(.078,.16,.25):new de(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((g,f)=>o[g]={value:Ip(f===4?"trees":"terrain"+f)}),o.skyTex={value:n.background},o.skyScale={value:n.background.repeat},o.skyOffset={value:n.background.offset};let l=t.route===3,c=t.route===4;(l||c)&&rv(n,e,t,o);let u=new on({uniforms:o,vertexShader:Pp,fragmentShader:sv.replace("FINISH",e.length.toFixed(1)),side:Pn}),h=Vu(128,128,g=>{let f=g.createRadialGradient(64,64,0,64,64,64);for(let[S,P]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])f.addColorStop(S,"rgba(255,187,94,"+P+")");g.fillStyle=f,g.fillRect(0,0,128,128)}),p=new Gr({map:h,blending:Fn,transparent:!0,depthWrite:!1}),x={},M=(g,f,S)=>{let P=g+f+S;if(x[P])return x[P];let b=Vu(S===1?128:768,S===1?128:192,(B,G,X)=>{if(B.fillStyle=S===1?"#0d1115":S===2?"#121a24":"#09518d",B.fillRect(0,0,G,X),B.fillStyle="#fffefa",B.textAlign="center",S===1){B.fillRect(0,0,G,4),B.fillRect(0,124,G,4),g==="L"&&(B.translate(128,0),B.scale(-1,1)),B.beginPath(),B.moveTo(7,6),B.lineTo(62,6),B.lineTo(122,64),B.lineTo(62,122),B.lineTo(7,122),B.lineTo(67,64),B.fill();return}if(S===2){B.fillStyle="#ee2925",B.fillRect(0,0,G,13),B.fillRect(0,X-13,G,13),B.fillStyle="#fff",B.font="italic bold 88px sans-serif",B.fillText(g,G*.5,125);for(let Y=0;Y<4;Y++)for(let T=0;T<4;T++)(Y+T)%2===0&&(B.fillRect(24+Y*30,36+T*30,30,30),B.fillRect(624+Y*30,36+T*30,30,30));return}B.strokeStyle="white",B.lineWidth=6,B.strokeRect(6,6,G-12,X-12),B.font="bold 72px sans-serif",B.fillText(g,380,88),B.font="bold 46px sans-serif",B.fillText(f,380,156)});return x[P]=new an({map:b})},D=[];for(let g=-96;g<e.length+62;g+=96){let B=function(T,A,C,I,U,z){let ee=ti(e,T,A,C),F=new It(new pn(I,U),z);F.position.set(ee.x,ee.y,ee.z),F.rotation.y=-ee.a,f.add(F)},G=function(T,A,C,I,U,z=1,ee=5){let F=P(T-I,A-I,C),J=P(T+I,A+I,C),W=P(T-I,A+I,C),Q=oe=>({...oe,y:oe.y+U});S.quad(F,W,Q(W),Q(F),ee,z),S.quad(W,J,Q(J),Q(W),ee,z*.72);let K=P(T+I,A-I,C);S.quad(K,F,Q(F),Q(K),ee,z*.58),S.quad(J,K,Q(K),Q(J),ee,z*.87)},X=function(T,A,C,I,U,z,ee=0,F=1){let J=P(T,A,C),W=J.a+ee,Q=Math.cos(W)*I*.5,K=Math.sin(W)*I*.5,oe={...J,x:J.x-Q,z:J.z-K},ce={...J,x:J.x+Q,z:J.z+K},ue=z%2*.5+.005,ne=ue+.49,re=z<2?.505:.005,he=re+.49;s()<.5&&([ue,ne]=[ne,ue]),S.quad(oe,ce,{...ce,y:ce.y+U},{...oe,y:oe.y+U},1,[F*.52,F*.52,F,F],[ue,re,ne,re,ne,he,ue,he])},f=new Cn,S=Lp(u),P=(T,A,C)=>({...ti(e,T,A,C),d:A}),b=(T,A,C=0,I=0)=>P(T,(ti(e,T).w+C)*A,I),Y=T=>(t.route===1||c?-1:1)*(t.reverse?-1:1);for(let T=g;T<g+96;T+=2){let A=T+2,C=ti(e,T),I=C.w;S.quad(b(T,-1),b(T,1),b(A,1),b(A,-1),0);for(let U of[-1,1]){let F=function(W,Q,K,oe,ce,ue,ne=4,re=1){S.quad(b(T,U,W,typeof Q=="function"?Q(T):Q),b(A,U,W,typeof Q=="function"?Q(A):Q),b(A,U,K,typeof oe=="function"?oe(A):oe),b(T,U,K,typeof oe=="function"?oe(T):oe),ce,ue,[T/ne,0,A/ne,0,A/ne,re,T/ne,re])},z=U===Y(T),ee=W=>3.7+Math.sin(W*.024)*1.43+Math.sin(W*.075)*.5;F(0,0,.09,.105,4,1.24,3,.08),F(.09,.105,.68,.115,4,.92,4,.22),z?(F(.68,.115,.88,.77,4,.8,3,.28),F(.88,.77,3.9,ee,2,[.57,.57,1,1],6),F(3.9,ee,16,W=>ee(W)+6,3,.74,7,1.7)):(F(.68,.115,2,-.42,3,.8),F(2,-.42,17,-9,3,.64,7,2.5)),(!z||Math.abs(C.k)>.012)&&(F(.35,.52,.29,.615,5,.42),F(.29,.615,.36,.7,5,.92),F(.36,.7,.29,.79,5,.52),F(.29,.79,.36,.87,5,1.25),T%4===0&&G(T,U*(I+.5),.06,.07,.79,.65),T%8===0&&G(T,U*(I+.37),.85,.058,.09,U<0?1:0,6));let J=z||(l||c?Math.sin(T*.019+(l?-.95:2.784))>.77:Math.sin((T-136)*.014+t.route*.8)>.12||Math.cos((T-98)*.041)>.82);if(T%4===0&&(J||s()<(l||c?.12:.45))&&X(T+s(),U*(I+(z?1.65:1.32)),z?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,U*(.54+s()*.83),.88+s()*.2),J&&T%6===0){let W=U*(I+3+s()*2.9),Q=6+s()*5.3;(l||c)&&(W=U*Math.max(Math.abs(W),I+.57+Q*.5)),X(T,W,z?1.1:-1.9,Q,Q*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),X(T+s()*4,U*(I+7.8),z?1.9:-3.7,11+s()*6,7+s()*5,2,U*1.14,.81)}T%12===0&&C.k*U<-.012&&(G(T,U*(I+.49),.1,.058,1.35,.95),B(T,U*(I+.44),1.53,.98,.98,M(C.k>0?"R":"L","",1)))}if(T%a===0){let U=-I-.63;if(G(T,U,0,.082,6.75,.7),S.quad(P(T,U,6.68),P(T,U+1.84,7.04),P(T,U+1.84,7.13),P(T,U,6.79),5,.91),S.quad(P(T,U+1.55,6.94),P(T,U+2.48,6.94),P(T,U+2.48,7.12),P(T,U+1.55,7.12),6,0),r){let z=new Va(p),ee=P(T-.22,U+2,6.91);z.position.set(ee.x,ee.y,ee.z),z.scale.set(6.6,6.6,1),f.add(z)}}if(T>0&&(T===56||T%500===0)&&T<e.length-80){let U=-I-1.52;G(T,U,0,.072,2.67),B(T,U,2.81,3.9,1,M(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053","\u5C71\u9802\u9053","\u6E05\u6C34\u7063\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road","Peak Road","Clear Water Bay Rd"][t.route]+"   "+((e.length-T)/1e3).toFixed(1)+" km",0))}if((T>=14&&T<=54||T>e.length-60&&T<e.length+24)&&T%8===0)for(let U of[-1,1]){let z=U*(I+.72),ee=z-U*.78;G(T,z,0,.038,3.42,.86);let F=T%16===0?1:0;S.quad(P(T,z,3.38),P(T-.15,ee,3.28),P(T-.15,ee,2.9),P(T,z,2.65),6,F)}if(T===6||T===e.length){for(let U of[-1,1]){G(T,U*(I+.14),0,.132,5.4,.5);for(let z=0;z<4;z++)G(T-.17,U*(I+.14),z+1,.134,.23,1,6)}B(T,0,5.22,2*I+.55,1.31,M(T===6?"START":"FINISH","",2))}}f.add(S.finish()),n.add(f),D.push({group:f,start:g})}return{u:o,chunks:D}}var Dp=Math.tan(16*Cs/180),lo=.14;function ov(n){let e=new de,t=.37*2*Dp,i=0,s=6.55;return n.updateMatrixWorld(!0),n.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let a=r.geometry.attributes.position;for(let o=0;o<a.count;o++){e.fromBufferAttribute(a,o).applyMatrix4(r.matrixWorld);let l=Math.sqrt(e.x*e.x+e.z*e.z);i=Math.max(i,l),s=Math.max(s,(l+lo*e.y+(e.y-lo*l)/t)/(1+lo*lo))}}),{radius:i,distance:s}}var Lc=class{async texturesReady(){await Promise.all(Rp.values())}constructor(e){this.canvas=e,this.r=new yc({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new mn(50,1,.08,375),this.m=new mn(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e,t={},i=0){let{paint:s,rims:r,wing:a,wrap:o,kit:l,plate:c}=t||{},u=JSON.stringify([i,e,s,r||0,a||0,o||0,l||0,c||""]),h=this.cars.get(u),p=h||bc(e,t||{});if(h&&this.cars.delete(u),this.cars.set(u,p),this.cars.size>4){let x=this.cars.keys().next().value;iv(this.cars.get(x)),this.cars.delete(x)}return p}resize(e,t,i=1){this.w=e,this.h=t,this.quality=i,this.c.aspect=e/t;let s=Math.min(devicePixelRatio||1,2.5,Math.sqrt([55e4,105e4,22e5][i]/e/t));this.r.setSize(Math.floor(e*s),Math.floor(t*s),!1),this.c.updateProjectionMatrix()}clear(){for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(i){i&&!e.has(i)&&(i.dispose(),e.add(i))},e=new Set;this.scene.traverse(i=>{(i.isMesh||i.isSprite)&&(i.isMesh&&t(i.geometry),t(i.material.map),t(i.material))})}this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null,this.player=null,this.rival=null}garage(e,t={}){this.clear(),this.canvas.style.display="block",this.scene=Cp(),this.player=this.car(e,t),this.scene.add(this.player),this.player.visible=!0;let i=new Xr(16737088,2.2);i.position.set(-1,2,-6),this.scene.add(i),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015}),this.fit=ov(this.player)}showroom(e){let t=this.c,i=Math.pow(Math.cos(e),10),s=Math.max(this.fit.distance,this.fit.radius*Math.hypot(1,1/(.565*Dp*Math.min(2.42,t.aspect)))*(1-.15*i));t.fov=32,t.position.set(s*Math.sin(e),s*lo,s*Math.cos(e)),t.lookAt(0,0,0),t.setViewOffset(this.w,this.h,-this.w*.14,-this.h*.15,this.w,this.h),this.r.render(this.scene,t),t.clearViewOffset()}setup(e,t,i){this.clear(),this.canvas.style.display="block",nv(e),this.track=e,this.opt=t,this.scene=Cp(),this.player=this.car(t.car,t.look),this.scene.add(this.player);let s=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1;this.rival=i.bot?this.car(s,t.rivalLook,1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let r=Ip("sky"+(t.day?t.rain?3:2:t.route===1||t.route===4?1:0));r.wrapT=bi,r.wrapS=Br,r.colorSpace=kt,r.image&&(r.needsUpdate=!0),this.scene.background=r,this.set=av(this.scene,e,t)}race(e,t,i,s=!1,r=0,a=null){let o=this.c,{p:l,bot:c}=e,u=this.track,{day:h,rain:p}=this.opt,{u:x,chunks:M}=this.set,D=(W,Q)=>{let K=ti(u,Q.s,Q.x,.024),oe=Math.atan2(ti(u,Q.s+1,Q.x).y-ti(u,Q.s-1,Q.x).y,2);return W.position.set(K.x,K.y,K.z),W.rotation.set(oe,-K.a-Q.yaw,Q.steer*Q.speed*32e-5,"YXZ"),W.userData.update({s:Q.s,period:this.opt.route===1?46:40,speed:Q.speed,brake:Q.brake,steer:Q.steer,rain:p,night:!h,dt:t}),K},g=D(this.player,l),f=g.a,S=i===1,P=i===2;if(c){let W=c;if(c.finishTime!=null){let Q=e.time-c.finishTime;W={...c,s:u.length+Math.min(41,Q*c.speed/3.6),brake:1,speed:Math.max(0,c.speed-Q*16)}}D(this.rival,W),this.rival.visible=W.s>l.s-130&&W.s<l.s+195}for(let W of M)W.group.visible=W.start-238<l.s&&W.start+(s?208:116)>l.s;x.carLoc.value.set(g.x,g.y,g.z),x.dir.value.set(Math.sin(f+l.yaw),0,-Math.cos(f+l.yaw));let b=l.speed/155,B=S?0:Pc((r-1)*.5,0,1),G=c&&!S&&!a?Pc(1-l.s/16,0,1):0,X=G*G*(3-2*G),Y=Pc(2-o.aspect,0,1),T=X*(.75+1.2*Y),A=(S?-.72:P?8.85:6.55+b*.3)+B*1.8+X*(.97+1.7*Y*Y),C=f+l.yaw*(S?.82:.42)-B*(.33-.16*Y),I=S?1.31:P?3.73:2.16+.16*b,U=ti(u,l.s-A,0,I+B*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),o.position.set(g.x+Math.cos(f)*T-Math.sin(C)*A,U.y+(Math.random()-.5)*this.shake,g.z+Math.sin(f)*T+Math.cos(C)*A);let z=ti(u,l.s+(S?14:12)-B*5,l.x*(S?.95:.85)+T,S?.54:P?-.78:-.15);o.lookAt(z.x+Math.cos(f)*l.yaw*4,z.y,z.z+Math.sin(f)*l.yaw*4),o.rotateZ(.016*l.steer*b),o.fov=(S?62:P?49:48)+5*b+Math.max(0,1.65-o.aspect)*13,o.updateProjectionMatrix();let ee=this.scene.background,F=(W,Q,K,oe)=>{let ce=2*Math.atan(Math.tan(K*Cs/360)*Q)/2.05,ue=K/72;ee.repeat.set(ce,ue),ee.offset.set(.5-ce/2+W/2.05,.5-ue/2+oe)};F(f,o.aspect,o.fov,(z.y-o.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),this.player.visible=!S,a&&a(o,F);let J=this.r;if(J.render(this.scene,o),s){let W=J.domElement.width,Q=J.domElement.height,K=Math.floor(Math.min(.234*W,.475*Q)),oe=Math.floor(K/4.18),ce=Math.round((W-K)*.5),ue=Math.floor(Q*.966-oe),ne=this.m;ne.aspect=K/oe,ne.updateProjectionMatrix();let re=ti(u,l.s-22,l.x,.8);ne.position.set(g.x,g.y+1.46,g.z),ne.lookAt(re.x,re.y,re.z),ne.projectionMatrix.elements[0]*=-1,this.player.visible=!1,F(f+Cs,ne.aspect,31,0),J.setViewport(ce,ue,K,oe),J.setScissor(ce,ue,K,oe),J.setScissorTest(!0),J.render(this.scene,ne),J.setScissorTest(!1),J.setViewport(0,0,W,Q),this.player.visible=!S}}};var Ft="\u963F\u7FD4",Ct="\u963F\u5A77",ni="\u5FB7\u53D4",Dc="\u5609\u96EF",Ne=(n,e="",t="",i="",s={})=>({image:n,who:e,words:t,fx:i,...s}),gt=(n,e,t,i={})=>Ne(n,"","",t,{sec:e,...i}),rn=(n,e,t,i={})=>gt(n,e,t,i),Uc=(n,e,t,i,s={})=>Ne(n,"","","",{id:i,prompt:e,options:t,...s}),Hu=(n,e,t,i={})=>Ne(n,"","","",{label:e,action:t,...i}),pi=(n,e,t)=>({k:n,a:e,b:t}),Rs=(n,e,t)=>[n,e,t],lv=(n,e,t=1.85)=>gt("slate",t,"impact",{label:n,at:e}),lr=(n,e,t,i,s,r,a,o,l,c,u,h)=>({title:n,spot:e,at:t,cover:i,route:s,reverse:r,day:a,rain:o,ai:l,pre:c,post:u,tag:h}),la=[lr("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[rn("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),gt(24,.68,"click",{flash:!0}),gt(23,.56,"ignition"),rn("pass",2.23,"pass"),lv("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),gt(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),Ne(15,ni,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),gt(13,1.1,"keys"),Ne(14,Ft,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),Ne(0,ni,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),Hu(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),gt(25,1.45,"ignition"),Ne(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),Ne(2,Ct,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),Uc(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),Ne(2,Ct,pi("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),Ne(1,Ft,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),Ne(2,Ct,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),gt(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[gt(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),Ne(17,Ct,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),Ne(18,Ft,"\u6574\u597D\u5497\u5587\u3002"),Ne(3,Ct,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),gt(18,1.38,""),Ne(19,Ft,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),Ne(17,Ct,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),Ne(4,Ct,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),lr("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[rn("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),Ne(5,Dc,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),Ne(4,Ct,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),Uc(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),Ne(17,Ct,pi("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),Ne(1,Ft,pi("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),gt(24,1.4,"radio"),rn("launch",2.8,"ignition")],[Ne(17,Ct,Rs(pi("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),Ne(18,Ft,Rs(pi("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),Ne(17,Ct,Rs(pi("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),gt(19,1.8,"rain",{weather:!0}),Ne(3,Ct,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),Ne(1,Ft,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),Ne(2,Ct,"\u2026\u2026\u5187\u558E\u3002"),gt(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),lr("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[Ne(5,Dc,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),Ne(3,Ft,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),Ne(5,Dc,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),gt(14,1.75,"rain"),Ne(15,ni,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),Ne(1,Ft,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),Ne(15,ni,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),gt(25,1.3,"ignition")],[gt(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),Ne(7,ni,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),Hu(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),Ne(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),Ne(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),Ne(7,ni,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),Ne(14,Ft,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),Ne(7,Ft,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),gt(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),lr("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[rn("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),Ne(6,Ft,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),Ne(26,Ct,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),Ne(27,Ft,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),Ne(4,Ct,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),gt(24,1.12,"click"),rn("pass",2.6,"pass")],[Ne(6,Ct,Rs("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),Ne(27,Ft,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),Ne(26,Ct,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),Ne(6,Ct,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),Uc(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),Ne(6,Ct,pi("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),Ne(27,Ft,"\u5C0D\u5514\u4F4F\u3002"),gt(26,2.5,"rain",{weather:!0}),Ne(6,Ct,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),lr("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[Ne(18,Ft,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),Ne(17,Ct,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),Ne(18,Ft,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),Ne(3,Ft,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),Ne(4,Ct,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),gt(23,.83,"click"),Ne(5,Dc,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),rn("duel",2.87,"duel")],[Ne(17,Ct,Rs("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),Ne(18,Ft,Rs("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),gt(19,1.44,""),Ne(17,Ct,"\u597D\u5440\u3002"),Ne(18,Ft,"\u2026\u2026\u5413\uFF1F"),Ne(3,Ct,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),gt(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),lr("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[gt(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),Ne(8,ni,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),Ne(29,Ct,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),Ne(28,Ft,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),Ne(8,ni,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),rn("sweep",3.15,"pass")],[Hu(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),gt(21,1.2,"click"),Ne(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),Ne(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),Ne(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),gt(28,2.5,""),Ne(8,ni,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),Ne(28,Ft,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),gt(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),lr("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[gt(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),Ne(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),Ne(29,Ct,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),Ne(28,Ft,"\u9EDE\u89E3\u5440\uFF1F"),Ne(29,Ct,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),Uc(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),Ne(29,Ct,pi("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),rn("launch",2.6,"ignition")],[Ne(10,Ct,Rs("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),Ne(28,Ft,Rs("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),Ne(29,Ct,pi("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),gt(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),Ne(30,ni,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),Ne(11,Ft,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),Ne(30,ni,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),gt(12,1.4,"garage"),Ne(11,Ft,pi("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),gt(13,1.12,"keys"),Ne(11,Ct,pi("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),Ne(31,ni,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),Ne(12,Ft,"\u7559\u591A\u9663\u5566\u3002","garage"),gt(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],cv=[[rn("sweep",3.35,"pass")],[rn("duel",2.8,"duel"),gt(24,.62,"click"),rn("home",3.05,"pass")],[rn("sweep",3.2,"pass",{weather:!0})],[gt(23,.65,"ignition"),rn("duel",2.7,"duel",{weather:!0}),rn("home",2.9,"pass",{weather:!0})],[rn("pass",2.55,"pass"),gt(24,.8,"click"),rn("home",2.65,"duel")],[gt(28,1.56,"crowd")],[rn("duel",3.15,"duel"),gt(23,.56,"click"),rn("pass",2.27,"pass"),rn("home",3.47,"duel")]];la.forEach((n,e)=>n.raceShots=cv[e]);var Nt=n=>document.getElementById(n),Zc=Nt("app"),rs=Nt("over"),Gu=Nt("cover"),Xu=Nt("fx"),Is=Xu.getContext("2d"),ca=(n,e,t)=>Math.max(e,Math.min(t,n)),Ds=n=>("0"+n).slice(-2),Bp=n=>Ds(Math.floor(n/6e4))+":"+Ds(Math.floor(n/1e3)%60)+"."+("000"+n%1e3).slice(-3),kn=n=>n==null?"\u2014":Bp(Math.floor(n*1e3)),kp=new FontFace("Race","url("+ART.race+")");document.fonts.add(kp);kp.load();var hv={league:"M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v5M6 21h12M9 19h6",car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},en=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+hv[n]+'"/></svg>',Rt=(n,e,t="",i="")=>'<button data-a="'+n+'" class="'+t+'" '+(i?'aria-label="'+i+'"':"")+">"+e+"</button>",is=(n,e,t)=>Rt(n,en(e),"round",t),Ps=en("go"),fa=n=>'<div class="eyebrow">'+n+"</div>",Jc=(n,e,t="")=>'<header class="top"><div class="row">'+Rt("back",en("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+n+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",da=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"],["\u5C71\u9802","THE PEAK",3.2,"\u5C71\u9802\u5EE3\u5834","\u8584\u6276\u6797\u9053"],["\u6E05\u6C34\u7063","CLEAR WATER BAY",3.8,"\u9F8D\u8766\u7063","\u5927\u5773\u9580"]],zp=n=>n.route===1||n.route===4?n.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":n.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",pr=n=>da[n.route][0]+" \xB7 "+zp(n),uo=n=>(n.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(n.rain?"\u96E8\u5929":"\u4E7E\u5730"),uv=n=>pr(n)+"\u3000"+da[n.route][2].toFixed(2)+" km\u3000"+uo(n),fo=null,Vp={},fv={badges:{},choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},Re={...fv};try{Object.assign(Re,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function fr(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(Re))}catch{}}rh(Re,Po(Re));(!Re.badges||typeof Re.badges!="object")&&(Re.badges={});Sound.mute(Re.muted);var xn=0,ef="story",zc=!1,Up="",Vc=null,Nc=0,Yu=new Map;function Hp(n,e){return[n.route,+n.reverse,+n.day,+n.rain,+n.assist,n.car,e,Io(tn.bank[n.car][e].tune)].join(".")}function Gp(n){return["A","B"].map((e,t)=>e+"\u3000"+kn(Yu.get(Hp(n,t)))).join("\u3000\uFF0F\u3000")}var Hc={route:0,reverse:!1,day:!1,rain:!1,ai:0},dt="home",xi="",nt="story",Ht=Re.ch,dv="pre";var Gc=2,Bn=!1,gi,si,po,Zu,wn,Li,St,Qe,hr=0,co=0,Ju=1,$u=0,Fc,Wc=0,cr=0,Ku=0,Wp={route:0,reverse:!1,day:!1,rain:!1,ai:2},qc="home",tn={car:0,tune:0},hn=-.87,Ls=null,dr=new Map,ns=new Set,mo={throttle:0,brake:0},ha=null;function tf(){let n=innerWidth,e=innerHeight;po=n<e,gi=Math.max(n,e),si=Math.min(n,e),Zu=Math.min(gi/100,si/51),document.documentElement.style.fontSize=Zu+"px",Nt("game").classList.toggle("turn",po),Nt("game").style.width=gi+"px",Nt("game").style.height=si+"px",Xu.width=gi,Xu.height=si,wn?.resize(gi,si,Re.quality),Vc=null,(dt==="pause"||dt==="finish")&&St&&wn.race(St,0,Re.cam,Re.cam===1&&Re.mirror)}addEventListener("resize",tf);tf();function mr(){dr.clear(),ns.clear(),ha=null,mo={throttle:0,brake:0},Ls=null}function Us(n,e,t="",i="center",s=""){fo?.dispose(),fo=null,mr(),rs.innerHTML="",xi="",Is.clearRect(0,0,gi,si),wn?.scene&&n!=="race"&&n!=="garage"&&wn.clear(),dt=n,Gu.className=s,Gu.style.backgroundImage=t?"url("+ART[t]+")":"",Gu.style.backgroundPosition=i,Zc.innerHTML=e}function ur(){Sound.scene("menu"),nt="story",Bn=!1,Us("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+is("audio",Re.muted?"muted":"sound","\u97F3\u6548")+is("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?is("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["league","\u8ECA\u624B\u6311\u6230","RIVALS"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([n,e,t])=>Rt(n,"<b>"+en(n)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner"><div class="garageLinks">'+Rt("classic","<small>NEW</small> \u5C71\u8DEF\u7D93\u5178","hotGarage")+Rt("garage",en("car")+"\u6211\u7684\u8ECA\u623F"+en("right"),"smallBtn openShop")+'</div><div class="en" style="margin-top:.7rem">'+jt[Re.car][0]+" \xB7 "+(Re.slots[Re.car]?"B":"A")+"\u3000"+gf(Re.tune,Re.car)+"</div></div></section>","hero","77% 50%")}function go(){nt="story",Bn=!1,Sound.scene("story");let n=la[Ht],e=Ht===6?"TEAM":n.ai?"DUEL":"SOLO";Us("selector",'<div class="veil darkside storyVeil"></div>'+Jc("\u56DE\u7A0B\u7559\u71C8","STORY",Rt("watch",en("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+fa("CHAPTER "+Ds(Ht)+"\u3000/\u3000"+e)+"<h1>"+n.title+"</h1><p>"+n.tag+'</p><div class="sub">'+en("pin")+n.spot+'\u3000<span class="num">'+n.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(Re.clears).length+" / 7\u3000"+(Re.clears[Ht]?kn(Re.clears[Ht].time):"")+'</div><div class="chIdx">'+la.map((t,i)=>Rt("ch"+i,i>Re.ch?en("lock"):Ds(i),(i===Ht?"on ":"")+(Re.clears[i]?"done":""),"\u7AE0\u7BC0 "+i)).join("")+'</div></div><div class="chBtns">'+(Re.clears[Ht]?Rt("brief","\u91CD\u8DD1","flat"):"")+Rt("chapter",(Re.clears[Ht]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+Ps,"primary")+"</div></div>","frame"+n.cover,"center 40%"),ku(n)}function ho(n="pre"){dv=n,Sound.scene("story"),Us("dialogue","");let e=la[Ht];fo=Ep({ch:e,chapter:Ht,part:n,watch:Bn,choices:Bn?Vp:Re.choices,outcome:Bn?2:Gc,getView:()=>nf(!0)?wn:null,exit:()=>{Bn=!1,Ht=Math.min(Re.ch,Ht),go()},done:()=>{Bn||fr(),n==="pre"?Bn?(Gc=2,ho("post")):ii():Ht===6?(Bn||(Re.end=!0,fr()),pv()):(Ht++,Bn?ho():go())}})}function pv(){Sound.scene("story"),Us("end",'<div class="veil darkside"></div><div class="chS enter">'+fa("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+Rt("home","\u56DE\u4E3B\u9078\u55AE","flat")+Rt("story","\u7AE0\u7BC0\u9078\u64C7"+Ps,"primary")+"</div>","frame31")}function qp(n,e,t){return'<div class="buttons">'+e.map((i,s)=>Rt(n+s,i,s===Number(t)?"on":"")).join("")+"</div>"}var mi=(n,e,t,i)=>'<div class="buttonrow"><span>'+n+"</span>"+qp(e,t,i)+"</div>";function mv(n){let e=Os(n.route,n.reverse).points.filter((c,u)=>u%6===0),t=e.map(c=>-c.z),i=e.map(c=>c.x),s=Math.min(...t),r=Math.min(...i),a=Math.min(385/(Math.max(...t)-s),120/(Math.max(...i)-r)),o=e.map(c=>[13+(-c.z-s)*a,14+(c.x-r)*a].map(Math.round)),l=o.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+o.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+o[0][0]+'" cy="'+o[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var Xp=n=>n===1?0:1,xo=n=>[nt,n.route,+n.reverse,+n.day,+n.rain,n.ai,n.car,Io(n.tune),+n.assist].join(".")+(nt==="duel"&&n.rival!=null&&n.rival!==Xp(n.car)?".vs"+n.rival:""),vo=null;function gv(){xi="duelCar";let n=jt.map((e,t)=>Rt("opp"+t,'<img src="'+ART["model"+t]+'" alt=""><b>'+e[0]+"<i>"+_a[t][0]+"</i></b><span>"+e[2]+"</span>",t===vo?"on":"",e[0]+" "+e[2])).join("");rs.innerHTML='<div class="panelShade"><section class="panel rivalPicker"><h2>\u5C0D\u624B\u5EA7\u99D5 <span class="en">VERSUS</span>'+Rt("oppAuto","\u9810\u8A2D\u5C0D\u624B","smallBtn"+(vo===null?" on":""))+is("close","close","\u95DC\u9589")+'</h2><div class="rivalGrid">'+n+"</div></section></div>"}var Yp=["\u91D1","\u9280","\u9285"];function Zp(n){let e=[123,112,134,137,132][n.route]*(n.reverse?1.028:1)*(n.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function Jp(n,e){return'<div class="medals">'+Zp(n).map((t,i)=>'<span class="m'+i+(e&&e<=t?" earned":"")+'"><i>'+Yp[i]+'</i><b class="num">'+kn(t).slice(0,5)+"</b></span>").join("")+"</div>"}var $p=n=>"sky"+(n.day?n.rain?3:2:[1,4].includes(n.route)?1:0),ju=["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B","\u738B\u724C"];function ua(){nt="league",Sound.scene("menu");let n=An[xn],e=Ui(Re,xn),t=An.reduce((o,l,c)=>o+oh(Ui(Re,c)),0),i=Math.floor(xn/5),s=An.map((o,l)=>Math.floor(l/5)!==i?"":Rt("event"+l,'<b class="en">'+Ds(l+1)+'</b><img src="'+ART["rival"+l]+'" alt=""><span><strong>'+o.name+"</strong><em>"+da[o.route][0]+"\u3000"+jt[o.rival][0]+'</em></span><span class="starLine">'+ah(Ui(Re,l))+"</span>",l===xn?"focus":"")).join(""),r=["\u7387\u5148\u885D\u7DDA","\u9650\u6642 "+kn(n.limit).slice(0,5),"\u5168\u7A0B\u96F6\u78B0\u649E"].map((o,l)=>'<span class="'+(e&1<<l?"won":"")+'"><i>\u2605</i>'+o+"</span>").join(""),a='<article class="fighter enter" style="--rival:'+ya(n.rivalLook.paint)+'">'+fa("RIVAL\u3000"+Ds(xn+1)+"\u3000 /\u3000"+jt[n.rival][0])+'<div class="fighterName"><img class="rivalShow" src="'+ART["rival"+xn]+'" alt="'+n.alias+" "+jt[n.rival][0]+'"><strong>'+n.name+"</strong><em>"+n.alias+"</em></div><p>"+n.quote+'</p><div class="fighterCourse">'+pr(n)+"\u3000\uFF0F\u3000"+uo(n)+"\u3000\uFF0F\u3000"+ju[n.ai-1]+'</div><div class="goals">'+r+'</div><div class="leagueFoot"><span class="bonus">'+en("car")+(e&1?"\u5DF2\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F":"\u8D0F\u53D6 "+jt[n.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F")+"</span>"+Rt("challenge","\u6311\u6230"+n.name+Ps,"primary")+"</div></article>";Us("league",'<div class="veil leagueShade"></div>'+Jc("\u8ECA\u624B\u6311\u6230","RIVALS",'<span class="tally"><b>\u2605</b> '+t+" / 30</span>"+Rt("garage",en("car")+Bs(Re),"smallBtn"))+'<div class="lineup">'+lh(i,"cup")+s+"</div>"+a,$p(n),"center 43%")}function ii(){let n=nt==="story",e=nt==="test",t=nt==="league",i=n?la[Ht]:t?An[xn]:e?Hc:Wp,s=da[i.route],r=n&&!zc,a=e?_i(tn):Re;if(Qe={...i,car:r?0:e?tn.car:Re.car,tune:r?0:a.tune,look:r?{}:Ma(a.look),ai:nt==="clock"||e?0:i.ai,assist:Re.assist},Sound.scene(n?"story":"menu"),n&&i.ai&&(Qe.rival=1),nt==="duel"&&(Qe.rival=vo??Xp(Qe.car),Qe.rival===Qe.car)){let M=An.find(D=>D.rival===Qe.car);Qe.rivalLook={...M.rivalLook},Qe.look.paint===Qe.rivalLook.paint&&(Qe.rivalLook.paint=13821420)}let o=n?"\u51FA\u767C\u524D":e?"\u8A66\u8ECA":t?"\u8ECA\u624B\u6311\u6230":nt==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",l=n?"CH. "+Ds(Ht)+" \u30FB "+i.title:e?"TEST DRIVE":t?"RIVALS\u3000\uFF0F\u3000"+i.name:nt==="clock"?"TIME ATTACK":"VERSUS",c=Re.times[xo(Qe)],u=fa("ROUTE\u3000"+Ds(i.route+1)+"\u3000/\u3000"+s[1])+"<h2>"+pr(i)+'</h2><div class="sub">'+s[i.reverse?4:3]+"\u3000\u2192\u3000"+s[i.reverse?3:4]+"\u3000 /\u3000 "+s[2].toFixed(2)+" km</div>"+mv(i)+'<div class="tiny">'+(e?"\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000"+Gp(Qe):'\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+kn(c)+"</b>")+"</div>",h=n?'<div class="sub">'+uo(i)+"\u3000\uFF0F\u3000"+(r?"\u539F\u88DD T24":Bs(Re))+'</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(Ht===6?"\u62CD\u6A94\u3000\u963F\u5A77":i.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA"+zp(i))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(Ht===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":i.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':t?fa("VS\u3000"+jt[i.rival][0])+"<h2>"+i.name+"\u3000\uFF0F\u3000"+ju[i.ai-1]+"</h2><p>"+uo(i)+"\u3000\u30FB\u3000"+Bs(Re)+'</p><div class="goalrows">\u7387\u5148\u885D\u7DDA\u53EF\u7372\u5F97\u5C0D\u624B\u7684\u8ECA\u968A\u6B3E\u5F0F\u3002<br>\u9650\u6642 '+kn(i.limit).slice(0,5)+" \u53CA\u96F6\u78B0\u649E\u5404\u6709\u4E00\u661F\u3002<br>\u6BCF\u9805\u76EE\u6A19\u53EF\u5206\u958B\u5B8C\u6210\u3002</div>":'<div class="routeOptions">'+qp("route",da.map(M=>M[0]),i.route)+"</div>"+mi("\u65B9\u5411","rev",[1,4].includes(i.route)?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],i.reverse)+mi("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],i.day)+mi("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],i.rain)+(nt==="duel"?mi("\u96E3\u5EA6","level",ju,i.ai-1):e?'<div class="tryNote">'+Bs(tn)+"\u3000\u30FB\u3000\u8A66\u8ECA\u4E0D\u8A08\u5165\u500B\u4EBA\u7D00\u9304</div>":Jp(Qe,c)),p=nt==="duel"?Rt("duelCar",'<img alt="" src="'+ART["model"+Qe.rival]+'">\u5C0D\u624B\u3000'+jt[Qe.rival][0]+en("right"),"smallBtn oppCard","\u9078\u64C7\u5C0D\u624B\u5EA7\u99D5"):"",x=n?Rt("own",en("car")+(zc?"\u7528\u5287\u60C5\u539F\u8ECA":"\u7528\u6211\u7684 "+jt[Re.car][0]),"smallBtn"):e?"":Rt("garage",en("car")+Bs(Re)+"\u3000\u6539\u8ECA","smallBtn");Us("brief",'<div class="veil menuBg"></div>'+Jc(o,l,p+x+is("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+u+'</div><div class="optionList">'+h+Rt("start",(e?"\u958B\u59CB\u8A66\u8ECA":"\u958B\u59CB\u6BD4\u8CFD")+Ps,"primary")+"</div></section>",n?"frame"+(i.day?9:i.ai?4:1):$p(i))}function nf(n=!1){if(wn)return!0;try{let e=Nt("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?wn=new Lc(e):wn=new Ec(e),wn.resize(gi,si,Re.quality),!0}catch(e){return n||(console.error(e),_o("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}function pa(){if(!nf())return;Sound.scene("garage");let n=_i(tn),e=JSON.stringify([tn.car,n.look]),t=dt==="garage"&&e===Up,i=Object.fromEntries(["left","right","check","replay","duel","sound","muted"].map(s=>[s,en(s)]));Us("garage",yf(tn,Re,i),"workshop","center 52%","shopRoom"),t||(wn.garage(tn.car,n.look),Up=e),Vc=hn,wn.showroom(hn)}function xv(n){let e=tn,t=_i(e),i=t.look;if(n==="revSound"){if(Re.muted)return _o("\u904A\u6232\u5DF2\u975C\u97F3","\u8ACB\u5148\u5728\u4E3B\u9078\u55AE\u6216\u8A2D\u5B9A\u958B\u555F\u97F3\u6548\uFF0C\u5373\u53EF\u8A66\u807D\u5F15\u64CE\u8072\u3002"),!0;if(!Sound.rev(e.car,t.tune))return _o("\u97F3\u6548\u672A\u5C31\u7DD2","\u8ACB\u5148\u958B\u555F\u700F\u89BD\u5668\u97F3\u6548\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),!0;let r=Zc.querySelector(".listen");return r.classList.remove("roar"),r.offsetWidth,r.classList.add("roar"),!0}n.startsWith("rotate")||Sound.stopRev();let s=/^([a-z]+)(\d+)$/.exec(n);if(s&&!n.startsWith("letter")){let r=s[1],a=+s[2];if(r==="car"||r==="fleet")r==="car"?e.car=a:Math.floor(e.car/5)!==a&&(e.car=5*a),hn=e.car===5?-2.24:-.97;else if(r==="tab")e.tab=a,a===3?hn=0:Math.abs(hn)<.05&&(hn=-.97);else if(r==="slot")e.slots[e.car]=a;else if(r==="surface")e.rain=!!a;else if(r==="preset")t.tune={...vf[a]},e.focus="tyres",e.rain=a===1;else if(["engine","tyres","gears","brakes"].includes(r))t.tune={...yr(t.tune),[r]:a},e.focus=r;else if(r==="paint")_f(i,a);else if(["wrap","rims","wing","kit"].includes(r))i[r]=a,r==="rims"||r==="wrap"&&a===3?hn=-1.32:r==="wing"?hn=-.86:(r==="kit"||r==="wrap")&&(hn=-2.25);else return!1}else if(/^letter[A-Z0-9]$/.test(n))i.plate=Ro(i.plate+n.slice(-1));else if(n==="plateSpace")i.plate=Ro(i.plate+" ");else if(n==="eraseplate")i.plate="";else if(n==="eraseOne")i.plate=i.plate.slice(0,-1);else if(n==="team"){let r=An.findIndex(a=>a.rival===e.car);Ui(Re,r)&1&&(t.look=Ma({...An[r].rivalLook,plate:t.look.plate})),hn=-1.01}else if(n==="factory")t.look=Ma(),t.tune=0;else return n==="rotateL"||n==="rotateR"?(hn+=(n==="rotateR"?1:-1)*Math.PI/4,!0):n==="test"?(ef=nt,Hc.rain=e.rain,nt="test",ii(),!0):!1;return pa(),!0}document.addEventListener("change",n=>{if(dt==="garage"&&n.target.id==="mixPaint"){let e=parseInt(n.target.value.slice(1),16);Number.isFinite(e)&&(_i(tn).look.paint=e,pa())}});function Np(){xi="settings",rs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+is("close","close","\u95DC\u9589")+"</h2>"+mi("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],Re.quality)+mi("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],Re.assist)+mi("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F"],Re.cam)+mi("\u8ECA\u982D\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],Re.mirror)+mi("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],Re.auto)+mi("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],Re.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function _o(n,e){xi="notice",rs.innerHTML='<div class="panelShade"><section class="panel"><h2>'+n+"</h2><p>"+e+'</p><div class="op">'+Rt("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function Oc(){xi="",rs.innerHTML="",dt==="brief"&&ii(),dt==="home"&&ur()}var Kp=()=>'<div class="race"><div class="hudL">'+(St.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+pr(Qe)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+is("camera","cam","\u66F4\u63DB\u93E1\u982D")+is("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+en("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+en("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+en("up")+(Re.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+en("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',sf=[],Bc=0,kc=0,Qu="",yo=0,rf=0,Xc=5,af=0,Wu=!1,qu=()=>new Promise(n=>requestAnimationFrame(n));async function vv(){if(!nf())return;Sound.scene("race"),Sound.fx("go");let n=++co;if(dt="loading",mr(),xi="",rs.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+pr(Qe)+'</h2><div class="sub">'+uo(Qe)+"\u3000 /\u3000"+da[Qe.route][2].toFixed(2)+" km</div></div>",await qu(),await qu(),co===n)try{if(Li=Os(Qe.route,Qe.reverse),St=Eo(Li,Qe),wn.setup(Li,Qe,St),await wn.texturesReady(),co!==n||(wn.race(St,0,Re.cam,Re.cam===1&&Re.mirror,3),await qu(),co!==n))return;sf=[],Bc=kc=0,Qu="",Fc=Re.times[xo(Qe)],Ju=1,$u=Wc=cr=Ku=0,Xc=5,af=0,rf=performance.now()+3210,yo=performance.now(),hr=-3.21,Us("race",Kp()),$c(),document.hidden&&ss()}catch(e){console.error(e),ii(),_o("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function ss(){dt==="race"&&(dt="pause",mr(),Sound.scene("pause"),rs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+kn(St.time)+"</span></h2><p>"+uv(Qe)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+mi("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],Re.auto)+'<div class="op">'+Rt("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+Rt("retry","\u91CD\u65B0\u958B\u59CB","flat")+Rt("resume","\u7E7C\u7E8C"+en("play"),"primary")+"</div></section></div>")}function of(){dt==="pause"&&(rs.innerHTML="",dt="race",mr(),Sound.scene("race"),yo=performance.now(),rf=yo+Math.max(0,-hr)*1e3,Zc.innerHTML=Kp(),Xc=6,$c())}function jp(){if(co++,St=null,Li=null,Sound.scene(nt==="story"?"story":"menu"),nt==="test"){nt=ef,pa();return}if(nt==="league"){ua();return}ii()}function Qp(){Re.cam=(Re.cam+1)%3,fr(),af=St.time+1.45,$c()}function e0(){let n=Array.from(dr.values()),e=(o,l,c)=>!!(n.includes(o)||ns.has(l)||ns.has(c)),t=e("left","ArrowLeft","KeyA"),i=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=ns.has("ArrowDown")||ns.has("KeyS")?1:mo.brake,a=r?0:Re.auto||ns.has("ArrowUp")||ns.has("KeyW")?1:mo.throttle;for(let[o,l]of[["left",t],["right",i],["hand",s]])Nt(o).classList.toggle("on",l);return Nt("pedal").className=r?"brake":a?"gas":"",{steer:Number(i)-Number(t),throttle:a,brake:r,hand:s}}function _v(){let n=Nt("map").getContext("2d"),e=Li.points,t=St.p,i=e[Math.floor(t.s/2)],s=i.dir;n.clearRect(0,0,240,280),n.save(),n.translate(120,221),n.rotate(-s);let r=n.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),n.beginPath();for(let a=Math.max(0,Math.floor(t.s/2)-18);a<Math.min(e.length,t.s/2+125);a+=2)n.lineTo((e[a].x-i.x)*1.22,(e[a].z-i.z)*1.22);if(n.lineCap="round",n.lineJoin="round",n.lineWidth=13,n.strokeStyle="#0005",n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.stroke(),St.bot&&Math.abs(St.bot.s-t.s)<180){let a=e[Math.floor(St.bot.s/2)];n.beginPath(),n.arc((a.x-i.x)*1.22+St.bot.x,(a.z-i.z)*1.22,8,0,7),n.fillStyle="#ffc160",n.fill()}n.restore(),n.translate(120+t.x,221),n.rotate(t.yaw),n.beginPath(),n.moveTo(0,-19),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fillStyle="#fe2924",n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.setTransform(1,0,0,1,0,0)}function yv(){let n=St.p,e=Math.floor(n.s/2),t=Li.points,i=0,s=0;for(let c=e;c<Math.min(e+57,t.length);c++){let u=t[c].k;if(i&&u*i<=0)break;Math.abs(u)>.0048&&(i||(s=(c-e)*2),Math.abs(u)>Math.abs(i)&&(i=u))}let r=df(i,Qe.rain,Qe.car,Qe.tune),a=i&&n.speed>r+2&&s<Math.max(14,(n.speed*n.speed-r*r)/(25.92*n.spec.brakes*.83)+19),o=Nt("turnHint");o.className=a?"warn":"";let l=i?en(i>0?"bendR":"bendL")+(a?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";o._markup!==l&&(o.innerHTML=l,o._markup=l)}function $c(){let{p:n,bot:e,time:t}=St;if(Nt("timer").textContent=kn(t),Nt("speed").textContent=Math.round(n.speed),Nt("gear").textContent="D"+n.gear,Nt("rpm").style.width=ca(n.rpm/80,0,100)+"%",Nt("loc").textContent=pr(Qe)+"\u3000"+((Li.length-n.s)/1e3).toFixed(2)+" km",Nt("progress").style.width=100*n.s/Li.length+"%",Nt("hit").style.opacity=ca(n.impact*3,0,1),Nt("mirror").className=Re.cam===1&&Re.mirror?"mirror":"",e){let s=n.s-e.s;Math.abs(s)<.5&&(s=0),Nt("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let i=Math.ceil(-hr);for(i!==Xc&&(Xc=i,Nt("count").innerHTML=i>3||i<0?"":"<span>"+(i||"GO")+"</span>",i>=0&&i<=3&&Sound.fx(i?"tick":"start"));n.s>=Li.length*(cr+1)/3&&cr<2;){let s=Li.length*(cr+1)/3,r=kc+(t-kc)*ca((s-Bc)/Math.max(1e-5,n.s-Bc),0,1),a=Re.sectors[xo(Qe)]?.[cr],o=a==null?null:r-a;sf.push(r),cr++,Ku=t+2.5,Qu="\u7B2C "+cr+" \u6BB5\u3000"+kn(r)+(o==null?"":"\u3000"+(o>0?"+":"")+o.toFixed(2)+" s"),Nt("split").style.color=o==null?"white":o<=0?"#7effd6":"#ffd491"}kc=t,Bc=n.s,Ku>t?Nt("split").textContent=Qu:Nt("split").textContent=af>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2"][Re.cam]:t>1.15&&t<7.4&&n.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",_v(),yv()}function Mv(){let n=St.p,e=St.bot,t=St.time;if(Gc=St.won?0:1,Wu=Fc==null||t<Fc,nt==="test"){let l=Hp(Qe,tn.slots[Qe.car]);Yu.set(l,Math.min(t,Yu.get(l)??1/0))}if(Wu&&nt!=="test"&&(Re.times[xo(Qe)]=t,Re.sectors[xo(Qe)]=sf.slice()),nt!=="test"&&(Re.plays++,e&&St.won&&Re.wins++),nt==="league"){let l=(St.won?1:0)|(t<=Qe.limit?2:0)|(n.hit===0?4:0),c=Ui(Re,xn);Nc=l&~c,Re.badges[xn]=c|l}if(nt==="story"){let l=Re.clears[Ht];Re.clears[Ht]={time:Math.min(t,l?.time??1/0),won:St.won},Re.ch=ca(Math.max(Re.ch,Ht+1),0,6)}fr(),mr(),dt="finish",Sound.scene("finish"),Sound.fx(St.won?"win":"loss");let i=(l,c)=>"<span>"+l+"<b>"+c+"</b></span>",s=Zp(Qe).findIndex(l=>t<=l),r=nt==="story"&&Ht===6,a=nt==="test"?"\u8A66\u8ECA\u5B8C\u6210":nt==="league"?St.won?"\u64CA\u6557"+Qe.name:"\u6311\u6230\u672A\u6210":r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?St.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":nt==="clock"&&s>=0?Yp[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",o=nt==="test"?Rt("exit","\u8FD4\u56DE\u8ECA\u623F"+Ps,"primary"):nt==="league"?Rt("exit","\u8ECA\u624B\u6311\u6230"+Ps,"primary"):nt==="story"?Rt("post","\u7E7C\u7E8C\u5287\u60C5"+Ps,"primary"):Rt("exit","\u9078\u64C7\u8CFD\u9053"+Ps,"primary");Zc.innerHTML='<div class="veil menuBg"></div>'+Jc("\u8CFD\u4E8B\u7D50\u679C","RESULTS",nt==="test"?"":is("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+fa(nt==="test"?"TEST DRIVE":nt==="league"?"RIVALS\u3000/\u3000"+(xn+1):Wu?"PERSONAL BEST":"FINISH")+"<h1>"+a+'</h1><div class="num">'+kn(t)+"</div>"+(nt==="clock"?Jp(Qe,t):nt==="league"?'<div class="resultsStars">'+ah(Ui(Re,xn))+" <span>"+(Nc&1?"\u5DF2\u89E3\u9396 "+jt[Qe.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F":Nc?"\u65B0\u589E "+oh(Nc)+" \u661F":"\u7D2F\u7A4D\u9032\u5EA6")+"</span></div>":nt==="test"?'<div class="practiceNote">\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000'+Gp(Qe)+"</div>":"")+'<div class="op">'+(nt==="test"?Rt("retry","\u91CD\u8A66","flat")+Rt("swapTrial","\u8A66\u8DD1 "+(tn.slots[Qe.car]?"A":"B"),"flat"):Rt("retry","\u518D\u8DD1\u4E00\u6B21","flat"))+o+'</div></div><div class="stats"><h3>'+pr(Qe)+"</h3>"+(r?i("\u963F\u7FD4",kn(t))+i("\u963F\u5A77",kn(St.otherTime()))+i("\u5FB7\u8A18\u5408\u8A08",Bp(Math.floor(t*1e3)+Math.floor(St.otherTime()*1e3))):i("\u5EA7\u99D5",jt[Qe.car][0])+(nt==="test"?i("\u65B9\u6848",Bs(tn)):i("\u5148\u524D\u6700\u4F73",kn(Fc)))+(e?i("\u5C0D\u624B\u6642\u9593",kn(St.otherTime())):""))+i("\u6700\u9AD8\u8ECA\u901F",Math.round(Wc)+" km/h")+i("\u78B0\u649E\u6B21\u6578",n.hit)+"</div></section>"}function Fp(n,e){if(Is.clearRect(0,0,gi,si),!e&&dt!=="home")return;let t=e?St.p.speed:0;if(!(e&&!Qe.rain)){Is.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",Is.lineWidth=Math.max(.65,Zu*.075),Is.beginPath();for(let i=0;i<(e?156:90);i++){let s=i*.48747%1,r=i*.614087%1,a=(r+n*(45e-5+s*45e-5))%1,o=(i*.72743+(1-a)*.077)%1,l=si*(.006+s*.022);Is.moveTo(o*gi,a*si),Is.lineTo(o*gi-l*.15+(o-.5)*t*.11,a*si+l+(a-.43)*t*.094)}Is.stroke()}}function t0(n){requestAnimationFrame(t0);let e=Math.max(1e-4,Math.min(.095,(n-yo)*.001));if(yo=n,dt==="home"){xi||Fp(n,!1);return}if(dt==="dialogue"){fo?.tick(e,n);return}if(dt==="garage"){Vc!==hn&&(wn.showroom(hn),Vc=hn);return}if(dt!=="race")return;let t=e0();hr<0?hr=Math.min(0,(n-rf)*.001):(hr+=e,St.step(e,t));let{p:i,bot:s}=St;Wc=Math.max(Wc,i.speed),Ju!==i.gear&&(Ju=i.gear,Sound.fx("shift")),i.hit!==$u&&($u=i.hit,Sound.fx("hit")),Sound.drive({car:Qe.car,tune:Qe.tune,rivalId:Qe.rival,speed:i.speed,rpm:i.rpm,throttle:t.throttle,brake:i.brake,slip:i.slip,rain:Qe.rain,rival:s&&!s.finishTime?s.s-i.s:null}),wn.race(St,e,Re.cam,Re.cam===1&&Re.mirror,Math.max(0,-hr)),$c(),Fp(n,!0),St.done&&Mv()}function Yc(){if(xi)return Oc(),!0;switch(dt){case"home":return!1;case"garage":qc==="brief"?ii():qc==="league"?ua():ur();break;case"league":ur();break;case"selector":case"end":ur();break;case"dialogue":fo?.back();break;case"brief":nt==="story"?go():nt==="test"?(nt=ef,pa()):nt==="league"?ua():ur();break;case"loading":case"finish":jp();break;case"race":ss();break;case"pause":of();break}return!0}window.nightPassBack=Yc;window.nightPassPause=ss;function n0(n){if(Sound.unlock(),["chapter","post","watch"].includes(n)&&Ic(!Re.muted),n!=="audio"&&Sound.fx("tap"),dt==="garage"&&xv(n))return;let e=/^([a-z]+)(\d+)$/.exec(n);if(e){let t=e[1],i=+e[2];if(t==="ch"){i>Re.ch?_o("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(Ht=i,go());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(Re.muted=!!i,Sound.mute(Re.muted),Ic(!Re.muted)):t==="quality"||t==="cam"?(Re[t]=i,tf()):Re[t]=!!i,fr(),dt==="pause"?(dt="race",ss()):Np();return}if(t==="event"){xn=i,ua();return}if(t==="cup"){Math.floor(xn/5)!==i&&(xn=i*5),ua();return}if(t==="opp"){vo=i,Oc();return}let s=nt==="test"?Hc:Wp;nt==="test"&&t==="rain"&&(tn.rain=!!i),t==="level"?s.ai=i+1:t==="route"?s.route=i:s[t==="rev"?"reverse":t]=!!i,ii();return}switch(n){case"home":ur();break;case"back":Yc();break;case"story":Ht=Re.ch,go();break;case"chapter":Bn=!1,ho();break;case"watch":Bn=!0,Vp={...Re.choices},Gc=2,ho();break;case"post":Bn=!1,ho("post");break;case"league":xn=Math.max(0,An.findIndex((t,i)=>!(Ui(Re,i)&1))),ua();break;case"challenge":nt="league",ii();break;case"own":zc=!zc,ii();break;case"duel":case"clock":nt=n,ii();break;case"brief":Bn=!1,ii();break;case"swapTrial":dt==="finish"&&nt==="test"&&(tn.slots[Qe.car]^=1,ii());break;case"duelCar":gv();break;case"oppAuto":vo=null,Oc();break;case"classic":r0(5);break;case"garage":if(dt==="brief"||dt==="league"){let t=dt==="brief"?Qe:An[xn];for(let i of["route","day","reverse","rain"])Hc[i]=t[i]}qc=dt,hn=-.97,tn=Po(Re),tn.rain=dt==="brief"?Qe.rain:dt==="league"?An[xn].rain:!1,pa();break;case"equip":rh(Re,tn),fr(),Yc();break;case"settings":Np();break;case"close":Oc();break;case"audio":Re.muted=!Re.muted,fr(),Sound.mute(Re.muted),Ic(!Re.muted),document.querySelector("[data-a=audio]").innerHTML=en(Re.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"start":case"retry":vv();break;case"pause":ss();break;case"resume":of();break;case"exit":jp();break;case"camera":Qp();break}}document.addEventListener("click",n=>{let e=n.target.closest("button[data-a]");e&&(!xi||rs.contains(e))&&dt!=="loading"&&n0(e.dataset.a)});var i0=n=>po?[n.clientY,si-n.clientX]:[n.clientX,n.clientY];function s0(n){let e=Nt("pedal").getBoundingClientRect(),t=po?(e.right-n.clientX)/e.width:(n.clientY-e.top)/e.height;mo={throttle:t<.47?ca((.49-t)*4.8,.52,1):0,brake:t>.53?ca((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",n=>{Sound.unlock();let e=n.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||xi)){if(e.id==="spin"&&dt==="garage"){Ls={id:n.pointerId,x:i0(n)[0],angle:hn},e.setPointerCapture(n.pointerId);return}dt==="race"&&(n.preventDefault(),e.setPointerCapture(n.pointerId),e.id==="pedal"?(ha=n.pointerId,s0(n)):dr.set(n.pointerId,e.id))}});document.addEventListener("pointermove",n=>{if(Ls&&n.pointerId===Ls.id){hn=Ls.angle+(i0(n)[0]-Ls.x)*6/gi;return}if(dt==="race"&&(n.pointerId===ha&&s0(n),["left","right"].includes(dr.get(n.pointerId)))){let e=Nt("left").parentElement.getBoundingClientRect();dr.set(n.pointerId,(po?n.clientY<(e.top+e.bottom)/2:n.clientX<(e.left+e.right)/2)?"left":"right")}});function bv(n){let e=dr.has(n.pointerId)||ha===n.pointerId;dr.delete(n.pointerId),ha===n.pointerId&&(mo={throttle:0,brake:0},ha=null),Ls?.id===n.pointerId&&(Ls=null),e&&dt==="race"&&e0()}for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,bv);document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){n.preventDefault(),Yc();return}if(dt==="garage"&&!xi&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(["ArrowLeft","ArrowRight"].includes(n.code)){n.preventDefault(),hn+=(n.code==="ArrowRight"?1:-1)*Math.PI/12;return}if(tn.tab===3&&document.activeElement?.tagName!=="INPUT"){let e=n.key.toUpperCase();if(/^[A-Z0-9]$/.test(e)||e==="BACKSPACE"||e===" "){n.preventDefault(),n0(e==="BACKSPACE"?"eraseOne":e===" "?"plateSpace":"letter"+e);return}}}if(Sound.unlock(),n.code==="KeyP"&&["race","pause"].includes(dt)){dt==="pause"?of():ss();return}dt==="race"&&(n.code==="KeyC"&&Qp(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(n.code)&&(n.preventDefault(),ns.add(n.code)))}});document.addEventListener("keyup",n=>ns.delete(n.code));addEventListener("blur",()=>{mr(),ss()});document.addEventListener("visibilitychange",()=>{document.hidden&&(mr(),ss())});Nt("view").addEventListener("webglcontextlost",n=>{n.preventDefault(),ss()});function r0(n){qc="home",tn=Po(Re),tn.car=n,hn=n===5?-2.24:-.97,pa()}ur();requestAnimationFrame(t0);var Op=jt.findIndex(([n])=>n===new URLSearchParams(location.search).get("car"));if(Op>=0){r0(Op);try{let n=new URL(location.href);n.searchParams.delete("car"),history.replaceState(null,"",n)}catch{}}})();
