const ART={"classics":"./assets/classics.webp?v=6.0","compare":"./assets/compare.webp?v=6.0","frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","model0":"./assets/model0.webp?v=6.0","model1":"./assets/model1.webp?v=6.0","model2":"./assets/model2.webp?v=6.0","model3":"./assets/model3.webp?v=6.0","model4":"./assets/model4.webp?v=6.0","model5":"./assets/model5.webp?v=6.0","model6":"./assets/model6.webp?v=6.0","model7":"./assets/model7.webp?v=6.0","model8":"./assets/model8.webp?v=6.0","model9":"./assets/model9.webp?v=6.0","race":"./assets/race.ttf","rival0":"./assets/rival0.webp?v=6.0","rival1":"./assets/rival1.webp?v=6.0","rival2":"./assets/rival2.webp?v=6.0","rival3":"./assets/rival3.webp?v=6.0","rival4":"./assets/rival4.webp?v=6.0","rival5":"./assets/rival5.webp?v=6.0","rival6":"./assets/rival6.webp?v=6.0","rival7":"./assets/rival7.webp?v=6.0","rival8":"./assets/rival8.webp?v=6.0","rival9":"./assets/rival9.webp?v=6.0","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp","workshop":"./assets/workshop.webp"};
(()=>{var ho=[{name:"\u539F\u88DD",accent:12830668},{name:"\u6731\u7D05",accent:16730943,trim:10688806,seat:3481383,dash:3743527,dial:16750971},{name:"\u51B0\u85CD",accent:6608639,trim:1990811,seat:1650246,dash:1848395,dial:8448767},{name:"\u7425\u73C0",accent:16237953,trim:11429943,seat:6832687,dash:4797741,dial:16764281},{name:"\u677E\u7DA0",accent:5369024,trim:1275233,seat:1259572,dash:1651248,dial:7929802},{name:"\u9226\u7070",accent:14147295,trim:6449521,seat:2633012,dash:2303536,dial:14938879}],fo=n=>n?.trim?ho[n.trim]:void 0;var Yn=(n,e,t)=>Math.max(e,Math.min(t,n)),gi=n=>Yn(n,0,1),uo=(n,e,t)=>n+(e-n)*t,ai=n=>(1-Math.cos(Math.PI*gi(n)))*.5,Zs=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),{abs:_n,min:Gn,max:Tn,sign:ma,sin:Ef,cos:jd,sqrt:po,PI:um}=Math,Ti=2,Zd=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]},{length:3200,bends:[[46,148,-52],[164,286,48],[302,396,-22],[414,520,73],[552,682,-76],[702,792,-7],[806,912,-63],[936,1050,60],[1076,1166,-14],[1186,1296,78],[1310,1446,-75],[1476,1600,4],[1740,1842,-54],[1860,1948,34],[1962,2050,-22],[2076,2166,76],[2186,2312,-78],[2344,2476,74],[2496,2616,-70],[2654,2794,76],[2822,2926,-23],[2956,3032,36],[3048,3140,0]],profile:[[0,-2,5.35],[170,-6.2,4.55],[364,-5.8,4.4],[604,-9,4.35],[876,-7,4.55],[1090,-5.7,4.4],[1360,-8.9,4.4],[1590,-2.3,5.05],[1760,-3.4,4.9],[1960,-6.8,4.45],[2120,-8.5,4.3],[2360,-6,4.4],[2530,-7.4,4.35],[2720,-8.8,4.45],[2930,-4.7,4.5],[3200,-1.6,5.4]]},{length:3800,bends:[[74,218,24],[286,490,-40],[534,722,52],[746,870,-26],[922,1050,45],[1068,1214,-70],[1252,1384,6],[1450,1652,-36],[1730,1932,46],[1962,2100,-24],[2120,2228,66],[2254,2396,-64],[2428,2554,17],[2592,2754,-49],[2836,3004,8],[3260,3376,75],[3394,3516,-61],[3534,3650,35],[3670,3750,0]],profile:[[0,-.5,5.5],[344,-2.7,5],[632,1.4,5.15],[856,4.2,4.8],[1110,1.7,4.5],[1310,-3.6,4.7],[1630,-1.1,5.15],[1920,2.8,5],[2100,4.4,4.75],[2280,-1.6,4.45],[2560,-4.2,4.8],[2760,1.3,4.95],[3020,.8,5.2],[3240,-2,5.15],[3454,-2.3,4.5],[3620,1.7,4.65],[3800,-.8,5.45]]}];function Mr(n=0,e=!1){let{length:t,bends:i,profile:s}=Zd[n]||Zd[0],r=0,o=new Float64Array(t/Ti+1);for(let[g,v,m]of i){let f=Ti*Math.round((v-g)*.205/Ti),M=(m-r)*um/(180*(v-g-f));for(let S=g;S<v;S+=Ti)o[S/Ti]=M*ai(Gn(S-g,v-S)/f);r=m}let a=0,l=0,h=0,u=0,c=0,d=0,p=[];for(let g=0;g<o.length;g++){let v=e?o.length-1-g:g,m=v*Ti,f=e?-o[v]:o[v],M=1;for(;s[M][0]<m;)M++;let S=s[M-1],y=s[M],N=ai((m-S[0])/(y[0]-S[0])),F=uo(S[1],y[1],N)*(e?-.01:.01),C=uo(S[2],y[2],N);if(g){let U=(f+c)*Ti*.5,R=(F+d)*.5,P=Ti/po(1+R*R);a+=Ef(u+U*.5)*P,h-=jd(u+U*.5)*P,l+=R*P,u+=U}p.push({x:a,y:l,z:h,w:C,k:f}),c=f,d=F}return{length:t,points:p}}var El=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95},{top:145,power:5.6,grip:11.36,agility:1.23},{top:181,power:5.47,grip:9.93,agility:.9},{top:149,power:5.49,grip:11.09,agility:1.15},{top:179,power:5.36,grip:10.23,agility:1.01},{top:159,power:5.86,grip:10.49,agility:.97},{top:153,power:5.18,grip:11.43,agility:1.18},{top:157,power:5.59,grip:11.02,agility:1.08}];function dm(n){let e=t=>t===2?2:t===1?1:0;return{engine:e(n?.engine),tyres:e(n?.tyres),gears:e(n?.gears),brakes:e(n?.brakes)}}function Cl(n,e,t){let i=El[n]||El[0],{engine:s,tyres:r,gears:o,brakes:a}=dm(e),l=[1,.89,1.1][o],h=(t?[1,.89,1.16]:[1,1.105,.95])[r],u=(t?[1,.94,1.08]:[1,1.04,.97])[r],c=(t?[1,1.1,1.04]:[1,1.095,1.19])[a],d=n===7&&t;return{top:i.top/3.6*(t?.975:1)*l*[1,1.01,1.075][s],power:i.power*(e===2?1.115:1)*(t&&!d?.965:1)*[1,1.092,1.17][s]*[1,1.145,.9][o],grip:i.grip*(e===1?1.095:1)*(d?.873:t?.79:1)*h,agility:i.agility*(e===1?1.045:1)*(t?.944:1)*u,brakes:(t?9.5:11.5)*c*po(h),ratio:l,engine:s,compact:n===3,mid:n===4?.36:n===3?-.065:0,model:Number.isInteger(n)&&El[n]?n:0}}function Cf(n=0,e=0,t=!1){let{top:i,power:s,grip:r,brakes:o,agility:a}=Cl(n,e,t);return{top:i*3.6,power:s,grip:r,brakes:o,agility:a}}function Qd(n,e=!1,t=0,i=0){let s=Cl(t,i,e);return Math.round(3.6*Gn(s.top,po(s.grip*.91/Tn(1e-5,_n(n)))))}function wf(n,e){let t=Yn(e/Ti,0,n.points.length-1),i=Gn(t|0,n.points.length-2),s=n.points[i],r=n.points[i+1];return{k:uo(s.k,r.k,t-i),w:uo(s.w,r.w,t-i),grade:(r.y-s.y)/Ti}}function Jd(n,e){return{x:n,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0,boost:0}}var pm=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16},{limit:205,grip:.949,power:1,brake:10.6,delay:.065,apex:1.24}];function mm(n,e,t,i){let s=pm[t],r=e.spec,o=n.points,a=o.length,l=new Float32Array(a),h=new Float32Array(a),u=s.brake*(i?.82:1),c=Gn(s.limit/3.6,r.top);for(let d=a-1;d>=0;d--){let p=o[d],g=_n(p.k),v=po(r.grip*s.grip/Tn(1e-5,g)),m=d===a-1?c:po(l[d+1]**2+2*Ti*u);l[d]=Gn(c,v,m);let f=Yn(p.k*82,-1,1),M=Yn(o[Gn(a-1,d+26)].k*82,-1,1);h[d]=(f*1.12-M*.82)*s.apex}return{pace:s,speeds:l,lines:h,side:1}}function $d(n,e){let t=Yn(e/Ti,0,n.length-1),i=Gn(t|0,n.length-2);return uo(n[i],n[i+1],t-i)}function Kd(n,e,t,i,s){let{pace:r,speeds:o,lines:a}=n,{v:l,s:h,x:u}=e,c=t?t.s-h:1/0,d=$d(o,h+1.8+l*.11),p=$d(a,h+l*.32+1)+Ef(h*.023)*.12,g=t?Tn(17,(l-t.v)*2+10):0;if(c>g||c<-12)n.side=0;else{(!n.side||c>6&&t.x*n.side>1.2)&&(n.side=_n(t.x)>.6?-ma(t.x):ma(u-t.x)||1),_n(c)<4.6&&_n(u-t.x)>1.65&&(n.side=ma(u-t.x));let N=1-ai((_n(c)-6)/((c>0?g:12)-6)),F=n.side*Tn(1.93,t.x*n.side+2.38);p=uo(p,F,N)}p=Yn(p,1.57-i.w,i.w-1.57);let v=p-u,m=i.k*l*l/e.spec.grip,f=Yn(m+v*.51-e.lateral*.055,-1,1),M=d-l,S=Yn(.64+M*.7,0,1)*r.power,y=Yn(-M*.57,0,1);return c>0&&c<9&&_n(u-t.x)<2.1&&l>t.v+.5&&(S=0,y=Tn(y,gi((l-t.v)*.3-(c-4.5)*.1))),{steer:f,throttle:s<r.delay?0:S,brake:y,hand:!1}}function gm(n,e,t){let{model:i,engine:s}=n.spec;if(i===6||i===7){let o=i===6,a=s===2,l=s===1,h=n.rpm,u=o?.55*ai((h-2050)/1700)+.45*ai((h-4090)/1700):ai((h-1950)/2400),c=l?10:a?3.8:6.3;n.boost=Zs(n.boost,u*e,e>.5?c:6,t);let d=l?.046:a?.22:.116,p=1-d+d*n.boost;return o?p*(1+.36*n.boost*ai((n.v-10)/13)):p*(1+.23*(1-ai((n.v-5)/14)))}s===2&&(n.boost=Zs(n.boost,e*ai((n.v-7)/15),e>.5?3.9:5.2,t));let r=s===2?.74+.26*n.boost:1;return i===9?r*(.882+.214*ai((n.rpm-5250)/1050)):r}function Al(n,e,t,i,s,r,o){let a=n.spec,l=a.model,h=Yn(+e.steer||0,-1,1),u=gi(+e.brake||0),c=gi(+e.throttle||0)*(1-u);n.throttle=c,n.steer=Zs(n.steer,h,a.agility*(o?13:h===0?12:9.4),i),n.hand=Zs(n.hand,e.hand?gi((n.v-3)*.18):0,e.hand?9:5,i),n.brake=Tn(u,n.hand*.95),n.shift=Tn(0,n.shift-i),n.impact=Tn(0,n.impact-i);let d=n.v/a.top,p=gm(n,c,i),g=a.power*c*(n.shift>0?.56:1)*p,v=a.mid&&ai((d-.22)/.39)*(1-ai((d-.76)/.24)),m=g*(1-.47*d-.36*d**2)*(1+a.mid*v),f=.26+.69*d**2+(1-c)*.74,M=a.brakes*u+n.hand*4.4,S=-t.grade*8.25,y=t.k*n.v*n.v/a.grip,N=Gn(_n(y)**2,4)*.5,F=_n(n.steer)*.27+Tn(0,_n(y)-1)*2.4,C=m-f-M+S-N-F;n.v=Yn(n.v+C*i,0,a.top*1.016);let U=gi(n.v/8),R=1+n.hand*.12*_n(n.steer),P=y/R,L=_n(P),T=ma(P),D=n.steer*T,B=n.steer-P,X=0,I=0;if(l>=5&&D>0){let te=ai((L-.22)/.72)*D,fe=te*ai((c-.28)/.72)*(n.shift>0?.56:1);if(l===5||l===6){let he=l===5?.125:.031+.045*n.boost;I=T*fe*he*(s?1.16:1),X=_n(I)*2.7,B+=I*.81}else if(l===9){let he=fe*(s?.158:.132);B-=T*he,I=-T*he*.27,X=he*.65}else l===8&&(I=T*te*.035)}if(r){let te=Gn(.46,L*.51)*T;B+=te*(1-Tn(0,D));let fe=gi(_n(t.k)*126)*gi((n.v-7)/9);if(D>0&&B*T>0){let _e=gi((n.x*T+2.7)/5.25);B*=1-fe*(.39+.54*_e)}let he=gi((_n(n.x)-(t.w-2.25))/1.15);B*n.x>0&&L<1&&(B*=1-he*.62)}L>1&&(B-=T*(L-1)*.68);let Y=a.agility*(o?7.8:6.35)*(1-n.hand*.39)*(l===8?1.32:1),H=Gn(n.v*.31,4.25+n.v*.041)*a.agility,Z=Yn(B,-1.48,1.48)*H;n.lateral=Zs(n.lateral,Z,Y,i),n.lateral=Yn(n.lateral,-n.v*.36,n.v*.36),n.x+=n.lateral*i;let J=l>=5?Tn(0,(L-.86)*1.4):(L-.86)*1.4;n.slip=Zs(n.slip,gi(J+n.hand*.8+u*.08+X)*U,9,i);let be=n.hand*.3*n.steer,Ae=Math.atan2(n.lateral,Tn(6,n.v))*(1-.71*n.slip)+U*n.steer*(.048+.09*n.slip)+be+I;n.yaw=Zs(n.yaw,Yn(Ae,-.53,.53),l===8?19:11,i);let Q=po(Tn(0,n.v*n.v-n.lateral*n.lateral));n.distance=i*Q/(1-n.x*t.k),n.s+=n.distance,_m(n,t,i)}function pa(n){n.impact<=0&&(n.hit++,n.impact=.72)}var xm=[0,0,0,.235,0,0,.066,0,.191,.17],vm=[0,0,0,.335,0,0,.117,0,.24,.33],ym=[2.19,2.19,2.19,1.96,2.19,2.19,2.12,2.19,2,2.01];function Af(n,e){return e.w-(.96*jd(n.yaw)+ym[n.spec.model]*_n(Ef(n.yaw)))}function _m(n,e,t){let i=Af(n,e),s=ma(n.x);if(_n(n.x)<=i){_n(n.x)<Gn(i-.25,e.w-1.65)&&(n.rail=0);return}if(n.rail!==s&&n.v>3){let r=gi(_n(n.lateral)*.2);pa(n),n.v*=1-(.24+.34*r),n.lateral=-s*Gn(1.5,n.v*.18)}else n.lateral=s*Gn(0,n.lateral*s);n.rail=s,n.x=s*i,n.v=Tn(0,n.v-t*Tn(0,n.v-7)*1.12)}function bm(n,e,t,i){let s=_n(n.s-e.s),r=_n(n.x-e.x),o=n.s<e.s?n:e,a=o===n?e:n,l=4.52-xm[o.spec.model]-vm[a.spec.model];if(s>=l||r>3.45)return;let h=_n(n.yaw-e.yaw)*1.95+_n(n.yaw+e.yaw)*.4*s,u=1.94+Gn(1.5,h);if(r>=u)return;if(l-s<u-r&&s>l-.82){let f=o,M=a,S=Tn(0,f.v-M.v);S>1.65&&(pa(f),pa(M)),f.v=Tn(0,Gn(f.v,M.v+S*.24-.15)),M.v=Gn(M.spec.top*1.016,M.v+S*.26),f.s=Tn(0,M.s-l);return}let c=n.x>e.x?n:e,d=c===n?e:n,p=Af(c,c===n?t:i),g=Af(d,d===n?t:i),v=Yn((d.x+c.x)*.5,-g+u*.5,p-u*.5);d.x=v-u*.5,c.x=v+u*.5;let m=Tn(0,d.lateral-c.lateral);m>1.85&&(d.impact<=0&&(d.v*=.965),c.impact<=0&&(c.v*=.965),pa(d),pa(c)),d.lateral=Gn(d.lateral-m*.58,0),c.lateral=Tn(c.lateral+m*.58,0)}var Mm=[0,52,84,114,143,178],Sm={5:[0,44,71,98,127,155],6:[0,56,91,124,156,185],7:[0,48,79,106,136,164],8:[0,50,78,106,134,160],9:[0,48,73,101,130,161]};function Tf(n,e){n.speed=n.v*3.6;let t=n.spec.model,i=Sm[t]||Mm,s=n.speed/n.spec.ratio,r=n.gear;n.shift<=0&&(r<5&&s>i[r]&&r++,r>1&&s<i[r-1]*.83&&r--,r!==n.gear&&(n.shift=t===6?.079:.115,n.gear=r));let o=925+n.throttle*1250,a=t===6?7890:t===9?7790:t===7?6960:7310,l=Tn(o,s/i[r]*a+n.throttle*310+n.hand*360);n.rpm=Zs(n.rpm,Gn(8250,l),t===6?32:16,e)}function Rl(n,{car:e=0,tune:t=0,ai:i=0,rain:s=!1,assist:r=!0,rival:o}={}){let a=Yn(i|0,0,4),l=Jd(a?-1.95:0,Cl(e,t,s)),h=Number.isInteger(o)&&El[o]?o:e===1?0:1,c=a?Jd(1.95,Cl(h,a===4?{engine:2,tyres:s?2:1,brakes:s?1:2}:a===3?1:0,s)):null,d=c?mm(n,c,a,s):null,p={p:l,bot:c,time:0,done:!1,won:!1,step:M,otherTime:f},g=0,v=null;function m(S,y,N,F){return S+y*gi((n.length-N)/Tn(1e-6,F-N))}function f(){if(!c||!p.done)return null;if(c.finishTime!==null)return c.finishTime;if(v!==null)return v;let S={...c,spec:{...c.spec}},y={...d},N=1/120,F=g;for(;S.s<n.length;){let C=S.s,U=wf(n,C),R=Kd(y,S,null,U,F);if(Al(S,R,U,N,s,!1,!0),Tf(S,N),S.s>=n.length)return v=m(F,N,C,S.s),v;F+=N}return null}function M(S,y={}){if(!(S>0)||!Number.isFinite(S)||p.done)return;let N=Math.ceil(S*120),F=S/N;for(let C=0;C<N&&!p.done;C++){let U=wf(n,l.s),R=l.s;if(c&&c.finishTime===null){let P=wf(n,c.s),L=c.s,T=Kd(d,c,l,P,p.time);Al(c,T,P,F,s,!1,!0),Al(l,y,U,F,s,r,!1),bm(l,c,U,P),Tf(c,F),c.s>=n.length&&(c.finishTime=m(p.time,F,L,c.s),c.s=n.length)}else Al(l,y,U,F,s,r,!1);Tf(l,F),l.s>=n.length?(l.finishTime=m(p.time,F,R,l.s),l.s=n.length,p.done=!0,p.won=!c||c.finishTime===null||l.finishTime<=c.finishTime,g=p.time+F,c&&c.finishTime>l.finishTime&&(v=c.finishTime,c.finishTime=null),p.time=l.finishTime):p.time+=F}}return p}var nn=[["T24","\u7DCB\u7D05","\u5168\u80FD\u8DD1\u8ECA",14942473,"NP 0024","\u5E73\u8861\u51FA\u5F4E\u52A0\u901F\u8207\u9AD8\u901F\u7A69\u5B9A\u6027\u3002"],["T24 S","\u66DC\u9ED1","\u8F15\u91CF\u8DD1\u8ECA",2568002,"NP 0025","\u8F49\u5411\u76F4\u63A5\uFF0C\u9069\u5408\u9023\u7E8C\u5F4E\u3002"],["R32","\u6708\u767D","\u9AD8\u901F\u96D9\u9580",15724524,"NP 0032","\u4E2D\u5F8C\u6BB5\u6709\u529B\uFF0C\u9069\u5408\u9577\u76F4\u8DEF\u3002"],["K16","\u7425\u73C0","\u77ED\u8EF8\u6380\u80CC",15907109,"NP 0016","\u8ECA\u8EAB\u8F15\u5DE7\uFF0C\u6700\u64C5\u9577\u7A84\u5F4E\u3002"],["S30","\u6DF1\u85CD","\u9577\u9014 GT",2119621,"NP 0030","\u9577\u76F4\u8DEF\u5C3E\u901F\u9AD8\uFF0C\u5165\u5F4E\u8981\u65E9\u715E\u8ECA\u3002"],["H16","\u6696\u74F7\u767D","\u8DF3\u71C8\u659C\u80CC",16117211,"NP 0085","\u5F4E\u4E2D\u88DC\u6CB9\uFF0C\u8ECA\u5C3E\u6703\u9010\u6B65\u5E36\u51FA\u3002"],["V13","\u70C8\u6A59","\u96D9\u8F49\u5B50\u8DD1\u8ECA",16738334,"NP 0013","\u96D9\u6E26\u8F2A\u5206\u6BB5\u767C\u529B\uFF0C\u64C5\u9577\u9AD8\u901F\u8DEF\u6BB5\u3002"],["X20","\u9237\u85CD","\u56DB\u9A45\u623F\u8ECA",2510779,"NP 0207","\u8D77\u6B65\u5FEB\uFF0C\u6FD5\u5730\u51FA\u5F4E\u6642\u5C24\u5176\u7A69\u5B9A\u3002"],["M20","\u78A7\u7DA0","\u4E2D\u7F6E\u96D9\u5EA7",432011,"NP 0020","\u8F49\u5411\u53CD\u61C9\u5FEB\uFF0C\u5165\u5F4E\u8F15\u9EDE\u65B9\u5411\u3002"],["F18","\u9752\u6AB8","\u9AD8\u8F49\u6380\u80CC",10143282,"NP 0018","\u9AD8\u8F49\u6709\u529B\uFF0C\u51FA\u5F4E\u592A\u65E9\u8E29\u76E1\u6703\u63A8\u982D\u3002"]],mo=[["FR","3.0 L \u76F4\u516D"],["FR","3.0 L \u76F4\u516D"],["AWD","2.6 L \u76F4\u516D"],["FF","1.6 L \u76F4\u56DB"],["FR","3.0 L \u516D\u7F38"],["FR","1.6 L \u76F4\u56DB"],["FR","1.3 L \u96D9\u8F49\u5B50"],["AWD","2.0 L \u6E26\u8F2A"],["MR","2.0 L \u76F4\u56DB"],["FF","1.8 L \u76F4\u56DB"]],t0=n=>[0,2,6,7].includes(n),ei=[{name:"\u963F\u6D1B",alias:"\u534A\u5C71\u901F\u905E",quote:"\u300C\u4F60\u67B6\u8ECA\u5FEB\u904E\u6211\u3002\u53EF\u60DC\u5462\u5EA6\u5187\u4E5C\u76F4\u8DEF\u3002\u300D",route:3,reverse:!1,day:!1,rain:!1,ai:1,rival:3,limit:154,rivalLook:{paint:16757530,wrap:4,wing:1,kit:1,rims:3,plate:"LOK 16"}},{name:"\u6674\u59D0",alias:"\u77F3\u6FB3\u96E8\u71D5",quote:"\u300C\u5481\u5927\u96E8\uFF0C\u4F60\u4EF2\u7528\u55F0\u5957\u80CE\u5440\uFF1F\u300D",route:1,reverse:!0,day:!1,rain:!0,ai:2,rival:1,limit:139,rivalLook:{paint:1293231,wrap:5,kit:1,wing:2,rims:2,plate:"RAIN 25"}},{name:"\u5353\u4ED4",alias:"\u6668\u5149\u8ECA\u6703",quote:"\u300C\u7B49\u9663\u904E\u5497\u500B\u9AEE\u593E\u5F4E\uFF0C\u4E00\u9F4A\u7747\u65E5\u51FA\u5416\u3002\u300D",route:2,reverse:!1,day:!0,rain:!1,ai:3,rival:2,limit:132,rivalLook:{paint:5387449,wrap:6,kit:1,wing:2,rims:1,plate:"DAWN 32"}},{name:"\u68EE\u54E5",alias:"\u6771\u5CB8\u5FEB\u7DDA",quote:"\u300C\u898B\u5230\u500B\u6D77\uFF0C\u671B\u4E0B\u5012\u5F8C\u93E1\u3002\u5230\u6642\u6211\u5C31\u904E\u4F60\u3002\u300D",route:4,reverse:!1,day:!0,rain:!1,ai:3,rival:4,limit:129,rivalLook:{paint:16733206,wrap:7,kit:1,rims:3,wing:1,plate:"EAST 30"}},{name:"\u963F\u5A77",alias:"\u5FB7\u8A18\u8ECA\u623F",quote:"\u300C\u67B6\u8ECA\u6539\u5230\u5481\uFF0C\u4EF2\u4F7F\u5514\u4F7F\u6211\u8B93\u4F60\u4E09\u79D2\uFF1F\u300D",route:0,reverse:!0,day:!1,rain:!0,ai:4,rival:0,limit:138,rivalLook:{paint:10423586,wrap:8,wing:2,rims:1,kit:1,plate:"TING 24"}},{name:"\u57F9\u53D4",alias:"\u8001\u53CB\u8A18",quote:"\u300C\u7576\u5E74\u6211\u63F8\u5462\u67B6\u8ECA\uFF0C\u4EF2\u672A\u6709\u4F60\u5440\u3002\u300D",route:0,reverse:!1,day:!0,rain:!1,ai:2,rival:5,limit:138,rivalLook:{paint:12067887,wrap:9,wing:0,rims:1,kit:1,plate:"PUI 85"}},{name:"\u963F\u7199",alias:"\u6771\u5CB8\u8F49\u5B50",quote:"\u300C\u6211\u4E00\u64BB\u8ECA\uFF0C\u6210\u689D\u8857\u90FD\u77E5\u6211\u51FA\u5497\u9580\u3002\u300D",route:4,reverse:!0,day:!1,rain:!1,ai:3,rival:6,limit:137,rivalLook:{paint:1385812,wrap:10,wing:2,rims:1,kit:1,plate:"HEI 13"}},{name:"\u5BB6\u742A",alias:"\u96E8\u591C\u5FEB\u8ECA",quote:"\u300C\u807D\u671D\u5148\u505C\u96E8\u558E\u3002\u4E0D\u5982\u4F9D\u5BB6\u8DD1\uFF1F\u300D",route:2,reverse:!0,day:!1,rain:!0,ai:3,rival:7,limit:155,rivalLook:{paint:15198181,wrap:11,wing:0,rims:2,kit:1,plate:"KAY 20"}},{name:"\u963F\u8B19",alias:"\u5C71\u9802\u591C\u66F4",quote:"\u300C\u982D\u5148\u55F0\u500B\u5F4E\uFF0C\u4F60\u65E9\u5497\u5C11\u5C11\u626D\u8EDA\u3002\u300D",route:3,reverse:!0,day:!1,rain:!1,ai:4,rival:8,limit:141,rivalLook:{paint:7022203,wrap:12,wing:0,rims:3,kit:1,plate:"HIM 2"}},{name:"\u5C0F\u55AC",alias:"\u5357\u5340\u9AD8\u8F49",quote:"\u300C\u4F60\u807D\u5230\u6211\u8F49\u6CE2\uFF0C\u5C31\u77E5\u6211\u8FFD\u5230\u569F\u5587\u3002\u300D",route:1,reverse:!1,day:!0,rain:!1,ai:4,rival:9,limit:115,rivalLook:{paint:11193638,wrap:13,wing:2,rims:3,kit:1,plate:"KIU 18"}}],e0=["\u539F\u5EE0","\u8CFD\u8ECA\u7D05","\u73CA\u745A\u6A59","\u7425\u73C0\u9EC3","\u677E\u8449\u7DA0","\u6E56\u6C34\u7DA0","\u51B0\u5DDD\u85CD","\u8CFD\u9053\u85CD","\u7D2B\u7F85\u862D","\u6AFB\u82B1\u7C89","\u73CD\u73E0\u767D","\u9226\u9280","\u66DC\u9ED1"],Rf=[null,15536406,16404753,16235796,946753,771754,6472951,1527772,8010708,16014999,15725291,8752535,1646124],Il=[["engine","\u5F15\u64CE",["\u539F\u88DD","\u9AD8\u8F49 NA","\u6E26\u8F2A"],["\u7DDA\u6027\u8F38\u51FA\uFF0C\u5BB9\u6613\u638C\u63E1\u6CB9\u9580\u3002","\u6CB9\u9580\u53CD\u61C9\u76F4\u63A5\uFF0C\u8D77\u6B65\u8F03\u5FEB\u3002","\u4E2D\u9AD8\u901F\u63A8\u529B\u5F37\uFF0C\u4F4E\u8F49\u6642\u6709\u9072\u6EEF\u3002"]],["tyres","\u8F2A\u80CE",["\u8857\u80CE","\u534A\u71B1\u7194","\u96E8\u80CE"],["\u517C\u9867\u4E7E\u5730\u53CA\u6FD5\u5730\u3002","\u4E7E\u5730\u54AC\u5730\u66F4\u597D\uFF0C\u96E8\u5730\u5BB9\u6613\u6253\u6ED1\u3002","\u96E8\u5730\u6293\u5730\u63D0\u5347\uFF0C\u4E7E\u5730\u7A0D\u5F31\u3002"]],["gears","\u9F52\u6BD4",["\u539F\u88DD","\u5BC6\u9F52","\u758F\u9F52"],["\u517C\u9867\u52A0\u901F\u8207\u5C3E\u901F\u3002","\u51FA\u5F4E\u52A0\u901F\u66F4\u5FEB\uFF0C\u72A7\u7272\u5C3E\u901F\u3002","\u76F4\u8DEF\u6975\u901F\u8F03\u9AD8\uFF0C\u8D77\u6B65\u8F03\u6162\u3002"]],["brakes","\u715E\u8ECA",["\u539F\u88DD","\u904B\u52D5","\u7AF6\u8CFD"],["\u539F\u88DD\u715E\u8ECA\u529B\u5EA6\u3002","\u4E7E\u6FD5\u5730\u8868\u73FE\u5747\u8861\uFF0C\u96E8\u5730\u5236\u52D5\u6700\u5F37\u3002","\u4E7E\u5730\u5236\u52D5\u6700\u5F37\uFF0C\u96E8\u5730\u5B9C\u9078\u904B\u52D5\u3002"]]],wm=[["wrap","\u62C9\u82B1",["\u6DE8\u8272","\u96D9\u7DDA","\u78B3\u7E96","\u659C\u7D0B"]],["rims","\u8F2A\u5708",["\u539F\u88DD","\u9285\u516D\u5E45","\u767D\u5BC6\u5E45","\u9ED1\u6DF1\u5507"]],["wing","\u5C3E\u7FFC",["\u539F\u88DD","\u7121\u7FFC","GT \u7FFC"]],["kit","\u5305\u570D",["\u539F\u88DD","\u4E0B\u64FE\u6D41\u5957\u4EF6"]]],Sr=n=>"#"+(n>>>0).toString(16).padStart(6,"0"),Vi=(n,e=2)=>Number.isInteger(n)&&n>0&&n<=e?n:0,Pl=n=>typeof n=="string"?n.toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/  +/g," ").trimStart().slice(0,8):"";function go(n={}){return Object.fromEntries(Il.map(([e])=>[e,Vi(n?.[e])]))}function Ll(n){if(typeof n=="number")return Vi(n);let e=Object.values(go(n)).join("");return e==="0000"?0:"T"+e}function n0(n,e){let t=Ll(n);return typeof t=="number"?["STOCK","GRIP","POWER"][t]:(t0(e)?["BOOST","SPORT","BOOST+"]:["STREET","NA","TURBO"])[n.engine||0]+" \xB7 "+["ROAD","DRY","WET"][n.tyres||0]}function ga(n={}){let e=n?.paint;return{...Number.isInteger(e)&&e>=0&&e<16777216?{paint:e}:{},...Vi(n?.trim,ho.length-1)?{trim:n.trim}:{},wrap:Vi(n?.wrap,ei.length+3),rims:Vi(n?.rims,3),wing:Vi(n?.wing),kit:Vi(n?.kit,1),plate:Pl(n?.plate)}}function Dl(n){let e=Vi(n.car,nn.length-1),t={},i={};for(let s=0;s<nn.length;s++)i[s]=Vi(n.slots?.[s],1),t[s]=[0,1].map(r=>{let o=n.bank?.[s]?.[r]||(s===e&&r===i[s]?n:{});return{tune:typeof o.tune=="number"?Vi(o.tune):go(o.tune),look:ga(o.look)}});return{bank:t,slots:i,car:e,tab:0,rain:!1,focus:"engine"}}var Gi=n=>n.bank[n.car][n.slots[n.car]];function Pf(n,e){for(let i of Object.values(e.bank))for(let s of i)s.look.plate=s.look.plate.trim();let t=Gi(e);Object.assign(n,{car:e.car,bank:e.bank,slots:e.slots,tune:t.tune,look:t.look})}var wr=n=>nn[n.car][0]+"  /  "+(n.slots?.[n.car]===1?"B":"A"),Lf=n=>[1,2,4].map(e=>'<i class="'+(e&n?"lit":"")+'">\u2605</i>').join(""),vs=(n,e)=>Vi(n.badges?.[e],7),Df=n=>(n&1)+(n>>1&1)+(n>>2&1),Tm=n=>("0"+n).slice(-2),xi=(n,e,t=!1,i="",s="")=>'<button type="button" data-a="'+n+'" class="'+(t?"picked":"")+'" aria-pressed="'+!!t+'" '+(i?'aria-label="'+i+'" ':"")+s+">"+e+"</button>";function If(n,e,t){return'<div class="picks">'+e.map((i,s)=>xi(n+s,i,s===t)).join("")+"</div>"}function i0(n,e,t,i){return'<div class="partRow"><b>'+e+"</b>"+If(n,t,i)+"</div>"}function Uf(n,e){return'<div class="divisions">'+["\u8857\u8DD1\u8ECA\u7CFB","\u5C71\u8DEF\u7D93\u5178"].map((t,i)=>xi(e+i,"<span>"+t+"</span><b>"+(i?"06\u201310":"01\u201305")+"</b>",n===i)).join("")+"</div>"}function Am(n){let e=Math.floor(n.car/5);return'<div class="fleet">'+Uf(e,"fleet")+'<div class="catalogue">'+nn.map(([t,i,s],r)=>{if(Math.floor(r/5)!==e)return"";let o=n.bank[r][n.slots[r]],a=r===n.car;return xi("car"+r,"<em>"+Tm(r+1)+'</em><img src="'+ART["model"+r]+'" alt=""><span><strong>'+t+" <sup>"+mo[r][0]+"</sup></strong><small>"+s+'</small></span><i style="--tone:'+Sr(o.look.paint??nn[r][3])+'"></i>',a,t+" "+s)}).join("")+"</div></div>"}function Em(n){let e=Gi(n),t=typeof e.tune=="number"&&e.tune>0,i=Il.find(([s])=>s===n.focus)||Il[0];return'<div class="tuneBox">'+Il.map(([s,r,o])=>i0(s,r,s==="engine"&&t0(n.car)?["\u539F\u88DD","\u9748\u654F","\u9AD8\u589E\u58D3"]:o,t?-1:go(e.tune)[s])).join("")+'<div class="tipBand"><i></i>'+(t?"\u6CBF\u7528\u820A\u7248"+(e.tune===1?"\u6293\u5730":"\u52D5\u529B")+"\u5957\u88DD\u3002\u9078\u96F6\u4EF6\u5F8C\u6539\u70BA\u7368\u7ACB\u8A2D\u5B9A\u3002":i[3][go(e.tune)[i[0]]])+'</div><div class="presets"><b>\u5FEB\u9078</b>'+["\u5C71\u8DEF","\u96E8\u6230","\u9AD8\u901F"].map((s,r)=>xi("preset"+r,s)).join("")+"</div></div>"}var s0=[{engine:1,tyres:1,gears:1,brakes:2},{engine:1,tyres:2,gears:0,brakes:1},{engine:2,tyres:1,gears:2,brakes:2}];function Cm(n,e){let{look:t}=Gi(n),i=t.paint,s=i===void 0?0:Rf.indexOf(i),r=Sr(i??nn[n.car][3]),o=ei.findIndex(l=>l.rival===n.car),a=vs(e,o)&1;return'<div class="looks"><div class="paintcap"><b>\u8ECA\u6F06\u3000<span>'+(e0[s]||r.toUpperCase())+"</span></b>"+(a?xi("team",(t.wrap===o+4?"\u2713 ":"\u5957\u7528")+ei[o].name+"\u6B3E\u5F0F",t.wrap===o+4):"<span>\u8D0F"+ei[o].name+"\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F</span>")+'</div><div class="palette">'+Rf.map((l,h)=>xi("paint"+h,'<i style="--tone:'+Sr(l??nn[n.car][3])+'">'+(h===0?"\u539F":"")+"</i>",s===h,e0[h])).join("")+'<label class="paintMix" aria-label="\u81EA\u8A02\u984F\u8272"><input type="color" value="'+r+'" id="mixPaint" aria-label="\u81EA\u8A02\u984F\u8272"><b>\uFF0B</b></label></div>'+wm.map(([l,h,u])=>i0(l,h,u,t[l])).join("")+"</div>"}function r0(n,e){e?n.paint=Rf[e]:delete n.paint}function Rm(n){let{look:e}=Gi(n);return'<div class="plateBox"><div class="plateTop"><div class="tagPlate">'+(e.plate||nn[n.car][4])+"</div><em>"+e.plate.length+' / 8</em></div><div class="typePad">'+Array.from("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(t=>xi("letter"+t,t)).join("")+xi("plateSpace","\u7A7A\u683C")+xi("eraseplate","\u6E05\u7A7A")+xi("eraseOne","\u232B",!1,"\u522A\u9664\u4E00\u500B\u5B57\u5143")+"</div></div>"}function Im(n){let e=Gi(n),t=Cf(n.car,e.tune,n.rain),i=Cf(n.car,0,n.rain);return'<div class="meters">'+[["top","\u6975\u901F",225],["power","\u52A0\u901F",8],["grip","\u6293\u5730",14],["brakes","\u5236\u52D5",16]].map(([s,r,o])=>{let a=t[s],l=a-i[s],h=s==="top"?0:2;return'<div><div class="meterTop"><span>'+r+"</span><b>"+a.toFixed(h)+"</b><small>"+(s==="top"?"km/h":"m/s\xB2")+'</small><em class="'+(l>.001?"more":l<-.001?"less":"")+'">'+(Math.abs(l)<.001?"\u2014":(l>0?"+":"")+l.toFixed(h))+'</em></div><div class="meterLine"><i style="width:'+Math.min(100,100*a/o)+'%"></i><s style="left:'+Math.min(99.3,100*i[s]/o)+'%"></s></div></div>'}).join("")+"</div>"}function o0(n,e,t){let i=nn[n.car],s=n.slots[n.car];return'<div class="shop"><header class="shopHeader"><button data-a="back" class="round" aria-label="\u53D6\u6D88\u4E26\u8FD4\u56DE">'+t.left+'</button><strong>\u5FB7\u8A18\u8ECA\u623F</strong><div class="benches">'+["\u63C0\u8ECA","\u6027\u80FD","\u5916\u89C0","\u8ECA\u724C"].map((r,o)=>xi("tab"+o,r,n.tab===o)).join("")+'</div><button class="resetCar" data-a="factory">'+t.replay+' \u539F\u88DD</button><button class="commitCar" data-a="equip">'+t.check+' \u5132\u5B58\u4E26\u4F7F\u7528</button></header><div class="bench">'+[Am,Em,Cm,Rm][n.tab](n,e)+'</div><div class="shopModel"><span class="en">'+i[0]+"</span><div><strong>"+i[2]+"<em>"+mo[n.car][0]+"</em><small>"+mo[n.car][1]+"</small></strong><span>"+i[5]+'</span></div></div><div class="slotBox"><span>\u65B9\u6848</span>'+If("slot",["A","B"],s)+'</div><div id="spin" aria-label="\u62D6\u52D5\u8ECA\u8F1B\u65CB\u8F49"></div><div class="inspect">'+xi("rotateL",t.left,!1,"\u5411\u5DE6\u8F49")+"<span>\u62D6\u52D5\u65CB\u8F49</span>"+xi("rotateR",t.right,!1,"\u5411\u53F3\u8F49")+'</div><button class="inspectBtn" data-a="inspect">'+t.inspect+' \u8CDE\u8ECA</button><button data-a="revSound" class="listen" aria-label="\u8A66\u807D\u5F15\u64CE\u8072">'+(e.muted?t.muted:t.sound)+'<span>\u8A66\u807D</span><i></i><i></i><i></i><i></i></button><div class="shopBottom"><div class="weatherBench"><div>\u5C0D\u6BD4\u539F\u88DD</div>'+If("surface",["\u4E7E\u5730","\u96E8\u5730"],+n.rain)+"</div>"+Im(n)+'<button data-a="test" class="trycar">'+t.duel+" \u8A66\u8ECA</button></div></div>"}var{PI:Tr,sin:Pm,cos:h0,acos:Lm,atan2:f0,sqrt:u0,min:ys,max:Nl,floor:Ff}=Math,Js=n=>n-Ff(n),a0=n=>ys(1,Nl(0,n)),Nf=[{x:.413,y:.751,w:.349,h:.59,from:.091,arc:1.667,heel:.167},{x:.739,y:.747,w:.353,h:.62,from:.109,arc:1.723,heel:.152}],kf=.9;function l0(n,e,t){let i=(t.x-n)/t.w,s=(t.y-e)/t.h,r=i*i+s*s,o=(f0(s,i)-t.from)/t.arc;return o<0||o>1||r>1||r<t.heel**2?-1:kf*.5*Lm(1-2*o)/Tr}function c0(n,e){return n<0?1:ys(Js(e-n),Js(e-kf+n))}var Ul,xa;function Dm(){let n=942312,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;Ul=Array.from({length:1030},()=>{let i=e(),s=e()*.755,r=.0011+.0048*e()**3,o=.5+u0(ys(1,Um(i,s)));return{x:i,y:s,r:r*o,q:e(),start:e()*.87,drift:e(),tile:Ff(e()*4),a:l0(i,s,Nf[0]),b:l0(i,s,Nf[1])}}),xa=document.createElement("canvas"),xa.width=160,xa.height=64;let t=xa.getContext("2d");for(let i=0;i<4;i++){t.save(),t.translate(20+i*40,28),t.rotate([.17,-.21,.04,.34][i]),t.scale([.91,.96,.81,.82][i],[1.04,.94,1.22,1.53][i]);let s=t.createLinearGradient(0,-16,0,16);for(let[r,o]of[[0,"#051525d8"],[.49,"#0f2c491a"],[.75,"#91d1ff56"],[.96,"#dbf7fff5"],[1,"#5da8ee88"]])s.addColorStop(r,o);t.beginPath(),t.arc(0,0,15,0,Tr*2),t.fillStyle=s,t.fill(),t.strokeStyle="#152736b5",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(0,0,12,.32,1.91),t.lineWidth=3.4,t.strokeStyle="#dbf6ffcf",t.stroke(),t.beginPath(),t.ellipse(-5,-9,5,2.8,-.35,0,Tr*2),t.ellipse(9,-4,1.7,1.9,0,0,Tr*2),t.fillStyle="#ffffffed",t.fill(),t.restore()}}function Um(n,e){return Math.abs(n-.49)*1.35+Math.abs(e-.45)*.3}function Nm(n,e,t,i,s,r){let{x:o,y:a,w:l,h,from:u,arc:c,heel:d}=i,p=u+s*c,g=-l*e*h0(p),v=-h*t*Pm(p),m=ys(t,e*.6)*.001,f=u0(g*g+v*v);n.save(),n.translate(o*e,a*t),n.rotate(f0(v,g));function M(S,y,N){n.beginPath();for(let F=0;F<S.length;F+=2)n[F?"lineTo":"moveTo"](S[F]*f,S[F+1]*m);n.strokeStyle=N,n.lineWidth=Nl(.45,y*m),n.stroke()}n.lineCap="round",n.lineJoin="round",M([d,0,.35,.95,.62,1.25,.86,.85,1,0],9,"#03162850"),M([d,0,.35,.95,.62,1.25,.86,.85,1,0],5.6,"#030811"),M([d,2.1,.36,3,.62,3.1,.86,2.8,1,1.8],1.55,r?"#abc5d4":"#567082"),M([.27,2,.37,6,.6,8,.8,5,.89,1.5],4,"#070e16"),M([.29,3,.39,7.3,.6,9.4,.8,6.3,.89,2.5],1.2,r?"#8995a1":"#47576a"),M([0,0,.13,-14.5,.45,-14,.555,1.2],10,"#06090d"),M([.015,2,.13,-11,.452,-10.7,.555,4],2.2,r?"#738291":"#354258"),M([0,0,.09,-10.5],15,"#101522"),M([.505,2,.602,2],15,"#070c14"),M([.51,6.9,.59,6.9],2.4,r?"#6d7380":"#344255"),M([.555,2,.559,2],5.7,"#434857"),n.restore()}function Fl(n,e,t,i,s,r,o=!0){if(!(e>0&&t>0))return;let a=Number.isFinite(s)?s:0,l=i?.speed||0;n.save(),n.lineWidth=Nl(.65,ys(e/100,t/51)*.075),n.strokeStyle=o?r?"#ddf1ff46":"#b7daf635":"rgba(192,225,255,.28)",n.beginPath();for(let h=0;h<(o?104:156);h++){let u=Js(h*.48747),c=Js(h*.614087),d=Js(c+a*(.45+u*.45)),p=Js(h*.72743+(1-d)*.077),g=t*(.006+u*.022);n.moveTo(p*e,d*t),n.lineTo(p*e-g*.15+(p-.5)*l*.11,d*t+g+(d-.43)*l*.094)}if(n.stroke(),o){Ul||Dm();let h=Js(a*.815),u=.5-.5*h0(2*Tr*ys(1,h/kf)),c=ys(e*.69,t),d=ys(Ul.length,Ff(390+e*t*.001));for(let p=0;p<d;p++){let g=Ul[p],v=ys(c0(g.a,h),c0(g.b,h)),m=g.a<0&&g.b<0,f=m?Js(g.start+a*(.19+.11*g.drift)):v-g.start;if(f<=0)continue;let M=a0(f*12)*(m?a0((1-f)*8):1),S=g.r*c*(1+f*.28);if(S<.41)continue;let y=m?(g.drift-.56)*f*f*t*.068:0,N=g.x*e-y*.09,F=g.y*t-y;n.globalAlpha=(r?.79:.72)*M*(.53+.47*g.q),n.drawImage(xa,g.tile*40,0,40,64,N-S*1.25,F-S*1.75,S*2.5,S*4)}n.globalAlpha=1;for(let p of Nf)n.strokeStyle=r?"#d3ecff29":"#acd5f621",n.lineWidth=Nl(.5,c*.0015),n.beginPath(),n.ellipse(p.x*e,p.y*t,p.w*e,p.h*t,0,Tr+p.from,Tr+p.from+p.arc),n.stroke(),Nm(n,e,t,p,u,r)}n.restore()}var{sin:va,cos:Of,PI:xn,min:Bl,max:p0,ceil:kl}=Math,Fm=["#ff5843","#48d8e7","#f79547","#f6c749","#819fff","#fdb568","#ff8844","#65a9ff","#37d8c0","#bdde51"],dt="#04080e",_s="#111926",Hi="#828e98";function Bf(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Ot(n,e,t,i,s,...r){let o=n.createLinearGradient(e,t,i,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function qn(n,e,t){n.fillStyle=t,n.fill(new Path2D(e))}function _t(n,e,t,i,s,r,o){n.fillStyle=o,n.beginPath(),n.roundRect(e,t,i,s,r),n.fill()}function It(n,e,t,i,s,r=0,o=0,a=2*xn){n.beginPath(),n.arc(e,t,i,o,a),r?(n.lineWidth=r,n.strokeStyle=s,n.stroke()):(n.fillStyle=s,n.fill())}function li(n,e,t,i,s,r){n.font="bold "+s+"px Race, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle=r,n.fillText(e,t,i)}var Ol;function zf(n,e,t,i,s,r){if(!Ol){Ol=Bf(128,128);let o=Ol.getContext("2d"),a=o.createImageData(128,128),l=a.data,h=281;for(let u=0;u<l.length;u+=4){h=Math.imul(1664525,h)+1013904223>>>0;let c=h>>>31;l[u]=c?206:0,l[u+1]=c?216:2,l[u+2]=c?238:7,l[u+3]=(h>>>16&255)*(c?.112:.258)}o.putImageData(a,0,0)}n.save(),n.globalAlpha=Bl(.96,r/(i*s)*12),n.fillStyle=n.createPattern(Ol,"repeat"),n.fillRect(e,t,i,s),n.restore()}function d0(n,e,t,i){n.save(),n.translate(e,t);let s=Ot(n,0,-57,0,57,"#b5bec8","#464f5c",dt,Hi);i?(It(n,0,0,58,dt),It(n,0,0,54,s,6),It(n,0,0,47,"#333c4a",4),It(n,0,0,44,dt),n.clip(),n.rotate(-.26)):(_t(n,-78,-42,156,84,10,s),_t(n,-76,-39,152,78,8,dt),n.clip());for(let r=-3;r<=3;r++)_t(n,-76,r*12-2,152,7,2,Ot(n,0,r*12-2,0,r*12+5,"#515965","#191e23",dt));_t(n,-14,-6,28,12,3,dt),_t(n,-13,-4,26,6,1,Ot(n,0,-4,0,2,"#d3dae6","#3c3e41")),n.restore()}function km(n,e,t,i,s){let r=i?"#e8e6df":"#fff6dc";It(n,0,0,101,dt),It(n,0,0,99,Ot(n,0,-100,0,100,Hi,dt,"#414857"),3),It(n,0,0,93,Ot(n,0,-95,0,95,"#182635",dt)),It(n,0,0,92,e+"80",2);let o=t?9:12;for(let a=0;a<=o*5;a++){let l=(.767+1.466*a/(o*5))*xn,h=a%5===0,u=t&&a>=35?"#ff473e":s?e:r;h&&li(n,t?a/5:a*4,65*Of(l),65*va(l),t?17:14,u),n.save(),n.rotate(l),n.fillStyle=u,n.fillRect(h?76:83,-1.4,h?13:6,h?3.6:1.85),n.restore()}t&&It(n,0,0,81,"#f33b2c6b",14,1.906*xn,2.23*xn),t?li(n,"\xD7 1 000",0,44,13,r):li(n,"km/h",0,44,14,r)}function Om(n,e,t,i){let s=Ot(n,-70,4,90,-7,"#293447","#77838d","#1f2733","#444d5b","#a2adb8"),r=e?"#647183":"#384453",o=e?"#242a31":"#111721";n.save(),n.lineCap="round";for(let l of[-.12,xn+.12,xn*.5])n.save(),n.rotate(l),qn(n,"M30 -56 L252 -27 L259 14 L140 25 L57 69 Z",dt),qn(n,"M57 -46 L235 -26 L245 6 L148 17 L57 53 Z",s),_t(n,112,-15,86,20,9,dt),_t(n,113,-13,83,13,7,"#141b24"),qn(n,"M235 -88 Q228 -28 194 -20 L198 15 Q232 27 236 58 L277 49 L280 -70 Z",o),n.restore();let a=278;for(let l=0;l<16;l++){let h=l/15,u=h*22;It(n,0,0,a-u*.11,Ot(n,0,-306,0,60,o,r,o,"#101721","#07080b"),57-l*3.5)}It(n,0,0,306,e?"#a6b2be":"#657181",2.2,1.08*xn,1.93*xn),It(n,0,0,302,dt,4,.86*xn,2.1*xn),It(n,0,0,284,e?"#536172":"#293746",16,1.18*xn,1.82*xn),It(n,0,0,254,dt,9),n.setLineDash([5.2,6.2]),It(n,0,0,255,t+"ba",3.1),n.setLineDash([]),n.save(),n.beginPath(),n.arc(0,0,299,0,xn*2),n.arc(0,0,258,0,xn*2,!0),n.clip(),zf(n,-300,-300,600,600,24500),n.restore();for(let l of[1.2,1.8,.2,.8])n.save(),n.rotate(l*xn),_t(n,249,-3,56,6,2,dt),_t(n,252,3,50,1,0,Hi),n.restore();i!==5&&(_t(n,-16,-308,32,59,4,dt),_t(n,-12,-307,24,56,3,Ot(n,0,-306,0,-252,t,"#fff4de",t,"#431924"))),It(n,0,0,97,dt),It(n,0,0,88,s),It(n,0,0,84,dt),It(n,0,0,78,Ot(n,0,-78,0,78,r,o,dt));for(let l=0;l<6;l++){let h=xn/3*(l+.5);It(n,64*Of(h),64*va(h),5,dt),It(n,64*Of(h),64*va(h)-1,3,Hi)}It(n,0,0,49,dt),It(n,0,0,43,t,2),li(n,"NP",0,-4,37,"#eeeef0"),n.restore()}function Bm(n,e,t,i,s){let r=t?"#62707b":"#3c4654",o=t?"#343e4a":"#1c2430",a="#080a0f";_t(n,-e,959,2*e,610,0,Ot(n,0,970,0,1420,o,_s,dt,"#020205")),_t(n,-e-10,969,p0(1,e-753),235,27,dt),e>837&&(_t(n,-e-10,975,e-763,222,24,Ot(n,0,975,0,1190,o,_s)),_t(n,-839,1002,43,21,5,dt),_t(n,-838,1004,40,10,4,r),li(n,"HK    /    "+nn[s][0],-864,933,19,Hi)),_t(n,403,951,196,189,22,Ot(n,403,951,403,1150,dt,o,_s)),_t(n,417,967,165,59,9,dt);for(let l=0;l<4;l++)_t(n,423+l*39,970,35,49,5,Ot(n,0,970,0,1018,r,_s,o)),l<3&&_t(n,433+l*39,979,15,3,1,l>0?"#859299":i);_t(n,433,1037,131,8,4,dt),e>640&&(_t(n,623,878,e-578,198,34,dt),_t(n,629,884,e-567,177,31,o),_t(n,664,926,e,120,21,dt),qn(n,"M674 921 L801 921 L785 939 L675 945 Z",Ot(n,0,921,0,945,"#a7afb9","#252b35",r)),qn(n,"M597 1501 Q607 1105 689 1134 L1421 1220 L1464 1511Z",Ot(n,0,1156,0,1341,r,o,dt))),_t(n,-322,1045,675,485,72,Ot(n,0,1045,0,1446,"#020305",dt,"#10141c"));for(let l=0;l<2;l++){let h=l?192:16,u=l?1215:1224,c=l?62:117,d=l?158:99;_t(n,h,u,c,d,11,a),_t(n,h+5,u+4,c-10,d-10,9,Ot(n,h,u,h+46,u+86,"#20242e","#3b4350","#171d27"));for(let p=0;p<(l?2:4);p++)for(let g=0;g<(l?6:4);g++)It(n,h+18+p*26,u+16+g*21,6,a)}n.save(),n.translate(-553,943),n.transform(.94,-.035,-.09,1,0,0),_t(n,-188,-30,375,760,30,Ot(n,-185,0,170,0,dt,r,"#181f29",o,dt)),_t(n,-171,-9,341,725,22,Ot(n,-169,0,170,0,o,dt,"#0d1118",o)),_t(n,-160,53,317,181,14,a);for(let l=-1;l<=1;l++){let h=l*99;It(n,h,113,44,"#020407"),It(n,h,113,40,Ot(n,0,74,0,158,Hi,o,dt)),It(n,h,113,32,dt),l===-1?(It(n,h,113,44,"#5799e4",3,.77*xn,1.5*xn),It(n,h,113,44,"#e96350",3,1.5*xn,2.2*xn)):It(n,h,113,44,"#828893",2,.77*xn,2.22*xn),n.save(),n.translate(h,113),n.rotate(l*.31-.28),_t(n,-3,-31,6,15,2,i),n.restore(),li(n,["TEMP","FAN","MODE"][l+1],h,122,13,"#a1a7ae")}for(let l=0;l<6;l++)_t(n,-147+l*49,181,45,39,6,Ot(n,0,181,0,221,o,_s)),_t(n,-130+l*49,186,14,3,1,l===1?i:"#525c6a"),li(n,["A/C","AUTO","OFF","REAR","IN","OUT"][l],-124+l*49,205,11,"#babbbc");_t(n,-160,250,316,99,9,dt),_t(n,-145,260,290,27,3,a),_t(n,-160,374,316,311,32,Ot(n,-190,0,171,0,r,_s,o,r)),_t(n,-150,382,296,290,25,dt),It(n,-15,527,100,o),It(n,-15,527,94,dt);for(let l=0;l<8;l++)n.save(),n.translate(-15,527),n.rotate(l*xn/4),qn(n,"M0 -89 L5 -8 L32 -13Z",o),n.restore();_t(n,-36,347,44,186,14,Ot(n,-41,0,1,0,dt,r,Hi,dt)),It(n,-14,349,65,dt),It(n,-14,348,61,Ot(n,0,284,0,414,Hi,o,dt)),It(n,-14,343,52,dt),It(n,-14,343,50,Ot(n,0,291,0,401,r,o,dt)),It(n,-14,343,40,i,2),li(n,"P",-14,342,40,"#f0f4f7"),n.restore()}function zm(n,e,t,i,s,r,o){let a=Bl(2,1850/n,1080/e),l=kl(n*a),h=kl(e*a),u=Bf(l,h),c=u.getContext("2d"),d=r?1.057:1,p=l/h*500/d,g=o?"#"+o.accent.toString(16).padStart(6,"0"):Fm[t],v=i?"#6b7581":"#313c4c",m=i?"#363e48":"#1c2534",f=i?"#191f28":"#0b101b",M=[0,1,4,6,8].includes(t),S=[2,5,7].includes(t);c.translate(l/2,0),c.scale(h*d/1e3,h*d/1e3),r&&c.translate(0,-502);for(let R of[-1,1]){c.save(),c.scale(R,1);let P=p*(R>0?.91:1.08),L=p*(R>0?.83:1),T=P-Bl(p*.326,285);qn(c,"M"+(T-18)+" 0 Q"+(P-90)+" 394 "+L+" 738 L"+(p+8)+" 792 L"+(p+6)+" 0Z",dt),qn(c,"M"+T+" 0 Q"+(P-78)+" 394 "+(L+10)+" 738 L"+(p+6)+" 792 L"+(p+6)+" 0Z",Ot(c,T,180,P,100,m,f,dt)),R>0&&(qn(c,"M"+(T+111)+" 0 L"+(p+12)+" 27 L"+(p+10)+" 705 L"+(L+46)+" 575 Q"+(P+21)+" 341 "+(T+111)+" 0Z","#111b28"),qn(c,"M"+(T+142)+" 0 L"+(p+12)+" 27 L"+(p+10)+" 633 L"+(L+69)+" 544 Q"+(P+39)+" 311 "+(T+142)+" 0Z","#25303b")),c.restore()}_t(c,-p,0,2*p,70,0,Ot(c,0,0,0,70,"#080c18ab","#10162200"));let y="#"+(s>>>0).toString(16).padStart(6,"0");qn(c,"M"+-p+" 693 Q-330 633 "+p+" 693 L"+p+" 760 L"+-p+" 760 Z",Ot(c,0,656,0,715,y,dt));let N="M"+-p+" 709 Q0 637 "+p+" 708 L"+p+" 1030 L"+-p+" 1030 Z";qn(c,N,Ot(c,0,690,0,1e3,v,m,f,dt)),c.save(),c.clip(new Path2D(N)),zf(c,-p,666,p*2,301,12e3),_t(c,-p,841,p*2,31,4,Ot(c,0,841,0,872,dt,m,f)),_t(c,-p,863,p*2,3,1,g+"7a"),c.restore(),r&&Bm(c,p,i,g,t),c.save(),c.translate(-542,724),c.transform(.94,-.035,-.09,1,0,0),_t(c,-188,-18,373,402,32,Ot(c,-188,0,185,0,dt,v,f,m,dt)),_t(c,-177,-12,353,396,30,Ot(c,0,0,0,251,m,dt)),_t(c,-164,2,328,383,25,f);for(let R of[-1,1])d0(c,R*(M?78:81),65,M);_t(c,-134,139,268,75,6,dt),_t(c,-94,149,188,49,3,"#06131b");for(let R of[-1,1]){It(c,114*R,173,16,Hi),It(c,114*R,174,14,_s),It(c,114*R,165,2,g);for(let P=0;P<3;P++)_t(c,R*109-12,220+P*17,24,12,2,m),_t(c,R*109-5,224+P*17,10,2,1,g)}li(c,"NIGHT PASS",-21,171,20,g),li(c,nn[t][0],55,171,20,"#d2efff"),_t(c,-92,227,184,65,8,dt);for(let R=0;R<10;R++)_t(c,-81+17*R,258-16*va(R*.8),12,27+16*va(R*.8),1,g+"91");c.restore(),d0(c,468,826,M);let F="M-410 897 Q-360 690 -236 664 Q-10 623 236 664 Q360 690 410 897 L420 1100 L-420 1100 Z";if(qn(c,F,Ot(c,0,637,0,860,v,f,dt)),c.save(),c.clip(new Path2D(F)),zf(c,-409,640,818,233,5900),c.restore(),c.save(),c.translate(0,13),c.scale(.97,1),c.lineWidth=2.3,c.setLineDash([6,5]),c.strokeStyle=g+"8b",c.stroke(new Path2D(F)),c.restore(),qn(c,"M-370 945 Q-300 660 0 671 Q300 660 370 945 L380 1100 L-380 1100Z",Ot(c,0,666,0,999,dt,"#040711","#151b26")),r){qn(c,"M-420 917 Q-347 1025 -261 1025 L261 1025 Q336 1016 420 917 L420 1103 L-420 1103 Z",Ot(c,0,1e3,0,1103,dt,m,f)),_t(c,-386,1062,784,48,13,Ot(c,0,1062,0,1110,f,m,dt)),_t(c,-110,1010,220,152,48,Ot(c,-110,0,105,0,dt,m,f,_s,dt));for(let R of[-1,1]){c.save(),c.scale(R,1),qn(c,"M75 1027 L338 997 L329 972 L75 987 Z",Ot(c,0,973,0,1027,m,dt)),_t(c,279,956,109,55,18,Ot(c,0,956,0,1010,v,m,dt));for(let P of[306,337,344,351])_t(c,P,958,4,52,1,dt);c.restore()}It(c,347,1053,34,dt),It(c,347,1053,30,Ot(c,0,1024,0,1084,Hi,dt,m)),It(c,347,1053,25,S?_s:"#ad2821"),li(c,S?"KEY":"START",347,1054,13,"#fdfcf2")}for(let R of[-1,1])c.save(),c.translate(R*132,877),km(c,g,R<0,i,S),c.restore();_t(c,-43,789,86,116,9,dt),_t(c,-39,795,78,103,4,"#122335"),li(c,"km/h",0,855,14,"#b4c6d3");let C=Bf(kl(h*.67),kl(h*.67)),U=C.getContext("2d");return U.translate(C.width*.5,C.height*.5),U.scale(C.width/670,C.height/670),Om(U,i,g,t),{panel:u,rim:C,accent:g,scale:d}}var es=null;function Vf(n,e,t,i,s,r,o,a=0,l=0,h=!1){if(!(e>0&&t>0))return;let u=fo(s),c=u?.trim??s?.paint??nn[i][3];(!es||es.W!==e||es.H!==t||es.id!==i||es.paint!==c||es.day!==o||es.showroom!==h||es.theme!==u)&&(es={W:e,H:t,id:i,paint:c,day:o,showroom:h,theme:u,...zm(e,t,i,o,c,h,u)});let{panel:d,rim:p,accent:g,scale:v}=es;n.save(),n.drawImage(d,0,0,e,t),n.translate(e*.5,0),n.scale(t*.001*v,t*.001*v),h&&n.translate(0,-502);for(let m of[-1,1]){let f=m<0?r.rpm/9e3:r.speed/240;n.save(),n.translate(m*132,877),n.rotate((.767+1.466*p0(0,Bl(1,f)))*xn),qn(n,"M-14 -4 L87 -1 L87 1 L-14 4Z","#ff452c"),It(n,0,0,10,Hi),It(n,0,0,7,dt),n.restore()}for(let m=0;m<11;m++){let f=r.rpm>(m+1)*690;_t(n,m*14-75,752,10,6,2,f?m>8?"#ff3e16":g:"#283544")}li(n,String(Math.round(r.speed)),0,824,44,"#f5fcff"),li(n,h?"P":"D"+r.gear,0,880,28,g),n.translate(0,994),n.rotate((r.steer||0)*1.1),n.drawImage(p,-335,-335,670,670),n.restore()}var m0=`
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
`;/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gc="174";var z0=0,wu=1,V0=2;var Tu=1,G0=2,as=3,Cs=0,ii=1,En=2,Us=0,Lr=1,hi=2,Au=3,Eu=4,H0=5,ir=100,W0=101,q0=102,X0=103,Y0=104,Z0=200,J0=201,$0=202,K0=203,fc=204,uc=205,j0=206,Q0=207,ep=208,tp=209,np=210,ip=211,sp=212,rp=213,op=214,Hc=0,Wc=1,qc=2,Dr=3,Xc=4,Yc=5,Zc=6,Jc=7,$c=0,ap=1,lp=2,Ns=0,cp=1,hp=2,fp=3,up=4,dp=5,pp=6,mp=7;var Cu=300,Vr=301,Gr=302,Kc=303,jc=304,$a=306,Rs=1e3,is=1001,Uo=1002,Ei=1003,gp=1004;var Ka=1005;var $n=1006,Qc=1007;var ar=1008;var ls=1009,Ru=1010,Iu=1011,Ho=1012,eh=1013,lr=1014,cs=1015,Wo=1016,th=1017,nh=1018,Hr=1020,Pu=35902,Lu=1021,Du=1022,Pi=1023,Uu=1024,Nu=1025,Pr=1026,Ur=1027,Fu=1028,ih=1029,ku=1030,sh=1031;var rh=1033,ja=33776,Qa=33777,el=33778,tl=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,fh=37492,uh=37496,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,vh=37813,yh=37814,_h=37815,bh=37816,Mh=37817,Sh=37818,wh=37819,Th=37820,Ah=37821,nl=36492,Eh=36494,Ch=36495,Ou=36283,Rh=36284,Ih=36285,Ph=36286;var Ca=2300,dc=2301,hc=2302,mu=2400,gu=2401,xu=2402;var xp=3200,vp=3201;var Bu=0,yp=1,Li="",$t="srgb",Nr="srgb-linear",Ra="linear",sn="srgb";var Ir=7680;var vu=519,_p=512,bp=513,Mp=514,zu=515,Sp=516,wp=517,Tp=518,Ap=519,pc=35044,Lh=35048;var Vu="300 es",ss=2e3,Ia=2001;var Is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gf=Math.PI/180,mc=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Vm(n,e){return(n%e+e)%e}function Hf(n,e,t){return(1-t)*n+t*e}function ns(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],M=s[1],S=s[4],y=s[7],N=s[2],F=s[5],C=s[8];return r[0]=o*v+a*M+l*N,r[3]=o*m+a*S+l*F,r[6]=o*f+a*y+l*C,r[1]=h*v+u*M+c*N,r[4]=h*m+u*S+c*F,r[7]=h*f+u*y+c*C,r[2]=d*v+p*M+g*N,r[5]=d*m+p*S+g*F,r[8]=d*f+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-i*r*u+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],c=u*o-a*h,d=a*l-u*r,p=h*r-o*l,g=t*c+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=c*v,e[1]=(s*h-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-h*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wf.makeScale(e,t)),this}rotate(e){return this.premultiply(Wf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wf=new Pt;function Gu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){let n=No("canvas");return n.style.display="block",n}var g0={};function cr(n){n in g0||(g0[n]=!0,console.warn(n))}function Cp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Rp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ip(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var x0=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),v0=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===sn&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===sn&&(s.r=Do(s.r),s.g=Do(s.g),s.b=Do(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?Ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:e,whitePoint:i,transfer:Ra,toXYZ:x0,fromXYZ:v0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:sn,toXYZ:x0,fromXYZ:v0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}var Yt=Gm();function Es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xo,gc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xo===void 0&&(xo=No("canvas")),xo.width=e.width,xo.height=e.height;let i=xo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Es(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Es(t[i]/255)*255):t[i]=Es(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,Fo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qf(s[o].image)):r.push(qf(s[o]))}else r=qf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function qf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,ni=class n extends Is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=is,s=is,r=$n,o=ar,a=Pi,l=ls,h=n.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=nr(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Cu;ni.DEFAULT_ANISOTROPY=1;var Sn=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],u=l[4],c=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(c-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(c+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(h+1)/2,y=(p+1)/2,N=(f+1)/2,F=(u+d)/4,C=(c+v)/4,U=(g+m)/4;return S>y&&S>N?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=F/i,r=C/i):y>N?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=F/s,r=U/s):N<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),i=C/r,s=U/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(c-v)*(c-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(c-v)/M,this.z=(d-u)/M,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends Is{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ni(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pa=class extends ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends ni{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],u=i[s+2],c=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(c!==v||l!==d||h!==p||u!==g){let m=1-a,f=l*d+h*p+u*g+c*v,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let N=Math.sqrt(S),F=Math.atan2(N,f*M);m=Math.sin(m*F)/N,a=Math.sin(a*F)/N}let y=a*M;if(l=l*m+d*y,h=h*m+p*y,u=u*m+g*y,c=c*m+v*y,m===1-a){let N=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=N,h*=N,u*=N,c*=N}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],u=i[s+3],c=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*c+l*p-h*d,e[t+1]=l*g+u*d+h*c-a*p,e[t+2]=h*g+u*p+a*d-l*c,e[t+3]=u*g-a*c-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),u=a(s/2),c=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*c+h*p*g,this._y=h*p*c-d*u*g,this._z=h*u*g+d*p*c,this._w=h*u*c-d*p*g;break;case"YXZ":this._x=d*u*c+h*p*g,this._y=h*p*c-d*u*g,this._z=h*u*g-d*p*c,this._w=h*u*c+d*p*g;break;case"ZXY":this._x=d*u*c-h*p*g,this._y=h*p*c+d*u*g,this._z=h*u*g+d*p*c,this._w=h*u*c-d*p*g;break;case"ZYX":this._x=d*u*c-h*p*g,this._y=h*p*c+d*u*g,this._z=h*u*g-d*p*c,this._w=h*u*c+d*p*g;break;case"YZX":this._x=d*u*c+h*p*g,this._y=h*p*c+d*u*g,this._z=h*u*g-d*p*c,this._w=h*u*c-d*p*g;break;case"XZY":this._x=d*u*c-h*p*g,this._y=h*p*c-d*u*g,this._z=h*u*g+d*p*c,this._w=h*u*c+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+a+c;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(i>a&&i>c){let p=2*Math.sqrt(1+i-a-c);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>c){let p=2*Math.sqrt(1+a-i-c);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+c-i-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+o*a+s*h-r*l,this._y=s*u+o*l+r*a-i*h,this._z=r*u+o*h+i*l-s*a,this._w=o*u-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,a),c=Math.sin((1-t)*u)/h,d=Math.sin(t*u)/h;return this._w=o*c+this._w*d,this._x=i*c+this._x*d,this._y=s*c+this._y*d,this._z=r*c+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ve=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(y0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(y0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),u=2*(a*t-r*s),c=2*(r*i-o*t);return this.x=t+l*h+o*c-a*u,this.y=i+l*u+a*h-r*c,this.z=s+l*c+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xf.copy(this).projectOnVector(e),this.sub(Xf)}reflect(e){return this.sub(Xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xf=new ve,y0=new Ps,sr=class{constructor(e=new ve(1/0,1/0,1/0),t=new ve(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(e.matrixWorld),this.union(zl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),Vl.subVectors(this.max,ya),vo.subVectors(e.a,ya),yo.subVectors(e.b,ya),_o.subVectors(e.c,ya),$s.subVectors(yo,vo),Ks.subVectors(_o,yo),Ar.subVectors(vo,_o);let t=[0,-$s.z,$s.y,0,-Ks.z,Ks.y,0,-Ar.z,Ar.y,$s.z,0,-$s.x,Ks.z,0,-Ks.x,Ar.z,0,-Ar.x,-$s.y,$s.x,0,-Ks.y,Ks.x,0,-Ar.y,Ar.x,0];return!Yf(t,vo,yo,_o,Vl)||(t=[1,0,0,0,1,0,0,0,1],!Yf(t,vo,yo,_o,Vl))?!1:(Gl.crossVectors($s,Ks),t=[Gl.x,Gl.y,Gl.z],Yf(t,vo,yo,_o,Vl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bs=[new ve,new ve,new ve,new ve,new ve,new ve,new ve,new ve],Wi=new ve,zl=new sr,vo=new ve,yo=new ve,_o=new ve,$s=new ve,Ks=new ve,Ar=new ve,ya=new ve,Vl=new ve,Gl=new ve,Er=new ve;function Yf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Er.fromArray(n,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=e.dot(Er),h=t.dot(Er),u=i.dot(Er);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>a)return!1}return!0}var qm=new sr,_a=new ve,Zf=new ve,Fr=class{constructor(e=new ve,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let t=_a.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(Zf)),this.expandByPoint(_a.copy(e.center).sub(Zf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ms=new ve,Jf=new ve,Hl=new ve,js=new ve,$f=new ve,Wl=new ve,Kf=new ve,La=class{constructor(e=new ve,t=new ve(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jf.copy(e).add(t).multiplyScalar(.5),Hl.copy(t).sub(e).normalize(),js.copy(this.origin).sub(Jf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hl),a=js.dot(this.direction),l=-js.dot(Hl),h=js.lengthSq(),u=Math.abs(1-o*o),c,d,p,g;if(u>0)if(c=o*l-a,d=o*a-l,g=r*u,c>=0)if(d>=-g)if(d<=g){let v=1/u;c*=v,d*=v,p=c*(c+o*d+2*a)+d*(o*c+d+2*l)+h}else d=r,c=Math.max(0,-(o*d+a)),p=-c*c+d*(d+2*l)+h;else d=-r,c=Math.max(0,-(o*d+a)),p=-c*c+d*(d+2*l)+h;else d<=-g?(c=Math.max(0,-(-o*r+a)),d=c>0?-r:Math.min(Math.max(-r,-l),r),p=-c*c+d*(d+2*l)+h):d<=g?(c=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(c=Math.max(0,-(o*r+a)),d=c>0?r:Math.min(Math.max(-r,-l),r),p=-c*c+d*(d+2*l)+h);else d=o>0?-r:r,c=Math.max(0,-(o*d+a)),p=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Jf).addScaledVector(Hl,d),p}intersectSphere(e,t){Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),s=Ms.dot(Ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(a=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,s,r){$f.subVectors(t,e),Wl.subVectors(i,e),Kf.crossVectors($f,Wl);let o=this.direction.dot(Kf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;js.subVectors(this.origin,e);let l=a*this.direction.dot(Wl.crossVectors(js,Wl));if(l<0)return null;let h=a*this.direction.dot($f.cross(js));if(h<0||l+h>o)return null;let u=-a*js.dot(Kf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class n{constructor(e,t,i,s,r,o,a,l,h,u,c,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,u,c,d,p,g,v,m)}set(e,t,i,s,r,o,a,l,h,u,c,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=h,f[6]=u,f[10]=c,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/bo.setFromMatrixColumn(e,0).length(),r=1/bo.setFromMatrixColumn(e,1).length(),o=1/bo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*c,g=a*u,v=a*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=p+g*h,t[5]=d-v*h,t[9]=-a*l,t[2]=v-d*h,t[6]=g+p*h,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*c,g=h*u,v=h*c;t[0]=d+v*a,t[4]=g*a-p,t[8]=o*h,t[1]=o*c,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*c,g=h*u,v=h*c;t[0]=d-v*a,t[4]=-o*c,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*c,g=a*u,v=a*c;t[0]=l*u,t[4]=g*h-p,t[8]=d*h+v,t[1]=l*c,t[5]=v*h+d,t[9]=p*h-g,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*h,g=a*l,v=a*h;t[0]=l*u,t[4]=v-d*c,t[8]=g*c+p,t[1]=c,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=p*c+g,t[10]=d-v*c}else if(e.order==="XZY"){let d=o*l,p=o*h,g=a*l,v=a*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+v,t[5]=o*u,t[9]=p*c-g,t[2]=g*c-p,t[6]=a*u,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Ym)}lookAt(e,t,i){let s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Qs.crossVectors(i,vi),Qs.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Qs.crossVectors(i,vi)),Qs.normalize(),ql.crossVectors(vi,Qs),s[0]=Qs.x,s[4]=ql.x,s[8]=vi.x,s[1]=Qs.y,s[5]=ql.y,s[9]=vi.y,s[2]=Qs.z,s[6]=ql.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],M=i[3],S=i[7],y=i[11],N=i[15],F=s[0],C=s[4],U=s[8],R=s[12],P=s[1],L=s[5],T=s[9],D=s[13],B=s[2],X=s[6],I=s[10],Y=s[14],H=s[3],Z=s[7],J=s[11],be=s[15];return r[0]=o*F+a*P+l*B+h*H,r[4]=o*C+a*L+l*X+h*Z,r[8]=o*U+a*T+l*I+h*J,r[12]=o*R+a*D+l*Y+h*be,r[1]=u*F+c*P+d*B+p*H,r[5]=u*C+c*L+d*X+p*Z,r[9]=u*U+c*T+d*I+p*J,r[13]=u*R+c*D+d*Y+p*be,r[2]=g*F+v*P+m*B+f*H,r[6]=g*C+v*L+m*X+f*Z,r[10]=g*U+v*T+m*I+f*J,r[14]=g*R+v*D+m*Y+f*be,r[3]=M*F+S*P+y*B+N*H,r[7]=M*C+S*L+y*X+N*Z,r[11]=M*U+S*T+y*I+N*J,r[15]=M*R+S*D+y*Y+N*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*c-s*h*c-r*a*d+i*h*d+s*a*p-i*l*p)+v*(+t*l*p-t*h*d+r*o*d-s*o*p+s*h*u-r*l*u)+m*(+t*h*c-t*a*p-r*o*c+i*o*p+r*a*u-i*h*u)+f*(-s*a*u-t*l*c+t*a*d+s*o*c-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],M=c*m*h-v*d*h+v*l*p-a*m*p-c*l*f+a*d*f,S=g*d*h-u*m*h-g*l*p+o*m*p+u*l*f-o*d*f,y=u*v*h-g*c*h+g*a*p-o*v*p-u*a*f+o*c*f,N=g*c*l-u*v*l-g*a*d+o*v*d+u*a*m-o*c*m,F=t*M+i*S+s*y+r*N;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/F;return e[0]=M*C,e[1]=(v*d*r-c*m*r-v*s*p+i*m*p+c*s*f-i*d*f)*C,e[2]=(a*m*r-v*l*r+v*s*h-i*m*h-a*s*f+i*l*f)*C,e[3]=(c*l*r-a*d*r-c*s*h+i*d*h+a*s*p-i*l*p)*C,e[4]=S*C,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*C,e[6]=(g*l*r-o*m*r-g*s*h+t*m*h+o*s*f-t*l*f)*C,e[7]=(o*d*r-u*l*r+u*s*h-t*d*h-o*s*p+t*l*p)*C,e[8]=y*C,e[9]=(g*c*r-u*v*r-g*i*p+t*v*p+u*i*f-t*c*f)*C,e[10]=(o*v*r-g*a*r+g*i*h-t*v*h-o*i*f+t*a*f)*C,e[11]=(u*a*r-o*c*r-u*i*h+t*c*h+o*i*p-t*a*p)*C,e[12]=N*C,e[13]=(u*v*s-g*c*s+g*i*d-t*v*d-u*i*m+t*c*m)*C,e[14]=(g*a*s-o*v*s-g*i*l+t*v*l+o*i*m-t*a*m)*C,e[15]=(o*c*s-u*a*s+u*i*l-t*c*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,u=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,u*a+i,u*l-s*o,0,h*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,u=o+o,c=a+a,d=r*h,p=r*u,g=r*c,v=o*u,m=o*c,f=a*c,M=l*h,S=l*u,y=l*c,N=i.x,F=i.y,C=i.z;return s[0]=(1-(v+f))*N,s[1]=(p+y)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(p-y)*F,s[5]=(1-(d+f))*F,s[6]=(m+M)*F,s[7]=0,s[8]=(g+S)*C,s[9]=(m-M)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=bo.set(s[0],s[1],s[2]).length(),o=bo.set(s[4],s[5],s[6]).length(),a=bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qi.copy(this);let h=1/r,u=1/o,c=1/a;return qi.elements[0]*=h,qi.elements[1]*=h,qi.elements[2]*=h,qi.elements[4]*=u,qi.elements[5]*=u,qi.elements[6]*=u,qi.elements[8]*=c,qi.elements[9]*=c,qi.elements[10]*=c,t.setFromRotationMatrix(qi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ss){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),c=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(a===ss)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ia)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ss){let l=this.elements,h=1/(t-e),u=1/(i-s),c=1/(o-r),d=(t+e)*h,p=(i+s)*u,g,v;if(a===ss)g=(o+r)*c,v=-2*c;else if(a===Ia)g=r*c,v=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},bo=new ve,qi=new pn,Xm=new ve(0,0,0),Ym=new ve(1,1,1),Qs=new ve,ql=new ve,vi=new ve,_0=new pn,b0=new Ps,Yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],u=s[9],c=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return b0.setFromEuler(this),this.setFromQuaternion(b0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,M0=new ve,Mo=new Ps,Ss=new pn,Xl=new ve,ba=new ve,Jm=new ve,$m=new Ps,S0=new ve(1,0,0),w0=new ve(0,1,0),T0=new ve(0,0,1),A0={type:"added"},Km={type:"removed"},So={type:"childadded",child:null},jf={type:"childremoved",child:null},Wn=class n extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ve,t=new Yi,i=new Ps,s=new ve(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pn},normalMatrix:{value:new Pt}}),this.matrix=new pn,this.matrixWorld=new pn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(S0,e)}rotateY(e){return this.rotateOnAxis(w0,e)}rotateZ(e){return this.rotateOnAxis(T0,e)}translateOnAxis(e,t){return M0.copy(e).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(S0,e)}translateY(e){return this.translateOnAxis(w0,e)}translateZ(e){return this.translateOnAxis(T0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xl.copy(e):Xl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(ba,Xl,this.up):Ss.lookAt(Xl,ba,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(Ss),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(A0),So.child=e,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Km),jf.child=e,this.dispatchEvent(jf),jf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(A0),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),u=o(e.images),c=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Wn.DEFAULT_UP=new ve(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new ve,ws=new ve,Qf=new ve,Ts=new ve,wo=new ve,To=new ve,E0=new ve,eu=new ve,tu=new ve,nu=new ve,iu=new Sn,su=new Sn,ru=new Sn,As=class n{constructor(e=new ve,t=new ve,i=new ve){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Xi.subVectors(e,t),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Xi.subVectors(s,t),ws.subVectors(i,t),Qf.subVectors(e,t);let o=Xi.dot(Xi),a=Xi.dot(ws),l=Xi.dot(Qf),h=ws.dot(ws),u=ws.dot(Qf),c=o*h-a*a;if(c===0)return r.set(0,0,0),null;let d=1/c,p=(h*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(o,Ts.y),l.addScaledVector(a,Ts.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,i),ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(iu,r.x),o.addScaledVector(su,r.y),o.addScaledVector(ru,r.z),o}static isFrontFacing(e,t,i,s){return Xi.subVectors(i,t),ws.subVectors(e,t),Xi.cross(ws).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Xi.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,i),To.subVectors(r,i),eu.subVectors(e,i);let l=wo.dot(eu),h=To.dot(eu);if(l<=0&&h<=0)return t.copy(i);tu.subVectors(e,s);let u=wo.dot(tu),c=To.dot(tu);if(u>=0&&c<=u)return t.copy(s);let d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(wo,o);nu.subVectors(e,r);let p=wo.dot(nu),g=To.dot(nu);if(g>=0&&p<=g)return t.copy(r);let v=p*h-l*g;if(v<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(To,a);let m=u*g-p*c;if(m<=0&&c-u>=0&&p-g>=0)return E0.subVectors(r,s),a=(c-u)/(c-u+(p-g)),t.copy(s).addScaledVector(E0,a);let f=1/(m+v+d);return o=v*f,a=d*f,t.copy(i).addScaledVector(wo,o).addScaledVector(To,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function ou(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Yt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Yt.workingColorSpace){if(e=Vm(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ou(o,r,e+1/3),this.g=ou(o,r,e),this.b=ou(o,r,e-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(e,t=$t){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let i=Pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Yt.fromWorkingColorSpace(Jn.copy(this),e),Math.round(Vt(Jn.r*255,0,255))*65536+Math.round(Vt(Jn.g*255,0,255))*256+Math.round(Vt(Jn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,u=(a+o)/2;if(a===o)l=0,h=0;else{let c=o-a;switch(h=u<=.5?c/(o+a):c/(2-o-a),o){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=$t){Yt.fromWorkingColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(Yl);let i=Hf(er.h,Yl.h,t),s=Hf(er.s,Yl.s,t),r=Hf(er.l,Yl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new Ut;Ut.NAMES=Pp;var jm=0,rs=class extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Lr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=uc,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fc&&(i.blendSrc=this.blendSrc),this.blendDst!==uc&&(i.blendDst=this.blendDst),this.blendEquation!==ir&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cn=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ln=new ve,Zl=new pt,Qm=0,Mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pc,this.updateRanges=[],this.gpuType=cs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zl.fromBufferAttribute(this,t),Zl.applyMatrix3(e),this.setXY(t,Zl.x,Zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ns(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pc&&(e.usage=this.usage),e}};var Ua=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rt=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},e2=0,Ai=new pn,au=new Wn,Ao=new ve,yi=new sr,Ma=new sr,Hn=new ve,Zt=class n extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?Na:Ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ao).negate(),this.translate(Ao.x,Ao.y,Ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ve(-1/0,-1/0,-1/0),new ve(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Hn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Hn),Hn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Hn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ve,1/0);return}if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Hn.addVectors(yi.min,Ma.min),yi.expandByPoint(Hn),Hn.addVectors(yi.max,Ma.max),yi.expandByPoint(Hn)):(yi.expandByPoint(Ma.min),yi.expandByPoint(Ma.max))}yi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Hn.fromBufferAttribute(a,h),l&&(Ao.fromBufferAttribute(e,h),Hn.add(Ao)),s=Math.max(s,i.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<i.count;U++)a[U]=new ve,l[U]=new ve;let h=new ve,u=new ve,c=new ve,d=new pt,p=new pt,g=new pt,v=new ve,m=new ve;function f(U,R,P){h.fromBufferAttribute(i,U),u.fromBufferAttribute(i,R),c.fromBufferAttribute(i,P),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,P),u.sub(h),c.sub(h),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(c,-p.y).multiplyScalar(L),m.copy(c).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[U].add(v),a[R].add(v),a[P].add(v),l[U].add(m),l[R].add(m),l[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,R=M.length;U<R;++U){let P=M[U],L=P.start,T=P.count;for(let D=L,B=L+T;D<B;D+=3)f(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new ve,y=new ve,N=new ve,F=new ve;function C(U){N.fromBufferAttribute(s,U),F.copy(N);let R=a[U];S.copy(R),S.sub(N.multiplyScalar(N.dot(R))).normalize(),y.crossVectors(F,R);let L=y.dot(l[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,L)}for(let U=0,R=M.length;U<R;++U){let P=M[U],L=P.start,T=P.count;for(let D=L,B=L+T;D<B;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new ve,r=new ve,o=new ve,a=new ve,l=new ve,h=new ve,u=new ve,c=new ve;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),c.subVectors(s,r),u.cross(c),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),a.add(u),l.add(u),h.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),c.subVectors(s,r),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,l){let h=a.array,u=a.itemSize,c=a.normalized,d=new h.constructor(l.length*u),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let f=0;f<u;f++)d[g++]=h[p++]}return new Mn(d,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let u=0,c=h.length;u<c;u++){let d=h[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){let p=h[c];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],c=r[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},C0=new pn,Cr=new La,Jl=new Fr,R0=new ve,$l=new ve,Kl=new ve,jl=new ve,lu=new ve,Ql=new ve,I0=new ve,ec=new ve,kt=class extends Wn{constructor(e=new Zt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ql.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=a[l],c=r[l];u!==0&&(lu.fromBufferAttribute(c,e),o?Ql.addScaledVector(lu,u):Ql.addScaledVector(lu.sub(t),u))}t.add(Ql)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),Cr.copy(e.ray).recast(e.near),!(Jl.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Jl,R0)===null||Cr.origin.distanceToSquared(R0)>(e.far-e.near)**2))&&(C0.copy(r).invert(),Cr.copy(e.ray).applyMatrix4(C0),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,N=S;y<N;y+=3){let F=a.getX(y),C=a.getX(y+1),U=a.getX(y+2);s=tc(this,f,e,i,h,u,c,F,C,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let M=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=tc(this,o,e,i,h,u,c,M,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,N=S;y<N;y+=3){let F=y,C=y+1,U=y+2;s=tc(this,f,e,i,h,u,c,F,C,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let M=m,S=m+1,y=m+2;s=tc(this,o,e,i,h,u,c,M,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function t2(n,e,t,i,s,r,o,a){let l;if(e.side===ii?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Cs,a),l===null)return null;ec.copy(a),ec.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(ec);return h<t.near||h>t.far?null:{distance:h,point:ec.clone(),object:n}}function tc(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,$l),n.getVertexPosition(l,Kl),n.getVertexPosition(h,jl);let u=t2(n,e,t,i,$l,Kl,jl,I0);if(u){let c=new ve;As.getBarycoord(I0,$l,Kl,jl,c),s&&(u.uv=As.getInterpolatedAttribute(s,a,l,h,c,new pt)),r&&(u.uv1=As.getInterpolatedAttribute(r,a,l,h,c,new pt)),o&&(u.normal=As.getInterpolatedAttribute(o,a,l,h,c,new ve),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new ve,materialIndex:0};As.getNormal($l,Kl,jl,d.normal),u.face=d,u.barycoord=c}return u}var Ci=class n extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],u=[],c=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(c,2));function g(v,m,f,M,S,y,N,F,C,U,R){let P=y/C,L=N/U,T=y/2,D=N/2,B=F/2,X=C+1,I=U+1,Y=0,H=0,Z=new ve;for(let J=0;J<I;J++){let be=J*L-D;for(let ce=0;ce<X;ce++){let Ae=ce*P-T;Z[v]=Ae*M,Z[m]=be*S,Z[f]=B,h.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[f]=F>0?1:-1,u.push(Z.x,Z.y,Z.z),c.push(ce/C),c.push(1-J/U),Y+=1}}for(let J=0;J<U;J++)for(let be=0;be<C;be++){let ce=d+be+X*J,Ae=d+be+X*(J+1),Q=d+(be+1)+X*(J+1),te=d+(be+1)+X*J;l.push(ce,Ae,te),l.push(Ae,Q,te),H+=6}a.addGroup(p,H,R),p+=H,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=Wr(n[t]);for(let s in i)e[s]=i[s]}return e}function n2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}var Dh={clone:Wr,merge:Kn},i2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i2,this.fragmentShader=s2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=n2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Fa=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pn,this.projectionMatrix=new pn,this.projectionMatrixInverse=new pn,this.coordinateSystem=ss}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=new ve,P0=new pt,L0=new pt,Fn=class extends Fa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Gf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,P0,L0),t.subVectors(L0,P0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gf*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eo=-90,Co=1,yc=class extends Wn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Eo,Co,e,t);s.layers=this.layers,this.add(s);let r=new Fn(Eo,Co,e,t);r.layers=this.layers,this.add(r);let o=new Fn(Eo,Co,e,t);o.layers=this.layers,this.add(o);let a=new Fn(Eo,Co,e,t);a.layers=this.layers,this.add(a);let l=new Fn(Eo,Co,e,t);l.layers=this.layers,this.add(l);let h=new Fn(Eo,Co,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===ss)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(c,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ka=class extends ni{constructor(e,t,i,s,r,o,a,l,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Vr,super(e,t,i,s,r,o,a,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Us});r.uniforms.tEquirect.value=t;let o=new kt(s,r),a=t.minFilter;return t.minFilter===ar&&(t.minFilter=$n),new yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},bn=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r2={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ve,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ve),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ve,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ve),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(h,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r2)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ls=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=pc,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=nr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ti=new ve,Oa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ns(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rn(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ns(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ns(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ns(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ns(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oo=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ro,Sa=new ve,Io=new ve,Po=new ve,Lo=new pt,wa=new pt,Lp=new pn,nc=new ve,Ta=new ve,ic=new ve,D0=new pt,cu=new pt,U0=new pt,Ba=class extends Wn{constructor(e=new Oo){if(super(),this.isSprite=!0,this.type="Sprite",Ro===void 0){Ro=new Zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bc(t,5);Ro.setIndex([0,1,2,0,2,3]),Ro.setAttribute("position",new Oa(i,3,0,!1)),Ro.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=Ro,this.material=e,this.center=new pt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),Lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Po.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Po.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;sc(nc.set(-.5,-.5,0),Po,o,Io,s,r),sc(Ta.set(.5,-.5,0),Po,o,Io,s,r),sc(ic.set(.5,.5,0),Po,o,Io,s,r),D0.set(0,0),cu.set(1,0),U0.set(1,1);let a=e.ray.intersectTriangle(nc,Ta,ic,!1,Sa);if(a===null&&(sc(Ta.set(-.5,.5,0),Po,o,Io,s,r),cu.set(0,1),a=e.ray.intersectTriangle(nc,ic,Ta,!1,Sa),a===null))return;let l=e.ray.origin.distanceTo(Sa);l<e.near||l>e.far||t.push({distance:l,point:Sa.clone(),uv:As.getInterpolation(Sa,nc,Ta,ic,D0,cu,U0,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function sc(n,e,t,i,s,r){Lo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(wa.x=r*Lo.x-s*Lo.y,wa.y=s*Lo.x+r*Lo.y):wa.copy(Lo),n.copy(e),n.x+=wa.x,n.y+=wa.y,n.applyMatrix4(Lp)}var hu=new ve,o2=new ve,a2=new Pt,ts=class{constructor(e=new ve(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hu.subVectors(i,t).cross(o2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||a2.getNormalMatrix(e),s=this.coplanarPoint(hu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new Fr,rc=new ve,Bo=class{constructor(e=new ts,t=new ts,i=new ts,s=new ts,r=new ts,o=new ts){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ss){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],u=s[5],c=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],M=s[13],S=s[14],y=s[15];if(i[0].setComponents(l-r,d-h,m-p,y-f).normalize(),i[1].setComponents(l+r,d+h,m+p,y+f).normalize(),i[2].setComponents(l+o,d+u,m+g,y+M).normalize(),i[3].setComponents(l-o,d-u,m-g,y-M).normalize(),i[4].setComponents(l-a,d-c,m-v,y-S).normalize(),t===ss)i[5].setComponents(l+a,d+c,m+v,y+S).normalize();else if(t===Ia)i[5].setComponents(a,c,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){return Rr.center.set(0,0,0),Rr.radius=.7071067811865476,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(rc.x=s.normal.x>0?e.max.x:e.min.x,rc.y=s.normal.y>0?e.max.y:e.min.y,rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mc=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},N0=new pn,yu=new La,oc=new Fr,ac=new ve,za=class extends Wn{constructor(e=new Zt,t=new Mc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(s),oc.radius+=r,e.ray.intersectsSphere(oc)===!1)return;N0.copy(s).invert(),yu.copy(e.ray).applyMatrix4(N0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,c=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let m=h.getX(g);ac.fromBufferAttribute(c,m),F0(ac,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,v=p;g<v;g++)ac.fromBufferAttribute(c,g),F0(ac,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function F0(n,e,t,i,s,r,o){let a=yu.distanceSqToPoint(n);if(a<t){let l=new ve;yu.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ci=class extends ni{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Va=class extends ni{constructor(e,t,i,s,r,o,a,l,h,u=Pr){if(u!==Pr&&u!==Ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Pr&&(i=lr),i===void 0&&u===Ur&&(i=Hr),super(null,s,r,o,a,l,u,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ei,this.minFilter=l!==void 0?l:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pt:new ve);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new ve,s=[],r=[],o=[],a=new ve,l=new pn;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new ve)}r[0]=new ve,o[0]=new ve;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),c=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,i.set(1,0,0)),c<=h&&(h=c,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ga=class extends Ri{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*u-p*c+this.aX,h=d*c+p*u+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends Ga{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,u,c){let d=(o-r)/h-(a-r)/(h+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+c)+(l-a)/c;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var lc=new ve,fu=new Wu,uu=new Wu,du=new Wu,zo=class extends Ri{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ve){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(lc.subVectors(s[0],s[1]).add(s[0]),h=lc);let c=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=lc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(c),p),v=Math.pow(c.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),fu.initNonuniformCatmullRom(h.x,c.x,d.x,u.x,g,v,m),uu.initNonuniformCatmullRom(h.y,c.y,d.y,u.y,g,v,m),du.initNonuniformCatmullRom(h.z,c.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(h.x,c.x,d.x,u.x,this.tension),uu.initCatmullRom(h.y,c.y,d.y,u.y,this.tension),du.initCatmullRom(h.z,c.z,d.z,u.z,this.tension));return i.set(fu.calc(l),uu.calc(l),du.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function k0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function l2(n,e){let t=1-n;return t*t*e}function c2(n,e){return 2*(1-n)*n*e}function h2(n,e){return n*n*e}function Aa(n,e,t,i){return l2(n,e)+c2(n,t)+h2(n,i)}function f2(n,e){let t=1-n;return t*t*t*e}function u2(n,e){let t=1-n;return 3*t*t*n*e}function d2(n,e){return 3*(1-n)*n*n*e}function p2(n,e){return n*n*n*e}function Ea(n,e,t,i,s){return f2(n,e)+u2(n,t)+d2(n,i)+p2(n,s)}var wc=class extends Ri{constructor(e=new pt,t=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pt){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ea(e,s.x,r.x,o.x,a.x),Ea(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Ri{constructor(e=new ve,t=new ve,i=new ve,s=new ve){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ea(e,s.x,r.x,o.x,a.x),Ea(e,s.y,r.y,o.y,a.y),Ea(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ac=class extends Ri{constructor(e=new pt,t=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Ri{constructor(e=new ve,t=new ve){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends Ri{constructor(e=new pt,t=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pt){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Aa(e,s.x,r.x,o.x),Aa(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Ri{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Aa(e,s.x,r.x,o.x),Aa(e,s.y,r.y,o.y),Aa(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pt){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],c=s[o>s.length-3?s.length-1:o+2];return i.set(k0(a,l.x,h.x,u.x,c.x),k0(a,l.y,h.y,u.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pt().fromArray(s))}return this}},m2=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:zo,CubicBezierCurve:wc,CubicBezierCurve3:Tc,EllipseCurve:Ga,LineCurve:Ac,LineCurve3:Ec,QuadraticBezierCurve:Cc,QuadraticBezierCurve3:Ha,SplineCurve:Rc});var Wa=class n extends Zt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new ve,u=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let c=0,d=3;c<=t;c++,d+=3){let p=i+c/t*s;h.x=e*Math.cos(p),h.y=e*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kr=class n extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],d=[],p=[],g=0,v=[],m=i/2,f=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(p,2));function M(){let y=new ve,N=new ve,F=0,C=(t-e)/i;for(let U=0;U<=r;U++){let R=[],P=U/r,L=P*(t-e)+e;for(let T=0;T<=s;T++){let D=T/s,B=D*l+a,X=Math.sin(B),I=Math.cos(B);N.x=L*X,N.y=-P*i+m,N.z=L*I,c.push(N.x,N.y,N.z),y.set(X,C,I).normalize(),d.push(y.x,y.y,y.z),p.push(D,1-P),R.push(g++)}v.push(R)}for(let U=0;U<s;U++)for(let R=0;R<r;R++){let P=v[R][U],L=v[R+1][U],T=v[R+1][U+1],D=v[R][U+1];(e>0||R!==0)&&(u.push(P,L,D),F+=3),(t>0||R!==r-1)&&(u.push(L,T,D),F+=3)}h.addGroup(f,F,0),f+=F}function S(y){let N=g,F=new pt,C=new ve,U=0,R=y===!0?e:t,P=y===!0?1:-1;for(let T=1;T<=s;T++)c.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),g++;let L=g;for(let T=0;T<=s;T++){let B=T/s*l+a,X=Math.cos(B),I=Math.sin(B);C.x=R*I,C.y=m*P,C.z=R*X,c.push(C.x,C.y,C.z),d.push(0,P,0),F.x=X*.5+.5,F.y=I*.5*P+.5,p.push(F.x,F.y),g++}for(let T=0;T<s;T++){let D=N+T,B=L+T;y===!0?u.push(B,B+1,D):u.push(B+1,B,D),U+=3}h.addGroup(f,U,y===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hn=class n extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,u=l+1,c=e/a,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let M=f*d-o;for(let S=0;S<h;S++){let y=S*c-r;g.push(y,-M,0),v.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let S=M+h*f,y=M+h*(f+1),N=M+1+h*(f+1),F=M+1+h*f;p.push(S,y,F),p.push(y,N,F)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Vo=class n extends Zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,u=[],c=new ve,d=new ve,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){let M=[],S=f/i,y=0;f===0&&o===0?y=.5/t:f===i&&l===Math.PI&&(y=-.5/t);for(let N=0;N<=t;N++){let F=N/t;c.x=-e*Math.cos(s+F*r)*Math.sin(o+S*a),c.y=e*Math.cos(o+S*a),c.z=e*Math.sin(s+F*r)*Math.sin(o+S*a),g.push(c.x,c.y,c.z),d.copy(c).normalize(),v.push(d.x,d.y,d.z),m.push(F+y,1-S),M.push(h++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){let S=u[f][M+1],y=u[f][M],N=u[f+1][M],F=u[f+1][M+1];(f!==0||o>0)&&p.push(S,y,F),(f!==i-1||l<Math.PI)&&p.push(y,N,F)}this.setIndex(p),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qa=class n extends Zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],u=new ve,c=new ve,d=new ve;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/i*Math.PI*2;c.x=(e+t*Math.cos(m))*Math.cos(v),c.y=(e+t*Math.cos(m))*Math.sin(v),c.z=t*Math.sin(m),a.push(c.x,c.y,c.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(c,u).normalize(),l.push(d.x,d.y,d.z),h.push(g/s),h.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,M=(s+1)*p+g;o.push(v,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xa=class n extends Zt{constructor(e=new Ha(new ve(-1,-1,0),new ve(-1,1,0),new ve(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new ve,l=new ve,h=new pt,u=new ve,c=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(p,2));function v(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),M(),f()}function m(S){u=e.getPointAt(S/t,u);let y=o.normals[S],N=o.binormals[S];for(let F=0;F<=s;F++){let C=F/s*Math.PI*2,U=Math.sin(C),R=-Math.cos(C);l.x=R*y.x+U*N.x,l.y=R*y.y+U*N.y,l.z=R*y.z+U*N.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,c.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let N=(s+1)*(S-1)+(y-1),F=(s+1)*S+(y-1),C=(s+1)*S+y,U=(s+1)*(S-1)+y;g.push(N,F,U),g.push(F,C,U)}}function M(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)h.x=S/t,h.y=y/s,p.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new m2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Or=class extends rs{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ut(16777215),this.specular=new Ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bu,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ic=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pc=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function g2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Br=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Br{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gu:r=e,a=2*t-i;break;case xu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:o=e,l=2*i-t;break;case xu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,M=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let N=0;N!==a;++N)r[N]=f*o[u+N]+M*o[h+N]+S*o[l+N]+y*o[c+N];return r}},Dc=class extends Br{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,u=(i-t)/(s-t),c=1-u;for(let d=0;d!==a;++d)r[d]=o[h+d]*c+o[l+d]*u;return r}},Uc=class extends Br{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cc(t,this.TimeBufferType),this.values=cc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cc(e.times,Array),values:cc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case dc:t=this.InterpolantFactoryMethodLinear;break;case hc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&g2(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)l=!0;else{let c=a*i,d=c-i,p=c+i;for(let g=0;g!==i;++g){let v=t[c+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let c=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[c+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=dc;var rr=class extends Ii{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Ca;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Ii{};Nc.prototype.ValueTypeName="color";var Fc=class extends Ii{};Fc.prototype.ValueTypeName="number";var kc=class extends Br{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)Ps.slerpFlat(r,0,o,h-a,o,h,l);return r}},Ya=class extends Ii{InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Ii{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Ca;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends Ii{};Oc.prototype.ValueTypeName="vector";var _u={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Bc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,d=h.length;c<d;c+=2){let p=h[c],g=h[c+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Dp=new Bc,Go=class{constructor(e){this.manager=e!==void 0?e:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var zc=class extends Go{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_u.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=No("img");function l(){u(),_u.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(c){u(),s&&s(c),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Za=class extends Go{constructor(e){super(e)}load(e,t,i,s){let r=new ni,o=new zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ja=class extends Wn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zr=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pu=new pn,O0=new ve,B0=new ve,bu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new pn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;O0.setFromMatrixPosition(e.matrixWorld),t.position.copy(O0),B0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(B0),t.updateMatrixWorld(),pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ds=class extends Fa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mu=class extends bu{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vc=class extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var qu="\\[\\]\\.:\\/",x2=new RegExp("["+qu+"]","g"),Xu="[^"+qu+"]",v2="[^"+qu.replace("\\.","")+"]",y2=/((?:WC+[\/:])*)/.source.replace("WC",Xu),_2=/(WCOD+)?/.source.replace("WCOD",v2),b2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),M2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),S2=new RegExp("^"+y2+_2+b2+M2+"$"),w2=["material","materials","bones","map"],Su=class{constructor(e,t,i){let s=i||dn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},dn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x2,"")}static parseTrackName(e){let t=S2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);w2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Su;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);function Yu(n,e,t,i){let s=T2(i);switch(t){case Lu:return n*e;case Uu:return n*e;case Nu:return n*e*2;case Fu:return n*e/s.components*s.byteLength;case ih:return n*e/s.components*s.byteLength;case ku:return n*e*2/s.components*s.byteLength;case sh:return n*e*2/s.components*s.byteLength;case Du:return n*e*3/s.components*s.byteLength;case Pi:return n*e*4/s.components*s.byteLength;case rh:return n*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case ch:return Math.max(n,16)*Math.max(e,8)/4;case oh:case lh:return Math.max(n,8)*Math.max(e,8)/2;case hh:case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case nl:case Eh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ou:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ih:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T2(n){switch(n){case ls:case Ru:return{byteLength:1,components:1};case Ho:case Iu:case Wo:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case lr:case eh:case cs:return{byteLength:4,components:1};case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function i1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function A2(n){let e=new WeakMap;function t(a,l){let h=a.array,u=a.usage,c=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),a.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:c}}function i(a,l,h){let u=l.array,c=l.updateRanges;if(n.bindBuffer(h,a),c.length===0)n.bufferSubData(h,0,u);else{c.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<c.length;p++){let g=c[d],v=c[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,c[d]=v)}c.length=d+1;for(let p=0,g=c.length;p<g;p++){let v=c[p];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var E2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C2=`#ifdef USE_ALPHAHASH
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
#endif`,R2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D2=`#ifdef USE_AOMAP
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
#endif`,U2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N2=`#ifdef USE_BATCHING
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
#endif`,F2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z2=`#ifdef USE_IRIDESCENCE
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
#endif`,V2=`#ifdef USE_BUMPMAP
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
#endif`,G2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$2=`#define PI 3.141592653589793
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
} // validated`,K2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j2=`vec3 transformedNormal = objectNormal;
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
#endif`,Q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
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
#endif`,Tg=`struct PhysicalMaterial {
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
}`,Ag=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Kx=`#define STANDARD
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
}`,jx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:E2,alphahash_pars_fragment:C2,alphamap_fragment:R2,alphamap_pars_fragment:I2,alphatest_fragment:P2,alphatest_pars_fragment:L2,aomap_fragment:D2,aomap_pars_fragment:U2,batching_pars_vertex:N2,batching_vertex:F2,begin_vertex:k2,beginnormal_vertex:O2,bsdfs:B2,iridescence_fragment:z2,bumpmap_pars_fragment:V2,clipping_planes_fragment:G2,clipping_planes_pars_fragment:H2,clipping_planes_pars_vertex:W2,clipping_planes_vertex:q2,color_fragment:X2,color_pars_fragment:Y2,color_pars_vertex:Z2,color_vertex:J2,common:$2,cube_uv_reflection_fragment:K2,defaultnormal_vertex:j2,displacementmap_pars_vertex:Q2,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:lg,envmap_physical_pars_fragment:yg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:fg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:xg,lights_pars_begin:vg,lights_toon_fragment:_g,lights_toon_pars_fragment:bg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:wg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ag,lights_fragment_maps:Eg,lights_fragment_end:Cg,logdepthbuf_fragment:Rg,logdepthbuf_pars_fragment:Ig,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Lg,map_fragment:Dg,map_pars_fragment:Ug,map_particle_fragment:Ng,map_particle_pars_fragment:Fg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:zg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Gg,morphtarget_vertex:Hg,normal_fragment_begin:Wg,normal_fragment_maps:qg,normal_pars_fragment:Xg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:Jg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Qg,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:fx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:yx,transmission_fragment:_x,transmission_pars_fragment:bx,uv_pars_fragment:Mx,uv_pars_vertex:Sx,uv_vertex:wx,worldpos_vertex:Tx,background_vert:Ax,background_frag:Ex,backgroundCube_vert:Cx,backgroundCube_frag:Rx,cube_vert:Ix,cube_frag:Px,depth_vert:Lx,depth_frag:Dx,distanceRGBA_vert:Ux,distanceRGBA_frag:Nx,equirect_vert:Fx,equirect_frag:kx,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:zx,meshbasic_frag:Vx,meshlambert_vert:Gx,meshlambert_frag:Hx,meshmatcap_vert:Wx,meshmatcap_frag:qx,meshnormal_vert:Xx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:$x,meshphysical_frag:Kx,meshtoon_vert:jx,meshtoon_frag:Qx,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},ft={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},hs={basic:{uniforms:Kn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Kn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Kn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Kn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Kn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Kn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Kn([ft.points,ft.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Kn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Kn([ft.common,ft.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Kn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Kn([ft.sprite,ft.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Kn([ft.common,ft.displacementmap,{referencePosition:{value:new ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Kn([ft.lights,ft.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};hs.physical={uniforms:Kn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Uh={r:0,b:0,g:0},qr=new Yi,ov=new pn;function av(n,e,t,i,s,r,o){let a=new Ut(0),l=r===!0?0:1,h,u,c=null,d=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function v(S){let y=!1,N=g(S);N===null?f(a,l):N&&N.isColor&&(f(N,1),y=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){let N=g(y);N&&(N.isCubeTexture||N.mapping===$a)?(u===void 0&&(u=new kt(new Ci(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Wr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qr.copy(y.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),u.material.uniforms.envMap.value=N,u.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(qr)),u.material.toneMapped=Yt.getTransfer(N.colorSpace)!==sn,(c!==N||d!==N.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,c=N,d=N.version,p=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):N&&N.isTexture&&(h===void 0&&(h=new kt(new hn(2,2),new Dn({name:"BackgroundMaterial",uniforms:Wr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=N,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Yt.getTransfer(N.colorSpace)!==sn,N.matrixAutoUpdate===!0&&N.updateMatrix(),h.material.uniforms.uvTransform.value.copy(N.matrix),(c!==N||d!==N.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,c=N,d=N.version,p=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function f(S,y){S.getRGB(Uh,Hu(n)),i.buffers.color.setClear(Uh.r,Uh.g,Uh.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:v,addToRenderList:m,dispose:M}}function lv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(P,L,T,D,B){let X=!1,I=c(D,T,L);r!==I&&(r=I,h(r.object)),X=p(P,D,T,B),X&&g(P,D,T,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(P,L,T,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function h(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function c(P,L,T){let D=T.wireframe===!0,B=i[P.id];B===void 0&&(B={},i[P.id]=B);let X=B[L.id];X===void 0&&(X={},B[L.id]=X);let I=X[D];return I===void 0&&(I=d(l()),X[D]=I),I}function d(P){let L=[],T=[],D=[];for(let B=0;B<t;B++)L[B]=0,T[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:T,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,L,T,D){let B=r.attributes,X=L.attributes,I=0,Y=T.getAttributes();for(let H in Y)if(Y[H].location>=0){let J=B[H],be=X[H];if(be===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),J===void 0||J.attribute!==be||be&&J.data!==be.data)return!0;I++}return r.attributesNum!==I||r.index!==D}function g(P,L,T,D){let B={},X=L.attributes,I=0,Y=T.getAttributes();for(let H in Y)if(Y[H].location>=0){let J=X[H];J===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let be={};be.attribute=J,J&&J.data&&(be.data=J.data),B[H]=be,I++}r.attributes=B,r.attributesNum=I,r.index=D}function v(){let P=r.newAttributes;for(let L=0,T=P.length;L<T;L++)P[L]=0}function m(P){f(P,0)}function f(P,L){let T=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;T[P]=1,D[P]===0&&(n.enableVertexAttribArray(P),D[P]=1),B[P]!==L&&(n.vertexAttribDivisor(P,L),B[P]=L)}function M(){let P=r.newAttributes,L=r.enabledAttributes;for(let T=0,D=L.length;T<D;T++)L[T]!==P[T]&&(n.disableVertexAttribArray(T),L[T]=0)}function S(P,L,T,D,B,X,I){I===!0?n.vertexAttribIPointer(P,L,T,B,X):n.vertexAttribPointer(P,L,T,D,B,X)}function y(P,L,T,D){v();let B=D.attributes,X=T.getAttributes(),I=L.defaultAttributeValues;for(let Y in X){let H=X[Y];if(H.location>=0){let Z=B[Y];if(Z===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let J=Z.normalized,be=Z.itemSize,ce=e.get(Z);if(ce===void 0)continue;let Ae=ce.buffer,Q=ce.type,te=ce.bytesPerElement,fe=Q===n.INT||Q===n.UNSIGNED_INT||Z.gpuType===eh;if(Z.isInterleavedBufferAttribute){let he=Z.data,_e=he.stride,ze=Z.offset;if(he.isInstancedInterleavedBuffer){for(let pe=0;pe<H.locationSize;pe++)f(H.location+pe,he.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let pe=0;pe<H.locationSize;pe++)m(H.location+pe);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let pe=0;pe<H.locationSize;pe++)S(H.location+pe,be/H.locationSize,Q,J,_e*te,(ze+be/H.locationSize*pe)*te,fe)}else{if(Z.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)f(H.location+he,Z.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let he=0;he<H.locationSize;he++)m(H.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let he=0;he<H.locationSize;he++)S(H.location+he,be/H.locationSize,Q,J,be*te,be/H.locationSize*he*te,fe)}}else if(I!==void 0){let J=I[Y];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(H.location,J);break;case 3:n.vertexAttrib3fv(H.location,J);break;case 4:n.vertexAttrib4fv(H.location,J);break;default:n.vertexAttrib1fv(H.location,J)}}}}M()}function N(){U();for(let P in i){let L=i[P];for(let T in L){let D=L[T];for(let B in D)u(D[B].object),delete D[B];delete L[T]}delete i[P]}}function F(P){if(i[P.id]===void 0)return;let L=i[P.id];for(let T in L){let D=L[T];for(let B in D)u(D[B].object),delete D[B];delete L[T]}delete i[P.id]}function C(P){for(let L in i){let T=i[L];if(T[P.id]===void 0)continue;let D=T[P.id];for(let B in D)u(D[B].object),delete D[B];delete T[P.id]}}function U(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:N,releaseStatesOfGeometry:F,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function cv(n,e,t){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),t.update(u,i,1)}function o(h,u,c){c!==0&&(n.drawArraysInstanced(i,h,u,c),t.update(u,i,c))}function a(h,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,c);let p=0;for(let g=0;g<c;g++)p+=u[g];t.update(p,i,1)}function l(h,u,c,d){if(c===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)o(h[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,u,0,d,0,c);let g=0;for(let v=0;v<c;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Pi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ls&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cs&&!U)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,F=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:c,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:N,maxSamples:F}}function fv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ts,a=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){let p=c.length!==0||d||i!==0||s;return s=d,i=c.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,p){let g=c.clippingPlanes,v=c.clipIntersection,m=c.clipShadows,f=n.get(c);if(!s||g===null||g.length===0||r&&!m)r?u(null):h();else{let M=r?0:i,S=M*4,y=f.clippingState||null;l.value=y,y=u(g,d,S,p);for(let N=0;N!==S;++N)y[N]=t[N];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,p,g){let v=c!==null?c.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==v;++S,y+=4)o.copy(c[S]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function uv(n){let e=new WeakMap;function t(o,a){return a===Kc?o.mapping=Vr:a===jc&&(o.mapping=Gr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kc||a===jc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new _c(l.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xo=4,Up=[.125,.215,.35,.446,.526,.582],Zr=20,Zu=new Ds,Np=new Ut,Ju=null,$u=0,Ku=0,ju=!1,Yr=(1+Math.sqrt(5))/2,qo=1/Yr,Fp=[new ve(-Yr,qo,0),new ve(Yr,qo,0),new ve(-qo,0,Yr),new ve(qo,0,Yr),new ve(0,Yr,-qo),new ve(0,Yr,qo),new ve(-1,1,-1),new ve(1,1,-1),new ve(-1,1,1),new ve(1,1,1)],dv=new ve,kh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=dv}=r;Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ju,$u,Ku),this._renderer.xr.enabled=ju,e.scissorTest=!1,Nh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Wo,format:Pi,colorSpace:Nr,depthBuffer:!1},s=kp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pv(r)),this._blurMaterial=mv(r,e,t)}return s}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,Zu)}_sceneToCubeUV(e,t,i,s,r){let l=new Fn(90,1,t,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,p=c.toneMapping;c.getClearColor(Np),c.toneMapping=Ns,c.autoClear=!1;let g=new cn({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),v=new kt(new Ci,g),m=!1,f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(Np),m=!0);for(let M=0;M<6;M++){let S=M%3;S===0?(l.up.set(0,h[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):S===1?(l.up.set(0,0,h[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,h[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let y=this._cubeSize;Nh(s,S*y,M>2?y:0,y,y),c.setRenderTarget(s),m&&c.render(v,l),c.render(e,l)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=p,c.autoClear=d,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vr||e.mapping===Gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Nh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Zu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Fp[(s-r-1)%Fp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,c=new kt(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Zr-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Zr;m>Zr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zr}`);let f=[],M=0;for(let C=0;C<Zr;++C){let U=C/v,R=Math.exp(-U*U/2);f.push(R),C===0?M+=R:C<m&&(M+=2*R)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let y=this._sizeLods[s],N=3*y*(s>S-Xo?s-S+Xo:0),F=4*(this._cubeSize-y);Nh(t,N,F,3*y,2*y),l.setRenderTarget(t),l.render(c,Zu)}};function pv(n){let e=[],t=[],i=[],s=n,r=n-Xo+1+Up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Xo?l=Up[o-n+Xo-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),u=-h,c=1+h,d=[u,u,c,u,c,c,u,u,c,c,u,c],p=6,g=6,v=3,m=2,f=1,M=new Float32Array(v*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let F=0;F<p;F++){let C=F%3*2/3-1,U=F>2?0:-1,R=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];M.set(R,v*g*F),S.set(d,m*g*F);let P=[F,F,F,F,F,F];y.set(P,f*g*F)}let N=new Zt;N.setAttribute("position",new Mn(M,v)),N.setAttribute("uv",new Mn(S,m)),N.setAttribute("faceIndex",new Mn(y,f)),e.push(N),s>Xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kp(n,e,t){let i=new _i(n,e,t);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function mv(n,e,t){let i=new Float32Array(Zr),s=new ve(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ld(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Op(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ld(),fragmentShader:`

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
		`,blending:Us,depthTest:!1,depthWrite:!1})}function Bp(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Us,depthTest:!1,depthWrite:!1})}function ld(){return`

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
	`}function gv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===Kc||l===jc,u=l===Vr||l===Gr;if(h||u){let c=e.get(a),d=c!==void 0?c.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new kh(n)),c=h?t.fromEquirectangular(a,c):t.fromCubemap(a,c),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),c.texture;if(c!==void 0)return c.texture;{let p=a.image;return h&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new kh(n)),c=h?t.fromEquirectangular(a):t.fromCubemap(a),c.texture.pmremVersion=a.pmremVersion,e.set(a,c),a.addEventListener("dispose",r),c.texture):null}}}return a}function s(a){let l=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function xv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vv(n,e,t,i){let s={},r=new WeakMap;function o(c){let d=c.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(c,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(c){let d=c.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function h(c){let d=[],p=c.index,g=c.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let S=0,y=M.length;S<y;S+=3){let N=M[S+0],F=M[S+1],C=M[S+2];d.push(N,F,F,C,C,N)}}else if(g!==void 0){let M=g.array;v=g.version;for(let S=0,y=M.length/3-1;S<y;S+=3){let N=S+0,F=S+1,C=S+2;d.push(N,F,F,C,C,N)}}else return;let m=new(Gu(d)?Na:Ua)(d,1);m.version=v;let f=r.get(c);f&&e.remove(f),r.set(c,m)}function u(c){let d=r.get(c);if(d){let p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return r.get(c)}return{get:a,update:l,getWireframeAttribute:u}}function yv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function h(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function c(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)h(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*v[M];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function _v(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function bv(n,e,t){let i=new WeakMap,s=new Sn;function r(o,a,l){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==c){let R=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,N=1;y>e.maxTextureSize&&(N=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let F=new Float32Array(y*N*4*c),C=new Pa(F,y,N,c);C.type=cs,C.needsUpdate=!0;let U=S*4;for(let P=0;P<c;P++){let L=m[P],T=f[P],D=M[P],B=y*N*4*P;for(let X=0;X<L.count;X++){let I=X*U;p===!0&&(s.fromBufferAttribute(L,X),F[B+I+0]=s.x,F[B+I+1]=s.y,F[B+I+2]=s.z,F[B+I+3]=0),g===!0&&(s.fromBufferAttribute(T,X),F[B+I+4]=s.x,F[B+I+5]=s.y,F[B+I+6]=s.z,F[B+I+7]=0),v===!0&&(s.fromBufferAttribute(D,X),F[B+I+8]=s.x,F[B+I+9]=s.y,F[B+I+10]=s.z,F[B+I+11]=D.itemSize===4?s.w:1)}}d={count:c,texture:C,size:new pt(y,N)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Mv(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,c=e.get(l,u);if(s.get(c)!==h&&(e.update(c),s.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return c}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var s1=new ni,zp=new Va(1,1),r1=new Pa,o1=new vc,a1=new ka,Vp=[],Gp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),qp=new Float32Array(4);function Zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function kn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function On(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bh(n,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2fv(this.addr,e),On(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;n.uniform3fv(this.addr,e),On(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4fv(this.addr,e),On(t,e)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(kn(t,i))return;qp.set(i),n.uniformMatrix2fv(this.addr,!1,qp),On(t,i)}}function Cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(kn(t,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),On(t,i)}}function Rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(kn(t,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),On(t,i)}}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2iv(this.addr,e),On(t,e)}}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3iv(this.addr,e),On(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4iv(this.addr,e),On(t,e)}}function Uv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2uiv(this.addr,e),On(t,e)}}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3uiv(this.addr,e),On(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4uiv(this.addr,e),On(t,e)}}function Ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zp.compareFunction=zu,r=zp):r=s1,t.setTexture2D(e||r,s)}function Bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||o1,s)}function zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||a1,s)}function Vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||r1,s)}function Gv(n){switch(n){case 5126:return Sv;case 35664:return wv;case 35665:return Tv;case 35666:return Av;case 35674:return Ev;case 35675:return Cv;case 35676:return Rv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Nv;case 36295:return Fv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Hv(n,e){n.uniform1fv(this.addr,e)}function Wv(n,e){let t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function qv(n,e){let t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function Xv(n,e){let t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function Yv(n,e){let t=Zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zv(n,e){let t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jv(n,e){let t=Zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $v(n,e){n.uniform1iv(this.addr,e)}function Kv(n,e){n.uniform2iv(this.addr,e)}function jv(n,e){n.uniform3iv(this.addr,e)}function Qv(n,e){n.uniform4iv(this.addr,e)}function e3(n,e){n.uniform1uiv(this.addr,e)}function t3(n,e){n.uniform2uiv(this.addr,e)}function n3(n,e){n.uniform3uiv(this.addr,e)}function i3(n,e){n.uniform4uiv(this.addr,e)}function s3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||s1,r[o])}function r3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||o1,r[o])}function o3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a1,r[o])}function a3(n,e,t){let i=this.cache,s=e.length,r=Bh(t,s);kn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||r1,r[o])}function l3(n){switch(n){case 5126:return Hv;case 35664:return Wv;case 35665:return qv;case 35666:return Xv;case 35674:return Yv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return Kv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return e3;case 36294:return t3;case 36295:return n3;case 36296:return i3;case 35678:case 36198:case 36298:case 36306:case 35682:return s3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return o3;case 36289:case 36303:case 36311:case 36292:return a3}}var ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gv(t.type)}},td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l3(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Xp(n,e){n.seq.push(e),n.map[e.id]=e}function c3(n,e,t){let i=n.name,s=i.length;for(Qu.lastIndex=0;;){let r=Qu.exec(i),o=Qu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Xp(t,h===void 0?new ed(a,n,e):new td(a,n,e));break}else{let c=t.map[a];c===void 0&&(c=new nd(a),Xp(t,c)),t=c}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);c3(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Yp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var h3=37297,f3=0;function u3(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Zp=new Pt;function d3(n){Yt._getMatrix(Zp,Yt.workingColorSpace,n);let e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Ra:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+u3(n.getShaderSource(e),o)}else return s}function p3(n,e){let t=d3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function m3(n,e){let t;switch(e){case cp:t="Linear";break;case hp:t="Reinhard";break;case fp:t="Cineon";break;case up:t="ACESFilmic";break;case pp:t="AgX";break;case mp:t="Neutral";break;case dp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fh=new ve;function g3(){Yt.getLuminanceCoefficients(Fh);let n=Fh.x.toFixed(4),e=Fh.y.toFixed(4),t=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function v3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function y3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function il(n){return n!==""}function $p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _3=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(n){return n.replace(_3,M3)}var b3=new Map;function M3(n,e){let t=Bt[e];if(t===void 0){let i=b3.get(e);if(i!==void 0)t=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return id(t)}var S3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(S3,w3)}function w3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function T3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===G0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===as&&(e="SHADOWMAP_TYPE_VSM"),e}function A3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vr:case Gr:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Gr:e="ENVMAP_MODE_REFRACTION";break}return e}function C3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $c:e="ENVMAP_BLENDING_MULTIPLY";break;case ap:e="ENVMAP_BLENDING_MIX";break;case lp:e="ENVMAP_BLENDING_ADD";break}return e}function R3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function I3(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T3(t),h=A3(t),u=E3(t),c=C3(t),d=R3(t),p=x3(t),g=v3(r),v=s.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(il).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(il).join(`
`),f.length>0&&(f+=`
`)):(m=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),f=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ns?"#define TONE_MAPPING":"",t.toneMapping!==Ns?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Ns?m3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,p3("linearToOutputTexel",t.outputColorSpace),g3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(il).join(`
`)),o=id(o),o=$p(o,t),o=Kp(o,t),a=id(a),a=$p(a,t),a=Kp(a,t),o=jp(o),a=jp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=M+m+o,y=M+f+a,N=Yp(s,s.VERTEX_SHADER,S),F=Yp(s,s.FRAGMENT_SHADER,y);s.attachShader(v,N),s.attachShader(v,F),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(N).trim(),B=s.getShaderInfoLog(F).trim(),X=!0,I=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,N,F);else{let Y=Jp(s,N,"vertex"),H=Jp(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+T+`
`+Y+`
`+H)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(D===""||B==="")&&(I=!1);I&&(L.diagnostics={runnable:X,programLog:T,vertexShader:{log:D,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(N),s.deleteShader(F),U=new Yo(s,v),R=y3(s,v)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,h3)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=F,this}var P3=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rd(e),t.set(e,i)),i}},rd=class{constructor(e){this.id=P3++,this.code=e,this.usedTimes=0}};function L3(n,e,t,i,s,r,o){let a=new Da,l=new sd,h=new Set,u=[],c=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(R){return h.add(R),R===0?"uv":`uv${R}`}function m(R,P,L,T,D){let B=T.fog,X=D.geometry,I=R.isMeshStandardMaterial?T.environment:null,Y=(R.isMeshStandardMaterial?t:e).get(R.envMap||I),H=Y&&Y.mapping===$a?Y.image.height:null,Z=g[R.type];R.precision!==null&&(p=s.getMaxPrecision(R.precision),p!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",p,"instead."));let J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=J!==void 0?J.length:0,ce=0;X.morphAttributes.position!==void 0&&(ce=1),X.morphAttributes.normal!==void 0&&(ce=2),X.morphAttributes.color!==void 0&&(ce=3);let Ae,Q,te,fe;if(Z){let A=hs[Z];Ae=A.vertexShader,Q=A.fragmentShader}else Ae=R.vertexShader,Q=R.fragmentShader,l.update(R),te=l.getVertexShaderID(R),fe=l.getFragmentShaderID(R);let he=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Fe=!!R.map,Ne=!!R.matcap,Pe=!!Y,$=!!R.aoMap,Ve=!!R.lightMap,Xe=!!R.bumpMap,Je=!!R.normalMap,He=!!R.displacementMap,nt=!!R.emissiveMap,oe=!!R.metalnessMap,b=!!R.roughnessMap,_=R.anisotropy>0,ee=R.clearcoat>0,re=R.dispersion>0,ue=R.iridescence>0,ge=R.sheen>0,Ge=R.transmission>0,Te=_&&!!R.anisotropyMap,Oe=ee&&!!R.clearcoatMap,Ke=ee&&!!R.clearcoatNormalMap,De=ee&&!!R.clearcoatRoughnessMap,Ze=ue&&!!R.iridescenceMap,Qe=ue&&!!R.iridescenceThicknessMap,je=ge&&!!R.sheenColorMap,O=ge&&!!R.sheenRoughnessMap,le=!!R.specularMap,me=!!R.specularColorMap,Se=!!R.specularIntensityMap,W=Ge&&!!R.transmissionMap,Re=Ge&&!!R.thicknessMap,ne=!!R.gradientMap,de=!!R.alphaMap,we=R.alphaTest>0,ie=!!R.alphaHash,x=!!R.extensions,E=Ns;R.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(E=n.toneMapping);let w={shaderID:Z,shaderType:R.type,shaderName:R.name,vertexShader:Ae,fragmentShader:Q,defines:R.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:p,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Nr,alphaToCoverage:!!R.alphaToCoverage,map:Fe,matcap:Ne,envMap:Pe,envMapMode:Pe&&Y.mapping,envMapCubeUVHeight:H,aoMap:$,lightMap:Ve,bumpMap:Xe,normalMap:Je,displacementMap:d&&He,emissiveMap:nt,normalMapObjectSpace:Je&&R.normalMapType===yp,normalMapTangentSpace:Je&&R.normalMapType===Bu,metalnessMap:oe,roughnessMap:b,anisotropy:_,anisotropyMap:Te,clearcoat:ee,clearcoatMap:Oe,clearcoatNormalMap:Ke,clearcoatRoughnessMap:De,dispersion:re,iridescence:ue,iridescenceMap:Ze,iridescenceThicknessMap:Qe,sheen:ge,sheenColorMap:je,sheenRoughnessMap:O,specularMap:le,specularColorMap:me,specularIntensityMap:Se,transmission:Ge,transmissionMap:W,thicknessMap:Re,gradientMap:ne,opaque:R.transparent===!1&&R.blending===Lr&&R.alphaToCoverage===!1,alphaMap:de,alphaTest:we,alphaHash:ie,combine:R.combine,mapUv:Fe&&v(R.map.channel),aoMapUv:$&&v(R.aoMap.channel),lightMapUv:Ve&&v(R.lightMap.channel),bumpMapUv:Xe&&v(R.bumpMap.channel),normalMapUv:Je&&v(R.normalMap.channel),displacementMapUv:He&&v(R.displacementMap.channel),emissiveMapUv:nt&&v(R.emissiveMap.channel),metalnessMapUv:oe&&v(R.metalnessMap.channel),roughnessMapUv:b&&v(R.roughnessMap.channel),anisotropyMapUv:Te&&v(R.anisotropyMap.channel),clearcoatMapUv:Oe&&v(R.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&v(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&v(R.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&v(R.iridescenceThicknessMap.channel),sheenColorMapUv:je&&v(R.sheenColorMap.channel),sheenRoughnessMapUv:O&&v(R.sheenRoughnessMap.channel),specularMapUv:le&&v(R.specularMap.channel),specularColorMapUv:me&&v(R.specularColorMap.channel),specularIntensityMapUv:Se&&v(R.specularIntensityMap.channel),transmissionMapUv:W&&v(R.transmissionMap.channel),thicknessMapUv:Re&&v(R.thicknessMap.channel),alphaMapUv:de&&v(R.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Je||_),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(Fe||de),fog:!!B,useFog:R.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ce,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:E,decodeVideoTexture:Fe&&R.map.isVideoTexture===!0&&Yt.getTransfer(R.map.colorSpace)===sn,decodeVideoTextureEmissive:nt&&R.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(R.emissiveMap.colorSpace)===sn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===En,flipSided:R.side===ii,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:x&&R.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(x&&R.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return w.vertexUv1s=h.has(1),w.vertexUv2s=h.has(2),w.vertexUv3s=h.has(3),h.clear(),w}function f(R){let P=[];if(R.shaderID?P.push(R.shaderID):(P.push(R.customVertexShaderID),P.push(R.customFragmentShaderID)),R.defines!==void 0)for(let L in R.defines)P.push(L),P.push(R.defines[L]);return R.isRawShaderMaterial===!1&&(M(P,R),S(P,R),P.push(n.outputColorSpace)),P.push(R.customProgramCacheKey),P.join()}function M(R,P){R.push(P.precision),R.push(P.outputColorSpace),R.push(P.envMapMode),R.push(P.envMapCubeUVHeight),R.push(P.mapUv),R.push(P.alphaMapUv),R.push(P.lightMapUv),R.push(P.aoMapUv),R.push(P.bumpMapUv),R.push(P.normalMapUv),R.push(P.displacementMapUv),R.push(P.emissiveMapUv),R.push(P.metalnessMapUv),R.push(P.roughnessMapUv),R.push(P.anisotropyMapUv),R.push(P.clearcoatMapUv),R.push(P.clearcoatNormalMapUv),R.push(P.clearcoatRoughnessMapUv),R.push(P.iridescenceMapUv),R.push(P.iridescenceThicknessMapUv),R.push(P.sheenColorMapUv),R.push(P.sheenRoughnessMapUv),R.push(P.specularMapUv),R.push(P.specularColorMapUv),R.push(P.specularIntensityMapUv),R.push(P.transmissionMapUv),R.push(P.thicknessMapUv),R.push(P.combine),R.push(P.fogExp2),R.push(P.sizeAttenuation),R.push(P.morphTargetsCount),R.push(P.morphAttributeCount),R.push(P.numDirLights),R.push(P.numPointLights),R.push(P.numSpotLights),R.push(P.numSpotLightMaps),R.push(P.numHemiLights),R.push(P.numRectAreaLights),R.push(P.numDirLightShadows),R.push(P.numPointLightShadows),R.push(P.numSpotLightShadows),R.push(P.numSpotLightShadowsWithMaps),R.push(P.numLightProbes),R.push(P.shadowMapType),R.push(P.toneMapping),R.push(P.numClippingPlanes),R.push(P.numClipIntersection),R.push(P.depthPacking)}function S(R,P){a.disableAll(),P.supportsVertexTextures&&a.enable(0),P.instancing&&a.enable(1),P.instancingColor&&a.enable(2),P.instancingMorph&&a.enable(3),P.matcap&&a.enable(4),P.envMap&&a.enable(5),P.normalMapObjectSpace&&a.enable(6),P.normalMapTangentSpace&&a.enable(7),P.clearcoat&&a.enable(8),P.iridescence&&a.enable(9),P.alphaTest&&a.enable(10),P.vertexColors&&a.enable(11),P.vertexAlphas&&a.enable(12),P.vertexUv1s&&a.enable(13),P.vertexUv2s&&a.enable(14),P.vertexUv3s&&a.enable(15),P.vertexTangents&&a.enable(16),P.anisotropy&&a.enable(17),P.alphaHash&&a.enable(18),P.batching&&a.enable(19),P.dispersion&&a.enable(20),P.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reverseDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),R.push(a.mask)}function y(R){let P=g[R.type],L;if(P){let T=hs[P];L=Dh.clone(T.uniforms)}else L=R.uniforms;return L}function N(R,P){let L;for(let T=0,D=u.length;T<D;T++){let B=u[T];if(B.cacheKey===P){L=B,++L.usedTimes;break}}return L===void 0&&(L=new I3(n,P,R,r),u.push(L)),L}function F(R){if(--R.usedTimes===0){let P=u.indexOf(R);u[P]=u[u.length-1],u.pop(),R.destroy()}}function C(R){l.remove(R)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:N,releaseProgram:F,releaseShaderCache:C,programs:u,dispose:U}}function D3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function U3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function e1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function t1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(c,d,p,g,v,m){let f=n[e];return f===void 0?(f={id:c.id,object:c,geometry:d,material:p,groupOrder:g,renderOrder:c.renderOrder,z:v,group:m},n[e]=f):(f.id=c.id,f.object=c,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=c.renderOrder,f.z=v,f.group=m),e++,f}function a(c,d,p,g,v,m){let f=o(c,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(c,d,p,g,v,m){let f=o(c,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function h(c,d){t.length>1&&t.sort(c||U3),i.length>1&&i.sort(d||e1),s.length>1&&s.sort(d||e1)}function u(){for(let c=e,d=n.length;c<d;c++){let p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function N3(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new t1,n.set(i,[o])):s>=r.length?(o=new t1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function F3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ve,color:new Ut};break;case"SpotLight":t={position:new ve,direction:new ve,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ve,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ve,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":t={color:new Ut,position:new ve,halfWidth:new ve,halfHeight:new ve};break}return n[e.id]=t,t}}}function k3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var O3=0;function B3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z3(n){let e=new F3,t=k3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ve);let s=new ve,r=new pn,o=new pn;function a(h){let u=0,c=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,M=0,S=0,y=0,N=0,F=0,C=0;h.sort(B3);for(let R=0,P=h.length;R<P;R++){let L=h[R],T=L.color,D=L.intensity,B=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=T.r*D,c+=T.g*D,d+=T.b*D;else if(L.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(L.sh.coefficients[I],D);C++}else if(L.isDirectionalLight){let I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,H=t.get(L);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=L.shadow.matrix,M++}i.directional[p]=I,p++}else if(L.isSpotLight){let I=e.get(L);I.position.setFromMatrixPosition(L.matrixWorld),I.color.copy(T).multiplyScalar(D),I.distance=B,I.coneCos=Math.cos(L.angle),I.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),I.decay=L.decay,i.spot[v]=I;let Y=L.shadow;if(L.map&&(i.spotLightMap[N]=L.map,N++,Y.updateMatrices(L),L.castShadow&&F++),i.spotLightMatrix[v]=Y.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=X,y++}v++}else if(L.isRectAreaLight){let I=e.get(L);I.color.copy(T).multiplyScalar(D),I.halfWidth.set(L.width*.5,0,0),I.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=I,m++}else if(L.isPointLight){let I=e.get(L);if(I.color.copy(L.color).multiplyScalar(L.intensity),I.distance=L.distance,I.decay=L.decay,L.castShadow){let Y=L.shadow,H=t.get(L);H.shadowIntensity=Y.intensity,H.shadowBias=Y.bias,H.shadowNormalBias=Y.normalBias,H.shadowRadius=Y.radius,H.shadowMapSize=Y.mapSize,H.shadowCameraNear=Y.camera.near,H.shadowCameraFar=Y.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=I,g++}else if(L.isHemisphereLight){let I=e.get(L);I.skyColor.copy(L.color).multiplyScalar(D),I.groundColor.copy(L.groundColor).multiplyScalar(D),i.hemi[f]=I,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==M||U.numPointShadows!==S||U.numSpotShadows!==y||U.numSpotMaps!==N||U.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+N-F,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=M,U.numPointShadows=S,U.numSpotShadows=y,U.numSpotMaps=N,U.numLightProbes=C,i.version=O3++)}function l(h,u){let c=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){let S=h[f];if(S.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),c++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function n1(n){let e=new z3(n),t=[],i=[];function s(u){h.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new n1(n),e.set(s,[a])):r>=o.length?(a=new n1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var G3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H3=`uniform sampler2D shadow_pass;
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
}`;function W3(n,e,t){let i=new Bo,s=new pt,r=new pt,o=new Sn,a=new Ic({depthPacking:vp}),l=new Pc,h={},u=t.maxTextureSize,c={[Cs]:ii,[ii]:Cs,[En]:En},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:G3,fragmentShader:H3}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let f=this.type;this.render=function(F,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||F.length===0)return;let R=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Us),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let D=f!==as&&this.type===as,B=f===as&&this.type!==as;for(let X=0,I=F.length;X<I;X++){let Y=F[X],H=Y.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();if(s.multiply(Z),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y)),H.map===null||D===!0||B===!0){let be=this.type!==as?{minFilter:Ei,magFilter:Ei}:{};H.map!==null&&H.map.dispose(),H.map=new _i(s.x,s.y,be),H.map.texture.name=Y.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let J=H.getViewportCount();for(let be=0;be<J;be++){let ce=H.getViewport(be);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),T.viewport(o),H.updateMatrices(Y,be),i=H.getFrustum(),y(C,U,H.camera,Y,this.type)}H.isPointLightShadow!==!0&&this.type===as&&M(H,U),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(R,P,L)};function M(F,C){let U=e.update(v);d.defines.VSM_SAMPLES!==F.blurSamples&&(d.defines.VSM_SAMPLES=F.blurSamples,p.defines.VSM_SAMPLES=F.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new _i(s.x,s.y)),d.uniforms.shadow_pass.value=F.map.texture,d.uniforms.resolution.value=F.mapSize,d.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(C,null,U,d,v,null),p.uniforms.shadow_pass.value=F.mapPass.texture,p.uniforms.resolution.value=F.mapSize,p.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(C,null,U,p,v,null)}function S(F,C,U,R){let P=null,L=U.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(L!==void 0)P=L;else if(P=U.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let T=P.uuid,D=C.uuid,B=h[T];B===void 0&&(B={},h[T]=B);let X=B[D];X===void 0&&(X=P.clone(),B[D]=X,C.addEventListener("dispose",N)),P=X}if(P.visible=C.visible,P.wireframe=C.wireframe,R===as?P.side=C.shadowSide!==null?C.shadowSide:C.side:P.side=C.shadowSide!==null?C.shadowSide:c[C.side],P.alphaMap=C.alphaMap,P.alphaTest=C.alphaTest,P.map=C.map,P.clipShadows=C.clipShadows,P.clippingPlanes=C.clippingPlanes,P.clipIntersection=C.clipIntersection,P.displacementMap=C.displacementMap,P.displacementScale=C.displacementScale,P.displacementBias=C.displacementBias,P.wireframeLinewidth=C.wireframeLinewidth,P.linewidth=C.linewidth,U.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let T=n.properties.get(P);T.light=U}return P}function y(F,C,U,R,P){if(F.visible===!1)return;if(F.layers.test(C.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&P===as)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,F.matrixWorld);let D=e.update(F),B=F.material;if(Array.isArray(B)){let X=D.groups;for(let I=0,Y=X.length;I<Y;I++){let H=X[I],Z=B[H.materialIndex];if(Z&&Z.visible){let J=S(F,Z,R,P);F.onBeforeShadow(n,F,C,U,D,J,H),n.renderBufferDirect(U,null,D,J,F,H),F.onAfterShadow(n,F,C,U,D,J,H)}}}else if(B.visible){let X=S(F,B,R,P);F.onBeforeShadow(n,F,C,U,D,X,null),n.renderBufferDirect(U,null,D,X,F,null),F.onAfterShadow(n,F,C,U,D,X,null)}}let T=F.children;for(let D=0,B=T.length;D<B;D++)y(T[D],C,U,R,P)}function N(F){F.target.removeEventListener("dispose",N);for(let U in h){let R=h[U],P=F.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}var q3={[Hc]:Wc,[qc]:Zc,[Xc]:Jc,[Dr]:Yc,[Wc]:Hc,[Zc]:qc,[Jc]:Xc,[Yc]:Dr};function X3(n,e){function t(){let W=!1,Re=new Sn,ne=null,de=new Sn(0,0,0,0);return{setMask:function(we){ne!==we&&!W&&(n.colorMask(we,we,we,we),ne=we)},setLocked:function(we){W=we},setClear:function(we,ie,x,E,w){w===!0&&(we*=E,ie*=E,x*=E),Re.set(we,ie,x,E),de.equals(Re)===!1&&(n.clearColor(we,ie,x,E),de.copy(Re))},reset:function(){W=!1,ne=null,de.set(-1,0,0,0)}}}function i(){let W=!1,Re=!1,ne=null,de=null,we=null;return{setReversed:function(ie){if(Re!==ie){let x=e.get("EXT_clip_control");Re?x.clipControlEXT(x.LOWER_LEFT_EXT,x.ZERO_TO_ONE_EXT):x.clipControlEXT(x.LOWER_LEFT_EXT,x.NEGATIVE_ONE_TO_ONE_EXT);let E=we;we=null,this.setClear(E)}Re=ie},getReversed:function(){return Re},setTest:function(ie){ie?he(n.DEPTH_TEST):_e(n.DEPTH_TEST)},setMask:function(ie){ne!==ie&&!W&&(n.depthMask(ie),ne=ie)},setFunc:function(ie){if(Re&&(ie=q3[ie]),de!==ie){switch(ie){case Hc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case Zc:n.depthFunc(n.GREATER);break;case Jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=ie}},setLocked:function(ie){W=ie},setClear:function(ie){we!==ie&&(Re&&(ie=1-ie),n.clearDepth(ie),we=ie)},reset:function(){W=!1,ne=null,de=null,we=null,Re=!1}}}function s(){let W=!1,Re=null,ne=null,de=null,we=null,ie=null,x=null,E=null,w=null;return{setTest:function(A){W||(A?he(n.STENCIL_TEST):_e(n.STENCIL_TEST))},setMask:function(A){Re!==A&&!W&&(n.stencilMask(A),Re=A)},setFunc:function(A,V,z){(ne!==A||de!==V||we!==z)&&(n.stencilFunc(A,V,z),ne=A,de=V,we=z)},setOp:function(A,V,z){(ie!==A||x!==V||E!==z)&&(n.stencilOp(A,V,z),ie=A,x=V,E=z)},setLocked:function(A){W=A},setClear:function(A){w!==A&&(n.clearStencil(A),w=A)},reset:function(){W=!1,Re=null,ne=null,de=null,we=null,ie=null,x=null,E=null,w=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,h=new WeakMap,u={},c={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,S=null,y=null,N=null,F=null,C=new Ut(0,0,0),U=0,R=!1,P=null,L=null,T=null,D=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,Y=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=Y>=2);let Z=null,J={},be=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Ae=new Sn().fromArray(be),Q=new Sn().fromArray(ce);function te(W,Re,ne,de){let we=new Uint8Array(4),ie=n.createTexture();n.bindTexture(W,ie),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let x=0;x<ne;x++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Re+x,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return ie}let fe={};fe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(n.DEPTH_TEST),o.setFunc(Dr),Xe(!1),Je(wu),he(n.CULL_FACE),$(Us);function he(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function _e(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function ze(W,Re){return c[W]!==Re?(n.bindFramebuffer(W,Re),c[W]=Re,W===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=Re),W===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=Re),!0):!1}function pe(W,Re){let ne=p,de=!1;if(W){ne=d.get(Re),ne===void 0&&(ne=[],d.set(Re,ne));let we=W.textures;if(ne.length!==we.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,x=we.length;ie<x;ie++)ne[ie]=n.COLOR_ATTACHMENT0+ie;ne.length=we.length,de=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,de=!0);de&&n.drawBuffers(ne)}function Fe(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let Ne={[ir]:n.FUNC_ADD,[W0]:n.FUNC_SUBTRACT,[q0]:n.FUNC_REVERSE_SUBTRACT};Ne[X0]=n.MIN,Ne[Y0]=n.MAX;let Pe={[Z0]:n.ZERO,[J0]:n.ONE,[$0]:n.SRC_COLOR,[fc]:n.SRC_ALPHA,[np]:n.SRC_ALPHA_SATURATE,[ep]:n.DST_COLOR,[j0]:n.DST_ALPHA,[K0]:n.ONE_MINUS_SRC_COLOR,[uc]:n.ONE_MINUS_SRC_ALPHA,[tp]:n.ONE_MINUS_DST_COLOR,[Q0]:n.ONE_MINUS_DST_ALPHA,[ip]:n.CONSTANT_COLOR,[sp]:n.ONE_MINUS_CONSTANT_COLOR,[rp]:n.CONSTANT_ALPHA,[op]:n.ONE_MINUS_CONSTANT_ALPHA};function $(W,Re,ne,de,we,ie,x,E,w,A){if(W===Us){v===!0&&(_e(n.BLEND),v=!1);return}if(v===!1&&(he(n.BLEND),v=!0),W!==H0){if(W!==m||A!==R){if((f!==ir||y!==ir)&&(n.blendEquation(n.FUNC_ADD),f=ir,y=ir),A)switch(W){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,S=null,N=null,F=null,C.set(0,0,0),U=0,m=W,R=A}return}we=we||Re,ie=ie||ne,x=x||de,(Re!==f||we!==y)&&(n.blendEquationSeparate(Ne[Re],Ne[we]),f=Re,y=we),(ne!==M||de!==S||ie!==N||x!==F)&&(n.blendFuncSeparate(Pe[ne],Pe[de],Pe[ie],Pe[x]),M=ne,S=de,N=ie,F=x),(E.equals(C)===!1||w!==U)&&(n.blendColor(E.r,E.g,E.b,w),C.copy(E),U=w),m=W,R=!1}function Ve(W,Re){W.side===En?_e(n.CULL_FACE):he(n.CULL_FACE);let ne=W.side===ii;Re&&(ne=!ne),Xe(ne),W.blending===Lr&&W.transparent===!1?$(Us):$(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let de=W.stencilWrite;a.setTest(de),de&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),nt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):_e(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(W){P!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),P=W)}function Je(W){W!==z0?(he(n.CULL_FACE),W!==L&&(W===wu?n.cullFace(n.BACK):W===V0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_e(n.CULL_FACE),L=W}function He(W){W!==T&&(I&&n.lineWidth(W),T=W)}function nt(W,Re,ne){W?(he(n.POLYGON_OFFSET_FILL),(D!==Re||B!==ne)&&(n.polygonOffset(Re,ne),D=Re,B=ne)):_e(n.POLYGON_OFFSET_FILL)}function oe(W){W?he(n.SCISSOR_TEST):_e(n.SCISSOR_TEST)}function b(W){W===void 0&&(W=n.TEXTURE0+X-1),Z!==W&&(n.activeTexture(W),Z=W)}function _(W,Re,ne){ne===void 0&&(Z===null?ne=n.TEXTURE0+X-1:ne=Z);let de=J[ne];de===void 0&&(de={type:void 0,texture:void 0},J[ne]=de),(de.type!==W||de.texture!==Re)&&(Z!==ne&&(n.activeTexture(ne),Z=ne),n.bindTexture(W,Re||fe[W]),de.type=W,de.texture=Re)}function ee(){let W=J[Z];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function re(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ge(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ke(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function je(W){Ae.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),Ae.copy(W))}function O(W){Q.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Q.copy(W))}function le(W,Re){let ne=h.get(Re);ne===void 0&&(ne=new WeakMap,h.set(Re,ne));let de=ne.get(W);de===void 0&&(de=n.getUniformBlockIndex(Re,W.name),ne.set(W,de))}function me(W,Re){let de=h.get(Re).get(W);l.get(Re)!==de&&(n.uniformBlockBinding(Re,de,W.__bindingPointIndex),l.set(Re,de))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Z=null,J={},c={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,S=null,y=null,N=null,F=null,C=new Ut(0,0,0),U=0,R=!1,P=null,L=null,T=null,D=null,B=null,Ae.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:_e,bindFramebuffer:ze,drawBuffers:pe,useProgram:Fe,setBlending:$,setMaterial:Ve,setFlipSided:Xe,setCullFace:Je,setLineWidth:He,setPolygonOffset:nt,setScissorTest:oe,activeTexture:b,bindTexture:_,unbindTexture:ee,compressedTexImage2D:re,compressedTexImage3D:ue,texImage2D:Ze,texImage3D:Qe,updateUBOMapping:le,uniformBlockBinding:me,texStorage2D:Ke,texStorage3D:De,texSubImage2D:ge,texSubImage3D:Ge,compressedTexSubImage2D:Te,compressedTexSubImage3D:Oe,scissor:je,viewport:O,reset:Se}}function Y3(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,u=new WeakMap,c,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):No("canvas")}function v(b,_,ee){let re=1,ue=oe(b);if((ue.width>ee||ue.height>ee)&&(re=ee/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ge=Math.floor(re*ue.width),Ge=Math.floor(re*ue.height);c===void 0&&(c=g(ge,Ge));let Te=_?g(ge,Ge):c;return Te.width=ge,Te.height=Ge,Te.getContext("2d").drawImage(b,0,0,ge,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ge+"x"+Ge+")."),Te}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){n.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(b,_,ee,re,ue=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ge=_;if(_===n.RED&&(ee===n.FLOAT&&(ge=n.R32F),ee===n.HALF_FLOAT&&(ge=n.R16F),ee===n.UNSIGNED_BYTE&&(ge=n.R8)),_===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ge=n.R8UI),ee===n.UNSIGNED_SHORT&&(ge=n.R16UI),ee===n.UNSIGNED_INT&&(ge=n.R32UI),ee===n.BYTE&&(ge=n.R8I),ee===n.SHORT&&(ge=n.R16I),ee===n.INT&&(ge=n.R32I)),_===n.RG&&(ee===n.FLOAT&&(ge=n.RG32F),ee===n.HALF_FLOAT&&(ge=n.RG16F),ee===n.UNSIGNED_BYTE&&(ge=n.RG8)),_===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ge=n.RG8UI),ee===n.UNSIGNED_SHORT&&(ge=n.RG16UI),ee===n.UNSIGNED_INT&&(ge=n.RG32UI),ee===n.BYTE&&(ge=n.RG8I),ee===n.SHORT&&(ge=n.RG16I),ee===n.INT&&(ge=n.RG32I)),_===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),ee===n.UNSIGNED_INT&&(ge=n.RGB32UI),ee===n.BYTE&&(ge=n.RGB8I),ee===n.SHORT&&(ge=n.RGB16I),ee===n.INT&&(ge=n.RGB32I)),_===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),ee===n.UNSIGNED_INT&&(ge=n.RGBA32UI),ee===n.BYTE&&(ge=n.RGBA8I),ee===n.SHORT&&(ge=n.RGBA16I),ee===n.INT&&(ge=n.RGBA32I)),_===n.RGB&&ee===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),_===n.RGBA){let Ge=ue?Ra:Yt.getTransfer(re);ee===n.FLOAT&&(ge=n.RGBA32F),ee===n.HALF_FLOAT&&(ge=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(ge=Ge===sn?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function y(b,_){let ee;return b?_===null||_===lr||_===Hr?ee=n.DEPTH24_STENCIL8:_===cs?ee=n.DEPTH32F_STENCIL8:_===Ho&&(ee=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===lr||_===Hr?ee=n.DEPTH_COMPONENT24:_===cs?ee=n.DEPTH_COMPONENT32F:_===Ho&&(ee=n.DEPTH_COMPONENT16),ee}function N(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ei&&b.minFilter!==$n?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function F(b){let _=b.target;_.removeEventListener("dispose",F),U(_),_.isVideoTexture&&u.delete(_)}function C(b){let _=b.target;_.removeEventListener("dispose",C),P(_)}function U(b){let _=i.get(b);if(_.__webglInit===void 0)return;let ee=b.source,re=d.get(ee);if(re){let ue=re[_.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&R(b),Object.keys(re).length===0&&d.delete(ee)}i.remove(b)}function R(b){let _=i.get(b);n.deleteTexture(_.__webglTexture);let ee=b.source,re=d.get(ee);delete re[_.__cacheKey],o.memory.textures--}function P(b){let _=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(_.__webglFramebuffer[re]))for(let ue=0;ue<_.__webglFramebuffer[re].length;ue++)n.deleteFramebuffer(_.__webglFramebuffer[re][ue]);else n.deleteFramebuffer(_.__webglFramebuffer[re]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[re])}else{if(Array.isArray(_.__webglFramebuffer))for(let re=0;re<_.__webglFramebuffer.length;re++)n.deleteFramebuffer(_.__webglFramebuffer[re]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let re=0;re<_.__webglColorRenderbuffer.length;re++)_.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[re]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ee=b.textures;for(let re=0,ue=ee.length;re<ue;re++){let ge=i.get(ee[re]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(ee[re])}i.remove(b)}let L=0;function T(){L=0}function D(){let b=L;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),L+=1,b}function B(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function X(b,_){let ee=i.get(b);if(b.isVideoTexture&&He(b),b.isRenderTargetTexture===!1&&b.version>0&&ee.__version!==b.version){let re=b.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(ee,b,_);return}}t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+_)}function I(b,_){let ee=i.get(b);if(b.version>0&&ee.__version!==b.version){Q(ee,b,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+_)}function Y(b,_){let ee=i.get(b);if(b.version>0&&ee.__version!==b.version){Q(ee,b,_);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+_)}function H(b,_){let ee=i.get(b);if(b.version>0&&ee.__version!==b.version){te(ee,b,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+_)}let Z={[Rs]:n.REPEAT,[is]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},J={[Ei]:n.NEAREST,[gp]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Qc]:n.LINEAR_MIPMAP_NEAREST,[ar]:n.LINEAR_MIPMAP_LINEAR},be={[_p]:n.NEVER,[Ap]:n.ALWAYS,[bp]:n.LESS,[zu]:n.LEQUAL,[Mp]:n.EQUAL,[Tp]:n.GEQUAL,[Sp]:n.GREATER,[wp]:n.NOTEQUAL};function ce(b,_){if(_.type===cs&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===$n||_.magFilter===Qc||_.magFilter===Ka||_.magFilter===ar||_.minFilter===$n||_.minFilter===Qc||_.minFilter===Ka||_.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Z[_.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Z[_.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Z[_.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,J[_.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,J[_.minFilter]),_.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ei||_.minFilter!==Ka&&_.minFilter!==ar||_.type===cs&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ae(b,_){let ee=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",F));let re=_.source,ue=d.get(re);ue===void 0&&(ue={},d.set(re,ue));let ge=B(_);if(ge!==b.__cacheKey){ue[ge]===void 0&&(ue[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[ge].usedTimes++;let Ge=ue[b.__cacheKey];Ge!==void 0&&(ue[b.__cacheKey].usedTimes--,Ge.usedTimes===0&&R(_)),b.__cacheKey=ge,b.__webglTexture=ue[ge].texture}return ee}function Q(b,_,ee){let re=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=n.TEXTURE_3D);let ue=Ae(b,_),ge=_.source;t.bindTexture(re,b.__webglTexture,n.TEXTURE0+ee);let Ge=i.get(ge);if(ge.version!==Ge.__version||ue===!0){t.activeTexture(n.TEXTURE0+ee);let Te=Yt.getPrimaries(Yt.workingColorSpace),Oe=_.colorSpace===Li?null:Yt.getPrimaries(_.colorSpace),Ke=_.colorSpace===Li||Te===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let De=v(_.image,!1,s.maxTextureSize);De=nt(_,De);let Ze=r.convert(_.format,_.colorSpace),Qe=r.convert(_.type),je=S(_.internalFormat,Ze,Qe,_.colorSpace,_.isVideoTexture);ce(re,_);let O,le=_.mipmaps,me=_.isVideoTexture!==!0,Se=Ge.__version===void 0||ue===!0,W=ge.dataReady,Re=N(_,De);if(_.isDepthTexture)je=y(_.format===Ur,_.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,je,De.width,De.height):t.texImage2D(n.TEXTURE_2D,0,je,De.width,De.height,0,Ze,Qe,null));else if(_.isDataTexture)if(le.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,Re,je,le[0].width,le[0].height);for(let ne=0,de=le.length;ne<de;ne++)O=le[ne],me?W&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,O.width,O.height,Ze,Qe,O.data):t.texImage2D(n.TEXTURE_2D,ne,je,O.width,O.height,0,Ze,Qe,O.data);_.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,Re,je,De.width,De.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,De.width,De.height,Ze,Qe,De.data)):t.texImage2D(n.TEXTURE_2D,0,je,De.width,De.height,0,Ze,Qe,De.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,je,le[0].width,le[0].height,De.depth);for(let ne=0,de=le.length;ne<de;ne++)if(O=le[ne],_.format!==Pi)if(Ze!==null)if(me){if(W)if(_.layerUpdates.size>0){let we=Yu(O.width,O.height,_.format,_.type);for(let ie of _.layerUpdates){let x=O.data.subarray(ie*we/O.data.BYTES_PER_ELEMENT,(ie+1)*we/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,ie,O.width,O.height,1,Ze,x)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,O.width,O.height,De.depth,Ze,O.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,je,O.width,O.height,De.depth,0,O.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,O.width,O.height,De.depth,Ze,Qe,O.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,je,O.width,O.height,De.depth,0,Ze,Qe,O.data)}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,Re,je,le[0].width,le[0].height);for(let ne=0,de=le.length;ne<de;ne++)O=le[ne],_.format!==Pi?Ze!==null?me?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,O.width,O.height,Ze,O.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,je,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?W&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,O.width,O.height,Ze,Qe,O.data):t.texImage2D(n.TEXTURE_2D,ne,je,O.width,O.height,0,Ze,Qe,O.data)}else if(_.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,je,De.width,De.height,De.depth),W)if(_.layerUpdates.size>0){let ne=Yu(De.width,De.height,_.format,_.type);for(let de of _.layerUpdates){let we=De.data.subarray(de*ne/De.data.BYTES_PER_ELEMENT,(de+1)*ne/De.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,De.width,De.height,1,Ze,Qe,we)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,De.width,De.height,De.depth,Ze,Qe,De.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,je,De.width,De.height,De.depth,0,Ze,Qe,De.data);else if(_.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,Re,je,De.width,De.height,De.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,De.width,De.height,De.depth,Ze,Qe,De.data)):t.texImage3D(n.TEXTURE_3D,0,je,De.width,De.height,De.depth,0,Ze,Qe,De.data);else if(_.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,Re,je,De.width,De.height);else{let ne=De.width,de=De.height;for(let we=0;we<Re;we++)t.texImage2D(n.TEXTURE_2D,we,je,ne,de,0,Ze,Qe,null),ne>>=1,de>>=1}}else if(le.length>0){if(me&&Se){let ne=oe(le[0]);t.texStorage2D(n.TEXTURE_2D,Re,je,ne.width,ne.height)}for(let ne=0,de=le.length;ne<de;ne++)O=le[ne],me?W&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Ze,Qe,O):t.texImage2D(n.TEXTURE_2D,ne,je,Ze,Qe,O);_.generateMipmaps=!1}else if(me){if(Se){let ne=oe(De);t.texStorage2D(n.TEXTURE_2D,Re,je,ne.width,ne.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,Qe,De)}else t.texImage2D(n.TEXTURE_2D,0,je,Ze,Qe,De);m(_)&&f(re),Ge.__version=ge.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function te(b,_,ee){if(_.image.length!==6)return;let re=Ae(b,_),ue=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+ee);let ge=i.get(ue);if(ue.version!==ge.__version||re===!0){t.activeTexture(n.TEXTURE0+ee);let Ge=Yt.getPrimaries(Yt.workingColorSpace),Te=_.colorSpace===Li?null:Yt.getPrimaries(_.colorSpace),Oe=_.colorSpace===Li||Ge===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ke=_.isCompressedTexture||_.image[0].isCompressedTexture,De=_.image[0]&&_.image[0].isDataTexture,Ze=[];for(let de=0;de<6;de++)!Ke&&!De?Ze[de]=v(_.image[de],!0,s.maxCubemapSize):Ze[de]=De?_.image[de].image:_.image[de],Ze[de]=nt(_,Ze[de]);let Qe=Ze[0],je=r.convert(_.format,_.colorSpace),O=r.convert(_.type),le=S(_.internalFormat,je,O,_.colorSpace),me=_.isVideoTexture!==!0,Se=ge.__version===void 0||re===!0,W=ue.dataReady,Re=N(_,Qe);ce(n.TEXTURE_CUBE_MAP,_);let ne;if(Ke){me&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,le,Qe.width,Qe.height);for(let de=0;de<6;de++){ne=Ze[de].mipmaps;for(let we=0;we<ne.length;we++){let ie=ne[we];_.format!==Pi?je!==null?me?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,0,0,ie.width,ie.height,je,ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,le,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,0,0,ie.width,ie.height,je,O,ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we,le,ie.width,ie.height,0,je,O,ie.data)}}}else{if(ne=_.mipmaps,me&&Se){ne.length>0&&Re++;let de=oe(Ze[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,le,de.width,de.height)}for(let de=0;de<6;de++)if(De){me?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ze[de].width,Ze[de].height,je,O,Ze[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,Ze[de].width,Ze[de].height,0,je,O,Ze[de].data);for(let we=0;we<ne.length;we++){let x=ne[we].image[de].image;me?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,0,0,x.width,x.height,je,O,x.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,le,x.width,x.height,0,je,O,x.data)}}else{me?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,je,O,Ze[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,le,je,O,Ze[de]);for(let we=0;we<ne.length;we++){let ie=ne[we];me?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,0,0,je,O,ie.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,we+1,le,je,O,ie.image[de])}}}m(_)&&f(n.TEXTURE_CUBE_MAP),ge.__version=ue.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function fe(b,_,ee,re,ue,ge){let Ge=r.convert(ee.format,ee.colorSpace),Te=r.convert(ee.type),Oe=S(ee.internalFormat,Ge,Te,ee.colorSpace),Ke=i.get(_),De=i.get(ee);if(De.__renderTarget=_,!Ke.__hasExternalTextures){let Ze=Math.max(1,_.width>>ge),Qe=Math.max(1,_.height>>ge);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ge,Oe,Ze,Qe,_.depth,0,Ge,Te,null):t.texImage2D(ue,ge,Oe,Ze,Qe,0,Ge,Te,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),Je(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ue,De.__webglTexture,0,Xe(_)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ue,De.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(b,_,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,b),_.depthBuffer){let re=_.depthTexture,ue=re&&re.isDepthTexture?re.type:null,ge=y(_.stencilBuffer,ue),Ge=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=Xe(_);Je(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te,ge,_.width,_.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ge,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ge,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,b)}else{let re=_.textures;for(let ue=0;ue<re.length;ue++){let ge=re[ue],Ge=r.convert(ge.format,ge.colorSpace),Te=r.convert(ge.type),Oe=S(ge.internalFormat,Ge,Te,ge.colorSpace),Ke=Xe(_);ee&&Je(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Oe,_.width,_.height):Je(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,Oe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(_.depthTexture);re.__renderTarget=_,(!re.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),X(_.depthTexture,0);let ue=re.__webglTexture,ge=Xe(_);if(_.depthTexture.format===Pr)Je(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(_.depthTexture.format===Ur)Je(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ze(b){let _=i.get(b),ee=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let re=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let ue=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),_.__depthDisposeCallback=ue}_.__boundDepthTexture=re}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");_e(_.__webglFramebuffer,b)}else if(ee){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=n.createRenderbuffer(),he(_.__webglDepthbuffer[re],b,!1);else{let ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),he(_.__webglDepthbuffer,b,!1);else{let re=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(b,_,ee){let re=i.get(b);_!==void 0&&fe(re.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ze(b)}function Fe(b){let _=b.texture,ee=i.get(b),re=i.get(_);b.addEventListener("dispose",C);let ue=b.textures,ge=b.isWebGLCubeRenderTarget===!0,Ge=ue.length>1;if(Ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=_.version,o.memory.textures++),ge){ee.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(_.mipmaps&&_.mipmaps.length>0){ee.__webglFramebuffer[Te]=[];for(let Oe=0;Oe<_.mipmaps.length;Oe++)ee.__webglFramebuffer[Te][Oe]=n.createFramebuffer()}else ee.__webglFramebuffer[Te]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Te=0;Te<_.mipmaps.length;Te++)ee.__webglFramebuffer[Te]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let Te=0,Oe=ue.length;Te<Oe;Te++){let Ke=i.get(ue[Te]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&Je(b)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Te=0;Te<ue.length;Te++){let Oe=ue[Te];ee.__webglColorRenderbuffer[Te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[Te]);let Ke=r.convert(Oe.format,Oe.colorSpace),De=r.convert(Oe.type),Ze=S(Oe.internalFormat,Ke,De,Oe.colorSpace,b.isXRRenderTarget===!0),Qe=Xe(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,Ze,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,ee.__webglColorRenderbuffer[Te])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),he(ee.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ce(n.TEXTURE_CUBE_MAP,_);for(let Te=0;Te<6;Te++)if(_.mipmaps&&_.mipmaps.length>0)for(let Oe=0;Oe<_.mipmaps.length;Oe++)fe(ee.__webglFramebuffer[Te][Oe],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe);else fe(ee.__webglFramebuffer[Te],b,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(_)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Te=0,Oe=ue.length;Te<Oe;Te++){let Ke=ue[Te],De=i.get(Ke);t.bindTexture(n.TEXTURE_2D,De.__webglTexture),ce(n.TEXTURE_2D,Ke),fe(ee.__webglFramebuffer,b,Ke,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,0),m(Ke)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Te=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Te=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,re.__webglTexture),ce(Te,_),_.mipmaps&&_.mipmaps.length>0)for(let Oe=0;Oe<_.mipmaps.length;Oe++)fe(ee.__webglFramebuffer[Oe],b,_,n.COLOR_ATTACHMENT0,Te,Oe);else fe(ee.__webglFramebuffer,b,_,n.COLOR_ATTACHMENT0,Te,0);m(_)&&f(Te),t.unbindTexture()}b.depthBuffer&&ze(b)}function Ne(b){let _=b.textures;for(let ee=0,re=_.length;ee<re;ee++){let ue=_[ee];if(m(ue)){let ge=M(b),Ge=i.get(ue).__webglTexture;t.bindTexture(ge,Ge),f(ge),t.unbindTexture()}}}let Pe=[],$=[];function Ve(b){if(b.samples>0){if(Je(b)===!1){let _=b.textures,ee=b.width,re=b.height,ue=n.COLOR_BUFFER_BIT,ge=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(b),Te=_.length>1;if(Te)for(let Oe=0;Oe<_.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Oe=0;Oe<_.length;Oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),Te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);let Ke=i.get(_[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,ee,re,0,0,ee,re,ue,n.NEAREST),l===!0&&(Pe.length=0,$.length=0,Pe.push(n.COLOR_ATTACHMENT0+Oe),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Pe.push(ge),$.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Te)for(let Oe=0;Oe<_.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);let Ke=i.get(_[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Xe(b){return Math.min(s.maxSamples,b.samples)}function Je(b){let _=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function He(b){let _=o.render.frame;u.get(b)!==_&&(u.set(b,_),b.update())}function nt(b,_){let ee=b.colorSpace,re=b.format,ue=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||ee!==Nr&&ee!==Li&&(Yt.getTransfer(ee)===sn?(re!==Pi||ue!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),_}function oe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=T,this.setTexture2D=X,this.setTexture2DArray=I,this.setTexture3D=Y,this.setTextureCube=H,this.rebindTextures=pe,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Je}function Z3(n,e){function t(i,s=Li){let r,o=Yt.getTransfer(s);if(i===ls)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.BYTE;if(i===Iu)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===cs)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===Pi)return n.RGBA;if(i===Uu)return n.LUMINANCE;if(i===Nu)return n.LUMINANCE_ALPHA;if(i===Pr)return n.DEPTH_COMPONENT;if(i===Ur)return n.DEPTH_STENCIL;if(i===Fu)return n.RED;if(i===ih)return n.RED_INTEGER;if(i===ku)return n.RG;if(i===sh)return n.RG_INTEGER;if(i===rh)return n.RGBA_INTEGER;if(i===ja||i===Qa||i===el||i===tl)if(o===sn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===ah||i===lh||i===ch)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===fh||i===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===fh)return o===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Ah)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ah)return o===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nl||i===Eh||i===Ch)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===nl)return o===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ou||i===Rh||i===Ih||i===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var J3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$3=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new ni,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:J3,fragmentShader:$3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends Is{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,u=null,c=null,d=null,p=null,g=null,v=new od,m=t.getContextAttributes(),f=null,M=null,S=[],y=[],N=new pt,F=null,C=new Fn;C.viewport=new Sn;let U=new Fn;U.viewport=new Sn;let R=[C,U],P=new Vc,L=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=S[Q];return te===void 0&&(te=new ko,S[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=S[Q];return te===void 0&&(te=new ko,S[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=S[Q];return te===void 0&&(te=new ko,S[Q]=te),te.getHandSpace()};function D(Q){let te=y.indexOf(Q.inputSource);if(te===-1)return;let fe=S[te];fe!==void 0&&(fe.update(Q.inputSource,Q.frame,h||o),fe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let Q=0;Q<S.length;Q++){let te=y[Q];te!==null&&(y[Q]=null,S[Q].disconnect(te))}L=null,T=null,v.reset(),e.setRenderTarget(f),p=null,d=null,c=null,s=null,M=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(N),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,he=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=m.stencil?Ur:Pr,he=m.stencil?Hr:lr);let ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};c=new XRWebGLBinding(s,t),d=c.createProjectionLayer(ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new _i(d.textureWidth,d.textureHeight,{format:Pi,type:ls,depthTexture:new Va(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new _i(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:ls,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Q){for(let te=0;te<Q.removed.length;te++){let fe=Q.removed[te],he=y.indexOf(fe);he>=0&&(y[he]=null,S[he].disconnect(fe))}for(let te=0;te<Q.added.length;te++){let fe=Q.added[te],he=y.indexOf(fe);if(he===-1){for(let ze=0;ze<S.length;ze++)if(ze>=y.length){y.push(fe),he=ze;break}else if(y[ze]===null){y[ze]=fe,he=ze;break}if(he===-1)break}let _e=S[he];_e&&_e.connect(fe)}}let I=new ve,Y=new ve;function H(Q,te,fe){I.setFromMatrixPosition(te.matrixWorld),Y.setFromMatrixPosition(fe.matrixWorld);let he=I.distanceTo(Y),_e=te.projectionMatrix.elements,ze=fe.projectionMatrix.elements,pe=_e[14]/(_e[10]-1),Fe=_e[14]/(_e[10]+1),Ne=(_e[9]+1)/_e[5],Pe=(_e[9]-1)/_e[5],$=(_e[8]-1)/_e[0],Ve=(ze[8]+1)/ze[0],Xe=pe*$,Je=pe*Ve,He=he/(-$+Ve),nt=He*-$;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(nt),Q.translateZ(He),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),_e[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let oe=pe+He,b=Fe+He,_=Xe-nt,ee=Je+(he-nt),re=Ne*Fe/b*oe,ue=Pe*Fe/b*oe;Q.projectionMatrix.makePerspective(_,ee,re,ue,oe,b),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Z(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let te=Q.near,fe=Q.far;v.texture!==null&&(v.depthNear>0&&(te=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),P.near=U.near=C.near=te,P.far=U.far=C.far=fe,(L!==P.near||T!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,T=P.far),C.layers.mask=Q.layers.mask|2,U.layers.mask=Q.layers.mask|4,P.layers.mask=C.layers.mask|U.layers.mask;let he=Q.parent,_e=P.cameras;Z(P,he);for(let ze=0;ze<_e.length;ze++)Z(_e[ze],he);_e.length===2?H(P,C,U):P.projectionMatrix.copy(C.projectionMatrix),J(Q,P,he)};function J(Q,te,fe){fe===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(fe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=mc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)};let be=null;function ce(Q,te){if(u=te.getViewerPose(h||o),g=te,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let he=!1;fe.length!==P.cameras.length&&(P.cameras.length=0,he=!0);for(let pe=0;pe<fe.length;pe++){let Fe=fe[pe],Ne=null;if(p!==null)Ne=p.getViewport(Fe);else{let $=c.getViewSubImage(d,Fe);Ne=$.viewport,pe===0&&(e.setRenderTargetTextures(M,$.colorTexture,d.ignoreDepthValues?void 0:$.depthStencilTexture),e.setRenderTarget(M))}let Pe=R[pe];Pe===void 0&&(Pe=new Fn,Pe.layers.enable(pe),Pe.viewport=new Sn,R[pe]=Pe),Pe.matrix.fromArray(Fe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Fe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),pe===0&&(P.matrix.copy(Pe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),he===!0&&P.cameras.push(Pe)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&c){let pe=c.getDepthInformation(fe[0]);pe&&pe.isValid&&pe.texture&&v.init(e,pe,s.renderState)}}for(let fe=0;fe<S.length;fe++){let he=y[fe],_e=S[fe];he!==null&&_e!==void 0&&_e.update(he,te,h||o)}be&&be(Q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ae=new i1;Ae.setAnimationLoop(ce),this.setAnimationLoop=function(Q){be=Q},this.dispose=function(){}}},Xr=new Yi,K3=new pn;function j3(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Hu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),c(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ii&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ii&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,Xr.copy(y),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),m.envMapRotation.value.setFromMatrix4(K3.makeRotationFromEuler(Xr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function c(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ii&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let y=S.program;i.uniformBlockBinding(M,y)}function h(M,S){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));let N=S.program;i.updateUBOMapping(M,N);let F=e.render.frame;r[M.id]!==F&&(d(M),r[M.id]=F)}function u(M){let S=c();M.__bindingPointIndex=S;let y=n.createBuffer(),N=M.__size,F=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,N,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function c(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],y=M.uniforms,N=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let F=0,C=y.length;F<C;F++){let U=Array.isArray(y[F])?y[F]:[y[F]];for(let R=0,P=U.length;R<P;R++){let L=U[R];if(p(L,F,R,N)===!0){let T=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],B=0;for(let X=0;X<D.length;X++){let I=D[X],Y=v(I);typeof I=="number"||typeof I=="boolean"?(L.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,T+B,L.__data)):I.isMatrix3?(L.__data[0]=I.elements[0],L.__data[1]=I.elements[1],L.__data[2]=I.elements[2],L.__data[3]=0,L.__data[4]=I.elements[3],L.__data[5]=I.elements[4],L.__data[6]=I.elements[5],L.__data[7]=0,L.__data[8]=I.elements[6],L.__data[9]=I.elements[7],L.__data[10]=I.elements[8],L.__data[11]=0):(I.toArray(L.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,S,y,N){let F=M.value,C=S+"_"+y;if(N[C]===void 0)return typeof F=="number"||typeof F=="boolean"?N[C]=F:N[C]=F.clone(),!0;{let U=N[C];if(typeof F=="number"||typeof F=="boolean"){if(U!==F)return N[C]=F,!0}else if(U.equals(F)===!1)return U.copy(F),!0}return!1}function g(M){let S=M.uniforms,y=0,N=16;for(let C=0,U=S.length;C<U;C++){let R=Array.isArray(S[C])?S[C]:[S[C]];for(let P=0,L=R.length;P<L;P++){let T=R[P],D=Array.isArray(T.value)?T.value:[T.value];for(let B=0,X=D.length;B<X;B++){let I=D[B],Y=v(I),H=y%N,Z=H%Y.boundary,J=H+Z;y+=Z,J!==0&&N-J<Y.storage&&(y+=N-J),T.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=y,y+=Y.storage}}}let F=y%N;return F>0&&(y+=N-F),M.__size=y,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Oh=class{constructor(e={}){let{canvas:t=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this.toneMapping=Ns,this.toneMappingExposure=1;let y=this,N=!1,F=0,C=0,U=null,R=-1,P=null,L=new Sn,T=new Sn,D=null,B=new Ut(0),X=0,I=t.width,Y=t.height,H=1,Z=null,J=null,be=new Sn(0,0,I,Y),ce=new Sn(0,0,I,Y),Ae=!1,Q=new Bo,te=!1,fe=!1;this.transmissionResolutionScale=1;let he=new pn,_e=new pn,ze=new ve,pe=new Sn,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return U===null?H:1}let $=i;function Ve(G,Me){return t.getContext(G,Me)}try{let G={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gc}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ie,!1),$===null){let Me="webgl2";if($=Ve(Me,G),$===null)throw Ve(Me)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(G){throw console.error("THREE.WebGLRenderer: "+G.message),G}let Xe,Je,He,nt,oe,b,_,ee,re,ue,ge,Ge,Te,Oe,Ke,De,Ze,Qe,je,O,le,me,Se,W;function Re(){Xe=new xv($),Xe.init(),me=new Z3($,Xe),Je=new hv($,Xe,e,me),He=new X3($,Xe),Je.reverseDepthBuffer&&d&&He.buffers.depth.setReversed(!0),nt=new _v($),oe=new D3,b=new Y3($,Xe,He,oe,Je,me,nt),_=new uv(y),ee=new gv(y),re=new A2($),Se=new lv($,re),ue=new vv($,re,nt,Se),ge=new Mv($,ue,re,nt),je=new bv($,Je,b),De=new fv(oe),Ge=new L3(y,_,ee,Xe,Je,Se,De),Te=new j3(y,oe),Oe=new N3,Ke=new V3(Xe),Qe=new av(y,_,ee,He,ge,p,l),Ze=new W3(y,ge,Je),W=new Q3($,nt,Je,He),O=new cv($,Xe,nt),le=new yv($,Xe,nt),nt.programs=Ge.programs,y.capabilities=Je,y.extensions=Xe,y.properties=oe,y.renderLists=Oe,y.shadowMap=Ze,y.state=He,y.info=nt}Re();let ne=new ad(y,$);this.xr=ne,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let G=Xe.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=Xe.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(G){G!==void 0&&(H=G,this.setSize(I,Y,!1))},this.getSize=function(G){return G.set(I,Y)},this.setSize=function(G,Me,Ie=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=G,Y=Me,t.width=Math.floor(G*H),t.height=Math.floor(Me*H),Ie===!0&&(t.style.width=G+"px",t.style.height=Me+"px"),this.setViewport(0,0,G,Me)},this.getDrawingBufferSize=function(G){return G.set(I*H,Y*H).floor()},this.setDrawingBufferSize=function(G,Me,Ie){I=G,Y=Me,H=Ie,t.width=Math.floor(G*Ie),t.height=Math.floor(Me*Ie),this.setViewport(0,0,G,Me)},this.getCurrentViewport=function(G){return G.copy(L)},this.getViewport=function(G){return G.copy(be)},this.setViewport=function(G,Me,Ie,ke){G.isVector4?be.set(G.x,G.y,G.z,G.w):be.set(G,Me,Ie,ke),He.viewport(L.copy(be).multiplyScalar(H).round())},this.getScissor=function(G){return G.copy(ce)},this.setScissor=function(G,Me,Ie,ke){G.isVector4?ce.set(G.x,G.y,G.z,G.w):ce.set(G,Me,Ie,ke),He.scissor(T.copy(ce).multiplyScalar(H).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(G){He.setScissorTest(Ae=G)},this.setOpaqueSort=function(G){Z=G},this.setTransparentSort=function(G){J=G},this.getClearColor=function(G){return G.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(G=!0,Me=!0,Ie=!0){let ke=0;if(G){let Ee=!1;if(U!==null){let $e=U.texture.format;Ee=$e===rh||$e===sh||$e===ih}if(Ee){let $e=U.texture.type,ot=$e===ls||$e===lr||$e===Ho||$e===Hr||$e===th||$e===nh,et=Qe.getClearColor(),ct=Qe.getClearAlpha(),bt=et.r,wt=et.g,vt=et.b;ot?(g[0]=bt,g[1]=wt,g[2]=vt,g[3]=ct,$.clearBufferuiv($.COLOR,0,g)):(v[0]=bt,v[1]=wt,v[2]=vt,v[3]=ct,$.clearBufferiv($.COLOR,0,v))}else ke|=$.COLOR_BUFFER_BIT}Me&&(ke|=$.DEPTH_BUFFER_BIT),Ie&&(ke|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(ke)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Qe.dispose(),Oe.dispose(),Ke.dispose(),oe.dispose(),_.dispose(),ee.dispose(),ge.dispose(),Se.dispose(),W.dispose(),Ge.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",k),ne.removeEventListener("sessionend",q),j.stop()};function de(G){G.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let G=nt.autoReset,Me=Ze.enabled,Ie=Ze.autoUpdate,ke=Ze.needsUpdate,Ee=Ze.type;Re(),nt.autoReset=G,Ze.enabled=Me,Ze.autoUpdate=Ie,Ze.needsUpdate=ke,Ze.type=Ee}function ie(G){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function x(G){let Me=G.target;Me.removeEventListener("dispose",x),E(Me)}function E(G){w(G),oe.remove(G)}function w(G){let Me=oe.get(G).programs;Me!==void 0&&(Me.forEach(function(Ie){Ge.releaseProgram(Ie)}),G.isShaderMaterial&&Ge.releaseShaderCache(G))}this.renderBufferDirect=function(G,Me,Ie,ke,Ee,$e){Me===null&&(Me=Fe);let ot=Ee.isMesh&&Ee.matrixWorld.determinant()<0,et=We(G,Me,Ie,ke,Ee);He.setMaterial(ke,ot);let ct=Ie.index,bt=1;if(ke.wireframe===!0){if(ct=ue.getWireframeAttribute(Ie),ct===void 0)return;bt=2}let wt=Ie.drawRange,vt=Ie.attributes.position,Nt=wt.start*bt,jt=(wt.start+wt.count)*bt;$e!==null&&(Nt=Math.max(Nt,$e.start*bt),jt=Math.min(jt,($e.start+$e.count)*bt)),ct!==null?(Nt=Math.max(Nt,0),jt=Math.min(jt,ct.count)):vt!=null&&(Nt=Math.max(Nt,0),jt=Math.min(jt,vt.count));let un=jt-Nt;if(un<0||un===1/0)return;Se.setup(Ee,ke,et,Ie,ct);let en,Dt=O;if(ct!==null&&(en=re.get(ct),Dt=le,Dt.setIndex(en)),Ee.isMesh)ke.wireframe===!0?(He.setLineWidth(ke.wireframeLinewidth*Pe()),Dt.setMode($.LINES)):Dt.setMode($.TRIANGLES);else if(Ee.isLine){let Mt=ke.linewidth;Mt===void 0&&(Mt=1),He.setLineWidth(Mt*Pe()),Ee.isLineSegments?Dt.setMode($.LINES):Ee.isLineLoop?Dt.setMode($.LINE_LOOP):Dt.setMode($.LINE_STRIP)}else Ee.isPoints?Dt.setMode($.POINTS):Ee.isSprite&&Dt.setMode($.TRIANGLES);if(Ee.isBatchedMesh)if(Ee._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount,Ee._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Ee._multiDrawStarts,Ee._multiDrawCounts,Ee._multiDrawCount);else{let Mt=Ee._multiDrawStarts,on=Ee._multiDrawCounts,Wt=Ee._multiDrawCount,pi=ct?re.get(ct).bytesPerElement:1,co=oe.get(ke).currentProgram.getUniforms();for(let mi=0;mi<Wt;mi++)co.setValue($,"_gl_DrawID",mi),Dt.render(Mt[mi]/pi,on[mi])}else if(Ee.isInstancedMesh)Dt.renderInstances(Nt,un,Ee.count);else if(Ie.isInstancedBufferGeometry){let Mt=Ie._maxInstanceCount!==void 0?Ie._maxInstanceCount:1/0,on=Math.min(Ie.instanceCount,Mt);Dt.renderInstances(Nt,un,on)}else Dt.render(Nt,un)};function A(G,Me,Ie){G.transparent===!0&&G.side===En&&G.forceSinglePass===!1?(G.side=ii,G.needsUpdate=!0,Le(G,Me,Ie),G.side=Cs,G.needsUpdate=!0,Le(G,Me,Ie),G.side=En):Le(G,Me,Ie)}this.compile=function(G,Me,Ie=null){Ie===null&&(Ie=G),f=Ke.get(Ie),f.init(Me),S.push(f),Ie.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(Me.layers)&&(f.pushLight(Ee),Ee.castShadow&&f.pushShadow(Ee))}),G!==Ie&&G.traverseVisible(function(Ee){Ee.isLight&&Ee.layers.test(Me.layers)&&(f.pushLight(Ee),Ee.castShadow&&f.pushShadow(Ee))}),f.setupLights();let ke=new Set;return G.traverse(function(Ee){if(!(Ee.isMesh||Ee.isPoints||Ee.isLine||Ee.isSprite))return;let $e=Ee.material;if($e)if(Array.isArray($e))for(let ot=0;ot<$e.length;ot++){let et=$e[ot];A(et,Ie,Ee),ke.add(et)}else A($e,Ie,Ee),ke.add($e)}),f=S.pop(),ke},this.compileAsync=function(G,Me,Ie=null){let ke=this.compile(G,Me,Ie);return new Promise(Ee=>{function $e(){if(ke.forEach(function(ot){oe.get(ot).currentProgram.isReady()&&ke.delete(ot)}),ke.size===0){Ee(G);return}setTimeout($e,10)}Xe.get("KHR_parallel_shader_compile")!==null?$e():setTimeout($e,10)})};let V=null;function z(G){V&&V(G)}function k(){j.stop()}function q(){j.start()}let j=new i1;j.setAnimationLoop(z),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(G){V=G,ne.setAnimationLoop(G),G===null?j.stop():j.start()},ne.addEventListener("sessionstart",k),ne.addEventListener("sessionend",q),this.render=function(G,Me){if(Me!==void 0&&Me.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Me.parent===null&&Me.matrixWorldAutoUpdate===!0&&Me.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(Me),Me=ne.getCamera()),G.isScene===!0&&G.onBeforeRender(y,G,Me,U),f=Ke.get(G,S.length),f.init(Me),S.push(f),_e.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),Q.setFromProjectionMatrix(_e),fe=this.localClippingEnabled,te=De.init(this.clippingPlanes,fe),m=Oe.get(G,M.length),m.init(),M.push(m),ne.enabled===!0&&ne.isPresenting===!0){let $e=y.xr.getDepthSensingMesh();$e!==null&&ye($e,Me,-1/0,y.sortObjects)}ye(G,Me,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Z,J),Ne=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ne&&Qe.addToRenderList(m,G),this.info.render.frame++,te===!0&&De.beginShadows();let Ie=f.state.shadowsArray;Ze.render(Ie,G,Me),te===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let ke=m.opaque,Ee=m.transmissive;if(f.setupLights(),Me.isArrayCamera){let $e=Me.cameras;if(Ee.length>0)for(let ot=0,et=$e.length;ot<et;ot++){let ct=$e[ot];xe(ke,Ee,G,ct)}Ne&&Qe.render(G);for(let ot=0,et=$e.length;ot<et;ot++){let ct=$e[ot];se(m,G,ct,ct.viewport)}}else Ee.length>0&&xe(ke,Ee,G,Me),Ne&&Qe.render(G),se(m,G,Me);U!==null&&C===0&&(b.updateMultisampleRenderTarget(U),b.updateRenderTargetMipmap(U)),G.isScene===!0&&G.onAfterRender(y,G,Me),Se.resetDefaultState(),R=-1,P=null,S.pop(),S.length>0?(f=S[S.length-1],te===!0&&De.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ye(G,Me,Ie,ke){if(G.visible===!1)return;if(G.layers.test(Me.layers)){if(G.isGroup)Ie=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(Me);else if(G.isLight)f.pushLight(G),G.castShadow&&f.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||Q.intersectsSprite(G)){ke&&pe.setFromMatrixPosition(G.matrixWorld).applyMatrix4(_e);let ot=ge.update(G),et=G.material;et.visible&&m.push(G,ot,et,Ie,pe.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||Q.intersectsObject(G))){let ot=ge.update(G),et=G.material;if(ke&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),pe.copy(G.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),pe.copy(ot.boundingSphere.center)),pe.applyMatrix4(G.matrixWorld).applyMatrix4(_e)),Array.isArray(et)){let ct=ot.groups;for(let bt=0,wt=ct.length;bt<wt;bt++){let vt=ct[bt],Nt=et[vt.materialIndex];Nt&&Nt.visible&&m.push(G,ot,Nt,Ie,pe.z,vt)}}else et.visible&&m.push(G,ot,et,Ie,pe.z,null)}}let $e=G.children;for(let ot=0,et=$e.length;ot<et;ot++)ye($e[ot],Me,Ie,ke)}function se(G,Me,Ie,ke){let Ee=G.opaque,$e=G.transmissive,ot=G.transparent;f.setupLightsView(Ie),te===!0&&De.setGlobalState(y.clippingPlanes,Ie),ke&&He.viewport(L.copy(ke)),Ee.length>0&&K(Ee,Me,Ie),$e.length>0&&K($e,Me,Ie),ot.length>0&&K(ot,Me,Ie),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function xe(G,Me,Ie,ke){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ke.id]===void 0&&(f.state.transmissionRenderTarget[ke.id]=new _i(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Wo:ls,minFilter:ar,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let $e=f.state.transmissionRenderTarget[ke.id],ot=ke.viewport||L;$e.setSize(ot.z*y.transmissionResolutionScale,ot.w*y.transmissionResolutionScale);let et=y.getRenderTarget();y.setRenderTarget($e),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ne&&Qe.render(Ie);let ct=y.toneMapping;y.toneMapping=Ns;let bt=ke.viewport;if(ke.viewport!==void 0&&(ke.viewport=void 0),f.setupLightsView(ke),te===!0&&De.setGlobalState(y.clippingPlanes,ke),K(G,Ie,ke),b.updateMultisampleRenderTarget($e),b.updateRenderTargetMipmap($e),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let vt=0,Nt=Me.length;vt<Nt;vt++){let jt=Me[vt],un=jt.object,en=jt.geometry,Dt=jt.material,Mt=jt.group;if(Dt.side===En&&un.layers.test(ke.layers)){let on=Dt.side;Dt.side=ii,Dt.needsUpdate=!0,ae(un,Ie,ke,en,Dt,Mt),Dt.side=on,Dt.needsUpdate=!0,wt=!0}}wt===!0&&(b.updateMultisampleRenderTarget($e),b.updateRenderTargetMipmap($e))}y.setRenderTarget(et),y.setClearColor(B,X),bt!==void 0&&(ke.viewport=bt),y.toneMapping=ct}function K(G,Me,Ie){let ke=Me.isScene===!0?Me.overrideMaterial:null;for(let Ee=0,$e=G.length;Ee<$e;Ee++){let ot=G[Ee],et=ot.object,ct=ot.geometry,bt=ke===null?ot.material:ke,wt=ot.group;et.layers.test(Ie.layers)&&ae(et,Me,Ie,ct,bt,wt)}}function ae(G,Me,Ie,ke,Ee,$e){G.onBeforeRender(y,Me,Ie,ke,Ee,$e),G.modelViewMatrix.multiplyMatrices(Ie.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),Ee.onBeforeRender(y,Me,Ie,ke,G,$e),Ee.transparent===!0&&Ee.side===En&&Ee.forceSinglePass===!1?(Ee.side=ii,Ee.needsUpdate=!0,y.renderBufferDirect(Ie,Me,ke,Ee,G,$e),Ee.side=Cs,Ee.needsUpdate=!0,y.renderBufferDirect(Ie,Me,ke,Ee,G,$e),Ee.side=En):y.renderBufferDirect(Ie,Me,ke,Ee,G,$e),G.onAfterRender(y,Me,Ie,ke,Ee,$e)}function Le(G,Me,Ie){Me.isScene!==!0&&(Me=Fe);let ke=oe.get(G),Ee=f.state.lights,$e=f.state.shadowsArray,ot=Ee.state.version,et=Ge.getParameters(G,Ee.state,$e,Me,Ie),ct=Ge.getProgramCacheKey(et),bt=ke.programs;ke.environment=G.isMeshStandardMaterial?Me.environment:null,ke.fog=Me.fog,ke.envMap=(G.isMeshStandardMaterial?ee:_).get(G.envMap||ke.environment),ke.envMapRotation=ke.environment!==null&&G.envMap===null?Me.environmentRotation:G.envMapRotation,bt===void 0&&(G.addEventListener("dispose",x),bt=new Map,ke.programs=bt);let wt=bt.get(ct);if(wt!==void 0){if(ke.currentProgram===wt&&ke.lightsStateVersion===ot)return Ue(G,et),wt}else et.uniforms=Ge.getUniforms(G),G.onBeforeCompile(et,y),wt=Ge.acquireProgram(et,ct),bt.set(ct,wt),ke.uniforms=et.uniforms;let vt=ke.uniforms;return(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(vt.clippingPlanes=De.uniform),Ue(G,et),ke.needsLights=ht(G),ke.lightsStateVersion=ot,ke.needsLights&&(vt.ambientLightColor.value=Ee.state.ambient,vt.lightProbe.value=Ee.state.probe,vt.directionalLights.value=Ee.state.directional,vt.directionalLightShadows.value=Ee.state.directionalShadow,vt.spotLights.value=Ee.state.spot,vt.spotLightShadows.value=Ee.state.spotShadow,vt.rectAreaLights.value=Ee.state.rectArea,vt.ltc_1.value=Ee.state.rectAreaLTC1,vt.ltc_2.value=Ee.state.rectAreaLTC2,vt.pointLights.value=Ee.state.point,vt.pointLightShadows.value=Ee.state.pointShadow,vt.hemisphereLights.value=Ee.state.hemi,vt.directionalShadowMap.value=Ee.state.directionalShadowMap,vt.directionalShadowMatrix.value=Ee.state.directionalShadowMatrix,vt.spotShadowMap.value=Ee.state.spotShadowMap,vt.spotLightMatrix.value=Ee.state.spotLightMatrix,vt.spotLightMap.value=Ee.state.spotLightMap,vt.pointShadowMap.value=Ee.state.pointShadowMap,vt.pointShadowMatrix.value=Ee.state.pointShadowMatrix),ke.currentProgram=wt,ke.uniformsList=null,wt}function qe(G){if(G.uniformsList===null){let Me=G.currentProgram.getUniforms();G.uniformsList=Yo.seqWithValue(Me.seq,G.uniforms)}return G.uniformsList}function Ue(G,Me){let Ie=oe.get(G);Ie.outputColorSpace=Me.outputColorSpace,Ie.batching=Me.batching,Ie.batchingColor=Me.batchingColor,Ie.instancing=Me.instancing,Ie.instancingColor=Me.instancingColor,Ie.instancingMorph=Me.instancingMorph,Ie.skinning=Me.skinning,Ie.morphTargets=Me.morphTargets,Ie.morphNormals=Me.morphNormals,Ie.morphColors=Me.morphColors,Ie.morphTargetsCount=Me.morphTargetsCount,Ie.numClippingPlanes=Me.numClippingPlanes,Ie.numIntersection=Me.numClipIntersection,Ie.vertexAlphas=Me.vertexAlphas,Ie.vertexTangents=Me.vertexTangents,Ie.toneMapping=Me.toneMapping}function We(G,Me,Ie,ke,Ee){Me.isScene!==!0&&(Me=Fe),b.resetTextureUnits();let $e=Me.fog,ot=ke.isMeshStandardMaterial?Me.environment:null,et=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Nr,ct=(ke.isMeshStandardMaterial?ee:_).get(ke.envMap||ot),bt=ke.vertexColors===!0&&!!Ie.attributes.color&&Ie.attributes.color.itemSize===4,wt=!!Ie.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),vt=!!Ie.morphAttributes.position,Nt=!!Ie.morphAttributes.normal,jt=!!Ie.morphAttributes.color,un=Ns;ke.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(un=y.toneMapping);let en=Ie.morphAttributes.position||Ie.morphAttributes.normal||Ie.morphAttributes.color,Dt=en!==void 0?en.length:0,Mt=oe.get(ke),on=f.state.lights;if(te===!0&&(fe===!0||G!==P)){let Qn=G===P&&ke.id===R;De.setState(ke,G,Qn)}let Wt=!1;ke.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==on.state.version||Mt.outputColorSpace!==et||Ee.isBatchedMesh&&Mt.batching===!1||!Ee.isBatchedMesh&&Mt.batching===!0||Ee.isBatchedMesh&&Mt.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&Mt.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&Mt.instancing===!1||!Ee.isInstancedMesh&&Mt.instancing===!0||Ee.isSkinnedMesh&&Mt.skinning===!1||!Ee.isSkinnedMesh&&Mt.skinning===!0||Ee.isInstancedMesh&&Mt.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Mt.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Mt.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Mt.instancingMorph===!1&&Ee.morphTexture!==null||Mt.envMap!==ct||ke.fog===!0&&Mt.fog!==$e||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==De.numPlanes||Mt.numIntersection!==De.numIntersection)||Mt.vertexAlphas!==bt||Mt.vertexTangents!==wt||Mt.morphTargets!==vt||Mt.morphNormals!==Nt||Mt.morphColors!==jt||Mt.toneMapping!==un||Mt.morphTargetsCount!==Dt)&&(Wt=!0):(Wt=!0,Mt.__version=ke.version);let pi=Mt.currentProgram;Wt===!0&&(pi=Le(ke,Me,Ee));let co=!1,mi=!1,da=!1,gn=pi.getUniforms(),Si=Mt.uniforms;if(He.useProgram(pi.program)&&(co=!0,mi=!0,da=!0),ke.id!==R&&(R=ke.id,mi=!0),co||P!==G){He.buffers.depth.getReversed()?(he.copy(G.projectionMatrix),Rp(he),Ip(he),gn.setValue($,"projectionMatrix",he)):gn.setValue($,"projectionMatrix",G.projectionMatrix),gn.setValue($,"viewMatrix",G.matrixWorldInverse);let oi=gn.map.cameraPosition;oi!==void 0&&oi.setValue($,ze.setFromMatrixPosition(G.matrixWorld)),Je.logarithmicDepthBuffer&&gn.setValue($,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&gn.setValue($,"isOrthographic",G.isOrthographicCamera===!0),P!==G&&(P=G,mi=!0,da=!0)}if(Ee.isSkinnedMesh){gn.setOptional($,Ee,"bindMatrix"),gn.setOptional($,Ee,"bindMatrixInverse");let Qn=Ee.skeleton;Qn&&(Qn.boneTexture===null&&Qn.computeBoneTexture(),gn.setValue($,"boneTexture",Qn.boneTexture,b))}Ee.isBatchedMesh&&(gn.setOptional($,Ee,"batchingTexture"),gn.setValue($,"batchingTexture",Ee._matricesTexture,b),gn.setOptional($,Ee,"batchingIdTexture"),gn.setValue($,"batchingIdTexture",Ee._indirectTexture,b),gn.setOptional($,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&gn.setValue($,"batchingColorTexture",Ee._colorsTexture,b));let wi=Ie.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&je.update(Ee,Ie,pi),(mi||Mt.receiveShadow!==Ee.receiveShadow)&&(Mt.receiveShadow=Ee.receiveShadow,gn.setValue($,"receiveShadow",Ee.receiveShadow)),ke.isMeshGouraudMaterial&&ke.envMap!==null&&(Si.envMap.value=ct,Si.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),ke.isMeshStandardMaterial&&ke.envMap===null&&Me.environment!==null&&(Si.envMapIntensity.value=Me.environmentIntensity),mi&&(gn.setValue($,"toneMappingExposure",y.toneMappingExposure),Mt.needsLights&&Ye(Si,da),$e&&ke.fog===!0&&Te.refreshFogUniforms(Si,$e),Te.refreshMaterialUniforms(Si,ke,H,Y,f.state.transmissionRenderTarget[G.id]),Yo.upload($,qe(Mt),Si,b)),ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(Yo.upload($,qe(Mt),Si,b),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&gn.setValue($,"center",Ee.center),gn.setValue($,"modelViewMatrix",Ee.modelViewMatrix),gn.setValue($,"normalMatrix",Ee.normalMatrix),gn.setValue($,"modelMatrix",Ee.matrixWorld),ke.isShaderMaterial||ke.isRawShaderMaterial){let Qn=ke.uniformsGroups;for(let oi=0,Sf=Qn.length;oi<Sf;oi++){let br=Qn[oi];W.update(br,pi),W.bind(br,pi)}}return pi}function Ye(G,Me){G.ambientLightColor.needsUpdate=Me,G.lightProbe.needsUpdate=Me,G.directionalLights.needsUpdate=Me,G.directionalLightShadows.needsUpdate=Me,G.pointLights.needsUpdate=Me,G.pointLightShadows.needsUpdate=Me,G.spotLights.needsUpdate=Me,G.spotLightShadows.needsUpdate=Me,G.rectAreaLights.needsUpdate=Me,G.hemisphereLights.needsUpdate=Me}function ht(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(G,Me,Ie){oe.get(G.texture).__webglTexture=Me,oe.get(G.depthTexture).__webglTexture=Ie;let ke=oe.get(G);ke.__hasExternalTextures=!0,ke.__autoAllocateDepthBuffer=Ie===void 0,ke.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ke.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(G,Me){let Ie=oe.get(G);Ie.__webglFramebuffer=Me,Ie.__useDefaultFramebuffer=Me===void 0};let lt=$.createFramebuffer();this.setRenderTarget=function(G,Me=0,Ie=0){U=G,F=Me,C=Ie;let ke=!0,Ee=null,$e=!1,ot=!1;if(G){let ct=oe.get(G);if(ct.__useDefaultFramebuffer!==void 0)He.bindFramebuffer($.FRAMEBUFFER,null),ke=!1;else if(ct.__webglFramebuffer===void 0)b.setupRenderTarget(G);else if(ct.__hasExternalTextures)b.rebindTextures(G,oe.get(G.texture).__webglTexture,oe.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){let vt=G.depthTexture;if(ct.__boundDepthTexture!==vt){if(vt!==null&&oe.has(vt)&&(G.width!==vt.image.width||G.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(G)}}let bt=G.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ot=!0);let wt=oe.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Array.isArray(wt[Me])?Ee=wt[Me][Ie]:Ee=wt[Me],$e=!0):G.samples>0&&b.useMultisampledRTT(G)===!1?Ee=oe.get(G).__webglMultisampledFramebuffer:Array.isArray(wt)?Ee=wt[Ie]:Ee=wt,L.copy(G.viewport),T.copy(G.scissor),D=G.scissorTest}else L.copy(be).multiplyScalar(H).floor(),T.copy(ce).multiplyScalar(H).floor(),D=Ae;if(Ie!==0&&(Ee=lt),He.bindFramebuffer($.FRAMEBUFFER,Ee)&&ke&&He.drawBuffers(G,Ee),He.viewport(L),He.scissor(T),He.setScissorTest(D),$e){let ct=oe.get(G.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ct.__webglTexture,Ie)}else if(ot){let ct=oe.get(G.texture),bt=Me;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,ct.__webglTexture,Ie,bt)}else if(G!==null&&Ie!==0){let ct=oe.get(G.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ct.__webglTexture,Ie)}R=-1},this.readRenderTargetPixels=function(G,Me,Ie,ke,Ee,$e,ot){if(!(G&&G.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=oe.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&ot!==void 0&&(et=et[ot]),et){He.bindFramebuffer($.FRAMEBUFFER,et);try{let ct=G.texture,bt=ct.format,wt=ct.type;if(!Je.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Me>=0&&Me<=G.width-ke&&Ie>=0&&Ie<=G.height-Ee&&$.readPixels(Me,Ie,ke,Ee,me.convert(bt),me.convert(wt),$e)}finally{let ct=U!==null?oe.get(U).__webglFramebuffer:null;He.bindFramebuffer($.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(G,Me,Ie,ke,Ee,$e,ot){if(!(G&&G.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=oe.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&ot!==void 0&&(et=et[ot]),et){let ct=G.texture,bt=ct.format,wt=ct.type;if(!Je.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Me>=0&&Me<=G.width-ke&&Ie>=0&&Ie<=G.height-Ee){He.bindFramebuffer($.FRAMEBUFFER,et);let vt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,vt),$.bufferData($.PIXEL_PACK_BUFFER,$e.byteLength,$.STREAM_READ),$.readPixels(Me,Ie,ke,Ee,me.convert(bt),me.convert(wt),0);let Nt=U!==null?oe.get(U).__webglFramebuffer:null;He.bindFramebuffer($.FRAMEBUFFER,Nt);let jt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Cp($,jt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,vt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,$e),$.deleteBuffer(vt),$.deleteSync(jt),$e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(G,Me=null,Ie=0){G.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Me=arguments[0]||null,G=arguments[1]);let ke=Math.pow(2,-Ie),Ee=Math.floor(G.image.width*ke),$e=Math.floor(G.image.height*ke),ot=Me!==null?Me.x:0,et=Me!==null?Me.y:0;b.setTexture2D(G,0),$.copyTexSubImage2D($.TEXTURE_2D,Ie,0,0,ot,et,Ee,$e),He.unbindTexture()};let mt=$.createFramebuffer(),Ct=$.createFramebuffer();this.copyTextureToTexture=function(G,Me,Ie=null,ke=null,Ee=0,$e=null){G.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),ke=arguments[0]||null,G=arguments[1],Me=arguments[2],$e=arguments[3]||0,Ie=null),$e===null&&(Ee!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$e=Ee,Ee=0):$e=0);let ot,et,ct,bt,wt,vt,Nt,jt,un,en=G.isCompressedTexture?G.mipmaps[$e]:G.image;if(Ie!==null)ot=Ie.max.x-Ie.min.x,et=Ie.max.y-Ie.min.y,ct=Ie.isBox3?Ie.max.z-Ie.min.z:1,bt=Ie.min.x,wt=Ie.min.y,vt=Ie.isBox3?Ie.min.z:0;else{let wi=Math.pow(2,-Ee);ot=Math.floor(en.width*wi),et=Math.floor(en.height*wi),G.isDataArrayTexture?ct=en.depth:G.isData3DTexture?ct=Math.floor(en.depth*wi):ct=1,bt=0,wt=0,vt=0}ke!==null?(Nt=ke.x,jt=ke.y,un=ke.z):(Nt=0,jt=0,un=0);let Dt=me.convert(Me.format),Mt=me.convert(Me.type),on;Me.isData3DTexture?(b.setTexture3D(Me,0),on=$.TEXTURE_3D):Me.isDataArrayTexture||Me.isCompressedArrayTexture?(b.setTexture2DArray(Me,0),on=$.TEXTURE_2D_ARRAY):(b.setTexture2D(Me,0),on=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Me.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Me.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,Me.unpackAlignment);let Wt=$.getParameter($.UNPACK_ROW_LENGTH),pi=$.getParameter($.UNPACK_IMAGE_HEIGHT),co=$.getParameter($.UNPACK_SKIP_PIXELS),mi=$.getParameter($.UNPACK_SKIP_ROWS),da=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,en.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,en.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,bt),$.pixelStorei($.UNPACK_SKIP_ROWS,wt),$.pixelStorei($.UNPACK_SKIP_IMAGES,vt);let gn=G.isDataArrayTexture||G.isData3DTexture,Si=Me.isDataArrayTexture||Me.isData3DTexture;if(G.isDepthTexture){let wi=oe.get(G),Qn=oe.get(Me),oi=oe.get(wi.__renderTarget),Sf=oe.get(Qn.__renderTarget);He.bindFramebuffer($.READ_FRAMEBUFFER,oi.__webglFramebuffer),He.bindFramebuffer($.DRAW_FRAMEBUFFER,Sf.__webglFramebuffer);for(let br=0;br<ct;br++)gn&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(G).__webglTexture,Ee,vt+br),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,oe.get(Me).__webglTexture,$e,un+br)),$.blitFramebuffer(bt,wt,ot,et,Nt,jt,ot,et,$.DEPTH_BUFFER_BIT,$.NEAREST);He.bindFramebuffer($.READ_FRAMEBUFFER,null),He.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(Ee!==0||G.isRenderTargetTexture||oe.has(G)){let wi=oe.get(G),Qn=oe.get(Me);He.bindFramebuffer($.READ_FRAMEBUFFER,mt),He.bindFramebuffer($.DRAW_FRAMEBUFFER,Ct);for(let oi=0;oi<ct;oi++)gn?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,wi.__webglTexture,Ee,vt+oi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,wi.__webglTexture,Ee),Si?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Qn.__webglTexture,$e,un+oi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Qn.__webglTexture,$e),Ee!==0?$.blitFramebuffer(bt,wt,ot,et,Nt,jt,ot,et,$.COLOR_BUFFER_BIT,$.NEAREST):Si?$.copyTexSubImage3D(on,$e,Nt,jt,un+oi,bt,wt,ot,et):$.copyTexSubImage2D(on,$e,Nt,jt,bt,wt,ot,et);He.bindFramebuffer($.READ_FRAMEBUFFER,null),He.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Si?G.isDataTexture||G.isData3DTexture?$.texSubImage3D(on,$e,Nt,jt,un,ot,et,ct,Dt,Mt,en.data):Me.isCompressedArrayTexture?$.compressedTexSubImage3D(on,$e,Nt,jt,un,ot,et,ct,Dt,en.data):$.texSubImage3D(on,$e,Nt,jt,un,ot,et,ct,Dt,Mt,en):G.isDataTexture?$.texSubImage2D($.TEXTURE_2D,$e,Nt,jt,ot,et,Dt,Mt,en.data):G.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,$e,Nt,jt,en.width,en.height,Dt,en.data):$.texSubImage2D($.TEXTURE_2D,$e,Nt,jt,ot,et,Dt,Mt,en);$.pixelStorei($.UNPACK_ROW_LENGTH,Wt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,pi),$.pixelStorei($.UNPACK_SKIP_PIXELS,co),$.pixelStorei($.UNPACK_SKIP_ROWS,mi),$.pixelStorei($.UNPACK_SKIP_IMAGES,da),$e===0&&Me.generateMipmaps&&$.generateMipmap(on),He.unbindTexture()},this.copyTextureToTexture3D=function(G,Me,Ie=null,ke=null,Ee=0){return G.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Ie=arguments[0]||null,ke=arguments[1]||null,G=arguments[2],Me=arguments[3],Ee=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(G,Me,Ie,ke,Ee)},this.initRenderTarget=function(G){oe.get(G).__webglFramebuffer===void 0&&b.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?b.setTextureCube(G,0):G.isData3DTexture?b.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?b.setTexture2DArray(G,0):b.setTexture2D(G,0),He.unbindTexture()},this.resetState=function(){F=0,C=0,U=null,He.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yt._getUnpackColorSpace()}};var{sin:ut,cos:Tt,PI:xt,pow:Et,abs:Gt,max:an,min:Di,sqrt:Zi}=Math,gt=xt*2,Be=(n,e,t)=>n+(e-n)*t,mn=n=>an(0,Di(1,n));function Cn(n,e,t){let i=mn((t-n)/(e-n));return i*i*(3-2*i)}var cd=n=>new ve(...n),Bn=(n,e)=>n.map((t,i)=>t+e[i]);function wn(n,e,t){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[i],r=n[i+1],o=n[an(0,i-1)],a=n[Di(i+2,n.length-1)],l=r[0]-s[0],h=mn((t-s[0])/l),u=1-h,c=(v,m)=>(m[e]-v[e])/(m[0]-v[0]),d=(v,m,f)=>{let M=c(v,m),S=c(m,f);return M*S>0?2*M*S/(M+S):0},p=o===s?c(s,r):d(o,s,r),g=r===a?c(s,r):d(s,r,a);return Be(s[e],r[e],h*h*(3-2*h))+h*u*l*(u*p-h*g)}function bi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ci(i);return s.anisotropy=2,s}var hd;function ey(){hd||(hd=bi(1024,256,(e,t,i)=>{let s=87634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=e.createLinearGradient(0,0,0,i);for(let[l,h]of[[0,"#354458"],[.09,"#243045"],[.25,"#83a5c5"],[.381,"#d2dce8"],[.45,"#5e7892"],[.47,"#20354b"],[.5,"#111c2e"],[.57,"#060b15"],[.66,"#3d4350"],[.9,"#161c28"],[1,"#10141c"]])o.addColorStop(l,h);e.fillStyle=o,e.fillRect(0,0,t,i);function a(l,h,u,c,d,p=0){e.fillStyle=d,e.shadowColor=d,e.shadowBlur=p,e.fillRect(l,h,u,c),e.shadowBlur=0}for(let l=0;l<3;l++)for(let h=0;h<120;h++){let u=Math.floor(r()*t),c=Math.floor(76+l*8+r()*28),d=Math.floor(4+r()*14);a(u,c,d,130-c,["#253650","#162139","#070e1a"][l]),a(u+1,c+1,d*.25,126-c,"#3a485e77");for(let p=u+1;p<u+d-1;p+=3)for(let g=c+2;g<124;g+=4)r()>.56&&a(p,g,1.55,2,r()>.41?"#ffd79c":"#b1dafa")}for(let l=0;l<t;l+=128)if(a(l+4,50,2,89,"#0c1825"),a(l+9,50,.8,82,"#bfdcf2"),a(l+6,132,123,1,r()>.5?"#ffc584":"#9bcfe3",5),l%256!==0){a(l+18,86,93,32,"#08101b");for(let h=0;h<6;h++)a(l+20+h*15,88,12,14,h===2?"#5c7284":"#c9d9ed"),a(l+20+h*15,104,12,11,h===2?"#344357":"#7088a1")}for(let[l,h,u,c,d]of[[3,23,174,8,"#d8eaff"],[235,40,186,11,"#f4f8ff"],[445,16,180,13,"#fff0ca"],[719,37,242,9,"#e5f6ff"],[45,68,192,4,"#ffffff"],[339,84,88,3,"#ffe3c0"],[535,67,117,5,"#e5fbff"],[777,72,177,5,"#f2f6ff"],[95,78,5,41,"#f4d2a5"],[511,73,3,61,"#e2f6ff"],[649,80,6,48,"#ffc473"],[838,74,4,51,"#b8e0ff"],[198,120,54,1.4,"#fd3c14"]])a(l,h,u,c,d,7),u>c&&a(l,h+c+4,u,1.2,d,2);for(let l=0;l<1200;l++){let h=r()*t;a(h,145+r()*80,.5+r()*5,r(),r()>.85?"#efd8ba30":"#0b0f19aa")}}).image);let n=new ci(hd);return n.anisotropy=2,n.wrapS=Rs,n}function Jo(n,e,t=0){let i=Dh.clone(ft.fog);return Object.assign(i,{env:{value:ey()},carId:{value:t},showroom:{value:0},cabinTex:{value:null},paneSize:{value:new pt},wrap:{value:n},wingShade:{value:+e},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new ve},power:{value:0},progress:{value:0}}),new Dn({side:En,fog:!0,uniforms:i,vertexShader:`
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
      uniform float wrap,carId,showroom;
      ${m0}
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
      }`})}function hr(n){let e=[],t=[],i=[],s=[],r=(u,c,d,p)=>{let g=e.length/3;for(let v=0;v<=c;v++)for(let m=0;m<=u;m++){let f=m/u,M=v/c;e.push(...d(f,M));let[S,y=0,N=0]=typeof p=="function"?p(f,M):p;if(t.push((S>>16)/255,(S>>8&255)/255,(S&255)/255),i.push(y,N),m&&v){let F=g+m+v*(u+1),C=F-u-2;s.push(C,C+1,F,F,F-1,C)}}};function o(u,c){r(u[0].length-1,u.length-1,(d,p)=>u[Math.round(p*(u.length-1))][Math.round(d*(u[0].length-1))],c)}function a(u,c,d,p=5){let g,v=[];for(let m=0;m<u.length;m++){let f=cd(u[m]),M=cd(u[Di(m+1,u.length-1)]).sub(cd(u[an(m-1,0)])).normalize();g||(g=Gt(M.y)>.9?new ve(1,0,0):new ve(0,1,0));let S=new ve().crossVectors(M,g).normalize();g=new ve().crossVectors(S,M).normalize(),v.push(Array.from({length:p+1},(y,N)=>f.clone().addScaledVector(g,c*Tt(N*gt/p)).addScaledVector(S,c*ut(N*gt/p)).toArray()))}o(v,d)}function l([u,c,d],p,g,v,m,f=12){r(f,6,(M,S)=>[u+p*Tt(M*gt)*ut(S*xt),c+g*Tt(S*xt),d+v*ut(M*gt)*ut(S*xt)],m)}function h(){let u=new Zt;for(let[d,p,g]of[["position",e,3],["tint",t,3],["shine",i,2]])u.setAttribute(d,new Rt(p,g));u.setIndex(s),u.computeVertexNormals();let c=u.attributes.normal.array;for(let d=0,p=0;d<e.length;d+=3,p+=2)if(Gt(e[d])<1e-4&&e[d+1]>.41&&i[p+1]>=5&&Gt(c[d])<.24){c[d]=0;let g=Math.hypot(c[d+1],c[d+2])||1;c[d+1]/=g,c[d+2]/=g}return new kt(u,n)}return{surface:r,strip:o,pipe:a,ellipse:l,mesh:h}}var rt=[790295,.07],yt=[66057,0],at=[1580329,.18],Qt=[11977427,1.12],fd=[1120552,1.28],fr=[659744,1.53],Lt=[5331306,.8],Ce=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i));var{hypot:ty,abs:ny,sign:iy}=Math,ud=(n,e)=>ty(n[0]-e[0],n[1]-e[1]);function dd(n){let e=[];for(let t=0;t<n.length;t++){let i=n[t],s=n[t+1];if(e.push(i),t<2||t>7)continue;let r=n[t-1],o=n[t+2],a=ud(i,s),l=a/(a+ud(r,i)),h=a/(a+ud(s,o));e.push(i.map((u,c)=>.5*(u+s[c])+.105*(l*(s[c]-r[c])-h*(o[c]-u))))}return e}var zh=14,pd=(n,e,t,i)=>n+(2*(e-n)+(n-2*e+t)*i)*i,si=34;function Ko({id:n,belt:e,skin:t,strip:i,nose:s,tail:r,front:o,back:a,arch:l,paint:h,petrol:u,dark:c}){let d=[.052,.052,.031,.036,.043,.028,.055,.033,.037,.047][n],p=.133,g=[];for(let M of[s,r]){let S=d*(M===s?.91:1),y=M-iy(M)*S,N=dd(e(y)),F=dd(e(M)),[C,U]=F[zh],R=S*.74,P=F.map(([X,I],Y)=>{if(Y<zh)return[X-S*(X/C)**4,I-R];let H=(U-I)/(U-p);return[(C-S)*(1-H*.014),Be(U-R,p,H)]}),L=Ce(6,X=>N.map(([I,Y],H)=>{let[Z,J]=F[H],[be,ce]=P[H];return t(pd(I,Z,be,X),pd(Y,J,ce,X),pd(y,M,M,X))}));g.push(M===s?L.reverse():L);let T=P.slice(0,zh+1);T.unshift(...T.slice(1).reverse().map(([X,I])=>[-X,I]));let D=P.slice(zh).map(([,X])=>{let I=(U-R-X)/(U-R-p);return T.map(([Y,H])=>t(Y*(1-I*.014),Be(H,p,I),M))}),B=D.at(-1);i(D,u?(X,I)=>I>.49?u:h:h),i([B,B.map(([X,,I])=>[X,.103,I])],c);for(let X of[-1,1]){let I=L.map(H=>H.at(-1)),Y=Ce(8,H=>{let Z=Be(y,M===s?o-l-.002:a+l+.002,H);return t(...e(Z).at(-1),Z)}).slice(1);M===s?I.push(...Y):I.unshift(...Y.reverse()),i([I.map(([H,Z,J])=>[X*H,Z,J]),I.map(([H,,Z])=>[X*(H-.011),.107,Z]),I.map(([H,,Z])=>[X*(H-.087),.104,Z])],c)}}let v=[...Ce(9,M=>Be(s+d*.91,o-l-.002,M)).slice(1),...Ce(si,M=>o-l*Tt(M*xt)),...Ce(21,M=>Be(o+l+.002,a-l-.002,M)),...Ce(si,M=>a-l*Tt(M*xt)),...Ce(10,M=>Be(a+l+.002,r-d,M)).slice(0,-1)],m=[...g[0],...v.map(M=>dd(e(M)).map(([S,y])=>t(S,y,M))),...g[1]],f=u?(M,S)=>{let[,y,N]=m[Math.round(S*(m.length-1))][Math.round(M*(m[0].length-1))];return y<.43&&ny(N)>1.68?u:h}:h;i(m,f),i(m.map(M=>M.map(([S,y,N])=>[-S,y,N])),f)}function jo(n,e,t,i,s,r,o,a=0){let l=Math.min(.043,s*.31),h=Ce(26,u=>{let c=e*ut((u-.5)*xt),d=c*c/(e*e),p=t+.026*d,g=i+a*d,v=Cn(.966,1,d),m=g-s+v*l*.32;return[[m,.009],[m+l*.13,.021],[m+l*.54,.032],[m+l,.036+r*.11],[Be(m,g,.62),.039+r*.67],[g-.006,.035+r],[g-.001,.031+r],[g,.009+r],[g-.004,.003+r],[Be(m,g,.55),.001+r*.44],[m+l*.39,-.002],[m+l*.09,.002],[m,.009]].map(([f,M])=>[c,p+Be(M,.019+r*.51,v*.28),f])});n(h,o);for(let u of[h[0],h.at(-1)]){let c=u[0].map((d,p)=>Be(u[2][p],u[8][p],.46));n([u,u.map(()=>c)],o)}}function Qo(n,e,t,i){let s=[...Ce(8,r=>r*.72),.735,.747,.757,.763,.77,.779,.79,.803,.82,.842,.87,.902,.94,.975,1];n(s.map(r=>Ce(50,o=>e(o,r,t))),i)}function $o(n,e,t,i,s,r,o,a){let l=r+(s?-.286:.294);n(o.map(([h,u,c])=>{let d=i(l)-.013-.026*(1-Cn(.11,.27,h))-.019*Cn(.49,.58,h),p=e(d,h,l)[2],g=Ce(9,m=>{let f=Be(c,d,m*(2-m));return[f,h,Be(t(f,h,s,u),p,m*m)]}).slice(1),v=Ce(28,m=>{let f=Be(-c,c,m);return[f,h,t(f,h,s,u)]});return[...g.map(([m,f,M])=>[-m,f,M]).reverse(),...v,...g]}),a)}function ea(n,e,t,i,s,r,o){$o(n,e,t,i,!1,s,[[.339,-.006,.765],[.3,.009,.777],[.2,.049,.792],[.177,.06,.793],[.148,.08,.792],[.136,.084,.787],[.12,.083,.78],[.111,.081,.771]],r),$o(n,e,t,i,!1,s,[[.121,.09,.796],[.113,.094,.796],[.096,.092,.788],[.097,.054,.772]],o)}var sy=[15835978,1.11],c1=[16776691,1],h1=[2304310,.82],ry=[[5,22,9,37,[9542314,1.07]],[5,15,5,-47,Qt],[6,26,3,0,[7899299,1.04]],[8,17,19,0,[12107209,.91]],[7,18,34,0,[9936563,1.09]],[8,20,0,0,[5398126,.91]],[9,15,-21,0,[10003644,1]],[11,12,0,0,[15907664,1.04]],[5,19,-21,27,[11910861,1.06]],[5,26,31,0,c1]],oy=[null,[6,24,0,0,sy],[14,10,0,0,c1],[5,19,9,32,h1]],ay=[2303018,.19],ly=[2171691,.22],l1=[3356224,.25],cy=[16464163,16758063,14886437,16074274,16755998,15615271,15939113,16066590,16750625,16133668];function ta(n,e,t,i=0){let s=hr(n),r=[],o=0,a=(T,D,B=!1)=>{let X=T[0].length;if(B)for(let I=0;I<T.length;I++){let Y=o+I*X;r.push([Y,Y+X-1])}o+=X*T.length,s.strip(T,D)},[l,h,u,c,d]=oy[i]||ry[t],p=!i&&t===5,g=i===3||p,m=!i&&t!==7||i===3?Qt:d,f=(T,D,B)=>[e*D*.001,T*Tt(B)*.001,T*ut(B)*.001],M=(T,D,B=36)=>a(T.map(([X,I])=>Ce(B,Y=>f(X,I,Y*gt))),D,!0),S=[[0,-116],[299,-116],[324,-101],[337,-78],[338,-51],[333,-47],[338,-43],[338,-4],[333,0],[338,4],[338,43],[333,47],[338,51],[337,78],[328,103],[312,120],[299,125],[278,126],[250,121],[240,108]];M(S,(T,D)=>{let B=Math.round(D*(S.length-1));return[5,8,11].includes(B)?yt:B<14?ay:ly},36);for(let T of[-1,1])for(let D=0;D<36;D+=T<0?2:1){let B=D*gt/36;a([[338,51,.002],[336.8,78,.031],[T<0?323.5:327.4,T<0?101:103,.071]].map(([X,I,Y])=>[f(X,T*I,B+Y),f(X-.36,T*I,B+Y+.023)]),yt)}M([[309,120.9],[304,125],[301,124.4]],l1,36),M([[266,123],[258,127],[251,121]],rt,36);for(let T=0;T<36;T++){let D=(Math.floor(T/6)+T%6*.042)*gt/6;a([[271,125.7],[291,126.25]].map(([B,X],I)=>[0,.019].map(Y=>f(B,X,D+Y+I*.029))),l1)}M([[252,116],[247,130],[241,131],[238,126]],m,36),M([[238,126],[235,121],[229,122]],g?Lt:d,36);let y=g?199:221;if(M([[229,122],[y+2,g?99:116],[y,87],[y,18],[0,18]],(T,D)=>D===0?m:D===.25&&g?Qt:D<1?at:yt,36),g){M([[217,108],[211,112],[200,98]],Qt,36);for(let T=0;T<18;T++){let D=T*gt/18;a([1,-1].map(B=>[-1,0,1].map(X=>[e*(.1125+(1-X*X)*.002),(211*Tt(D)+X*4.5)*.001,(211*ut(D)+B*(4.5-2*X*X))*.001])),Lt)}}let N=[9013903,.37],C=[rt,Lt,Lt,yt,Lt,[12435392,.59],N,N,[7829628,.36],N,rt];M([[95,26],[181,26],[183,32],[180,36],[183,40],[182,50],[175,52],[147,52],[145,52],[103,52],[96,51]],(T,D)=>C[Math.round(D*10)],32),M([[101,51],[95,57],[92,59],[62,59]],Lt,24);for(let T=0;T<32;T++){let D=T*gt/32;a([32,40].map(B=>[.009,.066].map(X=>f(182.75,B,D+X))),Lt)}for(let T=0;T<14;T++)for(let D=0;D<3;D++){let B=gt*T/14+D*.105+D*D*.015,X=117+D*23,I=X*Tt(B),Y=X*ut(B);a([1,-1].map(H=>[-1,0,1].map(Z=>[e*.05245,(I+Z*4.3)*.001,(Y+H*(4.3-2*Z*Z))*.001])),rt)}let U=g?97:109;for(let T=0;T<l;T++){let D=gt*T/l,B=Tt(D),X=ut(D),I=(Y,H,Z)=>[e*Z*.001,(Y*B-H*X)*.001,(Y*X+H*B)*.001];for(let Y of c?[-1,1]:[0]){let H=c<0?11:0,Z=h*(c<0?.79:c?.83:1.06),J=u+Y*Math.abs(c),be=c?h*.58:h*1.11,ce=[[61,Z,Y*H,U-4],[95,Z*.94,u*.12+Y*(c<0?20:9),U+4],[y-37,h*(c?.54:.82),J*.69,g?108:130],[y+4,be,J,g?103:120]];a(ce.map(([Ae,Q,te,fe])=>{let he=Di(6,Q*.43);return[[-Q,79],[-Q,fe-9],[-Q+he,fe],[Q-he,fe],[Q,fe-9],[Q,79]].map(([_e,ze])=>I(Ae,te+_e,ze))}),(Ae,Q)=>Ae===0||Ae===1?at:(Ae===.2||Ae===.8)&&i===3?Lt:d)}}M([[71,57],[75,U-6],[69,U+1],[33,U+1]],d,24),M([[34,U],[31,U+6],[27,U+7]],i===3?[16202787,.79]:Qt,20),M([[27,U+7],[22,U+10],[0,U+10]],h1,20);for(let T of[-7,4])a([-10,10].map(D=>[0,6].map(B=>[e*(U+10.7)*.001,D*.001,(T+B+.44*D)*.001])),m);let R=[3,5,9].includes(t)?4:5;for(let T=0;T<R;T++){let D=gt*(T+.5)/R;a([[13,1],[11,3],[8,3],[8,8],[6,10],[0,10]].map(([X,I])=>Ce(6,Y=>[e*(U+I)*.001,(51*Tt(D)+X*Tt(gt*Y))*.001,(51*ut(D)+X*ut(gt*Y))*.001])),(X,I)=>I<.4?rt:I===1?Lt:Qt)}let P=s.mesh(),L=P.geometry.attributes.normal;for(let[T,D]of r){let B=L.getX(T)+L.getX(D),X=L.getY(T)+L.getY(D),I=L.getZ(T)+L.getZ(D),Y=Math.hypot(B,X,I)||1;L.setXYZ(T,B/Y,X/Y,I/Y),L.setXYZ(D,B/Y,X/Y,I/Y)}return P}function na({surface:n,strip:e,pipe:t,ellipse:i},s,r,o,a,l,h){let u=[cy[l],.78],c=(g,v,m)=>[r+s*g*.001,o+v*.001,a+m*.001],d=[[-75,125,165,65],[-62,119,180,70],[-36,124,188,75],[0,134,193,71],[36,124,188,75],[62,119,180,70],[75,125,165,65]],p=([g,v,m,f])=>[[53,v+8],[60,v],[f-4,v+5],[f,v+13],[f,m-11],[f-6,m],[32,m],[28,m-8],[29,m-16],[53,m-17],[53,v+8]].map(([M,S])=>c(M,g,S));e(d.map(p),u);for(let g of[-1,1])e(p([75*g,125,165,65]).map(v=>[v,c(58,75*g,150)]),u),t([c(75,29*g,145),c(72,52*g,146)],.004,Qt,4),e([1,-1].map(v=>[-1,0,1].map(m=>c(74-m*m*1.4,54*g+m*7,163+v*(7-m*m*3)))),Lt);e([-17,17].map(g=>[146,170].map(v=>c(74,g,v))),rt);for(let g of[-10,0,10])e([0,5].map(v=>[-8,8].map(m=>c(75,g+v+m*.3,158+m))),Qt)}function f1(n=5,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===5,a=n===7,l=n===9,h=new bn,u=Jo(+t,!l&&s!==1,n),c=[e?.paint??(o?16117211:a?2510779:10143282),o?.82:.99,5],d=[1055015,1.18,7],p=[10070195,.96],g=[526862,.16],v=[4607062,.5],m=[1258297,.61],f=[c[0],c[1],6],M=[1120037,.5],S=[1580587,.64],y=[a?16360987:o?16088355:16661031,.72],N=O=>O-Math.sign(O)*(.048*mn(Gt(O)/.89)+(O>0?.282:.122)*mn((Gt(O)-1.68)/(O>0?.55:.535))),{surface:F,pipe:C,strip:U,ellipse:R,mesh:P}=hr(u),L=-1.285,T=1.285,D=.338,B=.375,X=-2.215,I=2.23,Y=o?[[X,.825,.604,.6],[-2.139,.884,.654,.648],[-1.313,.916,.768,.785],[-.814,.901,.838,.816],[.34,.899,.858,.855],[1.281,.918,.887,.894],[2.136,.904,.928,.904],[I,.891,.916,.897]]:a?[[X,.857,.734,.714],[-2.094,.93,.795,.776],[-1.34,.961,.862,.855],[-.849,.9,.887,.872],[.2,.914,.901,.882],[1.36,.971,.949,.932],[1.891,.944,.968,.936],[I,.91,.944,.915]]:[[X,.771,.556,.556],[-2.136,.836,.623,.621],[-1.679,.896,.761,.774],[-1.283,.913,.804,.806],[-.862,.874,.818,.806],[.05,.877,.852,.855],[1.3,.931,.884,.915],[2.095,.919,.928,.907],[I,.835,.94,.875]],H=O=>wn(Y,1,O),Z=O=>wn(Y,2,O),J=O=>wn(Y,3,O);function be(O,le,me){let Se=Et(Gt(O)/.932,o?7:a?5:4);return le+Cn(-1.73,X,le)*(Se*(o?.108:a?.143:.18)+.024*Et((me-.39)/.29,2))-Cn(1.74,I,le)*(Se*(o?.084:a?.126:.158)+.018*Et((me-.51)/.38,2))}function ce(O,le,me){return[O,le,be(O,me,le)]}function Ae(O){let le=H(O),me=Z(O),Se=J(O),W=Gt(Gt(O)-T),Re=1-Cn(.38,.55,W),ne=W<=B+1e-7?D+Zi(an(0,B*B-W*W)):.133,de=Se-.05,we=an(ne,de-.205),ie=(1-Re)*(o?.035:.047);return[[0,me],[le*.36,me-.004],[le*.6,me-.013],[le*.74,me-.017],[le*.85,Be(Se,me,.28)-.007],[le*.92,Se],[le*.966,Se-.009],[le*.987,Se-.027],[le*.996,de],[le,Be(de,we,.23)],[le-.008*(1-Re),Be(de,we,.68)],[le-.004,we],[le-ie*.43,Be(we,ne,.33)],[le-ie,Be(we,ne,.73)],[le-ie*.7,Be(we,ne,.84)],[le-.012,Be(we,ne,.92)],[le-.024,ne]]}Ko({id:n,belt:Ae,skin:ce,strip:U,nose:X,tail:I,front:L,back:T,arch:B,paint:c,dark:rt,petrol:o?m:null});for(let O of[-1,1]){for(let ie of[L,T]){let x=Ce(si,E=>{let w=ie-B*Tt(E*xt),A=D+B*ut(E*xt);return[O*(H(w)-.024),A,w]});U([x,x.map(([E,w,A])=>[O*.69,w,A])],rt),U([x,x.map(([E,w,A],V)=>[O*(H(A)-.003),w+.015*ut(V*xt/si),A-.015*Tt(V*xt/si)])],c),U([x.map(([E,w,A])=>[O*.7,w,A]),x.map(([E,w,A])=>[O*.7,.136,A])],yt)}for(let ie of[L,T])U(Ce(23,x=>{let E=ut(x*xt),w=Tt(x*xt),A=ie-B*w,V=D+B*E,z=O*(H(A)-.02);return[[z-.04*O,V-.006*E,A+.006*w],[z+.005*O,V-.006*E,A+.006*w],[z+.011*O,V+.001*E,A-.001*w]]}),g),C(Ce(24,x=>{let E=ie-(B+.017)*Tt(xt*x);return[O*(H(E)+.001),D+(B+.017)*ut(xt*x),E]}),.0031,o?v:f,4);let le=Ce(9,ie=>{let x=Be(-.906,.906,ie),E=O*(H(x)-.015);return[[E-O*.03,.205,x],[E+.014*O,.167,x],[E+.033*O,.135,x],[E+.02*O,.108,x],[E-.02*O,.11,x]]});U(le,o?m:c),U([le.map(ie=>ie[3]),le.map(ie=>[ie[3][0],.098,ie[3][2]])],at);for(let ie of[0,9]){let x=le[ie];U([x,x.map(([,E,w])=>[O*.817,E,w])],at)}let me=(ie,x,E=0)=>{let w=Ae(ie).slice(8),A=0;for(;A<w.length-2&&x<w[A+1][1];)A++;let V=w[A],z=w[A+1];return ce(O*(Be(V[0],z[0],mn((V[1]-x)/an(1e-4,V[1]-z[1])))+E),x,ie)},Se=ie=>C(ie.map(([x,E])=>me(x,E,.008)),.004,rt,4),W=(ie,x)=>{let E=(A,V,z,k)=>U(Ce(11,q=>{let j=2*q-1,ye=V*Zi(an(0,1-Et(j,6))),se=ie+j*A;return[me(se,x-ye,z),me(se,x,z+.003),me(se,x+ye,z)]}),k);E(.102,.034,.007,g),E(.091,.025,.009,at),U(Ce(9,A=>{let V=ie+Be(-.085,.083,A),z=.014+.011*ut(A*xt);return[me(V,x-.004,z),me(V,x+.01,z+.002),me(V,x+.014,z-.004),me(V,x+.013,.013)]}),o?p:f);let w=me(ie-.073,x-.014,.017);R(w,.004,.008,.008,Lt,6),C([Bn(w,[.005*O,-.005,0]),Bn(w,[.005*O,.005,0])],.0018,yt,3)};a?(Se([[-.733,.824],[-.741,.459],[-.723,.292],[-.644,.236],[.115,.239],[.133,.704],[.156,.841]]),Se([[.115,.239],[.69,.239],[.818,.31],[.902,.517],[.99,.669],[1.135,.767],[1.167,.848]]),W(-.028,.761),W(.876,.762)):(Se([[-.806,.77],[-.802,.45],[-.748,.273],[-.627,.225],[.477,.231],[.594,.307],[.673,.695],[.681,.826]]),W(.51,.735));let Re=Ce(52,ie=>{let x=Be(-1.943,2.125,ie);return me(x,J(x)-.062,.003)});C(Re,.0028,o?v:f,4);let ne=a?1.736:1.61,de=a?.793:o?.774:.769;if(O===-1){let ie=x=>Math.sign(x)*Zi(Gt(x));C(Ce(20,x=>me(ne+.105*ie(Tt(gt*x)),de+.079*ie(ut(gt*x)),.006)),.0034,rt,4),C([me(ne-.104,de-.016,.011),me(ne-.104,de+.015,.011)],.005,at,4)}for(let ie of a?[-.732,.15,1.166]:[-.806,.68]){let x=J(ie)-.068;C([me(ie,x-.019,.006),me(ie,x+.01,.005),ce(O*(H(ie)*.987),x+.043,ie),ce(O*(H(ie)*.922),x+.072,ie)],.0033,at,4)}let we=(ie,x,E,w)=>{for(let[A,V]of[[X,-1.665],[-.904,.904],[1.666,I]])U(Ce(23,z=>{let k=Be(A,V,z);return[me(k,ie,.001),me(k,ie-.006,w),me(k,ie-x,w),me(k,ie-x-.008,.001)]}),E)};o?(we(.459,.286,m,.018),we(.475,.039,rt,.025),we(.516,.013,m,.016),we(.352,.011,Lt,.026),we(.165,.035,at,.021)):a?(we(.505,.04,f,.014),we(.467,.011,rt,.012)):we(.494,.036,at,.016);for(let ie of[-1.823,1.849]){let x=me(ie,.571,.004);R(x,.008,.02,.072,rt),R(Bn(x,[O*.005,0,0]),.007,.013,.063,[ie<0?14912035:14292250,.63,-.61])}for(let ie of[-1.823,1.849])for(let E=-3;E<=3;E++){let w=ie+E*.014;C([me(w,.571-.009,.016),me(w,.571+.009,.016)],.0022,ie<0?[16757547,.33,-.82]:[16732467,.4,.71],3)}C(Ce(12,ie=>me(Be(1.604,2.225,ie),.555+.004*ut(xt*ie),.002)),.0028,rt,4),C(Ce(12,ie=>me(Be(-2.195,-1.67,ie),.38+.022*ie,.002)),.0028,at,4),U(Ce(10,ie=>{let x=Be(1.668,2.223,ie),E=O*(H(x)-.025);return[ce(E,.137,x),ce(E-.017*O,.115,x),ce(O*.671,.126,x)]}),at),U(Ce(17,ie=>{let x=Be(-2.09,-1.01,ie),E=H(x)*(.331+.144*ie);return[-.024,0,.027].map(w=>ce(O*(E+w),Z(x)-.003-.006*ie+(.011-Gt(w)*.41)*ut(xt*ie),x))}),c),C(Ce(12,ie=>ce(O*H(-2.043)*.589*ie,Z(-2.043)-.012*ie*ie+.002,-2.043)),.003,at,4),C(Ce(17,ie=>{let x=Be(-2.03,-.906,ie);return ce(O*H(x)*.59,Z(x)-.011,x)}),.003,at,4)}F(1,1,(O,le)=>[Be(-.754,.754,O),.142,Be(X+.14,I-.14,le)],yt);let Q=o?[[0,-.98,.797,.781],[.19,-.51,1.117,.687],[.315,-.206,1.302,.616],[.347,-.109,1.333,.613],[.54,.707,1.351,.631],[.629,1.073,1.34,.637],[.666,1.178,1.306,.645],[.932,1.945,.978,.739],[1,2.081,.896,.772]]:a?[[0,-1.001,.839,.748],[.14,-.643,1.193,.668],[.301,-.309,1.413,.642],[.406,-.024,1.455,.643],[.598,.67,1.45,.658],[.705,.978,1.403,.67],[.872,1.391,1.139,.706],[1,1.625,.913,.754]]:[[0,-1.286,.734,.755],[.119,-.942,1.004,.703],[.312,-.287,1.299,.627],[.451,.134,1.367,.632],[.592,.878,1.373,.641],[.723,1.506,1.353,.663],[.788,1.731,1.302,.683],[.881,2.021,1.152,.725],[1,2.206,.898,.771]];function te(O,le,me,Se=0){let W=wn(Q,1,O),Re=wn(Q,2,O),ne=wn(Q,3,O),de=mn(le/.76),we=mn((le-.76)/.24),ie=W+Et(le,2.5)*(o?.122-.253*O:.203-.437*O),x=Be(Z(ie),J(ie),.62)-.016,E=ne*de,w=Re-(o?.022:.042)*de*de;if(le>.76){let A=H(ie)*.908;E=ne+(A-ne)*Et(we,o?.96:.75),w=Be(w,x,we*we*.57+we*.43)}return[me*(E+Se*le),w+Se*(1-.58*we),ie]}for(let O of[-1,1]){let le=function(V,z,k,q){for(let j of[!0,!1])F(17,15,(ye,se)=>{let xe=ye*(j?.75:.728),K=ye**11,ae=j?0:.012;return te(Be(V+k*ye*ye+ae+.019*K,z+q*ye*ye-ae-.022*K,se),xe,O,j?.006:.011)},j?g:d)},me=function(V,z,k){let q=k?0:.01,j=k?0:.008;F(25,10,(ye,se)=>{let xe=.8+j,K=.985-j,ae=V+q+(V<.33?.073*Et(1-se,3):.007*(1-se)),Le=z-q-(z>.65?.087*Et(1-se,2):.005*se),qe=Be(ae,Le,ye),Ue=Be(xe,K,se);return Ue+=Et(1-ye,11)*.015*(.58-se)+Et(ye,11)*.023*(.46-se),te(qe,Ue,O,k?.006:.012)},k?yt:d)};Qo(U,te,O,c),le(.026,o?.324:.329,.02,-.006),le(l?.758:o?.639:.718,.958,.019,-.034);let Se=o?.549:a?.45:.541,W=o?.837:a?.866:.815;me(.082,W,!0),me(.083,Se,!1),me(Se,W,!1),a&&C(Ce(9,V=>te(.789,.8+V*.184,O,.011)),.012,at,4);for(let V of Ce(6,z=>Be(l?.79:o?.681:.763,.913,z)))C(Ce(9,z=>te(V+.004*z*z,z*.683,O,.014)),.0013,[7032899,.24],3);C(Ce(23,V=>te(Be(.085,W,V),.99,O,.005)),o?.014:.009,at),C(Ce(15,V=>te(Be(.075,.324,V),.764,O,.004)),.009,o?rt:c);let Re=l?.758:o?.639:.718;for(let[V,z]of[[.055,.308],[Re+.041,.898]])C(Ce(14,k=>te(Be(V,z,k),.746,O,.011)),.007,g,4),C(Ce(14,k=>te(Be(V,z,k),.755,O,.014)),.0025,o?p:v,4);C(Ce(29,V=>te(Be(.222,Re+.114,V),.762,O,.012)),.0075,at,5),C(Ce(29,V=>te(Be(.222,Re+.114,V),.76,O,.015)),.004,o?p:f,4),C(Ce(18,V=>te(Be(.103,W-.023,V),.989,O,.014)),.0036,o?p:Lt,4),C(Ce(12,V=>te(Se,.802+V*.181,O,.012)),.004,S,4),F(14,1,(V,z)=>te(.052+.018*V*V+.013*z,.68*V,O,.013),at);let ne=(V,z,k)=>te(V+.019*z*z,Gt(z),z<0?-1:1,k),de=O===1?.078:-.572,we=ne(.054,de,.017);R(we,.016,.012,.014,g,6),C([we,ne(.058,de+.116,.021),ne(.066,de+.291,.026)],.007,g,5),C(Ce(12,V=>ne(.059+.014*V+.004*ut(V*xt),de+.028+.541*V,.021)),.009,at,5),C(Ce(10,V=>ne(.062+.014*V,de+.068+.449*V,.026)),.0038,Lt,4);let ie=O*(a?.996:.977),x=a?1.001:.974,E=l?-.791:-.603,w=te(.132,.962,O,.011);C([w,[O*.881,x-.057,E+.025],[ie-.06*O,x-.018,E]],.025,g,7),R(w,.031,.038,.068,at,8);let A=(V,z,k=0)=>Ce(28,q=>{let j=Tt(gt*q),ye=ut(gt*q),se=xe=>Math.sign(xe)*Et(Gt(xe),o?.6:.79);return[ie+.118*V*se(j),x+.061*V*se(ye)+k+.01*j*O,E+z+.022*j*O]});U([A(.001,-.094),A(.28,-.091),A(.46,-.082),A(.676,-.069),A(.83,-.051),A(.936,-.031),A(.992,-.008),A(1,.032)],o?m:f),U([A(1,.028),A(1,.044),A(.916,.051),A(.85,.046)],g),U([A(.85,.046),A(.55,.055),A(.001,.062)],[6519434,1.63]),o||C(Ce(7,V=>[ie+Be(-.07,.07,V),x-.019,E-.091+.04*(V-.5)*(V-.5)]),.0047,Lt,4)}if(!a){for(let O of[-1,1]){let le=l?.832:.884;F(10,2,(me,Se)=>te(le+.04*Se,.219*me,O,.014),rt),F(27,3,(me,Se)=>te(le+.007+.026*Se,.195*me,O,.019+.0015*(Math.round(me*27)%2)),(me,Se)=>[Math.round(me*27)%2?16724258:8918553,.2,2.5])}C(Ce(10,O=>te(.94-.049*O-.024*O*O,.631*O,1,.025)),.008,rt,4),C(Ce(9,O=>te(.926-.041*O*O-.013*O,.189+.485*O,1,.024)),.006,at,4)}if(!l)for(let O of[-1,1])C(Ce(18,le=>{let me=Be(a?1.608:1.925,2.222,le);return ce(O*(.728+.024*le),Z(me)-.006,me)}),.004,rt,4);a||R(te(.939,.009,1,.025),.026,.018,.018,at,7);let fe=(...O)=>jo(U,...O);if(s===2){let O=l?1.531:1.355;for(let le of[-1,1]){U(Ce(5,Re=>{let ne=le*(.45+.083*Re),de=Be(l?1.272:.877,O+.022,Re),we=(l?1.64:1.917)+(l?.437:.243)*Re;return[[ne-.018,de,we-.08],[ne-.018,de,we+.08],[ne+.018,de,we+.08],[ne+.018,de,we-.08],[ne-.018,de,we-.08]]}),M);let me=.965*le,Se=[[me,O-.04,1.97],[me,O+.072,1.938],[me,O+.137,2.343],[me,O-.047,2.358],[me,O-.093,2.26],[me,O-.04,1.97]],W=Se.map(([Re,ne,de])=>[Re+.018*le,ne,de]);U([Se,W],y),U([Se,Se.map(()=>[me,O,2.16])],M),U([W,W.map(()=>[me+.018*le,O,2.16])],M),U([W.slice(1,3),W.slice(1,3).map(([Re,ne,de])=>[Re+.005*le,ne-.029,de])],y)}fe(.97,O,2.325,.32,.052,M,-.038),fe(.939,O+.087,2.329,.052,.009,y,-.038)}else if(s===0&&l){fe(.737,1.33,2.041,.447,.012,f,-.042),fe(.72,1.317,2.037,.158,.011,M,-.042);for(let O of[-1,1])U(Ce(9,le=>{let me=O*(.593+.087*le),Se=1.244+le*.117,W=1.696+.08*le;return[[me-.019,Se,W-.104],[me-.022,Se,W+.141],[me+.022,Se,W+.141],[me+.016,Se,W-.104],[me-.019,Se,W-.104]]}),f)}else if(s===0&&a){for(let O of[-1,1])U(Ce(16,le=>{let me=O*(.688+.072*le),Se=.878+.535*le,W=1.922+.13*le,Re=.265-.127*ut(le*xt*.63);return[[me-.032,Se,W-Re],[me-.043,Se,W+.127],[me-.028,Se,W+.144],[me+.031,Se,W+.144],[me+.043,Se,W+.126],[me+.043,Se,W-Re],[me+.005,Se,W-Re-.025],[me-.032,Se,W-Re]]}),f);fe(.796,1.358,2.214,.328,.032,f,-.024),fe(.733,1.327,2.216,.108,.027,M,-.02),fe(.702,.941,2.194,.213,.031,f,-.035)}else if(s===0){for(let O of[-1,1])U(Ce(12,le=>{let me=O*(.61+.125*le),Se=.899+.014*le;return[[me,Se-.026,2.008],[me,Se+.031,2.051],[me,Se+.061,2.182],[me,Se-.009,2.154]]}),m);fe(.876,.903,2.325,.258,.052,m,-.054),fe(.874,.963,2.331,.079,.017,rt,-.06)}let he=(O,le,me,Se)=>be(O,me?I:X,le)+(me?1:-1)*Se;function _e(O,le,me,Se,W,Re,ne,de=!0,we=0,ie=0){let x=me>.29?10:6,E=Se>.086?6:4;F(x,E,(w,A)=>{let V=2*A-1,z=Se*(V*(1.46-.46*V*V)),k=(2*w-1)*(me-W+Zi(an(0,W*W-Et(an(0,Gt(z)-Se+W),2)))),q=O+k*(1+z*we),j=le+z+k*ie;return[q,j,he(q,j,de,Re)]},ne)}let ze=[[6161680,14947093,16743500,.96],[6435072,16746247,16768105,-.86],[3622744,11057090,15595263,-.65],[6836520,15579979,16773029,-.97],[1847358,10205897,15595519,-1.1],[3605770,10096661,16726045,.79]];function pe(O,le,me,Se,W,Re,ne=8,de=!0,we=0){let[ie,x,E,w]=ze[Re];F(2*ne,6,(A,V)=>{let z=O+(A*2-1)*me*(1-.072*Et(2*V-1,6)),k=le+Se*(V*2-1)+we*(z-O),q=Math.round(2*ne*A)%2,j=Gt(V-.5);return[z,k,he(z,k,de,W+.0032*q+.003*(.5-j))]},(A,V)=>{let z=Math.round(2*ne*A)%2,k=Math.round(6*V);return!k||k===6?[ie,.56]:k===3&&z?[E,.37,w]:k===5?[x,.37,w*.62]:[x,.55,w*(z?.94:.56)]})}function Fe(O,le,me,Se,W=!1){let Re=(ne,de)=>Ce(20,we=>{let ie=O+Tt(gt*we)*me*ne,x=le+ut(gt*we)*me*ne;return[ie,x,he(ie,x,!1,Se+de)]});U([Re(1,0),Re(.966,.006),Re(.877,.007)],g),U([Re(.877,.007),Re(.763,.011),Re(.588,.005)],(ne,de)=>[de===1?4405805:W?16765284:13162460,.85]),U([Re(.588,.005),Re(.525,.008),Re(.308,.013),Re(.001,.015)],(ne,de)=>[W?de<.33?13270300:16771454:de<.33?7837875:15924479,.72,-.53-.8*de]);for(let ne=0;ne<14;ne++){let de=ne/14*gt;U([[.61,.88],[.61,.88]].map((we,ie)=>we.map(x=>{let E=O+me*x*Tt(de+ie*.095),w=le+me*x*ut(de+ie*.095);return[E,w,he(E,w,!1,Se+.013)]})),[W?16761670:12242650,.94,-.85])}}function Ne(O,le,me,Se,W,Re,ne,de=!1){_e(0,O,le+.023,me+.015,.034,Se-.009,at,!1,ne),_e(0,O,le+.015,me+.009,.028,Se-.005,v,!1,ne),_e(0,O,le+.008,me+.003,.023,Se,yt,!1,ne);for(let x of[-1,1])U(Ce(6,E=>{let w=2*me*(E-.5),A=x*(le+.014-.008*Et(2*E-1,8))*(1+w*ne);return[[A,O+w,he(A,O+w,!1,Se-.004)],[A*.974,O+w,he(A*.974,O+w,!1,.002)]]}),g),U(Ce(14,E=>{let w=(2*E-1)*le*(1+x*me*ne),A=O+x*(me+.009);return[[w,A,he(w,A,!1,Se-.005)],[w,A,he(w,A,!1,.002)]]}),at);let we=(x,E,w)=>{let A=le*x*(1+E*me*ne),V=O+me*E;return[A,V,he(A,V,!1,Se+w)]};for(let x=1;x<=Re;x++){let E=2*x/(Re+1)-1;U(Ce(14,w=>[we(w*1.972-.986,E-.059,.005),we(w*1.972-.986,E,.011),we(w*1.972-.986,E+.028,.011)]),de?S:v),de||C(Ce(10,w=>we(w*1.956-.978,E+.03,.013)),.0018,Lt,3)}let ie=de?W+Math.ceil(W*me/le):W;for(let x=-ie;x<=ie;x++)if(de)for(let E of[-1,1]){let w=x/W,A=me/le,V=E*A,z=an(-1,(-.98-E*w)/A),k=Di(1,(.98-E*w)/A);k<=z||U(Ce(4,q=>{let j=Be(z,k,q);return[we(w+j*V-.004,j,.013),we(w+j*V+.004,j,.014)]}),E<0?v:Lt)}else{let E=x/(W+.382);U(Ce(3,w=>[we(E-.009,w*1.95-.97,.003),we(E+.009,w*1.95-.97,.004)]),Lt)}}function Pe(O,le,me,Se){let W={H:["06","28","35"],1:["317","68"],6:["206853"],X:["08","26"],2:["025368"],0:["02860"],F:["602","34"],8:["02860","35"]},Re=o?"H16":a?"X20":"F18";for(let ne=0;ne<3;ne++)for(let de of W[Re[ne]])for(let we=1;we<de.length;we++){let ie=(w,A)=>{let V=.5*(1-Math.floor(w/3)),z=O+me*((ne-1)*.94+.35*(w%3-1)+.21*V),k=le+me*V;return[z,k,he(z,k,!0,Se+A)]},x=de[we-1],E=de[we];C([ie(x,0),ie(E,0)],.0049,yt,4),C([ie(x,.004),ie(E,.004)],.0038,[13949403,1.13,-.84],5)}}function $(O,le,me){U(O.map(([Se,W,Re])=>Ce(28,ne=>{let de=Be(-Re,Re,ne);return[de,Se,he(de,Se,le,W)]})),me)}let Ve=o?m:c,Xe=(O,le,me)=>{$(O,le,me);for(let Se of[-1,1])U(O.map(([W,Re,ne])=>Ce(9,de=>{let we=de*xt*.5,E=(le?I:X)-(le?1:-1)*.179,w=he(ne,W,le,Re),A=H(E)+(o?.006:0)-.034*Cn(.566,.249,W),V=Be(ne,A,ut(we))+an(0,Re)*.28*ut(2*we);return[Se*V,W,Be(w,E,1-Tt(we))]})),me)};Xe([[.587,-.003,.821],[.565,.016,.823],[.53,.042,.826],[.479,.049,.831],[.31,.047,.819],[.27,.045,.812],[.242,.042,.811],[.233,.058,.809],[.201,.061,.799],[.17,.022,.781],[.148,-.019,.762]],!0,Ve);for(let O of[-1,1])_e(O*.661,.27,.108,.015,.013,.053,rt),_e(O*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);$([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,at),$([[.173,.068,.769],[.156,.07,.759]],!0,rt);for(let O=-2;O<=2;O++){let le=O*.156;U([[[le-.008,.184,2.289],[le-.008,.115,2.311],[le-.008,.113,2.203]],[[le+.008,.184,2.289],[le+.008,.115,2.311],[le+.008,.113,2.203]]],at)}if(r){$([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,M),$([[.117,.211,.904],[.097,.208,.913]],!1,y),$([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,M),$([[.096,.139,.904],[.078,.143,.906]],!0,y);for(let O of[-1,1]){U(Ce(12,Se=>{let W=Be(-.922,.92,Se),Re=.958+.043*Et(Se,6);return[[O*.857,.167,W],[O*Re,.125,W],[O*Re,.072,W],[O*.858,.074,W]]}),M),U(Ce(12,Se=>{let W=Be(-.922,.92,Se),Re=.961+.043*Et(Se,6);return[[O*Re,.108,W],[O*Re,.079,W]]}),y);let le=[[.878,.109,-2.238],[.91,.204,-2.066],[.889,.091,-1.97],[.878,.109,-2.238]],me=[-.011,.011].map(Se=>le.map(([W,Re,ne])=>[O*(W+Se),Re,ne]));U(me,M);for(let Se of me)U([Se,Se.map(()=>[O*.895,.13,-2.09])],at);U([[[O*.796,.092,-2.31],[O*.92,.092,-2.26],[O*.92,.092,-1.93]],[[O*.796,.117,-2.31],[O*.92,.117,-2.26],[O*.92,.117,-1.93]]],M);for(let Se of[-.922,.92]){let W=Se<0?.958:1.001;U([[[O*.857,.167,Se],[O*W,.125,Se]],[[O*.858,.074,Se],[O*W,.072,Se]]],M)}for(let Se=0;Se<3;Se++){let W=O*(.083+Se*.143);U([[[W,.178,2.342],[W,.059,2.416],[W,.063,2.127]],[[W+.022,.178,2.342],[W+.022,.059,2.416],[W+.022,.063,2.127]]],S)}}}ea(U,ce,he,H,X,Ve,at),Ne(.269,o?.42:.436,.096,.078,o?7:15,4,-.69,!o),_e(0,.361,.374,.153,.044,.059,M,!0,.29),_e(0,.361,.347,.137,.042,.066,at,!0,.24),_e(0,.363,.276,.084,.008,.076,yt),_e(0,.452,.277,.006,.004,.079,Lt);for(let O of[-1,1]){let le=(me,Se,W,Re,ne,de)=>{let we=(x,E)=>[me+x*W,Se+E*Re],ie=[we(-1,-1),we(-1,1),we(1,1),we(1,-1),we(-1,-1)];U([-.006,de].map(x=>ie.map(([E,w])=>[E,w,he(E,w,ne,x)])),g)};O===1&&(le(0,.407,.278,.079,!1,.095),le(0,.363,.268,.079,!0,.076)),o&&(le(O*.596,.541,.191,.043,!1,.064),le(O*.59,.283,.122,.063,!1,.079)),_e(O*.151,.47,.052,.012,.007,.068,v),_e(O*.151,.465,.042,.004,.003,.075,[16773574,.37,-.77]),pe(O*.661,.27,.088,.01,.062,5,7)}_e(0,.407,.283,.083,.011,.094,M,!1),_e(0,.407,.274,.081,.008,.097,v,!1),_e(0,.407,.265,.076,.007,.099,g,!1);function Je(O,le){for(let me of[-1,1]){let Se=(W,Re,ne)=>[W,O+Re,he(W,O+Re,!1,le+ne)];U(Ce(5,W=>{let Re=me*.05*W;return[Se(Re,.003+.022*W,.002),Se(Re,-.008+.025*W,.006),Se(Re,-.026+.033*W,.001)]}),[13819365,1.36,-.83])}}let He=(O,le,me,Se,W,Re,ne,de=0)=>{U(Ce(12,we=>{let ie=O+Be(-Se,Se,we),x=le-Di(.018,W*.19)*Et(we*2-1,8),E=me+.009*Et(we*2-1,8);return[[ie,x-W,E],[ie,x+W-.011,E],[ie,x+W,E+.014],[ie,x+W-de,E+Re],[ie,x-W,E+Re],[ie,x-W,E]]}),ne);for(let we of[O-Se,O+Se])U([[[we,le-W,me+.008],[we,le+W-.021,me+.008]],[[we,le-W,me+Re],[we,le+W-.018-de,me+Re]]],ne)};if(o){Xe([[.53,.003,.804],[.519,.034,.818],[.466,.057,.822],[.311,.055,.824],[.156,.032,.796],[.135,-.028,.778]],!1,m),Xe([[.494,.061,.824],[.456,.061,.827]],!1,rt),Xe([[.502,.053,.829],[.464,.059,.832]],!0,rt),_e(0,.71,.854,.113,.021,.021,rt),_e(0,.71,.319,.094,.012,.027,[4334121,.81]);for(let O=-5;O<=5;O++)_e(0,.713+.015*O,.308,.0024,.001,.031,[7090480,.77]);Pe(0,.708,.071,.036),Ne(.544,.326,.048,.067,9,3,.32),Je(.551,.091),C(Ce(23,O=>{let le=1.655*(O-.5);return[le,.844,he(le,.844,!0,.006)]}),.0036,p,4)}else if(a){He(0,.825,-1.561,.319,.126,.536,c,.094),He(0,.872,-1.568,.273,.057,.086,rt,.015),He(0,.867,-1.572,.257,.043,.061,yt);for(let O of[-.19,-.063,.063,.19])He(O,.866,-1.574,.006,.041,.025,Lt);Ne(.583,.313,.089,.037,10,3,1.14,!0),_e(0,.583,.064,.034,.026,.057,Lt,!1),_e(0,.583,.058,.029,.024,.062,at,!1),Je(.588,.071),_e(0,.828,.213,.026,.017,.024,rt),_e(0,.828,.199,.017,.011,.044,[16720914,.1,2.5]),_e(0,.717,.067,.024,.022,.022,Qt),_e(0,.717,.057,.018,.016,.027,fr),Pe(-.18,.657,.052,.026);for(let O=-8;O<=8;O++)_e(.022*O,.828,.009,.011,.004,.046,[16721179,.2,2.4])}else Ne(.477,.218,.038,.025,9,2,.31,!0),Je(.505,.052),_e(0,.751,.119,.026,.018,.032,rt),_e(0,.751,.103,.01,.009,.038,Lt),Pe(-.237,.645,.057,.029),Xe([[.488,.061,.831],[.452,.062,.829]],!0,at);for(let O of[-1,1]){if(!o){let le=l?.412:.329;C([[O*(le+.024),.858,he(le+.024,.858,!0,.019)],[O*le,.819,he(le,.819,!0,.017)],[O*(le-.019),.609,he(le-.019,.609,!0,.018)],[O*(le-.063),.562,he(le-.063,.562,!0,.021)],[0,.562,he(0,.562,!0,.021)]],.0045,S,4)}if(o){let le=O*.538,me=(ne,de,we=0)=>{let ie=2*ne-1,x=2*de-1,E=le+ie*(.179-.012*x*x),w=.756+.087*x-.009*Et(ie,6);return[E,w,-2.083-.022*(1-ie*ie)+.013*x+.004*x*x-we]},Se=[[-2.111,.185,.836,.013],[-2.099,.2,.849,.014],[-2.072,.202,.856,.016],[-1.954,.199,.84,.014],[-1.791,.194,.777,.016],[-1.688,.189,.744,.018],[-1.581,.182,.722,.015]],W=(ne,de,we,ie,x)=>{let E=x*2-1;return[le+de*E,we-ie*(.57*E*E+.43*Et(E,8)),ne+.021*Et(E,4)]};U(Se.map(ne=>Ce(12,de=>W(...ne,de))),f);for(let ne of[-1,1])U(Se.map(de=>{let we=W(...de,(ne+1)*.5),[ie,x,E]=we;return[we,[ie+ne*.003,x-.007,E],[ie+ne*.002,x-.014,E+.001],[ie+ne*.001,x-.021,E+.002]]}),f),U(Se.map(de=>{let[we,ie,x]=W(...de,(ne+1)*.5);return[[we-ne*.007,ie-.012,x],[we-ne*.009,ie-.03,x],[we-ne*.015,.655,x-.017]]}),g),C(Se.slice(1,6).map(de=>{let[we,ie,x]=W(...de,(ne+1)*.5);return[we,ie-.024,x]}),.0031,v,4);U([Ce(12,ne=>W(...Se[0],ne)),Ce(12,ne=>me(ne,.884)),Ce(12,ne=>me(ne,.05)),Ce(12,ne=>{let[de,we,ie]=me(ne,.017);return[de,.632,ie+.006]})],g);let Re=(ne,de,we)=>F(12,4,(ie,x)=>me(.5+(ie-.5)*ne,.5+(x-.5)*de,we[0]),we[1]);Re(.987,.95,[.007,at]),Re(.943,.891,[.009,v]),Re(.874,.827,[.012,p]),Re(.824,.772,[.014,g]),F(30,10,(ne,de)=>{let we=Math.round(ne*30)%2;return me(.103+.794*ne,.14+.705*de,.017+.009*ut(ne*xt)*ut(de*xt)+.002*we)},(ne,de)=>{let we=Math.round(30*ne),ie=Math.round(10*de),x=we%2,E=ut(xt*ne)*ut(xt*de);return[ie===10||ie===0?6583681:!x&&we%4===0?13028818:15921369,.82,-(.49+.85*E+.154*x+.117*(ie%2))]});for(let ne of[.29,.616,.767])C(Ce(18,de=>me(.11+de*.78,ne,.029)),.0015,[10859204,.69,-.77],3);for(let ne of[-1,1])R(me(.5+.454*ne,.47,.018),.005,.006,.004,Lt,4);_e(O*.596,.541,.198,.045,.012,.064,yt,!1),pe(O*.526,.541,.113,.031,.071,2,11,!1),pe(O*.714,.541,.053,.031,.071,1,5,!1),_e(O*.59,.283,.131,.067,.013,.079,yt,!1),_e(O*.59,.283,.118,.057,.009,.083,v,!1),pe(O*.59,.283,.11,.049,.088,3,13,!1),_e(O*.57,.712,.244,.097,.012,.034,[6558500,.59]);for(let ne of[.666,.733,.782]){let de=ne===.666;pe(O*(de?.574:.537),ne,de?.144:.183,de?.031:.021,.039,0,de?13:17),pe(O*.764,ne,.041,de?.031:.021,.039,de?0:1,4)}pe(O*.385,.666,.036,.031,.041,2,4),_e(O*.828,.718,.009,.064,.005,.034,[7541529,.5])}else if(a){_e(O*.598,.575,.242,.105,.029,.015,rt,!1,.28,O*.104),_e(O*.595,.575,.229,.094,.022,.021,v,!1,.28,O*.104),_e(O*.586,.574,.206,.085,.02,.026,fd,!1,.28,O*.104),Fe(O*.469,.565,.069,.03),Fe(O*.629,.584,.079,.03),pe(O*.769,.596,.045,.079,.035,1,7,!1,O*.13),_e(O*.651,.269,.161,.14,.086,.063,f,!1),Fe(O*.651,.269,.131,.074,!0);for(let le=-1;le<=1;le++)C(Ce(9,me=>{let Se=.269+le*.036,W=O*.651+(me-.5)*.227;return[W,Se,he(W,Se,!1,.092)]}),.0028,v,4);_e(O*.607,.707,.263,.139,.032,.017,rt,!0,.23,O*.053),_e(O*.607,.707,.253,.126,.023,.026,[7866393,.6],!0,.23,O*.053);for(let le=0;le<3;le++){let me=O*(.455+.154*le),Se=.711+.009*(le-1);pe(me,Se+.057,.073,.049,.034,le===0?2:le===1?1:0,8,!0,O*.053),pe(me,Se-.049,.072,.046,.034,0,8,!0,O*.053),_e(me,Se-.051,.059,.005,.003,.046,[16731178,.42,1.03])}for(let le=0;le<3;le++){let me=-1.543+.096*le;He(O*.476,Z(me)-.018,me,.097,.021,.053,S,.008)}}else{_e(O*.538,.459,.239,.081,.071,.014,rt,!1,.41,O*.157),_e(O*.538,.459,.226,.071,.063,.021,p,!1,.41,O*.157),_e(O*.503,.451,.18,.065,.055,.026,fd,!1,.4,O*.157),Fe(O*.427,.441,.055,.033),Fe(O*.574,.474,.06,.033),pe(O*.704,.483,.031,.044,.038,1,5,!1,.14*O),_e(O*.607,.259,.117,.056,.046,.062,yt,!1);for(let le=-1;le<=1;le++)_e(O*.607,.259+.023*le,.088,.005,.004,.071,Lt,!1);_e(O*.633,.712,.202,.149,.068,.017,rt,!0,.25,O*.08),_e(O*.633,.712,.193,.138,.059,.026,[7210521,.51],!0,.25,O*.08),pe(O*.633,.775,.168,.052,.032,0,16,!0,O*.087),pe(O*.565,.698,.093,.023,.035,2,9,!0,O*.087),pe(O*.739,.706,.064,.024,.036,1,6,!0,O*.087),pe(O*.63,.635,.149,.032,.036,0,14,!0,O*.087)}}for(let O=0;O<(l?2:1);O++){let le=a?.556:-.593+.124*O,me=a?.073:l?.052:.056,Se=(Re,ne)=>Ce(26,de=>[le+me*Re*Tt(de*gt),.149+me*Re*ut(de*gt),ne+.018*ut(de*gt)]),W=r?2.413:2.344;U([Se(1.38,2.118),Se(1.27,W-.09),Se(1.01,W-.067)],v),U([Se(1.012,W-.068),Se(1.02,W-.028),Se(1.014,W-.009)],r?[4275554,1.19]:Lt),U([Se(1.017,W-.009),Se(.98,W),Se(.912,W+.002),Se(.869,W-.004)],Qt),U([Se(.869,W-.004),Se(.833,W-.019),Se(.812,W-.051),Se(.002,W-.053)],g),U([Se(.801,W-.013),Se(.002,W-.013)],yt)}let nt=[],oe=O=>ta(u,O,n,i);for(let O of[-1,1]){let le=oe(O);for(let me of[L,T]){let Se=me===L?le:le.clone();Se.position.set(O*(me===L?.796:.81),D,me),Se.rotation.order="YXZ",h.add(Se),nt.push(Se),na({surface:F,strip:U,pipe:C,ellipse:R},O,Se.position.x,D,me,n,i)}}if(h.add(P()),l){let O=h.children.at(-1).geometry,le=O.attributes.position;for(let me=0;me<le.count;me++)le.setZ(me,N(le.getZ(me)));O.computeVertexNormals();for(let me of nt)me.position.z=N(me.position.z)}let b=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0085":a?"NP 0207":"NP 0018"),_=O=>bi(512,142,(le,me,Se)=>{le.fillStyle=O?"#edf0e9":"#f9ae19",le.fillRect(0,0,me,Se),le.fillStyle="#121317",le.font="bold 122px Arial, sans-serif",le.textAlign="center",le.textBaseline="middle",le.fillText(b,256,79,469);for(let W of[11,501])for(let Re of[12,130])le.beginPath(),le.arc(W,Re,4,0,gt),le.fill()}),ee=_(!1),re=_(!0);re.colorSpace=$t;let ue=new kt(new hn(.516,.143),new cn({map:re}));ue.rotation.y=xt,ue.position.set(0,.407,X-.103+(l?.17:0)),h.add(ue),ee.colorSpace=$t;let ge=new kt(new hn(.516,.143),new cn({map:ee}));ge.position.set(0,.363,I+.081-(l?.33:0)),h.add(ge);let Ge=bi(128,256,(O,le,me)=>{O.filter="blur(7px)",O.fillStyle="#000",O.fillRect(19,22,le-38,me-44)}),Te=new kt(new hn(2.98,5.68),new cn({transparent:!0,map:Ge,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l&&(Te.scale.y=.88),Te.position.y=.013,Te.rotation.x=-xt*.5,Te.renderOrder=-2,h.add(Te);let Oe=bi(128,256,(O,le,me)=>{for(let Se of[!1,!0]){let W=O.createRadialGradient(64,64,0,64,64,64);for(let[Re,ne]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])W.addColorStop(Re,(Se?"rgba(180,218,255,":"rgba(252,18,8,")+ne+")");O.fillStyle=W,O.fillRect(0,0,le,me/2),O.translate(0,me/2)}});Oe.colorSpace=$t;let Ke=new cn({transparent:!0,blending:hi,map:Oe,depthWrite:!1,vertexColors:!0}),De=Ke.clone();function Ze(O,le,me,Se,W,Re,ne){let de=new Zt,we=[],ie=[],x=[];for(let A of[-1,1])for(let V of[!1,!0]){let z=we.length/3;for(let k=0;k<4;k++){let q=k%2,j=k>>1,ye=A*(V?.539:.584)+O*(q-.5)*(V&&!Re?-1:1),se=le*(j-.5),xe=0;V&&Re?se+=2*W+.32:V?(se=se*.78+(o?.742:a?.575:.467)-Se,xe=X-.045-W+(l?.17:o?.114:0)):l&&(xe=-.33),we.push(ye,se,xe),ie.push(q,(V?0:.5)+j*.5)}x.push(z,z+1,z+2,z+2,z+1,z+3)}de.setIndex(x),de.setAttribute("position",new Rt(we,3)),de.setAttribute("uv",new Rt(ie,2));let E=new Mn(new Float32Array(16*4).fill(1),4);de.setAttribute("color",E);let w=new kt(de,me);return w.position.set(0,Se,W),w.rotation.x=Re,w.renderOrder=ne,h.add(w),(A,V)=>{if(!(E.getW(0)===Math.fround(A)&&E.getW(4)===Math.fround(V))){for(let z=0;z<16;z++)E.setW(z,z&4?V:A);E.needsUpdate=!0}}}let Qe=Ze(.86,.55,Ke,.71,I+.079,0,2),je=Ze(.9,3.7,De,.017,2.68,-xt/2,1);return h.userData.update=({speed:O=0,brake:le=0,steer:me=0,rain:Se=!1,night:W=!0,dt:Re=.016,s:ne,period:de=40})=>{u.uniforms.stop.value=le,u.uniforms.dark.value=W?1:0,u.uniforms.wet.value=Se?1:0;let we=(ne??0)%de,ie=we>de*.5?we-de:we;u.uniforms.lamp.value.set(-2.15,5.7,ie).normalize().applyQuaternion(h.quaternion),u.uniforms.power.value=W?ne===void 0?.55:Math.exp(-ie*ie*.007):0,u.uniforms.progress.value=ne??0,Qe((W?.57:.16)+le*.65,W?.65:.11),je(Se?(W?.6:.22)+le*.35:(W?.18:.04)+le*.22,Se?W?.46:.12:W?.09:.015);for(let x of nt)x.rotation.x=(x.rotation.x-Re*O/(3.6*D))%gt,x.position.z<0&&(x.rotation.y=-.35*me)},h.userData.update({}),h}function u1(n,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===8,a=new bn,l=Jo(+t,s!==1,n),h=[e?.paint??(o?432011:16738334),o?1.12:.96,5],u=[h[0],h[1],6],c=[1120037,.5],d=[1580587,.64],p=[o?16038980:16728342,.72],g=x=>x-Math.sign(x)*((o?.072:.044)*mn(Gt(x)/.89)+(o?x>0?.168:.119:x>0?.073:.022)*mn((Gt(x)-1.68)/(x>0?.55:.535))),{surface:v,pipe:m,strip:f,ellipse:M,mesh:S}=hr(l),y=-1.285,N=1.285,F=.338,C=.375,U=-2.215,R=2.23,P=o?[[U,.842,.515,.498],[-2.01,.878,.569,.569],[-1.52,.91,.728,.758],[-1.285,.923,.757,.79],[-.88,.88,.777,.788],[.045,.859,.789,.792],[.78,.934,.827,.861],[1.285,.956,.84,.889],[1.766,.926,.856,.893],[R,.865,.867,.855]]:[[U,.785,.529,.52],[-2.062,.854,.573,.581],[-1.713,.906,.662,.706],[-1.287,.942,.737,.793],[-.976,.91,.762,.762],[-.324,.858,.775,.712],[.217,.864,.765,.739],[.852,.935,.809,.849],[1.294,.979,.855,.929],[1.671,.956,.872,.903],[2.025,.905,.859,.858],[R,.848,.821,.806]],L=x=>wn(P,1,x),T=x=>wn(P,2,x),D=x=>wn(P,3,x);function B(x,E,w){let A=Et(Gt(x)/.932,o?6:3);return E+Cn(-1.73,U,E)*(A*(o?.078:.232)+.021*Et((w-.39)/.29,2))-Cn(1.74,R,E)*(A*(o?.061:.19)+.019*Et((w-.51)/.38,2))}function X(x,E,w){return[x,E,B(x,w,E)]}let I=[1055015,1.18,7],Y=[7964313,.86],H=[3621974,.56],Z=[14607596,1.1],J=x=>Math.sign(x)*Gt(x)**.72;function be(x,E,w,A=H){for(let V of[-1,1])for(let z=1;z<E+w;z++){let k=an(0,(z-E)/w),q=Di(1,z/w);f(Ce(3,j=>{let ye=Be(k,q,j),se=(z-w*ye)/E;return[-.048,.048].map(xe=>x(mn((V>0?se:1-se)+xe/E),ye,V>0?.001:.0025))}),A)}}function ce(x,E,w,A=16){f(x.map(([V,z])=>Ce(A,k=>E(V*Tt(gt*k),V*ut(gt*k),z))),w)}function Ae(x){let E=L(x),w=T(x),A=D(x),V=Gt(Gt(x)-N),z=1-Cn(.38,.55,V),k=V<=C+1e-7?F+Zi(an(0,C*C-V*V)):.133,q=A-.05,j=an(k,q-.22),ye=(1-z)*.043,se=o?.014:.038;return[[0,w],[E*.36,w-.004],[E*.6,w-.013],[E*.74,Be(w,A,o?.13:.51)-.011],[E*.85,Be(w,A,.85)],[E*.92,A],[E*.966,A-se*.34],[E*.987,A-se],[E*.996,q],[E,Be(q,j,.33)],[E,Be(q,j,.75)],[E-.002,j],[E-ye*.43,Be(j,k,.33)],[E-ye,Be(j,k,.73)],[E-ye*.7,Be(j,k,.84)],[E-.012,Be(j,k,.92)],[E-.024,k]]}Ko({id:n,belt:Ae,skin:X,strip:f,nose:U,tail:R,front:y,back:N,arch:C,paint:h,dark:rt});for(let x of[-1,1]){for(let K of[y,N]){let ae=Ce(si,Le=>{let qe=K-C*Tt(Le*xt),Ue=F+C*ut(Le*xt);return[x*(L(qe)-.024),Ue,qe]});f([ae,ae.map(([Le,qe,Ue])=>[x*.69,qe,Ue])],rt);for(let Le of[0,si]){let[qe,Ue,We]=ae[Le];f([[[qe,Ue,We],[x*.69,Ue,We]],[[qe,.118,We],[x*.69,.118,We]]],at)}f([ae,ae.map(([Le,qe,Ue],We)=>[x*(L(Ue)-.003),qe+.015*ut(We*xt/si),Ue-.015*Tt(We*xt/si)])],h),f([ae.map(([Le,qe,Ue])=>[x*.7,qe,Ue]),ae.map(([Le,qe,Ue])=>[x*.7,.136,Ue])],yt)}let E=Ce(9,K=>{let ae=Be(-.906,.906,K),Le=x*(L(ae)-.015);return[[Le-x*.03,.205,ae],[Le+.014*x,.167,ae],[Le+.033*x,.135,ae],[Le+.02*x,.108,ae],[Le-.02*x,.11,ae]]});f(E,h),f([E.map(K=>K[3]),E.map(K=>[K[3][0],.098,K[3][2]])],at);for(let K of[0,9]){let ae=E[K];f([ae,ae.map(([Le,qe,Ue])=>[x*.817,qe,Ue])],at)}let w=(K,ae,Le=0)=>{let qe=Ae(K).slice(8),Ue=0;for(;Ue<qe.length-2&&ae<qe[Ue+1][1];)Ue++;let We=qe[Ue],Ye=qe[Ue+1];return X(x*(Be(We[0],Ye[0],mn((We[1]-ae)/an(1e-4,We[1]-Ye[1])))+Le),ae,K)},A=o?-.84:-.559,V=o?.246:.697,z=K=>w(A+.033*(1-K)**5,Be(.295,o?.763:.702,K),.005),k=K=>w(V+.026*ut(K*xt),Be(.321,o?.762:.774,K),.005);m([...Ce(8,K=>z(1-K)),w(A+.059,.26,.006),...Ce(20,K=>w(Be(A+.112,V-.079,K),.236,.006)),w(V-.018,.264,.006),...Ce(9,k)],.0044,yt,5),m(Ce(14,K=>w(Be(A+.131,V-.119,K),.225,.005)),.0028,u,4);for(let[K,ae]of[[A,z],[V,k]]){let qe=Ae(K).slice(4,9).reverse().map(([Ue,We])=>X(x*(Ue+.004),We+.002,K));m([ae(1),...qe],.004,yt,4)}let q=V-.13,j=o?.688:.659,ye=(K,ae,Le)=>w(q+.091*J(K),j+.026*J(ae),Le);if(ce([[1.14,.004],[1,.01],[.86,.012]],ye,at),ce([[.93,.01],[0,.009]],ye,yt),f(Ce(9,K=>{let ae=q+.164*(K-.5),Le=.013+.01*ut(xt*K);return[w(ae,j-.001,Le),w(ae,j+.012,Le+.002),w(ae,j+.017,Le-.006)]}),u),M(w(q+.114,j-.009,.006),.006,.011,.011,Y,7),m([w(q+.114,j-.015,.014),w(q+.114,j-.005,.014)],.0023,yt,3),x<0){let K=(ae,Le,qe)=>w(1.664+.104*(o?J(ae):ae),.701+.098*(o?J(Le):Le),qe);ce([[1.023,.004],[.972,.006]],K,rt,24),ce([[.974,.006],[.919,.007]],K,u,24)}if(o){let K=(ae,Le,qe=0)=>{let Ue=Be(.286+.151*Le,.84-.017*Le,ae),We=Be(.27+.058*ae,.639+.088*ae,Le),Ye=.051*(1-ae)**.35;return w(Ue,We,Ye+qe)};v(11,7,(ae,Le)=>K(ae,Le),yt),be(K,12,9,[2503490,.4]);for(let ae of[0,1])f(Ce(12,Le=>[K(Le,ae),K(Le,ae,.027),K(Le,ae+(ae?.15:-.21),.003),K(Le,ae+(ae?.24:-.28),-.074)]),u);f(Ce(8,ae=>[K(0,ae),K(0,ae,.023),K(-.153,ae,-.011),K(-.265,ae,-.083)]),h);for(let ae of[.33,.66])f(Ce(9,Le=>[K(Le,ae,.006),K(Le,ae+.03,.027),K(Le,ae+.064,.024),K(Le,ae+.082,.003)]),at),f(Ce(9,Le=>[K(Le,ae+.044,.027),K(Le,ae+.058,.026)]),Y);m(Ce(10,ae=>w(Be(-.891,.886,ae),.752+.01*ae,.002)),.006,u)}else{let K=(ae,Le)=>w(-.877+.037*Le+.189*ae*(1-Le*.18),.606-.303*Le-.024*ae,.008+.009*(1-ae));v(5,8,K,rt),be((ae,Le,qe)=>Bn(K(ae,Le),[x*(qe+.002),0,0]),6,10),f(Ce(9,ae=>[K(0,ae),w(-.895+.046*ae,.606-.303*ae,.031),w(-.924+.044*ae,.613-.318*ae,-.008)]),u);for(let ae=1;ae<4;ae++){let Le=(qe,Ue,We)=>Bn(K(qe,ae*.239+Ue),[x*We,0,0]);f(Ce(7,qe=>[Le(qe,-.035,.005),Le(qe,-.026,.019),Le(qe,.01,.021),Le(qe,.038,.008)]),at),f(Ce(7,qe=>[Le(qe,-.022,.02),Le(qe,-.012,.021)]),Y)}m(Ce(20,ae=>w(Be(-.679,.765,ae),.281+.142*Et(ae,3),.002)),.006,u,5)}for(let K of[-1.823,1.849]){let ae=(Le,qe,Ue)=>w(K+.071*J(Le),.443+.018*J(qe),Ue);ce([[1.1,.003],[1,.013],[0,.013]],ae,rt,12),ce([[.93,.012],[.88,.016],[0,.017]],ae,K<0?[13454352,.64,-.78]:[10293787,.31,-.6],12);for(let Le=-4;Le<=4;Le++)f([[-.54,.51].map(qe=>ae(Le*.176,qe,.018)),[-.54,.51].map(qe=>ae(Le*.176+.045,qe,.018))],K<0?[16757595,.47,-.91]:[15607840,.42,-.67])}m(Ce(12,K=>w(Be(1.604,2.225,K),.555+.004*ut(xt*K),.002)),.0028,rt,4),m(Ce(12,K=>w(Be(-2.195,-1.67,K),.38+.022*K,.002)),.0028,at,4),f(Ce(10,K=>{let ae=Be(1.668,2.223,K),Le=x*(L(ae)-.025);return[X(Le,.137,ae),X(Le-.017*x,.115,ae),X(x*.671,.126,ae)]}),at);let se=Ce(19,K=>{let ae=Be(o?-1.599:-1.897,o?-1.248:-.846,K),Le=L(ae)*(.606+.04*K*K);return X(x*Le,He(Le,ae)+.004,ae)});m(se,.0036,yt,4),m(se.map(K=>Bn(K,[.009*x,.001,0])),.0026,u,4);let xe=Ce(18,K=>{let ae=Be(o?1.837:1.788,R,K),Le=Be(.565,.663,K);return X(x*Le,He(Le,ae)+.005,ae)});m(xe,.004,rt,4)}v(1,1,(x,E)=>[Be(-.754,.754,x),.142,Be(U+.14,R-.14,E)],yt);let Q=o?[[0,-1.391,.695,.702],[.083,-1.17,.85,.669],[.258,-.787,1.086,.617],[.373,-.525,1.227,.606],[.428,-.398,1.255,.608],[.637,.122,1.251,.611],[.716,.36,1.232,.629],[.764,.454,1.211,.632],[.852,.595,1.066,.636],[1,.809,.807,.652]]:[[0,-.944,.73,.696],[.095,-.692,.875,.665],[.259,-.314,1.107,.601],[.368,-.015,1.202,.571],[.473,.244,1.229,.572],[.585,.554,1.21,.598],[.697,.921,1.126,.634],[.938,1.646,.911,.693],[1,1.862,.841,.732]];function te(x,E,w,A=0){let V=wn(Q,1,x),z=wn(Q,2,x),k=wn(Q,3,x),q=mn(E/.76),j=mn((E-.76)/.24),ye=V+Et(E,2.5)*(o?.275-.394*x:.261-.559*x),se=Be(T(ye),D(ye),.62)-.019,xe=k*q,K=z-(o?.029:.065)*q*q;if(E>.76){let ae=L(ye)*.908;xe=k+(ae-k)*Et(j,.74),K=Be(K,se,j*j*.57+j*.43)}if(o&&ye<-.84&&Gt(ye-y)<C&&xe>.58){let ae=F+Zi(an(0,C*C-(ye-y)**2))+.008;K=an(K,ae)}return[w*(xe+A*E),K+A*(1-.58*j),ye]}function fe(x,E,w,A){let V=(q,j=0)=>te(A+.023*q*q,Gt(q),Math.sign(q)||1,.023+j),z=te(.045,Gt(x),Math.sign(x)||1,.024),k=V(Be(E,w,.46),.017);M(z,.021,.014,.021,at,7),m([z,Bn(z,[0,.011,-.01]),k],.007,at,5),m(Ce(12,q=>V(Be(E,w,q))),.0054,yt,4),m(Ce(9,q=>V(Be(E,w,.16+q*.68),.012*ut(xt*q))),.006,c,4),m([Bn(k,[-.026,0,0]),Bn(k,[.021,0,0])],.008,H,5)}fe(-.116,-.044,.552,.069),fe(-.599,-.579,-.015,.088);for(let x of[-1,1]){let E=function(q,j,ye,se){for(let xe of[!0,!1])v(17,15,(K,ae)=>{let Le=K*(xe?.754:.723),qe=K**11,Ue=xe?0:.012;return te(Be(q+ye*K*K+Ue+.019*qe,j+se*K*K-Ue-.022*qe,ae),Le,x,xe?.008:.014)},xe?yt:I);m(Ce(16,xe=>te(q+ye*xe*xe+.02*xe**11,.75*xe,x,.009)),.005,at,5),m(Ce(16,xe=>te(j+se*xe*xe-.021*xe**11,.75*xe,x,.01)),.006,at,5),m(Ce(16,xe=>te(Be(q+ye+.018,j+se-.019,xe),.753,x,.008)),.006,H,4)};if(Qo(f,te,x,h),E(.025,o?.375:.344,.016,-.008),E(o?.773:.565,.962,o?.012:.03,-.026),o){v(10,7,(j,ye)=>te(Be(.377,.666,ye),j*.78,x,.008),fr);for(let j of[.388,.666,.744])m(Ce(12,ye=>te(j,ye*.783,x,.011)),.005,rt);let q=(j,ye)=>{let se=.241+1.566*j,xe=T(se)-.023,K=an(xe,1.216-.347*j);return[x*(.607+.079*j+.15*ye),Be(K,xe,Et(ye,2.1)),se]};v(20,6,q,u),f(Ce(20,j=>[q(j,0),[x*(.613+.079*j),.819,.241+1.566*j]]),at),m(Ce(20,j=>q(j,.12)),.01,u),m(Ce(16,j=>Bn(q(j,.03),[-x*.011,-.021,0])),.005,H,4),v(8,15,(j,ye)=>{let se=Be(.826,1.858,ye);return[x*j*.603,T(se)+.008,se]},rt);for(let j=0;j<9;j++){let ye=.849+j*.108,se=T(ye)+.017,xe=K=>{let ae=x*(.043+K*.521);return[[ae,se,ye],[ae,se+.023,ye+.061],[ae,se+.017,ye+.072],[ae,se-.002,ye+.071]]};f(Ce(4,xe),j%3===2?u:Lt);for(let K of[0,1])f([[xe(K)[0],xe(K)[1]],[xe(K)[3],xe(K)[2]]],at)}f(Ce(12,j=>{let ye=Be(.804,1.882,j),se=T(ye);return[[0,se+.042,ye],[x*.031,se+.041,ye],[x*.042,se+.036,ye],[x*.043,se,ye]]}),u);for(let j of[0,1])for(let ye of[.027,.581]){let se=.891+j*.943,xe=T(se)+(ye<.1?.043:.012);M([x*ye,xe,se],.009,.005,.009,Lt,6)}}let w=o?.674:.827,A=(q,j,ye)=>{let se=.077+.071*Et(1-j,3),xe=w-(o?.024:.082)*Et(1-j,2),K=Be(.797,.986,j)+Et(1-q,11)*.015*(.58-j)+Et(q,11)*.023*(.46-j);return te(Be(se,xe,q),K,x,ye)};v(27,11,(q,j)=>A(q,j,.006),yt),v(27,11,(q,j)=>A(.015+q*.966,.032+j*.924,.013),I),m(Ce(26,q=>A(q,.012,.018)),.006,at),m(Ce(26,q=>A(q,.975,.017)),.009,at),m(Ce(26,q=>A(q,.995,.021)),.0035,Y,4),m(Ce(26,q=>te(Be(.104,w-.044,q),.777,x,.005)),.005,rt),m(Ce(26,q=>te(Be(.104,w-.044,q),.763,x,.004)),.005,u);for(let q of[0,1])m(Ce(9,j=>A(q,j,.011)),.008,at,4);o||(v(1,10,(q,j)=>A(.692+.039*q+.027*j,j,.018),at),m(Ce(12,q=>A(.694+.027*q,q,.022)),.0035,H,4));for(let q=0;q<8;q++)m(Ce(9,j=>te(Be(o?.806:.607,.914,q/7)+.012*j*j,j*.685,x,.016)),.0011,[3284510,.16],3);let V=o?-.948:-.538,z=o?.896:.826;M([x*.783,z-.065,V],.043,.045,.07,at,8),m([[x*.786,z-.066,V],[x*.879,z-.049,V+.013],[x*.927,z-.026,V]],.026,rt,7);let k=(q,j,ye)=>[x*(.956+.117*J(q)),z+.06*J(j)+.006*q,V+ye-.015*q];ce([[0,-.079],[.34,-.075],[.53,-.067],[.72,-.052],[.892,-.034],[1,-.014],[1.05,.009],[1,.046]],k,u,28),ce([[1,.046],[.968,.053],[.861,.054],[.815,.046]],k,at,28),ce([[.837,.047],[.796,.049],[.53,.053],[0,.056]],k,[6583696,1.42],28),m(Ce(13,q=>k(Tt(xt*q)*1.04,-ut(xt*q)*1.04,.016)),.004,H,4)}let he=(...x)=>jo(f,...x);if(s===2){for(let E of[-1,1]){for(let w of[-1,1]){let A=E*.464+w*.043,V=He(Gt(A),1.951);M([A,V+.012,1.951],.013,.011,.013,Lt,6)}M([E*.464,He(.464,1.95)+.004,1.95],.078,.016,.139,c,10);for(let w of[2.045,2.231])M([E*.985,1.398,w],.007,.013,.013,Qt,6)}for(let E of[-1,1]){f(Ce(5,z=>{let k=E*(.45+.083*z),q=Be(.813,1.355+.022,z),j=1.917+.243*z;return[[k-.018,q,j-.08],[k-.018,q,j+.08],[k+.018,q,j+.08],[k+.018,q,j-.08],[k-.018,q,j-.08]]}),c);let w=.965*E,A=[[w,1.355-.04,1.97],[w,1.355+.072,1.938],[w,1.355+.137,2.343],[w,1.355-.047,2.358],[w,1.355-.093,2.26],[w,1.355-.04,1.97]],V=A.map(([z,k,q])=>[z+.018*E,k,q]);f([A,V],p),f([A,A.map(()=>[w,1.355,2.16])],c),f([V,V.map(()=>[w+.018*E,1.355,2.16])],c),f([V.slice(1,3),V.slice(1,3).map(([z,k,q])=>[z+.005*E,k-.029,q])],p)}he(.97,1.355,2.325,.32,.052,c,-.038),he(.939,1.355+.087,2.329,.052,.009,p,-.038)}else if(s===0&&o){for(let x of[-1,1])f(Ce(6,E=>{let w=x*(.682+.081*E),A=.83+.17*E,V=1.884+.173*E;return[[w-x*.05,A,V-.195],[w+x*.078,A,V-.122],[w+x*.078,A,V+.102],[w-x*.05,A,V+.165],[w-x*.05,A,V-.195]]}),u);he(.855,.972,2.271,.268,.029,u,-.057),he(.813,1.021,2.281,.056,.009,c,-.057)}else if(s===0){let x=[[0,.706,.789,1.775,.339,.126],[.22,.753,.921,1.937,.226,.069],[.33,.736,1.02,2.008,.172,.05],[.409,.681,1.079,2.032,.144,.045],[.53,.54,1.089,2.042,.12,.038],[.76,.274,1.065,2.085,.115,.029],[1,0,1.048,2.102,.103,.026]];for(let E of[-1,1])f(Ce(34,w=>{let[A,V,z,k,q]=[1,2,3,4,5].map(ye=>wn(x,ye,w)),j=Cn(.27,.445,w)*xt*.5;return Ce(18,ye=>{let se=Tt(gt*ye)*q*(1-.37*ut(gt*ye));return[E*(A+se*Tt(j)),V+se*ut(j)+.025*ut(gt*ye),z+k*ut(gt*ye)]})}),u);for(let E=-8;E<=8;E++){let w=E*.021;f([[-.008,.008].map(A=>[w+A,1.066+w*w*.19,2.219-w*w*.136]),[-.008,.008].map(A=>[w+A,1.08+w*w*.19,2.219-w*w*.136])],[16726045,.26,2.5])}}let _e=(x,E,w,A)=>B(x,w?R:U,E)+(w?1:-1)*A;function ze(x,E,w,A,V,z,k,q=!0,j=0,ye=0){let se=[];for(let K=0;K<4;K++)for(let ae=0;ae<=3;ae++){let Le=(K+ae/3)*xt*.5,qe=(K===0||K===3?1:-1)*(w-V)+V*Tt(Le),Ue=(K<2?1:-1)*(A-V)+V*ut(Le);se.push([qe,Ue])}se.push(se[0]);let xe=Ce(2,K=>se.map(([ae,Le])=>{let qe=x+ae*K*(1+Le*j),Ue=E+K*(Le+ae*ye);return[qe,Ue,_e(qe,Ue,q,z)]}));f(xe,k)}function pe(x,E,w){f(x.map(([A,V,z])=>Ce(28,k=>{let q=Be(-z,z,k);return[q,A,_e(q,A,E,V)]})),w)}let Fe=(x,E,w,A=!0)=>[x,E,_e(x,E,A,w)];function Ne(x,E,w,A,V,z,k,q=!0,j=0){let ye=se=>Math.sign(se)*Et(Gt(se),V);ce(z,(se,xe,K)=>{let ae=ye(xe)*A;return Fe(x+ye(se)*w*(1+j*ae),E+ae,K,q)},k,24)}function Pe(x,E,w,A,V,z,k,q=!0){for(let j=0;j<V;j++){let ye=E+A*2*((j+.5)/V-.5);f(Ce(6,se=>[[ye+.004,z],[ye,z+.005],[ye-.005,z+.003]].map(([xe,K])=>Fe(x+w*(se*2-1),xe,K,q))),k)}}let $={V:[[[0,1],[.42,0],[1,1]]],M:[[[0,0],[.02,1],[.5,.42],[.98,1],[1,0]]],1:[[[.05,.71],[.47,1],[.47,0]]],2:[[[.02,.918],[.122,1],[.87,1],[.961,.856],[.961,.669],[.081,.166],[.081,0],[.966,0]]],3:[[[0,1],[.84,1],[.978,.856],[.919,.59],[.67,.511],[.943,.409],[.959,.118],[.862,0],[0,0]],[[.224,.511],[.67,.511]]],0:[[[.012,.17],[.012,.833],[.186,1],[.796,1],[.975,.828],[.975,.178],[.804,0],[.174,0],[.012,.17]]]},Ve=o?"M20":"V13",Xe=o?.47:.474;for(let x=0;x<3;x++)for(let E of $[Ve[x]]){let w=A=>E.map(([V,z])=>Fe(.504+x*.055+.042*V+.009*z,Xe+.038*(z-.5),A));m(w(.053),.0064,c,4),m(w(.061),.0047,x===0?[15396593,1.11]:Qt,6)}$o(f,X,_e,L,!0,R,[[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],h);for(let x of[-1,1]){m(Ce(23,w=>Fe(x*w*.85,.544+.004*w,.037)),.004,yt,4);let E=x*.681;Ne(E,.275,.096,.017,.58,[[1.12,.046],[1,.055],[.84,.058],[0,.059]],at);for(let w=0;w<8;w++){let A=E+.0185*(w-3.5),V=.009-15e-5*(w-3.5)**2;f(Ce(2,z=>[Fe(A-.008,.275+V*(2*z-1),.061),Fe(A+.008,.275+V*(2*z-1),.061)]),[11802898,.38,-.62])}}pe([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,at),pe([[.173,.068,.769],[.156,.07,.759]],!0,rt);let Je=r?2.409:2.319;for(let x of[-1,1])for(let E=0;E<(r?3:2);E++){let w=x*(.09+E*(r?.139:.216)),A=r?.065:.096;f([[.187,Je-.063],[A+.013,Je],[A,Je-.03],[A,2.174],[.168,2.129],[.187,Je-.063]].map(([V,z])=>[[w-.009,V,z],[w+.009,V,z]]),H);for(let V of[-1,1]){let z=w+V*.009;f([[[z,.187,Je-.063],[z,A+.013,Je],[z,A,Je-.03]],[[z,.168,2.129],[z,A+.011,2.159],[z,A,2.174]]],c)}}if(r){pe([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,c),pe([[.117,.211,.904],[.097,.208,.913]],!1,p),pe([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,c),pe([[.096,.139,.904],[.078,.143,.906]],!0,p);for(let x of[-1,1])f(Ce(12,E=>{let w=Be(-.922,.92,E),A=.958+.043*Et(E,6);return[[x*.857,.167,w],[x*A,.125,w],[x*A,.072,w],[x*.858,.074,w]]}),c),f(Ce(12,E=>{let w=Be(-.922,.92,E),A=.961+.043*Et(E,6);return[[x*A,.108,w],[x*A,.079,w]]}),p),f([[[x*.895,.119,-2.242],[x*.924,.226,-2.089],[x*.91,.101,-1.984]],[[x*.88,.12,-2.241],[x*.908,.233,-2.087],[x*.894,.101,-1.988]]],c)}ea(f,X,_e,L,U,h,at);function He(x,E){let w=Ae(E),A=0;for(;A<7&&x>w[A+1][0];)A++;let[V,z]=w[A],[k,q]=w[A+1];return Be(z,q,mn((x-V)/(k-V)))}let nt=[15265791,.29,-1.1],oe=[12509183,.42,-1.13],b=[16748856,.21,-.98],_=[16720148,.28,1.04],ee=[16744800,.21,1.06],re=o?.234:.508;Ne(0,.361,.351,.142,re,[[1.083,.043],[1,.066],[.965,.068]],u,!0,.18),Ne(0,.361,.351,.142,re,[[.965,.068],[.849,.057],[.68,.056],[0,.057]],at,!0,.18),ze(0,.363,.275,.082,.01,.078,yt);for(let x of[-1,1]){let E=x*.139;ze(E,.46,.047,.012,.007,.071,at),ze(E,.455,.037,.004,.003,.074,[12441317,.5,-.66])}let ue=o?.403:.431,ge=.251,Ge=o?.096:.113,Te=o?.27:.663,Oe=(x,E,w)=>{let A=(2*E-1)*Ge,V=(2*x-1)*ue*(o?.91-.072*A/Ge:.921*Zi(1-.643*(A/Ge)**2));return Fe(V,ge+A,w,!1)};Ne(0,ge,ue,Ge,Te,[[1.14,-.011],[1,.087],[.942,.093]],u,!1,o?-.76:.73),Ne(0,ge,ue,Ge,Te,[[.942,.093],[.801,.068],[.754,.067],[0,.067]],yt,!1,o?-.76:.73);for(let x=0;x<6;x++){let E=.21+.122*x;f(Ce(10,w=>[Oe(.094+.812*w,E,.071),Oe(.094+.812*w,E+.023,.074),Oe(.094+.812*w,E+.041,.072)]),H)}be((x,E,w)=>Oe(.081+.838*x,.137+.726*E,.077+w),27,7,[5330787,.41]);let Ke=o?.436:.464;Ne(0,Ke,.048,.026,o?.625:.95,[[1.23,.001],[1,.018],[.62,.019],[0,.02]],Qt,!1),Ne(0,Ke,.038,.02,o?.64:.94,[[1,.021],[0,.021]],c,!1);for(let x of[-1,1])m([Fe(x*.024,Ke+.009,.025,!1),Fe(x*.009,Ke-.009,.026,!1),Fe(0,Ke+.001,.026,!1)],.0044,Z,4);let De=o?.337:.338;ze(0,De,.252,.076,.009,.104,yt,!1);for(let x of[-1,1]){let E=x*.221;f([[[E,De-.049,U-.104],[E,De+.021,U-.104]],[[E,De-.073,U+.012],[E,De+.021,U+.012]]],rt)}let Ze=o?.816:.766;o&&pe([[.79,.012,.829],[.816,.023,.832],[.837,.006,.81]],!0,c),ze(0,Ze,.194,.019,.012,.03,[3607572,.5]);for(let x=-8;x<=8;x++)f([-.011,.011].map(E=>[-.008,.008].map(w=>Fe(w+x*.021,Ze+E,.036))),[16724504,.15,2.5]);if(o){Ne(0,.658,.835,.134,.18,[[1.052,.001],[1,.027],[.93,.028],[0,.027]],yt),Ne(0,.658,.801,.123,.181,[[1,.028],[.886,.033],[0,.031]],[2626085,.66]),ze(0,.66,.271,.081,.016,.041,c);for(let x=-5;x<=5;x++){let E=x*.042;f([[-.009,.041],[.001,.052],[.013,.044]].map(([w,A])=>[[E+w-.008,.593,R+A],[E+w+.008,.727,R+A]]),H)}}function Qe(x,E,w,A,V,z,k,q=!1,j=0){for(let ye=0;ye<z;ye++){let se=x-w+(ye+.5)*w*2/z,xe=w/z,K=(ae,Le)=>[-1,1].map(qe=>Fe(se+xe*ae+qe*j,E+qe*A,V+Le,q));f([K(-.899,0),K(-.24,.004)],k[0]),f([K(-.24,.004),K(.899,0)],k[1])}}for(let x of[-1,1])if(o){let E=(A,V)=>{let z=Be(-2.096,-1.642,V)+A*.084,k=Be(.384,.768,A);return X(x*k,He(k,z)+.007,z)};v(10,7,E,h);for(let A of[0,1])m(Ce(9,V=>E(A,V)),.005,rt),m(Ce(11,V=>E(V,A)),.005,rt);let w=x*.566;Ne(w,.413,.213,.062,.34,[[1.072,.003],[1,.021],[.84,.03],[0,.022]],yt,!1),Ne(w,.413,.203,.055,.33,[[1,.028],[.815,.032],[.71,.034],[0,.035]],Y,!1);for(let A=0;A<2;A++){let V=x*(.472+A*.144);Ne(V,.415,.068,.045,.526,[[1.07,.031],[1,.041],[.86,.045]],Qt,!1),Ne(V,.415,.068,.045,.526,[[.86,.045],[.737,.047],[0,.045]],rt,!1),Qe(V,.416,.054,.03,.049,9,[A?oe:nt,[7114421,.51,-1]],!1,x*.002),ze(V,.416,.032,.012,.011,.056,nt,!1)}ze(x*.733,.414,.028,.043,.009,.04,[9382402,.58,-.64],!1),Qe(x*.733,.415,.024,.038,.046,4,[b,[15820046,.6,-.8]]),Ne(x*.588,.245,.145,.078,.32,[[1.109,.038],[1,.075],[.721,.061],[0,.06]],yt,!1),Ne(x*.588,.248,.104,.048,.43,[[1.076,.063],[.91,.082],[0,.08]],Qt,!1),Qe(x*.588,.249,.093,.036,.083,14,[[16772240,.3,-1],[12022817,.63,-1]]),ze(x*.588,.249,.063,.017,.01,.089,[16773023,.4,-1.03],!1);for(let A=0;A<3;A++)for(let V=0;V<4;V++){let z=x*(.365+.11*V+.027*(A-1)),k=.591+.066*A,q=V===3&&A===2,j=(ye,se,xe,K)=>f([-se,se].map(ae=>[-ye,ye].map(Le=>Fe(z+Le+x*ae*.41,k+ae,xe))),K);j(.055,.033,.037,[2494233,.67]),j(.051,.03,.041,q?[10038536,.39]:[7276565,.61]),j(.047,.025,.046,q?b:[12125968,.59,.82]),Qe(z,k,.046,.021,.049,5,q?[b,[16760143,.32,-1]]:[_,[14161440,.26,.83]],!0,x*.009),j(.036,.005,.055,q?[16769400,.31,-1]:ee)}Ne(x*.608,.378,.131,.04,.43,[[1,.05],[.91,.067],[.732,.057],[0,.054]],c),Pe(x*.608,.377,.11,.029,3,.062,Y)}else{let E=(k,q,j)=>{let ye=mn((k-.375)/.625),se=mn(k/.375),xe=Gt(q*2-1)**6,K=Be(.361+.249*ye,.744+.055*ye,q)+.018*(1-se),ae=U+an(0,.351*ye+.043*q*ye-.066*xe*ye*ye),Le=Be(.378+.021*q+.034*xe,He(K,ae)+.012,se);return[x*K,Le+j*se,B(K,ae,Le)-(.039+j)*(1-Cn(.35,.6,k))]};v(24,12,(k,q)=>E(k,q,.003),yt),v(24,10,(k,q)=>E(.021+.953*k,.032+.936*q,.008),fr),f(Ce(16,k=>[E(0,k,.003),Bn(E(0,k,.003),[0,-.008,.05])]),rt);for(let k=0;k<=1;k++)f(Ce(10,q=>[E(q*.58,k,.003),Bn(E(q*.58,k,.003),[0,-.01,.046])]),u),m(Ce(16,q=>E(q,k,.008)),.004,u,5);for(let k=0;k<4;k++){let q=.57+.088*k;f(Ce(10,j=>[E(q,.117+.757*j,.012),E(q+.014,.117+.757*j,.013)]),H)}m(Ce(14,k=>E(.047+.866*k,.069,.013)),.0029,Qt,4);for(let k of[0,1]){let q=.477+k*.16,j=.452+.012*k,ye=k?.061:.052,se=(xe,K,ae)=>Fe(x*(q+ye*xe),j+ye*K,ae-.18*ye*K,!1);ce([[1.112,.045],[1.07,.057],[.952,.061]],se,H,20),ce([[.957,.061],[.913,.065],[.817,.063]],se,Qt,20),ce([[.827,.061],[0,.058]],se,yt,18);for(let xe=0;xe<14;xe++){let K=gt*xe/14;f([K,K+.2,K+.403].map(ae=>[se(Tt(ae)*.81,ut(ae)*.81,.065),se(Tt(ae)*.5,ut(ae)*.5,.068)]),xe%2?[7770802,.87,-.78]:[12900321,.7,-.93])}ce([[.629,.07],[.581,.074],[.478,.076]],se,k?oe:Qt,18),ce([[.503,.076],[.373,.08],[0,.083]],se,k?nt:oe,18)}let w=x*.597;Ne(w,.253,.115,.085,.714,[[1.15,.031],[1,.08],[.861,.069],[0,.068]],rt,!1),Qe(w,.287,.077,.017,.081,9,[b,[13978640,.42,-.77]]);let A=(k,q,j)=>Fe(w+.042*k,.219+.035*q,j,!1);ce([[1.126,.075],[1.037,.087],[.818,.089]],A,Y),ce([[.82,.089],[.716,.084],[0,.083]],A,rt),ce([[.69,.085],[.49,.091],[0,.093]],A,nt);let V=(k,q,j)=>{let ye=.839*k,se=Cn(0,.65,k),K=.655+.04*(1-se)+(.041+.067*se-.026*Et(k,5))*(q*2-1);return[x*ye,K,_e(ye,K,!0,j)]};v(26,5,(k,q)=>V(k,q,.016),yt),v(26,8,(k,q)=>V(k*.987,.047+.902*q,.025),[2166810,.83]);for(let k of[0,1])m(Ce(18,q=>V(q,k,.019)),.004,at,4);for(let k=0;k<2;k++){let q=(j,ye,se)=>{let xe=Be(.152,.531,j),K=.648+.046*k-.038*j+.014*j*j;return Fe(x*xe,K+ye*(.008+.006*j),se)};f(Ce(14,j=>[q(j,-1.46,.029),q(j,1.46,.029)]),[5244948,.56]);for(let j=0;j<11;j++){let ye=[j/11,(j+.913)/11];f(ye.map(se=>[q(se,-1,.036),q(se,.2,.04),q(se,1,.037)]),k?_:[12978698,.24,.92]),f(ye.map(se=>[q(se,.13,.042),q(se,.32,.042)]),[16740433,.3,1])}}let z=(k,q,j)=>{let ye=.636+.161*k,se=.651+.098*q+.055*(ye-.636);return Fe(x*ye,se,j)};ce([[1.073,.029],[1,.04],[.952,.046]],z,[3671829,.7],32),ce([[.967,.047],[.894,.053],[.841,.051]],z,[9898009,.34,.64],32),ce([[.842,.051],[.707,.054],[.617,.052]],z,[13833496,.18,.84],32),ce([[.63,.052],[.592,.055],[.521,.048],[0,.044]],z,[2297623,.79],32);for(let k=0;k<30;k++){let q=(j,ye)=>[0,.476,.92].map(se=>{let xe=gt*(k+se)/30;return z(j*Tt(xe),j*ut(xe),ye)});f([q(.909,.054),q(.816,.062),q(.765,.06)],_),f([q(.756,.06),q(.665,.055)],ee),f([q(.595,.057),q(.535,.055)],[9768215,.17,.81])}Ne(x*.636,.652,.06,.024,.68,[[1.17,.048],[.91,.061],[0,.057]],H),Qe(x*.636,.652,.052,.017,.065,7,[b,[11683095,.65,-.77]],!0),Ne(x*.488,.388,.071,.025,.46,[[1.08,.052],[.94,.064],[0,.057]],H),Qe(x*.488,.389,.061,.014,.066,9,[[10004673,.88],[15267070,.6]],!0)}for(let x of o?[-.56,.56]:[-.564]){let E=o?.066:.084,w=(A,V,z)=>[x+A*E,.164+V*E,z-V*.009];ce([[1.32,2.193],[1.217,2.285],[.773,2.287],[0,2.284]],w,yt,20),ce([[.85,2.211],[1,2.307],[1.012,2.342]],w,Lt,24),ce([[1,2.339],[1.023,2.355],[1,2.373]],w,o?Y:[4608653,.94],24),ce([[1,2.372],[.953,2.381],[.895,2.38],[.851,2.373]],w,Qt,24),ce([[.86,2.373],[.841,2.344],[.839,2.31],[0,2.303]],w,rt,24);for(let A=0;A<18;A++){let V=A*gt/18;f([V,V+.169].map(z=>[w(.871*Tt(z),.871*ut(z),2.376),w(.79*Tt(z),.79*ut(z),2.373)]),H)}}let je=[],O=x=>ta(l,x,n,i);for(let x of[-1,1]){let E=O(x);for(let w of[y,N]){let A=w===y?E:E.clone();A.position.set(x*(w===y?.796:.81),F,w),A.rotation.order="YXZ",a.add(A),je.push(A),na({surface:v,strip:f,pipe:m,ellipse:M},x,A.position.x,F,w,n,i)}}a.add(S());{let x=a.children.at(-1).geometry,E=x.attributes.position;for(let w=0;w<E.count;w++)E.setZ(w,g(E.getZ(w)));if(h[0]===16738334){let{tint:w,shine:A}=x.attributes;for(let V=0;V<w.count;V++)(A.getY(V)===5||A.getY(V)===6)&&w.setXYZ(V,w.getX(V)*1.21,w.getY(V)*1.13,w.getZ(V))}x.computeVertexNormals();for(let w of je)w.position.z=g(w.position.z)}let le=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0020":"NP 0013");for(let x of[!1,!0]){let E=bi(512,142,(A,V,z)=>{A.fillStyle=x?"#edf0ef":"#ffb72a",A.fillRect(0,0,V,z),A.strokeStyle="#182031",A.lineWidth=3,A.strokeRect(4,4,V-8,z-8),A.fillStyle="#11151c",A.font="bold 125px Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText(le,256,79,461);for(let k of[13,499])for(let q of[14,128])A.fillStyle="#282d36",A.beginPath(),A.arc(k,q,5,0,gt),A.fill(),A.fillStyle="#bcc1be",A.beginPath(),A.arc(k,q-1,3,0,gt),A.fill()});E.colorSpace=$t;let w=new kt(new hn(.516,.143),new cn({map:E}));x?(w.position.set(0,De,g(U)-.109),w.rotation.y=xt,w.scale.setScalar(.928)):w.position.set(0,.363,g(R)+.083),a.add(w)}let me=bi(128,256,(x,E,w)=>{x.filter="blur(7px)",x.fillStyle="#000",x.fillRect(19,22,E-38,w-44)}),Se=new kt(new hn(2.98,5.68),new cn({transparent:!0,map:me,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Se.scale.y=o?.918:.962,Se.position.y=.013,Se.rotation.x=-xt*.5,Se.renderOrder=-2,a.add(Se);let W=bi(128,256,(x,E,w)=>{for(let A of[!1,!0]){let V=x.createRadialGradient(64,64,0,64,64,64);for(let[z,k]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])V.addColorStop(z,(A?"rgba(180,218,255,":"rgba(252,18,8,")+k+")");x.fillStyle=V,x.fillRect(0,0,E,w/2),x.translate(0,w/2)}});W.colorSpace=$t;let Re=new cn({transparent:!0,blending:hi,map:W,depthWrite:!1,vertexColors:!0}),ne=Re.clone();function de(x,E,w,A,V,z,k){let q=new Zt,j=[],ye=[],se=[];for(let ae of[-1,1])for(let Le of[!1,!0]){let qe=j.length/3;for(let Ue=0;Ue<4;Ue++){let We=Ue%2,Ye=Ue>>1,ht=ae*(Le?.552:.584)+x*(We-.5)*(Le&&!z?-1:1),lt=E*(Ye-.5),mt=0;Le&&z?lt+=2*V+.32:Le&&(lt=lt*.78+(o?.416:.463)-A,mt=g(U)-.058-V),j.push(ht,lt,mt),ye.push(We,(Le?0:.5)+Ye*.5)}se.push(qe,qe+1,qe+2,qe+2,qe+1,qe+3)}q.setIndex(se),q.setAttribute("position",new Rt(j,3)),q.setAttribute("uv",new Rt(ye,2));let xe=new Mn(new Float32Array(16*4).fill(1),4);q.setAttribute("color",xe);let K=new kt(q,w);return K.position.set(0,A,V),K.rotation.x=z,K.renderOrder=k,a.add(K),(ae,Le)=>{if(!(xe.getW(0)===Math.fround(ae)&&xe.getW(4)===Math.fround(Le))){for(let qe=0;qe<16;qe++)xe.setW(qe,qe&4?Le:ae);xe.needsUpdate=!0}}}let we=de(.86,.55,Re,.65,g(R)+.079,0,2),ie=de(.9,3.7,ne,.017,2.68,-xt/2,1);return a.userData.update=({speed:x=0,brake:E=0,steer:w=0,rain:A=!1,night:V=!0,dt:z=.016,s:k,period:q=40})=>{l.uniforms.stop.value=E,l.uniforms.dark.value=V?1:0,l.uniforms.wet.value=A?1:0;let j=(k??0)%q,ye=j>q*.5?j-q:j;l.uniforms.lamp.value.set(-2.15,5.7,ye).normalize().applyQuaternion(a.quaternion),l.uniforms.power.value=V?k===void 0?.55:Math.exp(-ye*ye*.007):0,l.uniforms.progress.value=k??0,we((V?.57:.16)+E*.65,V?.65:.11),ie(A?(V?.6:.22)+E*.35:(V?.18:.04)+E*.22,A?V?.46:.12:V?.09:.015);for(let se of je)se.rotation.x=(se.rotation.x-z*x/(3.6*F))%gt,se.position.z<0&&(se.rotation.y=-.35*w)},a.userData.update({}),a}function Vh(n=0,e={}){if(n===5||n===7||n===9)return f1(n,e);if(n===6||n===8)return u1(n,e);let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===1,a=n===3,l=n===4,h=n===2||a,u=new bn,c=Jo(+t,!a&&s!==1,n),d=[e?.paint??[14942473,2568002,15724524,15907109,2119621][n],1.03,5];d[1]=d[0]===2568002?1.42:n===2?.86:.98;let p=[d[0],d[1],6],g=[1120037,.5],v=[14785094,1.12],m=[1580587,.64],f=[d[0]===14942473?16759617:16071446,.65],M=x=>x-Math.sign(x)*(.125*mn(Gt(x)/.89)+(x>0?.21:.11)*mn((Gt(x)-1.68)/(x>0?.55:.535))),{surface:S,pipe:y,strip:N,ellipse:F,mesh:C}=hr(c),U=[1055015,1.18,7],R=[7569040,.84],P=[10200758,1.15],L=[5003368,.57],T=[16415007,.33,-.91],D=[14939647,.49,-1.17],B=[16725797,.32,1.01],X=-1.285,I=1.285,Y=.338,H=.375,Z=-2.215,J=2.23,be=a?[[Z,.811,.709,.674],[-2.073,.877,.773,.734],[-1.37,.893,.808,.792],[-.83,.887,.847,.832],[.2,.891,.857,.856],[1.32,.917,.88,.883],[1.93,.892,.898,.895],[J,.859,.889,.867]]:l?[[Z,.812,.485,.482],[-2.04,.896,.549,.578],[-1.63,.937,.664,.708],[-1.282,.948,.755,.8],[-.8,.915,.757,.779],[.12,.894,.775,.759],[.75,.922,.785,.784],[1.23,.963,.829,.848],[1.71,.951,.862,.866],[J,.905,.85,.839]]:h?[[Z,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[J,.883,.86,.844]]:[[Z,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[J,.873,.857,.803]],ce=x=>wn(be,1,x),Ae=x=>wn(be,2,x),Q=x=>wn(be,3,x);function te(x,E,w){let A=Et(Gt(x)/.932,h?6:4);return E+Cn(-1.73,Z,E)*(A*(h?.062:.188)+.024*Et((w-.39)/.29,2))-Cn(1.74,J,E)*(A*(h?.052:.126)+.018*Et((w-.51)/.38,2))}function fe(x,E,w){return[x,E,te(x,w,E)]}function he(x){let E=ce(x),w=Ae(x),A=Q(x),V=Gt(Gt(x)-I),z=1-Cn(.38,.55,V),k=V<=H+1e-7?Y+Zi(an(0,H*H-V*V)):.133,q=A-.05,j=an(k,q-.22),ye=(1-z)*.043;return[[0,w],[E*.36,w-.004],[E*.6,w-.013],[E*.74,w-.021],[E*.85,Be(A,w,.28)],[E*.92,A],[E*.966,A-.011],[E*.987,A-.027],[E*.996,q],[E,Be(q,j,.33)],[E,Be(q,j,.75)],[E-.002,j],[E-ye*.43,Be(j,k,.33)],[E-ye,Be(j,k,.73)],[E-ye*.7,Be(j,k,.84)],[E-.012,Be(j,k,.92)],[E-.024,k]]}function _e(x,E,w=.004){let A=he(E),V=Gt(x),z=0;for(;z<7&&A[z+1][0]<V;)z++;let[k,q]=A[z],[j,ye]=A[z+1];return fe(x,Be(q,ye,mn((V-k)/(j-k)))+w,E)}Ko({id:n,belt:he,skin:fe,strip:N,nose:Z,tail:J,front:X,back:I,arch:H,paint:d,dark:rt});for(let x of[-1,1]){for(let se of[X,I]){let xe=Ce(si,K=>{let ae=se-H*Tt(K*xt),Le=Y+H*ut(K*xt);return[x*(ce(ae)-.024),Le,ae]});N([xe,xe.map(([K,ae,Le])=>[x*.69,ae,Le])],rt),N([xe,xe.map(([K,ae,Le],qe)=>[x*(ce(Le)-.003),ae+.015*ut(qe*xt/si),Le-.015*Tt(qe*xt/si)])],d),N([xe.map(([K,ae,Le])=>[x*.7,ae,Le]),xe.map(([K,ae,Le])=>[x*.7,.136,Le])],yt)}let E=Ce(9,se=>{let xe=Be(-.906,.906,se),K=x*(ce(xe)-.015);return[[K-x*.03,.205,xe],[K+.014*x,.167,xe],[K+.033*x,.135,xe],[K+.02*x,.108,xe],[K-.02*x,.11,xe]]});N(E,d),N([E.map(se=>se[3]),E.map(se=>[se[3][0],.098,se[3][2]])],at);for(let se of[0,9]){let xe=E[se];N([xe,xe.map(([,K,ae])=>[x*.817,K,ae])],at)}let w=(se,xe,K=0)=>{let ae=he(se).slice(8),Le=0;for(;Le<ae.length-2&&xe<ae[Le+1][1];)Le++;let qe=ae[Le],Ue=ae[Le+1];return fe(x*(Be(qe[0],Ue[0],mn((qe[1]-xe)/an(1e-4,qe[1]-Ue[1])))+K),xe,se)},A=a?-.801:-.784,V=a?.476:.632;for(let[se,xe]of[[A,-.022],[V,.014]])y([w(se,.55,.003),w(se,Q(se)-.054,.003),...Ce(7,K=>_e(x*ce(se)*Be(.994,.886,K),se+xe*K))],.0037,rt,4);y([w(A,.55,.003),w(A+.008,.387,.004),w(A+.048,.296,.004),...Ce(12,se=>w(Be(A+.115,V-.155,se),.253,.005)),w(V-.078,.28,.004),w(V-.028,.351,.003),w(V,.55,.003)],.004,rt,4),y(Ce(14,se=>w(Be(-.866,.86,se),.222,.006)),.0035,m,4);let z=w(V-.155,.702,.005);if(F(z,.014,.026,.109,rt),N(Ce(8,se=>{let[xe,K,ae]=Bn(z,[x*(.014+.013*ut(se*xt)),.004,(se-.5)*.18]);return[[xe-x*.008,K-.011,ae],[xe,K-.013,ae],[xe+x*.008,K+.004,ae],[xe,K+.015,ae],[xe-x*.018,K+.016,ae]]}),a?at:p),F(Bn(z,[x*.014,.002,.089]),.008,.012,.012,P,7),x===-1){let se=Q(1.616)-.138;y(Ce(21,xe=>w(1.616+.081*Tt(gt*xe),se+.078*ut(gt*xe),.004)),.0035,rt,3)}if(h){let se=(xe,K)=>N(Ce(14,ae=>{let Le=Be(xe,K,ae),qe=.464+.015*Le;return[w(Le,qe+.023,.003),w(Le,qe+.017,.012),w(Le,qe-.012,.014),w(Le,qe-.017,.002)]}),a?at:p);se(-.886,.889),se(1.672,2.178),se(-2.166,-1.675)}else{let se=(K,ae)=>w(Be(.624+.072*K,.79+.051*K,ae),Be(.248+.07*ae,.453+.024*ae,K),.007),xe=(K,ae)=>Bn(se(ae,K),[x*.007,0,0]);S(4,5,xe,yt);for(let K=1;K<5;K++)y(Ce(4,ae=>xe(ae,K/5)),.0055,Lt,4);y(Ce(6,K=>se(K,0)),.009,p),y(Ce(6,K=>se(K,1)),.012,p)}for(let se of[-1.823,1.849]){let xe=w(se,.442,.004);F(xe,.008,.02,.072,rt),F(Bn(xe,[x*.005,0,0]),.007,.013,.063,[se<0?14912035:14292250,.63,-.61])}y(Ce(12,se=>w(Be(1.604,2.225,se),.555+.004*ut(xt*se),.002)),.0028,rt,4),y(Ce(12,se=>w(Be(-2.195,-1.67,se),.38+.022*se,.002)),.0028,at,4),N(Ce(10,se=>{let xe=Be(1.668,2.223,se),K=x*(ce(xe)-.025);return[fe(K,.137,xe),fe(K-.017*x,.115,xe),fe(x*.671,.126,xe)]}),at);let k=a?-2.022:l?-2.12:-2.075,q=(se,xe)=>l?.432+.162*xe:ce(se)*(.53+.182*xe);y(Ce(22,se=>{let xe=Be(k,a?-1.066:-.953,se);return _e(x*q(xe,se),xe)}),.0035,at,4),y(Ce(14,se=>_e(x*q(k,0)*se,k-.021*(1-se*se))),.003,at,4),!a&&!l&&N(Ce(19,se=>{let xe=Be(-1.98,-1.014,se),K=x*ce(xe)*(.49+.16*se),ae=ut(se*xt);return[_e(K,xe,.002),_e(K-.017*x,xe,.003+.011*ae),_e(K-.092*x,xe,.002)]}),d);let ye=a?.452:l?.719:.634;if(y(Ce(16,se=>_e(x*ye,Be(a?2.114:1.42,J,se))),.003,rt,4),o)for(let se=0;se<5;se++){let xe=(K,ae)=>{let Le=-1.61+se*.082+K*.065+ae;return fe(x*(.212+K*.259),Ae(Le)+.001-.011*K,Le)};S(5,1,(K,ae)=>xe(K,ae*.047),yt),y(Ce(5,K=>xe(K,.046)),.006,g,4)}if(l){let se=(xe,K)=>_e(x*(.493+.239*xe+.046*K),-2.013+.306*K+.031*xe,.006);for(let xe of[0,1])y(Ce(6,K=>se(xe,K)),.0037,rt,4),y(Ce(6,K=>se(K,xe)),.0037,rt,4)}}S(1,1,(x,E)=>[Be(-.754,.754,x),.142,Be(Z+.14,J-.14,E)],yt);let ze=a?[[0,-1.166,.769,.73],[.092,-.963,.966,.691],[.32,-.335,1.395,.641],[.383,-.128,1.442,.639],[.51,.327,1.452,.644],[.775,1.666,1.44,.658],[.802,1.766,1.418,.661],[.884,1.989,1.244,.691],[1,2.222,.882,.807]]:l?[[0,-1.081,.668,.736],[.1,-.831,.859,.659],[.315,-.207,1.13,.596],[.41,.096,1.187,.597],[.518,.463,1.196,.597],[.64,.909,1.136,.634],[.84,1.508,.953,.69],[1,1.928,.812,.739]]:h?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function pe(x,E,w,A=0){let V=wn(ze,1,x),z=wn(ze,2,x),k=wn(ze,3,x),q=mn(E/.76),j=mn((E-.76)/.24),ye=V+Et(E,2.5)*(.234-.532*x),se=Be(Ae(ye),Q(ye),.62)-.016,xe=k*q,K=z-.048*q*q;if(E>.76){let ae=ce(ye)*.908;xe=k+(ae-k)*Et(j,.74),K=Be(K,se,j*j*.57+j*.43)}return[w*(xe+A*E),K+A*(1-.58*j),ye]}for(let x of[-1,1]){let E=function(q,j,ye,se){for(let xe of[!0,!1])S(17,15,(K,ae)=>{let Le=K*(xe?.75:.728),qe=K**11,Ue=xe?0:.012;return pe(Be(q+ye*K*K+Ue+.019*qe,j+se*K*K-Ue-.022*qe,ae),Le,x,xe?.006:.012)},xe?rt:U)},w=function(q,j,ye){let se=ye?0:.01,xe=ye?0:.008;S(25,10,(K,ae)=>{let Le=.8+xe,qe=.985-xe,Ue=q+se+(q<.33?.073*Et(1-ae,3):.007*(1-ae)),We=j-se-(j>.65?.087*Et(1-ae,2):.005*ae),Ye=Be(Ue,We,K),ht=Be(Le,qe,ae);return ht+=Et(1-K,11)*.015*(.58-ae)+Et(K,11)*.023*(.46-ae),pe(Ye,ht,x,ye?.006:.013)},ye?yt:U)};Qo(N,pe,x,d),E(.022,h?.331:.33,.02,-.005),E(a?.814:l?.537:h?.647:.55,a?.964:.948,a?.001:.033,a?-.01:-.05),w(.084,.795,!0),w(.084,.56,!1),w(.56,.795,!1);for(let q of a?[.845,.869,.893,.917,.94]:[.62,.653,.686,.719,.752,.785,.818,.851])y(Ce(7,j=>pe(q+(a?0:.023)*j*j,j*.666,x,.015)),95e-5,[1382426,.2],3);y(Ce(23,q=>pe(Be(.085,.792,q),.99,x,.005)),.008,at),y(Ce(15,q=>pe(Be(.075,.324,q),.764,x,.004)),.008,d),y(Ce(27,q=>pe(Be(.074,a?.807:.752,q),.772,x,.009)),.007,rt,4),y(Ce(21,q=>pe(Be(.11,.776,q),.981,x,.011)),.0036,a?Lt:R,4),y(Ce(7,q=>pe(.562-.007*q,.807+q*.166,x,.012)),.007,m,4);let A=q=>pe(.066+.032*q+.018*q*q,.046+.606*q,x,.021);y(Ce(9,A),.0065,at,4),y([pe(.056,.56,x,.016),pe(.069,.503,x,.026),A(.46)],.009,rt,5);let V=pe(.161,.951,x,.011),z=a?.974:l?.863:.929;F(V,.034,.058,.081,rt,9),y([V,[x*.891,z-.056,-.573],[x*.95,z-.031,-.568]],.026,at,6);let k=(q,j)=>N(q.map(([ye,se])=>Ce(28,xe=>{let K=Tt(gt*xe),ae=ut(gt*xe);return[x*(.989+.138*ye*K),z+.067*ye*ae+.011*K,se-.019*K]})),j);k([[0,-.676],[.32,-.673],[.51,-.667],[.73,-.653],[.879,-.633],[.957,-.614],[1,-.592],[1,-.56]],o?g:p),k([[1,-.561],[.979,-.544],[.846,-.539],[.804,-.554]],rt),k([[.826,-.551],[.59,-.546],[0,-.543]],[6913426,1.36])}let Fe=x=>pe(.902-.02*x,x*.683,1,.026);y(Ce(9,Fe),.007,at,4),y([pe(.922,.026,1,.025),pe(.911,.188,1,.032),Fe(.599)],.011,rt,4);let Ne=h?at:p,Pe=(...x)=>jo(N,...x);if(s===2){let x=a?1.645:1.355;for(let E of[-1,1]){N(Ce(5,z=>{let k=E*(.45+.083*z),q=Be(a?1.378:.813,x+.022,z),j=(a?1.667:1.917)+(a?.437:.243)*z;return[[k-.018,q,j-.08],[k-.018,q,j+.08],[k+.018,q,j+.08],[k+.018,q,j-.08],[k-.018,q,j-.08]]}),g);let w=.965*E,A=[[w,x-.04,1.97],[w,x+.072,1.938],[w,x+.137,2.343],[w,x-.047,2.358],[w,x-.093,2.26],[w,x-.04,1.97]],V=A.map(([z,k,q])=>[z+.018*E,k,q]);N([A,V],f),N([A,A.map(()=>[w,x,2.16])],g),N([V,V.map(()=>[w+.018*E,x,2.16])],g),N([V.slice(1,3),V.slice(1,3).map(([z,k,q])=>[z+.005*E,k-.029,q])],f)}Pe(.97,x,2.325,.32,.052,g,-.038),Pe(.939,x+.087,2.329,.052,.009,f,-.038)}else if(s===0&&a){Pe(.739,1.405,2.044,.43,.005,p,-.024),Pe(.73,1.392,2.06,.15,.008,g,-.024);for(let x of[-1,1])N([[[x*.72,1.426,1.61],[x*.72,1.426,2.007],[x*.72,1.266,1.814]],[[x*.68,1.426,1.61],[x*.68,1.426,2.007],[x*.68,1.266,1.814]]],p)}else if(s===0&&l){for(let x of[-1,1])N(Ce(12,E=>{let w=x*(.589+.149*E),A=.828+.007*E;return[[w,A-.03,1.993],[w,A+.047,2.027],[w,A+.079,2.16],[w,A-.007,2.146]]}),p);Pe(.856,.854,2.279,.224,.057,p,-.055),Pe(.851,.907,2.298,.101,.016,g,-.055)}else if(s===0&&o){for(let x of[-1,1])N(Ce(9,E=>{let w=x*Be(.57,.782,E),A=.85+E*.295,V=1.928+.128*E;return[[w-.038,A,V-.095],[w-.021,A,V+.122],[w+.021,A,V+.122],[w+.038,A,V-.095],[w-.038,A,V-.095]]}),g);Pe(.868,1.103,2.228,.234,.047,g,-.082),Pe(.824,1.176,2.243,.075,.021,p,-.082)}else if(s===0&&h){for(let x of[-1,1])N(Ce(4,E=>{let w=x*Be(.63,.69,E),A=.86+E*.222,V=1.96+.13*E;return[[w-.035,A,V-.156],[w-.024,A,V+.103],[w+.024,A,V+.103],[w+.035,A,V-.156],[w-.035,A,V-.156]]}),Ne);Pe(.86,1.06,2.2,.261,.016,Ne)}else if(s===0){let x=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let E of[-1,1]){let w=Ce(34,A=>{let[V,z,k,q,j]=[1,2,3,4,5].map(se=>wn(x,se,A)),ye=Cn(.25,.45,A)*xt*.5;return Ce(18,se=>{let xe=Tt(gt*se)*j*(1-.28*ut(gt*se));return[E*(V+xe*Tt(ye)),z+xe*ut(ye)+.015*ut(gt*se),k+q*ut(gt*se)]})});N(w,Ne)}}let $=(x,E,w,A)=>te(x,w?J:Z,E)+(w?1:-1)*A;function Ve(x,E,w,A,V,z,k,q=!0,j=0,ye=0){let se=[];for(let K=0;K<4;K++)for(let ae=0;ae<=3;ae++){let Le=(K+ae/3)*xt*.5,qe=(K===0||K===3?1:-1)*(w-V)+V*Tt(Le),Ue=(K<2?1:-1)*(A-V)+V*ut(Le);se.push([qe,Ue])}se.push(se[0]);let xe=Ce(2,K=>se.map(([ae,Le])=>{let qe=x+ae*K*(1+Le*j),Ue=E+K*(Le+ae*ye);return[qe,Ue,$(qe,Ue,q,z)]}));N(xe,k)}function Xe(x,E,w,A,V,z,k,q,j=!0,ye=0,se=0){let xe=(K,ae)=>{let Le=[],qe=an(.002,V-K),Ue=(We,Ye)=>{let ht=x+We*(1+ye*Ye),lt=E+Ye+se*We;Le.push([ht,lt,$(ht,lt,j,ae)])};for(let We=0;We<4;We++){let Ye=(We===0||We===3?1:-1)*(w-V),ht=(We<2?1:-1)*(A-V);for(let lt=0;lt<=3;lt++){let mt=(We+lt/3)*xt/2;Ue(Ye+qe*Tt(mt),ht+qe*ut(mt))}if(!(We%2)){let lt=Math.ceil(w/.075);for(let mt=1;mt<lt;mt++)Ue(Ye*(1-mt*2/lt),ht+qe*(We?-1:1))}}return Le.push(Le[0]),Le};N([xe(0,z-.014),xe(k*.26,z),xe(k,z+.003)],q),N([xe(k,z+.003),xe(k+.003,z-.009)],rt)}function Je(x,E,w,A,V,z,k=!0,q=0){let j=(ye,se)=>{let xe=w+A*se+q*(ye-(x+E)/2);return[ye,xe,$(ye,xe,k,V)]};N(Ce(Math.ceil(Gt(E-x)/.056),ye=>{let se=Be(x,E,ye);return[j(se,-1),j(se,1)]}),z)}function He(x,E,w,A,V,z,k=!0){let q=(j,ye,se)=>[x+j,E+ye,$(x+j,E+ye,k,V+se)];N([-A,A].map(j=>[q(-w,j,0),q(0,j,.003),q(w,j,0)]),z)}function nt(x,E,w,A,V,z=16){N(A.map(([k,q])=>Ce(z,j=>{let ye=x+k*Tt(gt*j),se=E+k*ut(gt*j);return[ye,se,$(ye,se,w,q)]})),V)}function oe(x,E,w,A,V,z){let k=[3160393,.54];for(let q of[-1,1]){let j=A*1.12;for(let ye=-Math.floor((w+j)/z);ye<=(w+j)/z;ye++){let se=ye*z,xe=an(-w,se-j),K=Di(w,se+j);if(K-xe<.003)continue;let ae=Le=>{let qe=x+Le,Ue=E+(Le-se)/1.12*q,We=$(qe,Ue,!1,V+.001*q);return[[qe,Ue-.0029,We],[qe,Ue+.0029,We]]};N([ae(xe),ae(K)],q===1?L:k)}}}function b(x,E,w){N(x.map(([A,V,z])=>Ce(28,k=>{let q=Be(-z,z,k);return[q,A,$(q,A,E,V)]})),w)}$o(N,fe,$,ce,!0,J,[[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],d);for(let x of[-1,1]){Xe(x*.652,.265,.114,.022,.017,.063,.007,m),Ve(x*.652,.265,.102,.014,.01,.061,[9375770,.56,-.77]);for(let E=-4;E<=4;E++)He(x*.652+.019*E,.265,.003,.011,.064,[16400954,.48,-.83])}let _=r?.238:.211;b([[_+.024,.043,.773],[_,.071,.79],[.152,.08,.773],[.102,.071,.751],[.094,-.095,.703]],!0,g);for(let x of[-1,1]){let E=r?.158:.094;for(let w=0;w<3;w++){let A=x*(.073+.133*w),V=J+E-.021*w,z=[[A,_-.014,V-.054],[A,_-.027,V],[A,.081,V+.025],[A,.09,V-.254],[A,_-.014,V-.054]],k=z.map(([q,j,ye])=>[q+x*.017,j,ye]);N([z,k],Lt);for(let q of[z,k])N([q,q.map(()=>q[0])],at)}}if(r){b([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,g),b([[.117,.211,.904],[.097,.208,.913]],!1,f),b([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,g),b([[.096,.139,.904],[.078,.143,.906]],!0,f);for(let x of[-1,1]){N(Ce(12,E=>{let w=Be(-.922,.92,E),A=.958+.043*Et(E,6);return[[x*.857,.167,w],[x*A,.125,w],[x*A,.072,w],[x*.858,.074,w]]}),g),N(Ce(12,E=>{let w=Be(-.922,.92,E),A=.961+.043*Et(E,6);return[[x*A,.108,w],[x*A,.079,w]]}),f),N([[[x*.895,.119,-2.242],[x*.924,.226,-2.089],[x*.91,.101,-1.984]],[[x*.88,.12,-2.241],[x*.908,.233,-2.087],[x*.894,.101,-1.988]]],g);for(let E=0;E<3;E++){let w=x*(.083+E*.143);N([[[w,.178,2.342],[w,.059,2.416],[w,.063,2.127]],[[w+.022,.178,2.342],[w+.022,.059,2.416],[w+.022,.063,2.127]]],m)}}}ea(N,fe,$,ce,Z,d,at);let ee=a?.464:l?.437:o?.476:.457,re=l?.098:.119,ue=l?.244:.261;Ve(0,ue,ee,re,.046,.064,yt,!1,-.52),Xe(0,ue,ee+.018,re+.012,.047,.083,.021,o?g:p,!1,-.52);for(let x=-3;x<=3;x++)Je(-ee+.057,ee-.057,ue+re*x*.228,.004,.068,Lt,!1);oe(0,ue,ee-.06,re-.014,.076,a?.048:.041);let ge=a?.272:l?.242:.293,Ge=a?.377:.449,Te=Ge*.278;Ve(0,ge,Ge*.5+.017,Te*.5+.015,.012,.099,rt,!1),Xe(0,ge,Ge*.5+.014,Te*.5+.011,.009,.102,.006,Lt,!1);for(let x of[-1,1])He(x*.139,ge,.019,.072,.087,at,!1);Ve(0,.361,.374,.153,.044,.059,[d[0]===14942473?6883599:3487811,.44],!0,.29),Ve(0,.361,.347,.137,.042,.066,at,!0,.24),Ve(0,.363,.276,.084,.008,.076,yt),Xe(0,.361,.36,.144,.042,.068,.017,m,!0,.24),Xe(0,.363,.277,.087,.014,.079,.008,R);for(let x of[-1,1]){Ve(x*.142,.474,.051,.014,.008,.075,yt),Je(x*.142-.034,x*.142+.034,.471,.004,.077,[16773070,.37,-.7]);let E=a?.451:h?.325:.292,A=_e(x*(a?.452:.634),J),V=a?[[E-.055,.565],[E-.008,.587],[E,.699],[E,.814]]:[[E-.055,.565],[E-.008,.587],[E,.699],[E+.008,.764],[E+.086,.796],[.568,.812],[.613,.826]];l||y([...V.map(([z,k])=>[x*z,k,$(z,k,!0,.006)]),A],.003,rt,4)}Ve(0,.811,.153,.019,.015,.009,rt),Ve(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let x of[-1,1])y(Ce(10,E=>{let w=x*Be(.496,.858,E),A=.553-.006*E;return[w,A,$(w,A,!0,.029)]}),.0028,rt,4);let Oe=a?.399:l?.815:h?.271:.238;y(Ce(22,x=>{let E=Be(-Oe,Oe,x);return[E,.566,$(E,.566,!0,.021)]}),.004,rt,4);let Ke=(x,E,w,A)=>{let V=(x?J:Z)+(x?w:-w),z=[[0,-.77],[-1,.517],[-.905,.65],[.905,.65],[1,.517],[0,-.77]],k=(q,j)=>z.map(([ye,se])=>[A*ye*q,E+A*se*q,V+j*(x?1:-1)]);N([k(1,-.012),k(1,0),k(.824,.003)],Qt),N([k(.837,.003),k(.002,.004)],m),N([k(.57,.005),k(.28,.007)],o?f:P)};Ke(!1,l?.431:a?.546:h?.556:.454,a?.057:h?.052:.023,l?.041:.049),l||Ke(!0,.709,.021,.051);function De(x,E,w,A){let V={T:["0979","3930"],K:["0009","0379","3470"],R:["00096978756404","3470"],S:["79190806156473716000"],0:["010819697871601001"],1:["173930"],2:["081969787654130170"],3:["096978716000","2474"],4:["290474","5950"],6:["79190801106071736404"]},z=.0046;for(let k=0;k<x.length;k++){let q=x[k],j=E+z*(k*10-5*x.length+1);for(let ye of V[q]){let se=[];for(let xe=0;xe<ye.length;xe+=2){let K=j+z*(+ye[xe]+.146*ye[xe+1]),ae=w+z*(ye[xe+1]-4.5);se.push([K,ae,$(K,ae,!0,A)])}y(se,.0046,q==="S"?f:Qt,5)}}}let Ze=["T24","T24S","R32","K16","S30"][n];if(l?De(Ze,0,.665,.074):De(Ze,.588,.437,.063),l){Ve(0,.663,.829,.09,.032,.026,yt),Ve(0,.66,.812,.066,.024,.033,[6294292,.59]);for(let x of[.637,.674])Ve(0,x,.785,.011,.008,.045,[16721430,.46,1.17]);Ve(0,.667,.161,.042,.011,.06,at);for(let x=-16;x<=16;x++)Gt(x)<4||He(x*.046,.656,.004,.04,.047,[14957087,.42,.61])}if(a){Ve(0,.541,.371,.105,.023,.016,yt,!1),oe(0,.541,.328,.088,.021,.04);for(let x of[.484,.53,.576])Ve(0,x,.35,.006,.003,.024,Lt,!1);Ve(0,.798,.277,.025,.009,.024,g),Ve(0,.809,.141,.011,.009,.036,[16586782,.38,1.19])}else if(h){Ve(0,.556,.307,.079,.027,.013,yt,!1,.38),Xe(0,.556,.322,.092,.034,.031,.013,at,!1,.38),oe(0,.556,.295,.068,.024,.037);for(let x of[.531,.584])Je(-.296,.296,x,.006,.031,Lt,!1)}for(let x of[-1,1]){let E=x*(l?.597:.638),w=l?.224:.268;Ve(E,w,.115,.072,.026,.061,yt,!1,-.36),Xe(E,w,.128,.084,.032,.079,.012,o||l?m:p,!1,-.36);for(let k=-1;k<=1;k++)Je(E-.093,E+.093,w-.019+k*.021,.005,.071,Lt,!1);Je(E-.082,E+.082,w+.039,.014,.071,T,!1);for(let k=-3;k<=3;k++)He(E+k*.02,w+.039,.003,.014,.073,[16764514,.43,-.97],!1);let A=a?.55:l?.389:h?.56:.455;if(l){let k=-x*.085;Ve(x*.555,A,.225,.055,.016,.028,yt,!1,0,k),Ve(x*.56,A,.207,.035,.011,.035,fr,!1,0,k),Xe(x*.555,A,.234,.061,.02,.036,.011,Lt,!1,0,k);for(let q=-2;q<=2;q++){let j=x*(.558+q*.075),ye=A-.0065*q;Ve(j,ye,.034,.019,.009,.044,[6198715,.91,-.91],!1,0,k),Ve(j,ye,.029,.009,.005,.047,D,!1,0,k)}}else if(a){Xe(x*.589,A,.223,.117,.023,.027,.016,rt,!1),Ve(x*.589,A,.205,.102,.015,.019,Qt,!1),Ve(x*.548,A,.146,.082,.012,.028,[9676468,.66,-.83],!1),Ve(x*.548,A,.122,.061,.036,.033,D,!1),Ve(x*.742,A,.041,.082,.01,.028,T,!1);for(let q=-6;q<=6;q++)He(x*(.548+.021*q),A,.003,.077,.035,[11979743,.47,-.88],!1);for(let q=-2;q<=2;q++)Je(x*.742-.036,x*.742+.036,A+q*.028,.004,.033,[16764529,.52,-.95],!1);let k=x*.343;nt(k,.256,!1,[[.097,.073],[.096,.104],[.087,.109]],m,22),nt(k,.256,!1,[[.087,.109],[.077,.116],[.071,.114]],Qt,22),nt(k,.256,!1,[[.072,.114],[.051,.118],[0,.122]],[16757548,.67,-1.06],22);for(let q=-2;q<=2;q++)He(k+q*.023,.256,.004,.071-.006*q*q,.124,at,!1);Je(k-.068,k+.068,.256,.004,.125,at,!1)}else{let k=x*(h?.564:.539),q=x*(h?.056:.086),j=h?.089:.078,ye=h?.244:.224;Xe(k,A,ye+.008,j+.007,h?.028:.073,.029,.012,o?at:Lt,!1,.26,q),Ve(k,A,ye,j,h?.023:.071,.018,rt,!1,.26,q),Ve(k,A,ye-.011,j-.01,h?.018:.063,.022,fr,!1,.26,q),o&&Je(k-.176,k+.176,A-.044,.008,.055,[9622783,.48,-1.1],!1,q);for(let se=0;se<(h?2:3);se++){let xe=x*(h?.431+.152*se:.426+.111*se),K=A+q*(xe-k)+(o?.009:0),ae=(h?.066:se===1?.052:.047)*(o?.92:1),Le=(qe,Ue)=>nt(xe,K,!1,qe.map(([We,Ye])=>[ae*We,Ye]),Ue,16);Le([[1.05,.022],[1,.035],[.876,.041]],Qt),Le([[.886,.041],[.756,.032],[.536,.032]],[3888491,1.11]),Le([[.692,.032],[.647,.042],[.57,.049]],[10473192,.53,-.98]),Le([[.579,.049],[.327,.054],[0,.056]],D);for(let qe=0;qe<7;qe++){let Ue=gt*qe/7;He(xe+.806*ae*Tt(Ue),K+.806*ae*ut(Ue),.002,.004,.042,P,!1)}}if(h){let se=x*.739;Ve(se,A+.013,.047,.057,.013,.033,T,!1);for(let xe=-2;xe<=2;xe++)He(se+xe*.016,A+.013,.003,.052,.034,[16763501,.4,-.92],!1)}}let V=x*.59,z=.665;if(a){Xe(x*.665,z,.185,.176,.028,.033,.014,rt),Ve(x*.665,z,.173,.169,.022,.02,yt),Ve(x*.665,z+.001,.159,.153,.015,.026,[7343379,.63]);for(let k=0;k<3;k++){Ve(x*.663,.579+.092*k,.142,.037,.009,.031,k===2?[16023585,.41,-.89]:[16524321,.51,1.02]),Ve(x*.663,.571+.092*k,.131,.006,.003,.038,k===2?[16764529,.41,-1]:[16740708,.38,.96]);let q=k===2?[11951385,.51,-.91]:[11999506,.45,.91];for(let j=-5;j<=5;j++)He(x*.663+j*.025,.579+.092*k,.004,.032,.04,q)}}else if(l)for(let k=0;k<3;k++)Ve(x*(.611+.067*k),z,.016,.054,.01,.053,[16725787,.45,.94]);else if(h){Xe(V,z,.25,.119,.028,.032,.013,rt),Ve(V,z,.241,.109,.021,.015,yt),Ve(V,z,.228,.098,.016,.022,[6623774,.41]);for(let k=0;k<3;k++){Ve(x*(.494+.12*k),z,.051,.079,.014,.033,[15931167,.34,.91]),Ve(x*(.494+.12*k),z,.025,.066,.013,.039,[16538679,.12,.94]);for(let q=-3;q<=3;q++)Je(x*(.494+.12*k)-.046,x*(.494+.12*k)+.046,z+q*.018,.003,.043,q===0?B:[14361626,.48,.76])}Ve(x*.401,z,.027,.079,.015,.035,Qt)}else{Xe(V,z,.274,.116,.106,.032,.012,m,!0,.015,-x*.031),Ve(V,z,.266,.108,.102,.013,yt,!0,.015,-x*.031),Ve(V,z,.258,.099,.095,.022,[3215642,.64],!0,.015,-x*.031);for(let k=0;k<4;k++){let q=o||k===1||k===2,j=x*[.389,.514,.67,.791][k],ye=z+.006*(1-k),se=k===1||k===2?.079:.051,xe=(K,ae)=>N(K.map(([Le,qe])=>Ce(20,Ue=>{let We=j+se*Le*Tt(gt*Ue),Ye=ye+se*Le*ut(gt*Ue);return[We,Ye,$(We,Ye,!0,.026+qe)]})),ae);xe([[1.045,0],[1,.006],[.952,.011]],rt),xe([[1.015,.004],[.985,.011],[.935,.014]],R);for(let K=0;K<12;K++){let ae=gt*K/12,Le=se*.872,qe=j+Le*Tt(ae),Ue=ye+Le*ut(ae);He(qe,Ue,.003,.004,.051,q?[16755317,.32,1.08]:k?T:Qt)}q?(xe([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),xe([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),o?(xe([[.767,.026],[.682,.029]],[16741690,.1,.93]),xe([[.686,.029],[.442,.025],[0,.023]],[4589581,.26,.65])):(xe([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),xe([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),xe([[.23,.031],[0,.032]],[16745057,.1,1]))):(xe([[.962,.01],[.74,.021],[.59,.024]],[k?7418161:6580344,.78]),xe([[.61,.023],[0,.025]],[k?10105632:2962503,.55]))}}}let Qe=l?[-.625,.625]:o?[-.625]:a?[-.598]:[-.656,-.515];for(let x of Qe){let E=o?.091:a?.064:l?.077:.061,w=J+(r?.188:.142),A=(V,z)=>N(V.map(([k,q])=>Ce(22,j=>{let ye=.163+k*E*ut(gt*j);return[x+k*E*Tt(gt*j)*(l?1.31:1),ye,w+q+.157*(ye-.163)]})),z);A([[1.13,-.135],[1.12,-.076],[.993,-.073]],m),A([[1,-.086],[1,-.022],[1.022,-.009]],o?[3762599,1.42]:Lt),A([[1.023,-.011],[1.013,-.003],[.95,0],[.853,-.003],[.825,-.009]],Qt),A([[.831,-.009],[.821,-.022],[.818,-.047]],rt),A([[.83,-.045],[.79,-.087],[0,-.087]],yt)}let je=[],O=x=>ta(c,x,n,i);for(let x of[-1,1]){let E=O(x);for(let w of[X,I]){let A=w===X?E:E.clone();A.position.set(x*(w===X?.796:.81),Y,w),A.rotation.order="YXZ",u.add(A),je.push(A),na({surface:S,strip:N,pipe:y,ellipse:F},x,A.position.x,Y,w,n,i)}}if(u.add(C()),a){let x=u.children.at(-1).geometry,E=x.attributes.position;for(let w=0;w<E.count;w++)E.setZ(w,M(E.getZ(w)));x.computeVertexNormals();for(let w of je)w.position.z=M(w.position.z)}let le=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||["NP 0024","NP 0025","NP 0032","NP 0016","NP 0030"][n];for(let x of[!0,!1]){let E=bi(512,142,(A,V,z)=>{A.fillStyle=x?"#f9ae19":"#f5f4ef",A.fillRect(0,0,V,z),A.fillStyle="#121317",A.font="bold 122px Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText(le,256,79,469);for(let k of[11,501])for(let q of[12,130])A.beginPath(),A.arc(k,q,4,0,gt),A.fill()});E.colorSpace=$t;let w=new kt(new hn(x?.516:Ge,x?.143:Te),new cn({map:E}));x?w.position.set(0,.363,J+.084-(a?.335:0)):(w.rotation.y=xt,w.position.set(0,ge,Z-.109+(a?.235:0))),u.add(w)}let me=bi(128,256,(x,E,w)=>{x.filter="blur(7px)",x.fillStyle="#000",x.fillRect(19,22,E-38,w-44)}),Se=new kt(new hn(2.98,5.68),new cn({transparent:!0,map:me,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));a&&(Se.scale.y=.88),Se.position.y=.013,Se.rotation.x=-xt*.5,Se.renderOrder=-2,u.add(Se);let W=bi(128,256,(x,E,w)=>{for(let A of[!1,!0]){let V=x.createRadialGradient(64,64,0,64,64,64);for(let[z,k]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])V.addColorStop(z,(A?"rgba(180,218,255,":"rgba(252,18,8,")+k+")");x.fillStyle=V,x.fillRect(0,0,E,w/2),x.translate(0,w/2)}});W.colorSpace=$t;let Re=new cn({transparent:!0,blending:hi,map:W,depthWrite:!1,vertexColors:!0}),ne=Re.clone();function de(x,E,w,A,V,z,k){let q=new Zt,j=[],ye=[],se=[];for(let ae of[-1,1])for(let Le of[!1,!0]){let qe=j.length/3;for(let Ue=0;Ue<4;Ue++){let We=Ue%2,Ye=Ue>>1,ht=ae*(Le?.539:.584)+x*(We-.5)*(Le&&!z?-1:1),lt=E*(Ye-.5),mt=0;Le&&z?lt+=2*V+.32:Le?(lt=lt*.78+(l?.389:h?.56:.455)-A,mt=Z-.042-V+(a?.235:0)):a&&(mt=-.335),j.push(ht,lt,mt),ye.push(We,(Le?0:.5)+Ye*.5)}se.push(qe,qe+1,qe+2,qe+2,qe+1,qe+3)}q.setIndex(se),q.setAttribute("position",new Rt(j,3)),q.setAttribute("uv",new Rt(ye,2));let xe=new Mn(new Float32Array(16*4).fill(1),4);q.setAttribute("color",xe);let K=new kt(q,w);return K.position.set(0,A,V),K.rotation.x=z,K.renderOrder=k,u.add(K),(ae,Le)=>{if(!(xe.getW(0)===Math.fround(ae)&&xe.getW(4)===Math.fround(Le))){for(let qe=0;qe<16;qe++)xe.setW(qe,qe&4?Le:ae);xe.needsUpdate=!0}}}let we=de(.86,.55,Re,.665,J+.079,0,2),ie=de(.9,3.7,ne,.017,2.68,-xt/2,1);return u.userData.update=({speed:x=0,brake:E=0,steer:w=0,rain:A=!1,night:V=!0,dt:z=.016,s:k,period:q=40})=>{c.uniforms.stop.value=E,c.uniforms.dark.value=V?1:0,c.uniforms.wet.value=A?1:0;let j=(k??0)%q,ye=j>q*.5?j-q:j;c.uniforms.lamp.value.set(-2.15,5.7,ye).normalize().applyQuaternion(u.quaternion),c.uniforms.power.value=V?k===void 0?.55:Math.exp(-ye*ye*.007):0,c.uniforms.progress.value=k??0,we((V?.57:.16)+E*.65,V?.65:.11),ie(A?(V?.6:.22)+E*.35:(V?.18:.04)+E*.22,A?V?.46:.12:V?.09:.015);for(let se of je)se.rotation.x=(se.rotation.x-z*x/(3.6*Y))%gt,se.position.z<0&&(se.rotation.y=-.35*w)},u.userData.update({}),u}var{PI:hy,sin:fs,cos:p1,max:Rn,min:zn,round:Jr,abs:tt,sqrt:us,atan2:fy}=Math,gd=hy*2,xd=.14,ia=(n,e)=>n-e*Math.floor(n/e),An=n=>zn(1,Rn(0,n));function uy(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var sl;function d1(n){let{width:e,height:t}=n;return{w:e,h:t,data:n.getContext("2d").getImageData(0,0,e,t).data}}function dy(n,e,t){let i=Vh(n,e),s=[];return i.updateMatrixWorld(!0),i.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry,a=r.material,l=o.attributes;if(!l.position||!o.index)return;!sl&&a.uniforms?.env?.value?.image&&(sl=d1(a.uniforms.env.value.image));let h=a.map?.image?d1(a.map.image):null;if(!h&&!l.tint)return;let u=l.position.clone().applyMatrix4(r.matrixWorld).array,c=l.normal?.clone().applyNormalMatrix(new Pt().getNormalMatrix(r.matrixWorld)).array,d=o.index.array,p=l.tint&&tt(r.position.x)>.48&&tt(r.position.z)>.75&&r.position.y>.23?r.position.toArray():null;p&&r.position.x<0&&r.position.z<0&&(t[3]=[r.position.x-.122,r.position.y,r.position.z]),s.push({pos:u,normal:c,index:d,tex:h,wheel:p,wrap:a.uniforms?.wrap?.value||0,wing:a.uniforms?.wingShade?.value||0,uv:l.uv?.array,tint:l.tint?.array,shine:l.shine?.array})}),s}var ks=null;function py(n,e){if(!ks||ks.face.length<n||ks.xyz.length<e){let t=Rn(n,ks?.face.length||0);ks={face:new Int32Array(t),depth:new Float32Array(t),s:new Float32Array(t),t:new Float32Array(t),xyz:new Float32Array(Rn(e,ks?.xyz.length||0))}}return ks.face.fill(0,0,n),ks.depth.fill(-100,0,n),ks}function my(n,e,t,i,s,r,o,a,l,h,u,c){let{pos:d,index:p}=n,{xyz:g,face:v,depth:m,s:f,t:M}=e;if(n.wheel){let[S,y,N]=n.wheel,F=.41*s,C=u+s*(o*S-r*N),U=c+s*(a*(r*S+o*N)-l*y);if(C<-F||C>t+F||U<-F||U>i+F)return}for(let S=0;S<d.length;S+=3){let y=d[S],N=d[S+1],F=d[S+2],C=r*y+o*F;g[S]=u+s*(o*y-r*F),g[S+1]=c+s*(a*C-l*N),g[S+2]=l*C+a*N}for(let S=0;S<p.length;S+=3){let y=p[S]*3,N=p[S+1]*3,F=p[S+2]*3,C=g[y],U=g[y+1],R=g[y+2],P=g[N],L=g[N+1],T=g[F],D=g[F+1],B=Rn(0,Math.ceil(zn(C,P,T))),X=zn(t-1,Math.floor(Rn(C,P,T)));if(B>X)continue;let I=Rn(0,Math.ceil(zn(U,L,D))),Y=zn(i-1,Math.floor(Rn(U,L,D)));if(I>Y)continue;let H=(P-C)*(D-U)-(L-U)*(T-C);if(tt(H)<1e-5)continue;let Z=1/H,J=(D-U)*Z,be=(C-T)*Z,ce=(U-L)*Z,Ae=(P-C)*Z,Q=g[N+2]-R,te=g[F+2]-R;for(let fe=I;fe<=Y;fe++){let he=J*(B-C)+be*(fe-U),_e=ce*(B-C)+Ae*(fe-U),ze=fe*t+B;for(let pe=B;pe<=X;pe++,ze++,he+=J,_e+=ce){if(he<-1e-5||_e<-1e-5||he+_e>1.00001)continue;let Fe=R+he*Q+_e*te;Fe<=m[ze]||(m[ze]=Fe,v[ze]=h+S,f[ze]=he,M[ze]=_e)}}}}function gy(n,e,t,i,s,r,o,a){let l=e.id;i=.82+(i-.82)*e.roofScale,o*=e.roofScale;let h=l===3||l===9,u=l===8,c=u?1.01:h?1.87:l===5?1.77:1.44;s+=u?.31:h?.1:0;let d=tt(r)<5e-4?100:((r<0?-.782:.782)-t)/r,p=tt(a)<5e-4?100:((a<0?-.965:c)-s)/a,g=Rn(.005,zn(d,p)),v=d<p,m=i+g*o,f=v?s+a*g:tt(t+r*g),M=v?zn(1.231,.834+(f+.84)*.65,.824+(c-f)*.59):1.219-.045*f-.49*An((f-.49)/.21),S=v?.84+.025*f:a<0?.852:.884,y=An(zn(M-m,m-S)*30);v&&(y*=An((tt(f-(l===7?.136:.335)-.12*(1.2-m))-.038)*35));let N=.038+y*(.15+.085*An((m-.84)*2.4))+.06*An(1-tt(m-S+.018)*35),F=0,C=(.802-i)/o;if(C>0&&C<g){let P=s+C*a;P<-.394&&(g=C,N=.116-.055*An(1-tt(P+.713)*27)),P>.76&&(g=C,N=.059)}for(let P=0;P<4;P++){let L=P>1,T=L?.088:.119,D=L?.104:.278,B=L?.136:.246,X=(t-(P%2?.356:-.356))/B,I=(i-(L?1.119:.781))/D,Y=(s-(L?.348:.286+.26*(i-.81)))/T,H=r/B,Z=o/D,J=(a-(L?0:.26*o))/T,be=H*H+Z*Z+J*J,ce=X*H+I*Z+Y*J,Ae=ce*ce-be*(X*X+I*I+Y*Y-1);if(Ae<=0)continue;let Q=(-ce-us(Ae))/be;if(Q<=.001||Q>=g)continue;g=Q;let te=X+H*Q,fe=I+Z*Q,he=Y+J*Q,_e=1-An(-(te*H+fe*Z+he*J)/us(be));N=.056+.105*Rn(0,-.35*te+.84*fe+.34*he)+.102*_e*_e+.053*An((tt(te)-.55)*3.5),F=.15*An(1-tt(tt(te)-(L?.72:.61)+.075*fe)*16)}let U=(-.271-s-.415*(i-.834))/(a+.415*o);if(U>0&&U<g){let P=t+U*r-.356,L=(i+U*o-.834)*1.082,T=us(P*P+L*L);(tt(T-.154)<.019||T<.054||T<.15&&zn(tt(L+.042-.22*tt(P)),Rn(L,tt(P)))<.014)&&(g=U,F=0,N=.038+.16*An((T-.151)*44)+(T>.066&&T<.148?.084:0))}let R=(-.2-s)/a;if(R>0&&R<g){let P=tt(t+R*r),L=i+R*o-1.148;(P<.11&&tt(L)<.035||P<.011&&L>.02)&&(N=a<0&&P<.1&&tt(L)<.027?.17:.035,F=0)}n[0]=N*.84+F,n[1]=N*1.12+F*.36,n[2]=N*1.43+F*.16}var md=n=>n>.78?199+57*(n-.78)/(n-.556):255*n;function xy(n,e,t,i,s,r,o,a,l,h,u,c,d){let p=d?4.9:7.7,g=l?.126:0,v=s*a*p+(d?d[0]:0),m=o*p+(d?d[1]:0),f=r*a*p+(d?d[2]:0),M=sl.w,S=sl.h,y=M*4,N=l?1.015:.91,F=[0,0,0],{face:C,s:U,t:R}=t,P=sl.data;for(let L=0;L<i;L++){let T=C[L];if(!T)continue;let D=e[(T>>>24)-1],B=T&16777215,X=D.index,I=X[B],Y=X[B+1],H=X[B+2],Z=U[L],J=R[L],be=1-Z-J,ce=L*4;if(D.tex){let we=D.uv,ie=D.tex,x=An(be*we[I*2]+Z*we[Y*2]+J*we[H*2]),E=1-An(be*we[I*2+1]+Z*we[Y*2+1]+J*we[H*2+1]),w=4*(Jr(E*(ie.h-1))*ie.w+Jr(x*(ie.w-1)));n[ce]=ie.data[w],n[ce+1]=ie.data[w+1],n[ce+2]=ie.data[w+2],n[ce+3]=255;continue}let Ae=I*3,Q=Y*3,te=H*3,fe=D.normal,he=D.tint,_e=D.shine,ze=be*he[Ae]+Z*he[Q]+J*he[te],pe=be*he[Ae+1]+Z*he[Q+1]+J*he[te+1],Fe=be*he[Ae+2]+Z*he[Q+2]+J*he[te+2],Ne=_e[I*2],Pe=_e[I*2+1];if(Pe!==0&&Pe<3){if(Pe>0&&Pe<2||Pe<0&&Fe>ze){let ie=(Pe<0?2:0)+(D.pos[I*3]>0?1:0),x=h[ie];x.x+=L%u,x.y+=Math.floor(L/u),x.area++}let we=Pe<0?-Pe*(l?.975:1.12):Pe<2?Pe*(l?1:1.12):.25;n[ce]=255*ze*we,n[ce+1]=255*pe*we,n[ce+2]=255*Fe*we,n[ce+3]=255;continue}let $=be*fe[Ae]+Z*fe[Q]+J*fe[te],Ve=be*fe[Ae+1]+Z*fe[Q+1]+J*fe[te+1],Xe=be*fe[Ae+2]+Z*fe[Q+2]+J*fe[te+2],Je=be*D.pos[Ae]+Z*D.pos[Q]+J*D.pos[te],He=be*D.pos[Ae+1]+Z*D.pos[Q+1]+J*D.pos[te+1],nt=be*D.pos[Ae+2]+Z*D.pos[Q+2]+J*D.pos[te+2],oe=v-Je,b=m-He,_=f-nt,ee=1/us(oe*oe+b*b+_*_);oe*=ee,b*=ee,_*=ee;let re=$*oe+Ve*b+Xe*_,ue=(re<0?-1:1)/us($*$+Ve*Ve+Xe*Xe+1e-10);$*=ue,Ve*=ue,Xe*=ue,re=An(re*ue);let ge=1-re,Ge=.055+.82*ge*ge*ge*ge*ge,Te=2*$*re-oe,Oe=2*Ve*re-b,Ke=2*Xe*re-_,De=tt(Je),Ze=Pe>4.49&&Pe<6.51,Qe=1;if(Ze){if(Pe>4.5&&Pe<5.5){if(D.wrap===1){let ie=zn(tt(De-.16)-.115,tt(De-.312)-.012),x=An(.5-ie*(l?130:65));ze+=(.986-ze)*x,pe+=(.99-pe)*x,Fe+=(1-Fe)*x,Ne+=(.68-Ne)*x}else if(D.wrap===2){if(nt<-.916?He>.438&&De<.715:nt>1.07?He>.536&&De<.805:He>.786&&De<.777){let ie=l?.017*fs((De+He-nt*.75)*215)*fs((De+He+nt)*133):0;ze=.06+ie,pe=.075+ie,Fe=.098+ie,Ne=.69}}else if(D.wrap===3){let ie=0;if(He<.83&&De>.79){let x=nt+.96-He*1.22,E=An((nt+.59)/1.52),w=tt(.195+.42*E*E*(3-2*E)-He);w<.163&&nt<1.28&&nt>-.94&&(ie=1),w<.092&&nt<1.32&&nt>-.94&&(ie=2),(tt(x-.49)<.21||tt(x-.82)<.045)&&(ie=3),tt(x-.16)<.064&&(ie=2)}if(nt>1.69&&He<.81){let x=De-.205-.44*He;tt(x)<.145&&(ie=1),tt(x)<.119&&(ie=3),tt(x-.203)<.034&&(ie=2)}if(nt<-.94&&De<.75&&He>.35){let x=De+.198*nt;tt(x)<.075&&(ie=2),tt(x-.15)<.042&&(ie=3)}ie===1&&(ze=.05,pe=.06,Fe=.1),ie===2&&(ze=.99,pe=.99,Fe=.99),ie===3&&(ze=1,pe=.27,Fe=.035)}else if(D.wrap>=4){let ie=be*D.pos[Ae]+Z*D.pos[Q]+J*D.pos[te],x=De,E=He,w=nt,A=0,V=x>.79&&E<.824&&tt(w)<1.78;if(D.wrap===4){let z=ie-.315;if((tt(z)<.154||tt(z+.211)<.021)&&(A=1),V){let k=E-.422-.112*w+.057*fs(3.8*w);tt(k)<.187&&tt(w)<1.28&&(tt(k)>.168||ia(Math.floor((k+.168)/.112)+Math.floor((w-.38*E)/.135),2)<1)&&(A=1),tt(k+.24)<.025&&(A=1)}else w>1.68&&E<.84&&ie<-.12&&ia(Math.floor(ie/.093)+Math.floor(E/.093),2)<1&&E>.255&&E<.81&&(A=1)}else if(D.wrap===5){if(V){let z=w-1.82*E,k=E-.432-.127*w;tt(k)<.155&&(A=2),tt(k+.192)<.013&&(A=3);let q=ia(z+.14,.372);tt(k+.069*fs(13*z))<.278&&q<.095&&(A=3),tt(k)<.3&&q>.154&&q<.176&&(A=4)}else if(x<.773){let z=w>1.87||w<-1.97?E:w*.78,k=ia(ie+.38*z,.38);k<.139&&(A=2),k<.061&&(A=3),k>.194&&k<.212&&(A=4)}}else if(D.wrap===6)if(V){let z=E-.287-.534*tt(w+.25);z<.034&&tt(w)<1.13&&E>.237+.084*w&&(A=1),(tt(z)<.071||tt(z-.145)<.017)&&(A=5),tt(z+.079)<.012&&(A=6)}else{let z=x-.265-.524*tt(E-.61);(E>.81||tt(w)<1.78)&&(z=x-.382-.14*(tt(w)-1.36)),z>.03&&z<.17&&(A=1),(tt(z)<.052||tt(z-.16)<.014)&&(A=5),tt(z+.058)<.01&&(A=6)}else if(D.wrap===7){let z=V?w:ie,k=E-.363-.092*fs(z*5.3+.3)-.043*fs(z*8.6)-(V?.104*w:0);if(E<.81&&(V||tt(w)>1.88)&&(k<.107&&(A=2),k<.023&&(A=7),(tt(k+.049)<.025||tt(k-.126)<.022)&&(A=3),k<-.128&&(A=2)),x<.768&&E>.61&&tt(w)<1.9){let q=ie+.26+.156*fs(w*3.61);tt(q)<.092&&(A=2),tt(q-.093)<.043&&(A=7),tt(q+.14)<.019&&(A=3)}}else if(D.wrap===8){let z=ie+.319;if(tt(z)<.113&&(A=6),(tt(z+.175)<.033||tt(z-.156)<.014)&&(A=5),V&&tt(w)<1.55){let k=E-.414-.156*w,q=w-1.29*E+.362;tt(k)<.149&&(A=8),(tt(k)<.078||tt(q)<.106)&&(A=6),(tt(k-.149)<.021||tt(q+.24)<.044||tt(q-.204)<.025)&&(A=5)}}else if(D.wrap===9){if(V){let z=zn(1,Rn(0,(w+.49)*.71)),k=1.13*(E-.558-.168*z*z*(3-2*z));k+=.16*Rn(0,tt(w)-1.09),k<.137&&k>-.141&&(A=8),k<.119&&k>.013&&(A=5),k<.004&&k>-.118&&(A=9),tt(k-.14)<.016&&(A=6)}else if(x<.78||w>1.78){let z=ie-.366;if(tt(z)<.13&&(A=8),z>.005&&z<.116&&(A=9),z<-.004&&z>-.114&&(A=5),tt(z+.155)<.017&&(A=6),w>1.78&&ie<-.28&&E<.54){let k=E-.236-.14*x;tt(k)<.112&&(A=9),k>.015&&k<.112&&(A=5),tt(k-.151)<.016&&(A=6)}}}else if(D.wrap===10){if(V){let z=w+.77,k=E-.245-.088*z-.113*z*z,q=E-.641+.095*z-.092*z*z;k<.113&&k>-.094*z&&(A=10),k<.112&&k>.111-.109*z&&(A=11),tt(k-.177)<.016&&w>-.76&&(A=10),q<.008&&q>-.174+.101*z&&w>-1.46&&(A=11),q<-.041&&q>-.145+.097*z&&w>-1.49&&(A=10)}else if(x<.802||tt(w)>1.78){let z=x-.281-.17*tt(w-.53)-.12*(.62-E);if(z>-.153&&z<.046&&x<.795&&(A=10),z>-.068&&z<.076&&x<.795&&(A=11),tt(z+.201)<.016&&(A=11),w>1.78&&E<.73){let k=E-.159-.36*x;tt(k)<.097&&x>.155&&(A=10),tt(k-.035)<.03&&x>.26&&(A=11)}}}else if(D.wrap===11)if(V){let z=w-1.27*E,k=w+.732*E;z>-.681&&k<1.47&&(A=12),z>-.97&&z<-.728&&(A=13),z>-.565&&z<-.462&&(A=3),k>.77&&k<1.1&&(A=13),E<.225&&w<.93&&(A=13)}else{let z=ie+.197*w-.26;z<-.195&&z>-.535&&(A=12),z>-.121&&z<.111&&(A=13),tt(z+.61)<.025&&(A=13),w>1.82&&ie>.093&&ie-.64*E>.09&&(A=12),w>1.82&&ie-.64*E>.26&&(A=13),w<-1.82&&ie<-.31&&ie+.71*E<-.07&&(A=13)}else if(D.wrap===12){let z=V?w:ie,k=V?E-.414-.21*w:E-.354+.093*ie,q=z-.77*k;!V&&tt(w)<1.87&&(k=ie+.139+.172*w,q=w-.77*k),tt(k)<.196&&(A=15,ia(Math.floor((k+.195)/.13)+Math.floor(q/.151),2)<1&&(A=14)),tt(k-.233)<.017&&(A=16),tt(k+.229)<.015&&(A=14)}else if(D.wrap===13)if(V){let z=w-1.26*E,k=w+.82*E;(z<-.76&&k>-1.32||z>-.39&&z<-.095||z>.012&&z<.121)&&(A=1),(z<-.97&&z>-1.16||z>-.71&&z<-.612)&&(A=3),k>.12&&k<.385&&(A=3),(k>.23&&k<.34||E<.197)&&(A=1)}else{let z=ie+.14-.16*w;if(w>1.69&&(z=ie-.136-.53*(.92-E)),(tt(z)<.193||tt(z+.337)<.054)&&(A=1),(tt(z+.063)<.054||tt(z-.256)<.024)&&(A=3),w>1.86&&ie<-.285&&E<.58){let k=ia(ie+.67*E,.249);k>.094&&(A=1),k<.034&&(A=3)}}A===1&&(ze=.038,pe=.046,Fe=.073),A===2&&(ze=.023,pe=.107,Fe=.212),A===3&&(ze=.99,pe=.999,Fe=1),A===4&&(ze=.55,pe=.93,Fe=.984),A===5&&(ze=1,pe=.69,Fe=.147),A===6&&(ze=1,pe=.932,Fe=.786),A===7&&(ze=.02,pe=.665,Fe=.764),A===8&&(ze=.272,pe=.018,Fe=.063),A===9&&(ze=1,pe=.316,Fe=.047),A===10&&(ze=.009,pe=.876,Fe=.849),A===11&&(ze=.786,pe=.891,Fe=.972),A===12&&(ze=.037,pe=.175,Fe=.764),A===13&&(ze=.989,pe=.056,Fe=.101),A===14&&(ze=1,pe=.182,Fe=.521),A===15&&(ze=.123,pe=.059,Fe=.273),A===16&&(ze=1,pe=.632,Fe=.319)}}let we=D.wing*An((nt-1.52)/.31)*An((2.21-nt)/.29)*An((1.06-He)/.15);Qe=(.72+.28*An((He-.1)/.46)-.37*we)*(.79+.21*An((He-.12)/.56))}let je=.5+.5*Ve,O=Rn(0,-.312*$+.843*Ve-.437*Xe),le=Rn(0,.509*$+.546*Ve+.666*Xe),me=Rn(0,-.72*$+.375*Ve+.586*Xe),Se=(.18+.45*je+.31*O+.2*le+.16*me)*N,W=Ze?Se*(.7+.36*us(re))*Qe+.115*O*je:Se*(.89+.1*O),Re=ze*W,ne=pe*W,de=Fe*W;if(Ne>.015||Pe===7){let we=Te+Je*g,ie=Oe+(He-.75)*g,x=Ke+nt*g,E=(fy(x,we)/gd+.5)*M,w=An(.47-.45*ie/us(we*we+ie*ie+x*x))*(S-1),A=E|0,V=w|0,z=4*(V*M+A%M),k=4*(V*M+(A+1)%M),q=P[z],j=P[z+1],ye=P[z+2];if(l){let We=E-A,Ye=w-V,ht=(1-We)*(1-Ye),lt=We*(1-Ye),mt=(1-We)*Ye,Ct=We*Ye;q=q*ht+P[k]*lt+P[z+y]*mt+P[k+y]*Ct,j=j*ht+P[k+1]*lt+P[z+y+1]*mt+P[k+y+1]*Ct,ye=ye*ht+P[k+2]*lt+P[z+y+2]*mt+P[k+y+2]*Ct}q*=q/65025,j*=j/65025,ye*=ye/65025;let se=.509*Te+.546*Oe+.666*Ke,xe=-.312*Te+.843*Oe-.437*Ke,K=-.72*Te+.375*Oe+.586*Ke,ae=se>.88?.7*se**82+.71*se**540:0,Le=(xe>.89?.39*xe**96+.7*xe**350:0)+(K>.81?.21*K**45+.84*K**410:0),qe=Ne*Ne,Ue=je*je;if(Pe>6.9&&Pe<7.1){gy(F,c,Je,He,nt,-s*a,-o,-r*a);let We=(1-.55*Ge)*(l?.94:.68),Ye=(.18+.42*Ge)*(l?1:.78),ht=.36+Ue;Re=F[0]*We+Ye*q+.21*(ae+.72*Le)+.032*ht,ne=F[1]*We+Ye*j+.21*(.93*ae+.88*Le)+.056*ht,de=F[2]*We+Ye*ye+.21*(.87*ae+Le)+.083*ht}else{let We=zn(1.1,Ne)*(l?.95:.8),Ye=We*(.078+.19*qe+.58*Ge),ht=We*(.19+.46*qe),lt=We*ge*ge*ge;if(Re+=q*Ye+ht*(ae+.72*Le)+.06*lt,ne+=j*Ye+ht*(.93*ae+.88*Le)+.08*lt,de+=ye*Ye+ht*(.87*ae+Le)+.121*lt,Ze){let mt=.19*zn(1,Ne);Re+=ze*q*mt+.026*Ue,ne+=pe*j*mt+.034*Ue,de+=Fe*ye*mt+.045*Ue}}}n[ce]=md(Re),n[ce+1]=md(ne),n[ce+2]=md(de),n[ce+3]=255}}function vy(n,e,t,i,s){let{parts:r,studio:o}=n,a=fs(e),l=p1(e),h=fs(o?t===3?.068:xd:.177),u=us(1-h*h),c=i/5.5,d=i*.5,p=s*.75,g=null;if(t>=2){g=n.anchors[t];let[N,F,C]=g;c=t===3?zn(i/1.55,s/1.15):zn(i/2.4,s/1.47),d=i*.5-c*(l*N-a*C),p=s*.5-c*(h*(a*N+l*C)-u*F)}let v=py(i*s,n.vertexCount);for(let N=0;N<r.length;N++)my(r[N],v,i,s,c,a,l,h,u,N+1<<24,d,p);let m=uy(i,s),f=m.getContext("2d"),M=f.createImageData(i,s),S=Array.from({length:4},(N,F)=>({x:0,y:0,area:0,front:F>=2}));xy(M.data,r,v,i*s,a,l,h,u,o,S,i,n,g),m.lights=S.filter(N=>N.area>c*.08);for(let N of m.lights)N.x=N.x/N.area-d,N.y=N.y/N.area-p;f.putImageData(M,0,0),f.save(),f.globalCompositeOperation="destination-over",f.translate(d,p),f.scale(c,c*h),f.rotate(e);let y=f.createRadialGradient(0,0,.59,0,0,1.2);if(y.addColorStop(0,"#020309fa"),y.addColorStop(.5,"#030409c9"),y.addColorStop(1,"#02030a00"),f.scale(1.14,2.27),f.fillStyle=y,f.fillRect(-1.25,-1.25,2.5,2.5),f.restore(),o){f.save(),f.globalCompositeOperation="destination-over";for(let{wheel:N}of r)if(N){let[F,,C]=N;f.save(),f.translate(d+c*(l*F-a*C),p+c*h*(a*F+l*C)),f.scale(c*.28,c*.083);let U=f.createRadialGradient(0,0,.18,0,0,1);U.addColorStop(0,"#000108f0"),U.addColorStop(1,"#01010600"),f.fillStyle=U,f.fillRect(-1,-1,2,2),f.restore()}f.restore(),f.save(),f.globalCompositeOperation="lighter";for(let N of m.lights){f.save(),f.translate(d+N.x,p+N.y),f.scale(c*.4,c*.24);let F=f.createRadialGradient(0,0,0,0,0,1);F.addColorStop(0,N.front?"#a7d5ff4f":"#ff2e183d"),F.addColorStop(.4,N.front?"#82baff17":"#ff160813"),F.addColorStop(1,"#0000"),f.globalAlpha=tt(l)*An(N.area/(c*c*.008)),f.fillStyle=F,f.fillRect(-1,-1,2,2),f.restore()}f.restore()}return m}var rl=class{constructor(e,t,i=!1,s=1){if(this.id=e,this.studio=i,this.frames=new Map,this.small=s===0||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2,this.anchors=[null,null,[-.55,.54,-2.2],[-.91,.34,-1.285],[-.59,.69,2.22]],this.parts=dy(e,t,this.anchors),this.vertexCount=Rn(...this.parts.map(c=>c.pos.length)),this.roofScale=.5/([1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37][e]-.82),!i)return;let r=0,o=0,a=fs(xd),l=p1(xd),h=[0,0,0,0],u=[0,0,0,0];for(let{pos:c,shine:d,tint:p}of this.parts)for(let g=0,v=0;g<c.length;g+=3,v+=2){let m=c[g],f=c[g+1],M=c[g+2],S=us(m*m+M*M);if(r=Rn(r,S),o=Rn(o,l*f+a*S),d&&m<-.28&&m>-.85&&f>.32){let y=d[v+1],N=M<-1.5&&y<0&&p[g+2]>=p[g]?h:M>1.5&&y>0&&y<2?u:null;N&&(N[0]+=m,N[1]+=f,N[2]+=M,N[3]++)}}for(let[c,d]of[[2,h],[4,u]])d[3]&&(this.anchors[c]=[d[0]/d[3],d[1]/d[3],d[2]/d[3]]);this.radius=r,this.top=o}scale(e,t,i){return e?zn(.448*t/this.radius,.535*i/this.top,.375*i):zn(.286*t/this.radius,.37*i/this.top,.242*i)}dispose(){for(let e of this.frames.values())e.width=0;this.frames.clear()}image(e,t=0,i=1120,s=630,r=!1){let{small:o,studio:a}=this,l=a?t>=2?720:360:48,h=(Jr(e*l/gd)%l+l)%l,u=this.frames,c,d;if(t>=2){let m=zn(1.32,us((r?o?91e3:148e3:o?392e3:816e3)/(i*s)));c=Rn(1,Jr(i*m)),d=Rn(1,Jr(s*m))}else c=a?zn(r?o?448:576:o?912:t?1400:1170,Rn(480,Jr(this.scale(t,i,s)*5.5*1.48))):o?316:404,d=Jr(c*.54);let p=a?t+":"+c+":"+d+":"+h:h,g=u.get(p);if(g)u.delete(p);else{if(u.size>=(a?o?2:3:o?8:12)){let v=u.keys().next().value;u.get(v).width=0,u.delete(v)}g=vy(this,h*gd/l,t,c,d)}return u.set(p,g),g}};var{floor:v1,round:Hh,PI:yy,cos:ol,sin:fi,abs:Gh,atan2:Wh,exp:m1,min:Kr,max:ur}=Math,$r=(n,e,t)=>n+(e-n)*t,dr=(n,e,t)=>Kr(t,ur(e,n));function _y(n){let e=n.points,t=0;for(let i=0;i<e.length;i++){let s=e[ur(0,i-1)],r=e[Kr(i+1,e.length-1)],o=Wh(r.x-s.x,s.z-r.z);t+=Wh(fi(o-t),ol(o-t)),e[i].dir=t}}function Os(n,e,t=0,i=0){let s=dr(v1(e*.5),0,n.points.length-2),r=e*.5-s,o=n.points[s],a=n.points[s+1],l=$r(o.dir,a.dir,r);return{s:e,x:$r(o.x,a.x,r)+ol(l)*t,y:$r(o.y,a.y,r)+i,z:$r(o.z,a.z,r)+fi(l)*t,d:l,w:$r(o.w,a.w,r),k:o.k}}var vd={};function qh(n){if(!vd[n]){let e=new Image;e.src=ART[n],vd[n]=e}return vd[n]}var by=(...n)=>Promise.all(n.map(e=>qh(e).decode().catch(()=>null))),g1=n=>"sky"+(n.day?n.rain?3:2:n.route===1||n.route===4?1:0);function My(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var yd=[];function Sy(n){if(yd[+n])return yd[+n];let e=qh("trees"),t=My(720,720),i=t.getContext("2d");if(!e.naturalWidth)return null;i.drawImage(e,0,0,720,720);let s=i.getImageData(0,0,720,720),r=s.data;for(let o=0;o<r.length;o+=4){let a=dr((r[o+3]-116)/60,0,1)*dr((154-Kr(r[o],r[o+2]))/28,0,1);r[o+3]=Hh(255*a)}return i.putImageData(s,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=n?"#34314d33":"#051525c8",i.fillRect(0,0,720,720),yd[+n]=t}function x1(n,e,t,i,s,r,o=!1,a=!1){let l=e.image(r),h=s*5.5/l.width;if(n.drawImage(l,t-l.width*.5*h,i-l.height*.75*h,l.width*h,l.height*h),a||o){n.save(),n.globalCompositeOperation="lighter";for(let u of l.lights)n.globalAlpha=u.front?a?.54:0:o?.95:.39,y1(n,t+u.x*h,i+u.y*h,s*(u.front?.66:o?.61:.47),u.front?"172,219,255":"255,36,14");n.restore()}}function y1(n,e,t,i,s){if(i<=0||e+i<0||e-i>n.canvas.width||t+i<0||t-i>n.canvas.height)return;let r=n.createRadialGradient(e,t,0,e,t,i);for(let[o,a]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(o,"rgba("+s+","+a+")");n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var Xh=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,i=1){clearTimeout(this.refine),this.quality=i;let s=Kr(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][i]/e/t));this.canvas.width=Hh(e*s),this.canvas.height=Hh(t*s),this.w=e,this.h=t}clear(){clearTimeout(this.refine),this.lastView=null,this.canvas.style.display="none",this.scene=null,this.track=null;for(let e of[this.cart,this.own,this.other])e?.dispose();this.cart=this.own=this.other=this.rival=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e,t={}){this.clear(),this.scene="garage",this.parked={id:e,look:t},this.canvas.style.display="block",this.cart=new rl(e,t,!0,this.quality)}showroom(e,t=0,i=0,s=!1,r=900){let o=this.ctx,a=o.canvas.width,l=o.canvas.height,h=this.cart;if(!h||!a||!l)return;let u=this.lastView!==null&&performance.now()-this.lastView<115;if(clearTimeout(this.refine),t===5){o.clearRect(0,0,a,l),Vf(o,a,l,this.parked.id,this.parked.look,{speed:0,steer:0,rpm:r,gear:0},!0,e,i,!0);return}let c=d=>{let p=h.image(e,t,a,l,d);if(o.clearRect(0,0,a,l),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality=d?"low":"high",t>=2)o.drawImage(p,0,0,a,l);else{let g=(t?.5:.64)*a,v=(t?.68:.65)*l,m=5.5*h.scale(t,a,l),f=m*p.height/p.width,M=()=>o.drawImage(p,g-m*.5,v-f*.75,m,f);o.save(),o.translate(0,v*2),o.scale(1,-1),o.globalAlpha=.15,M(),o.restore();let S=o.createLinearGradient(0,v,0,v+l*.25);S.addColorStop(0,"#000"),S.addColorStop(1,"#0000"),o.save(),o.globalCompositeOperation="destination-in",o.fillStyle=S,o.fillRect(0,0,a,l),o.restore(),M()}o.restore()};c(u),this.lastView=performance.now(),u&&(this.refine=setTimeout(()=>{h===this.cart&&c(!1)},130))}setup(e,t,i){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,_y(e);let s=["trees",g1(t),"terrain0"],r=(o,a)=>new rl(o,a,!1,this.quality);this.own=r(t.car,t.look),(i?i.bot:t.ai)&&(this.rival=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1,this.other=r(this.rival,t.rivalLook)),this.files=by(...s)}async texturesReady(){await this.files,this.trees=Sy(this.op.day),this.road=this.ctx.createPattern(qh("terrain0"),"repeat")}race(e,t,i,s,r=0){let{p:o,bot:a}=e,l=i===1||i===3,h=i===2,u=l?0:dr((r-1)*.5,0,1),c=a&&!l?dr(1-o.s/16,0,1):0,d=c*c*(3-2*c)*dr(2.8-this.w/this.h,.3,1.3),p=o.s-(l?-.78:h?10:7.05)-u*1.7,g=Os(this.track,p,o.x*(l?1:.92)-u*2.67+d,l?1.34:(h?3.32:2.42)+u),v=Os(this.track,o.s+10,o.x*.86+o.yaw*4+d,l?.54:h?-.7:-.14),m=[{...o,hide:l,model:this.own}];a&&m.push({...a,model:this.other});let f=this.canvas.width,M=this.canvas.height;if(this.render(g,v,m,f,M,1,l?.87:1.09-o.speed*75e-5),i===3&&this.op.rain&&Fl(this.ctx,f,M,o,e.time-r,this.op.day,!0),i===3&&Vf(this.ctx,f,M,this.op.car,this.op.look,o,this.op.day),s){let S=this.ctx,y=Kr(.234*f,.475*M),N=y/4.18;S.save(),S.translate((f+y)*.5,.034*M),S.scale(-1,1),S.beginPath(),S.rect(0,0,y,N),S.clip(),this.render(Os(this.track,o.s,o.x,1.49),Os(this.track,o.s-18,o.x,.92),m.slice(1),y,N,-1,1.55),S.restore()}}film(e){let t={...e,car:0,ai:1,rival:1};return this.setup(Mr(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(i,s,r)=>{let o=r*r*(3-2*r),a=138+79*r,l=-1.51,h=a-2.1+3.3*o,u=1.57,c=[a+8,-3.5+6.9*o,1.15],d=[a,0,.72],p=1.31,g=-1;i==="launch"?(a=ur(0,r-.25)**2*31,h=a*.78,c=[-6.5,-3+1.45*o,.84+o],d=[a,-.4,.76],g=1,p=1.08):i==="sweep"?(h=null,l=-1+2*fi(r*yy),c=[a-15+6*o,3-3*o,6.8-4*o],d=[a,l,.47],g=1):i==="park"?(a=97,h=98,g=1,c=[a-7,-4+5*o,1.26+o],d=[a,0,.72],p=1.17):i==="pass"?(a=110+76*r,h=a-2,c=[a-9.2,-4+5*o,1.1+.7*o],d=[a,0,.72],g=1,p=1.39):i==="home"&&(a=this.track.length-53+68*r,h=a-1.2,c=[a-8-o*14,.18,1.6+4*o],d=[a+2,0,.61],g=1);let v=[{s:a,x:l,model:this.own}];h!==null&&v.push({s:h,x:u,model:this.other}),this.render(Os(this.track,...c),Os(this.track,...d),v,this.canvas.width,this.canvas.height,g,p)}}}render(e,t,i,s,r,o,a){let l=this.ctx,h=this.track,u=this.op,c=!u.day,d=qh(g1(u)),p=this.trees,g=t.x-e.x,v=e.z-t.z,m=Wh(g,v),f=fi(m),M=ol(m),S=Kr(r*a,s*.684),y=r*.5+(t.y-e.y)*S/Math.hypot(g,v);function N(H){let Z=H.x-e.x,J=e.z-H.z,be=Z*f+J*M,ce=S/ur(.2,be);return{x:s*.5+(Z*M-J*f)*ce,y:y+(e.y-H.y)*ce,k:ce,z:be}}function F(H,Z,J,be,ce){l.fillStyle=ce,l.fillRect(H,Z,J,be)}function C(H,Z,J,be,ce,Ae){l.lineWidth=ur(.65,ce),l.strokeStyle=Ae,l.beginPath(),l.moveTo(H,Z),l.lineTo(J,be),l.stroke()}function U(H,Z,J,be,ce,Ae,Q,te,fe){l.fillStyle=fe,l.beginPath(),l.moveTo(H,Z),l.lineTo(J,be),l.lineTo(ce,Ae),l.lineTo(Q,te),l.fill()}let R=ur(s*1.52,r*2.06),P=R*.56,L=dr(y-P*.48,r-P,0);F(0,0,s,r,c?"#071420":"#ad9e98"),d.naturalWidth&&l.drawImage(d,(s-R)*(.5+.43*fi(m)),L,R,P);let T=c?"#0d1924":"#364238",D=c?"#183553":"#c5c2b8";F(0,ur(y+r*.12,r*.46),s,r,T);let B=null,X=[],I=v1(e.s/2)*2+o*180;for(let H=I;o*(H-e.s)>.96;H-=2*o){let Z=Os(h,H),J=N(Z);if(J.z<.63){B=null;continue}let be=(fe,he=0)=>{let _e=Os(h,H,fe,he);return N(_e)},ce=be(-Z.w*o),Ae=be(Z.w*o),Q=J.k;if((ce.z<.1||Ae.z<.1)&&J.z>7){B=null;continue}let te={s:H,q:J,l:ce,b:Ae,a:Z,k:Q};if(B){let fe=B,he=Gh((H+16020)%40-20),_e=m1(-(he**2)*.011),ze=c?m1(-((J.z-21)**2)*.0019):0,pe=Hh((c?39:77)+_e*(c?19:5)+ze*21+fi(H*245.3)*1.35),Fe="rgb("+pe+","+(pe+(c?3:0))+","+(pe+(u.rain?17:c?12:4))+")";U(ce.x,ce.y-1,ce.x-7*Q,ce.y+3.6*Q,fe.l.x-7*fe.k,fe.l.y+3.6*fe.k,fe.l.x,fe.l.y-1,T),U(Ae.x,Ae.y-1,Ae.x+7*Q,Ae.y+3.6*Q,fe.b.x+7*fe.k,fe.b.y+3.6*fe.k,fe.b.x,fe.b.y-1,T),U(ce.x,ce.y+.65,Ae.x,Ae.y+.65,fe.b.x,fe.b.y-.7,fe.l.x,fe.l.y-.7,Fe),this.road&&J.z<48&&(l.globalAlpha=u.rain?.13:.14,U(ce.x,ce.y,Ae.x,Ae.y,fe.b.x,fe.b.y,fe.l.x,fe.l.y,this.road),l.globalAlpha=1);let Ne=c?"#c5d2dc":"#e4e1d9";for(let Pe of["l","b"]){let $=te[Pe],Ve=fe[Pe],Xe=Pe==="l"?1:-1;C($.x+Xe*Q*.19,$.y,Ve.x+Xe*fe.k*.19,Ve.y,.13*Q,Ne)}if(Gh(Z.k)>.006)for(let Pe of[-.11,.11])U(J.x+Q*(Pe-.057),J.y,J.x+Q*(Pe+.057),J.y,fe.q.x+fe.k*(Pe+.057),fe.q.y,fe.q.x+fe.k*(Pe-.057),fe.q.y,Ne);else H%6===0&&C(J.x,J.y,fe.q.x,fe.q.y,.14*Q,Ne);if(H===0||H===h.length)for(let Pe=0;Pe<24;Pe++){let $=Pe/24,Ve=(Pe+1)/24,Xe=(He,nt)=>$r(He.l.x,He.b.x,nt),Je=(He,nt)=>$r(He.l.y,He.b.y,nt);U(Xe(te,$),Je(te,$),Xe(te,Ve),Je(te,Ve),Xe(fe,Ve),Je(fe,Ve),Xe(fe,$),Je(fe,$),Pe%2?"#17191e":"#ddd")}J.z>65&&(l.globalAlpha=Kr(.75,(J.z-65)*.006),U(ce.x,ce.y+.5,Ae.x,Ae.y+.5,fe.b.x,fe.b.y-.5,fe.l.x,fe.l.y-.5,D),l.globalAlpha=1),X.push({...te,j:fe})}B=te}for(let H of i){if(H.hide)continue;let Z=Os(h,H.s,H.x),J=N(Z);if(J.z<1.15||J.z>170||o*(H.s-e.s)<0||Gh(H.s-e.s)>170)continue;let be=Wh((e.x-Z.x)*ol(Z.d)+(e.z-Z.z)*fi(Z.d),-(e.x-Z.x)*fi(Z.d)+(e.z-Z.z)*ol(Z.d))+(H.yaw||0);X.push({actor:H,q:J,yaw:be})}X.sort((H,Z)=>Z.q.z-H.q.z);for(let H of X){let{actor:Z,q:J,l:be,b:ce,s:Ae,k:Q,a:te,j:fe}=H;if(Z){l.globalAlpha=1,u.rain&&(l.save(),l.translate(0,2*J.y),l.scale(1,-1),l.globalAlpha=.18,x1(l,Z.model,J.x,J.y,J.k,H.yaw),l.restore()),x1(l,Z.model,J.x,J.y,J.k,H.yaw,Z.brake>.28,c);continue}l.globalAlpha=dr((180-J.z)*.018,.02,1);for(let he of[-1,1]){let _e=he===-1?be:ce,ze=he===-1?fe.l:fe.b;if(_e.z<.45||ze.z<.45)continue;let{x:pe,y:Fe}=_e,Ne=_e.k,Pe=(u.reverse?-1:1)*(u.route===1||u.route===4?-1:1)*o===he||fi((Ae+90)*.026)>.25;if(pe<-11*Ne||pe>s+11*Ne)continue;if(Pe&&U(pe,Fe,pe+he*Ne*8,Fe-Ne*(4+fi(Ae*.4)),ze.x+he*ze.k*8,ze.y-ze.k*(4+fi(fe.s*.4)),ze.x,ze.y,c?"#0b1720":"#223530"),p&&Ae%4===0&&(Pe||fi(Ae*.079)>.49)){let Je=fi(Ae*6.2+he*31),He=(8.9+2.1*Je)*Ne,nt=Fe-He*.92,oe=fi(Ae*27.5)>.15?1:0;l.drawImage(p,360*oe+2,2,356,356,pe+he*(.47*He+Ne*.46)-He*.5,nt,He,He),J.z<74&&l.drawImage(p,362,362,356,356,pe+he*2.22*Ne-2.15*Ne,Fe-Ne*2.12,4.3*Ne,2.4*Ne)}Ae%4===0&&F(pe-.08*Ne,Fe-.84*Ne,.16*Ne,.84*Ne,c?"#47515d":"#838581");let $=ze.x,Ve=ze.y*1,Xe=ze.k;if(U(pe,Fe-.53*Ne,$,Ve-.53*Xe,$,Ve-.82*Xe,pe,Fe-.82*Ne,c?"#526579":"#9ca5af"),C(pe,Fe-.8*Ne,$,Ve-.8*Xe,.065*Ne,c?"#a6b1bc":"#e3e8ef"),C(pe,Fe-.62*Ne,$,Ve-.62*Xe,.052*Ne,"#2a3340"),Ae%8===0&&F(pe-.055*Ne,Fe-.91*Ne,.115*Ne,.13*Ne,he<0?"#ffa095":"#ffdf90"),Ae%12===0&&te.k*o*he<-.007){F(pe-Ne*.055,Fe-Ne*1.47,Ne*.11,Ne*.7,"#82909d"),F(pe-.49*Ne,Fe-Ne*2.03,Ne*.98,Ne,"#10151e");let Je=pe+he*.22*Ne,He=pe-he*.22*Ne;C(Je,Fe-Ne*1.91,He,Fe-Ne*1.54,Ne*.18,"#fff8db"),C(He,Fe-Ne*1.54,Je,Fe-1.16*Ne,Ne*.18,"#fff8db")}if(Ae%40===0&&he*o===-1){let Je=Fe-6*Ne,He=pe-he*1.67*Ne;C(pe+he*Ne*.22,Fe,pe+he*Ne*.22,Je,.108*Ne,"#677687"),C(pe+he*Ne*.22,Je,He,Je-.44*Ne,.105*Ne,"#868e92"),c&&(y1(l,He,Je-.42*Ne,Ne*2.9,"255,197,99"),F(He-.33*Ne,Je-.45*Ne,Ne*.65,Ne*.12,"#fff3c9"))}}if(Ae===h.length||Ae===0){let he=Gh(ce.x-be.x),_e=J.y-4.95*Q;C(be.x,be.y,be.x,_e,.18*Q,"#bec6cf"),C(ce.x,ce.y,ce.x,_e,.18*Q,"#bec6cf"),F(be.x,_e,he,1.1*Q,"#161c23"),F(be.x,_e,he,.12*Q,"#f32b21"),F(be.x,_e+Q,he,.1*Q,"#f32b21"),l.textAlign="center",l.fillStyle="white",l.font="italic bold "+ur(2,Q*.93)+"px sans-serif",l.fillText(Ae?"FINISH":"START",(ce.x+be.x)/2,_e+Q*.9)}}l.globalAlpha=1;let Y=l.createLinearGradient(0,0,0,r);Y.addColorStop(0,"#0407173f"),Y.addColorStop(.55,"#07092100"),Y.addColorStop(1,"#05091d38"),F(0,0,s,r,Y)}};(function(){"use strict";let n=Math.PI*2,e=Math.sin,t=Math.exp,i=(M,S=0,y=1)=>Math.max(S,Math.min(y,M)),s,r=!1,o="menu",a,l=!1,h=()=>typeof document<"u"&&document.hidden,u=12801,c=()=>(u=Math.imul(u,1664525)+1013904223|0)/2147483648;function*d(){function S(I,Y,H=1){let Z=Math.round(I*16e3),J=s?s.createBuffer(H,Z,16e3):new AudioBuffer({length:Z,numberOfChannels:H,sampleRate:16e3});for(let be=0;be<H;be++)Y(J.getChannelData(be),be);return J}function y(I,Y){return S(I,H=>{for(let Z=0;Z<H.length;Z++)H[Z]=Y(Z/16e3,Z)*Math.min(1,(H.length-Z-1)/80)})}let N=S(3.2,I=>{let Y=0,H=0,Z=0;for(let J=0;J<I.length;J++){let be=c();Y+=.029*(be-Y),H+=.35*(be-H),Z+=.69*(be-Z),I[J]=(Y*1.84+H*.44+Z*.13)*(.9+.1*e(n*J/I.length))}for(let J=0;J<132;J++){let be=Math.floor((c()*.5+.5)*I.length),ce=n*(2400+1670*c())/16e3,Ae=.21*(1+c()),Q=0;for(let te=0;te<490;te++)Q+=.4*(c()-Q),I[(be+te)%I.length]+=Ae*(Q+.39*e(ce*te-.003*te*te)),Ae*=.99}},2);yield;let F=S(1.8,I=>{for(let Y=0;Y<I.length;Y++)I[Y]=c()},2);yield;let C=y(2.4,I=>{let Y=n*261.6256*I+.035*e(32*I);return(.63*e(Y+.75*t(-5*I)*e(2.01*Y))+.26*e(Y*1.004)+.1*e(2.002*Y))*t(-1.81*I)*(1-t(-350*I))});yield;let U=S(3.4,(I,Y)=>{let H=Y?.997:1.003;for(let Z=0;Z<I.length;Z++){let J=Z/16e3,be=J*n*261.6256,ce=be*H+.22*e(4.2*J+Y);I[Z]=(.39*e(be)+.34*e(ce)+.14*e(2*ce)+.083*e(3*be)+.048*e(4*ce)+.031*e(5*be))*(1-t(-12*J))*t(-.23*J)}},2);yield;let R=y(1.6,I=>{let Y=n*65.4064*I+.13*(1-t(-210*I));return(.71*e(Y)+.26*e(2*Y)+(.21*e(3*Y)+.14*e(4*Y)+.08*e(6*Y))*t(-8*I))*t(-1.5*I)}),P=y(.47,I=>.95*e(n*(53*I+1.16*(1-t(-64*I))))*t(-10*I)+.2*c()*t(-240*I)),L=y(.36,I=>{let Y=t(-19*(I<.031?I%.011:I-.025));return .45*e(n*(178*I+.42*(1-t(-90*I))))*t(-23*I)+c()*(.41*Y+.17*t(-9*I))}),T=0,D=y(.34,I=>{let Y=c(),H=Y-T;return T=Y,(H*.51+.11*e(28700*I)+.09*e(36100*I))*t(-16*I)});yield;let B=y(.091,I=>(.28*c()+.62*e(8e3*I)+.43*e(4200*I))*t(-91*I)),X=y(.68,I=>{let Y=e(911*I)+.41*e(2431*I)+.18*e(5170*I);return .47*c()*t(-9*I)+.58*e(296*I+2*e(74*I))*t(-8*I)+.21*Y*t(-12*I)+c()*.32*t(-34*(I%.036))*t(-6*I)});return{rain:N,hiss:F,key:C,pad:U,bass:R,kick:P,snap:L,hat:D,tap:B,impact:X}}let p=d(),g;function v(){if(!(g||h()))try{g=p.next().value,g||window.requestIdleCallback(v)}catch{p=d()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(v);function m(){let M=s;for(;!g;){let Ue=p.next();if(Ue.done&&!Ue.value)throw Error("Audio initialization failed");g=Ue.value}let{rain:S,hiss:y,key:N,pad:F,bass:C,kick:U,snap:R,hat:P,tap:L,impact:T}=g;function D(Ue,We){return Ue.connect(We),Ue}function B(Ue,We=1){let Ye=D(M.createGain(),Ue);return Ye.gain.value=We,Ye}function X(Ue,We){if(!M.createStereoPanner)return Ue;let Ye=D(M.createStereoPanner(),Ue);return Ye.pan.value=We,Ye}function I(Ue,We,Ye,ht=.7){let lt=D(M.createBiquadFilter(),Ue);return lt.type=We,lt.frequency.value=Ye,lt.Q.value=ht,lt}function Y(Ue,We,Ye,ht=M.currentTime){Ue.setTargetAtTime(We,ht,Ye)}function H(Ue,We,Ye=.1){Y(Ue.gain,We,Ye)}let Z=B(M.destination,0),J=D(M.createDynamicsCompressor(),Z);J.threshold.value=-9,J.ratio.value=5,J.knee.value=8,J.attack.value=.004,J.release.value=.17;let be=I(J,"highpass",29),ce=B(be),Ae=B(be,0),Q=B(be),te=B(Q,0),fe=B(te),he=B(te),_e=B(te),ze=B(be,0);function pe(Ue,We,Ye=0){let ht=B(We,Ye),lt=D(M.createBufferSource(),ht);return lt.buffer=Ue,lt.loop=!0,lt.start(0,Math.random()*Ue.duration),{amp:ht,speed:lt.playbackRate,src:lt}}function Fe(Ue,We,Ye,ht,lt=1,mt=0,Ct=.002,G=.07){let Me=B(We,0),Ie=D(M.createBufferSource(),Me);Ie.buffer=Ue,Ie.playbackRate.value=lt;let ke=Me.gain,Ee=Ue.duration/lt;return ke.setValueAtTime(0,Ye),ke.linearRampToValueAtTime(ht,Ye+Ct),Ie.start(Ye),mt&&mt+G<Ee&&(ke.setValueAtTime(ht,Ye+mt),ke.linearRampToValueAtTime(0,Ye+mt+G),Ie.stop(Ye+mt+G+.01)),Ie}pe(S,Ae,1);let Ne=[[[1,.84,.95,.87,.99,.88],[.32,.27,.13,.08],142,754,7250,1.03,!0],[[1,.9,.94,.98,.85,.95],[.22,.48,.2,.16],169,922,7820,.88,!1],[[1,.8,.91,.83,.99,.84],[.41,.32,.13,.24],123,824,7650,1.08,!0],[[1,.74,.95,.89],[.32,.48,.16,.17],187,1050,6860,1.01,!1],[[1,.84,.99,.78,.91,.74],[.47,.13,.12,.14],105,641,6550,1.17,!0],[[1,.86,.99,.79],[.23,.53,.34,.18],191,1200,7800,.91,!1],[[1,.91,.95,.93],[.12,.79,.18,.66],239,1490,8470,.81,!0],[[1,.67,.87,.57],[.68,.19,.38,.12],119,733,7080,1.14,!0],[[1,.81,.99,.9],[.41,.47,.13,.32],147,953,7530,.94,!1],[[1,.94,.97,.9],[.2,.34,.62,.4],226,1340,8310,.83,!1]],Pe=new Map;function $(Ue){if(Pe.has(Ue))return Pe.get(Ue);let[We,Ye]=Ne[Ue],ht=Ue===6,lt=Ue===7,mt=M.createBuffer(1,12800,16e3),Ct=mt.getChannelData(0),G=24*We.length,Me=Ct.length/G,Ie=1121+Ue,ke=0,Ee=0,$e=()=>(Ie=Math.imul(Ie,1664525)+1013904223|0)/2147483648;for(let et=0;et<G;et++){let ct=We[et%We.length]*(1+$e()*(ht?.035:.09)),bt=lt&&et%2?.108:0,wt=Math.floor(Me*(et+.065+bt+$e()*(ht?.013:.04)));for(let vt=0;vt<Me*2;vt++){let Nt=vt/Me;Ct[(wt+vt)%Ct.length]+=ct*((1.53*e(5.9*Nt)+.48*e(14*Nt)+.24*e(33*Nt)+.3*$e())*t(-3.5*Nt)-.37*e(3*Nt)*t(-1.84*Nt))}}for(let et=0;et<Ct.length;et++){let ct=n*et/Me,bt=ht?.63*e(ct/6):.13*e(ct/We.length),wt=Ct[et]+Ye[0]*e(ct/2)+Ye[1]*e(ct*2+bt)+Ye[2]*e(ct*3+.47)+Ye[3]*e(ct*4-.52+bt)+.085*e(ct*7+.37*e(ct/2));Ct[et]=Math.tanh(1.24*wt),ke+=Ct[et]}ke/=Ct.length;for(let et=0;et<Ct.length;et++)Ee+=(Ct[et]-ke)**2;let ot=.55/Math.sqrt(Ee/Ct.length);for(let et=0;et<Ct.length;et++)Ct[et]=(Ct[et]-ke)*ot;return Pe.size===3&&Pe.delete(Pe.keys().next().value),Pe.set(Ue,mt),mt}function Ve(Ue,We,Ye){let[,,ht,lt,mt,Ct,G]=Ne[Ue],Me=We?.engine===1,Ie=We?.engine===2||!Me&&G,ke=I(Ye,"peaking",ht,1.5);ke.gain.value=3;let Ee=I(ke,"peaking",lt,1.27);Ee.gain.value=Me||Ue===9?5:3.6;let $e=I(Ee,"lowpass",400,.87),ot=pe($(Ue),$e),et=I(X(Ye,.23),"bandpass",540,1.42),ct=pe(y,et),bt=Ie&&I(X(Ye,-.24),"bandpass",1800,8),wt=Ie&&pe(y,bt),vt=Ie?[ot,ct,wt]:[ot,ct];function Nt(un,en,Dt,Mt=.038){let on=i(un/8500),Wt=Ue===9||Me?i((on-.63)*13):0,pi=.004*e(Dt*31)+.002*e(Dt*47)+.013*(1-on)*e(Dt*12);Y(ot.speed,un/3600*(1+pi),Mt,Dt),Y(ot.amp.gain,.103+en*.082+on*.027+.026*Wt*en,.043,Dt),Y($e.frequency,231+lt*.156+on*820+en*(455+on*lt*1.82+Wt*540),.054,Dt),Y(et.frequency,lt*(.4+.71*on)+Wt*210,.079,Dt),Y(ct.amp.gain,.035+en*(.15+.07*on+.15*Wt),.061,Dt),Ie&&(Y(bt.frequency,830+on*2080,.15,Dt),Y(wt.amp.gain,on*en*(We?.engine===2?.35:.245),.09,Dt))}return{set:Nt,stop:un=>{for(let en of vt)en.src.stop(un)},boost:Ie,red:Me?Math.min(8500,mt+410):mt,spool:Me?Ct*.9:Ct}}function Xe(Ue){return Number.isInteger(Ue)&&Ne[Ue]?Ue:0}let Je=null;function He(){if(!Je)return;let{gate:Ue,voice:We,tails:Ye,until:ht}=Je,lt=M.currentTime;if(Je=null,lt<ht){Ue.gain.cancelScheduledValues(lt),Y(Ue.gain,0,.006,lt),We.stop(lt+.033);for(let mt of Ye)mt.stop(lt+.033);Q.gain.cancelScheduledValues(lt),Y(Q.gain,1,.1,lt)}}function nt(Ue,We){if(r||h()||o==="race")return!1;He(),Ue=Xe(Ue);let Ye=B(be,0),ht=Ve(Ue,We,Ye),lt=[],mt=M.currentTime+.004,Ct=ht.red,G=ht.spool;Y(Q.gain,.29,.078,mt),Y(Ye.gain,1.09,.021,mt);let Me=[[1010,0,0,.008],[.64*Ct,1,.093,.104*G],[.33*Ct,.06,.279,.152*G],[Ct,1,.434,.159*G],[.968*Ct,.79,.83,.064*G],[.48*Ct,0,.976,.212*G],[965,0,1.28,.208*G]];for(let[Ie,ke,Ee,$e]of Me)ht.set(Ie,ke,mt+Ee,$e);if(ht.boost){let Ie=I(X(Ye,-.2),"bandpass",1330,1.16);lt.push(Fe(y,Ie,mt+.982,.25,.88,.06,.018,.235))}return(Ue===6||Ue===7)&&lt.push(Fe(T,Ye,mt+1.14,.085,2.13,.014,.001,.05)),Y(Ye.gain,0,.069,mt+1.602),ht.stop(mt+2),Y(Q.gain,1,.22,mt+1.54),Je={gate:Ye,voice:ht,tails:lt,until:mt+2,t:mt,automation:Me},!0}let oe=I(ze,"lowpass",170),b=pe(y,oe),_=I(ze,"bandpass",950,11),ee=pe(y,_),re=I(ze,"bandpass",720,1.9),ue=pe(y,re),ge=I(ce,"bandpass",1040,1.12),Ge=X(ze,-.55),Te=I(Ge,"lowpass",680),Oe=null,Ke=-1,De=null,Ze=-1,Qe=-1,je=-1,O=1/0,le=!1,me=0,Se=-1;function W(Ue){let We=M.currentTime,Ye=We-je;if(Ye<.023||o!=="race"||r||h())return;je=We;let ht=i((+Ue.speed||0)/185),lt=i(+Ue.rpm||0,850,8500),mt=i(+Ue.throttle||0),Ct=i(+Ue.brake||0),G=lt/8500,Me=i(+Ue.slip||0)*i(ht*5);le!==!!Ue.rain&&(le=!!Ue.rain,H(Ae,le?.143:0,.3));let Ie=Xe(Ue.car),ke=Ue.tune?.engine||0;if((De===null||Ze!==Ie||ke!==Qe)&&(De&&De.stop(We),Ze=Ie,Qe=ke,De=Ve(Ie,Ue.tune,ze)),De.boost&&me>.68&&mt<.26&&G>.54&&We-Se>.45&&(Fe(y,ge,We,.16*G,.84,.053,.018,.19),(Ie===6||Ie===7)&&G>.7&&Fe(T,ze,We+.112,.097*G,2.13,.014,.001,.05),Se=We),me=mt,De.set(lt,mt,We),Y(oe.frequency,90+280*ht+(le?130:0),.145),H(b.amp,ht*(le?.65:.56),.15),Y(_.frequency,750+370*ht+160*Me+55*e(We*17)+20*e(We*31),.045),H(ee.amp,Me*(le?.54:.99),.052),H(ue.amp,(.32*Me+.13*ht*Ct)*(le?1.25:1),.058),Ue.rival==null||!Number.isFinite(Ue.rival))Oe&&H(Oe.amp,0,.14),O=1/0;else{let Ee=Xe(Ue.rivalId);Ke!==Ee&&(Oe&&Oe.src.stop(We),Ke=Ee,Oe=pe($(Ke),Te));let $e=Ue.rival,ot=Math.abs($e),et=Ye<.3&&isFinite(O)?i(($e-O)/Ye,-27,27):0,ct=i(ht+et*.0195),bt=i(1050+ct*13300,950,5e3)+ct*4%1*1920;Y(Oe.speed,bt/3600*(1-Math.sign($e)*et/320),.115),H(Oe.amp,.133/(1+(ot/14)**1.5),.075),Ge.pan&&Y(Ge.pan,-.64/(1+ot/14),.09),Y(Te.frequency,520+1450/(1+ot/10),.14),O=$e}}let Re=15/94,ne=(Ue,We=60)=>2**((Ue-We)/12),de=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],we=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],ie=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],x=X(he,.1),E=X(te,.62),w=X(te,-.62),A=D(M.createDelay(1),B(w,.3));A.delayTime.value=Re*3;let V=D(M.createDelay(1),B(E,.17));V.delayTime.value=Re*3,he.connect(A),A.connect(V);let z=X(fe,.29),k=X(_e,-.25),q=X(fe,-.08);function j(Ue,We){let Ye=Ue%16,ht=Math.floor(Ue/16)%32,lt=ht>>3,mt=de[we[lt][ht%8]],Ct=lt===2,G=ht<2||ht===31;if(Ye===0)for(let Ie=1;Ie<5;Ie++)Fe(F,_e,We+.02*Ie,.063,ne(mt[Ie]),Re*14,.13,.62);if(Ye===0||!G&&!Ct&&(Ye===6||Ye===10||Ye===14)||Ct&&Ye===10){let Ie=Ye===14?12:Ye===6&&ht%2?7:0;Fe(C,fe,We,.162,ne(mt[0]+Ie,36),Re*(Ye===0?4.5:Ye===14?1:2.6),.007,.095)}let Me=ie[lt===1?8+ht%8:lt===2?8+(ht+2)%8:ht%8];for(let[Ie,ke,Ee]of Me)if(Ye===Ie&&(!Ct||Ee>=5)){let $e=Ct?mt[3]+12:ke;Fe(N,x,We,.137+(Ee>4?.043:0),ne($e),Re*Ee,.008,.22),lt===3&&Ee>4&&Fe(N,he,We+.017,.064,ne($e-12),Re*Ee,.022,.22)}if(!G&&(Ye%4===2||ht%4===3&&Ye===13)){let Ie=mt[[2,3,1,4][Ye>>2]]+(Ye===6||Ye===14?12:0);Fe(N,k,We,.049,ne(Ie),.19,.009,.15)}G||((Ye===0||Ye===8||!Ct&&((ht%2?Ye===7:Ye===10)||ht%4===3&&Ye===14))&&Fe(U,fe,We,Ct?.16:.26),(Ye===4||Ye===12)&&(!Ct||Ye===12)&&Fe(R,q,We,.19),(Ye%2===0||!Ct&&Ye===15&&ht%2)&&(!Ct||Ye%4===2)&&Fe(P,z,We+.013*(Ye%4===2),Ye%4===2?.062:.036,1+c()*.04,Ye===14?.18:.041,.001,.025))}let ye=0,se=0,xe;function K(){if(M.state!=="running"||r||h())return;let Ue=M.currentTime;for(se<Ue&&(se=Ue+.025);se<Ue+.24;)j(ye++,se),se+=Re}function ae(Ue){if(r||h())return;let We=M.currentTime+.002;switch(Ue){case"tap":Fe(L,ce,We,.138,1+.04*c());break;case"go":Fe(y,ge,We,.32,.74,.16,.134,.29),Fe(U,ce,We+.095,.29,.8),Fe(N,ce,We+.113,.12,ne(62));break;case"tick":Fe(L,ce,We,.17,.72),Fe(N,ce,We,.255,ne(69),.085,.004,.082);break;case"start":Fe(N,ce,We,.21,ne(81),.24,.004,.27),Fe(N,ce,We,.154,ne(74),.2,.004,.27),Fe(U,ce,We,.32);break;case"shift":Fe(T,ce,We,.119,1.82,.05,.001,.07),Fe(y,ge,We,De?.boost?.23:.079,.91,.046,.016,.14);break;case"hit":Fe(T,ce,We,.58,.87+.09*c()),Fe(T,ce,We+.094,.2,1.21),Fe(U,ce,We,.36,.7);break;case"win":case"loss":{let Ye=Ue==="win";Fe(U,ce,We,.29,.8),Fe(y,ge,We,.12,.72,.37,.21,.63),(Ye?[62,65,69,72,74,81]:[69,65,64,57]).forEach((ht,lt)=>{Fe(N,ce,We+lt*(Ye?.096:.155),.253,ne(ht))});break}}}function Le(){let Ue=!r&&!h(),We=o==="story",Ye=o==="race",ht=o==="pause";if((!Ue||o!=="garage")&&He(),H(Z,Ue?.9:0,.018),H(te,ht?.22:Ye?.31:We?.55:.97,.23),H(fe,We?.26:Ye?1.4:.92,.19),H(he,We?.68:Ye?.48:1,.22),H(ze,Ye?1:0,.065),H(Ae,Ye?le?.143:0:ht?.039:We?.088:.066,.33),!Ye&&je>=0){O=1/0,je=-1,me=0,le=!1,De&&De.set(925,0,M.currentTime,.054);for(let lt of[Oe,b,ee,ue])lt&&H(lt.amp,0,.06)}Ue&&!xe&&(K(),xe=setInterval(K,75)),!Ue&&xe&&(clearInterval(xe),xe=0)}function qe(){if(!Je||M.currentTime>=Je.until)return 0;let{t:Ue,automation:We}=Je,Ye=M.currentTime-Ue,ht=940;for(let lt=0;lt<We.length;lt++){let[mt,,Ct,G]=We[lt];if(Ye<Ct)break;let Me=Math.min(Ye,We[lt+1]?.[2]??Ye);ht=mt+(ht-mt)*Math.exp(-(Me-Ct)/G)}return ht}return{drive:W,fx:ae,update:Le,rev:nt,stopRev:He,previewRpm:qe}}function f(){if(!(l||h()))try{if(!s){let M=window.AudioContext||window.webkitAudioContext;if(!M){l=!0;return}s=new M({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),a||(a=m(),a.update())}catch{l=!0}}window.Sound={unlock:f,mute(M){r=!!M,a&&a.update()},scene(M){o!==M&&(o=M,a&&a.update())},rev(M,S){return r||h()?!1:(f(),a?a.rev(M,S):!1)},stopRev(){a&&a.stopRev()},previewRpm(){return a?.previewRpm()||0},fx(M){a&&a.fx(M)},drive(M){a&&a.drive(M)}},document.addEventListener("visibilitychange",()=>{a&&(!h()&&!r&&f(),a.update())})})();var{sin:ri,cos:al,atan2:ll,hypot:wy,abs:_d,PI:ds,min:sa,max:zs}=Math,_1=n=>zs(0,sa(1,n)),Yh=(n,e,t)=>n+(e-n)*t,b1=n=>n*n*(3-2*n),Bs=(n,e,t)=>b1(_1((t-n)/(e-n)));function Ty(n){let e=Mr(n.route,n.reverse),t=e.points,i=204,s=t.length-1,r=s-150,o=t[i],a=t[r],l=p=>ll(t[p+1].x-t[p-1].x,t[p-1].z-t[p+1].z),h=l(i)-l(r),u=al(h),c=ri(h),d=t.slice(r+1).map(p=>({...p,x:o.x+u*(p.x-a.x)-c*(p.z-a.z),z:o.z+c*(p.x-a.x)+u*(p.z-a.z),y:o.y+p.y-a.y}));return{length:(i+d.length)*2,points:t.slice(0,i+1).concat(d)}}function Ay(n){let e=new hn(1,1),t=()=>new Dn({transparent:!0,blending:hi,depthWrite:!1,uniforms:{tint:{value:new ve}},vertexShader:`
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
    }`}),i=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let o=new kt(e,r);return o.renderOrder=4,n.add(o),o})}),s=new ve;return(r,o,a,l,h,u)=>{let c=i[o];s.copy(a.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let d=s.z<0,p=_d(s.z)/zs(.01,s.length()),g=Bs(.18,.94,p),v=(l?.34:1)*(d?.71:.36+.44*h)*g*(.78+.26*u),m=c[0].material.uniforms.tint.value;d?m.set(.57,.8,1):m.set(1,.075,.023),m.multiplyScalar(v);for(let f=0;f<2;f++){let M=c[f];M.visible=r.visible&&v>.008,M.visible&&(M.position.set((f?1:-1)*(d?.58:.56),d?.485:.663,d?-2.242:2.284),M.position.applyMatrix4(r.matrixWorld),M.quaternion.copy(a.quaternion),M.scale.set(d?4.8:4.1,d?1.02:.95,1))}}}function Ey(n){let e=new Zt,t=160,i=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<t;u++)i.set([o(),o(),o()],u*3),s.set([o(),u&1?1:-1],u*2);e.setAttribute("position",new Mn(i,3)),e.setAttribute("trail",new Mn(s,2));let a=()=>{let u=new Dn({transparent:!0,depthWrite:!1,blending:hi,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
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
     `}),c=new za(e,u);return c.frustumCulled=!1,c.renderOrder=1,n.add(c),c},l=[a(),a()],h=(u,c,d,p,g,v,m)=>{let f=l[c],M=f.material.uniforms;M.amount.value=g*sa(v/68,1)*.39+m*.54,f.visible=u.visible&&M.amount.value>.005,f.visible&&(f.position.copy(u.position),f.quaternion.copy(u.quaternion),M.clock.value=d,M.distance.value=1.7+v*.045,M.H.value=p)};return h.dispose=()=>{e.dispose();for(let u of l)u.removeFromParent(),u.material.dispose()},h}function M1(n,e){let t={...e,car:0,tune:0,ai:1},i=Ty(t),s=Rl(i,t),{p:r,bot:o}=s;n.setup(i,t,s);let{scene:a,player:l,rival:h}=n,u=Ay(a),c=Ey(a),d=new ve,p=new ve,g=(R,P,L,T)=>{let D=zs(0,sa(i.points.length-2,Math.floor(P*.5))),B=i.points[D],X=i.points[D+1],I=P*.5-D,Y=Yh(B.dir,X.dir,I);R.set(Yh(B.x,X.x,I)+al(Y)*L,Yh(B.y,X.y,I)+T,Yh(B.z,X.z,I)+ri(Y)*L)},v="",m=0,f=0,M=!1,S=R=>i.points[zs(0,sa(i.points.length-1,Math.round(R/2)))],y=160,N=0;for(let R=160;R<=294;R+=2){let P=_d(S(R).k)*(1-_d(R-215)*.001);P>N&&(y=R,N=P)}let F=Math.sign(S(y).k)||1,C=(R,P)=>{for(let L of R.children)L.position.y===.338&&(L.rotation.x=-P/.338)};function U(R,P,L){if(M||n.scene!==a)return;let T=_1(L??P/3),D=b1(T),B=P||0,X=v!==R||B<m,I=0,Y=-1.58,H=0,Z=1.58,J=0,be=0,ce=44,Ae=0,Q=0,te=0,fe=0,he=!0,_e,ze,pe,Fe,Ne,Pe;switch(R){case"duel":{I=y-64+T*82,H=I-3.4+5.15*D,Y=-1.5+.23*ri(ds*T),Z=1.48+.22*al(ds*T),J=97,be=J+9.2*ri(ds*T),_e=I+5.8+1.29*D,ze=-3.35+6.47*D,pe=.54+.5*ri(ds*T)+.26*D,Fe=I+.45,Ne=-.66+1.26*D,Pe=.632,ce=33.3+8.9*ri(ds*T),Ae=.067-.1*D;break}case"launch":{let Ve=zs(0,T-.29),Xe=Bs(.26,.31,T);Y=-1.78,Z=1.76,I=27*Ve*Ve,H=23*zs(0,Ve-.027)**2,J=64.8*Ve,be=55.2*zs(0,Ve-.027),Q=1-Xe,te=1-Bs(.305,.36,T),fe=Xe*(1-Bs(.48,.78,T));let Je=Bs(.16,.81,T),He=(1-Je)*(.003+.008*Bs(.06,.3,T));_e=-1.97-1.22*Je+I*.32,ze=-3.82+.96*Je,pe=.32+.58*D+He*ri(70*B),Fe=I-1.24+1.89*Je,Ne=Y+.06+1.34*Je,Pe=.41+.29*Je,ce=36+6*D,Ae=-.046+.06*D;break}case"sweep":{I=y-46+84*T,H=I-58,J=95,he=!1,Y=F*(-1.81+3.48*ri(ds*T)),Q=Bs(0,.13,T)*(1-Bs(.3,.49,T));let Ve=1-D;_e=I-7.19-7.62*Ve,ze=Y*.36-F*2.7*Ve,pe=1.44+9.72*Ve,Fe=I+1.4+3.13*Ve,Ne=Y*.86,Pe=.53,ce=32+7*D,Ae=-F*.072*ri(ds*T);break}case"pass":{let Xe=y-27,Je=T-.48;I=Xe+72*Je,H=I-4.8+2.2*T,J=86,be=89,Y=-1.39+.36*D,Z=1.27+.42*D,_e=Xe+.72*Je,ze=-3.94,pe=.4+.43*T,Fe=I-.65,Ne=-.36,Pe=.64;let He=Math.exp(-Je*Je*36);ce=14.5+45*He+3*T,Ae=-.073*He;break}case"home":{I=i.length-59+77*T,H=I-.68-1.35*ri(ds*T),Y=-1.73,Z=1.68,J=be=91,_e=I-7.65-19.32*D,ze=-2.4+4.65*D,pe=1.34+4.65*D,Fe=I+1.2,Ne=0,Pe=.9,ce=34-8*D,Ae=.015*(1-D);break}case"park":default:{I=t.route===1?92:80,H=I+1.3,Y=-1.61,Z=1.63,Q=.14+.34*Bs(.61,.75,T),te=.16;let Ve=-.73+.89*(.48*T+.52*D);_e=I-6.6*al(Ve),ze=6.6*ri(Ve),pe=.6+1.04*D,Fe=I+.16,Ne=-.68+.57*D,Pe=.65,ce=31.3,Ae=-.025*(1-D)}}let $=(Ve,Xe,Je,He,nt)=>{Ve.s=Xe,Ve.x=Je,Ve.brake=nt,Ve.speed=He,Ve.steer=S(Xe).k*12,Ve.yaw=-Ve.steer*.044};$(r,I,Y,J,Q),$(o,H,Z,be,te),g(d,_e,ze,pe),g(p,Fe,Ne,Pe),n.race(s,0,0,!1,0,(Ve,Xe)=>{h.visible=he;for(let _ of n.set.chunks)_.group.visible=_.start-216<_e&&_.start+312>_e;let Je=ll(p.x-d.x,d.z-p.z);f=X?Je:f+ll(ri(Je-f),al(Je-f)),Ve.position.copy(d),Ve.lookAt(p);let He=J/110*.0027;Ve.rotateZ(Ae+He*ri(29*B)),Ve.rotateX(He*.37*ri(23*B)),Ve.fov=2*ll(Math.tan(ce*ds/360)*zs(1,1.9/Ve.aspect),1)*180/ds,Ve.updateProjectionMatrix();let nt=ll(p.y-d.y,wy(p.x-d.x,p.z-d.z));Xe(f,Ve.aspect,Ve.fov,nt*.79);let oe=a.background;oe.repeat.y=sa(1,oe.repeat.y),oe.offset.y=zs(0,sa(1-oe.repeat.y,.5-oe.repeat.y*.5+nt*.79)),C(l,I),C(h,H);let b=1+.15*ri(B*18);u(l,0,Ve,t.day,Q,b),u(h,1,Ve,t.day,te,b),c(l,0,B,n.r.domElement.height,+!!t.rain,J,fe),c(h,1,B,n.r.domElement.height,+!!t.rain,be,fe)}),v=R,m=B}return{draw:U,dispose(){M||(c.dispose(),n.scene===a&&n.clear(),M=!0)}}}function S1(){let e=2*Math.PI,{sin:t,exp:i,min:s,max:r,abs:o}=Math,a=new Map,l,h,u,c=!1,d=705041,p=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,g=()=>2*p()-1;function v(L,T,D=!1){let B=l.createBuffer(D?2:1,Math.round(L*24e3),24e3);for(let X=0;X<B.numberOfChannels;X++){let I=B.getChannelData(X);T(I,X);let Y=0,H=0,Z=.01;for(let J=0;J<I.length;J++)H=I[J]-Y+.992*H,Y=I[J],I[J]=H*s(1,J/14,(I.length-J-1)/92),Z=r(Z,o(I[J]));for(let J=0;J<I.length;J++)I[J]/=Z}return B}function m(L,T,D,B,X,I=0,Y=0){let H=D*e/24e3,Z=i(-1/(24e3*X)),J=Math.floor(T*24e3),be=s(L.length,J+Math.ceil(X*24e3*6));if(I){let ce=0,Ae=I*e/24e3;for(let Q=J;Q<be;Q++)ce+=H+Ae,Ae*=.996,L[Q]+=B*t(ce),B*=Z}else{let ce=2*Z*Math.cos(H),Ae=Z*Z,Q=i(-1/(24e3*r(1e-4,Y))),te=B*t(H),fe=0,he=Y?1:0;for(let _e=J;_e<be;_e++){L[_e]+=te*(1-he);let ze=ce*te-Ae*fe;fe=te,te=ze,he*=Q}}}function f(L,T,D,B,X=.8,I=.001){let Y=Math.floor(T*24e3),H=s(L.length,Y+Math.ceil(B*24e3*6)),Z=i(-1/(24e3*B)),J=1/(I*24e3),be=0,ce=0;for(let Ae=Y;Ae<H;Ae++)be+=X*(g()-be),ce+=X*.15*(be-ce),L[Ae]+=(be-ce)*D*s(1,(Ae-Y)*J),D*=Z}function M(L,T,D,B){f(L,T,.95*D,.012,.72),m(L,T,B,.38*D,.023,B*.28),m(L,T,B*2.48,.17*D,.012)}function S(L,T,D){f(L,T,D,.018,.59),f(L,T+.004,D*.53,.032,.23),m(L,T+.002,172,D*.18,.021,152)}let y={hum:()=>v(1.2,L=>{let T=0;for(let D=0;D<L.length;D++){let B=e*50*D/24e3;T+=.035*(g()-T),L[D]=.36*t(B)+.25*t(2*B)+.13*t(4*B)+T*.72+(.026*t(13*B)+.015*t(42*B)+g()*.036)*(.5+.44*t(2*B))}}),spanner:()=>v(1.3,L=>{for(let[T,D]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){M(L,T,D,347);for(let[B,X]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])m(L,T,B,D*X,.086+.057*p())}f(L,.25,.25,.13,.41,.04)}),keys:()=>v(.94,L=>{for(let[T,D]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let B=.96+p()*.16;f(L,T,D*.5,.009),m(L,T,875*B,D*.17,.02);for(let X of[2130,3284,4705,6623,7551])m(L,T,X*B,.165*D,.032+p()*.055)}f(L,.09,.12,.16,.38,.04),M(L,.31,.31,310)}),shutter:()=>v(1.87,L=>{let T=0;for(let D=0;D<1.22;D+=.037+p()*.021+.02*i(-D*3)){let B=(.64+.2*g())*(1-.2*t(D*9));f(L,D,B*.66,.028,.46),m(L,D,158+11*g(),.24*B,.065),m(L,D+.01,812+103*g(),.12*B,.04),m(L,D+.009,393+18*g(),.115*B,.075),T++%3===0&&M(L,D,.5*B,410)}for(let[D,B]of[[1.226,1],[1.292,.36],[1.348,.18]])f(L,D,B*.81,.055),m(L,D,77,B*.84,.106,70),m(L,D,316,B*.38,.17),m(L,D,1047,B*.21,.09)}),starter:()=>v(.89,L=>{M(L,0,.83,285),M(L,.058,.37,987);let T=0;for(let D=1800;D<16400;D++){let B=(D-1800)/14600,X=t(e*(4*B+1.38*B*B));T+=(.046+.032*X+.043*B)*s(1,12*B),L[D]+=(.17*t(T)+.064*t(T*4)+.04*t(T*6.4)+g()*.091)*(.65+.34*X)*s(1,B*20,(1-B)*12)}for(let D of[.57,.65,.708])m(L,D,59,.42,.055,138);f(L,.64,.52,.066,.22)}),engine:()=>v(1,L=>{for(let T=0;T<180;T++){let D=Math.round((T+.04*g())*24e3/180),B=[1,.92,.87,1,.83,.93][T%6]*(1+.1*g());for(let X=0;X<236;X++){let I=X*180/24e3;L[(D+X+L.length)%L.length]+=B*(.72*t(I*5.57)+.47*t(I*12.31)+.31*t(I*21)+g()*.36)*i(-I*3.52)}}for(let T=0;T<L.length;T++){let D=e*180*T/24e3;L[T]=Math.tanh(2*L[T]+.63*t(D)+.24*t(D*.5)+.21*t(2*D)+.13*t(3*D+.3*t(D/6))+.081*t(4*D)+.052*t(9*D))}}),phone:()=>v(1.06,L=>{for(let T of[.025,.449]){let D=Math.floor(T*24e3),B=0;for(let X=0;X<8800;X++){let I=X/24e3,Y=s(1,I*29,r(0,(.365-I)*10));B+=e/24e3*(116+29*Y+4*t(46*I)),L[X+D]+=Y*(.54*t(B)+.25*t(B*2)+.14*t(B*3.03)+r(0,t(B*2)-.46)*(.29+g()*.51))}M(L,T,.25,211)}}),tape:()=>v(1,L=>{f(L,0,.45,.117,.27,.036);for(let[T,D,B]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])M(L,T,D,B);m(L,.41,203,.25,.051,226);for(let T=0;T<12;T++)m(L,.482+.04*T,852+g()*23,.031,.02)}),radio:()=>v(.69,L=>{M(L,0,.86,510);let T=0,D=0;for(let B=0;B<L.length;B++){let X=B/24e3,I=s(1,X*170)*(i(-X*7)+.46*i(-o(X-.309)*27));T+=.73*(g()-T),D+=.27*(T-D),L[B]+=I*(T-D+.081*t(11231*X+.9*T))}M(L,.383,.47,673)}),gloves:()=>v(.74,L=>{f(L,.01,.43,.073,.29,.05),S(L,.123,.9),S(L,.162,.61),m(L,.119,88,.37,.057,80),m(L,.124,314,.17,.045),f(L,.195,.24,.108,.25,.069)}),click:()=>v(.23,L=>{M(L,0,1,1180),M(L,.044,.71,476),m(L,.001,235,.28,.036,73)}),camera:()=>v(.56,L=>{for(let[T,D,B]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])M(L,T,D,B);f(L,.039,.55,.026,.66),f(L,.134,.22,.076,.32),m(L,.114,1159,.034,.066,-215)}),rain:()=>v(2.18,(L,T)=>{let D=0,B=0;for(let I=0;I<L.length;I++)D+=.088*(g()-D),B+=.29*(g()-B),L[I]=.31*D+.18*B+.056*g();let X=Array.from({length:7},(I,Y)=>{let H=new Float32Array(2200);return f(H,0,1,.015,.6),m(H,0,1300+350*Y,.42,.026,580),m(H,0,[393,502][T],.47,.041,40),H});for(let I=0;I<93;I++){let Y=X[I%7],H=.23*p()**1.5,Z=Math.floor(p()*(L.length-Y.length));for(let J=0;J<Y.length;J++)L[Z+J]+=H*Y[J]}},!0),crowd:()=>v(2.41,(L,T)=>{let D=0,B=0,X=0;for(let Y=0;Y<L.length;Y++){let H=Y/24e3;D+=.3*(g()-D),B+=.14*(D-B),X+=.07*(B-X),L[Y]+=(.44*(B-X)+.13*D)*(.94+.21*t(H*5.1+T))}let I=Array.from({length:5},()=>{let Y=new Float32Array(2520);return S(Y,0,1),S(Y,.008+.01*p(),.47),Y});for(let Y=0;Y<51;Y++){let H=I[Y%5],Z=.21+.37*p(),J=Math.floor(p()*(L.length-H.length));for(let be=0;be<H.length;be++)L[J+be]+=Z*H[be]}for(let Y=0;Y<8;Y++){let H=0,Z=Math.floor(p()*1.67*24e3),J=218+p()*178,be=11800+Math.floor(p()*5e3);for(let ce=0;ce<be;ce+=3){let Ae=ce/be,Q=4*Ae*(1-Ae);H+=3*e*J/24e3*(.86+.34*Q+.022*t(31*Ae+Y));let te=t(H),fe=Math.cos(H),he=.032*Q*(te+.76*te*fe+.24*(3*te-4*te*te*te)+.48*g());L[ce+Z]+=he,L[ce+Z+1]+=he,L[ce+Z+2]+=he}}},!0),impact:()=>v(1.68,L=>{for(let D=0;D<3250;D++)L[D]=g()*.2*(D/3250)**3;let T=.136;m(L,T,51,.83,.302,149),m(L,T,104,.42,.161,52),m(L,T+.005,146,.19,.31,12),f(L,T,.84,.16,.36),f(L,T+.025,.45,.21,.054),f(L,T+.109,.16,.086,.27),m(L,T+.04,890,.046,.27,-110)}),end:()=>v(3.9,(L,T)=>{[38,57,62,65,69,76,74].forEach((B,X)=>{let I=[.03,.076,.11,.21,.37,.61,.99][X],Y=440*2**((B-69)/12)*(T?.9992:1.0008),H=[.33,.16,.18,.12,.18,.095,.19][X];for(let[Z,J]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])m(L,I,Y*Z,H*J,1/(X<2?1.34:1.03),0,.021)})},!0),noise:()=>v(1.18,L=>{for(let T=0;T<L.length;T++)L[T]=g()})};function N(L){return a.has(L)||a.set(L,y[L]()),a.get(L)}function F(){let L=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function T(){!l||!c||!L.length||(N(L.shift()),L.length&&window.requestIdleCallback(T,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(T,{timeout:500})}function C(){let L=window.AudioContext||window.webkitAudioContext;L&&(l=new L({latencyHint:"interactive"}),h=l.createGain(),h.gain.value=.85,h.connect(l.destination),F())}function U(L){if(c=!!L,!c){R();return}try{l||C(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{c=!1}}function R(){if(!u)return;let L=l.currentTime;u.cut.gain.setTargetAtTime(0,L,.012);for(let T of u.voices)try{T.stop(L+.072)}catch{}u=null}function P(L,T=2.5){if(!c||!l||document.hidden)return;R();let D=l,B=r(.1,s(20,Number(T)||2.5)),X={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(X,L)&&!Object.hasOwn(y,L))return;for(let te of X[L]||[L])N(te);let I=D.createGain(),Y=D.createGain(),H=D.createGain(),Z=new Set;u={cut:I,voices:Z},I.connect(h),Y.connect(I);let J=D.currentTime+.004;Y.gain.setValueAtTime(1,J),Y.gain.setValueAtTime(1,J+B-s(.115,B*.4)),Y.gain.linearRampToValueAtTime(0,J+B);let be=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(L);if(be)for(let[te,fe,he]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let _e=D.createDelay(.25),ze=D.createGain();if(_e.delayTime.value=te,ze.gain.value=fe,H.connect(_e),_e.connect(ze),D.createStereoPanner){let pe=D.createStereoPanner();pe.pan.value=he,ze.connect(pe),pe.connect(Y)}else ze.connect(Y)}function ce(te,fe,he=J){if(typeof fe=="number"){te.value=fe;return}fe.forEach(([_e,ze],pe)=>pe?te.linearRampToValueAtTime(ze,he+_e):te.setValueAtTime(ze,he+_e))}function Ae(te,fe,he=0,_e=1,ze=0,pe=!1,Fe=null){if(he>=B)return;let Ne=D.createBufferSource(),Pe=D.createGain(),$=J+he;Ne.buffer=N(te),Ne.loop=pe,ce(Ne.playbackRate,_e,$),ce(Pe.gain,fe,$),Ne.connect(Pe);let Ve=Pe;if(Fe){let Xe=D.createBiquadFilter();Xe.type=Fe[0],Xe.Q.value=Fe[2]||.7,ce(Xe.frequency,Fe[1],$),Ve.connect(Xe),Ve=Xe}if(ze!==0&&D.createStereoPanner){let Xe=D.createStereoPanner();ce(Xe.pan,ze,$),Ve.connect(Xe),Ve=Xe}Ve.connect(Y),be&&Ve.connect(H),Z.add(Ne),Ne.onended=()=>Z.delete(Ne),Ne.start($,pe?p()*Ne.buffer.duration:0),Ne.stop(J+B+.01)}let Q=(te,fe=.2)=>[[0,0],[s(B*.18,fe),te],[B*.86,te],[B,0]];switch(L){case"garage":Ae("hum",Q(.042),0,1,0,!0),Ae("spanner",.31,s(.37,B*.22),.96,-.37);break;case"keys":Ae("keys",.308,.01,1,.14);break;case"shutter":Ae("shutter",.39,0,r(.94,1.52/B),.15);break;case"ignition":{let te=s(1,B/1.96),fe=.581*te;Ae("starter",.29,0,1/te,-.14),Ae("engine",[[0,0],[.09*te,.22],[.51*te,.21],[1.03*te,.135],[1.39*te,.11]],fe,[[0,.22],[.15*te,.59],[.44*te,1.1],[.98*te,.51],[1.42*te,.31]],.08,!0,["lowpass",[[0,610],[.48*te,2e3],[1.21*te,634]]]),Ae("noise",[[0,0],[.33*te,.121],[.69*te,.06],[1.2*te,0]],fe,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let te=pe=>pe.map(([Fe,Ne])=>[Fe*B,Ne]),fe=te([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),he=te([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),_e=te([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),ze=te([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);Ae("engine",ze,0,he,fe,!0,["lowpass",te([[0,450],[.5,3590],[.68,1260],[1,410]])]),Ae("noise",_e,0,1,fe,!0,["bandpass",1263,1.3]),Ae("noise",_e,0,.7,fe,!0,["lowpass",212]);break}case"duel":{for(let[te,fe,he]of[[-.55,.39,1],[.58,.64,.89]]){let _e=fe*B,ze=[[0,1.19*he],[_e,1.83*he],[_e+B*.054,1.214*he],[B,1.74*he]],pe=[[0,.035],[_e*.61,.139],[_e,.164],[_e+.016*B,.046],[_e+.085*B,.136],[B,.114]];Ae("engine",pe,0,ze,[[0,te],[B*.55,.52*te],[B,te]],!0,["lowpass",[[0,885],[_e,2006],[B,1737]]]),Ae("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],_e,1,te,!0,["bandpass",1270,1.23])}Ae("noise",Q(.145),0,1,0,!0,["lowpass",320]);break}case"phone":Ae("phone",.211,.02,.96,-.1);break;case"tape":Ae("tape",.267,.01,1,.15),Ae("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":Ae("radio",.262,.008,1,-.14);break;case"rain":Ae("rain",Q(.161),0,1,0,!0);break;case"gloves":Ae("gloves",.348,.01,.934,.22);break;case"camera":Ae("camera",.31,.01,1,.04);break;case"click":Ae("click",.31,.01,.89,.13);break;case"crowd":Ae("crowd",Q(.237),0,.97,0,!0),Ae("camera",.241,.09,.97,-.58),Ae("camera",.18,.55,1.14,.48),Ae("camera",.124,1.68,1.04,-.45);break;case"end":Ae("end",.242,.014);break;case"impact":Ae("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&R()}),{enable:U,cue:P,stop:R}}var Ui=n=>document.getElementById(n),Gs=S1();function Jh(n){Gs.enable(n)}var bd=new Map;function Zh(n){if(!bd.has(n)){let e=new Image;e.src=ART[n],bd.set(n,e.decode().catch(()=>null))}return bd.get(n)}var Cy=["duel","pass","sweep","launch","park","home"],w1={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},Md=n=>("0"+n).slice(-2),Sd=(n,e)=>'<span class="persona"><i></i>'+n+"</span><strong>"+e+"</strong>",Vs=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',pr={key:Vs("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:Vs("M6 3l14 9-14 9z"),flip:Vs("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:Vs("M20 12H4m6-7-7 7 7 7"),pause:Vs("M8 5v14m8-14v14"),skip:Vs("M5 5l10 7-10 7zm14 0v14"),again:Vs("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:Vs("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:Vs("M3 12l6 6L21 5")},jr=(n,e,t,i="")=>'<button class="'+i+'" data-film="'+n+'" aria-label="'+t+'">'+e+"</button>";function Ry(n){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(n)?"amber":"cool"}function Iy(n){return[2,4,17,24,29].includes(n)?"ting":[1,14,18,27,28].includes(n)?"cheung":"both"}function Py(n){return[2,4,17,18,1,14,24,27,28,29,15].includes(n)}function T1(n,e,t){return Array.isArray(n)?T1(n[e]||n[2]||"",e,t):typeof n=="object"?t[n.k]===1?n.b:n.a:n||""}var A1=n=>n.replace(/[，。！？、]/g,"").length,Ly=(n,e)=>n.sec||Math.max(2.2,Math.min(5.8,1.02+A1(e)*.175)),Dy=Array.from({length:120},(n,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function wd(n){let e=n.pre.concat(n.post,n.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(n.day?2:n.route===1?1:0)]))Zh(t)}function E1({ch:n,chapter:e,part:t,watch:i,choices:s,outcome:r,done:o,exit:a,getView:l}){let h=i&&t==="pre"?[...n.pre,...n.raceShots]:n[t],u=Ui("app"),c=Ui("fx"),d=c.getContext("2d"),p=Md(e);c.style.zIndex="2";let g=-1,v=-1,m=0,f=null,M=1,S=!1,y=!1,N=!1,F=null,C=0,U=!0,R=0,P=null,L=!1,T,D,B=null,X=0,I="",Y=!1,H=Array.from({length:43},(re,ue)=>'<b style="--k:'+ue+";--v:"+(16+Math.round(Math.abs(Math.cos(ue*9.21)+.82*Math.sin(ue*4.53))*38))+'%"></b>').join("");u.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+jr("back",pr.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+p+'</span><span class="reelTitle">'+n.title+"</span></div><div>"+jr("skip","\u7565\u904E"+pr.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+jr("prev",pr.again,"\u4E0A\u4E00\u93E1")+jr("pause",pr.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(i?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+jr("next",pr.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+n.title+"</span></div></div>";let Z=Ui("film"),J=Ui("stock"),be=Ui("handles"),ce=Ui("subtitle"),Ae=Ui("onAir"),Q=Ui("cineNote"),te=Ui("cutFx"),fe=Ui("elapsed"),he=Z.querySelector("[data-film=pause]"),_e=()=>{R=0,Z.classList.remove("quiet")},ze=()=>Z.classList.add("quiet");function pe(re){y=re,_e(),Z.classList.toggle("paused",y),he.innerHTML=pr[y?"play":"pause"],he.setAttribute("aria-label",y?"\u7E7C\u7E8C":"\u66AB\u505C"),P&&(re?P.pause():P.play().catch(()=>{})),re?Gs.stop():f?.fx&&!S&&Gs.cue(f.fx,Math.max(.1,M-m))}function Fe(){N||(N=!0,P?.pause(),P=null,C++,Gs.stop(),c.style.zIndex="",d.clearRect(0,0,c.width,c.height),F?.dispose(),F=null,u.removeEventListener("click",oe),u.removeEventListener("pointermove",Ve),window.removeEventListener("keydown",b,!0),document.removeEventListener("visibilitychange",$))}function Ne(){N||(Fe(),o())}function Pe(){Fe(),a()}function $(){document.hidden&&!N&&!y&&pe(!0)}function Ve(re){re.pointerType==="mouse"&&_e()}function Xe(re){let ue=Iy(re);return'<div class="still '+Ry(re)+" "+ue+'" style="background-image:url('+ART["frame"+re]+')"></div>'}function Je(){let re=T.image;if(J.innerHTML=Y?"":re==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+p+"</span><strong>"+T.label+"</strong><em>"+T.at+"</em></div>":Xe(typeof re=="number"?re:w1[re]),L){let Ge=document.createElement("video");P=Ge,Ge.muted=!0,Ge.playsInline=!0,Ge.preload="auto",Ge.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",Ge.onplaying=()=>Ge.style.visibility="visible",Ge.src="./assets/duel.mp4",J.appendChild(Ge),y||Ge.play().catch(()=>{P===Ge&&(Ge.remove(),P=null)})}T.split&&(J.innerHTML='<div class="phonePair">'+Xe(1)+Xe(2)+"</div>"),Ui("view").style.display=Y?"block":"none",Z.classList.toggle("has3d",Y),Z.classList.toggle("withSignal",!!T.signal),Z.classList.toggle("callShot",!!T.call),Z.classList.toggle("interact",S),Z.classList.toggle("exitShot",!!T.last),Z.classList.toggle("wideshot",Py(re));let ue="";T.stamp&&(ue+='<div class="stamp"><i></i>'+T.stamp+"</div>"),T.signal&&(ue+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+H+"</div></div>"),T.split&&(ue+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),T.call&&(ue+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+T.call+"</b></span></div>"),T.slip&&(ue+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),T.last&&(ue+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),Q.innerHTML=ue,ce.innerHTML=D?Sd(T.who,D):"",ce.className=(T.who==="\u963F\u5A77"?"jade":T.who==="\u963F\u7FD4"?"fire":"warm")+(D.length>25?" long":""),be.innerHTML="",T.options&&(be.innerHTML='<div class="answerZone"><span class="chooseTitle">'+T.prompt+'</span><div class="answers">'+T.options.map((Ge,Te)=>jr("pick"+Te,"<b>0"+(Te+1)+"</b>"+Ge,Ge,"answer")).join("")+"</div></div>"),T.action&&(be.innerHTML='<div class="objectCue" style="left:'+T.at[0]+"%;top:"+T.at[1]+'%">'+jr("touch","<span>"+pr[T.action]+"</span><b>"+T.label+"</b>",T.label,"useObj")+"</div>"),!S&&i&&T.options&&(be.innerHTML="",ce.className="fire",ce.innerHTML=Sd("\u963F\u7FD4",T.options[s[T.id]||0])),!S&&i&&T.action&&(be.innerHTML="");let ge=T.flash?"blink":T.slip?"flash":re==="slate"?"black":T.last?"low":"";te.innerHTML=ge?'<div class="'+ge+'"></div>':"",!y&&T.fx?Gs.cue(T.fx,M):!y&&T.weather&&Gs.cue("rain",S?6:M),Ui("shotId").textContent=Md(g+1)+" / "+Md(h.length),fe.style.width=g/h.length*100+"%",Ae.hidden=!0,!y&&i&&(T.options||T.action)&&Gs.cue(T.action==="play"?"tape":T.action==="key"?"keys":"click",M)}async function He(re){if(N)return;if(re>=h.length){Ne();return}let ue=++C;if(P?.pause(),P=null,L=!1,re=Math.max(0,re),v=g,g=re,f=h[re],T=f,D=T1(T.words,r,s),m=0,U=!0,Y=!1,X=0,B=null,S=!!(T.options||T.action)&&!i,i&&T.options&&s[T.id]===void 0&&(s[T.id]=0),M=Ly(T,T.options?T.options[s[T.id]||0]:D),Cy.includes(T.image)){if(!F){re===0&&(Ae.hidden=!1);let ge=l();if(ge)try{if(F=ge.lite?ge.film(n):M1(ge,n),ge.canvas.style.display="none",ge.texturesReady&&await ge.texturesReady(),ue!==C||N)return}catch(Ge){console.warn("3D scene fallback",Ge),F?.dispose(),F=null}}if(ue!==C||N)return;if(L=!!F&&e===0&&g===0&&T.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),F)try{F.draw(T.image,0,0)}catch{F.dispose(),F=null}Y=!!F}T.split&&await Promise.all([Zh("frame1"),Zh("frame2")]),!Y&&T.image!=="slate"&&await Zh("frame"+(typeof T.image=="number"?T.image:w1[T.image])),!(ue!==C||N)&&(!y&&g!==0&&!S&&R>2.45&&ze(),S&&_e(),d.clearRect(0,0,c.width,c.height),Je(),U=!1)}function nt(re){if(!(!S||y||U)){if(_e(),S=!1,Z.classList.remove("interact"),T.options)s[T.id]=re,B=re,ce.innerHTML=Sd("\u963F\u7FD4",T.options[re]),ce.className="fire",be.innerHTML="",Gs.cue("click",.38),X=Math.max(1.14,A1(T.options[re])*.152);else{let ue=T.action==="flip";I=T.action,Gs.cue(ue?"tape":T.action==="key"?"keys":"click",.9),be.innerHTML='<div class="confirmed">'+pr.tick+"</div>",te.innerHTML='<div class="'+(ue?"splice":"blink")+'"></div>',X=ue?.74:.45}m=0,M=X}}function oe(re){if(N)return;let ue=re.target.closest("[data-film]")?.dataset.film;if(ue&&(re.preventDefault(),re.stopPropagation()),ue==="skip"){Ne();return}if(ue==="back"){Pe();return}if(ue==="pause"){pe(!y);return}if(ue==="prev"&&!U){_e(),He(g-1);return}if(!U){if(S&&y&&ue&&pe(!1),S&&ue?.startsWith("pick")){nt(Number(ue.slice(-1)));return}if(S&&ue==="touch"){nt(0);return}if(S){_e(),y&&pe(!1);return}if(ue==="next"){He(g+1);return}if(y||Z.classList.contains("quiet")){y?pe(!1):_e();return}!ue&&re.target.closest("#transport")||He(g+1)}}function b(re){if(re.repeat||N)return;let ue=re.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(ue)){if(re.stopImmediatePropagation(),re.preventDefault(),ue==="Escape"){Pe();return}if(ue==="Space"||ue==="KeyP"){pe(!y);return}if(!U){if(ue==="ArrowLeft"){He(g-1);return}if(y){pe(!1);return}if(S){(ue==="Digit1"||ue==="Digit2"||ue==="Enter")&&nt(ue==="Digit2"||ue==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}U||He(g+1)}}}function _(re){let ue=c.width,ge=c.height;d.clearRect(0,0,ue,ge),d.strokeStyle="rgba(245,229,201,.22)",d.lineWidth=.9,d.beginPath();for(let[Ge,Te,Oe]of Dy){let Ke=(Te+re*(8e-4+Oe*77e-5))%1*ge,De=(Ge+.05*(1-Ke/ge))%1*ue;d.moveTo(De,Ke),d.lineTo(De-ue*.002,Ke+(.014+Oe*.029)*ge)}d.stroke()}function ee(re,ue){N||U||y||(R+=re,R>2.45&&!S&&ze(),Y&&(!P||P.readyState<2)&&F.draw(T.image,m,Math.min(1,m/M)),T.weather&&_(ue),!S&&(m+=re,P&&P.currentTime>0&&(m=Math.max(m,P.currentTime)),fe.style.width=100*(g+Math.min(1,m/M))/h.length+"%",m>=M&&He(g+1)))}return u.addEventListener("click",oe),u.addEventListener("pointermove",Ve),window.addEventListener("keydown",b,!0),document.addEventListener("visibilitychange",$),wd(n),He(0),{tick:ee,dispose:Fe,back:Pe,pause:()=>pe(!0),skip:Ne}}function C1(n,e={}){let t=new bn,i=new bn;t.add(i),t.userData.shell=i;let{cos:s,sin:r,PI:o,abs:a,max:l,min:h,pow:u}=Math,c=2*o,d=(b,_,ee)=>b+(_-b)*ee,p=[0,1,6,8,9].includes(n),g=[4,5].includes(n),v=[1,6,8].includes(n),m=[2,3,5,7,9].includes(n),f=790549,M=395277,S=1514274,y=4870236,N=11647166,F=fo(e),C=F?.accent??[14366006,16750901,12784178,15705889,5608677,14335640,16413464,4752099,5429967,14099228][n],U=F?.trim??[7937316,3752012,4542817,3816517,3755624,7884857,8140578,2702948,2248273,7873844][n],R=F?.seat??[2566452,2237740,3160137,3356479,3160904,5783089,2631723,2633789,2370098,3093817][n],P=["T24","T24  S","R32","K16","S30","H16","V13","X20","M20","F18"][n],L=n===1||n===6||n===0?10032927:3224891,T=new Map;function D(b){return T.has(b)||T.set(b,new Ut(b).toArray()),T.get(b)}let B=document.createElement("canvas");B.width=B.height=512;let X=B.getContext("2d");X.fillStyle="#fff",X.fillRect(0,0,512,512);for(let b=3;b<254;b+=8)for(let _=2+(b%16<8?0:4);_<256;_+=8)X.fillStyle="#757575",X.fillRect(_,b,2,2),X.fillStyle="#c1c1c1",X.fillRect(_,b+2,2,1);for(let b=0;b<512;b+=12)X.fillStyle="#383838",X.fillRect(b,273,12,27),X.fillStyle="#fff",X.fillRect(b+2,275,8,23);X.fillStyle="#"+R.toString(16).padStart(6,"0"),X.fillRect(0,338,512,174),X.fillStyle="#ece9dd",X.font="italic 900 95px Arial,sans-serif",X.textAlign="center",X.fillText(P,256,445),X.fillStyle="#"+C.toString(16).padStart(6,"0");for(let b=0;b<3;b++){let _=173+b*54;X.beginPath(),X.moveTo(_,460),X.lineTo(_+41,460),X.lineTo(_+34,472),X.lineTo(_-7,472),X.fill()}let I=2279,Y=X.createImageData(232,248);for(let b=0;b<Y.data.length;b+=4){I=Math.imul(I,1664525)+1013904223>>>0;let _=220+(I>>>27);Y.data.set([_,_,_,255],b)}X.putImageData(Y,269,4);let H=new ci(B);H.colorSpace=$t,H.anisotropy=4;let Z=new Or({vertexColors:!0,map:H,side:En,shininess:17,specular:1316378}),J=[],be=[],ce=[],Ae=[];function Q(b){let _=new Zt;_.setAttribute("position",new Rt(J,3)),_.setAttribute("color",new Rt(be,3)),_.setAttribute("uv",new Rt(ce,2)),_.setIndex(Ae),_.computeVertexNormals(),b.add(new kt(_,Z)),J=[],be=[],ce=[],Ae=[]}let te=[465,315,0,0],fe=[273,10,219,235],he=[5,5,245,245],_e=[2,276,508,20],ze=[507,342,-502,167];function pe(b,_,ee,re,ue=te,ge=null){let Ge=J.length/3;for(let Te=0;Te<=_;Te++)for(let Oe=0;Oe<=b;Oe++){let Ke=Oe/b,De=Te/_;J.push(...ee(Ke,De,Oe,Te));let Ze=D(re),Qe=ge?ge(Ke,De):1;if(be.push(Ze[0]*Qe,Ze[1]*Qe,Ze[2]*Qe),ce.push((ue[0]+ue[2]*Ke)/512,1-(ue[1]+ue[3]*(1-De))/512),Oe&&Te){let je=Ge+Te*(b+1)+Oe;Ae.push(je-b-2,je-b-1,je,je,je-1,je-b-2)}}}let Fe=(b,_,ee)=>[d(b[0],_[0],ee),d(b[1],_[1],ee),d(b[2],_[2],ee)];function Ne(b,_,ee,re,ue,ge){pe(1,1,(Ge,Te)=>Fe(Fe(b,_,Ge),Fe(re,ee,Ge),Te),ue,ge)}function Pe(b,_,ee,re,ue,ge,Ge){let Te=b-re/2,Oe=b+re/2,Ke=_-ue/2,De=_+ue/2,Ze=ee-ge/2,Qe=ee+ge/2;for(let je of[Te,Oe])Ne([je,Ke,Ze],[je,De,Ze],[je,De,Qe],[je,Ke,Qe],Ge);for(let je of[Ke,De])Ne([Te,je,Ze],[Oe,je,Ze],[Oe,je,Qe],[Te,je,Qe],Ge);for(let je of[Ze,Qe])Ne([Te,Ke,je],[Oe,Ke,je],[Oe,De,je],[Te,De,je],Ge)}function $(b,_,ee,re,ue=8){let ge=new ve(..._).sub(new ve(...b)).normalize(),Ge=ge.clone().cross(a(ge.x)>.8?new ve(0,1,0):new ve(1,0,0)).normalize(),Te=ge.clone().cross(Ge);pe(ue,1,(Oe,Ke)=>{let De=Fe(b,_,Ke);return new ve(...De).addScaledVector(Ge,ee*s(c*Oe)).addScaledVector(Te,ee*r(c*Oe)).toArray()},re)}let Ve=b=>Math.sign(b)*u(a(b),.59);function Xe(b,_,ee=16){pe(ee,b.length-1,(re,ue,ge,Ge)=>{let[Te,Oe,Ke,De,Ze]=b[Ge];return[Te+De*Ve(r(c*re)),Oe,Ke+Ze*Ve(s(c*re))]},_,fe,(re,ue)=>.67+.41*r(ue*o))}function Je(b,_,ee,re,ue,ge,Ge,Te=20){pe(Te,3,(Oe,Ke,De,Ze)=>[b+re*ue*[0,.73,1,1][Ze],_+ge*[.9,1,.94,.001][Ze]*s(c*Oe),ee+ge*[.9,1,.94,.001][Ze]*r(c*Oe)],Ge)}function He(b){let _=b*.365,ee=g?-.012:0;Pe(_,.308,.117,.351,.159,.535,f);for(let Te of[-1,1])Pe(_+Te*.139,.238,.125,.037,.06,.604,y);Pe(_,.223,-.372,.491,.009,.503,S);for(let Te of[-1,1])Pe(_+Te*.236,.229,-.373,.003,.002,.461,U);for(let Te=0;Te<6;Te++)Pe(_,.23,-.51+.033*Te,.294,.003,.012,f);Xe([[_,.358,.117,.193,.232],[_,.405,.123,.219,.267],[_,.452,.12,.221,.25],[_,.465,.115,.198,.23],[_,.466,.115,0,0]],S);for(let Te=0;Te<4;Te++)pe(6,4,(Oe,Ke)=>[_+(Oe-.5)*.287,.481+.014*r(Ke*o)+.02*(2*Oe-1)**2,-.124+.123*Te+Ke*.12],R,he);function re(Te,Oe,Ke=0){let De=(Oe-.438)/.457;return[_+Te*(.142+.012*De),Oe,.37+.119*De-.032*r(o*De)+.018*Te*Te+Ke]}let ue=g?6:p?3:4;for(let Te=0;Te<ue;Te++)pe(10,6,(Oe,Ke)=>re(Oe*2-1,.438+.457*(Te+Ke*.978)/ue,-.014*r(o*Ke)),Te===ue-1&&(p||F)?U:R,he,(Oe,Ke)=>(.78+r(o*Oe)*.22)*(.64+.36*r(o*Ke)**.4));Xe([[_,.415,.42,.169,.066],[_,.68,.486,.186,.07],[_,.857,.553,.19,.063],[_,.893,.555,.179,.058],[_,.897,.555,0,0]],f);for(let Te of[-1,1]){let Oe=_+Te*.17;Xe([[Oe,.427,.113,.046,.225],[Oe,.481,.108,.058,.241],[Oe,.53,.139,.05,.199],[Oe,.565,.222,.047,.13],[Oe,.591,.262,.021,.088],[Oe,.6,.271,0,0]],p||F?U:R);let Ke=[[.436,.164,.377,.052,.085],[.574,.172,.357,.06,.111],[.676,.178,.369,.054,.105],[.777,.176,.436,.046,.072],[.819,.178,.445,.052,.067],[.895,.18,.469,.06,.072],[.932,.173,.49,.051,.066],[.974,.148,.51,.048,.063],[1.01,.12,.516,.038,.055],[1.021,.11,.517,.028,.032]];Xe(Ke.map(([Ze,Qe,je,O,le])=>[_+Te*Qe,Ze,je,O,le]),p||F?U:R,18),pe(Ke.length-1,1,(Ze,Qe,je)=>{let[O,le,me,Se,W]=Ke[je];return[_+Te*(le+(Qe-.5)*.004),O,me-W-.0012]},C,_e),pe(Ke.length-1,1,(Ze,Qe,je)=>{let[O,le,me,Se,W]=Ke[je];return[_+Te*(le+Se+.001),O,me-W*.16+(Qe-.5)*.004]},p?C:y,_e),pe(15,1,(Ze,Qe)=>re(Te*(.76+.022*Qe),.451+Ze*.43,-.016),C,_e);let De=_+Te*.199;Je(De,.44,.332,Te,.021,.041,f),Je(De+Te*.017,.44,.332,Te,.009,.025,y,12),Je(De+Te*.025,.44,.332,Te,.003,.021,f,12);for(let Ze=0;Ze<3;Ze++)Pe(De+Te*.029,.44,.323+.009*Ze,.003,.018,.003,y);if(Te!==b){Pe(_+Te*.212,.609,.352,.004,.033,.061,f);for(let Ze=0;Ze<3;Ze++)Pe(_+Te*.215,.611,.343+.008*Ze,.004,.015,.004,Ze===2?y:C)}}if(g){Pe(_,.914,.55,.351,.067,.127,R);for(let Te of[-1,1])$([_+Te*.069,.94,.533],[_+Te*.069,1.02,.533],.008,N)}else{for(let Te of[-1,1]){let Oe=(De,Ze,Qe)=>{let je=Ve(s(c*De)),O=Ve(r(c*De));return[_+Te*(.063+je*(.034+Ze)),.934+ee+O*(.019+Ze*.54)+je*.003,Qe+O*.003]};pe(32,3,(De,Ze,Qe,je)=>Oe(De,[.015,.012,.004,0][je],[.477,.454,.454,.464][je]),y),pe(32,1,(De,Ze)=>Oe(De,0,.464+Ze*.117),f);let Ke=(De,Ze)=>{let Qe=s(c*De),je=r(c*De),O=1/l(a(Qe),a(je)),le=[_+Te*(.063+.063*Qe*O),.934+ee+.048*je*O,.484+.007*je*O];return Fe(Oe(De,.011,.469),le,Ze)};pe(32,1,Ke,R),pe(32,1,(De,Ze)=>{let Qe=Ke(De,Ze);return Qe[2]=.581-.002*Ze,Qe},f),pe(32,1,(De,Ze)=>{let Qe=Ke(De,1);return Qe[2]=d(Qe[2],.58,Ze),Qe},S)}for(let Te of[-1,1])Pe(_+Te*.137,.935+ee,.538,.034,.101,.102,R)}let ge=g?1.155:p?1.201:1.18,Ge=g?.992:.974;Xe([[_,Ge-.006,.553,0,0],[_,Ge,.553,.105,.054],[_,Ge+.026,.553,g?.145:.127,.072],[_,1.065,.553,g?.145:.121,.074],[_,ge-.035,.552,g?.145:.118,.071],[_,ge-.012,.553,.106,.061],[_,ge,.553,.084,.044],[_,ge+.003,.553,0,0]],R,24),pe(8,3,(Te,Oe)=>[_+(Te-.5)*.163,1.052+Oe*.057,.4777+.005*(2*Te-1)**4],16777215,ze);for(let Te of[-1,1])pe(5,1,(Oe,Ke)=>[_+Te*(.092+.003*Ke),1.014+Oe*.11,.485+.008*(2*Oe-1)**2],C,_e);Pe(_-b*.228,.501,.285,.037,.081,.066,f),Pe(_-b*.228,.544,.285,.031,.01,.047,12262932)}Pe(0,.182,.236,1.59,.077,2.36,M),Pe(0,.312,.548,.204,.185,.63,f),Pe(0,.455,.479,.188,.127,.473,S),Xe([[0,.509,.477,.089,.224],[0,.526,.477,.095,.226],[0,.541,.477,.09,.222],[0,.546,.477,.081,.204],[0,.547,.477,0,0]],R,24);for(let b of[-1,1])pe(1,1,(_,ee)=>[b*(.066+.003*ee),.548,.331+.29*_],C,_e);if(Pe(0,.528,.245,.062,.012,.009,y),Pe(0,.5,1.375,1.543,.665,.407,S),Pe(0,.83,1.416,1.553,.045,.485,f),m){Pe(0,.428,.982,1.437,.214,.478,R),Pe(0,.699,1.246,1.421,.381,.14,R),Xe([[0,.527,1.11,.148,.083],[0,.561,1.126,.153,.098],[0,.832,1.19,.149,.087],[0,.875,1.19,.122,.067],[0,.88,1.192,0,0]],R,24),Pe(0,.812,1.093,.071,.017,.011,f),Pe(0,.812,1.086,.056,.006,.004,y);for(let b of[-1,1])$([b*.106,.813,1.1],[b*.106,.569,1.036],.0017,U,4),Pe(b*.127,.552,1.021,.045,.026,.045,f),Pe(b*.127,.566,1.021,.034,.005,.022,9508376)}else{Pe(0,.472,1.061,1.491,.658,.411,S);for(let b of[-1,1]){$([b*.683,.684,1.244],[-b*.683,1.031,.945],.022,v?U:y,10);for(let _=0;_<3;_++){let ee=.722+.02*_;$([b*.683*(1-2*ee),d(.684,1.031,ee),d(1.244,.945,ee)],[b*.683*(1-2*(ee+.011)),d(.684,1.031,ee+.011),d(1.244,.945,ee+.011)],.0228,_===0?C:f,10)}Pe(b*.678,1.023,.951,.108,.058,.059,f),$([b*.678,1.023,.951],[b*.678,.787,1.007],.019,S)}Pe(0,.858,1.093,.081,.045,.056,f);for(let b of[-1,1])$([b*.021,.858,1.061],[b*.021,.858,1.056],.006,y,6);for(let b of[-1,1])Pe(b*.067,.664,.853,.125,.124,.024,f);for(let b of[-1,1])for(let _=0;_<5;_++)Pe(b*.067,.619+_*.021,.84,.109,.007,.009,S)}for(let b of[-1,1]){if(He(b),m){let ee=b*.37;for(let re=0;re<5;re++)pe(8,4,(ue,ge)=>[ee+(ue-.5)*.421,.514+(re+.998*ge)*.074,1.038+.138*(re+ge)/5-.014*r(ge*o)+.035*(2*ue-1)**2],R,he);Xe([[ee,.879,1.219,.154,.058],[ee,.968,1.235,.15,.068],[ee,1.008,1.239,.111,.042],[ee,1.009,1.239,0,0]],R)}Pe(b*.776,.524,.332,.075,.586,2.342,S),Pe(b*.743,.795,.37,.07,.044,1.32,f),Pe(b*.703,.768,.346,.007,.005,1.23,C);let _=(ee,re)=>{let ue=-.267+ee*.894;return[b*(.73-.026*r(o*ee)*r(re*o)),.513+.042*ee+re*(.21-.047*ee),ue]};pe(16,7,_,U,he,(ee,re)=>.39+.49*r(re*o)),pe(16,1,(ee,re)=>{let ue=_(ee,.9+re*.016);return ue[0]-=b*.002,ue},C,_e),Pe(b*.698,.697,-.124,.054,.065,.176,f),Pe(b*.664,.696,-.121,.019,.021,.123,N),Pe(b*.66,.684,-.121,.011,.005,.12,y),Pe(b*.663,.676,-.183,.01,.006,.02,12466471),Pe(b*.678,.696,-.191,.044,.034,.016,y),Pe(b*.69,.514,.091,.1,.057,.692,f),Pe(b*.696,.551,.198,.081,.035,.433,R),pe(1,1,(ee,re)=>[b*.654,.561+.003*re,.035+.349*ee],C,_e),$([b*.661,.541,.067],[b*.684,.665,-.079],.021,y);for(let ee=0;ee<3;ee++)Pe(b*.673,.546,-.216+ee*.046,.036,.016,.036,y),Pe(b*.673,.554,-.22+ee*.046,.029,.001,.023,S),Pe(b*.673,.555,-.218+ee*.046,.018,.002,.003,N);Pe(b*.704,.363,.157,.067,.073,.537,S),Pe(b*.707,.399,.157,.057,.011,.52,M),Je(b*.744,.405,-.294,-b,.025,.095,y),Je(b*.721,.405,-.294,-b,.003,.088,f),Je(b*.717,.405,-.294,-b,.005,.044,S),pe(24,1,(ee,re)=>[b*.711,.405+s(c*ee)*.078*re,-.294+r(c*ee)*.078*re],S,he);for(let ee=-3;ee<=3;ee++){let re=.015*ee;Pe(b*.709,.41,-.294+re,.002,.126,.004,f)}}Q(t);let nt=g?3685184:2369325,oe=m?1.37:1.087;pe(16,14,(b,_)=>[(b-.5)*1.29,1.315-.026*(2*b-1)**4-.024*(2*_-1)**4,-.226+_*(oe+.233)],nt);for(let b of[-1,1]){$([b*.772,.767,-.731],[b*.646,1.271,-.197],.041,nt,12),$([b*.75,.815,-.716],[b*.62,1.276,-.201],.013,f,8),$([b*.636,1.266,-.215],[b*.62,1.245,oe],.042,nt,12);let _=(ge,Ge)=>[b*d(.736,.62,Ge),.798+Ge*.47,d(.559,.692,ge)+.012*Ge];pe(2,4,_,S);for(let ge of[0,1])$(_(ge,0),_(ge,1),.015,f);Pe(b*.66,1.107,.621,.051,.061,.083,f);let ee=[b*.66,1.105,.621],re=[b*.636,.355,.448];pe(2,6,(ge,Ge)=>{let[Te,Oe,Ke]=Fe(ee,re,Ge);return[Te-.021*b*r(Ge*o),Oe,Ke+.048*(ge-.5)]},L,he),Pe(b*.647,.815,.548,.019,.055,.053,y),Pe(b*.636,.814,.548,.003,.034,.032,f),Je(b*.627,1.107,.621,-b,.007,.019,y);let ue=(ge,Ge)=>[b*d(.749,.62,Ge),.811+Ge*.42,oe+d(-.272,.015,ge)*(.71+.29*(1-Ge))+.294*(1-Ge)];pe(4,5,ue,nt),$(ue(0,0),ue(0,1),.018,f),$([b*.615,1.235,oe],[b*.744,.812,oe+.269],.038,S),Pe(b*.329,1.276,-.091,.434,.027,.18,S),Pe(b*.329,1.257,-.091,.184,.013,.105,y),Pe(b*.329,1.249,-.091,.174,.006,.096,S),Pe(b*.329,1.245,-.053,.059,.004,.006,y);for(let ge=0;ge<4;ge++)Pe(b*.485,1.261,-.078-.009*ge,.076,.003,.004,g?U:y);for(let ge of[-1,1])Pe(b*(.341+ge*.175),1.276,-.174,.042,.05,.026,f);$([b*.603,1.239,.002],[b*.56,1.212,.05],.012,S),$([b*.56,1.212,.05],[b*.56,1.212,.217],.012,S),$([b*.56,1.212,.217],[b*.603,1.239,.252],.012,S)}Pe(0,1.277,-.21,1.31,.053,.043,nt),Pe(0,1.25,oe,1.23,.073,.063,nt),Pe(0,1.284,-.1,.152,.026,.181,f);for(let b of[-1,1])Pe(b*.037,1.269,-.1,.057,.006,.078,9800054);return Q(i),t}var cl=new ve;function Ni(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;cl.copy(e),cl[i]=0,cl.normalize();let h=.5*o/(o+a),u=1-cl.angleTo(n)/l;return Math.sign(cl[t])===1?u*h:a/(o+a)+h+h*(1-u)}var $h=class extends Ci{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new ve,l=new ve,h=new ve(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,c=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,g=new ve,v=.5/s;for(let m=0,f=0;m<u.length;m+=3,f+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[m+0]=h.x*Math.sign(a.x)+l.x*r,u[m+1]=h.y*Math.sign(a.y)+l.y*r,u[m+2]=h.z*Math.sign(a.z)+l.z*r,c[m+0]=l.x,c[m+1]=l.y,c[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=Ni(g,l,"z","y",r,i),d[f+1]=1-Ni(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),d[f+0]=1-Ni(g,l,"z","y",r,i),d[f+1]=1-Ni(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),d[f+0]=1-Ni(g,l,"x","z",r,e),d[f+1]=Ni(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[f+0]=1-Ni(g,l,"x","z",r,e),d[f+1]=1-Ni(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[f+0]=1-Ni(g,l,"x","y",r,e),d[f+1]=1-Ni(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),d[f+0]=Ni(g,l,"x","y",r,e),d[f+1]=1-Ni(g,l,"y","x",r,t);break}}};var{cos:Ji,sin:ps,PI:Pn}=Math,Qr=2*Pn,R1=[["T24",16763520,14562342,2631731,1,11119801],["T24 S",8447743,16753963,2238262,2,7700369],["R32",14743039,12784178,2698034,0,6515062],["K16",16758343,15705889,3157808,0,9541019],["S30",10217467,5608677,2305597,1,12699341],["H16",16758115,14335640,4469549,0,8945271],["V13",16750705,16413464,2761769,1,11512754],["X20",9823743,4752099,2435638,0,9016225],["M20",8255711,5429967,1978165,2,12110286],["F18",16742233,14099228,3154215,1,7895168]],Un=658191,In=1316379,Fi=4343637,Kh=10462385,hl=6646134,Uy=n=>"#"+n.toString(16).padStart(6,"0"),Ny=n=>new ve(...n);function Td(){let n=[],e=[],t=[],i=[],s=[];return{add(r,o,a,l,h,u=0,c=0,d=0,p=null){let g=n.length/3;r.rotateZ(d),r.rotateX(u),r.rotateY(c),r.translate(a,l,h);let{position:v,normal:m,uv:f}=r.attributes,M=new Ut(o);n.push(...v.array),t.push(...m.array);for(let S=0;S<v.count;S++)e.push(M.r,M.g,M.b),p?i.push((p[0]+f.getX(S)*p[2])/1536,1-(p[1]+(1-f.getY(S))*p[3])/1024):i.push(1/1536,1-1023/1024);if(r.index)for(let S of r.index.array)s.push(g+S);else for(let S=0;S<v.count;S++)s.push(g+S);return g},mesh(r,o){let a=new Zt;for(let[h,u,c]of[["position",n,3],["color",e,3],["normal",t,3],["uv",i,2]])a.setAttribute(h,new Rt(u,c));a.setIndex(s);let l=new kt(a,o);return r.add(l),l}}}function Fy(n,e){let[t]=R1[n],i=Uy(e),s="#ff422c",r=document.createElement("canvas");r.width=1536,r.height=1024;let o=r.getContext("2d"),a=(g,v,m,f,M)=>{o.fillStyle=M,o.fillRect(g,v,m,f)},l=(g,v,m,f,M=i,S=700)=>{o.font=S+" "+f+'px "Arial",sans-serif',o.fillStyle=M,o.textAlign="center",o.textBaseline="middle",o.fillText(g,v,m)};function h(g,v,m,f){o.fillStyle=f,o.beginPath(),o.arc(g,v,m,0,Qr),o.fill()}function u(g,v,m,f,M,S,y){o.beginPath(),o.strokeStyle=y,o.lineWidth=S,o.arc(g,v,m,f,M),o.stroke()}function c(g,v,m,f,M,S,y){o.save(),o.translate(g,v),o.rotate(m),a(f,-S/2,M-f,S,y),o.restore()}a(0,0,1536,1024,"#080b11"),a(0,1010,14,14,"#ffffff");for(let g of[!0,!1]){let v=g?256:768,m=256,f=o.createRadialGradient(v,m,30,v,m,265);f.addColorStop(0,"#15151e"),f.addColorStop(.69,"#090c11"),f.addColorStop(1,i+"66"),h(v,m,255,f);let M=g?9:12,S=N=>(.79+N*1.42)*Pn,y=g?([6,9].includes(n)?7.8:n===7?7:7.35)/M:1;u(v,m,241,S(0),S(y),3,i),g&&u(v,m,235,S(y),S(1),15,s);for(let N=0;N<=M*5;N++){let F=N/(M*5),C=S(F),U=N%5===0,R=F>y?s:i;c(v,m,C,U?197:217,237,U?10:4,R),U&&l(""+(g?N/5:N*4),v+158*Ji(C),m+158*ps(C),g?49:36,R)}l(g?"\xD71000":"km/h",v,m+99,25,i),l(g?"r/min":t,v,m+133,23,"#eaeff8"),u(v,m,61,0,Qr,2,"#312e30"),u(v,m,249,0,Qr,2,"#e7f5ff80")}let d=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abcdfg","","abefg"];for(let g=0;g<d.length;g++){let v=g*88,m=521;o.save(),o.translate(v+4,m+5),o.transform(1,0,-.058,1,7,0);for(let[f,[M,S,y]]of[[35,8,0],[63,36,1],[63,92,1],[35,120,0],[7,92,1],[7,36,1],[35,64,0]].entries())o.save(),o.translate(M,S),o.rotate(y*Pn/2),o.beginPath(),o.moveTo(-27,0),o.lineTo(-20,-7),o.lineTo(20,-7),o.lineTo(27,0),o.lineTo(20,7),o.lineTo(-20,7),o.closePath(),o.fillStyle=d[g].includes("abcdefg"[f])?"#fff":"#17191c",o.fill(),o.restore();o.restore()}a(0,676,860,258,"#080d14"),l("FM",80,749,47),l("90.3",239,755,93),l("STEREO",446,744,30,"#e3e7ed"),l(t,696,747,53),l("AUDIO",695,792,26,"#bebdc8"),a(27,827,796,3,i);for(let g=0;g<31;g++)a(40+g*25.7,849,4,g%5===0?36:18,"#cad3df");a(342,837,8,68,s),l("88",42,910,32),l("108",807,910,32),a(912,688,612,165,"#09151b"),l("A/C",992,770,43),l("22.0\xB0",1176,777,81),l("AUTO",1404,769,44);for(let g=0;g<=9;g++){let v=25+g*86;l(g,v,976,42,g<8?i:s)}l("GEAR",1160,53,59),l("km/h",1160,142,64),l("RPM",1160,237,64),l(t,1274,372,126,"#e1e5ed",900),l("N I G H T    P A S S",1284,477,39,i);for(let g=0;g<2;g++){let v=g?30:51;o.fillStyle=g?"#080b11":"#ff3927",o.beginPath(),o.moveTo(1150,596-v),o.lineTo(1150+v,596+v*.69),o.lineTo(1150-v,596+v*.69),o.fill()}a(1002,900,515,116,"#12161c"),l("1    3    5",1258,930,54,"#dddce6"),l("2    4    R",1258,989,54,"#dddce6");let p=new ci(r);return p.colorSpace=$t,p.anisotropy=2,p}function I1(n,e={}){let[,t,i,s,r,o]=R1[n],a=fo(e),l=a?.dial??t,h=a?.accent??i,u=a?.dash??s,c=n===5,d=r===2,p=[0,4,6,8].includes(n),g=Number.isInteger(e?.paint)?e.paint:h,v=a?h:c?8608308:[0,4,6].includes(n)?o:g,m=n===3||n===7||n===9,f=new bn,M=new bn;M.rotation.order="XYZ",M.rotation.x=-.366,M.position.set(.365,.779,-.157),f.add(M);let S=Td(),y=Td(),N=Td(),F=S,C=(oe,b,_,ee,re,ue,ge,Ge=0,Te=0,Oe=0)=>F.add(Ge?new $h(re,ue,ge,1,Ge):new Ci(re,ue,ge),oe,b,_,ee,Te,0,Oe),U=(oe,b,_,ee,re,ue,ge=22,Ge=0)=>F.add(new kr(re,re,ue,ge),oe,b,_,ee,Pn/2+Ge),R=(oe,b,_,ee,re,ue,ge=0,Ge=38,Te=6,Oe=0,Ke=Qr)=>F.add(new qa(re,ue,Te,Ge,Ke),oe,b,_,ee,ge,0,Oe),P=(oe,b,_,ee)=>F.add(new Xa(new zo(b.map(Ny)),ee||b.length*2,_,5,!1),oe,0,0,0),L=(oe,b,_,ee,re,ue,ge=0,Ge=16777215)=>y.add(new hn(re,ue),Ge,b,_,ee,ge,0,0,oe);C(u,0,.689,-.651,1.555,.257,.482,.047),C(u,0,.693,-.427,1.543,.223,.137,c?.012:.039),C(In,0,.558,-.509,1.5,.195,.24,.034),C(Un,0,.817,-.745,1.189,.006,.042,.003);for(let oe of[-1,1])for(let b=0;b<3;b++)C(Fi,oe*.31,.819,-.756+b*.012,.525,.004,.003);C(Un,-.417,.615,-.358,.458,.191,.018,.009),C(u,-.417,.614,-.351,.453,.185,.019,.009),C(Un,-.417,.668,-.34,.124,.034,.01,.004),C(hl,-.417,.671,-.334,.096,.014,.009,.004),C(In,-.417,.763,-.355,.46,.014,.014,.004),C(v,-.417,.764,-.348,.456,.007,.006,.002);for(let oe of[-1,1])for(let b=0;b<4;b++)C(Un,oe*(.628+b*.016),.817,-.61,.008,.004,.118);for(let oe=0;oe<36;oe++)C(c?10717558:m?h:6446434,-.631+oe*.012,.805,-.407,.007,.0017,.0015);C(1184793,-.423,.808,-.46,.422,.007,.015,.003),C(2435378,-.423,.8115,-.462,.418,.003,.004),L([1042,305,468,136],-.285,.733,-.351,.09,.025,0,12107209);function T(oe,b,_,ee,re,ue=!1){ue?(U(Un,oe,b,re,.06,.013,32),R(o,oe,b,re+.008,.058,.005),R(In,oe,b,re+.011,.051,.004)):(C(hl,oe,b,re,_+.008,ee+.008,.012,.006),C(Un,oe,b,re+.006,_,ee,.012,.005));for(let ge=-2;ge<=2;ge++){let Ge=ue?Math.sqrt(.0025000000000000005-(ge*.017)**2)*2:_-.004;C(Fi,oe,b+ge*.017,re+.013,Ge,.005,.017,0,-.18)}C(In,oe,b,re+.023,.026,.012,.01,.003),C(Kh,oe,b+.002,re+.029,.021,.003,.003)}for(let oe of[-1,1])T(oe*.691,.71,.107,.092,-.355,p);C(In,0,.624,-.352,.317,.392,.091,.025),C(o,0,.623,-.323,.296,.378,.042,.018),C(Un,0,.622,-.317,.288,.371,.042,.018),c?(C(8870982,0,.694,-.292,.276,.009,.008,.003),C(8870982,0,.57,-.292,.276,.009,.008,.003)):(m||d)&&C(v,0,.694,-.292,.248,.004,.008,.002);for(let oe of[-1,1])T(oe*.076,.75,.119,.082,-.297,p);C(In,0,.748,-.276,.026,.04,.016,.003),L([1094,540,112,102],0,.748,-.267,.0215,.02),C(Fi,0,.632,-.303,.263,.105,.023,.008),C(Un,0,.632,-.294,.256,.1,.013,.005),L([0,676,856,258],0,.647,-.286,.165,.048);for(let oe=0;oe<6;oe++)C(Fi,(oe-2.5)*.028,.599,-.284,.025,.018,.011,.003),C(hl,(oe-2.5)*.028,.602,-.277,.007,.002,.003);let D=(oe,b,_)=>{U(Un,oe,b,-.279,_,.021),R(o,oe,b,-.269,_,.0018),U(Fi,oe,b,-.265,_*.9,.008),U(In,oe,b,-.26,_*.79,.005),y.add(new Ci(.002,_*.29,.001),l,oe,b+_*.64,-.256)};for(let oe of[-1,1])D(.103*oe,.638,.019);L([912,688,612,165],0,.551,-.295,.147,.036);for(let oe=-1;oe<=1;oe++)D(.082*oe,.496,.028);for(let oe=0;oe<=13;oe++){let b=.14*Pn+oe*.72*Pn/13;y.add(new Ci(.0018,.003,.0016),oe<7?16735286:5551349,-.082+.034*Ji(b),.496+.034*ps(b),-.292,0,0,b-Pn/2)}C(In,0,.313,-.005,.235,.222,.624,.037),C(In,0,.39,-.31,.237,.135,.136,.015),C(Fi,0,.42,-.092,.201,.029,.303,.012),C(Un,0,.433,-.092,.193,.019,.293,.009),C(u,0,.438,.189,.194,.067,.224,.026);for(let oe of[-1,1])C(hl,oe*.089,.446,-.097,.004,.003,.279),C(oe>0?h:Fi,oe*.07,.471,.194,.002,.002,.186);C(Un,.124,.389,.045,.041,.058,.263,.015),C(In,.124,.435,.05,.031,.033,.226,.013,-.189),C(Fi,.124,.455,-.044,.034,.034,.015,.005,-.189),U(Kh,.124,.458,-.057,.01,.023,16,.185);for(let oe=-3;oe<=3;oe++)C(hl,.123,.445-oe*.004,.006+oe*.021,.033,.005,.004,.002,-.189);F.add(new kr(.024,.079,.079,12),In,0,.47,-.084),F.add(new kr(.012,.012,.098,16),Kh,0,.528,-.084);for(let oe=0;oe<6;oe++){let b=Qr*oe/6;P(oe%2?h:Fi,[[.069*Ji(b),.442,-.084+.069*ps(b)],[.04*Ji(b),.482,-.084+.04*ps(b)],[.024*Ji(b),.51,-.084+.024*ps(b)]],.0017,4)}F.add(new Vo(.034,18,14),c?7687726:d?o:In,0,.575,-.084),U(Un,0,.607,-.076,.022,.005,20,-1.32),L([1002,900,515,116],0,.61,-.075,.032,.023,-1.32);let B=.365,X=-.347,I=-.336,Y=Math.sin(I),H=Ji(I),Z=.793,J=(oe,b,_)=>[B+oe,Z+H*b-Y*_,X+Y*b+H*_],be=[],ce=[],Ae=[],Q=(oe,b,_,ee)=>{let re=ee?0:512;U(Un,...J(oe,b,0),_+.007,.027,48,I),R(o,...J(oe,b,.015),_+.003,.003,I,50),R(In,...J(oe,b,.016),_,.0026,I,50),y.add(new Wa(_-.0015,48),16777215,...J(oe,b,.0155),I,0,0,[re,0,512,512]),U(Fi,...J(oe,b,.021),_*.11,.008,20,I),U(Un,...J(oe,b,.0255),_*.077,.005,20,I);let ue=new Zt;ue.setAttribute("position",new Rt([-.003,-_*.23,0,.003,-_*.23,0,.0015,_*.895,0,-.0015,_*.895,0],3)),ue.setIndex([0,1,2,0,2,3]);let ge=new kt(ue,new cn({color:16726050,side:En}));ge.rotation.x=I,ge.position.set(...J(oe,b,.019)),f.add(ge),be.push({needle:ge,rpm:ee})},te=(oe,b,_,ee,re,ue,ge)=>{let Ge=L([0,521,88,141],...J(oe,b,.017),_,ee,I,ge);ce.push({i:Ge,key:re,n:ue,last:-1})};function fe(oe,b,_){for(let ee=0;ee<3;ee++)te(oe+(ee-1)*_*1.045,b,_,_*1.63,0,2-ee,l);r===1?L([1030,88,260,103],...J(oe,b-.989*_-.004,.017),_*1.55,_*.5,I):r===2&&L([1030,88,260,103],...J(-.111,-.027,.018),.047,.016,I)}function he(oe,b,_){te(oe,b,_,_*1.63,1,0,16759638),L([1030,0,260,98],...J(oe,b+_*1.16,.017),_*1.42,_*.49,I)}let _e=(oe,b,_,ee,re,ue)=>{let ge=y.add(new hn(_,ee),2106666,...J(oe,b,.021),I);Ae.push({i:ge,n:re,count:ue,col:new Ut(re/ue>.84?16725023:re/ue>.7?16760129:l)})};if(C(Un,B,Z-.017,X-.034,.483,.197,.093,.03,I),C(1250336,B,Z-.002,X-.011,.475,.173,.037,.016,I),r===0)Q(-.098,.001,.062,!0),Q(.098,.001,.062,!1),he(0,.031,.021),fe(0,-.009,.018);else if(r===1){Q(0,-.006,.071,!0),fe(.112,-.004,.019),he(-.108,-.003,.025);for(let oe=0;oe<12;oe++)_e(-.052+oe*.0094,.073,.007,.006,oe,12)}else{fe(-.029,-.002,.028),he(.067,-.009,.024),L([0,944,832,67],...J(.006,.054,.018),.203,.018,I);for(let oe=0;oe<36;oe++)_e(-.093+oe*.00535,.034,.0046,.015,oe,36);L([1042,305,468,136],...J(-.115,-.004,.018),.055,.018,I),L([1030,185,260,92],...J(.12,.002,.018),.041,.014,I)}let ze=(oe,b,_)=>{let ee=Math.abs(oe),re=c?.899:d?.893:.908;return[B+oe*(.245+_*.008),re-.015*ee*ee-(c?.045:.085)*ee**(c?12:5)+_*.017-(b+.32)**2*3.7,b]},pe=[];for(let oe=0;oe<=32;oe++)pe.push(ze(oe/16-1,-.315,0));P(u,pe,.011,38),P(Un,pe.map(([oe,b,_])=>[oe,b-.006,_+.008]),.004,38);let Fe=new Zt,Ne=[],Pe=[];for(let oe=0;oe<=6;oe++)for(let b=0;b<=32;b++){Ne.push(...ze(b/16-1,-.311-oe*.033,.33));let _=oe*33+b;oe&&b&&Pe.push(_-34,_-33,_,_-34,_,_-1)}Fe.setAttribute("position",new Rt(Ne,3)),Fe.setIndex(Pe),Fe.computeVertexNormals(),S.add(Fe,u,0,0,0);for(let oe of[-1,1])C(Un,B+oe*.245,.752,-.359,.021,.129,.102,.009),C(In,B+oe*.105,.74,-.286,.13,.019,.019,.006,0,.22*oe),C(In,B+oe*.159,.751,-.286,.041,.026,.026,.007,0,.22*oe);U(Un,B,.746,-.238,.054,.168,28,-.366),F=N;let $=.17;R(In,0,0,0,$,.02,0,82,13),R(3421248,0,0,.01,.153,.0028,0,82,5);for(let oe=0;oe<74;oe++){let b=Qr*oe/74;C(h,.154*Ji(b),.154*ps(b),.013,.0022,.008,.0018,0,0,b+.29)}for(let oe of[-1,1])R(c?4533798:2106155,0,0,0,$,.0205,0,18,12,oe===1?-.47:Pn-.47,.94),F.add(new Vo(1,16,10).scale(.021,.033,.02),In,oe*.145,.047,.004);c?(R(5649450,0,0,0,$,.0209,0,26,12,.47,Pn-.94),R(5649450,0,0,0,$,.0209,0,26,12,Pn+.47,Pn-.94)):R(d?16759328:h,0,0,0,$,.0211,0,8,14,Pn/2-.062,.124);let Ve=c?[.14,Pn-.14]:d?[.045,Pn-.045,1.415*Pn,1.585*Pn]:m?[.015,Pn-.015,Pn*1.5]:[.128,Pn-.128,Pn*1.5];for(let oe of Ve){let b=(_,ee)=>[Ji(oe)*_-ps(oe)*ee,ps(oe)*_+Ji(oe)*ee];if(C(In,...b(.091,0),-.003,.14,.047,.023,.009,0,oe),C(o,...b(.091,0),.007,.125,.037,.015,.006,0,oe),m||d)C(In,...b(.102,0),.013,.087,.024,.009,.004,0,oe),C(h,...b(.106,0),.018,.055,.003,.0018,0,0,oe);else for(let _=0;_<3;_++){let[ee,re]=b(.074+_*.025,0);U(Fi,ee,re,.015,.009,.002,12),U(Un,ee,re,.016,.007,.002,12)}}if(m)C(1645601,0,0,.008,.144,.111,.037,.017),C(592396,0,0,.021,.124,.093,.015,.007),C(2040359,0,0,.024,.119,.088,.013,.006);else{U(Un,0,0,.001,.061,.033,38),R(o,0,0,.019,.052,.0025);for(let oe=0;oe<6;oe++){let b=Qr*oe/6;U(Kh,.046*Ji(b),.046*ps(b),.019,.0045,.003,6),U(In,.046*Ji(b),.046*ps(b),.021,.0021,.0015,6)}U(Fi,0,0,.021,.036,.013,36),U(In,0,0,.029,.033,.006,36)}for(let oe of[-1,1])C(o,oe*.009,0,.033,.025,.006,.002,0,0,oe*.66);C(h,0,.005,.033,.01,.004,.002);let Xe=new Or({vertexColors:!0,shininess:24,specular:2105642,side:En});Xe.onBeforeCompile=oe=>{oe.vertexShader=`varying vec3 trimPos;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
trimPos=position;`),oe.fragmentShader=`varying vec3 trimPos;
`+oe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     vec3 nap=fract(floor(trimPos*640.)*vec3(.1031,.1030,.0973));
     nap+=dot(nap,nap.yzx+33.33);
     float grain=fract((nap.x+nap.y)*nap.z)-.5;
     diffuseColor.rgb*=1.+grain*.32*(1.-smoothstep(.0,.35,diffuseColor.g));
   `)};let Je=new cn({vertexColors:!0,map:Fy(n,l),side:En});S.mesh(f,Xe),N.mesh(M,Xe);let{color:He,uv:nt}=y.mesh(f,Je).geometry.attributes;return nt.setUsage(Lh),He.setUsage(Lh),f.userData.drive=(oe,b,_=0)=>{let ee=Math.max(0,oe.rpm||0),re=Math.max(0,Math.round(oe.speed||0));M.rotation.z=-(oe.steer||0)*(2.2-.8*Math.min(re/160,1));for(let{needle:Te,rpm:Oe}of be)Te.rotation.z=Pn*(1.5-.79-Math.min(1,Oe?ee/9e3:re/240)*1.42);let ue=!1,ge=!1;for(let Te of ce){let Oe=Te.key?oe.gear??1:Math.floor(re/10**Te.n),Ke=Te.key&&oe.gear===0?11:!Oe&&Te.n?10:Oe%10;if(Ke!==Te.last){for(let De=0;De<4;De++)nt.setX(Te.i+De,(Ke+(De&1))*88/1536);ue=!0,Te.last=Ke}}let Ge=.024;for(let Te of Ae){let Oe=r===1?(ee-3700)/4250>Te.n/Te.count:ee/9e3>Te.n/Te.count;if(Te.on===Oe)continue;let Ke=Te.col;for(let De=Te.i;De<Te.i+4;De++)He.setXYZ(De,Oe?Ke.r:Ge,Oe?Ke.g:Ge,Oe?Ke.b:Ge);Te.on=Oe,ge=!0}ue&&(nt.needsUpdate=!0),ge&&(He.needsUpdate=!0),Je.color.setScalar(b?.92:1.08+Math.min(1,_)*.05)},f.userData.drive({rpm:950,speed:0,gear:1,steer:0},!0,0),f}var P1=Math.max,ky=Math.min,Oy=[1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37],jh=class{constructor(e,t){this.id=e;let i=this.scene=new Ls,s=this.body=new bn,r=this.salon=C1(e,t),o=this.dash=I1(e,t);i.add(s),s.add(r,o),this.cam=new Fn(62,1,.012,9),this.fill=new zr(16774893,7766171,1.6),this.key=new os(16771543,1.85),this.key.position.set(-2,4,-1),this.rim=new os(12771071,.9),this.rim.position.set(1,2,3),this.pulse=new os(16757606,0),this.pulse.position.set(.9,2,-1.5),i.add(this.fill,this.key,this.rim,this.pulse)}light(e,t,i=0){this.fill.intensity=t?1.6:.57,this.key.intensity=t?1.85:.4,this.rim.intensity=t?.9:.63,this.pulse.intensity=t?0:i*2.3,this.dash.userData.drive(e,t,i)}dispose(){let e=new Set;if(this.scene.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let i of[t.material].flat()){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s)}}),this.wash){let t=this.wash;t.tex.dispose(),t.plate.geometry.dispose(),t.plate.material.dispose(),this.wash=null}for(let t of e)t.dispose()}frame(e,t=!1){let i=this.body,s=this.id,r=(Oy[s]-.82)/.48;i.scale.set(1,e?r:1,1),i.position.set(0,e?.82*(1-r):0,e?s===8?-.31:s===3||s===9?-.1:0:0);let o=this.salon.userData.shell;o&&(o.visible=!e,o.scale.set(t?1.045:1,1,1),o.position.set(0,t?.018:0,t?.068:0))}glass(e,t,i,s){this.frame(!0),this.light({rpm:920,gear:0,speed:0,steer:0},!0),e.setRenderTarget(i),e.render(this.scene,t),e.setRenderTarget(null),s.cabinTex.value=i.texture,s.paneSize.value.set(e.domElement.width,e.domElement.height)}inspect(e,t,i,s,r){this.frame(!1),this.light(r,!0);let o=this.cam;o.aspect=e.domElement.width/e.domElement.height,o.fov=60+P1(0,1.69-o.aspect)*22,s?(o.position.set(.025,1.08,-.32),o.rotation.set(-.265+i,Math.PI+t,0,"YXZ")):(o.position.set(.265,1.088,.433),o.rotation.set(-.421+i,.235+t,0,"YXZ")),o.updateProjectionMatrix(),e.render(this.scene,o)}layer(e,t,i,s){if(!this.wash){let p=document.createElement("canvas"),g=new ci(p);g.colorSpace=$t,g.minFilter=g.magFilter=$n,g.generateMipmaps=!1;let v=new Ls,m=new Ds(-1,1,1,-1,.1,2);m.position.z=1;let f=new kt(new hn(2,2),new cn({map:g,transparent:!0,depthTest:!1,depthWrite:!1}));v.add(f),this.wash={ctx:p.getContext("2d"),cam:m,scene:v,plate:f,tex:g,time:-10}}let r=this.wash,{ctx:o,tex:a,cam:l,scene:h}=r,u=e.domElement.width/e.domElement.height,c=Math.min(944,e.domElement.width,Math.floor(600*u)),d=Math.round(c/u);if(o.canvas.width!==c||o.canvas.height!==d||Math.abs(i-r.time)>1/52){(o.canvas.width!==c||o.canvas.height!==d)&&(o.canvas.width=c,o.canvas.height=d,a.dispose()),o.clearRect(0,0,c,d),o.save();let p=Math.min(1,1.83/u),g=.465-.46*p,v=.508+.235*p;o.translate(g*c,0),Fl(o,c*(v-g),d*.91,t,i,s,!0),o.restore(),a.needsUpdate=!0,r.time=i}e.render(h,l)}race(e,t,i,s,r,o){this.frame(!1,!0);let a=(t.s+s/2)%s-s/2,l=Math.exp(-.019*a*a);this.light(t,i,l);let h=this.cam;h.aspect=e.domElement.width/e.domElement.height;let u=ky(1,t.speed/140),c=u*t.steer;h.position.set(.365-.014*c,1.078-.009*t.brake,.29+.009*u),h.rotation.set(-.056-.009*t.brake,.077-.024*c,.009*c,"YXZ"),h.fov=61+P1(0,1.75-h.aspect)*13,h.updateProjectionMatrix(),e.autoClear=!1,r&&this.layer(e,t,o,i),e.clearDepth(),e.render(this.scene,h),e.autoClear=!0}};var ms=Math.PI,Qh=(n,e,t)=>Math.min(t,Math.max(e,n)),ra=(n,e,t)=>n+(e-n)*t,Ad=new Map,D1=new Map,By=new Za;function U1(n){if(!Ad.has(n)){let e;D1.set(n,new Promise(i=>e=i));let t=By.load(ART[n],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=Rs,t.anisotropy=4,Ad.set(n,t)}return Ad.get(n)}function ul(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ci(i);return s.colorSpace=$t,s.anisotropy=4,s}function L1(){let n=new Ls,e=new os(16770501,2);return e.position.set(5,8,1),n.add(e,new zr(14084863,5462388,1.45)),n}function jn(n,e,t=0,i=0){let s=n.points,r=Qh(Math.floor(e/2),0,s.length-2),o=e*.5-r,a=s[r],l=s[r+1],h=ra(a.dir,l.dir,o),u=ra(a.x,l.x,o),c=ra(a.y,l.y,o)+i,d=ra(a.z,l.z,o);return{x:u+Math.cos(h)*t,y:c,z:d+Math.sin(h)*t,a:h,w:ra(a.w,l.w,o),k:ra(a.k,l.k,o),s:e}}function zy(n){let e=n.points,t=0;e.forEach((i,s)=>{let r=e[Math.min(s+1,e.length-1)],o=e[Math.max(s-1,0)],a=Math.atan2(r.x-o.x,o.z-r.z);for(;a-t>ms;)a-=2*ms;for(;a-t<-ms;)a+=2*ms;i.dir=t=a})}function Vy(n){let e=new Set;n.removeFromParent(),n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[t.material].flat())if(i){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s);for(let s of Object.values(i.uniforms||{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose()}var N1=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,Gy=`
precision highp float;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
uniform sampler2D asphalt,rock,grass,cement,leaves,skyTex,roadMark;
uniform vec2 skyScale,skyOffset;
uniform vec3 carLoc,dir,fog;
uniform float wet,night,period;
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
 float lightPool=exp(-lampS*lampS*.014-lampD*lampD*.030);
 vec3 gold=vec3(1.,.56,.241);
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
    col*=.95+.23*(grain-.5);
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
   // Roll-formed galvanised rails. The two bends carry narrow highlights,
   // expansion joints and recessed fasteners every four metres.
   float luma=min(1.3,lux.g);
   col=vec3(.672,.711,.764)*lux*vT.y;
   col+=night*vT.y*(.094*blue+.036*gold);
   if(ty>5.05){
      float seam=abs(fract(s*.25+.5)-.5)*4.;
      float gap=1.-smoothstep(.013,.046,seam);
      float bright=pow(clamp(abs(vUv.y-.5)*2.,.0,1.),9.);
      float bolt=length(vec2(seam-.126,(vUv.y-.5)*.108));
      float ring=(1.-smoothstep(.012,.028,bolt))*(1.-smoothstep(10.,26.,r));
      col*=1.-.58*gap-.63*ring;
      col+=vec3(.34,.41,.53)*bright*(.35+.52*luma);
      col+=vec3(.76,.81,.85)*ring*(1.-smoothstep(.008,.017,bolt))*.81;
      col+=night*beam*vec3(.107,.17,.24)*vT.y;
   }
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
}`;function F1(n){let e=[],t=[],i=[],s=[],r=[];return{quad(o,a,l,h,u,c=1,d=[0,0,1,0,1,1,0,1]){let p=e.length/3,g=u<=0&&c?.x!==void 0;for(let v of[o,a,l,h])e.push(v.x,v.y,v.z),i.push(v.s,v.d,v.w),g?s.push(u,c.x,c.z):s.push(u,Array.isArray(c)?c[s.length/3-p]:c,0);t.push(...d),r.push(p,p+1,p+2,p,p+2,p+3)},finish(){let o=new Zt;for(let[a,l,h]of[["position",e,3],["uv",t,2],["param",i,3],["tint",s,3]])o.setAttribute(a,new Rt(l,h));return o.setIndex(r),o.computeBoundingSphere(),new kt(o,n)}}}function Hy(n,e,t,i){let s=t.route===3,r=!t.day,o=s?7371:1711,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=ul(s?768:1,s?768:1,(f,M,S)=>{if(s)for(let y=0;y<4;y++){let N=y*192;f.fillStyle=(r?["#10192e","#142133","#152137","#242a37"]:["#879095","#939592","#8f918e","#968b80"])[y],f.fillRect(N,0,192,S);for(let F=0;F<32;F++){let C=F*24,U=!1;f.fillStyle=r?"#354157":"#d3c8b5",f.fillRect(N,C+21,192,2);for(let R=0;R<8;R++){let P=N+R*24;R%2===0&&(U=a()>.57),f.fillStyle=r?"#060d1a":"#4b6070",f.fillRect(P+2,C+2,20,17);let L=r?["#ffd693","#97d2ff","#edd4b3","#74a8d2","#ffad63"]:["#b7c2c5","#d7b892","#a7b3b7","#496377","#7893a7"];f.fillStyle=L[Math.floor(a()*5)],f.globalAlpha=U?.65+a()*.35:.045+a()*.1,f.fillRect(P+3,C+4,18,14),f.globalAlpha=1,f.fillStyle=r?"#19212e":"#564e46",f.fillRect(P+12,C+4,1,14),a()<.38&&(f.fillStyle=r?"#3c4a5d":"#c0bfbb",f.fillRect(P+14,C+15,8,6))}}f.fillStyle=r?"#32425d":"#ccc0b2";for(let F=0;F<192;F+=48)f.fillRect(N+F,0,3,S)}});l.colorSpace=Li,l.wrapT=Rs;let h=new Dn({side:En,uniforms:{...i,facades:{value:l}},vertexShader:N1,fragmentShader:`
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
   }`});h.map=l;let u=F1(h),c=(f,M,S)=>({x:f,y:M,z:S,s:0,d:0,w:0});function d(f,M,S,y,N,F=1){let{x:C,y:U,z:R}=f,P=c(C-M/2,U,R-y/2),L=c(C+M/2,U,R-y/2),T=c(C+M/2,U,R+y/2),D=c(C-M/2,U,R+y/2),B=X=>({...X,y:X.y+S});for(let[X,I,Y]of[[P,L,.85],[L,T,.69],[T,D,1],[D,P,.77]]){let H=Math.floor(a()*4)*.25+.002,Z=H+.246,J=S/84;u.quad(X,I,B(I),B(X),N,Y*F,[H,0,Z,0,Z,J,H,J])}u.quad(B(P),B(L),B(T),B(D),1,F)}let p=Math.min(...e.points.map(f=>f.y))-5;s||u.quad(c(-2100,p,480),c(2100,p,480),c(2100,p,-4250),c(-2100,p,-4250),2);let g=[];function v(f,M,S){if(g.some(y=>Math.hypot(f-y.x,M-y.z)<S))return!1;for(let y=0;y<e.points.length;y+=3){let N=e.points[y];if(Math.abs(M-N.z)<S+4&&Math.abs(f-N.x)<S+4)return!1}return g.push({x:f,z:M}),!0}let m=(t.reverse?-1:1)*(s?-1:1);if(s)for(let f=14;f<e.length+85;f+=36){if(a()<.24)continue;let M=jn(e,f,m*(49+a()*68));for(let S=0;S<4;S++){let y=M.x+a()*40-20,N=M.z+a()*73-36;if(!v(y,N,19))continue;let F=10+a()*6,C=F*(.61+a()*.38),U=M.y-11+a()*31;d(c(y,U-70,N),F,70,C,0,.78+a()*.42),d(c(y,U,N),F+.35,.68,C+.35,1,1.21),d(c(y,U+.64,N),F*.48,2.34,C*.62,1,1.48),a()>.54&&(d(c(y,U+2.95,N),.26,3.8,.26,1,1.86),d(c(y,U+6.73,N),.37,.47,.37,3,0))}}else for(let f=0;f<e.length+140;f+=80){let M=jn(e,f,m*(75+a()*65)),{x:S,z:y}=M;if(v(S,y,30))if(a()<.48){let N=null,F;for(let C=0;C<=24;C++){let U=C*ms/12,R=Math.cos(U)*29,P=Math.sin(U)*24,L=[c(S+R,p-.7,y+P),c(S+R*.74,p+4+a()*3,y+P*.67),c(S+R*.33+3,p+8+a()*3,y+P*.38),c(S+4,p+14,y-3)];if(C||(F=L),C===24&&(L=F),N)for(let T=0;T<3;T++)u.quad(N[T],L[T],L[T+1],N[T+1],4,.68+a()*.43);N=L}}else d(c(S,p-.3,y),9,1.42,3,1,1.11),d(c(S-1.31,p+1.1,y),4.2,1.52,2.75,1,2.72),d(c(S-1.31,p+1.78,y),4.34,.52,2.84,3,1),d(c(S-1.31,p+2.54,y),.11,6.6,.11,1,2.8),d(c(S-1.31,p+9.12,y),.27,.29,.27,3,0)}n.add(u.finish())}function Wy(n,e,t){let i=1801+t.route*87,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=t.day?0:1,o=t.route===1?46:40,a={carLoc:{value:new ve},dir:{value:new ve},night:{value:r},wet:{value:t.rain?1:0},period:{value:o},fog:{value:r?new ve(.078,.16,.25):new ve(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((C,U)=>a[C]={value:U1(U===4?"trees":"terrain"+U)}),a.skyTex={value:n.background},a.skyScale={value:n.background.repeat},a.skyOffset={value:n.background.offset};let l=t.route===3,h=t.route===4;(l||h)&&Hy(n,e,t,a);let u=ul(256,512,(C,U,R)=>{C.fillStyle="#000",C.fillRect(0,0,U,R),C.fillStyle="#fff",C.textAlign="center",C.textBaseline="middle",C.save(),C.translate(U/2,R*.35),C.scale(1,1.34),C.font="900 72px sans-serif",C.fillText("SLOW",0,0,U*.91),C.restore(),C.save(),C.translate(U/2,R*.642),C.scale(1,1.27),C.font="900 99px sans-serif",C.fillText("\u6162\u99DB",0,0,U*.92),C.restore()});u.colorSpace=Li,a.roadMark={value:u};let c=new Dn({uniforms:a,vertexShader:N1,fragmentShader:Gy.replace("FINISH",e.length.toFixed(1)),side:En});c.map=u;let d=ul(128,128,C=>{let U=C.createRadialGradient(64,64,0,64,64,64);for(let[R,P]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])U.addColorStop(R,"rgba(255,187,94,"+P+")");C.fillStyle=U,C.fillRect(0,0,128,128)}),p=new Oo({map:d,blending:hi,transparent:!0,depthWrite:!1}),g={},v=(C,U,R)=>{let P=C+U+R;if(g[P])return g[P];let L=ul(R===3?256:R===1?128:768,R===3?256:R===1?128:192,(T,D,B)=>{if(T.fillStyle=R===1?"#0d1115":R===2?"#121a24":"#09518d",T.fillRect(0,0,D,B),T.fillStyle="#fffefa",T.textAlign="center",R===3){T.clearRect(0,0,D,B),T.beginPath(),T.moveTo(128,25),T.lineTo(240,222),T.lineTo(16,222),T.closePath(),T.strokeStyle="#ed3024",T.lineWidth=25,T.lineJoin="round",T.fill(),T.stroke(),C==="L"&&(T.translate(256,0),T.scale(-1,1)),T.strokeStyle="#121720",T.lineWidth=23,T.beginPath(),T.moveTo(98,193),T.lineTo(98,162),T.quadraticCurveTo(98,126,132,126),T.lineTo(157,126),T.stroke();return}if(R===1){T.fillRect(0,0,D,4),T.fillRect(0,124,D,4),C==="L"&&(T.translate(128,0),T.scale(-1,1)),T.beginPath(),T.moveTo(7,6),T.lineTo(62,6),T.lineTo(122,64),T.lineTo(62,122),T.lineTo(7,122),T.lineTo(67,64),T.fill();return}if(R===2){T.fillStyle="#ee2925",T.fillRect(0,0,D,13),T.fillRect(0,B-13,D,13),T.fillStyle="#fff",T.font="italic bold 88px sans-serif",T.fillText(C,D*.5,125);for(let X=0;X<4;X++)for(let I=0;I<4;I++)(X+I)%2===0&&(T.fillRect(24+X*30,36+I*30,30,30),T.fillRect(624+X*30,36+I*30,30,30));return}T.strokeStyle="white",T.lineWidth=6,T.strokeRect(6,6,D-12,B-12),T.font="bold 72px sans-serif",T.fillText(C,380,88),T.font="bold 46px sans-serif",T.fillText(U,380,156)});return g[P]=new cn({map:L,alphaTest:R===3?.45:0})},m=[],f=new Map,M=-130,S=0;for(let C=0;C<e.length;C+=2){let U=jn(e,C).k;if(Math.abs(U)>.0125&&Math.abs(S)<=.0125&&C-M>138&&C>77){let R=Math.floor((C-25)/14)*14;f.set(R,U>0?"R":"L"),M=C}S=U}let y=C=>jn(e,C,1.37-jn(e,C).w),N=new Map,F=C=>(N.has(C)||N.set(C,y(C)),N.get(C));for(let C=-96;C<e.length+62;C+=96){let T=function(I,Y,H,Z,J,be){let ce=jn(e,I-.105,Y,H),Ae=new kt(new hn(Z,J),be);Ae.position.set(ce.x,ce.y,ce.z),Ae.rotation.y=-ce.a,U.add(Ae)},D=function(I,Y,H,Z,J,be=1,ce=5){let Ae=P(I-Z,Y-Z,H),Q=P(I+Z,Y+Z,H),te=P(I-Z,Y+Z,H),fe=_e=>({..._e,y:_e.y+J});R.quad(Ae,te,fe(te),fe(Ae),ce,be),R.quad(te,Q,fe(Q),fe(te),ce,be*.72);let he=P(I+Z,Y-Z,H);R.quad(he,Ae,fe(Ae),fe(he),ce,be*.58),R.quad(Q,he,fe(he),fe(Q),ce,be*.87)},B=function(I,Y,H,Z,J,be,ce=0,Ae=1){let Q=jn(e,I),te=Math.abs(Math.sin(ce))*Z*.5,fe=.73+Math.abs(Math.cos(ce))*Z*.5+.55*te*te*Math.abs(Q.k);Y=Math.sign(Y)*Math.max(Math.abs(Y),Q.w+fe);let he=P(I,Y,H),_e=he.a+ce,ze=Math.cos(_e)*Z*.5,pe=Math.sin(_e)*Z*.5,Fe={...he,x:he.x-ze,z:he.z-pe},Ne={...he,x:he.x+ze,z:he.z+pe},Pe=be%2*.5+.005,$=Pe+.49,Ve=be<2?.505:.005,Xe=Ve+.49;s()<.5&&([Pe,$]=[$,Pe]),R.quad(Fe,Ne,{...Ne,y:Ne.y+J},{...Fe,y:Fe.y+J},1,[Ae*.52,Ae*.52,Ae,Ae],[Pe,Ve,$,Ve,$,Xe,Pe,Xe])},U=new bn,R=F1(c),P=(I,Y,H)=>({...jn(e,I,Y,H),d:Y}),L=(I,Y,H=0,Z=0)=>P(I,(jn(e,I).w+H)*Y,Z),X=I=>(t.route===1||h?-1:1)*(t.reverse?-1:1);for(let I=C;I<C+96;I+=2){let Y=I+2,H=jn(e,I),Z=H.w,J=f.get(Math.floor(I/14)*14),be=(Math.floor(I/o)+1)*o,ce=F(be),Ae=F(be+o);if(R.quad(L(I,-1),L(I,1),L(Y,1),L(Y,-1),J?-.5:0,ce,[Ae.x,Ae.z,Ae.x,Ae.z,Ae.x,Ae.z,Ae.x,Ae.z]),J&&I%14===0){let Q=-Z-.49;D(I,Q,.1,.05,1.86,.86),T(I,Q,2.03,1.23,1.23,v(J,"",3))}for(let Q of[-1,1]){let he=function(ze,pe,Fe,Ne,Pe,$,Ve=4,Xe=1){R.quad(L(I,Q,ze,typeof pe=="function"?pe(I):pe),L(Y,Q,ze,typeof pe=="function"?pe(Y):pe),L(Y,Q,Fe,typeof Ne=="function"?Ne(Y):Ne),L(I,Q,Fe,typeof Ne=="function"?Ne(I):Ne),Pe,$,[I/Ve,0,Y/Ve,0,Y/Ve,Xe,I/Ve,Xe])},te=Q===X(I),fe=ze=>3.7+Math.sin(ze*.024)*1.43+Math.sin(ze*.075)*.5;he(0,0,.09,.105,4,1.24,3,.08),he(.09,.105,.68,.115,4,.92,4,.22),te?(he(.68,.115,.88,.77,4,.8,3,.28),he(.88,.77,3.9,fe,2,[.57,.57,1,1],6),he(3.9,fe,16,ze=>fe(ze)+6,3,.74,7,1.7)):(he(.68,.115,2,-.42,3,.8),he(2,-.42,17,-9,3,.64,7,2.5)),(!te||Math.abs(H.k)>.012)&&(he(.35,.52,.29,.615,5.12,.36),he(.29,.615,.36,.7,5.12,.87),he(.36,.7,.29,.79,5.12,.48),he(.29,.79,.36,.87,5.12,1.17),I%4===0&&D(I,Q*(Z+.5),.06,.07,.79,.65),I%8===0&&(D(I,Q*(Z+.352),.852,.066,.119,.4),D(I,Q*(Z+.35),.869,.072,.075,Q<0?1:0,6)));let _e=te||(l||h?Math.sin(I*.019+(l?-.95:2.784))>.77:Math.sin((I-136)*.014+t.route*.8)>.12||Math.cos((I-98)*.041)>.82);if(I%4===0&&(_e||s()<(l||h?.12:.45))&&B(I+s(),Q*(Z+(te?1.65:1.32)),te?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,Q*(.54+s()*.83),.88+s()*.2),_e&&I%6===0){let ze=Q*(Z+3+s()*2.9),pe=6+s()*5.3;(l||h)&&(ze=Q*Math.max(Math.abs(ze),Z+.57+pe*.5)),B(I,ze,te?1.1:-1.9,pe,pe*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),B(I+s()*4,Q*(Z+7.8),te?1.9:-3.7,11+s()*6,7+s()*5,2,Q*1.14,.81)}I%12===0&&H.k*Q<-.012&&(D(I,Q*(Z+.49),.1,.058,1.35,.95),T(I,Q*(Z+.44),1.53,.98,.98,v(H.k>0?"R":"L","",1)))}if(I%o===0){let Q=-Z-.63;if(D(I,Q,0,.082,6.75,.7),R.quad(P(I,Q,6.68),P(I,Q+1.84,7.04),P(I,Q+1.84,7.13),P(I,Q,6.79),5,.91),R.quad(P(I,Q+1.55,6.94),P(I,Q+2.48,6.94),P(I,Q+2.48,7.12),P(I,Q+1.55,7.12),6,0),r){let te=new Ba(p),fe=P(I-.22,Q+2,6.91);te.position.set(fe.x,fe.y,fe.z),te.scale.set(6.6,6.6,1),U.add(te)}}if(I>0&&(I===56||I%500===0)&&I<e.length-80){let Q=-Z-1.52;D(I,Q,0,.072,2.67),T(I,Q,2.81,3.9,1,v(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053","\u5C71\u9802\u9053","\u6E05\u6C34\u7063\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road","Peak Road","Clear Water Bay Rd"][t.route]+"   "+((e.length-I)/1e3).toFixed(1)+" km",0))}if((I>=14&&I<=54||I>e.length-60&&I<e.length+24)&&I%8===0)for(let Q of[-1,1]){let te=Q*(Z+.72),fe=te-Q*.78;D(I,te,0,.038,3.42,.86);let he=I%16===0?1:0;R.quad(P(I,te,3.38),P(I-.15,fe,3.28),P(I-.15,fe,2.9),P(I,te,2.65),6,he)}if(I===6||I===e.length){for(let Q of[-1,1]){D(I,Q*(Z+.14),0,.132,5.4,.5);for(let te=0;te<4;te++)D(I-.17,Q*(Z+.14),te+1,.134,.23,1,6)}T(I,0,5.22,2*Z+.55,1.31,v(I===6?"START":"FINISH","",2))}}U.add(R.finish()),n.add(U),m.push({group:U,start:C})}return{u:a,chunks:m}}var k1=Math.tan(16*ms/180),fl=.14;function qy(n){let e=new ve,t=.37*2*k1,i=0,s=6.55;return n.updateMatrixWorld(!0),n.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry.attributes.position;for(let a=0;a<o.count;a++){e.fromBufferAttribute(o,a).applyMatrix4(r.matrixWorld);let l=Math.sqrt(e.x*e.x+e.z*e.z);i=Math.max(i,l),s=Math.max(s,(l+fl*e.y+(e.y-fl*l)/t)/(1+fl*fl))}}),{radius:i,distance:s}}function Xy(){let n=new _i(8,8,{minFilter:$n,magFilter:$n}),e=new Ls,t=new Ds(-1,1,1,-1,0,1),i=new Dn({uniforms:{mirror:{value:n.texture},stepSize:{value:new pt(.001,.002)},baseY:{value:.35}},depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   }`}),s=new kt(new hn(2,2),i);return s.frustumCulled=!1,e.add(s),{mirror:n,scene:e,screen:t,mat:i}}function Yy(n){let e=n.children.filter(s=>s.rotation.order==="YXZ"&&s.isMesh&&s.position.y>.3&&s.position.y<.39),t=ul(256,384,(s,r,o)=>{function a(l,h,u,c,d){s.save(),s.translate(r*(.5+l/3.65),o*(.5+h/5.92)),s.scale(r*u/3.65,o*c/5.92);let p=s.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,"rgba(0,0,0,"+d+")"),p.addColorStop(.43,"rgba(0,0,0,"+d*.77+")"),p.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=p,s.fillRect(-1,-1,2,2),s.restore()}a(0,0,1.64,2.86,.6);for(let l of e){let h=l.position;a(h.x,h.z,.48,.52,.8),a(h.x,h.z,.25,.19,1)}}),i=new kt(new hn(3.65,5.92),new cn({map:t,transparent:!0,depthWrite:!1}));return i.position.y=.011,i.rotation.x=-ms*.5,i.renderOrder=-3,i}function Ed(n,e){for(let t of n.children){if(t.material?.uniforms?.showroom){let i=t.material.uniforms;i.showroom.value=e,i.cabinTex.value=null,i.paneSize.value.set(0,0)}t.rotation.order==="YXZ"&&t.rotation.set(0,0,0,"YXZ")}}var ef=class{async texturesReady(){await Promise.all(D1.values())}constructor(e){this.canvas=e,this.r=new Oh({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new Fn(50,1,.08,375),this.m=new Fn(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e,t={},i=0){let{paint:s,rims:r,wing:o,wrap:a,kit:l,plate:h}=t||{},u=JSON.stringify([i,e,s,r||0,o||0,a||0,l||0,h||""]),c=this.cars.get(u),d=c||Vh(e,t||{});if(c&&this.cars.delete(u),this.cars.set(u,d),this.cars.size>4){let p=this.cars.keys().next().value;Vy(this.cars.get(p)),this.cars.delete(p)}return Ed(d,0),d}resize(e,t,i=1){this.w=e,this.h=t,this.quality=i,this.c.aspect=e/t,this.sizeFor(!!this.fit)}sizeFor(e){let{w:t,h:i,quality:s}=this,r=e?Math.min(Math.max(devicePixelRatio||1,[1.08,1.85,2.3][s]),3,Math.sqrt([95e4,225e4,36e5][s]/t/i)):Math.min(devicePixelRatio||1,2.5,Math.sqrt([55e4,105e4,22e5][s]/t/i));this.canvas.width===Math.floor(t*r)&&this.canvas.height===Math.floor(i*r)||(this.r.setSize(Math.floor(t*r),Math.floor(i*r),!1),this.c.updateProjectionMatrix())}interior(){let{car:e,look:t}=this.fit?{car:this.garageId,look:this.garageLook}:this.opt;return this.room||(this.room=new jh(e,t)),this.room}clear(){this.room?.dispose(),this.room=null,this.player&&Ed(this.player,0);for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(i){i&&!e.has(i)&&(i.dispose(),e.add(i))},e=new Set;this.scene.traverse(i=>{(i.isMesh||i.isSprite)&&(i.isMesh&&t(i.geometry),t(i.material.map),t(i.material))})}this.fit=null,this.floor=null,this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null,this.player=null,this.rival=null}garage(e,t={}){this.clear(),this.canvas.style.display="block",this.scene=L1(),this.player=this.car(e,t),this.scene.add(this.player),this.player.visible=!0;let i=new os(16737088,2.2);i.position.set(-1,2,-6),this.scene.add(i),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015}),Ed(this.player,1),this.garageId=e,this.garageLook=t,this.fit=qy(this.player),this.floor=Yy(this.player),this.scene.add(this.floor),this.sizeFor(!0)}showroom(e,t=0,i=0,s=!1,r=900){if(t===5){this.interior().inspect(this.r,e,i,s,{rpm:r,gear:0,steer:0,speed:0});return}let o=this.c,a=this.r,l=Math.pow(Math.cos(e),10),h=Math.max(this.fit.distance,this.fit.radius*Math.hypot(1,1/(.565*k1*Math.min(2.42,o.aspect)))*(1-.15*l));if(t===0)o.fov=32,o.position.set(h*Math.sin(e),h*fl,h*Math.cos(e)),o.lookAt(0,0,0),o.setViewOffset(this.w,this.h,-this.w*.14,-this.h*.15,this.w,this.h);else{let c=this.garageId,d=[2.215,2.215,2.215,1.98,2.215,2.079,2.14,2.215,2.015,2.045][c],p=[2.23,2.23,2.23,1.895,2.23,2.23,2.17,2.23,2.02,1.9][c],g=t===1,v=t===3,m=t===2,f=this.player.children.find(F=>F.rotation.order==="YXZ"&&F.position.x<0&&F.position.z<0),M=g?[0,o.aspect>1.75?.574:.631,0]:v?[-.82,.39,f?.position.z??-1.285]:m?[-.32,[.455,.455,.56,.55,.4,.605,.475,.57,.5,.47][c],-d+.17]:[-.29,.555,p-.15],S=g?Math.max(2.94,5.69/o.aspect):v?Math.max(1.14,1.62/o.aspect):Math.max(1.63,2.44/o.aspect),y=g?8.5:v?2.85:3.65,N=g?.164:v?.095:m?.19:.155;o.fov=Math.atan(S*.5/y)*360/ms,o.position.set(M[0]+y*Math.sin(e),M[1]+y*N,M[2]+y*Math.cos(e)),o.lookAt(...M),o.updateProjectionMatrix()}let u=this.player.children.find(c=>c.material?.uniforms?.paneSize)?.material.uniforms;if(u&&(u.paneSize.value.set(0,0),u.cabinTex.value=null,t!==3&&this.quality!==0)){let c=this.roomTarget||(this.roomTarget=new _i(8,8)),d=Math.min(1,(t?1152:760)/a.domElement.width);c.setSize(Math.max(32,Math.round(a.domElement.width*d)),Math.max(32,Math.round(a.domElement.height*d))),this.interior().glass(a,o,c,u)}if(this.quality!==0&&t<2){let c=this.reflection||(this.reflection=Xy()),d=c.mirror,p=Math.min(1,820/this.w),g=Math.max(64,Math.round(this.w*p)),v=Math.max(40,Math.round(this.h*p));d.setSize(g,v),c.mat.uniforms.stepSize.value.set(1/g,1/v),c.mat.uniforms.baseY.value=t===1?.305:.35,this.floor.visible=!1,this.player.scale.y=-1,a.setRenderTarget(d),a.render(this.scene,o),this.player.scale.y=1,this.floor.visible=!0,a.setRenderTarget(null),a.render(c.scene,c.screen),a.autoClear=!1,a.clearDepth()}a.render(this.scene,o),a.autoClear=!0,o.clearViewOffset()}setup(e,t,i){this.clear(),this.sizeFor(!1),this.canvas.style.display="block",zy(e),this.track=e,this.opt=t,this.scene=L1(),this.player=this.car(t.car,t.look),this.scene.add(this.player);let s=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1;this.rival=i.bot?this.car(s,t.rivalLook,1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let r=U1("sky"+(t.day?t.rain?3:2:t.route===1||t.route===4?1:0));r.wrapT=is,r.wrapS=Uo,r.colorSpace=$t,r.image&&(r.needsUpdate=!0),this.scene.background=r,this.set=Wy(this.scene,e,t)}race(e,t,i,s=!1,r=0,o=null){let a=this.c,{p:l,bot:h}=e,u=this.track,{day:c,rain:d}=this.opt,{u:p,chunks:g}=this.set,v=(Z,J)=>{let be=jn(u,J.s,J.x,.024),ce=Math.atan2(jn(u,J.s+1,J.x).y-jn(u,J.s-1,J.x).y,2);return Z.position.set(be.x,be.y,be.z),Z.rotation.set(ce,-be.a-J.yaw,J.steer*J.speed*32e-5,"YXZ"),Z.userData.update({s:J.s,period:this.opt.route===1?46:40,speed:J.speed,brake:J.brake,steer:J.steer,rain:d,night:!c,dt:t}),be},m=v(this.player,l),f=m.a,M=i===3,S=i===1||M,y=i===2;if(h){let Z=h;if(h.finishTime!=null){let J=e.time-h.finishTime;Z={...h,s:u.length+Math.min(41,J*h.speed/3.6),brake:1,speed:Math.max(0,h.speed-J*16)}}v(this.rival,Z),this.rival.visible=Z.s>l.s-130&&Z.s<l.s+195}for(let Z of g)Z.group.visible=Z.start-238<l.s&&Z.start+(s?208:116)>l.s;p.carLoc.value.set(m.x,m.y,m.z),p.dir.value.set(Math.sin(f+l.yaw),0,-Math.cos(f+l.yaw));let N=l.speed/155,F=S?0:Qh((r-1)*.5,0,1),C=h&&!S&&!o?Qh(1-l.s/16,0,1):0,U=C*C*(3-2*C),R=Qh(2-a.aspect,0,1),P=U*(.75+1.2*R),L=(S?-.72:y?8.85:6.55+N*.3)+F*1.8+U*(.97+1.7*R*R),T=f+l.yaw*(S?.82:.42)-F*(.33-.16*R),D=S?1.31:y?3.73:2.16+.16*N,B=jn(u,l.s-L,0,D+F*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),a.position.set(m.x+Math.cos(f)*P-Math.sin(T)*L,B.y+(Math.random()-.5)*this.shake,m.z+Math.sin(f)*P+Math.cos(T)*L);let X=jn(u,l.s+(S?14:12)-F*5,l.x*(S?.95:.85)+P,S?.54:y?-.78:-.15);M&&(a.position.x+=Math.cos(f)*.35,a.position.z+=Math.sin(f)*.35,a.position.y-=.13,X.x+=Math.cos(f)*.35,X.z+=Math.sin(f)*.35,X.y-=1.06),a.lookAt(X.x+Math.cos(f)*l.yaw*4,X.y,X.z+Math.sin(f)*l.yaw*4),a.rotateZ(.016*l.steer*N),a.fov=(S?62:y?49:48)+5*N+Math.max(0,1.65-a.aspect)*13,a.updateProjectionMatrix();let I=this.scene.background,Y=(Z,J,be,ce)=>{let Ae=2*Math.atan(Math.tan(be*ms/360)*J)/2.05,Q=be/72;I.repeat.set(Ae,Q),I.offset.set(.5-Ae/2+Z/2.05,.5-Q/2+ce)};Y(f,a.aspect,a.fov,(X.y-a.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),this.player.visible=!S,o&&o(a,Y);let H=this.r;if(H.render(this.scene,a),M&&this.interior().race(H,l,c,this.opt.route===1?46:40,d,e.time-r),s){let Z=H.domElement.width,J=H.domElement.height,be=Math.floor(Math.min(.234*Z,.475*J)),ce=Math.floor(be/4.18),Ae=Math.round((Z-be)*.5),Q=Math.floor(J*.966-ce),te=this.m;te.aspect=be/ce,te.updateProjectionMatrix();let fe=jn(u,l.s-22,l.x,.8);te.position.set(m.x,m.y+1.46,m.z),te.lookAt(fe.x,fe.y,fe.z),te.projectionMatrix.elements[0]*=-1,this.player.visible=!1,Y(f+ms,te.aspect,31,0),H.setViewport(Ae,Q,be,ce),H.setScissor(Ae,Q,be,ce),H.setScissorTest(!0),H.render(this.scene,te),H.setScissorTest(!1),H.setViewport(0,0,Z,J),this.player.visible=!S}}};var ln="\u963F\u7FD4",Kt="\u963F\u5A77",ki="\u5FB7\u53D4",tf="\u5609\u96EF",st=(n,e="",t="",i="",s={})=>({image:n,who:e,words:t,fx:i,...s}),Ht=(n,e,t,i={})=>st(n,"","",t,{sec:e,...i}),Nn=(n,e,t,i={})=>Ht(n,e,t,i),nf=(n,e,t,i,s={})=>st(n,"","","",{id:i,prompt:e,options:t,...s}),Cd=(n,e,t,i={})=>st(n,"","","",{label:e,action:t,...i}),$i=(n,e,t)=>({k:n,a:e,b:t}),mr=(n,e,t)=>[n,e,t],Zy=(n,e,t=1.85)=>Ht("slate",t,"impact",{label:n,at:e}),eo=(n,e,t,i,s,r,o,a,l,h,u,c)=>({title:n,spot:e,at:t,cover:i,route:s,reverse:r,day:o,rain:a,ai:l,pre:h,post:u,tag:c}),oa=[eo("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[Nn("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),Ht(24,.68,"click",{flash:!0}),Ht(23,.56,"ignition"),Nn("pass",2.23,"pass"),Zy("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),Ht(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),st(15,ki,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),Ht(13,1.1,"keys"),st(14,ln,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),st(0,ki,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),Cd(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),Ht(25,1.45,"ignition"),st(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),st(2,Kt,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),nf(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),st(2,Kt,$i("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),st(1,ln,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),st(2,Kt,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),Ht(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[Ht(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),st(17,Kt,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),st(18,ln,"\u6574\u597D\u5497\u5587\u3002"),st(3,Kt,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),Ht(18,1.38,""),st(19,ln,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),st(17,Kt,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),st(4,Kt,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),eo("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[Nn("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),st(5,tf,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),st(4,Kt,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),nf(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),st(17,Kt,$i("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),st(1,ln,$i("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),Ht(24,1.4,"radio"),Nn("launch",2.8,"ignition")],[st(17,Kt,mr($i("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),st(18,ln,mr($i("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),st(17,Kt,mr($i("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),Ht(19,1.8,"rain",{weather:!0}),st(3,Kt,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),st(1,ln,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),st(2,Kt,"\u2026\u2026\u5187\u558E\u3002"),Ht(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),eo("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[st(5,tf,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),st(3,ln,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),st(5,tf,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),Ht(14,1.75,"rain"),st(15,ki,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),st(1,ln,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),st(15,ki,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),Ht(25,1.3,"ignition")],[Ht(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),st(7,ki,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),Cd(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),st(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),st(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),st(7,ki,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),st(14,ln,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),st(7,ln,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),Ht(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),eo("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[Nn("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),st(6,ln,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),st(26,Kt,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),st(27,ln,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),st(4,Kt,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),Ht(24,1.12,"click"),Nn("pass",2.6,"pass")],[st(6,Kt,mr("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),st(27,ln,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),st(26,Kt,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),st(6,Kt,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),nf(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),st(6,Kt,$i("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),st(27,ln,"\u5C0D\u5514\u4F4F\u3002"),Ht(26,2.5,"rain",{weather:!0}),st(6,Kt,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),eo("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[st(18,ln,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),st(17,Kt,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),st(18,ln,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),st(3,ln,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),st(4,Kt,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),Ht(23,.83,"click"),st(5,tf,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),Nn("duel",2.87,"duel")],[st(17,Kt,mr("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),st(18,ln,mr("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),Ht(19,1.44,""),st(17,Kt,"\u597D\u5440\u3002"),st(18,ln,"\u2026\u2026\u5413\uFF1F"),st(3,Kt,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),Ht(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),eo("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[Ht(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),st(8,ki,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),st(29,Kt,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),st(28,ln,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),st(8,ki,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),Nn("sweep",3.15,"pass")],[Cd(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),Ht(21,1.2,"click"),st(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),st(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),st(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),Ht(28,2.5,""),st(8,ki,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),st(28,ln,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),Ht(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),eo("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[Ht(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),st(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),st(29,Kt,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),st(28,ln,"\u9EDE\u89E3\u5440\uFF1F"),st(29,Kt,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),nf(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),st(29,Kt,$i("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),Nn("launch",2.6,"ignition")],[st(10,Kt,mr("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),st(28,ln,mr("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),st(29,Kt,$i("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),Ht(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),st(30,ki,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),st(11,ln,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),st(30,ki,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),Ht(12,1.4,"garage"),st(11,ln,$i("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),Ht(13,1.12,"keys"),st(11,Kt,$i("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),st(31,ki,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),st(12,ln,"\u7559\u591A\u9663\u5566\u3002","garage"),Ht(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],Jy=[[Nn("sweep",3.35,"pass")],[Nn("duel",2.8,"duel"),Ht(24,.62,"click"),Nn("home",3.05,"pass")],[Nn("sweep",3.2,"pass",{weather:!0})],[Ht(23,.65,"ignition"),Nn("duel",2.7,"duel",{weather:!0}),Nn("home",2.9,"pass",{weather:!0})],[Nn("pass",2.55,"pass"),Ht(24,.8,"click"),Nn("home",2.65,"duel")],[Ht(28,1.56,"crowd")],[Nn("duel",3.15,"duel"),Ht(23,.56,"click"),Nn("pass",2.27,"pass"),Nn("home",3.47,"duel")]];oa.forEach((n,e)=>n.raceShots=Jy[e]);var Jt=n=>document.getElementById(n),yf=Jt("app"),Ys=Jt("over"),rf=Jt("cover"),Ld=Jt("fx"),gr=Ld.getContext("2d"),ji=(n,e,t)=>Math.max(e,Math.min(t,n)),vr=n=>("0"+n).slice(-2),H1=n=>vr(Math.floor(n/6e4))+":"+vr(Math.floor(n/1e3)%60)+"."+("000"+n%1e3).slice(-3),di=n=>n==null?"\u2014":H1(Math.floor(n*1e3)),W1=new FontFace("Race","url("+ART.race+")");document.fonts.add(W1);W1.load();var $y={inspect:"M21 21l-6-6m2.5-5A7.5 7.5 0 1 1 2.5 10a7.5 7.5 0 0 1 15 0ZM10 6.5v7M6.5 10h7",league:"M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v5M6 21h12M9 19h6",car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},tn=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+$y[n]+'"/></svg>',Ft=(n,e,t="",i="")=>'<button data-a="'+n+'" class="'+t+'" '+(i?'aria-label="'+i+'"':"")+">"+e+"</button>",Ws=(n,e,t)=>Ft(n,tn(e),"round",t),xr=tn("go"),ca=n=>'<div class="eyebrow">'+n+"</div>",_f=(n,e,t="")=>'<header class="top"><div class="row">'+Ft("back",tn("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+n+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",ha=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"],["\u5C71\u9802","THE PEAK",3.2,"\u5C71\u9802\u5EE3\u5834","\u8584\u6276\u6797\u9053"],["\u6E05\u6C34\u7063","CLEAR WATER BAY",3.8,"\u9F8D\u8766\u7063","\u5927\u5773\u9580"]],q1=n=>n.route===1||n.route===4?n.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":n.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",ao=n=>ha[n.route][0]+" \xB7 "+q1(n),gl=n=>(n.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(n.rain?"\u96E8\u5929":"\u4E7E\u5730"),Ky=n=>ao(n)+"\u3000"+ha[n.route][2].toFixed(2)+" km\u3000"+gl(n),xl=null,X1={},jy={badges:{},choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},it={...jy};try{Object.assign(it,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function so(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(it))}catch{}}Pf(it,Dl(it));(!it.badges||typeof it.badges!="object")&&(it.badges={});Sound.mute(it.muted);var Xn=0,Vd="story",hf=!1,O1="",ua=null,sf=0,Dd=new Map;function Y1(n,e){return[n.route,+n.reverse,+n.day,+n.rain,+n.assist,n.car,e,Ll(yn.bank[n.car][e].tune)].join(".")}function Z1(n){return["A","B"].map((e,t)=>e+"\u3000"+di(Dd.get(Y1(n,t)))).join("\u3000\uFF0F\u3000")}var ff={route:0,reverse:!1,day:!1,rain:!1,ai:0},zt="home",Qi="",At="story",vn=it.ch,Qy="pre";var uf=2,ui=!1,zi,Mi,vl,Ud,Vn,gs,Xt,St,no=0,dl=0,Nd=1,Fd=0,of,df=0,to=0,kd=0,J1={route:0,reverse:!1,day:!1,rain:!1,ai:2},pf="home",yn={car:0,tune:0},fn=-.87,Oi=null,ro=new Map,Hs=new Set,yl={throttle:0,brake:0},aa=null,_l=null,qs=()=>At==="test"&&_l!==null?_l:it.cam,bf=()=>it.mirror&&(qs()===1||qs()===3);function Gd(){let n=innerWidth,e=innerHeight;vl=n<e,zi=Math.max(n,e),Mi=Math.min(n,e),Ud=Math.min(zi/100,Mi/51),document.documentElement.style.fontSize=Ud+"px",Jt("game").classList.toggle("turn",vl),Jt("game").style.width=zi+"px",Jt("game").style.height=Mi+"px",Ld.width=zi,Ld.height=Mi,Vn?.resize(zi,Mi,it.quality),ua=null,(zt==="pause"||zt==="finish")&&Xt&&Vn.race(Xt,0,qs(),bf())}addEventListener("resize",Gd);Gd();function lo(){ro.clear(),Hs.clear(),aa=null,yl={throttle:0,brake:0},Oi=null}function _r(n,e,t="",i="center",s=""){xl?.dispose(),xl=null,lo(),Ys.innerHTML="",Qi="",gr.clearRect(0,0,zi,Mi),Vn?.scene&&n!=="race"&&n!=="garage"&&Vn.clear(),zt=n,rf.className=s,rf.style.backgroundImage=t?"url("+ART[t]+")":"",rf.style.backgroundPosition=i,yf.innerHTML=e}function io(){Sound.scene("menu"),At="story",ui=!1,_r("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+Ws("audio",it.muted?"muted":"sound","\u97F3\u6548")+Ws("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?Ws("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["league","\u8ECA\u624B\u6311\u6230","RIVALS"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([n,e,t])=>Ft(n,"<b>"+tn(n)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner"><div class="garageLinks">'+Ft("classic","\u5C71\u8DEF\u7D93\u5178","hotGarage classicLink")+Ft("cabin","<small>NEW</small> \u99D5\u99DB\u5E2D","hotGarage")+Ft("garage",tn("car")+"\u6211\u7684\u8ECA\u623F"+tn("right"),"smallBtn openShop")+'</div><div class="en" style="margin-top:.7rem">'+nn[it.car][0]+" \xB7 "+(it.slots[it.car]?"B":"A")+"\u3000"+n0(it.tune,it.car)+"</div></div></section>","hero","77% 50%")}function bl(){At="story",ui=!1,Sound.scene("story");let n=oa[vn],e=vn===6?"TEAM":n.ai?"DUEL":"SOLO";_r("selector",'<div class="veil darkside storyVeil"></div>'+_f("\u56DE\u7A0B\u7559\u71C8","STORY",Ft("watch",tn("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+ca("CHAPTER "+vr(vn)+"\u3000/\u3000"+e)+"<h1>"+n.title+"</h1><p>"+n.tag+'</p><div class="sub">'+tn("pin")+n.spot+'\u3000<span class="num">'+n.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(it.clears).length+" / 7\u3000"+(it.clears[vn]?di(it.clears[vn].time):"")+'</div><div class="chIdx">'+oa.map((t,i)=>Ft("ch"+i,i>it.ch?tn("lock"):vr(i),(i===vn?"on ":"")+(it.clears[i]?"done":""),"\u7AE0\u7BC0 "+i)).join("")+'</div></div><div class="chBtns">'+(it.clears[vn]?Ft("brief","\u91CD\u8DD1","flat"):"")+Ft("chapter",(it.clears[vn]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+xr,"primary")+"</div></div>","frame"+n.cover,"center 40%"),wd(n)}function pl(n="pre"){Qy=n,Sound.scene("story"),_r("dialogue","");let e=oa[vn];xl=E1({ch:e,chapter:vn,part:n,watch:ui,choices:ui?X1:it.choices,outcome:ui?2:uf,getView:()=>Hd(!0)?Vn:null,exit:()=>{ui=!1,vn=Math.min(it.ch,vn),bl()},done:()=>{ui||so(),n==="pre"?ui?(uf=2,pl("post")):Bi():vn===6?(ui||(it.end=!0,so()),e_()):(vn++,ui?pl():bl())}})}function e_(){Sound.scene("story"),_r("end",'<div class="veil darkside"></div><div class="chS enter">'+ca("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+Ft("home","\u56DE\u4E3B\u9078\u55AE","flat")+Ft("story","\u7AE0\u7BC0\u9078\u64C7"+xr,"primary")+"</div>","frame31")}function $1(n,e,t){return'<div class="buttons">'+e.map((i,s)=>Ft(n+s,i,s===Number(t)?"on":"")).join("")+"</div>"}var Ki=(n,e,t,i)=>'<div class="buttonrow"><span>'+n+"</span>"+$1(e,t,i)+"</div>";function t_(n){let e=Mr(n.route,n.reverse).points.filter((h,u)=>u%6===0),t=e.map(h=>-h.z),i=e.map(h=>h.x),s=Math.min(...t),r=Math.min(...i),o=Math.min(385/(Math.max(...t)-s),120/(Math.max(...i)-r)),a=e.map(h=>[13+(-h.z-s)*o,14+(h.x-r)*o].map(Math.round)),l=a.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+a.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+a[0][0]+'" cy="'+a[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var K1=n=>n===1?0:1,Ml=n=>[At,n.route,+n.reverse,+n.day,+n.rain,n.ai,n.car,Ll(n.tune),+n.assist].join(".")+(At==="duel"&&n.rival!=null&&n.rival!==K1(n.car)?".vs"+n.rival:""),Sl=null;function n_(){Qi="duelCar";let n=nn.map((e,t)=>Ft("opp"+t,'<img src="'+ART["model"+t]+'" alt=""><b>'+e[0]+"<i>"+mo[t][0]+"</i></b><span>"+e[2]+"</span>",t===Sl?"on":"",e[0]+" "+e[2])).join("");Ys.innerHTML='<div class="panelShade"><section class="panel rivalPicker"><h2>\u5C0D\u624B\u5EA7\u99D5 <span class="en">VERSUS</span>'+Ft("oppAuto","\u9810\u8A2D\u5C0D\u624B","smallBtn"+(Sl===null?" on":""))+Ws("close","close","\u95DC\u9589")+'</h2><div class="rivalGrid">'+n+"</div></section></div>"}var j1=["\u91D1","\u9280","\u9285"];function Q1(n){let e=[123,112,134,137,132][n.route]*(n.reverse?1.028:1)*(n.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function em(n,e){return'<div class="medals">'+Q1(n).map((t,i)=>'<span class="m'+i+(e&&e<=t?" earned":"")+'"><i>'+j1[i]+'</i><b class="num">'+di(t).slice(0,5)+"</b></span>").join("")+"</div>"}var tm=n=>"sky"+(n.day?n.rain?3:2:[1,4].includes(n.route)?1:0),Od=["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B","\u738B\u724C"];function la(){At="league",Sound.scene("menu");let n=ei[Xn],e=vs(it,Xn),t=ei.reduce((a,l,h)=>a+Df(vs(it,h)),0),i=Math.floor(Xn/5),s=ei.map((a,l)=>Math.floor(l/5)!==i?"":Ft("event"+l,'<b class="en">'+vr(l+1)+'</b><img src="'+ART["rival"+l]+'" alt=""><span><strong>'+a.name+"</strong><em>"+ha[a.route][0]+"\u3000"+nn[a.rival][0]+'</em></span><span class="starLine">'+Lf(vs(it,l))+"</span>",l===Xn?"focus":"")).join(""),r=["\u7387\u5148\u885D\u7DDA","\u9650\u6642 "+di(n.limit).slice(0,5),"\u5168\u7A0B\u96F6\u78B0\u649E"].map((a,l)=>'<span class="'+(e&1<<l?"won":"")+'"><i>\u2605</i>'+a+"</span>").join(""),o='<article class="fighter enter" style="--rival:'+Sr(n.rivalLook.paint)+'">'+ca("RIVAL\u3000"+vr(Xn+1)+"\u3000 /\u3000"+nn[n.rival][0])+'<div class="fighterName"><img class="rivalShow" src="'+ART["rival"+Xn]+'" alt="'+n.alias+" "+nn[n.rival][0]+'"><strong>'+n.name+"</strong><em>"+n.alias+"</em></div><p>"+n.quote+'</p><div class="fighterCourse">'+ao(n)+"\u3000\uFF0F\u3000"+gl(n)+"\u3000\uFF0F\u3000"+Od[n.ai-1]+'</div><div class="goals">'+r+'</div><div class="leagueFoot"><span class="bonus">'+tn("car")+(e&1?"\u5DF2\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F":"\u8D0F\u53D6 "+nn[n.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F")+"</span>"+Ft("challenge","\u6311\u6230"+n.name+xr,"primary")+"</div></article>";_r("league",'<div class="veil leagueShade"></div>'+_f("\u8ECA\u624B\u6311\u6230","RIVALS",'<span class="tally"><b>\u2605</b> '+t+" / 30</span>"+Ft("garage",tn("car")+wr(it),"smallBtn"))+'<div class="lineup">'+Uf(i,"cup")+s+"</div>"+o,tm(n),"center 43%")}function Bi(){let n=At==="story",e=At==="test",t=At==="league",i=n?oa[vn]:t?ei[Xn]:e?ff:J1,s=ha[i.route],r=n&&!hf,o=e?Gi(yn):it;if(St={...i,car:r?0:e?yn.car:it.car,tune:r?0:o.tune,look:r?{}:ga(o.look),ai:At==="clock"||e?0:i.ai,assist:it.assist},Sound.scene(n?"story":"menu"),n&&i.ai&&(St.rival=1),At==="duel"&&(St.rival=Sl??K1(St.car),St.rival===St.car)){let g=ei.find(v=>v.rival===St.car);St.rivalLook={...g.rivalLook},St.look.paint===St.rivalLook.paint&&(St.rivalLook.paint=13821420)}let a=n?"\u51FA\u767C\u524D":e?"\u8A66\u8ECA":t?"\u8ECA\u624B\u6311\u6230":At==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",l=n?"CH. "+vr(vn)+" \u30FB "+i.title:e?"TEST DRIVE":t?"RIVALS\u3000\uFF0F\u3000"+i.name:At==="clock"?"TIME ATTACK":"VERSUS",h=it.times[Ml(St)],u=ca("ROUTE\u3000"+vr(i.route+1)+"\u3000/\u3000"+s[1])+"<h2>"+ao(i)+'</h2><div class="sub">'+s[i.reverse?4:3]+"\u3000\u2192\u3000"+s[i.reverse?3:4]+"\u3000 /\u3000 "+s[2].toFixed(2)+" km</div>"+t_(i)+'<div class="tiny">'+(e?"\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000"+Z1(St):'\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+di(h)+"</b>")+"</div>",c=n?'<div class="sub">'+gl(i)+"\u3000\uFF0F\u3000"+(r?"\u539F\u88DD T24":wr(it))+'</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(vn===6?"\u62CD\u6A94\u3000\u963F\u5A77":i.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA"+q1(i))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(vn===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":i.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':t?ca("VS\u3000"+nn[i.rival][0])+"<h2>"+i.name+"\u3000\uFF0F\u3000"+Od[i.ai-1]+"</h2><p>"+gl(i)+"\u3000\u30FB\u3000"+wr(it)+'</p><div class="goalrows">\u7387\u5148\u885D\u7DDA\u53EF\u7372\u5F97\u5C0D\u624B\u7684\u8ECA\u968A\u6B3E\u5F0F\u3002<br>\u9650\u6642 '+di(i.limit).slice(0,5)+" \u53CA\u96F6\u78B0\u649E\u5404\u6709\u4E00\u661F\u3002<br>\u6BCF\u9805\u76EE\u6A19\u53EF\u5206\u958B\u5B8C\u6210\u3002</div>":'<div class="routeOptions">'+$1("route",ha.map(g=>g[0]),i.route)+"</div>"+Ki("\u65B9\u5411","rev",[1,4].includes(i.route)?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],i.reverse)+Ki("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],i.day)+Ki("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],i.rain)+(At==="duel"?Ki("\u96E3\u5EA6","level",Od,i.ai-1):e?'<div class="tryNote">'+wr(yn)+"\u3000\u30FB\u3000\u8A66\u8ECA\u4E0D\u8A08\u5165\u500B\u4EBA\u7D00\u9304</div>":em(St,h)),d=At==="duel"?Ft("duelCar",'<img alt="" src="'+ART["model"+St.rival]+'">\u5C0D\u624B\u3000'+nn[St.rival][0]+tn("right"),"smallBtn oppCard","\u9078\u64C7\u5C0D\u624B\u5EA7\u99D5"):"",p=n?Ft("own",tn("car")+(hf?"\u7528\u5287\u60C5\u539F\u8ECA":"\u7528\u6211\u7684 "+nn[it.car][0]),"smallBtn"):e?"":Ft("garage",tn("car")+wr(it)+"\u3000\u6539\u8ECA","smallBtn");_r("brief",'<div class="veil menuBg"></div>'+_f(a,l,d+p+Ws("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+u+'</div><div class="optionList">'+c+Ft("start",(e?"\u958B\u59CB\u8A66\u8ECA":"\u958B\u59CB\u6BD4\u8CFD")+xr,"primary")+"</div></section>",n?"frame"+(i.day?9:i.ai?4:1):tm(i))}function Hd(n=!1){if(Vn)return!0;try{let e=Jt("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?Vn=new ef(e):Vn=new Xh(e),Vn.resize(zi,Mi,it.quality),!0}catch(e){return n||(console.error(e),wl("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}var qt=0,B1=0,Rd=0,yr=0,oo=!1,nm=0;function im(){ua=fn;let n=qt===5?Sound.previewRpm():0;nm=n,Vn.showroom(fn,qt,yr,oo,n||940),qt===5&&!Vn.lite&&(rf.style.backgroundPosition=50+22*Math.sin(fn)+ +oo*19+"% "+(50-yr*38)+"%")}var sm=[0,0,-2.72,-1.51,-.43],i_=[0,0,.62,.65,.65];function mf(n){if(qt===5)return oo?ji(n,-1.08,1.08):ji(n,-1.23,1.18);if(qt<2)return n;let e=sm[qt],t=i_[qt];return ji(n,e-t,e+t)}function s_(){let n=Gi(yn).look.trim||0,e=ho[n],t=ho.map((i,s)=>'<button class="swatch" data-a="trim'+s+'" aria-pressed="'+(n===s)+'"><i style="--chip:'+Sr(i.accent)+'"></i>'+i.name+"</button>").join("");return'<div class="trimMenu"><button class="smallBtn" data-a="chooseTrim" aria-expanded="false" aria-controls="swatches"><i style="--chip:'+Sr(e.accent)+'"></i>\u5167\u98FE\u30FB'+e.name+tn("down")+'</button><div id="swatches" hidden>'+t+"</div></div>"}function gf(n){let e=Jt("swatches");e&&(e.hidden=!n,e.previousElementSibling.setAttribute("aria-expanded",String(n)))}function r_(){let n=nn[yn.car],e=mo[yn.car],t=Ft("rotateL",tn("left"),"round","\u5411\u5DE6\u8F49")+Ft("rotateR",tn("right"),"round","\u5411\u53F3\u8F49");return'<div class="viewer'+(qt===5?" inCabin":"")+'"><div id="spin" aria-label="\u62D6\u52D5\u4EE5\u8F49\u52D5\u8996\u89D2"></div><header>'+Ft("back",tn("left")+" \u8ECA\u623F","back")+'<span class="en">'+n[0]+"</span>"+(qt===5?s_():"<span>"+n[2]+"\u3000"+e[0]+"</span>")+"<div>"+(qt===5?Ft("seatTest",tn("play")+" \u8A66\u8ECA","smallBtn takeDrive")+(Vn.lite?"":Ft("turnSeat",oo?"\u770B\u5100\u9336":"\u770B\u5EA7\u6905","smallBtn")):"")+Ft("revSound",tn(it.muted?"muted":"sound")+" \u8A66\u807D","smallBtn listenFull")+(qt===5&&Vn.lite?"":t)+"</div></header><nav>"+Ft("previousCar",tn("left")+" \u4E0A\u4E00\u6B3E","browse")+["\u5168\u8ECA","\u8ECA\u982D","\u8F2A\u5708","\u8ECA\u5C3E","\u8ECA\u5EC2"].map((i,s)=>Ft("detail"+(s+1),i,qt===s+1?"active":"")).join("")+Ft("nextCar","\u4E0B\u4E00\u6B3E "+tn("right"),"browse")+"</nav></div>"}function fa(n){n===5&&(yr=0,oo=!1),!qt&&n&&(B1=fn,Rd=fn),qt===1&&(Rd=fn),qt=n,fn=qt===1?Rd:qt===0?B1:qt===5?0:sm[qt],xs()}function xs(){if(!Hd())return;Sound.scene("garage");let n=Gi(yn),e=JSON.stringify([yn.car,n.look]),t=zt==="garage"&&e===O1,i=Object.fromEntries(["left","right","check","replay","duel","sound","muted","inspect"].map(s=>[s,tn(s)]));_r("garage",qt?r_():o0(yn,it,i),"workshop","center 52%",qt===5?"shopRoom viewRoom inGarage":qt?"shopRoom viewRoom":"shopRoom"),t||(Vn.garage(yn.car,n.look),O1=e),im()}function o_(n){let e=yn,t=Gi(e),i=t.look;if(n==="chooseTrim")return gf(Jt("swatches").hidden),!0;if(gf(!1),n==="turnSeat")return oo=!oo,fn=yr=0,xs(),!0;if(n==="inspect")return fa(1),!0;if(n==="revSound"){if(it.muted)return wl("\u904A\u6232\u5DF2\u975C\u97F3","\u8ACB\u5148\u5728\u4E3B\u9078\u55AE\u6216\u8A2D\u5B9A\u958B\u555F\u97F3\u6548\uFF0C\u5373\u53EF\u8A66\u807D\u5F15\u64CE\u8072\u3002"),!0;if(!Sound.rev(e.car,t.tune))return wl("\u97F3\u6548\u672A\u5C31\u7DD2","\u8ACB\u5148\u958B\u555F\u700F\u89BD\u5668\u97F3\u6548\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),!0;let r=yf.querySelector(".listen,.listenFull");return qt===5&&(ua=null),r.classList.remove("roar"),r.offsetWidth,r.classList.add("roar"),!0}if(n.startsWith("rotate")||Sound.stopRev(),qt&&(n==="previousCar"||n==="nextCar"))return e.car=(e.car+nn.length+(n==="nextCar"?1:-1))%nn.length,xs(),!0;let s=/^([a-z]+)(\d+)$/.exec(n);if(s&&!n.startsWith("letter")){let r=s[1],o=+s[2];if(r==="trim")return o?i.trim=o:delete i.trim,xs(),!0;if(r==="detail")return fa(o),!0;if(r==="car"||r==="fleet")r==="car"?e.car=o:Math.floor(e.car/5)!==o&&(e.car=5*o),fn=e.car===5?-2.24:-.97;else if(r==="tab")e.tab=o,o===3?fn=0:Math.abs(fn)<.05&&(fn=-.97);else if(r==="slot")e.slots[e.car]=o;else if(r==="surface")e.rain=!!o;else if(r==="preset")t.tune={...s0[o]},e.focus="tyres",e.rain=o===1;else if(["engine","tyres","gears","brakes"].includes(r))t.tune={...go(t.tune),[r]:o},e.focus=r;else if(r==="paint")r0(i,o);else if(["wrap","rims","wing","kit"].includes(r))i[r]=o,r==="rims"||r==="wrap"&&o===3?fn=-1.32:r==="wing"?fn=-.86:(r==="kit"||r==="wrap")&&(fn=-2.25);else return!1}else if(/^letter[A-Z0-9]$/.test(n))i.plate=Pl(i.plate+n.slice(-1));else if(n==="plateSpace")i.plate=Pl(i.plate+" ");else if(n==="eraseplate")i.plate="";else if(n==="eraseOne")i.plate=i.plate.slice(0,-1);else if(n==="team"){let r=ei.findIndex(o=>o.rival===e.car);vs(it,r)&1&&(t.look=ga({...ei[r].rivalLook,trim:t.look.trim,plate:t.look.plate})),fn=-1.01}else if(n==="factory")t.look=ga(),t.tune=0;else return n==="rotateL"||n==="rotateR"?(fn=mf(fn+(n==="rotateR"?1:-1)*(qt===5?-1:1)*(qt>1?.23:Math.PI/4)),!0):n==="test"||n==="seatTest"?(_l=n==="seatTest"?3:null,Vd=At,ff.rain=e.rain,At="test",Bi(),!0):!1;return xs(),!0}document.addEventListener("change",n=>{if(zt==="garage"&&n.target.id==="mixPaint"){let e=parseInt(n.target.value.slice(1),16);Number.isFinite(e)&&(Gi(yn).look.paint=e,xs())}});function z1(){Qi="settings",Ys.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+Ws("close","close","\u95DC\u9589")+"</h2>"+Ki("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],it.quality)+Ki("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],it.assist)+Ki("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F","\u8ECA\u5EC2"],it.cam)+Ki("\u8ECA\u5167\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],it.mirror)+Ki("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],it.auto)+Ki("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],it.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function wl(n,e){Qi="notice",Ys.innerHTML='<div class="panelShade"><section class="panel"><h2>'+n+"</h2><p>"+e+'</p><div class="op">'+Ft("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function af(){Qi="",Ys.innerHTML="",zt==="brief"&&Bi(),zt==="home"&&io()}var rm=()=>'<div class="race"><div class="hudL">'+(Xt.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+ao(St)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+Ws("camera","cam","\u66F4\u63DB\u93E1\u982D")+Ws("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+tn("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+tn("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+tn("up")+(it.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+tn("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',Wd=[],lf=0,cf=0,Bd="",Tl=0,qd=0,xf=5,Xd=0,Id=!1,Pd=()=>new Promise(n=>requestAnimationFrame(n));async function a_(){if(!Hd())return;Sound.scene("race"),Sound.fx("go");let n=++dl;if(zt="loading",lo(),Qi="",Ys.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+ao(St)+'</h2><div class="sub">'+gl(St)+"\u3000 /\u3000"+ha[St.route][2].toFixed(2)+" km</div></div>",await Pd(),await Pd(),dl===n)try{if(gs=Mr(St.route,St.reverse),Xt=Rl(gs,St),Vn.setup(gs,St,Xt),await Vn.texturesReady(),dl!==n||(Vn.race(Xt,0,qs(),bf(),3),await Pd(),dl!==n))return;Wd=[],lf=cf=0,Bd="",of=it.times[Ml(St)],Nd=1,Fd=df=to=kd=0,xf=5,Xd=0,qd=performance.now()+3210,Tl=performance.now(),no=-3.21,_r("race",rm()),Mf(),document.hidden&&Xs()}catch(e){console.error(e),Bi(),wl("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function Xs(){zt==="race"&&(zt="pause",lo(),Sound.scene("pause"),Ys.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+di(Xt.time)+"</span></h2><p>"+Ky(St)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+Ki("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],it.auto)+'<div class="op">'+Ft("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+Ft("retry","\u91CD\u65B0\u958B\u59CB","flat")+Ft("resume","\u7E7C\u7E8C"+tn("play"),"primary")+"</div></section></div>")}function Yd(){zt==="pause"&&(Ys.innerHTML="",zt="race",lo(),Sound.scene("race"),Tl=performance.now(),qd=Tl+Math.max(0,-no)*1e3,yf.innerHTML=rm(),xf=6,Mf())}function om(){if(dl++,Xt=null,gs=null,Sound.scene(At==="story"?"story":"menu"),At==="test"){At=Vd,xs();return}if(At==="league"){la();return}Bi()}function am(){let n=[3,2,0,1][qs()]??0;At==="test"&&_l!==null?_l=n:(it.cam=n,so()),Xd=Xt.time+1.45,Mf()}function lm(){let n=Array.from(ro.values()),e=(a,l,h)=>!!(n.includes(a)||Hs.has(l)||Hs.has(h)),t=e("left","ArrowLeft","KeyA"),i=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=Hs.has("ArrowDown")||Hs.has("KeyS")?1:yl.brake,o=r?0:it.auto||Hs.has("ArrowUp")||Hs.has("KeyW")?1:yl.throttle;for(let[a,l]of[["left",t],["right",i],["hand",s]])Jt(a).classList.toggle("on",l);return Jt("pedal").className=r?"brake":o?"gas":"",{steer:Number(i)-Number(t),throttle:o,brake:r,hand:s}}function l_(){let n=Jt("map").getContext("2d"),e=gs.points,t=Xt.p,i=e[Math.floor(t.s/2)],s=i.dir;n.clearRect(0,0,240,280),n.save(),n.translate(120,221),n.rotate(-s);let r=n.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),n.beginPath();for(let o=Math.max(0,Math.floor(t.s/2)-18);o<Math.min(e.length,t.s/2+125);o+=2)n.lineTo((e[o].x-i.x)*1.22,(e[o].z-i.z)*1.22);if(n.lineCap="round",n.lineJoin="round",n.lineWidth=13,n.strokeStyle="#0005",n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.stroke(),Xt.bot&&Math.abs(Xt.bot.s-t.s)<180){let o=e[Math.floor(Xt.bot.s/2)];n.beginPath(),n.arc((o.x-i.x)*1.22+Xt.bot.x,(o.z-i.z)*1.22,8,0,7),n.fillStyle="#ffc160",n.fill()}n.restore(),n.translate(120+t.x,221),n.rotate(t.yaw),n.beginPath(),n.moveTo(0,-19),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fillStyle="#fe2924",n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.setTransform(1,0,0,1,0,0)}function c_(){let n=Xt.p,e=Math.floor(n.s/2),t=gs.points,i=0,s=0;for(let h=e;h<Math.min(e+57,t.length);h++){let u=t[h].k;if(i&&u*i<=0)break;Math.abs(u)>.0048&&(i||(s=(h-e)*2),Math.abs(u)>Math.abs(i)&&(i=u))}let r=Qd(i,St.rain,St.car,St.tune),o=i&&n.speed>r+2&&s<Math.max(14,(n.speed*n.speed-r*r)/(25.92*n.spec.brakes*.83)+19),a=Jt("turnHint");a.className=o?"warn":"";let l=i?tn(i>0?"bendR":"bendL")+(o?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";a._markup!==l&&(a.innerHTML=l,a._markup=l)}function Mf(){let{p:n,bot:e,time:t}=Xt;if(Jt("timer").textContent=di(t),Jt("speed").textContent=Math.round(n.speed),Jt("gear").textContent="D"+n.gear,Jt("rpm").style.width=ji(n.rpm/80,0,100)+"%",Jt("loc").textContent=ao(St)+"\u3000"+((gs.length-n.s)/1e3).toFixed(2)+" km",Jt("progress").style.width=100*n.s/gs.length+"%",Jt("hit").style.opacity=ji(n.impact*3,0,1),Jt("mirror").className=bf()?"mirror":"",Jt("mirror").parentElement.classList.toggle("driversEye",qs()===3),e){let s=n.s-e.s;Math.abs(s)<.5&&(s=0),Jt("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let i=Math.ceil(-no);for(i!==xf&&(xf=i,Jt("count").innerHTML=i>3||i<0?"":"<span>"+(i||"GO")+"</span>",i>=0&&i<=3&&Sound.fx(i?"tick":"start"));n.s>=gs.length*(to+1)/3&&to<2;){let s=gs.length*(to+1)/3,r=cf+(t-cf)*ji((s-lf)/Math.max(1e-5,n.s-lf),0,1),o=it.sectors[Ml(St)]?.[to],a=o==null?null:r-o;Wd.push(r),to++,kd=t+2.5,Bd="\u7B2C "+to+" \u6BB5\u3000"+di(r)+(a==null?"":"\u3000"+(a>0?"+":"")+a.toFixed(2)+" s"),Jt("split").style.color=a==null?"white":a<=0?"#7effd6":"#ffd491"}cf=t,lf=n.s,kd>t?Jt("split").textContent=Bd:Jt("split").textContent=Xd>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2","\u53F3\u8EDA\u99D5\u99DB\u5E2D"][qs()]:t>1.15&&t<7.4&&n.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",l_(),c_()}function h_(){let n=Xt.p,e=Xt.bot,t=Xt.time;if(uf=Xt.won?0:1,Id=of==null||t<of,At==="test"){let l=Y1(St,yn.slots[St.car]);Dd.set(l,Math.min(t,Dd.get(l)??1/0))}if(Id&&At!=="test"&&(it.times[Ml(St)]=t,it.sectors[Ml(St)]=Wd.slice()),At!=="test"&&(it.plays++,e&&Xt.won&&it.wins++),At==="league"){let l=(Xt.won?1:0)|(t<=St.limit?2:0)|(n.hit===0?4:0),h=vs(it,Xn);sf=l&~h,it.badges[Xn]=h|l}if(At==="story"){let l=it.clears[vn];it.clears[vn]={time:Math.min(t,l?.time??1/0),won:Xt.won},it.ch=ji(Math.max(it.ch,vn+1),0,6)}so(),lo(),zt="finish",Sound.scene("finish"),Sound.fx(Xt.won?"win":"loss");let i=(l,h)=>"<span>"+l+"<b>"+h+"</b></span>",s=Q1(St).findIndex(l=>t<=l),r=At==="story"&&vn===6,o=At==="test"?"\u8A66\u8ECA\u5B8C\u6210":At==="league"?Xt.won?"\u64CA\u6557"+St.name:"\u6311\u6230\u672A\u6210":r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?Xt.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":At==="clock"&&s>=0?j1[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",a=At==="test"?Ft("exit","\u8FD4\u56DE\u8ECA\u623F"+xr,"primary"):At==="league"?Ft("exit","\u8ECA\u624B\u6311\u6230"+xr,"primary"):At==="story"?Ft("post","\u7E7C\u7E8C\u5287\u60C5"+xr,"primary"):Ft("exit","\u9078\u64C7\u8CFD\u9053"+xr,"primary");yf.innerHTML='<div class="veil menuBg"></div>'+_f("\u8CFD\u4E8B\u7D50\u679C","RESULTS",At==="test"?"":Ws("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+ca(At==="test"?"TEST DRIVE":At==="league"?"RIVALS\u3000/\u3000"+(Xn+1):Id?"PERSONAL BEST":"FINISH")+"<h1>"+o+'</h1><div class="num">'+di(t)+"</div>"+(At==="clock"?em(St,t):At==="league"?'<div class="resultsStars">'+Lf(vs(it,Xn))+" <span>"+(sf&1?"\u5DF2\u89E3\u9396 "+nn[St.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F":sf?"\u65B0\u589E "+Df(sf)+" \u661F":"\u7D2F\u7A4D\u9032\u5EA6")+"</span></div>":At==="test"?'<div class="practiceNote">\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000'+Z1(St)+"</div>":"")+'<div class="op">'+(At==="test"?Ft("retry","\u91CD\u8A66","flat")+Ft("swapTrial","\u8A66\u8DD1 "+(yn.slots[St.car]?"A":"B"),"flat"):Ft("retry","\u518D\u8DD1\u4E00\u6B21","flat"))+a+'</div></div><div class="stats"><h3>'+ao(St)+"</h3>"+(r?i("\u963F\u7FD4",di(t))+i("\u963F\u5A77",di(Xt.otherTime()))+i("\u5FB7\u8A18\u5408\u8A08",H1(Math.floor(t*1e3)+Math.floor(Xt.otherTime()*1e3))):i("\u5EA7\u99D5",nn[St.car][0])+(At==="test"?i("\u65B9\u6848",wr(yn)):i("\u5148\u524D\u6700\u4F73",di(of)))+(e?i("\u5C0D\u624B\u6642\u9593",di(Xt.otherTime())):""))+i("\u6700\u9AD8\u8ECA\u901F",Math.round(df)+" km/h")+i("\u78B0\u649E\u6B21\u6578",n.hit)+"</div></section>"}function V1(n,e){if(gr.clearRect(0,0,zi,Mi),!e&&zt!=="home")return;let t=e?Xt.p.speed:0;if(!(e&&!St.rain)&&!(e&&qs()===3)){gr.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",gr.lineWidth=Math.max(.65,Ud*.075),gr.beginPath();for(let i=0;i<(e?156:90);i++){let s=i*.48747%1,r=i*.614087%1,o=(r+n*(45e-5+s*45e-5))%1,a=(i*.72743+(1-o)*.077)%1,l=Mi*(.006+s*.022);gr.moveTo(a*zi,o*Mi),gr.lineTo(a*zi-l*.15+(a-.5)*t*.11,o*Mi+l+(o-.43)*t*.094)}gr.stroke()}}function cm(n){requestAnimationFrame(cm);let e=Math.max(1e-4,Math.min(.095,(n-Tl)*.001));if(Tl=n,zt==="home"){Qi||V1(n,!1);return}if(zt==="dialogue"){xl?.tick(e,n);return}if(zt==="garage"){(ua!==fn||qt===5&&(nm||Sound.previewRpm()))&&im();return}if(zt!=="race")return;let t=lm();no<0?no=Math.min(0,(n-qd)*.001):(no+=e,Xt.step(e,t));let{p:i,bot:s}=Xt;df=Math.max(df,i.speed),Nd!==i.gear&&(Nd=i.gear,Sound.fx("shift")),i.hit!==Fd&&(Fd=i.hit,Sound.fx("hit")),Sound.drive({car:St.car,tune:St.tune,rivalId:St.rival,speed:i.speed,rpm:i.rpm,throttle:t.throttle,brake:i.brake,slip:i.slip,rain:St.rain,rival:s&&!s.finishTime?s.s-i.s:null}),Vn.race(Xt,e,qs(),bf(),Math.max(0,-no)),Mf(),V1(n,!0),Xt.done&&h_()}function vf(){if(Qi)return af(),!0;switch(zt){case"home":return!1;case"garage":if(Jt("swatches")&&!Jt("swatches").hidden){gf(!1);break}if(qt){fa(0);break}pf==="brief"?Bi():pf==="league"?la():io();break;case"league":io();break;case"selector":case"end":io();break;case"dialogue":xl?.back();break;case"brief":At==="story"?bl():At==="test"?(At=Vd,xs()):At==="league"?la():io();break;case"loading":case"finish":om();break;case"race":Xs();break;case"pause":Yd();break}return!0}window.nightPassBack=vf;window.nightPassPause=Xs;function hm(n){if(Sound.unlock(),["chapter","post","watch"].includes(n)&&Jh(!it.muted),n!=="audio"&&Sound.fx("tap"),zt==="garage"&&o_(n))return;let e=/^([a-z]+)(\d+)$/.exec(n);if(e){let t=e[1],i=+e[2];if(t==="ch"){i>it.ch?wl("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(vn=i,bl());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(it.muted=!!i,Sound.mute(it.muted),Jh(!it.muted)):t==="quality"||t==="cam"?(it[t]=i,Gd()):it[t]=!!i,so(),zt==="pause"?(zt="race",Xs()):z1();return}if(t==="event"){Xn=i,la();return}if(t==="cup"){Math.floor(Xn/5)!==i&&(Xn=i*5),la();return}if(t==="opp"){Sl=i,af();return}let s=At==="test"?ff:J1;At==="test"&&t==="rain"&&(yn.rain=!!i),t==="level"?s.ai=i+1:t==="route"?s.route=i:s[t==="rev"?"reverse":t]=!!i,Bi();return}switch(n){case"home":io();break;case"back":vf();break;case"story":vn=it.ch,bl();break;case"chapter":ui=!1,pl();break;case"watch":ui=!0,X1={...it.choices},uf=2,pl();break;case"post":ui=!1,pl("post");break;case"league":Xn=Math.max(0,ei.findIndex((t,i)=>!(vs(it,i)&1))),la();break;case"challenge":At="league",Bi();break;case"own":hf=!hf,Bi();break;case"duel":case"clock":At=n,Bi();break;case"brief":ui=!1,Bi();break;case"swapTrial":zt==="finish"&&At==="test"&&(yn.slots[St.car]^=1,Bi());break;case"duelCar":n_();break;case"oppAuto":Sl=null,af();break;case"classic":zd(5);break;case"cabin":zd(it.car),fa(5);break;case"garage":if(zt==="brief"||zt==="league"){let t=zt==="brief"?St:ei[Xn];for(let i of["route","day","reverse","rain"])ff[i]=t[i]}pf=zt,fn=-.97,yn=Dl(it),yn.rain=zt==="brief"?St.rain:zt==="league"?ei[Xn].rain:!1,xs();break;case"equip":Pf(it,yn),so(),vf();break;case"settings":z1();break;case"close":af();break;case"audio":it.muted=!it.muted,so(),Sound.mute(it.muted),Jh(!it.muted),document.querySelector("[data-a=audio]").innerHTML=tn(it.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"start":case"retry":a_();break;case"pause":Xs();break;case"resume":Yd();break;case"exit":om();break;case"camera":am();break}}document.addEventListener("click",n=>{let e=n.target.closest("button[data-a]");e&&(!Qi||Ys.contains(e))&&zt!=="loading"&&hm(e.dataset.a)});var ml=n=>vl?[n.clientY,Mi-n.clientX]:[n.clientX,n.clientY];function fm(n){let e=Jt("pedal").getBoundingClientRect(),t=vl?(e.right-n.clientX)/e.width:(n.clientY-e.top)/e.height;yl={throttle:t<.47?ji((.49-t)*4.8,.52,1):0,brake:t>.53?ji((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",n=>{Sound.unlock();let e=n.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||Qi)){if(e.id==="spin"&&zt==="garage"){gf(!1),Oi={id:n.pointerId,x:ml(n)[0],y:ml(n)[1],angle:fn,tilt:yr},e.setPointerCapture(n.pointerId);return}zt==="race"&&(n.preventDefault(),e.setPointerCapture(n.pointerId),e.id==="pedal"?(aa=n.pointerId,fm(n)):ro.set(n.pointerId,e.id))}});document.addEventListener("pointermove",n=>{if(Oi&&n.pointerId===Oi.id){if(qt===5){Vn.lite||(fn=mf(Oi.angle+(ml(n)[0]-Oi.x)*3.1/zi),yr=ji(Oi.tilt+(ml(n)[1]-Oi.y)*1.53/Mi,-.72,.65),ua=null);return}fn=mf(Oi.angle+(ml(n)[0]-Oi.x)*(qt>1?1.6:6)/zi);return}if(zt==="race"&&(n.pointerId===aa&&fm(n),["left","right"].includes(ro.get(n.pointerId)))){let e=Jt("left").parentElement.getBoundingClientRect();ro.set(n.pointerId,(vl?n.clientY<(e.top+e.bottom)/2:n.clientX<(e.left+e.right)/2)?"left":"right")}});function f_(n){let e=ro.has(n.pointerId)||aa===n.pointerId;ro.delete(n.pointerId),aa===n.pointerId&&(yl={throttle:0,brake:0},aa=null),Oi?.id===n.pointerId&&(Oi=null),e&&zt==="race"&&lm()}for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,f_);document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){n.preventDefault(),vf();return}if(zt==="garage"&&!Qi&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(qt===5&&["ArrowUp","ArrowDown"].includes(n.code)){n.preventDefault(),yr=ji(yr+(n.code==="ArrowUp"?.118:-.118),-.72,.65),ua=null;return}if(["ArrowLeft","ArrowRight"].includes(n.code)){n.preventDefault(),fn=mf(fn+(n.code==="ArrowRight"?1:-1)*(qt===5?-1:1)*(qt>1?.14:Math.PI/12));return}if(qt&&/^Digit[1-5]$/.test(n.code)){fa(Number(n.code.at(-1)));return}if(!qt&&yn.tab===3&&document.activeElement?.tagName!=="INPUT"){let e=n.key.toUpperCase();if(/^[A-Z0-9]$/.test(e)||e==="BACKSPACE"||e===" "){n.preventDefault(),hm(e==="BACKSPACE"?"eraseOne":e===" "?"plateSpace":"letter"+e);return}}}if(Sound.unlock(),n.code==="KeyP"&&["race","pause"].includes(zt)){zt==="pause"?Yd():Xs();return}zt==="race"&&(n.code==="KeyC"&&am(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(n.code)&&(n.preventDefault(),Hs.add(n.code)))}});document.addEventListener("keyup",n=>Hs.delete(n.code));addEventListener("blur",()=>{lo(),Xs()});document.addEventListener("visibilitychange",()=>{document.hidden&&(lo(),Xs())});Jt("view").addEventListener("webglcontextlost",n=>{n.preventDefault(),Xs()});function zd(n){pf="home",yn=Dl(it),yn.car=n,fn=n===5?-2.24:-.97,xs()}io();requestAnimationFrame(cm);var G1=nn.findIndex(([n])=>n===new URLSearchParams(location.search).get("car"));if(G1>=0){zd(G1);let n=Number(new URLSearchParams(location.search).get("view"));Number.isInteger(n)&&n>=1&&n<=5&&fa(n);try{let e=new URL(location.href);e.searchParams.delete("car"),e.searchParams.delete("view"),history.replaceState(null,"",e)}catch{}}})();
