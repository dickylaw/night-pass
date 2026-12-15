const ART={"frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","model0":"./assets/model0.webp","model1":"./assets/model1.webp","model2":"./assets/model2.webp","model3":"./assets/model3.webp","model4":"./assets/model4.webp","race":"./assets/race.ttf","rival0":"./assets/rival0.webp","rival1":"./assets/rival1.webp","rival2":"./assets/rival2.webp","rival3":"./assets/rival3.webp","rival4":"./assets/rival4.webp","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp","workshop":"./assets/workshop.webp"};
(()=>{var sn=(n,e,t)=>Math.max(e,Math.min(t,n)),Rn=n=>sn(n,0,1),hr=(n,e,t)=>n+(e-n)*t,cr=n=>(1-Math.cos(Math.PI*Rn(n)))*.5,Ts=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),{abs:Ct,min:Zt,max:It,sign:oa,sin:zc,cos:Qu,sqrt:ur,PI:Wp}=Math,Nn=2,Ju=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]},{length:3200,bends:[[46,148,-52],[164,286,48],[302,396,-22],[414,520,73],[552,682,-76],[702,792,-7],[806,912,-63],[936,1050,60],[1076,1166,-14],[1186,1296,78],[1310,1446,-75],[1476,1600,4],[1740,1842,-54],[1860,1948,34],[1962,2050,-22],[2076,2166,76],[2186,2312,-78],[2344,2476,74],[2496,2616,-70],[2654,2794,76],[2822,2926,-23],[2956,3032,36],[3048,3140,0]],profile:[[0,-2,5.35],[170,-6.2,4.55],[364,-5.8,4.4],[604,-9,4.35],[876,-7,4.55],[1090,-5.7,4.4],[1360,-8.9,4.4],[1590,-2.3,5.05],[1760,-3.4,4.9],[1960,-6.8,4.45],[2120,-8.5,4.3],[2360,-6,4.4],[2530,-7.4,4.35],[2720,-8.8,4.45],[2930,-4.7,4.5],[3200,-1.6,5.4]]},{length:3800,bends:[[74,218,24],[286,490,-40],[534,722,52],[746,870,-26],[922,1050,45],[1068,1214,-70],[1252,1384,6],[1450,1652,-36],[1730,1932,46],[1962,2100,-24],[2120,2228,66],[2254,2396,-64],[2428,2554,17],[2592,2754,-49],[2836,3004,8],[3260,3376,75],[3394,3516,-61],[3534,3650,35],[3670,3750,0]],profile:[[0,-.5,5.5],[344,-2.7,5],[632,1.4,5.15],[856,4.2,4.8],[1110,1.7,4.5],[1310,-3.6,4.7],[1630,-1.1,5.15],[1920,2.8,5],[2100,4.4,4.75],[2280,-1.6,4.45],[2560,-4.2,4.8],[2760,1.3,4.95],[3020,.8,5.2],[3240,-2,5.15],[3454,-2.3,4.5],[3620,1.7,4.65],[3800,-.8,5.45]]}];function Es(n=0,e=!1){let{length:t,bends:i,profile:s}=Ju[n]||Ju[0],r=0,a=new Float64Array(t/Nn+1);for(let[v,w,g]of i){let f=Nn*Math.round((w-v)*.205/Nn),b=(g-r)*Wp/(180*(w-v-f));for(let S=v;S<w;S+=Nn)a[S/Nn]=b*cr(Zt(S-v,w-S)/f);r=g}let o=0,l=0,c=0,u=0,h=0,d=0,m=[];for(let v=0;v<a.length;v++){let w=e?a.length-1-v:v,g=w*Nn,f=e?-a[w]:a[w],b=1;for(;s[b][0]<g;)b++;let S=s[b-1],x=s[b],C=cr((g-S[0])/(x[0]-S[0])),R=hr(S[1],x[1],C)*(e?-.01:.01),F=hr(S[2],x[2],C);if(v){let W=(f+h)*Nn*.5,_=(R+d)*.5,y=Nn/ur(1+_*_);o+=zc(u+W*.5)*y,c-=Qu(u+W*.5)*y,l+=_*y,u+=W}m.push({x:o,y:l,z:c,w:F,k:f}),h=f,d=R}return{length:t,points:m}}var Bc=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95},{top:145,power:5.6,grip:11.36,agility:1.23},{top:181,power:5.47,grip:9.93,agility:.9}];function Xp(n){let e=t=>t===2?2:t===1?1:0;return{engine:e(n?.engine),tyres:e(n?.tyres),gears:e(n?.gears),brakes:e(n?.brakes)}}function ho(n,e,t){let i=Bc[n]||Bc[0],{engine:s,tyres:r,gears:a,brakes:o}=Xp(e),l=[1,.89,1.1][a],c=(t?[1,.89,1.16]:[1,1.105,.95])[r],u=(t?[1,.94,1.08]:[1,1.04,.97])[r],h=(t?[1,1.1,1.04]:[1,1.095,1.19])[o];return{top:i.top/3.6*(t?.975:1)*l*[1,1.01,1.075][s],power:i.power*(e===2?1.115:1)*(t?.965:1)*[1,1.092,1.17][s]*[1,1.145,.9][a],grip:i.grip*(e===1?1.095:1)*(t?.79:1)*c,agility:i.agility*(e===1?1.045:1)*(t?.944:1)*u,brakes:(t?9.5:11.5)*h*ur(c),ratio:l,engine:s,compact:n===3,mid:n===4?.36:n===3?-.065:0}}function Vc(n=0,e=0,t=!1){let{top:i,power:s,grip:r,brakes:a,agility:o}=ho(n,e,t);return{top:i*3.6,power:s,grip:r,brakes:a,agility:o}}function ef(n,e=!1,t=0,i=0){let s=ho(t,i,e);return Math.round(3.6*Zt(s.top,ur(s.grip*.91/It(1e-5,Ct(n)))))}function Nc(n,e){let t=sn(e/Nn,0,n.points.length-1),i=Zt(t|0,n.points.length-2),s=n.points[i],r=n.points[i+1];return{k:hr(s.k,r.k,t-i),w:hr(s.w,r.w,t-i),grade:(r.y-s.y)/Nn}}function $u(n,e){return{x:n,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0,boost:0}}var qp=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16},{limit:205,grip:.949,power:1,brake:10.6,delay:.065,apex:1.24}];function Yp(n,e,t,i){let s=qp[t],r=e.spec,a=n.points,o=a.length,l=new Float32Array(o),c=new Float32Array(o),u=s.brake*(i?.82:1),h=Zt(s.limit/3.6,r.top);for(let d=o-1;d>=0;d--){let m=a[d],v=Ct(m.k),w=ur(r.grip*s.grip/It(1e-5,v)),g=d===o-1?h:ur(l[d+1]**2+2*Nn*u);l[d]=Zt(h,w,g);let f=sn(m.k*82,-1,1),b=sn(a[Zt(o-1,d+26)].k*82,-1,1);c[d]=(f*1.12-b*.82)*s.apex}return{pace:s,speeds:l,lines:c,side:1}}function Ku(n,e){let t=sn(e/Nn,0,n.length-1),i=Zt(t|0,n.length-2);return hr(n[i],n[i+1],t-i)}function ju(n,e,t,i,s){let{pace:r,speeds:a,lines:o}=n,{v:l,s:c,x:u}=e,h=t?t.s-c:1/0,d=Ku(a,c+1.8+l*.11),m=Ku(o,c+l*.32+1)+zc(c*.023)*.12,v=t?It(17,(l-t.v)*2+10):0;if(h>v||h<-12)n.side=0;else{(!n.side||h>6&&t.x*n.side>1.2)&&(n.side=Ct(t.x)>.6?-oa(t.x):oa(u-t.x)||1),Ct(h)<4.6&&Ct(u-t.x)>1.65&&(n.side=oa(u-t.x));let C=1-cr((Ct(h)-6)/((h>0?v:12)-6)),R=n.side*It(1.93,t.x*n.side+2.38);m=hr(m,R,C)}m=sn(m,1.57-i.w,i.w-1.57);let w=m-u,g=i.k*l*l/e.spec.grip,f=sn(g+w*.51-e.lateral*.055,-1,1),b=d-l,S=sn(.64+b*.7,0,1)*r.power,x=sn(-b*.57,0,1);return h>0&&h<9&&Ct(u-t.x)<2.1&&l>t.v+.5&&(S=0,x=It(x,Rn((l-t.v)*.3-(h-4.5)*.1))),{steer:f,throttle:s<r.delay?0:S,brake:x,hand:!1}}function co(n,e,t,i,s,r,a){let o=n.spec,l=sn(+e.steer||0,-1,1),c=Rn(+e.brake||0),u=Rn(+e.throttle||0)*(1-c);n.throttle=u,n.steer=Ts(n.steer,l,o.agility*(a?13:l===0?12:9.4),i),n.hand=Ts(n.hand,e.hand?Rn((n.v-3)*.18):0,e.hand?9:5,i),n.brake=It(c,n.hand*.95),n.shift=It(0,n.shift-i),n.impact=It(0,n.impact-i);let h=n.v/o.top;o.engine===2&&(n.boost=Ts(n.boost,u*cr((n.v-7)/15),u>.5?3.9:5.2,i));let d=o.engine===2?.74+.26*n.boost:1,m=o.power*u*(n.shift>0?.56:1)*d,v=o.mid&&cr((h-.22)/.39)*(1-cr((h-.76)/.24)),w=m*(1-.47*h-.36*h**2)*(1+o.mid*v),g=.26+.69*h**2+(1-u)*.74,f=o.brakes*c+n.hand*4.4,b=-t.grade*8.25,S=t.k*n.v*n.v/o.grip,x=Zt(Ct(S)**2,4)*.5,C=Ct(n.steer)*.27+It(0,Ct(S)-1)*2.4,R=w-g-f+b-x-C;n.v=sn(n.v+R*i,0,o.top*1.016);let F=Rn(n.v/8),W=1+n.hand*.12*Ct(n.steer),_=S/W,y=Ct(_),M=oa(_),T=n.steer*M,E=n.steer-_;if(r){let Q=Zt(.46,y*.51)*M;E+=Q*(1-It(0,T));let re=Rn(Ct(t.k)*126)*Rn((n.v-7)/9);if(T>0&&E*M>0){let q=Rn((n.x*M+2.7)/5.25);E*=1-re*(.39+.54*q)}let se=Rn((Ct(n.x)-(t.w-2.25))/1.15);E*n.x>0&&y<1&&(E*=1-se*.62)}y>1&&(E-=M*(y-1)*.68);let I=o.agility*(a?7.8:6.35)*(1-n.hand*.39),z=Zt(n.v*.31,4.25+n.v*.041)*o.agility,B=sn(E,-1.48,1.48)*z;n.lateral=Ts(n.lateral,B,I,i),n.lateral=sn(n.lateral,-n.v*.36,n.v*.36),n.x+=n.lateral*i,n.slip=Ts(n.slip,Rn((y-.86)*1.4+n.hand*.8+c*.08)*F,9,i);let N=n.hand*.3*n.steer,V=Math.atan2(n.lateral,It(6,n.v))*(1-.71*n.slip)+F*n.steer*(.048+.09*n.slip)+N;n.yaw=Ts(n.yaw,sn(V,-.53,.53),11,i);let H=ur(It(0,n.v*n.v-n.lateral*n.lateral));n.distance=i*H/(1-n.x*t.k),n.s+=n.distance,Zp(n,t,i)}function aa(n){n.impact<=0&&(n.hit++,n.impact=.72)}function kc(n,e){return e.w-(.96*Qu(n.yaw)+(n.spec.compact?1.96:2.19)*Ct(zc(n.yaw)))}function Zp(n,e,t){let i=kc(n,e),s=oa(n.x);if(Ct(n.x)<=i){Ct(n.x)<Zt(i-.25,e.w-1.65)&&(n.rail=0);return}if(n.rail!==s&&n.v>3){let r=Rn(Ct(n.lateral)*.2);aa(n),n.v*=1-(.24+.34*r),n.lateral=-s*Zt(1.5,n.v*.18)}else n.lateral=s*Zt(0,n.lateral*s);n.rail=s,n.x=s*i,n.v=It(0,n.v-t*It(0,n.v-7)*1.12)}function Jp(n,e,t,i){let s=Ct(n.s-e.s),r=Ct(n.x-e.x),a=n.s<e.s?n:e,o=a===n?e:n,l=4.52-(a.spec.compact?.235:0)-(o.spec.compact?.335:0);if(s>=l||r>3.45)return;let c=Ct(n.yaw-e.yaw)*1.95+Ct(n.yaw+e.yaw)*.4*s,u=1.94+Zt(1.5,c);if(r>=u)return;if(l-s<u-r&&s>l-.82){let f=a,b=o,S=It(0,f.v-b.v);S>1.65&&(aa(f),aa(b)),f.v=It(0,Zt(f.v,b.v+S*.24-.15)),b.v=Zt(b.spec.top*1.016,b.v+S*.26),f.s=It(0,b.s-l);return}let h=n.x>e.x?n:e,d=h===n?e:n,m=kc(h,h===n?t:i),v=kc(d,d===n?t:i),w=sn((d.x+h.x)*.5,-v+u*.5,m-u*.5);d.x=w-u*.5,h.x=w+u*.5;let g=It(0,d.lateral-h.lateral);g>1.85&&(d.impact<=0&&(d.v*=.965),h.impact<=0&&(h.v*=.965),aa(d),aa(h)),d.lateral=Zt(d.lateral-g*.58,0),h.lateral=It(h.lateral+g*.58,0)}var Fc=[0,52,84,114,143,178];function Oc(n,e){n.speed=n.v*3.6;let t=n.speed/n.spec.ratio,i=n.gear;n.shift<=0&&(i<5&&t>Fc[i]&&i++,i>1&&t<Fc[i-1]*.83&&i--,i!==n.gear&&(n.shift=.115,n.gear=i));let s=925+n.throttle*1250,r=It(s,t/Fc[i]*7310+n.throttle*310+n.hand*360);n.rpm=Ts(n.rpm,Zt(8250,r),16,e)}function uo(n,{car:e=0,tune:t=0,ai:i=0,rain:s=!1,assist:r=!0,rival:a}={}){let o=sn(i|0,0,4),l=$u(o?-1.95:0,ho(e,t,s)),c=Number.isInteger(a)&&Bc[a]?a:e===1?0:1,h=o?$u(1.95,ho(c,o===4?{engine:2,tyres:s?2:1,brakes:s?1:2}:o===3?1:0,s)):null,d=h?Yp(n,h,o,s):null,m={p:l,bot:h,time:0,done:!1,won:!1,step:b,otherTime:f},v=0,w=null;function g(S,x,C,R){return S+x*Rn((n.length-C)/It(1e-6,R-C))}function f(){if(!h||!m.done)return null;if(h.finishTime!==null)return h.finishTime;if(w!==null)return w;let S={...h,spec:{...h.spec}},x={...d},C=1/120,R=v;for(;S.s<n.length;){let F=S.s,W=Nc(n,F),_=ju(x,S,null,W,R);if(co(S,_,W,C,s,!1,!0),Oc(S,C),S.s>=n.length)return w=g(R,C,F,S.s),w;R+=C}return null}function b(S,x={}){if(!(S>0)||!Number.isFinite(S)||m.done)return;let C=Math.ceil(S*120),R=S/C;for(let F=0;F<C&&!m.done;F++){let W=Nc(n,l.s),_=l.s;if(h&&h.finishTime===null){let y=Nc(n,h.s),M=h.s,T=ju(d,h,l,y,m.time);co(h,T,y,R,s,!1,!0),co(l,x,W,R,s,r,!1),Jp(l,h,W,y),Oc(h,R),h.s>=n.length&&(h.finishTime=g(m.time,R,M,h.s),h.s=n.length)}else co(l,x,W,R,s,r,!1);Oc(l,R),l.s>=n.length?(l.finishTime=g(m.time,R,_,l.s),l.s=n.length,m.done=!0,m.won=!h||h.finishTime===null||l.finishTime<=h.finishTime,v=m.time+R,h&&h.finishTime>l.finishTime&&(w=h.finishTime,h.finishTime=null),m.time=l.finishTime):m.time+=R}}return m}var Qt=[["T24","\u7DCB\u7D05","\u5168\u80FD\u8DD1\u8ECA",14942473,"NP 0024","\u5E73\u8861\u51FA\u5F4E\u52A0\u901F\u8207\u9AD8\u901F\u7A69\u5B9A\u6027\u3002"],["T24 S","\u66DC\u9ED1","\u8F15\u91CF\u8DD1\u8ECA",2568002,"NP 0025","\u8F49\u5411\u76F4\u63A5\uFF0C\u9069\u5408\u9023\u7E8C\u5F4E\u3002"],["R32","\u6708\u767D","\u9AD8\u901F\u96D9\u9580",15724524,"NP 0032","\u4E2D\u5F8C\u6BB5\u6709\u529B\uFF0C\u9069\u5408\u9577\u76F4\u8DEF\u3002"],["K16","\u7425\u73C0","\u77ED\u8EF8\u6380\u80CC",15907109,"NP 0016","\u8ECA\u8EAB\u8F15\u5DE7\uFF0C\u6700\u64C5\u9577\u7A84\u5F4E\u3002"],["S30","\u6DF1\u85CD","\u9577\u9014 GT",2119621,"NP 0030","\u76F4\u8DEF\u6975\u901F\u6700\u9AD8\uFF0C\u5165\u5F4E\u8981\u65E9\u715E\u8ECA\u3002"]],In=[{name:"\u963F\u6D1B",alias:"\u534A\u5C71\u901F\u905E",quote:"\u300C\u4F60\u67B6\u8ECA\u5FEB\u904E\u6211\u3002\u53EF\u60DC\u5462\u5EA6\u5187\u4E5C\u76F4\u8DEF\u3002\u300D",route:3,reverse:!1,day:!1,rain:!1,ai:1,rival:3,limit:154,rivalLook:{paint:16757530,wrap:4,wing:1,kit:1,rims:3,plate:"LOK 16"}},{name:"\u6674\u59D0",alias:"\u77F3\u6FB3\u96E8\u71D5",quote:"\u300C\u5481\u5927\u96E8\uFF0C\u4F60\u4EF2\u7528\u55F0\u5957\u80CE\u5440\uFF1F\u300D",route:1,reverse:!0,day:!1,rain:!0,ai:2,rival:1,limit:139,rivalLook:{paint:1293231,wrap:5,kit:1,wing:2,rims:2,plate:"RAIN 25"}},{name:"\u5353\u4ED4",alias:"\u6668\u5149\u8ECA\u6703",quote:"\u300C\u7B49\u9663\u904E\u5497\u500B\u9AEE\u593E\u5F4E\uFF0C\u4E00\u9F4A\u7747\u65E5\u51FA\u5416\u3002\u300D",route:2,reverse:!1,day:!0,rain:!1,ai:3,rival:2,limit:132,rivalLook:{paint:5387449,wrap:6,kit:1,wing:2,rims:1,plate:"DAWN 32"}},{name:"\u68EE\u54E5",alias:"\u6771\u5CB8\u5FEB\u7DDA",quote:"\u300C\u898B\u5230\u500B\u6D77\uFF0C\u671B\u4E0B\u5012\u5F8C\u93E1\u3002\u5230\u6642\u6211\u5C31\u904E\u4F60\u3002\u300D",route:4,reverse:!1,day:!0,rain:!1,ai:3,rival:4,limit:129,rivalLook:{paint:16733206,wrap:7,kit:1,rims:3,wing:1,plate:"EAST 30"}},{name:"\u963F\u5A77",alias:"\u5FB7\u8A18\u8ECA\u623F",quote:"\u300C\u67B6\u8ECA\u6539\u5230\u5481\uFF0C\u4EF2\u4F7F\u5514\u4F7F\u6211\u8B93\u4F60\u4E09\u79D2\uFF1F\u300D",route:0,reverse:!0,day:!1,rain:!0,ai:4,rival:0,limit:138,rivalLook:{paint:10423586,wrap:8,wing:2,rims:1,kit:1,plate:"TING 24"}}],tf=["\u539F\u5EE0","\u8CFD\u8ECA\u7D05","\u73CA\u745A\u6A59","\u7425\u73C0\u9EC3","\u677E\u8449\u7DA0","\u6E56\u6C34\u7DA0","\u51B0\u5DDD\u85CD","\u8CFD\u9053\u85CD","\u7D2B\u7F85\u862D","\u6AFB\u82B1\u7C89","\u73CD\u73E0\u767D","\u9226\u9280","\u66DC\u9ED1"],Hc=[null,15536406,16404753,16235796,946753,771754,6472951,1527772,8010708,16014999,15725291,8752535,1646124],fo=[["engine","\u5F15\u64CE",["\u539F\u88DD","\u9AD8\u8F49 NA","\u6E26\u8F2A"],["\u7DDA\u6027\u8F38\u51FA\uFF0C\u5BB9\u6613\u638C\u63E1\u6CB9\u9580\u3002","\u6CB9\u9580\u53CD\u61C9\u76F4\u63A5\uFF0C\u8D77\u6B65\u8F03\u5FEB\u3002","\u4E2D\u9AD8\u901F\u63A8\u529B\u5F37\uFF0C\u4F4E\u8F49\u6642\u6709\u9072\u6EEF\u3002"]],["tyres","\u8F2A\u80CE",["\u8857\u80CE","\u534A\u71B1\u7194","\u96E8\u80CE"],["\u517C\u9867\u4E7E\u5730\u53CA\u6FD5\u5730\u3002","\u4E7E\u5730\u54AC\u5730\u66F4\u597D\uFF0C\u96E8\u5730\u5BB9\u6613\u6253\u6ED1\u3002","\u96E8\u5730\u6293\u5730\u63D0\u5347\uFF0C\u4E7E\u5730\u7A0D\u5F31\u3002"]],["gears","\u9F52\u6BD4",["\u539F\u88DD","\u5BC6\u9F52","\u758F\u9F52"],["\u517C\u9867\u52A0\u901F\u8207\u5C3E\u901F\u3002","\u51FA\u5F4E\u52A0\u901F\u66F4\u5FEB\uFF0C\u72A7\u7272\u5C3E\u901F\u3002","\u76F4\u8DEF\u6975\u901F\u8F03\u9AD8\uFF0C\u8D77\u6B65\u8F03\u6162\u3002"]],["brakes","\u715E\u8ECA",["\u539F\u88DD","\u904B\u52D5","\u7AF6\u8CFD"],["\u539F\u88DD\u715E\u8ECA\u529B\u5EA6\u3002","\u4E7E\u6FD5\u5730\u8868\u73FE\u5747\u8861\uFF0C\u96E8\u5730\u5236\u52D5\u6700\u5F37\u3002","\u4E7E\u5730\u5236\u52D5\u6700\u5F37\uFF0C\u96E8\u5730\u5B9C\u9078\u904B\u52D5\u3002"]]],$p=[["wrap","\u62C9\u82B1",["\u6DE8\u8272","\u96D9\u7DDA","\u78B3\u7E96","\u659C\u7D0B"]],["rims","\u8F2A\u5708",["\u539F\u88DD","\u9285\u516D\u5E45","\u767D\u5BC6\u5E45","\u9ED1\u6DF1\u5507"]],["wing","\u5C3E\u7FFC",["\u539F\u88DD","\u7121\u7FFC","GT \u7FFC"]],["kit","\u5305\u570D",["\u539F\u88DD","\u4E0B\u64FE\u6D41\u5957\u4EF6"]]],la=n=>"#"+(n>>>0).toString(16).padStart(6,"0"),ui=(n,e=2)=>Number.isInteger(n)&&n>0&&n<=e?n:0,po=n=>typeof n=="string"?n.toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/  +/g," ").trimStart().slice(0,8):"";function fr(n={}){return Object.fromEntries(fo.map(([e])=>[e,ui(n?.[e])]))}function mo(n){if(typeof n=="number")return ui(n);let e=Object.values(fr(n)).join("");return e==="0000"?0:"T"+e}function nf(n){let e=mo(n);return typeof e=="number"?["STOCK","GRIP","POWER"][e]:["STREET","NA","TURBO"][n.engine||0]+" \xB7 "+["ROAD","DRY","WET"][n.tyres||0]}function ca(n={}){let e=n?.paint;return{...Number.isInteger(e)&&e>=0&&e<16777216?{paint:e}:{},wrap:ui(n?.wrap,8),rims:ui(n?.rims,3),wing:ui(n?.wing),kit:ui(n?.kit,1),plate:po(n?.plate)}}function Wc(n){let e=ui(n.car,4),t={},i={};for(let s=0;s<5;s++)i[s]=ui(n.slots?.[s],1),t[s]=[0,1].map(r=>{let a=n.bank?.[s]?.[r]||(s===e&&r===i[s]?n:{});return{tune:typeof a.tune=="number"?ui(a.tune):fr(a.tune),look:ca(a.look)}});return{bank:t,slots:i,car:e,tab:0,rain:!1,focus:"engine"}}var fi=n=>n.bank[n.car][n.slots[n.car]];function Xc(n,e){for(let i of Object.values(e.bank))for(let s of i)s.look.plate=s.look.plate.trim();let t=fi(e);Object.assign(n,{car:e.car,bank:e.bank,slots:e.slots,tune:t.tune,look:t.look})}var As=n=>Qt[n.car][0]+"  /  "+(n.slots?.[n.car]===1?"B":"A"),qc=n=>[1,2,4].map(e=>'<i class="'+(e&n?"lit":"")+'">\u2605</i>').join(""),Ai=(n,e)=>ui(n.badges?.[e],7),Yc=n=>(n&1)+(n>>1&1)+(n>>2&1),Kp=n=>("0"+n).slice(-2),Fn=(n,e,t=!1,i="",s="")=>'<button type="button" data-a="'+n+'" class="'+(t?"picked":"")+'" aria-pressed="'+!!t+'" '+(i?'aria-label="'+i+'" ':"")+s+">"+e+"</button>";function Gc(n,e,t){return'<div class="picks">'+e.map((i,s)=>Fn(n+s,i,s===t)).join("")+"</div>"}function sf(n,e,t,i){return'<div class="partRow"><b>'+e+"</b>"+Gc(n,t,i)+"</div>"}function jp(n){return'<div class="catalogue">'+Qt.map(([e,t,i],s)=>{let r=n.bank[s][n.slots[s]],a=s===n.car;return Fn("car"+s,"<em>"+Kp(s+1)+'</em><img src="'+ART["model"+s]+'" alt=""><span><strong>'+e+"</strong><small>"+i+'</small></span><i style="--tone:'+la(r.look.paint??Qt[s][3])+'"></i>',a,e+" "+i)}).join("")+"</div>"}function Qp(n){let e=fi(n),t=typeof e.tune=="number"&&e.tune>0,i=fo.find(([s])=>s===n.focus)||fo[0];return'<div class="tuneBox">'+fo.map(([s,r,a])=>sf(s,r,a,t?-1:fr(e.tune)[s])).join("")+'<div class="tipBand"><i></i>'+(t?"\u6CBF\u7528\u820A\u7248"+(e.tune===1?"\u6293\u5730":"\u52D5\u529B")+"\u5957\u88DD\u3002\u9078\u96F6\u4EF6\u5F8C\u6539\u70BA\u7368\u7ACB\u8A2D\u5B9A\u3002":i[3][fr(e.tune)[i[0]]])+'</div><div class="presets"><b>\u5FEB\u9078</b>'+["\u5C71\u8DEF","\u96E8\u6230","\u9AD8\u901F"].map((s,r)=>Fn("preset"+r,s)).join("")+"</div></div>"}var rf=[{engine:1,tyres:1,gears:1,brakes:2},{engine:1,tyres:2,gears:0,brakes:1},{engine:2,tyres:1,gears:2,brakes:2}];function em(n,e){let{look:t}=fi(n),i=t.paint,s=i===void 0?0:Hc.indexOf(i),r=la(i??Qt[n.car][3]),a=In.findIndex(l=>l.rival===n.car),o=Ai(e,a)&1;return'<div class="looks"><div class="paintcap"><b>\u8ECA\u6F06\u3000<span>'+(tf[s]||r.toUpperCase())+"</span></b>"+(o?Fn("team",(t.wrap===a+4?"\u2713 ":"\u5957\u7528")+In[a].name+"\u6B3E\u5F0F",t.wrap===a+4):"<span>\u8D0F"+In[a].name+"\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F</span>")+'</div><div class="palette">'+Hc.map((l,c)=>Fn("paint"+c,'<i style="--tone:'+la(l??Qt[n.car][3])+'">'+(c===0?"\u539F":"")+"</i>",s===c,tf[c])).join("")+'<label class="paintMix" aria-label="\u81EA\u8A02\u984F\u8272"><input type="color" value="'+r+'" id="mixPaint" aria-label="\u81EA\u8A02\u984F\u8272"><b>\uFF0B</b></label></div>'+$p.map(([l,c,u])=>sf(l,c,u,t[l])).join("")+"</div>"}function af(n,e){e?n.paint=Hc[e]:delete n.paint}function tm(n){let{look:e}=fi(n);return'<div class="plateBox"><div class="plateTop"><div class="tagPlate">'+(e.plate||Qt[n.car][4])+"</div><em>"+e.plate.length+' / 8</em></div><div class="typePad">'+Array.from("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(t=>Fn("letter"+t,t)).join("")+Fn("plateSpace","\u7A7A\u683C")+Fn("eraseplate","\u6E05\u7A7A")+Fn("eraseOne","\u232B",!1,"\u522A\u9664\u4E00\u500B\u5B57\u5143")+"</div></div>"}function nm(n){let e=fi(n),t=Vc(n.car,e.tune,n.rain),i=Vc(n.car,0,n.rain);return'<div class="meters">'+[["top","\u6975\u901F",225],["power","\u52A0\u901F",8],["grip","\u6293\u5730",14],["brakes","\u5236\u52D5",16]].map(([s,r,a])=>{let o=t[s],l=o-i[s],c=s==="top"?0:2;return'<div><div class="meterTop"><span>'+r+"</span><b>"+o.toFixed(c)+"</b><small>"+(s==="top"?"km/h":"m/s\xB2")+'</small><em class="'+(l>.001?"more":l<-.001?"less":"")+'">'+(Math.abs(l)<.001?"\u2014":(l>0?"+":"")+l.toFixed(c))+'</em></div><div class="meterLine"><i style="width:'+Math.min(100,100*o/a)+'%"></i><s style="left:'+Math.min(99.3,100*i[s]/a)+'%"></s></div></div>'}).join("")+"</div>"}function of(n,e,t){let i=Qt[n.car],s=n.slots[n.car];return'<div class="shop"><header class="shopHeader"><button data-a="back" class="round" aria-label="\u53D6\u6D88\u4E26\u8FD4\u56DE">'+t.left+'</button><strong>\u5FB7\u8A18\u8ECA\u623F</strong><div class="benches">'+["\u63C0\u8ECA","\u6027\u80FD","\u5916\u89C0","\u8ECA\u724C"].map((r,a)=>Fn("tab"+a,r,n.tab===a)).join("")+'</div><button class="resetCar" data-a="factory">'+t.replay+' \u539F\u88DD</button><button class="commitCar" data-a="equip">'+t.check+' \u5132\u5B58\u4E26\u4F7F\u7528</button></header><div class="bench">'+[jp,Qp,em,tm][n.tab](n,e)+'</div><div class="shopModel"><span class="en">'+i[0]+"</span><div><strong>"+i[2]+"</strong><span>"+i[5]+'</span></div></div><div class="slotBox"><span>\u65B9\u6848</span>'+Gc("slot",["A","B"],s)+'</div><div id="spin" aria-label="\u62D6\u52D5\u8ECA\u8F1B\u65CB\u8F49"></div><div class="inspect">'+Fn("rotateL",t.left,!1,"\u5411\u5DE6\u8F49")+"<span>\u62D6\u52D5\u65CB\u8F49</span>"+Fn("rotateR",t.right,!1,"\u5411\u53F3\u8F49")+'</div><div class="shopBottom"><div class="weatherBench"><div>\u5C0D\u6BD4\u539F\u88DD</div>'+Gc("surface",["\u4E7E\u5730","\u96E8\u5730"],+n.rain)+"</div>"+nm(n)+'<button data-a="test" class="trycar">'+t.duel+" \u8A66\u8ECA</button></div></div>"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hl="174";var Pf=0,Ah=1,Lf=2;var Ch=1,Df=2,_i=3,Ni=0,pn=1,mn=2,zi=0,Us=1,yi=2,Rh=3,Ih=4,Uf=5,os=100,Nf=101,Ff=102,Of=103,Bf=104,kf=200,zf=201,Vf=202,Hf=203,zo=204,Vo=205,Gf=206,Wf=207,Xf=208,qf=209,Yf=210,Zf=211,Jf=212,$f=213,Kf=214,ul=0,fl=1,dl=2,Ns=3,pl=4,ml=5,gl=6,vl=7,Ph=0,jf=1,Qf=2,Vi=0,ed=1,td=2,nd=3,id=4,sd=5,rd=6,ad=7;var Lh=300,Vs=301,Hs=302,xl=303,_l=304,Oa=306,Fi=1e3,mi=1001,Ir=1002,Bn=1003,od=1004;var Ba=1005;var ei=1006,yl=1007;var us=1008;var Mi=1009,Dh=1010,Uh=1011,kr=1012,Ml=1013,fs=1014,bi=1015,zr=1016,bl=1017,Sl=1018,Gs=1020,Nh=35902,Fh=1021,Oh=1022,Vn=1023,Bh=1024,kh=1025,Ds=1026,Fs=1027,zh=1028,wl=1029,Vh=1030,Tl=1031;var El=1033,ka=33776,za=33777,Va=33778,Ha=33779,Al=35840,Cl=35841,Rl=35842,Il=35843,Pl=36196,Ll=37492,Dl=37496,Ul=37808,Nl=37809,Fl=37810,Ol=37811,Bl=37812,kl=37813,zl=37814,Vl=37815,Hl=37816,Gl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Ga=36492,Zl=36494,Jl=36495,Hh=36283,$l=36284,Kl=36285,jl=36286;var va=2300,Ho=2301,ko=2302,xh=2400,_h=2401,yh=2402;var ld=3200,cd=3201;var hd=0,ud=1,ni="",zt="srgb",Os="srgb-linear",xa="linear",mt="srgb";var Ls=7680;var Mh=519,fd=512,dd=513,pd=514,Gh=515,md=516,gd=517,vd=518,xd=519,Go=35044;var Wh="300 es",gi=2e3,_a=2001;var Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zc=Math.PI/180,Wo=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function im(n,e){return(n%e+e)%e}function Jc(n,e,t){return(1-t)*n+t*e}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var it=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],m=i[5],v=i[8],w=s[0],g=s[3],f=s[6],b=s[1],S=s[4],x=s[7],C=s[2],R=s[5],F=s[8];return r[0]=a*w+o*b+l*C,r[3]=a*g+o*S+l*R,r[6]=a*f+o*x+l*F,r[1]=c*w+u*b+h*C,r[4]=c*g+u*S+h*R,r[7]=c*f+u*x+h*F,r[2]=d*w+m*b+v*C,r[5]=d*g+m*S+v*R,r[8]=d*f+m*x+v*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,m=c*r-a*l,v=t*h+i*d+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return e[0]=h*w,e[1]=(s*c-u*i)*w,e[2]=(o*i-s*a)*w,e[3]=d*w,e[4]=(u*t-s*l)*w,e[5]=(s*r-o*t)*w,e[6]=m*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($c.makeScale(e,t)),this}rotate(e){return this.premultiply($c.makeRotation(-e)),this}translate(e,t){return this.premultiply($c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$c=new $e;function Xh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _d(){let n=Pr("canvas");return n.style.display="block",n}var lf={};function ds(n){n in lf||(lf[n]=!0,console.warn(n))}function yd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Md(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bd(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var cf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let n={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===mt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?xa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Os]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var ct=sm();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var dr,Xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{dr===void 0&&(dr=Pr("canvas")),dr.width=e.width,dr.height=e.height;let i=dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=dr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rm=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kc(s[a].image)):r.push(Kc(s[a]))}else r=Kc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Kc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,dn=class n extends Oi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,s=mi,r=ei,a=us,o=Vn,l=Mi,c=n.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=as(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Lh;dn.DEFAULT_ANISOTROPY=1;var Et=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],v=l[9],w=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-w)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+w)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(m+1)/2,C=(f+1)/2,R=(u+d)/4,F=(h+w)/4,W=(v+g)/4;return S>x&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=R/i,r=F/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=R/s,r=W/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=F/r,s=W/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-v)*(g-v)+(h-w)*(h-w)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-v)/b,this.y=(h-w)/b,this.z=(d-u)/b,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Oi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends qo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ya=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],m=r[a+1],v=r[a+2],w=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=v,e[t+3]=w;return}if(h!==w||l!==d||c!==m||u!==v){let g=1-o,f=l*d+c*m+u*v+h*w,b=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let C=Math.sqrt(S),R=Math.atan2(C,f*b);g=Math.sin(g*R)/C,o=Math.sin(o*R)/C}let x=o*b;if(l=l*g+d*x,c=c*g+m*x,u=u*g+v*x,h=h*g+w*x,g===1-o){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+u*h+l*m-c*d,e[t+1]=l*v+u*d+c*h-o*m,e[t+2]=c*v+u*m+o*d-l*h,e[t+3]=u*v-o*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"YXZ":this._x=d*u*h+c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"ZXY":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h-d*m*v;break;case"ZYX":this._x=d*u*h-c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h+d*m*v;break;case"YZX":this._x=d*u*h+c*m*v,this._y=c*m*h+d*u*v,this._z=c*u*v-d*m*h,this._w=c*u*h-d*m*v;break;case"XZY":this._x=d*u*h-c*m*v,this._y=c*m*h-d*u*v,this._z=c*u*v+d*m*h,this._w=c*u*h+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>h){let m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-i-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new ie,uf=new Bi,ls=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),vo.subVectors(this.max,ha),pr.subVectors(e.a,ha),mr.subVectors(e.b,ha),gr.subVectors(e.c,ha),es.subVectors(mr,pr),ts.subVectors(gr,mr),Cs.subVectors(pr,gr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Cs.z,Cs.y,es.z,0,-es.x,ts.z,0,-ts.x,Cs.z,0,-Cs.x,-es.y,es.x,0,-ts.y,ts.x,0,-Cs.y,Cs.x,0];return!Qc(t,pr,mr,gr,vo)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,pr,mr,gr,vo))?!1:(xo.crossVectors(es,ts),t=[xo.x,xo.y,xo.z],Qc(t,pr,mr,gr,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],$n=new ie,go=new ls,pr=new ie,mr=new ie,gr=new ie,es=new ie,ts=new ie,Cs=new ie,ha=new ie,vo=new ie,xo=new ie,Rs=new ie;function Qc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rs.fromArray(n,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=i.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var om=new ls,ua=new ie,eh=new ie,Bs=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):om.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(eh)),this.expandByPoint(ua.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new ie,th=new ie,_o=new ie,ns=new ie,nh=new ie,yo=new ie,ih=new ie,Ma=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){th.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=ns.dot(this.direction),l=-ns.dot(_o),c=ns.lengthSq(),u=Math.abs(1-a*a),h,d,m,v;if(u>0)if(h=a*l-o,d=a*o-l,v=r*u,h>=0)if(d>=-v)if(d<=v){let w=1/u;h*=w,d*=w,m=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(th).addScaledVector(_o,d),m}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){nh.subVectors(t,e),yo.subVectors(i,e),ih.crossVectors(nh,yo);let a=this.direction.dot(ih),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ns.subVectors(this.origin,e);let l=o*this.direction.dot(yo.crossVectors(ns,yo));if(l<0)return null;let c=o*this.direction.dot(nh.cross(ns));if(c<0||l+c>a)return null;let u=-o*ns.dot(ih);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,d,m,v,w,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,m,v,w,g)}set(e,t,i,s,r,a,o,l,c,u,h,d,m,v,w,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=v,f[11]=w,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),a=1/vr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,m=a*h,v=o*u,w=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=d-w*c,t[9]=-o*l,t[2]=w-d*c,t[6]=v+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,m=l*h,v=c*u,w=c*h;t[0]=d+w*o,t[4]=v*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-v,t[6]=w+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,m=l*h,v=c*u,w=c*h;t[0]=d-w*o,t[4]=-a*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*u,t[9]=w-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,m=a*h,v=o*u,w=o*h;t[0]=l*u,t[4]=v*c-m,t[8]=d*c+w,t[1]=l*h,t[5]=w*c+d,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,v=o*l,w=o*c;t[0]=l*u,t[4]=w-d*h,t[8]=v*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+v,t[10]=d-w*h}else if(e.order==="XZY"){let d=a*l,m=a*c,v=o*l,w=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+w,t[5]=a*u,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*u,t[10]=w*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,cm)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),is.crossVectors(i,Pn),is.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),is.crossVectors(i,Pn)),is.normalize(),Mo.crossVectors(Pn,is),s[0]=is.x,s[4]=Mo.x,s[8]=Pn.x,s[1]=is.y,s[5]=Mo.y,s[9]=Pn.y,s[2]=is.z,s[6]=Mo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],m=i[13],v=i[2],w=i[6],g=i[10],f=i[14],b=i[3],S=i[7],x=i[11],C=i[15],R=s[0],F=s[4],W=s[8],_=s[12],y=s[1],M=s[5],T=s[9],E=s[13],I=s[2],z=s[6],B=s[10],N=s[14],L=s[3],V=s[7],H=s[11],Q=s[15];return r[0]=a*R+o*y+l*I+c*L,r[4]=a*F+o*M+l*z+c*V,r[8]=a*W+o*T+l*B+c*H,r[12]=a*_+o*E+l*N+c*Q,r[1]=u*R+h*y+d*I+m*L,r[5]=u*F+h*M+d*z+m*V,r[9]=u*W+h*T+d*B+m*H,r[13]=u*_+h*E+d*N+m*Q,r[2]=v*R+w*y+g*I+f*L,r[6]=v*F+w*M+g*z+f*V,r[10]=v*W+w*T+g*B+f*H,r[14]=v*_+w*E+g*N+f*Q,r[3]=b*R+S*y+x*I+C*L,r[7]=b*F+S*M+x*z+C*V,r[11]=b*W+S*T+x*B+C*H,r[15]=b*_+S*E+x*N+C*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],m=e[14],v=e[3],w=e[7],g=e[11],f=e[15];return v*(+r*l*h-s*c*h-r*o*d+i*c*d+s*o*m-i*l*m)+w*(+t*l*m-t*c*d+r*a*d-s*a*m+s*c*u-r*l*u)+g*(+t*c*h-t*o*m-r*a*h+i*a*m+r*o*u-i*c*u)+f*(-s*o*u-t*l*h+t*o*d+s*a*h-i*a*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],m=e[11],v=e[12],w=e[13],g=e[14],f=e[15],b=h*g*c-w*d*c+w*l*m-o*g*m-h*l*f+o*d*f,S=v*d*c-u*g*c-v*l*m+a*g*m+u*l*f-a*d*f,x=u*w*c-v*h*c+v*o*m-a*w*m-u*o*f+a*h*f,C=v*h*l-u*w*l-v*o*d+a*w*d+u*o*g-a*h*g,R=t*b+i*S+s*x+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return e[0]=b*F,e[1]=(w*d*r-h*g*r-w*s*m+i*g*m+h*s*f-i*d*f)*F,e[2]=(o*g*r-w*l*r+w*s*c-i*g*c-o*s*f+i*l*f)*F,e[3]=(h*l*r-o*d*r-h*s*c+i*d*c+o*s*m-i*l*m)*F,e[4]=S*F,e[5]=(u*g*r-v*d*r+v*s*m-t*g*m-u*s*f+t*d*f)*F,e[6]=(v*l*r-a*g*r-v*s*c+t*g*c+a*s*f-t*l*f)*F,e[7]=(a*d*r-u*l*r+u*s*c-t*d*c-a*s*m+t*l*m)*F,e[8]=x*F,e[9]=(v*h*r-u*w*r-v*i*m+t*w*m+u*i*f-t*h*f)*F,e[10]=(a*w*r-v*o*r+v*i*c-t*w*c-a*i*f+t*o*f)*F,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*m-t*o*m)*F,e[12]=C*F,e[13]=(u*w*s-v*h*s+v*i*d-t*w*d-u*i*g+t*h*g)*F,e[14]=(v*o*s-a*w*s-v*i*l+t*w*l+a*i*g-t*o*g)*F,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*d+t*o*d)*F,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,m=r*u,v=r*h,w=a*u,g=a*h,f=o*h,b=l*c,S=l*u,x=l*h,C=i.x,R=i.y,F=i.z;return s[0]=(1-(w+f))*C,s[1]=(m+x)*C,s[2]=(v-S)*C,s[3]=0,s[4]=(m-x)*R,s[5]=(1-(d+f))*R,s[6]=(g+b)*R,s[7]=0,s[8]=(v+S)*F,s[9]=(g-b)*F,s[10]=(1-(d+w))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),o=vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);let c=1/r,u=1/a,h=1/o;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,t.setFromRotationMatrix(Kn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=gi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),m,v;if(o===gi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_a)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),d=(t+e)*c,m=(i+s)*u,v,w;if(o===gi)v=(a+r)*h,w=-2*h;else if(o===_a)v=r*h,w=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=w,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vr=new ie,Kn=new wt,lm=new ie(0,0,0),cm=new ie(1,1,1),is=new ie,Mo=new ie,Pn=new ie,ff=new wt,df=new Bi,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hm=0,pf=new ie,xr=new Bi,Ii=new wt,bo=new ie,fa=new ie,um=new ie,fm=new Bi,mf=new ie(1,0,0),gf=new ie(0,1,0),vf=new ie(0,0,1),xf={type:"added"},dm={type:"removed"},_r={type:"childadded",child:null},sh={type:"childremoved",child:null},$t=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ie,t=new xi,i=new Bi,s=new ie(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new $e}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(mf,e)}rotateY(e){return this.rotateOnAxis(gf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return pf.copy(e).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mf,e)}translateY(e){return this.translateOnAxis(gf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bo.copy(e):bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(fa,bo,this.up):Ii.lookAt(bo,fa,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ii),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dm),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};$t.DEFAULT_UP=new ie(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new ie,Pi=new ie,rh=new ie,Li=new ie,yr=new ie,Mr=new ie,_f=new ie,ah=new ie,oh=new ie,lh=new ie,ch=new Et,hh=new Et,uh=new Et,Di=class n{constructor(e=new ie,t=new ie,i=new ie){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Pi.subVectors(i,t),rh.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Pi),l=jn.dot(rh),c=Pi.dot(Pi),u=Pi.dot(rh),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ch,r.x),a.addScaledVector(hh,r.y),a.addScaledVector(uh,r.z),a}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Pi.subVectors(e,t),jn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),jn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,i),Mr.subVectors(r,i),ah.subVectors(e,i);let l=yr.dot(ah),c=Mr.dot(ah);if(l<=0&&c<=0)return t.copy(i);oh.subVectors(e,s);let u=yr.dot(oh),h=Mr.dot(oh);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(yr,a);lh.subVectors(e,r);let m=yr.dot(lh),v=Mr.dot(lh);if(v>=0&&m<=v)return t.copy(r);let w=m*c-l*v;if(w<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(Mr,o);let g=u*v-m*h;if(g<=0&&h-u>=0&&m-v>=0)return _f.subVectors(r,s),o=(h-u)/(h-u+(m-v)),t.copy(s).addScaledVector(_f,o);let f=1/(g+w+d);return a=w*f,o=d*f,t.copy(i).addScaledVector(yr,a).addScaledVector(Mr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},So={h:0,s:0,l:0};function fh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=im(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=fh(a,r,e+1/3),this.g=fh(a,r,e),this.b=fh(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Sd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ct.fromWorkingColorSpace(an.copy(this),e),Math.round(rt(an.r*255,0,255))*65536+Math.round(rt(an.g*255,0,255))*256+Math.round(rt(an.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=zt){ct.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(So);let i=Jc(ss.h,So.h,t),s=Jc(ss.s,So.s,t),r=Jc(ss.l,So.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new at;at.NAMES=Sd;var pm=0,ki=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Us,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Vo,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Ni&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==zo&&(i.blendSrc=this.blendSrc),this.blendDst!==Vo&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ti=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new ie,wo=new it,mm=0,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Go,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Go&&(e.usage=this.usage),e}};var Sa=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wa=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var on=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gm=0,On=new wt,dh=new $t,br=new ie,Ln=new ls,da=new ls,Jt=new ie,tn=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xh(e)?wa:Sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Ln.min,da.min),Ln.expandByPoint(Jt),Jt.addVectors(Ln.max,da.max),Ln.expandByPoint(Jt)):(Ln.expandByPoint(da.min),Ln.expandByPoint(da.max))}Ln.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),Jt.add(br)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let W=0;W<i.count;W++)o[W]=new ie,l[W]=new ie;let c=new ie,u=new ie,h=new ie,d=new it,m=new it,v=new it,w=new ie,g=new ie;function f(W,_,y){c.fromBufferAttribute(i,W),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),d.fromBufferAttribute(r,W),m.fromBufferAttribute(r,_),v.fromBufferAttribute(r,y),u.sub(c),h.sub(c),m.sub(d),v.sub(d);let M=1/(m.x*v.y-v.x*m.y);isFinite(M)&&(w.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(M),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(M),o[W].add(w),o[_].add(w),o[y].add(w),l[W].add(g),l[_].add(g),l[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let W=0,_=b.length;W<_;++W){let y=b[W],M=y.start,T=y.count;for(let E=M,I=M+T;E<I;E+=3)f(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let S=new ie,x=new ie,C=new ie,R=new ie;function F(W){C.fromBufferAttribute(s,W),R.copy(C);let _=o[W];S.copy(_),S.sub(C.multiplyScalar(C.dot(_))).normalize(),x.crossVectors(R,_);let M=x.dot(l[W])<0?-1:1;a.setXYZW(W,S.x,S.y,S.z,M)}for(let W=0,_=b.length;W<_;++W){let y=b[W],M=y.start,T=y.count;for(let E=M,I=M+T;E<I;E+=3)F(e.getX(E+0)),F(e.getX(E+1)),F(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new ie,r=new ie,a=new ie,o=new ie,l=new ie,c=new ie,u=new ie,h=new ie;if(e)for(let d=0,m=e.count;d<m;d+=3){let v=e.getX(d+0),w=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,w),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),m=0,v=0;for(let w=0,g=l.length;w<g;w++){o.isInterleavedBufferAttribute?m=l[w]*o.data.stride+o.offset:m=l[w]*u;for(let f=0;f<u;f++)d[v++]=c[m++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new wt,Is=new Ma,To=new Bs,Mf=new ie,Eo=new ie,Ao=new ie,Co=new ie,ph=new ie,Ro=new ie,bf=new ie,Io=new ie,Rt=class extends $t{constructor(e=new tn,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(ph.fromBufferAttribute(h,e),a?Ro.addScaledVector(ph,u):Ro.addScaledVector(ph.sub(t),u))}t.add(Ro)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(To.containsPoint(Is.origin)===!1&&(Is.intersectSphere(To,Mf)===null||Is.origin.distanceToSquared(Mf)>(e.far-e.near)**2))&&(yf.copy(r).invert(),Is.copy(e.ray).applyMatrix4(yf),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,w=d.length;v<w;v++){let g=d[v],f=a[g.materialIndex],b=Math.max(g.start,m.start),S=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let x=b,C=S;x<C;x+=3){let R=o.getX(x),F=o.getX(x+1),W=o.getX(x+2);s=Po(this,f,e,i,c,u,h,R,F,W),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),w=Math.min(o.count,m.start+m.count);for(let g=v,f=w;g<f;g+=3){let b=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);s=Po(this,a,e,i,c,u,h,b,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,w=d.length;v<w;v++){let g=d[v],f=a[g.materialIndex],b=Math.max(g.start,m.start),S=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=b,C=S;x<C;x+=3){let R=x,F=x+1,W=x+2;s=Po(this,f,e,i,c,u,h,R,F,W),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),w=Math.min(l.count,m.start+m.count);for(let g=v,f=w;g<f;g+=3){let b=g,S=g+1,x=g+2;s=Po(this,a,e,i,c,u,h,b,S,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function vm(n,e,t,i,s,r,a,o){let l;if(e.side===pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ni,o),l===null)return null;Io.copy(o),Io.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:n}}function Po(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Eo),n.getVertexPosition(l,Ao),n.getVertexPosition(c,Co);let u=vm(n,e,t,i,Eo,Ao,Co,bf);if(u){let h=new ie;Di.getBarycoord(bf,Eo,Ao,Co,h),s&&(u.uv=Di.getInterpolatedAttribute(s,o,l,c,h,new it)),r&&(u.uv1=Di.getInterpolatedAttribute(r,o,l,c,h,new it)),a&&(u.normal=Di.getInterpolatedAttribute(a,o,l,c,h,new ie),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new ie,materialIndex:0};Di.getNormal(Eo,Ao,Co,d.normal),u.face=d,u.barycoord=h}return u}var Dr=class n extends tn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,m=0;v("z","y","x",-1,-1,i,t,e,a,r,0),v("z","y","x",1,-1,i,t,-e,a,r,1),v("x","z","y",1,1,e,i,t,s,a,2),v("x","z","y",1,-1,e,i,-t,s,a,3),v("x","y","z",1,-1,e,t,i,s,r,4),v("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(u,3)),this.setAttribute("uv",new on(h,2));function v(w,g,f,b,S,x,C,R,F,W,_){let y=x/F,M=C/W,T=x/2,E=C/2,I=R/2,z=F+1,B=W+1,N=0,L=0,V=new ie;for(let H=0;H<B;H++){let Q=H*M-E;for(let re=0;re<z;re++){let se=re*y-T;V[w]=se*b,V[g]=Q*S,V[f]=I,c.push(V.x,V.y,V.z),V[w]=0,V[g]=0,V[f]=R>0?1:-1,u.push(V.x,V.y,V.z),h.push(re/F),h.push(1-H/W),N+=1}}for(let H=0;H<W;H++)for(let Q=0;Q<F;Q++){let re=d+Q+z*H,se=d+Q+z*(H+1),q=d+(Q+1)+z*(H+1),K=d+(Q+1)+z*H;l.push(re,se,K),l.push(se,q,K),L+=6}o.addGroup(m,L,_),m+=L,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=Ws(n[t]);for(let s in i)e[s]=i[s]}return e}function xm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ql={clone:Ws,merge:ln},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ta=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new ie,Sf=new it,wf=new it,en=class extends Ta{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Sf,wf),t.subVectors(wf,Sf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sr=-90,wr=1,Zo=class extends $t{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Sr,wr,e,t);s.layers=this.layers,this.add(s);let r=new en(Sr,wr,e,t);r.layers=this.layers,this.add(r);let a=new en(Sr,wr,e,t);a.layers=this.layers,this.add(a);let o=new en(Sr,wr,e,t);o.layers=this.layers,this.add(o);let l=new en(Sr,wr,e,t);l.layers=this.layers,this.add(l);let c=new en(Sr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=w,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ea=class extends dn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ea(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dr(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:zi});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=ei),new Zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Qn=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mm={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let g=t.getJointPose(w,i),f=this._getHandJoint(c,w);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Aa=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Go,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new ie,Ca=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Nr=class extends ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,pa=new ie,Er=new ie,Ar=new ie,Cr=new it,ma=new it,wd=new wt,Lo=new ie,ga=new ie,Do=new ie,Tf=new it,mh=new it,Ef=new it,Ra=class extends $t{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new tn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $o(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Ca(i,3,0,!1)),Tr.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new it(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Uo(Lo.set(-.5,-.5,0),Ar,a,Er,s,r),Uo(ga.set(.5,-.5,0),Ar,a,Er,s,r),Uo(Do.set(.5,.5,0),Ar,a,Er,s,r),Tf.set(0,0),mh.set(1,0),Ef.set(1,1);let o=e.ray.intersectTriangle(Lo,ga,Do,!1,pa);if(o===null&&(Uo(ga.set(-.5,.5,0),Ar,a,Er,s,r),mh.set(0,1),o=e.ray.intersectTriangle(Lo,Do,ga,!1,pa),o===null))return;let l=e.ray.origin.distanceTo(pa);l<e.near||l>e.far||t.push({distance:l,point:pa.clone(),uv:Di.getInterpolation(pa,Lo,ga,Do,Tf,mh,Ef,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Uo(n,e,t,i,s,r){Cr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ma.x=r*Cr.x-s*Cr.y,ma.y=s*Cr.x+r*Cr.y):ma.copy(Cr),n.copy(e),n.x+=ma.x,n.y+=ma.y,n.applyMatrix4(wd)}var gh=new ie,bm=new ie,Sm=new $e,di=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gh.subVectors(i,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(gh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sm.getNormalMatrix(e),s=this.coplanarPoint(gh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Bs,No=new ie,Fr=class{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],m=s[8],v=s[9],w=s[10],g=s[11],f=s[12],b=s[13],S=s[14],x=s[15];if(i[0].setComponents(l-r,d-c,g-m,x-f).normalize(),i[1].setComponents(l+r,d+c,g+m,x+f).normalize(),i[2].setComponents(l+a,d+u,g+v,x+b).normalize(),i[3].setComponents(l-a,d-u,g-v,x-b).normalize(),i[4].setComponents(l-o,d-h,g-w,x-S).normalize(),t===gi)i[5].setComponents(l+o,d+h,g+w,x+S).normalize();else if(t===_a)i[5].setComponents(o,h,w,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ko=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Af=new wt,bh=new Ma,Fo=new Bs,Oo=new ie,Ia=class extends $t{constructor(e=new tn,t=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,e.ray.intersectsSphere(Fo)===!1)return;Af.copy(s).invert(),bh.copy(e.ray).applyMatrix4(Af);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=d,w=m;v<w;v++){let g=c.getX(v);Oo.fromBufferAttribute(h,g),Cf(Oo,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,w=m;v<w;v++)Oo.fromBufferAttribute(h,v),Cf(Oo,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cf(n,e,t,i,s,r,a){let o=bh.distanceSqToPoint(n);if(o<t){let l=new ie;bh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ks=class extends dn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pa=class extends dn{constructor(e,t,i,s,r,a,o,l,c,u=Ds){if(u!==Ds&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ds&&(i=fs),i===void 0&&u===Fs&&(i=Gs),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var kn=class n extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,m=[],v=[],w=[],g=[];for(let f=0;f<u;f++){let b=f*d-a;for(let S=0;S<c;S++){let x=S*h-r;v.push(x,-b,0),w.push(0,0,1),g.push(S/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let S=b+c*f,x=b+c*(f+1),C=b+1+c*(f+1),R=b+1+c*f;m.push(S,x,R),m.push(x,C,R)}this.setIndex(m),this.setAttribute("position",new on(v,3)),this.setAttribute("normal",new on(w,3)),this.setAttribute("uv",new on(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var jo=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:r=e,o=2*t-i;break;case yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,l=2*i-t;break;case yh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(i-t)/(s-t),w=v*v,g=w*v,f=-d*g+2*d*w-d*v,b=(1+d)*g+(-1.5-2*d)*w+(-.5+d)*v+1,S=(-1-m)*g+(1.5+m)*w+.5*v,x=m*g-m*w;for(let C=0;C!==o;++C)r[C]=f*a[u+C]+b*a[c+C]+S*a[l+C]+x*a[h+C];return r}},tl=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},nl=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case va:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,m=h+i;for(let v=0;v!==i;++v){let w=t[h+v];if(w!==t[d+v]||w!==t[m+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ho;var cs=class extends zn{constructor(e,t,i){super(e,t,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=va;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends zn{};il.prototype.ValueTypeName="color";var sl=class extends zn{};sl.prototype.ValueTypeName="number";var rl=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Bi.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends zn{InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends zn{constructor(e,t,i){super(e,t,i)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=va;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends zn{};al.prototype.ValueTypeName="vector";var Sh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ol=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],v=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}},Td=new ol,Or=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Or.DEFAULT_MATERIAL_NAME="__DEFAULT";var ll=class extends Or{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Sh.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Pr("img");function l(){u(),Sh.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Da=class extends Or{constructor(e){super(e)}load(e,t,i,s){let r=new dn,a=new ll(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ua=class extends $t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Na=class extends Ua{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vh=new wt,Rf=new ie,If=new ie,wh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fa=class extends Ta{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Th=class extends wh{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var cl=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Yh="\\[\\]\\.:\\/",Tm=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",Em="[^"+Yh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Cm=/(WCOD+)?/.source.replace("WCOD",Em),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Pm=new RegExp("^"+Am+Cm+Rm+Im+"$"),Lm=["material","materials","bones","map"],Eh=class{constructor(e,t,i){let s=i||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Eh;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);function Jh(n,e,t,i){let s=Dm(i);switch(t){case Fh:return n*e;case Bh:return n*e;case kh:return n*e*2;case zh:return n*e/s.components*s.byteLength;case wl:return n*e/s.components*s.byteLength;case Vh:return n*e*2/s.components*s.byteLength;case Tl:return n*e*2/s.components*s.byteLength;case Oh:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case El:return n*e*4/s.components*s.byteLength;case ka:case za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(n,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(n,8)*Math.max(e,8)/2;case Pl:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ga:case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hh:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(n){switch(n){case Mi:case Dh:return{byteLength:1,components:1};case kr:case Uh:case zr:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case fs:case Ml:case bi:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Um(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<h.length;m++){let v=h[d],w=h[m];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++d,h[d]=w)}h.length=d+1;for(let m=0,v=h.length;m<v;m++){let w=h[m];n.bufferSubData(c,w.start*u.BYTES_PER_ELEMENT,u,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,U0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,t1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,o1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,d1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Vm,aomap_pars_fragment:Hm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:v0,fog_vertex:x0,fog_pars_vertex:_0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:E0,lights_toon_fragment:C0,lights_toon_pars_fragment:R0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:z0,map_fragment:V0,map_pars_fragment:H0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:K0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:vg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Sg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Ag,transmission_fragment:Cg,transmission_pars_fragment:Rg,uv_pars_fragment:Ig,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:kg,depth_vert:zg,depth_frag:Vg,distanceRGBA_vert:Hg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:$g,meshlambert_frag:Kg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:e1,meshnormal_frag:t1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:r1,meshtoon_vert:a1,meshtoon_frag:o1,points_vert:l1,points_frag:c1,shadow_vert:h1,shadow_frag:u1,sprite_vert:f1,sprite_frag:d1},Pe={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Si={basic:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new at(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:ln([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:ln([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new at(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:ln([Pe.points,Pe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:ln([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:ln([Pe.common,Pe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:ln([Pe.sprite,Pe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:ln([Pe.common,Pe.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:ln([Pe.lights,Pe.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Si.physical={uniforms:ln([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ec={r:0,b:0,g:0},Xs=new xi,p1=new wt;function m1(n,e,t,i,s,r,a){let o=new at(0),l=r===!0?0:1,c,u,h=null,d=0,m=null;function v(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function w(S){let x=!1,C=v(S);C===null?f(o,l):C&&C.isColor&&(f(C,1),x=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,x){let C=v(x);C&&(C.isCubeTexture||C.mapping===Oa)?(u===void 0&&(u=new Rt(new Dr(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Ws(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xs.copy(x.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(p1.makeRotationFromEuler(Xs)),u.material.toneMapped=ct.getTransfer(C.colorSpace)!==mt,(h!==C||d!==C.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,d=C.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Rt(new kn(2,2),new Ht({name:"BackgroundMaterial",uniforms:Ws(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(C.colorSpace)!==mt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||d!==C.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=C,d=C.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,x){S.getRGB(ec,qh(n)),i.buffers.color.setClear(ec.r,ec.g,ec.b,x,a)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:w,addToRenderList:g,dispose:b}}function g1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,M,T,E,I){let z=!1,B=h(E,T,M);r!==B&&(r=B,c(r.object)),z=m(y,E,T,I),z&&v(y,E,T,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,x(y,M,T,E),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,M,T){let E=T.wireframe===!0,I=i[y.id];I===void 0&&(I={},i[y.id]=I);let z=I[M.id];z===void 0&&(z={},I[M.id]=z);let B=z[E];return B===void 0&&(B=d(l()),z[E]=B),B}function d(y){let M=[],T=[],E=[];for(let I=0;I<t;I++)M[I]=0,T[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:T,attributeDivisors:E,object:y,attributes:{},index:null}}function m(y,M,T,E){let I=r.attributes,z=M.attributes,B=0,N=T.getAttributes();for(let L in N)if(N[L].location>=0){let H=I[L],Q=z[L];if(Q===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),H===void 0||H.attribute!==Q||Q&&H.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==E}function v(y,M,T,E){let I={},z=M.attributes,B=0,N=T.getAttributes();for(let L in N)if(N[L].location>=0){let H=z[L];H===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let Q={};Q.attribute=H,H&&H.data&&(Q.data=H.data),I[L]=Q,B++}r.attributes=I,r.attributesNum=B,r.index=E}function w(){let y=r.newAttributes;for(let M=0,T=y.length;M<T;M++)y[M]=0}function g(y){f(y,0)}function f(y,M){let T=r.newAttributes,E=r.enabledAttributes,I=r.attributeDivisors;T[y]=1,E[y]===0&&(n.enableVertexAttribArray(y),E[y]=1),I[y]!==M&&(n.vertexAttribDivisor(y,M),I[y]=M)}function b(){let y=r.newAttributes,M=r.enabledAttributes;for(let T=0,E=M.length;T<E;T++)M[T]!==y[T]&&(n.disableVertexAttribArray(T),M[T]=0)}function S(y,M,T,E,I,z,B){B===!0?n.vertexAttribIPointer(y,M,T,I,z):n.vertexAttribPointer(y,M,T,E,I,z)}function x(y,M,T,E){w();let I=E.attributes,z=T.getAttributes(),B=M.defaultAttributeValues;for(let N in z){let L=z[N];if(L.location>=0){let V=I[N];if(V===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(V=y.instanceColor)),V!==void 0){let H=V.normalized,Q=V.itemSize,re=e.get(V);if(re===void 0)continue;let se=re.buffer,q=re.type,K=re.bytesPerElement,te=q===n.INT||q===n.UNSIGNED_INT||V.gpuType===Ml;if(V.isInterleavedBufferAttribute){let j=V.data,ce=j.stride,Me=V.offset;if(j.isInstancedInterleavedBuffer){for(let pe=0;pe<L.locationSize;pe++)f(L.location+pe,j.meshPerAttribute);y.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<L.locationSize;pe++)g(L.location+pe);n.bindBuffer(n.ARRAY_BUFFER,se);for(let pe=0;pe<L.locationSize;pe++)S(L.location+pe,Q/L.locationSize,q,H,ce*K,(Me+Q/L.locationSize*pe)*K,te)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<L.locationSize;j++)f(L.location+j,V.meshPerAttribute);y.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<L.locationSize;j++)g(L.location+j);n.bindBuffer(n.ARRAY_BUFFER,se);for(let j=0;j<L.locationSize;j++)S(L.location+j,Q/L.locationSize,q,H,Q*K,Q/L.locationSize*j*K,te)}}else if(B!==void 0){let H=B[N];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(L.location,H);break;case 3:n.vertexAttrib3fv(L.location,H);break;case 4:n.vertexAttrib4fv(L.location,H);break;default:n.vertexAttrib1fv(L.location,H)}}}}b()}function C(){W();for(let y in i){let M=i[y];for(let T in M){let E=M[T];for(let I in E)u(E[I].object),delete E[I];delete M[T]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;let M=i[y.id];for(let T in M){let E=M[T];for(let I in E)u(E[I].object),delete E[I];delete M[T]}delete i[y.id]}function F(y){for(let M in i){let T=i[M];if(T[y.id]===void 0)continue;let E=T[y.id];for(let I in E)u(E[I].object),delete E[I];delete T[y.id]}}function W(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:F,initAttributes:w,enableAttribute:g,disableUnusedAttributes:b}}function v1(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];t.update(m,i,1)}function l(c,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],u[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let v=0;for(let w=0;w<h;w++)v+=u[w]*d[w];t.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function x1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Vn&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let W=F===zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Mi&&i.convert(F)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==bi&&!W)}function l(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:C,maxSamples:R}}function _1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new di,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let v=h.clippingPlanes,w=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let b=r?0:i,S=b*4,x=f.clippingState||null;l.value=x,x=u(v,d,S,m);for(let C=0;C!==S;++C)x[C]=t[C];f.clippingState=x,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,v){let w=h!==null?h.length:0,g=null;if(w!==0){if(g=l.value,v!==!0||g===null){let f=m+w*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,x=m;S!==w;++S,x+=4)a.copy(h[S]).applyMatrix4(b,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,g}}function y1(n){let e=new WeakMap;function t(a,o){return o===xl?a.mapping=Vs:o===_l&&(a.mapping=Hs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xl||o===_l)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Jo(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Hr=4,Ed=[.125,.215,.35,.446,.526,.582],Zs=20,$h=new Fa,Ad=new at,Kh=null,jh=0,Qh=0,eu=!1,Ys=(1+Math.sqrt(5))/2,Vr=1/Ys,Cd=[new ie(-Ys,Vr,0),new ie(Ys,Vr,0),new ie(-Vr,0,Ys),new ie(Vr,0,Ys),new ie(0,Ys,-Vr),new ie(0,Ys,Vr),new ie(-1,1,-1),new ie(1,1,-1),new ie(-1,1,1),new ie(1,1,1)],M1=new ie,ic=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=M1}=r;Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kh,jh,Qh),this._renderer.xr.enabled=eu,e.scissorTest=!1,tc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Qh=this._renderer.getActiveMipmapLevel(),eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:zr,format:Vn,colorSpace:Os,depthBuffer:!1},s=Rd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=S1(r,e,t)}return s}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,$h)}_sceneToCubeUV(e,t,i,s,r){let l=new en(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(Ad),h.toneMapping=Vi,h.autoClear=!1;let v=new ti({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),w=new Rt(new Dr,v),g=!1,f=e.background;f?f.isColor&&(v.color.copy(f),e.background=null,g=!0):(v.color.copy(Ad),g=!0);for(let b=0;b<6;b++){let S=b%3;S===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):S===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let x=this._cubeSize;tc(s,S*x,b>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(w,l),h.render(e,l)}w.geometry.dispose(),w.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vs||e.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;tc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,$h)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cd[(s-r-1)%Cd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Rt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Zs-1),w=r/v,g=isFinite(r)?1+Math.floor(u*w):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);let f=[],b=0;for(let F=0;F<Zs;++F){let W=F/w,_=Math.exp(-W*W/2);f.push(_),F===0?b+=_:F<g&&(b+=2*_)}for(let F=0;F<f.length;F++)f[F]=f[F]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=v,d.mipInt.value=S-i;let x=this._sizeLods[s],C=3*x*(s>S-Hr?s-S+Hr:0),R=4*(this._cubeSize-x);tc(t,C,R,3*x,2*x),l.setRenderTarget(t),l.render(h,$h)}};function b1(n){let e=[],t=[],i=[],s=n,r=n-Hr+1+Ed.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Hr?l=Ed[a-n+Hr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,w=3,g=2,f=1,b=new Float32Array(w*v*m),S=new Float32Array(g*v*m),x=new Float32Array(f*v*m);for(let R=0;R<m;R++){let F=R%3*2/3-1,W=R>2?0:-1,_=[F,W,0,F+2/3,W,0,F+2/3,W+1,0,F,W,0,F+2/3,W+1,0,F,W+1,0];b.set(_,w*v*R),S.set(d,g*v*R);let y=[R,R,R,R,R,R];x.set(y,f*v*R)}let C=new tn;C.setAttribute("position",new Vt(b,w)),C.setAttribute("uv",new Vt(S,g)),C.setAttribute("faceIndex",new Vt(x,f)),e.push(C),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rd(n,e,t){let i=new vi(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function S1(n,e,t){let i=new Float32Array(Zs),s=new ie(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hu(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Id(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Pd(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function w1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===xl||l===_l,u=l===Vs||l===Hs;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new ic(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new ic(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function T1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ds("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function E1(n,e,t,i){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(h){let d=[],m=h.index,v=h.attributes.position,w=0;if(m!==null){let b=m.array;w=m.version;for(let S=0,x=b.length;S<x;S+=3){let C=b[S+0],R=b[S+1],F=b[S+2];d.push(C,R,R,F,F,C)}}else if(v!==void 0){let b=v.array;w=v.version;for(let S=0,x=b.length/3-1;S<x;S+=3){let C=S+0,R=S+1,F=S+2;d.push(C,R,R,F,F,C)}}else return;let g=new(Xh(d)?wa:Sa)(d,1);g.version=w;let f=r.get(h);f&&e.remove(f),r.set(h,g)}function u(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function A1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*a),t.update(m,i,1)}function c(d,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,d*a,v),t.update(m,i,v))}function u(d,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,v);let g=0;for(let f=0;f<v;f++)g+=m[f];t.update(g,i,1)}function h(d,m,v,w){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,m[f],w[f]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,w,0,v);let f=0;for(let b=0;b<v;b++)f+=m[b]*w[b];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function C1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function R1(n,e,t){let i=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let _=function(){F.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),w===!0&&(S=3);let x=o.attributes.position.count*S,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let R=new Float32Array(x*C*4*h),F=new ya(R,x,C,h);F.type=bi,F.needsUpdate=!0;let W=S*4;for(let y=0;y<h;y++){let M=g[y],T=f[y],E=b[y],I=x*C*4*y;for(let z=0;z<M.count;z++){let B=z*W;m===!0&&(s.fromBufferAttribute(M,z),R[I+B+0]=s.x,R[I+B+1]=s.y,R[I+B+2]=s.z,R[I+B+3]=0),v===!0&&(s.fromBufferAttribute(T,z),R[I+B+4]=s.x,R[I+B+5]=s.y,R[I+B+6]=s.z,R[I+B+7]=0),w===!0&&(s.fromBufferAttribute(E,z),R[I+B+8]=s.x,R[I+B+9]=s.y,R[I+B+10]=s.z,R[I+B+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:F,size:new it(x,C)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let w=0;w<c.length;w++)m+=c[w];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function I1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var $d=new dn,Ld=new Pa(1,1),Kd=new ya,jd=new Yo,Qd=new Ea,Dd=[],Ud=[],Nd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function Wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rc(n,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function P1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function N1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Od.set(i),n.uniformMatrix2fv(this.addr,!1,Od),Wt(t,i)}}function F1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Fd.set(i),n.uniformMatrix3fv(this.addr,!1,Fd),Wt(t,i)}}function O1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Nd.set(i),n.uniformMatrix4fv(this.addr,!1,Nd),Wt(t,i)}}function B1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function H1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function G1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ld.compareFunction=Gh,r=Ld):r=$d,t.setTexture2D(e||r,s)}function Y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jd,s)}function Z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qd,s)}function J1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kd,s)}function $1(n){switch(n){case 5126:return P1;case 35664:return L1;case 35665:return D1;case 35666:return U1;case 35674:return N1;case 35675:return F1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return k1;case 35668:case 35672:return z1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return G1;case 36295:return W1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return J1}}function K1(n,e){n.uniform1fv(this.addr,e)}function j1(n,e){let t=Wr(e,this.size,2);n.uniform2fv(this.addr,t)}function Q1(n,e){let t=Wr(e,this.size,3);n.uniform3fv(this.addr,t)}function ev(n,e){let t=Wr(e,this.size,4);n.uniform4fv(this.addr,t)}function tv(n,e){let t=Wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nv(n,e){let t=Wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iv(n,e){let t=Wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sv(n,e){n.uniform1iv(this.addr,e)}function rv(n,e){n.uniform2iv(this.addr,e)}function av(n,e){n.uniform3iv(this.addr,e)}function ov(n,e){n.uniform4iv(this.addr,e)}function lv(n,e){n.uniform1uiv(this.addr,e)}function cv(n,e){n.uniform2uiv(this.addr,e)}function hv(n,e){n.uniform3uiv(this.addr,e)}function uv(n,e){n.uniform4uiv(this.addr,e)}function fv(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$d,r[a])}function dv(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jd,r[a])}function pv(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qd,r[a])}function mv(n,e,t){let i=this.cache,s=e.length,r=rc(t,s);Gt(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function gv(n){switch(n){case 5126:return K1;case 35664:return j1;case 35665:return Q1;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function Bd(n,e){n.seq.push(e),n.map[e.id]=e}function vv(n,e,t){let i=n.name,s=i.length;for(tu.lastIndex=0;;){let r=tu.exec(i),a=tu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bd(t,c===void 0?new nu(o,n,e):new iu(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new su(o),Bd(t,h)),t=h}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);vv(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function kd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xv=37297,_v=0;function yv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var zd=new $e;function Mv(n){ct._getMatrix(zd,ct.workingColorSpace,n);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Vd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+yv(n.getShaderSource(e),a)}else return s}function bv(n,e){let t=Mv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Sv(n,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case id:t="ACESFilmic";break;case rd:t="AgX";break;case ad:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new ie;function wv(){ct.getLuminanceCoefficients(nc);let n=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Ev(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Av(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wa(n){return n!==""}function Hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(Cv,Iv)}var Rv=new Map;function Iv(n,e){let t=Qe[e];if(t===void 0){let i=Rv.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ru(t)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(n){return n.replace(Pv,Lv)}function Lv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Dv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function Uv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Nv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function Fv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ph:e="ENVMAP_BLENDING_MULTIPLY";break;case jf:e="ENVMAP_BLENDING_MIX";break;case Qf:e="ENVMAP_BLENDING_ADD";break}return e}function Ov(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Bv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Dv(t),c=Uv(t),u=Nv(t),h=Fv(t),d=Ov(t),m=Tv(t),v=Ev(r),w=s.createProgram(),g,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wa).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wa).join(`
`),f.length>0&&(f+=`
`)):(g=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),f=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),a=ru(a),a=Hd(a,t),a=Gd(a,t),o=ru(o),o=Hd(o,t),o=Gd(o,t),a=Wd(a),o=Wd(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=b+g+a,x=b+f+o,C=kd(s,s.VERTEX_SHADER,S),R=kd(s,s.FRAGMENT_SHADER,x);s.attachShader(w,C),s.attachShader(w,R),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function F(M){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(w).trim(),E=s.getShaderInfoLog(C).trim(),I=s.getShaderInfoLog(R).trim(),z=!0,B=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,w,C,R);else{let N=Vd(s,C,"vertex"),L=Vd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+T+`
`+N+`
`+L)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(E===""||I==="")&&(B=!1);B&&(M.diagnostics={runnable:z,programLog:T,vertexShader:{log:E,prefix:g},fragmentShader:{log:I,prefix:f}})}s.deleteShader(C),s.deleteShader(R),W=new Gr(s,w),_=Av(s,w)}let W;this.getUniforms=function(){return W===void 0&&F(this),W};let _;this.getAttributes=function(){return _===void 0&&F(this),_};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(w,xv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_v++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=C,this.fragmentShader=R,this}var kv=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}};function zv(n,e,t,i,s,r,a){let o=new ba,l=new au,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,y,M,T,E){let I=T.fog,z=E.geometry,B=_.isMeshStandardMaterial?T.environment:null,N=(_.isMeshStandardMaterial?t:e).get(_.envMap||B),L=N&&N.mapping===Oa?N.image.height:null,V=v[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let H=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Q=H!==void 0?H.length:0,re=0;z.morphAttributes.position!==void 0&&(re=1),z.morphAttributes.normal!==void 0&&(re=2),z.morphAttributes.color!==void 0&&(re=3);let se,q,K,te;if(V){let ft=Si[V];se=ft.vertexShader,q=ft.fragmentShader}else se=_.vertexShader,q=_.fragmentShader,l.update(_),K=l.getVertexShaderID(_),te=l.getFragmentShaderID(_);let j=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Me=E.isInstancedMesh===!0,pe=E.isBatchedMesh===!0,ye=!!_.map,de=!!_.matcap,Ae=!!N,G=!!_.aoMap,Te=!!_.lightMap,Ee=!!_.bumpMap,Ce=!!_.normalMap,_e=!!_.displacementMap,We=!!_.emissiveMap,Le=!!_.metalnessMap,O=!!_.roughnessMap,p=_.anisotropy>0,P=_.clearcoat>0,U=_.dispersion>0,D=_.iridescence>0,k=_.sheen>0,Y=_.transmission>0,X=p&&!!_.anisotropyMap,Z=P&&!!_.clearcoatMap,he=P&&!!_.clearcoatNormalMap,J=P&&!!_.clearcoatRoughnessMap,ae=D&&!!_.iridescenceMap,ge=D&&!!_.iridescenceThicknessMap,me=k&&!!_.sheenColorMap,fe=k&&!!_.sheenRoughnessMap,Re=!!_.specularMap,xe=!!_.specularColorMap,Fe=!!_.specularIntensityMap,$=Y&&!!_.transmissionMap,Ie=Y&&!!_.thicknessMap,ue=!!_.gradientMap,ve=!!_.alphaMap,De=_.alphaTest>0,Ue=!!_.alphaHash,Ze=!!_.extensions,bt=Vi;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(bt=n.toneMapping);let qt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:q,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:te,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:pe,batchingColor:pe&&E._colorsTexture!==null,instancing:Me,instancingColor:Me&&E.instanceColor!==null,instancingMorph:Me&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Os,alphaToCoverage:!!_.alphaToCoverage,map:ye,matcap:de,envMap:Ae,envMapMode:Ae&&N.mapping,envMapCubeUVHeight:L,aoMap:G,lightMap:Te,bumpMap:Ee,normalMap:Ce,displacementMap:d&&_e,emissiveMap:We,normalMapObjectSpace:Ce&&_.normalMapType===ud,normalMapTangentSpace:Ce&&_.normalMapType===hd,metalnessMap:Le,roughnessMap:O,anisotropy:p,anisotropyMap:X,clearcoat:P,clearcoatMap:Z,clearcoatNormalMap:he,clearcoatRoughnessMap:J,dispersion:U,iridescence:D,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:k,sheenColorMap:me,sheenRoughnessMap:fe,specularMap:Re,specularColorMap:xe,specularIntensityMap:Fe,transmission:Y,transmissionMap:$,thicknessMap:Ie,gradientMap:ue,opaque:_.transparent===!1&&_.blending===Us&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:De,alphaHash:Ue,combine:_.combine,mapUv:ye&&w(_.map.channel),aoMapUv:G&&w(_.aoMap.channel),lightMapUv:Te&&w(_.lightMap.channel),bumpMapUv:Ee&&w(_.bumpMap.channel),normalMapUv:Ce&&w(_.normalMap.channel),displacementMapUv:_e&&w(_.displacementMap.channel),emissiveMapUv:We&&w(_.emissiveMap.channel),metalnessMapUv:Le&&w(_.metalnessMap.channel),roughnessMapUv:O&&w(_.roughnessMap.channel),anisotropyMapUv:X&&w(_.anisotropyMap.channel),clearcoatMapUv:Z&&w(_.clearcoatMap.channel),clearcoatNormalMapUv:he&&w(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&w(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&w(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&w(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&w(_.sheenColorMap.channel),sheenRoughnessMapUv:fe&&w(_.sheenRoughnessMap.channel),specularMapUv:Re&&w(_.specularMap.channel),specularColorMapUv:xe&&w(_.specularColorMap.channel),specularIntensityMapUv:Fe&&w(_.specularIntensityMap.channel),transmissionMapUv:$&&w(_.transmissionMap.channel),thicknessMapUv:Ie&&w(_.thicknessMap.channel),alphaMapUv:ve&&w(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ce||p),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!z.attributes.uv&&(ye||ve),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ce,skinning:E.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:re,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:ye&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:We&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function f(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let M in _.defines)y.push(M),y.push(_.defines[M]);return _.isRawShaderMaterial===!1&&(b(y,_),S(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function b(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function S(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){let y=v[_.type],M;if(y){let T=Si[y];M=Ql.clone(T.uniforms)}else M=_.uniforms;return M}function C(_,y){let M;for(let T=0,E=u.length;T<E;T++){let I=u[T];if(I.cacheKey===y){M=I,++M.usedTimes;break}}return M===void 0&&(M=new Bv(n,y,_,r),u.push(M)),M}function R(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function F(_){l.remove(_)}function W(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:R,releaseShaderCache:F,programs:u,dispose:W}}function Vv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,d,m,v,w,g){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:m,groupOrder:v,renderOrder:h.renderOrder,z:w,group:g},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=m,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=w,f.group=g),e++,f}function o(h,d,m,v,w,g){let f=a(h,d,m,v,w,g);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(h,d,m,v,w,g){let f=a(h,d,m,v,w,g);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||Hv),i.length>1&&i.sort(d||qd),s.length>1&&s.sort(d||qd)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Gv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Yd,n.set(i,[a])):s>=r.length?(a=new Yd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ie,color:new at};break;case"SpotLight":t={position:new ie,direction:new ie,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return n[e.id]=t,t}}}function Xv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qv=0;function Yv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zv(n){let e=new Wv,t=Xv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ie);let s=new ie,r=new wt,a=new wt;function o(c){let u=0,h=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let m=0,v=0,w=0,g=0,f=0,b=0,S=0,x=0,C=0,R=0,F=0;c.sort(Yv);for(let _=0,y=c.length;_<y;_++){let M=c[_],T=M.color,E=M.intensity,I=M.distance,z=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=T.r*E,h+=T.g*E,d+=T.b*E;else if(M.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(M.sh.coefficients[B],E);F++}else if(M.isDirectionalLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let N=M.shadow,L=t.get(M);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=M.shadow.matrix,b++}i.directional[m]=B,m++}else if(M.isSpotLight){let B=e.get(M);B.position.setFromMatrixPosition(M.matrixWorld),B.color.copy(T).multiplyScalar(E),B.distance=I,B.coneCos=Math.cos(M.angle),B.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),B.decay=M.decay,i.spot[w]=B;let N=M.shadow;if(M.map&&(i.spotLightMap[C]=M.map,C++,N.updateMatrices(M),M.castShadow&&R++),i.spotLightMatrix[w]=N.matrix,M.castShadow){let L=t.get(M);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,i.spotShadow[w]=L,i.spotShadowMap[w]=z,x++}w++}else if(M.isRectAreaLight){let B=e.get(M);B.color.copy(T).multiplyScalar(E),B.halfWidth.set(M.width*.5,0,0),B.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=B,g++}else if(M.isPointLight){let B=e.get(M);if(B.color.copy(M.color).multiplyScalar(M.intensity),B.distance=M.distance,B.decay=M.decay,M.castShadow){let N=M.shadow,L=t.get(M);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,L.shadowCameraNear=N.camera.near,L.shadowCameraFar=N.camera.far,i.pointShadow[v]=L,i.pointShadowMap[v]=z,i.pointShadowMatrix[v]=M.shadow.matrix,S++}i.point[v]=B,v++}else if(M.isHemisphereLight){let B=e.get(M);B.skyColor.copy(M.color).multiplyScalar(E),B.groundColor.copy(M.groundColor).multiplyScalar(E),i.hemi[f]=B,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let W=i.hash;(W.directionalLength!==m||W.pointLength!==v||W.spotLength!==w||W.rectAreaLength!==g||W.hemiLength!==f||W.numDirectionalShadows!==b||W.numPointShadows!==S||W.numSpotShadows!==x||W.numSpotMaps!==C||W.numLightProbes!==F)&&(i.directional.length=m,i.spot.length=w,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+C-R,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=F,W.directionalLength=m,W.pointLength=v,W.spotLength=w,W.rectAreaLength=g,W.hemiLength=f,W.numDirectionalShadows=b,W.numPointShadows=S,W.numSpotShadows=x,W.numSpotMaps=C,W.numLightProbes=F,i.version=qv++)}function l(c,u){let h=0,d=0,m=0,v=0,w=0,g=u.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let S=c[f];if(S.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(S.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let x=i.rectArea[v];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let x=i.hemi[w];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(g),w++}}}return{setup:o,setupView:l,state:i}}function Zd(n){let e=new Zv(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Jv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zd(n),e.set(s,[o])):r>=a.length?(o=new Zd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`;function jv(n,e,t){let i=new Fr,s=new it,r=new it,a=new Et,o=new jo({depthPacking:cd}),l=new Qo,c={},u=t.maxTextureSize,h={[Ni]:pn,[pn]:Ni,[mn]:mn},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:$v,fragmentShader:Kv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new tn;v.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Rt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let f=this.type;this.render=function(R,F,W){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),T=n.state;T.setBlending(zi),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let E=f!==_i&&this.type===_i,I=f===_i&&this.type!==_i;for(let z=0,B=R.length;z<B;z++){let N=R[z],L=N.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let V=L.getFrameExtents();if(s.multiply(V),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,L.mapSize.y=r.y)),L.map===null||E===!0||I===!0){let Q=this.type!==_i?{minFilter:Bn,magFilter:Bn}:{};L.map!==null&&L.map.dispose(),L.map=new vi(s.x,s.y,Q),L.map.texture.name=N.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let H=L.getViewportCount();for(let Q=0;Q<H;Q++){let re=L.getViewport(Q);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),T.viewport(a),L.updateMatrices(N,Q),i=L.getFrustum(),x(F,W,L.camera,N,this.type)}L.isPointLightShadow!==!0&&this.type===_i&&b(L,W),L.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(_,y,M)};function b(R,F){let W=e.update(w);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(F,null,W,d,w,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(F,null,W,m,w,null)}function S(R,F,W,_){let y=null,M=W.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(M!==void 0)y=M;else if(y=W.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let T=y.uuid,E=F.uuid,I=c[T];I===void 0&&(I={},c[T]=I);let z=I[E];z===void 0&&(z=y.clone(),I[E]=z,F.addEventListener("dispose",C)),y=z}if(y.visible=F.visible,y.wireframe=F.wireframe,_===_i?y.side=F.shadowSide!==null?F.shadowSide:F.side:y.side=F.shadowSide!==null?F.shadowSide:h[F.side],y.alphaMap=F.alphaMap,y.alphaTest=F.alphaTest,y.map=F.map,y.clipShadows=F.clipShadows,y.clippingPlanes=F.clippingPlanes,y.clipIntersection=F.clipIntersection,y.displacementMap=F.displacementMap,y.displacementScale=F.displacementScale,y.displacementBias=F.displacementBias,y.wireframeLinewidth=F.wireframeLinewidth,y.linewidth=F.linewidth,W.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let T=n.properties.get(y);T.light=W}return y}function x(R,F,W,_,y){if(R.visible===!1)return;if(R.layers.test(F.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===_i)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld);let E=e.update(R),I=R.material;if(Array.isArray(I)){let z=E.groups;for(let B=0,N=z.length;B<N;B++){let L=z[B],V=I[L.materialIndex];if(V&&V.visible){let H=S(R,V,_,y);R.onBeforeShadow(n,R,F,W,E,H,L),n.renderBufferDirect(W,null,E,H,R,L),R.onAfterShadow(n,R,F,W,E,H,L)}}}else if(I.visible){let z=S(R,I,_,y);R.onBeforeShadow(n,R,F,W,E,z,null),n.renderBufferDirect(W,null,E,z,R,null),R.onAfterShadow(n,R,F,W,E,z,null)}}let T=R.children;for(let E=0,I=T.length;E<I;E++)x(T[E],F,W,_,y)}function C(R){R.target.removeEventListener("dispose",C);for(let W in c){let _=c[W],y=R.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var Qv={[ul]:fl,[dl]:gl,[pl]:vl,[Ns]:ml,[fl]:ul,[gl]:dl,[vl]:pl,[ml]:Ns};function ex(n,e){function t(){let $=!1,Ie=new Et,ue=null,ve=new Et(0,0,0,0);return{setMask:function(De){ue!==De&&!$&&(n.colorMask(De,De,De,De),ue=De)},setLocked:function(De){$=De},setClear:function(De,Ue,Ze,bt,qt){qt===!0&&(De*=bt,Ue*=bt,Ze*=bt),Ie.set(De,Ue,Ze,bt),ve.equals(Ie)===!1&&(n.clearColor(De,Ue,Ze,bt),ve.copy(Ie))},reset:function(){$=!1,ue=null,ve.set(-1,0,0,0)}}}function i(){let $=!1,Ie=!1,ue=null,ve=null,De=null;return{setReversed:function(Ue){if(Ie!==Ue){let Ze=e.get("EXT_clip_control");Ie?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let bt=De;De=null,this.setClear(bt)}Ie=Ue},getReversed:function(){return Ie},setTest:function(Ue){Ue?j(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(Ue){ue!==Ue&&!$&&(n.depthMask(Ue),ue=Ue)},setFunc:function(Ue){if(Ie&&(Ue=Qv[Ue]),ve!==Ue){switch(Ue){case ul:n.depthFunc(n.NEVER);break;case fl:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case pl:n.depthFunc(n.EQUAL);break;case ml:n.depthFunc(n.GEQUAL);break;case gl:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Ue}},setLocked:function(Ue){$=Ue},setClear:function(Ue){De!==Ue&&(Ie&&(Ue=1-Ue),n.clearDepth(Ue),De=Ue)},reset:function(){$=!1,ue=null,ve=null,De=null,Ie=!1}}}function s(){let $=!1,Ie=null,ue=null,ve=null,De=null,Ue=null,Ze=null,bt=null,qt=null;return{setTest:function(ft){$||(ft?j(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(ft){Ie!==ft&&!$&&(n.stencilMask(ft),Ie=ft)},setFunc:function(ft,Tn,Zn){(ue!==ft||ve!==Tn||De!==Zn)&&(n.stencilFunc(ft,Tn,Zn),ue=ft,ve=Tn,De=Zn)},setOp:function(ft,Tn,Zn){(Ue!==ft||Ze!==Tn||bt!==Zn)&&(n.stencilOp(ft,Tn,Zn),Ue=ft,Ze=Tn,bt=Zn)},setLocked:function(ft){$=ft},setClear:function(ft){qt!==ft&&(n.clearStencil(ft),qt=ft)},reset:function(){$=!1,Ie=null,ue=null,ve=null,De=null,Ue=null,Ze=null,bt=null,qt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,m=[],v=null,w=!1,g=null,f=null,b=null,S=null,x=null,C=null,R=null,F=new at(0,0,0),W=0,_=!1,y=null,M=null,T=null,E=null,I=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,N=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=N>=2);let V=null,H={},Q=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),se=new Et().fromArray(Q),q=new Et().fromArray(re);function K($,Ie,ue,ve){let De=new Uint8Array(4),Ue=n.createTexture();n.bindTexture($,Ue),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<ue;Ze++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ie,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(Ie+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Ue}let te={};te[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Ns),Ee(!1),Ce(Ah),j(n.CULL_FACE),G(zi);function j($){u[$]!==!0&&(n.enable($),u[$]=!0)}function ce($){u[$]!==!1&&(n.disable($),u[$]=!1)}function Me($,Ie){return h[$]!==Ie?(n.bindFramebuffer($,Ie),h[$]=Ie,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ie),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ie),!0):!1}function pe($,Ie){let ue=m,ve=!1;if($){ue=d.get(Ie),ue===void 0&&(ue=[],d.set(Ie,ue));let De=$.textures;if(ue.length!==De.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Ue=0,Ze=De.length;Ue<Ze;Ue++)ue[Ue]=n.COLOR_ATTACHMENT0+Ue;ue.length=De.length,ve=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ue)}function ye($){return v!==$?(n.useProgram($),v=$,!0):!1}let de={[os]:n.FUNC_ADD,[Nf]:n.FUNC_SUBTRACT,[Ff]:n.FUNC_REVERSE_SUBTRACT};de[Of]=n.MIN,de[Bf]=n.MAX;let Ae={[kf]:n.ZERO,[zf]:n.ONE,[Vf]:n.SRC_COLOR,[zo]:n.SRC_ALPHA,[Yf]:n.SRC_ALPHA_SATURATE,[Xf]:n.DST_COLOR,[Gf]:n.DST_ALPHA,[Hf]:n.ONE_MINUS_SRC_COLOR,[Vo]:n.ONE_MINUS_SRC_ALPHA,[qf]:n.ONE_MINUS_DST_COLOR,[Wf]:n.ONE_MINUS_DST_ALPHA,[Zf]:n.CONSTANT_COLOR,[Jf]:n.ONE_MINUS_CONSTANT_COLOR,[$f]:n.CONSTANT_ALPHA,[Kf]:n.ONE_MINUS_CONSTANT_ALPHA};function G($,Ie,ue,ve,De,Ue,Ze,bt,qt,ft){if($===zi){w===!0&&(ce(n.BLEND),w=!1);return}if(w===!1&&(j(n.BLEND),w=!0),$!==Uf){if($!==g||ft!==_){if((f!==os||x!==os)&&(n.blendEquation(n.FUNC_ADD),f=os,x=os),ft)switch($){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.ONE,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}b=null,S=null,C=null,R=null,F.set(0,0,0),W=0,g=$,_=ft}return}De=De||Ie,Ue=Ue||ue,Ze=Ze||ve,(Ie!==f||De!==x)&&(n.blendEquationSeparate(de[Ie],de[De]),f=Ie,x=De),(ue!==b||ve!==S||Ue!==C||Ze!==R)&&(n.blendFuncSeparate(Ae[ue],Ae[ve],Ae[Ue],Ae[Ze]),b=ue,S=ve,C=Ue,R=Ze),(bt.equals(F)===!1||qt!==W)&&(n.blendColor(bt.r,bt.g,bt.b,qt),F.copy(bt),W=qt),g=$,_=!1}function Te($,Ie){$.side===mn?ce(n.CULL_FACE):j(n.CULL_FACE);let ue=$.side===pn;Ie&&(ue=!ue),Ee(ue),$.blending===Us&&$.transparent===!1?G(zi):G($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let ve=$.stencilWrite;o.setTest(ve),ve&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),We($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee($){y!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),y=$)}function Ce($){$!==Pf?(j(n.CULL_FACE),$!==M&&($===Ah?n.cullFace(n.BACK):$===Lf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),M=$}function _e($){$!==T&&(B&&n.lineWidth($),T=$)}function We($,Ie,ue){$?(j(n.POLYGON_OFFSET_FILL),(E!==Ie||I!==ue)&&(n.polygonOffset(Ie,ue),E=Ie,I=ue)):ce(n.POLYGON_OFFSET_FILL)}function Le($){$?j(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function O($){$===void 0&&($=n.TEXTURE0+z-1),V!==$&&(n.activeTexture($),V=$)}function p($,Ie,ue){ue===void 0&&(V===null?ue=n.TEXTURE0+z-1:ue=V);let ve=H[ue];ve===void 0&&(ve={type:void 0,texture:void 0},H[ue]=ve),(ve.type!==$||ve.texture!==Ie)&&(V!==ue&&(n.activeTexture(ue),V=ue),n.bindTexture($,Ie||te[$]),ve.type=$,ve.texture=Ie)}function P(){let $=H[V];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function U(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function D(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function k(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Y(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Z(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ae(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function me($){se.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),se.copy($))}function fe($){q.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),q.copy($))}function Re($,Ie){let ue=c.get(Ie);ue===void 0&&(ue=new WeakMap,c.set(Ie,ue));let ve=ue.get($);ve===void 0&&(ve=n.getUniformBlockIndex(Ie,$.name),ue.set($,ve))}function xe($,Ie){let ve=c.get(Ie).get($);l.get(Ie)!==ve&&(n.uniformBlockBinding(Ie,ve,$.__bindingPointIndex),l.set(Ie,ve))}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},V=null,H={},h={},d=new WeakMap,m=[],v=null,w=!1,g=null,f=null,b=null,S=null,x=null,C=null,R=null,F=new at(0,0,0),W=0,_=!1,y=null,M=null,T=null,E=null,I=null,se.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ce,bindFramebuffer:Me,drawBuffers:pe,useProgram:ye,setBlending:G,setMaterial:Te,setFlipSided:Ee,setCullFace:Ce,setLineWidth:_e,setPolygonOffset:We,setScissorTest:Le,activeTexture:O,bindTexture:p,unbindTexture:P,compressedTexImage2D:U,compressedTexImage3D:D,texImage2D:ae,texImage3D:ge,updateUBOMapping:Re,uniformBlockBinding:xe,texStorage2D:he,texStorage3D:J,texSubImage2D:k,texSubImage3D:Y,compressedTexSubImage2D:X,compressedTexSubImage3D:Z,scissor:me,viewport:fe,reset:Fe}}function tx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(O,p){return m?new OffscreenCanvas(O,p):Pr("canvas")}function w(O,p,P){let U=1,D=Le(O);if((D.width>P||D.height>P)&&(U=P/Math.max(D.width,D.height)),U<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let k=Math.floor(U*D.width),Y=Math.floor(U*D.height);h===void 0&&(h=v(k,Y));let X=p?v(k,Y):h;return X.width=k,X.height=Y,X.getContext("2d").drawImage(O,0,0,k,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+k+"x"+Y+")."),X}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),O;return O}function g(O){return O.generateMipmaps}function f(O){n.generateMipmap(O)}function b(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(O,p,P,U,D=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let k=p;if(p===n.RED&&(P===n.FLOAT&&(k=n.R32F),P===n.HALF_FLOAT&&(k=n.R16F),P===n.UNSIGNED_BYTE&&(k=n.R8)),p===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(k=n.R8UI),P===n.UNSIGNED_SHORT&&(k=n.R16UI),P===n.UNSIGNED_INT&&(k=n.R32UI),P===n.BYTE&&(k=n.R8I),P===n.SHORT&&(k=n.R16I),P===n.INT&&(k=n.R32I)),p===n.RG&&(P===n.FLOAT&&(k=n.RG32F),P===n.HALF_FLOAT&&(k=n.RG16F),P===n.UNSIGNED_BYTE&&(k=n.RG8)),p===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(k=n.RG8UI),P===n.UNSIGNED_SHORT&&(k=n.RG16UI),P===n.UNSIGNED_INT&&(k=n.RG32UI),P===n.BYTE&&(k=n.RG8I),P===n.SHORT&&(k=n.RG16I),P===n.INT&&(k=n.RG32I)),p===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(k=n.RGB8UI),P===n.UNSIGNED_SHORT&&(k=n.RGB16UI),P===n.UNSIGNED_INT&&(k=n.RGB32UI),P===n.BYTE&&(k=n.RGB8I),P===n.SHORT&&(k=n.RGB16I),P===n.INT&&(k=n.RGB32I)),p===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),P===n.UNSIGNED_INT&&(k=n.RGBA32UI),P===n.BYTE&&(k=n.RGBA8I),P===n.SHORT&&(k=n.RGBA16I),P===n.INT&&(k=n.RGBA32I)),p===n.RGB&&P===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),p===n.RGBA){let Y=D?xa:ct.getTransfer(U);P===n.FLOAT&&(k=n.RGBA32F),P===n.HALF_FLOAT&&(k=n.RGBA16F),P===n.UNSIGNED_BYTE&&(k=Y===mt?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function x(O,p){let P;return O?p===null||p===fs||p===Gs?P=n.DEPTH24_STENCIL8:p===bi?P=n.DEPTH32F_STENCIL8:p===kr&&(P=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):p===null||p===fs||p===Gs?P=n.DEPTH_COMPONENT24:p===bi?P=n.DEPTH_COMPONENT32F:p===kr&&(P=n.DEPTH_COMPONENT16),P}function C(O,p){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bn&&O.minFilter!==ei?Math.log2(Math.max(p.width,p.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?p.mipmaps.length:1}function R(O){let p=O.target;p.removeEventListener("dispose",R),W(p),p.isVideoTexture&&u.delete(p)}function F(O){let p=O.target;p.removeEventListener("dispose",F),y(p)}function W(O){let p=i.get(O);if(p.__webglInit===void 0)return;let P=O.source,U=d.get(P);if(U){let D=U[p.__cacheKey];D.usedTimes--,D.usedTimes===0&&_(O),Object.keys(U).length===0&&d.delete(P)}i.remove(O)}function _(O){let p=i.get(O);n.deleteTexture(p.__webglTexture);let P=O.source,U=d.get(P);delete U[p.__cacheKey],a.memory.textures--}function y(O){let p=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(p.__webglFramebuffer[U]))for(let D=0;D<p.__webglFramebuffer[U].length;D++)n.deleteFramebuffer(p.__webglFramebuffer[U][D]);else n.deleteFramebuffer(p.__webglFramebuffer[U]);p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer[U])}else{if(Array.isArray(p.__webglFramebuffer))for(let U=0;U<p.__webglFramebuffer.length;U++)n.deleteFramebuffer(p.__webglFramebuffer[U]);else n.deleteFramebuffer(p.__webglFramebuffer);if(p.__webglDepthbuffer&&n.deleteRenderbuffer(p.__webglDepthbuffer),p.__webglMultisampledFramebuffer&&n.deleteFramebuffer(p.__webglMultisampledFramebuffer),p.__webglColorRenderbuffer)for(let U=0;U<p.__webglColorRenderbuffer.length;U++)p.__webglColorRenderbuffer[U]&&n.deleteRenderbuffer(p.__webglColorRenderbuffer[U]);p.__webglDepthRenderbuffer&&n.deleteRenderbuffer(p.__webglDepthRenderbuffer)}let P=O.textures;for(let U=0,D=P.length;U<D;U++){let k=i.get(P[U]);k.__webglTexture&&(n.deleteTexture(k.__webglTexture),a.memory.textures--),i.remove(P[U])}i.remove(O)}let M=0;function T(){M=0}function E(){let O=M;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),M+=1,O}function I(O){let p=[];return p.push(O.wrapS),p.push(O.wrapT),p.push(O.wrapR||0),p.push(O.magFilter),p.push(O.minFilter),p.push(O.anisotropy),p.push(O.internalFormat),p.push(O.format),p.push(O.type),p.push(O.generateMipmaps),p.push(O.premultiplyAlpha),p.push(O.flipY),p.push(O.unpackAlignment),p.push(O.colorSpace),p.join()}function z(O,p){let P=i.get(O);if(O.isVideoTexture&&_e(O),O.isRenderTargetTexture===!1&&O.version>0&&P.__version!==O.version){let U=O.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(P,O,p);return}}t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+p)}function B(O,p){let P=i.get(O);if(O.version>0&&P.__version!==O.version){q(P,O,p);return}t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+p)}function N(O,p){let P=i.get(O);if(O.version>0&&P.__version!==O.version){q(P,O,p);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+p)}function L(O,p){let P=i.get(O);if(O.version>0&&P.__version!==O.version){K(P,O,p);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+p)}let V={[Fi]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Ir]:n.MIRRORED_REPEAT},H={[Bn]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[Ba]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[yl]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Q={[fd]:n.NEVER,[xd]:n.ALWAYS,[dd]:n.LESS,[Gh]:n.LEQUAL,[pd]:n.EQUAL,[vd]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function re(O,p){if(p.type===bi&&e.has("OES_texture_float_linear")===!1&&(p.magFilter===ei||p.magFilter===yl||p.magFilter===Ba||p.magFilter===us||p.minFilter===ei||p.minFilter===yl||p.minFilter===Ba||p.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,V[p.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,V[p.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,V[p.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,H[p.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,H[p.minFilter]),p.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Q[p.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(p.magFilter===Bn||p.minFilter!==Ba&&p.minFilter!==us||p.type===bi&&e.has("OES_texture_float_linear")===!1)return;if(p.anisotropy>1||i.get(p).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(p.anisotropy,s.getMaxAnisotropy())),i.get(p).__currentAnisotropy=p.anisotropy}}}function se(O,p){let P=!1;O.__webglInit===void 0&&(O.__webglInit=!0,p.addEventListener("dispose",R));let U=p.source,D=d.get(U);D===void 0&&(D={},d.set(U,D));let k=I(p);if(k!==O.__cacheKey){D[k]===void 0&&(D[k]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,P=!0),D[k].usedTimes++;let Y=D[O.__cacheKey];Y!==void 0&&(D[O.__cacheKey].usedTimes--,Y.usedTimes===0&&_(p)),O.__cacheKey=k,O.__webglTexture=D[k].texture}return P}function q(O,p,P){let U=n.TEXTURE_2D;(p.isDataArrayTexture||p.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),p.isData3DTexture&&(U=n.TEXTURE_3D);let D=se(O,p),k=p.source;t.bindTexture(U,O.__webglTexture,n.TEXTURE0+P);let Y=i.get(k);if(k.version!==Y.__version||D===!0){t.activeTexture(n.TEXTURE0+P);let X=ct.getPrimaries(ct.workingColorSpace),Z=p.colorSpace===ni?null:ct.getPrimaries(p.colorSpace),he=p.colorSpace===ni||X===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let J=w(p.image,!1,s.maxTextureSize);J=We(p,J);let ae=r.convert(p.format,p.colorSpace),ge=r.convert(p.type),me=S(p.internalFormat,ae,ge,p.colorSpace,p.isVideoTexture);re(U,p);let fe,Re=p.mipmaps,xe=p.isVideoTexture!==!0,Fe=Y.__version===void 0||D===!0,$=k.dataReady,Ie=C(p,J);if(p.isDepthTexture)me=x(p.format===Fs,p.type),Fe&&(xe?t.texStorage2D(n.TEXTURE_2D,1,me,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,me,J.width,J.height,0,ae,ge,null));else if(p.isDataTexture)if(Re.length>0){xe&&Fe&&t.texStorage2D(n.TEXTURE_2D,Ie,me,Re[0].width,Re[0].height);for(let ue=0,ve=Re.length;ue<ve;ue++)fe=Re[ue],xe?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,fe.width,fe.height,ae,ge,fe.data):t.texImage2D(n.TEXTURE_2D,ue,me,fe.width,fe.height,0,ae,ge,fe.data);p.generateMipmaps=!1}else xe?(Fe&&t.texStorage2D(n.TEXTURE_2D,Ie,me,J.width,J.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,ae,ge,J.data)):t.texImage2D(n.TEXTURE_2D,0,me,J.width,J.height,0,ae,ge,J.data);else if(p.isCompressedTexture)if(p.isCompressedArrayTexture){xe&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,me,Re[0].width,Re[0].height,J.depth);for(let ue=0,ve=Re.length;ue<ve;ue++)if(fe=Re[ue],p.format!==Vn)if(ae!==null)if(xe){if($)if(p.layerUpdates.size>0){let De=Jh(fe.width,fe.height,p.format,p.type);for(let Ue of p.layerUpdates){let Ze=fe.data.subarray(Ue*De/fe.data.BYTES_PER_ELEMENT,(Ue+1)*De/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ue,fe.width,fe.height,1,ae,Ze)}p.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,fe.width,fe.height,J.depth,ae,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,me,fe.width,fe.height,J.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,fe.width,fe.height,J.depth,ae,ge,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,me,fe.width,fe.height,J.depth,0,ae,ge,fe.data)}else{xe&&Fe&&t.texStorage2D(n.TEXTURE_2D,Ie,me,Re[0].width,Re[0].height);for(let ue=0,ve=Re.length;ue<ve;ue++)fe=Re[ue],p.format!==Vn?ae!==null?xe?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,fe.width,fe.height,ae,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,me,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,fe.width,fe.height,ae,ge,fe.data):t.texImage2D(n.TEXTURE_2D,ue,me,fe.width,fe.height,0,ae,ge,fe.data)}else if(p.isDataArrayTexture)if(xe){if(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,me,J.width,J.height,J.depth),$)if(p.layerUpdates.size>0){let ue=Jh(J.width,J.height,p.format,p.type);for(let ve of p.layerUpdates){let De=J.data.subarray(ve*ue/J.data.BYTES_PER_ELEMENT,(ve+1)*ue/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,J.width,J.height,1,ae,ge,De)}p.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,ge,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,J.width,J.height,J.depth,0,ae,ge,J.data);else if(p.isData3DTexture)xe?(Fe&&t.texStorage3D(n.TEXTURE_3D,Ie,me,J.width,J.height,J.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,ge,J.data)):t.texImage3D(n.TEXTURE_3D,0,me,J.width,J.height,J.depth,0,ae,ge,J.data);else if(p.isFramebufferTexture){if(Fe)if(xe)t.texStorage2D(n.TEXTURE_2D,Ie,me,J.width,J.height);else{let ue=J.width,ve=J.height;for(let De=0;De<Ie;De++)t.texImage2D(n.TEXTURE_2D,De,me,ue,ve,0,ae,ge,null),ue>>=1,ve>>=1}}else if(Re.length>0){if(xe&&Fe){let ue=Le(Re[0]);t.texStorage2D(n.TEXTURE_2D,Ie,me,ue.width,ue.height)}for(let ue=0,ve=Re.length;ue<ve;ue++)fe=Re[ue],xe?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ae,ge,fe):t.texImage2D(n.TEXTURE_2D,ue,me,ae,ge,fe);p.generateMipmaps=!1}else if(xe){if(Fe){let ue=Le(J);t.texStorage2D(n.TEXTURE_2D,Ie,me,ue.width,ue.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,ge,J)}else t.texImage2D(n.TEXTURE_2D,0,me,ae,ge,J);g(p)&&f(U),Y.__version=k.version,p.onUpdate&&p.onUpdate(p)}O.__version=p.version}function K(O,p,P){if(p.image.length!==6)return;let U=se(O,p),D=p.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+P);let k=i.get(D);if(D.version!==k.__version||U===!0){t.activeTexture(n.TEXTURE0+P);let Y=ct.getPrimaries(ct.workingColorSpace),X=p.colorSpace===ni?null:ct.getPrimaries(p.colorSpace),Z=p.colorSpace===ni||Y===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,p.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,p.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,p.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=p.isCompressedTexture||p.image[0].isCompressedTexture,J=p.image[0]&&p.image[0].isDataTexture,ae=[];for(let ve=0;ve<6;ve++)!he&&!J?ae[ve]=w(p.image[ve],!0,s.maxCubemapSize):ae[ve]=J?p.image[ve].image:p.image[ve],ae[ve]=We(p,ae[ve]);let ge=ae[0],me=r.convert(p.format,p.colorSpace),fe=r.convert(p.type),Re=S(p.internalFormat,me,fe,p.colorSpace),xe=p.isVideoTexture!==!0,Fe=k.__version===void 0||U===!0,$=D.dataReady,Ie=C(p,ge);re(n.TEXTURE_CUBE_MAP,p);let ue;if(he){xe&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Re,ge.width,ge.height);for(let ve=0;ve<6;ve++){ue=ae[ve].mipmaps;for(let De=0;De<ue.length;De++){let Ue=ue[De];p.format!==Vn?me!==null?xe?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De,0,0,Ue.width,Ue.height,me,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De,Re,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De,0,0,Ue.width,Ue.height,me,fe,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De,Re,Ue.width,Ue.height,0,me,fe,Ue.data)}}}else{if(ue=p.mipmaps,xe&&Fe){ue.length>0&&Ie++;let ve=Le(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Re,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(J){xe?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ae[ve].width,ae[ve].height,me,fe,ae[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Re,ae[ve].width,ae[ve].height,0,me,fe,ae[ve].data);for(let De=0;De<ue.length;De++){let Ze=ue[De].image[ve].image;xe?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De+1,0,0,Ze.width,Ze.height,me,fe,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De+1,Re,Ze.width,Ze.height,0,me,fe,Ze.data)}}else{xe?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me,fe,ae[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Re,me,fe,ae[ve]);for(let De=0;De<ue.length;De++){let Ue=ue[De];xe?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De+1,0,0,me,fe,Ue.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De+1,Re,me,fe,Ue.image[ve])}}}g(p)&&f(n.TEXTURE_CUBE_MAP),k.__version=D.version,p.onUpdate&&p.onUpdate(p)}O.__version=p.version}function te(O,p,P,U,D,k){let Y=r.convert(P.format,P.colorSpace),X=r.convert(P.type),Z=S(P.internalFormat,Y,X,P.colorSpace),he=i.get(p),J=i.get(P);if(J.__renderTarget=p,!he.__hasExternalTextures){let ae=Math.max(1,p.width>>k),ge=Math.max(1,p.height>>k);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?t.texImage3D(D,k,Z,ae,ge,p.depth,0,Y,X,null):t.texImage2D(D,k,Z,ae,ge,0,Y,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),Ce(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,D,J.__webglTexture,0,Ee(p)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,D,J.__webglTexture,k),t.bindFramebuffer(n.FRAMEBUFFER,null)}function j(O,p,P){if(n.bindRenderbuffer(n.RENDERBUFFER,O),p.depthBuffer){let U=p.depthTexture,D=U&&U.isDepthTexture?U.type:null,k=x(p.stencilBuffer,D),Y=p.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=Ee(p);Ce(p)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,k,p.width,p.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,k,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,k,p.width,p.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,O)}else{let U=p.textures;for(let D=0;D<U.length;D++){let k=U[D],Y=r.convert(k.format,k.colorSpace),X=r.convert(k.type),Z=S(k.internalFormat,Y,X,k.colorSpace),he=Ee(p);P&&Ce(p)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Z,p.width,p.height):Ce(p)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Z,p.width,p.height):n.renderbufferStorage(n.RENDERBUFFER,Z,p.width,p.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(O,p){if(p&&p.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(p.depthTexture&&p.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=i.get(p.depthTexture);U.__renderTarget=p,(!U.__webglTexture||p.depthTexture.image.width!==p.width||p.depthTexture.image.height!==p.height)&&(p.depthTexture.image.width=p.width,p.depthTexture.image.height=p.height,p.depthTexture.needsUpdate=!0),z(p.depthTexture,0);let D=U.__webglTexture,k=Ee(p);if(p.depthTexture.format===Ds)Ce(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,D,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,D,0);else if(p.depthTexture.format===Fs)Ce(p)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,D,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function Me(O){let p=i.get(O),P=O.isWebGLCubeRenderTarget===!0;if(p.__boundDepthTexture!==O.depthTexture){let U=O.depthTexture;if(p.__depthDisposeCallback&&p.__depthDisposeCallback(),U){let D=()=>{delete p.__boundDepthTexture,delete p.__depthDisposeCallback,U.removeEventListener("dispose",D)};U.addEventListener("dispose",D),p.__depthDisposeCallback=D}p.__boundDepthTexture=U}if(O.depthTexture&&!p.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");ce(p.__webglFramebuffer,O)}else if(P){p.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer[U]),p.__webglDepthbuffer[U]===void 0)p.__webglDepthbuffer[U]=n.createRenderbuffer(),j(p.__webglDepthbuffer[U],O,!1);else{let D=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=p.__webglDepthbuffer[U];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,k)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,p.__webglFramebuffer),p.__webglDepthbuffer===void 0)p.__webglDepthbuffer=n.createRenderbuffer(),j(p.__webglDepthbuffer,O,!1);else{let U=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=p.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(O,p,P){let U=i.get(O);p!==void 0&&te(U.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&Me(O)}function ye(O){let p=O.texture,P=i.get(O),U=i.get(p);O.addEventListener("dispose",F);let D=O.textures,k=O.isWebGLCubeRenderTarget===!0,Y=D.length>1;if(Y||(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=p.version,a.memory.textures++),k){P.__webglFramebuffer=[];for(let X=0;X<6;X++)if(p.mipmaps&&p.mipmaps.length>0){P.__webglFramebuffer[X]=[];for(let Z=0;Z<p.mipmaps.length;Z++)P.__webglFramebuffer[X][Z]=n.createFramebuffer()}else P.__webglFramebuffer[X]=n.createFramebuffer()}else{if(p.mipmaps&&p.mipmaps.length>0){P.__webglFramebuffer=[];for(let X=0;X<p.mipmaps.length;X++)P.__webglFramebuffer[X]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(Y)for(let X=0,Z=D.length;X<Z;X++){let he=i.get(D[X]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&Ce(O)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let X=0;X<D.length;X++){let Z=D[X];P.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[X]);let he=r.convert(Z.format,Z.colorSpace),J=r.convert(Z.type),ae=S(Z.internalFormat,he,J,Z.colorSpace,O.isXRRenderTarget===!0),ge=Ee(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ae,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,P.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),j(P.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),re(n.TEXTURE_CUBE_MAP,p);for(let X=0;X<6;X++)if(p.mipmaps&&p.mipmaps.length>0)for(let Z=0;Z<p.mipmaps.length;Z++)te(P.__webglFramebuffer[X][Z],O,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,Z);else te(P.__webglFramebuffer[X],O,p,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(p)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let X=0,Z=D.length;X<Z;X++){let he=D[X],J=i.get(he);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),re(n.TEXTURE_2D,he),te(P.__webglFramebuffer,O,he,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,0),g(he)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(X=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,U.__webglTexture),re(X,p),p.mipmaps&&p.mipmaps.length>0)for(let Z=0;Z<p.mipmaps.length;Z++)te(P.__webglFramebuffer[Z],O,p,n.COLOR_ATTACHMENT0,X,Z);else te(P.__webglFramebuffer,O,p,n.COLOR_ATTACHMENT0,X,0);g(p)&&f(X),t.unbindTexture()}O.depthBuffer&&Me(O)}function de(O){let p=O.textures;for(let P=0,U=p.length;P<U;P++){let D=p[P];if(g(D)){let k=b(O),Y=i.get(D).__webglTexture;t.bindTexture(k,Y),f(k),t.unbindTexture()}}}let Ae=[],G=[];function Te(O){if(O.samples>0){if(Ce(O)===!1){let p=O.textures,P=O.width,U=O.height,D=n.COLOR_BUFFER_BIT,k=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=i.get(O),X=p.length>1;if(X)for(let Z=0;Z<p.length;Z++)t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let Z=0;Z<p.length;Z++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Z]);let he=i.get(p[Z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,P,U,0,0,P,U,D,n.NEAREST),l===!0&&(Ae.length=0,G.length=0,Ae.push(n.COLOR_ATTACHMENT0+Z),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Ae.push(k),G.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let Z=0;Z<p.length;Z++){t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Z]);let he=i.get(p[Z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let p=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[p])}}}function Ee(O){return Math.min(s.maxSamples,O.samples)}function Ce(O){let p=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&p.__useRenderToTexture!==!1}function _e(O){let p=a.render.frame;u.get(O)!==p&&(u.set(O,p),O.update())}function We(O,p){let P=O.colorSpace,U=O.format,D=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||P!==Os&&P!==ni&&(ct.getTransfer(P)===mt?(U!==Vn||D!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),p}function Le(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=T,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=N,this.setTextureCube=L,this.rebindTextures=pe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Ce}function nx(n,e){function t(i,s=ni){let r,a=ct.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return n.BYTE;if(i===Uh)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===bi)return n.FLOAT;if(i===zr)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===Vn)return n.RGBA;if(i===Bh)return n.LUMINANCE;if(i===kh)return n.LUMINANCE_ALPHA;if(i===Ds)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===Vh)return n.RG;if(i===Tl)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===ka||i===za||i===Va||i===Ha)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Rl||i===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Ll)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ul||i===Nl||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===Zl||i===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hh||i===$l||i===Kl||i===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new dn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ht({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends Oi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,v=null,w=new lu,g=t.getContextAttributes(),f=null,b=null,S=[],x=[],C=new it,R=null,F=new en;F.viewport=new Et;let W=new en;W.viewport=new Et;let _=[F,W],y=new cl,M=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=S[q];return K===void 0&&(K=new Ur,S[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=S[q];return K===void 0&&(K=new Ur,S[q]=K),K.getGripSpace()},this.getHand=function(q){let K=S[q];return K===void 0&&(K=new Ur,S[q]=K),K.getHandSpace()};function E(q){let K=x.indexOf(q.inputSource);if(K===-1)return;let te=S[K];te!==void 0&&(te.update(q.inputSource,q.frame,c||a),te.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let q=0;q<S.length;q++){let K=x[q];K!==null&&(x[q]=null,S[q].disconnect(K))}M=null,T=null,w.reset(),e.setRenderTarget(f),m=null,d=null,h=null,s=null,b=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,j=null,ce=null;g.depth&&(ce=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?Fs:Ds,j=g.stencil?Gs:fs);let Me={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Me),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new vi(d.textureWidth,d.textureHeight,{format:Vn,type:Mi,depthTexture:new Pa(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new vi(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function z(q){for(let K=0;K<q.removed.length;K++){let te=q.removed[K],j=x.indexOf(te);j>=0&&(x[j]=null,S[j].disconnect(te))}for(let K=0;K<q.added.length;K++){let te=q.added[K],j=x.indexOf(te);if(j===-1){for(let Me=0;Me<S.length;Me++)if(Me>=x.length){x.push(te),j=Me;break}else if(x[Me]===null){x[Me]=te,j=Me;break}if(j===-1)break}let ce=S[j];ce&&ce.connect(te)}}let B=new ie,N=new ie;function L(q,K,te){B.setFromMatrixPosition(K.matrixWorld),N.setFromMatrixPosition(te.matrixWorld);let j=B.distanceTo(N),ce=K.projectionMatrix.elements,Me=te.projectionMatrix.elements,pe=ce[14]/(ce[10]-1),ye=ce[14]/(ce[10]+1),de=(ce[9]+1)/ce[5],Ae=(ce[9]-1)/ce[5],G=(ce[8]-1)/ce[0],Te=(Me[8]+1)/Me[0],Ee=pe*G,Ce=pe*Te,_e=j/(-G+Te),We=_e*-G;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(We),q.translateZ(_e),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ce[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Le=pe+_e,O=ye+_e,p=Ee-We,P=Ce+(j-We),U=de*ye/O*Le,D=Ae*ye/O*Le;q.projectionMatrix.makePerspective(p,P,U,D,Le,O),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function V(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,te=q.far;w.texture!==null&&(w.depthNear>0&&(K=w.depthNear),w.depthFar>0&&(te=w.depthFar)),y.near=W.near=F.near=K,y.far=W.far=F.far=te,(M!==y.near||T!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,T=y.far),F.layers.mask=q.layers.mask|2,W.layers.mask=q.layers.mask|4,y.layers.mask=F.layers.mask|W.layers.mask;let j=q.parent,ce=y.cameras;V(y,j);for(let Me=0;Me<ce.length;Me++)V(ce[Me],j);ce.length===2?L(y,F,W):y.projectionMatrix.copy(F.projectionMatrix),H(q,y,j)};function H(q,K,te){te===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(te.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(y)};let Q=null;function re(q,K){if(u=K.getViewerPose(c||a),v=K,u!==null){let te=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let j=!1;te.length!==y.cameras.length&&(y.cameras.length=0,j=!0);for(let pe=0;pe<te.length;pe++){let ye=te[pe],de=null;if(m!==null)de=m.getViewport(ye);else{let G=h.getViewSubImage(d,ye);de=G.viewport,pe===0&&(e.setRenderTargetTextures(b,G.colorTexture,d.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(b))}let Ae=_[pe];Ae===void 0&&(Ae=new en,Ae.layers.enable(pe),Ae.viewport=new Et,_[pe]=Ae),Ae.matrix.fromArray(ye.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(ye.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(de.x,de.y,de.width,de.height),pe===0&&(y.matrix.copy(Ae.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),j===!0&&y.cameras.push(Ae)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let pe=h.getDepthInformation(te[0]);pe&&pe.isValid&&pe.texture&&w.init(e,pe,s.renderState)}}for(let te=0;te<S.length;te++){let j=x[te],ce=S[te];j!==null&&ce!==void 0&&ce.update(j,K,c||a)}Q&&Q(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}let se=new Jd;se.setAnimationLoop(re),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}},qs=new xi,rx=new wt;function ax(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,qh(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,b,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&m(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),w(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,b,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===pn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===pn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=e.get(f),S=b.envMap,x=b.envMapRotation;S&&(g.envMap.value=S,qs.copy(x),qs.x*=-1,qs.y*=-1,qs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),g.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(qs)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function w(g,f){let b=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ox(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let x=S.program;i.uniformBlockBinding(b,x)}function c(b,S){let x=s[b.id];x===void 0&&(v(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",g));let C=S.program;i.updateUBOMapping(b,C);let R=e.render.frame;r[b.id]!==R&&(d(b),r[b.id]=R)}function u(b){let S=h();b.__bindingPointIndex=S;let x=n.createBuffer(),C=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function h(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let S=s[b.id],x=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,F=x.length;R<F;R++){let W=Array.isArray(x[R])?x[R]:[x[R]];for(let _=0,y=W.length;_<y;_++){let M=W[_];if(m(M,R,_,C)===!0){let T=M.__offset,E=Array.isArray(M.value)?M.value:[M.value],I=0;for(let z=0;z<E.length;z++){let B=E[z],N=w(B);typeof B=="number"||typeof B=="boolean"?(M.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,T+I,M.__data)):B.isMatrix3?(M.__data[0]=B.elements[0],M.__data[1]=B.elements[1],M.__data[2]=B.elements[2],M.__data[3]=0,M.__data[4]=B.elements[3],M.__data[5]=B.elements[4],M.__data[6]=B.elements[5],M.__data[7]=0,M.__data[8]=B.elements[6],M.__data[9]=B.elements[7],M.__data[10]=B.elements[8],M.__data[11]=0):(B.toArray(M.__data,I),I+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,S,x,C){let R=b.value,F=S+"_"+x;if(C[F]===void 0)return typeof R=="number"||typeof R=="boolean"?C[F]=R:C[F]=R.clone(),!0;{let W=C[F];if(typeof R=="number"||typeof R=="boolean"){if(W!==R)return C[F]=R,!0}else if(W.equals(R)===!1)return W.copy(R),!0}return!1}function v(b){let S=b.uniforms,x=0,C=16;for(let F=0,W=S.length;F<W;F++){let _=Array.isArray(S[F])?S[F]:[S[F]];for(let y=0,M=_.length;y<M;y++){let T=_[y],E=Array.isArray(T.value)?T.value:[T.value];for(let I=0,z=E.length;I<z;I++){let B=E[I],N=w(B),L=x%C,V=L%N.boundary,H=L+V;x+=V,H!==0&&C-H<N.storage&&(x+=C-H),T.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=x,x+=N.storage}}}let R=x%C;return R>0&&(x+=C-R),b.__size=x,b.__cache={},this}function w(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){let S=b.target;S.removeEventListener("dispose",g);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var sc=class{constructor(e={}){let{canvas:t=_d(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=new Uint32Array(4),w=new Int32Array(4),g=null,f=null,b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Vi,this.toneMappingExposure=1;let x=this,C=!1,R=0,F=0,W=null,_=-1,y=null,M=new Et,T=new Et,E=null,I=new at(0),z=0,B=t.width,N=t.height,L=1,V=null,H=null,Q=new Et(0,0,B,N),re=new Et(0,0,B,N),se=!1,q=new Fr,K=!1,te=!1;this.transmissionResolutionScale=1;let j=new wt,ce=new wt,Me=new ie,pe=new Et,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Ae(){return W===null?L:1}let G=i;function Te(A,ee){return t.getContext(A,ee)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hl}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),G===null){let ee="webgl2";if(G=Te(ee,A),G===null)throw Te(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ee,Ce,_e,We,Le,O,p,P,U,D,k,Y,X,Z,he,J,ae,ge,me,fe,Re,xe,Fe,$;function Ie(){Ee=new T1(G),Ee.init(),xe=new nx(G,Ee),Ce=new x1(G,Ee,e,xe),_e=new ex(G,Ee),Ce.reverseDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),We=new C1(G),Le=new Vv,O=new tx(G,Ee,_e,Le,Ce,xe,We),p=new y1(x),P=new w1(x),U=new Um(G),Fe=new g1(G,U),D=new E1(G,U,We,Fe),k=new I1(G,D,U,We),me=new R1(G,Ce,O),J=new _1(Le),Y=new zv(x,p,P,Ee,Ce,Fe,J),X=new ax(x,Le),Z=new Gv,he=new Jv(Ee),ge=new m1(x,p,P,_e,k,m,l),ae=new jv(x,k,Ce),$=new ox(G,We,Ce,_e),fe=new v1(G,Ee,We),Re=new A1(G,Ee,We),We.programs=Y.programs,x.capabilities=Ce,x.extensions=Ee,x.properties=Le,x.renderLists=Z,x.shadowMap=ae,x.state=_e,x.info=We}Ie();let ue=new cu(x,G);this.xr=ue,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(A){A!==void 0&&(L=A,this.setSize(B,N,!1))},this.getSize=function(A){return A.set(B,N)},this.setSize=function(A,ee,oe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,N=ee,t.width=Math.floor(A*L),t.height=Math.floor(ee*L),oe===!0&&(t.style.width=A+"px",t.style.height=ee+"px"),this.setViewport(0,0,A,ee)},this.getDrawingBufferSize=function(A){return A.set(B*L,N*L).floor()},this.setDrawingBufferSize=function(A,ee,oe){B=A,N=ee,L=oe,t.width=Math.floor(A*oe),t.height=Math.floor(ee*oe),this.setViewport(0,0,A,ee)},this.getCurrentViewport=function(A){return A.copy(M)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,ee,oe,le){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,ee,oe,le),_e.viewport(M.copy(Q).multiplyScalar(L).round())},this.getScissor=function(A){return A.copy(re)},this.setScissor=function(A,ee,oe,le){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,ee,oe,le),_e.scissor(T.copy(re).multiplyScalar(L).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(A){_e.setScissorTest(se=A)},this.setOpaqueSort=function(A){V=A},this.setTransparentSort=function(A){H=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,ee=!0,oe=!0){let le=0;if(A){let ne=!1;if(W!==null){let Se=W.texture.format;ne=Se===El||Se===Tl||Se===wl}if(ne){let Se=W.texture.type,Ne=Se===Mi||Se===fs||Se===kr||Se===Gs||Se===bl||Se===Sl,ke=ge.getClearColor(),ze=ge.getClearAlpha(),Ye=ke.r,Je=ke.g,Ge=ke.b;Ne?(v[0]=Ye,v[1]=Je,v[2]=Ge,v[3]=ze,G.clearBufferuiv(G.COLOR,0,v)):(w[0]=Ye,w[1]=Je,w[2]=Ge,w[3]=ze,G.clearBufferiv(G.COLOR,0,w))}else le|=G.COLOR_BUFFER_BIT}ee&&(le|=G.DEPTH_BUFFER_BIT),oe&&(le|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ge.dispose(),Z.dispose(),he.dispose(),Le.dispose(),p.dispose(),P.dispose(),k.dispose(),Fe.dispose(),$.dispose(),Y.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ji),ue.removeEventListener("sessionend",Qi),ci.stop()};function ve(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=We.autoReset,ee=ae.enabled,oe=ae.autoUpdate,le=ae.needsUpdate,ne=ae.type;Ie(),We.autoReset=A,ae.enabled=ee,ae.autoUpdate=oe,ae.needsUpdate=le,ae.type=ne}function Ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ze(A){let ee=A.target;ee.removeEventListener("dispose",Ze),bt(ee)}function bt(A){qt(A),Le.remove(A)}function qt(A){let ee=Le.get(A).programs;ee!==void 0&&(ee.forEach(function(oe){Y.releaseProgram(oe)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,ee,oe,le,ne,Se){ee===null&&(ee=ye);let Ne=ne.isMesh&&ne.matrixWorld.determinant()<0,ke=hn(A,ee,oe,le,ne);_e.setMaterial(le,Ne);let ze=oe.index,Ye=1;if(le.wireframe===!0){if(ze=D.getWireframeAttribute(oe),ze===void 0)return;Ye=2}let Je=oe.drawRange,Ge=oe.attributes.position,lt=Je.start*Ye,dt=(Je.start+Je.count)*Ye;Se!==null&&(lt=Math.max(lt,Se.start*Ye),dt=Math.min(dt,(Se.start+Se.count)*Ye)),ze!==null?(lt=Math.max(lt,0),dt=Math.min(dt,ze.count)):Ge!=null&&(lt=Math.max(lt,0),dt=Math.min(dt,Ge.count));let Ft=dt-lt;if(Ft<0||Ft===1/0)return;Fe.setup(ne,le,ke,oe,ze);let At,ht=fe;if(ze!==null&&(At=U.get(ze),ht=Re,ht.setIndex(At)),ne.isMesh)le.wireframe===!0?(_e.setLineWidth(le.wireframeLinewidth*Ae()),ht.setMode(G.LINES)):ht.setMode(G.TRIANGLES);else if(ne.isLine){let Xe=le.linewidth;Xe===void 0&&(Xe=1),_e.setLineWidth(Xe*Ae()),ne.isLineSegments?ht.setMode(G.LINES):ne.isLineLoop?ht.setMode(G.LINE_LOOP):ht.setMode(G.LINE_STRIP)}else ne.isPoints?ht.setMode(G.POINTS):ne.isSprite&&ht.setMode(G.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))ht.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Xe=ne._multiDrawStarts,jt=ne._multiDrawCounts,pt=ne._multiDrawCount,Jn=ze?U.get(ze).bytesPerElement:1,lr=Le.get(le).currentProgram.getUniforms();for(let Cn=0;Cn<pt;Cn++)lr.setValue(G,"_gl_DrawID",Cn),ht.render(Xe[Cn]/Jn,jt[Cn])}else if(ne.isInstancedMesh)ht.renderInstances(lt,Ft,ne.count);else if(oe.isInstancedBufferGeometry){let Xe=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,jt=Math.min(oe.instanceCount,Xe);ht.renderInstances(lt,Ft,jt)}else ht.render(lt,Ft)};function ft(A,ee,oe){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,Ke(A,ee,oe),A.side=Ni,A.needsUpdate=!0,Ke(A,ee,oe),A.side=mn):Ke(A,ee,oe)}this.compile=function(A,ee,oe=null){oe===null&&(oe=A),f=he.get(oe),f.init(ee),S.push(f),oe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),A!==oe&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(f.pushLight(ne),ne.castShadow&&f.pushShadow(ne))}),f.setupLights();let le=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Se=ne.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let ke=Se[Ne];ft(ke,oe,ne),le.add(ke)}else ft(Se,oe,ne),le.add(Se)}),f=S.pop(),le},this.compileAsync=function(A,ee,oe=null){let le=this.compile(A,ee,oe);return new Promise(ne=>{function Se(){if(le.forEach(function(Ne){Le.get(Ne).currentProgram.isReady()&&le.delete(Ne)}),le.size===0){ne(A);return}setTimeout(Se,10)}Ee.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Tn=null;function Zn(A){Tn&&Tn(A)}function ji(){ci.stop()}function Qi(){ci.start()}let ci=new Jd;ci.setAnimationLoop(Zn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(A){Tn=A,ue.setAnimationLoop(A),A===null?ci.stop():ci.start()},ue.addEventListener("sessionstart",ji),ue.addEventListener("sessionend",Qi),this.render=function(A,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(ee),ee=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,ee,W),f=he.get(A,S.length),f.init(ee),S.push(f),ce.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q.setFromProjectionMatrix(ce),te=this.localClippingEnabled,K=J.init(this.clippingPlanes,te),g=Z.get(A,b.length),g.init(),b.push(g),ue.enabled===!0&&ue.isPresenting===!0){let Se=x.xr.getDepthSensingMesh();Se!==null&&sa(Se,ee,-1/0,x.sortObjects)}sa(A,ee,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(V,H),de=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,de&&ge.addToRenderList(g,A),this.info.render.frame++,K===!0&&J.beginShadows();let oe=f.state.shadowsArray;ae.render(oe,A,ee),K===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=g.opaque,ne=g.transmissive;if(f.setupLights(),ee.isArrayCamera){let Se=ee.cameras;if(ne.length>0)for(let Ne=0,ke=Se.length;Ne<ke;Ne++){let ze=Se[Ne];He(le,ne,A,ze)}de&&ge.render(A);for(let Ne=0,ke=Se.length;Ne<ke;Ne++){let ze=Se[Ne];lo(g,A,ze,ze.viewport)}}else ne.length>0&&He(le,ne,A,ee),de&&ge.render(A),lo(g,A,ee);W!==null&&F===0&&(O.updateMultisampleRenderTarget(W),O.updateRenderTargetMipmap(W)),A.isScene===!0&&A.onAfterRender(x,A,ee),Fe.resetDefaultState(),_=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],K===!0&&J.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function sa(A,ee,oe,le){if(A.visible===!1)return;if(A.layers.test(ee.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(ee);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){le&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let Ne=k.update(A),ke=A.material;ke.visible&&g.push(A,Ne,ke,oe,pe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let Ne=k.update(A),ke=A.material;if(le&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),pe.copy(Ne.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(ke)){let ze=Ne.groups;for(let Ye=0,Je=ze.length;Ye<Je;Ye++){let Ge=ze[Ye],lt=ke[Ge.materialIndex];lt&&lt.visible&&g.push(A,Ne,lt,oe,pe.z,Ge)}}else ke.visible&&g.push(A,Ne,ke,oe,pe.z,null)}}let Se=A.children;for(let Ne=0,ke=Se.length;Ne<ke;Ne++)sa(Se[Ne],ee,oe,le)}function lo(A,ee,oe,le){let ne=A.opaque,Se=A.transmissive,Ne=A.transparent;f.setupLightsView(oe),K===!0&&J.setGlobalState(x.clippingPlanes,oe),le&&_e.viewport(M.copy(le)),ne.length>0&&Be(ne,ee,oe),Se.length>0&&Be(Se,ee,oe),Ne.length>0&&Be(Ne,ee,oe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function He(A,ee,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[le.id]===void 0&&(f.state.transmissionRenderTarget[le.id]=new vi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?zr:Mi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let Se=f.state.transmissionRenderTarget[le.id],Ne=le.viewport||M;Se.setSize(Ne.z*x.transmissionResolutionScale,Ne.w*x.transmissionResolutionScale);let ke=x.getRenderTarget();x.setRenderTarget(Se),x.getClearColor(I),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),de&&ge.render(oe);let ze=x.toneMapping;x.toneMapping=Vi;let Ye=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),f.setupLightsView(le),K===!0&&J.setGlobalState(x.clippingPlanes,le),Be(A,oe,le),O.updateMultisampleRenderTarget(Se),O.updateRenderTargetMipmap(Se),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ge=0,lt=ee.length;Ge<lt;Ge++){let dt=ee[Ge],Ft=dt.object,At=dt.geometry,ht=dt.material,Xe=dt.group;if(ht.side===mn&&Ft.layers.test(le.layers)){let jt=ht.side;ht.side=pn,ht.needsUpdate=!0,Oe(Ft,oe,le,At,ht,Xe),ht.side=jt,ht.needsUpdate=!0,Je=!0}}Je===!0&&(O.updateMultisampleRenderTarget(Se),O.updateRenderTargetMipmap(Se))}x.setRenderTarget(ke),x.setClearColor(I,z),Ye!==void 0&&(le.viewport=Ye),x.toneMapping=ze}function Be(A,ee,oe){let le=ee.isScene===!0?ee.overrideMaterial:null;for(let ne=0,Se=A.length;ne<Se;ne++){let Ne=A[ne],ke=Ne.object,ze=Ne.geometry,Ye=le===null?Ne.material:le,Je=Ne.group;ke.layers.test(oe.layers)&&Oe(ke,ee,oe,ze,Ye,Je)}}function Oe(A,ee,oe,le,ne,Se){A.onBeforeRender(x,ee,oe,le,ne,Se),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(x,ee,oe,le,A,Se),ne.transparent===!0&&ne.side===mn&&ne.forceSinglePass===!1?(ne.side=pn,ne.needsUpdate=!0,x.renderBufferDirect(oe,ee,le,ne,A,Se),ne.side=Ni,ne.needsUpdate=!0,x.renderBufferDirect(oe,ee,le,ne,A,Se),ne.side=mn):x.renderBufferDirect(oe,ee,le,ne,A,Se),A.onAfterRender(x,ee,oe,le,ne,Se)}function Ke(A,ee,oe){ee.isScene!==!0&&(ee=ye);let le=Le.get(A),ne=f.state.lights,Se=f.state.shadowsArray,Ne=ne.state.version,ke=Y.getParameters(A,ne.state,Se,ee,oe),ze=Y.getProgramCacheKey(ke),Ye=le.programs;le.environment=A.isMeshStandardMaterial?ee.environment:null,le.fog=ee.fog,le.envMap=(A.isMeshStandardMaterial?P:p).get(A.envMap||le.environment),le.envMapRotation=le.environment!==null&&A.envMap===null?ee.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",Ze),Ye=new Map,le.programs=Ye);let Je=Ye.get(ze);if(Je!==void 0){if(le.currentProgram===Je&&le.lightsStateVersion===Ne)return Ut(A,ke),Je}else ke.uniforms=Y.getUniforms(A),A.onBeforeCompile(ke,x),Je=Y.acquireProgram(ke,ze),Ye.set(ze,Je),le.uniforms=ke.uniforms;let Ge=le.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=J.uniform),Ut(A,ke),le.needsLights=hi(A),le.lightsStateVersion=Ne,le.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.state.probe,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.directionalShadowMap.value=ne.state.directionalShadowMap,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotShadowMap.value=ne.state.spotShadowMap,Ge.spotLightMatrix.value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMap.value=ne.state.pointShadowMap,Ge.pointShadowMatrix.value=ne.state.pointShadowMatrix),le.currentProgram=Je,le.uniformsList=null,Je}function gt(A){if(A.uniformsList===null){let ee=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(ee.seq,A.uniforms)}return A.uniformsList}function Ut(A,ee){let oe=Le.get(A);oe.outputColorSpace=ee.outputColorSpace,oe.batching=ee.batching,oe.batchingColor=ee.batchingColor,oe.instancing=ee.instancing,oe.instancingColor=ee.instancingColor,oe.instancingMorph=ee.instancingMorph,oe.skinning=ee.skinning,oe.morphTargets=ee.morphTargets,oe.morphNormals=ee.morphNormals,oe.morphColors=ee.morphColors,oe.morphTargetsCount=ee.morphTargetsCount,oe.numClippingPlanes=ee.numClippingPlanes,oe.numIntersection=ee.numClipIntersection,oe.vertexAlphas=ee.vertexAlphas,oe.vertexTangents=ee.vertexTangents,oe.toneMapping=ee.toneMapping}function hn(A,ee,oe,le,ne){ee.isScene!==!0&&(ee=ye),O.resetTextureUnits();let Se=ee.fog,Ne=le.isMeshStandardMaterial?ee.environment:null,ke=W===null?x.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Os,ze=(le.isMeshStandardMaterial?P:p).get(le.envMap||Ne),Ye=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Je=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ge=!!oe.morphAttributes.position,lt=!!oe.morphAttributes.normal,dt=!!oe.morphAttributes.color,Ft=Vi;le.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ft=x.toneMapping);let At=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ht=At!==void 0?At.length:0,Xe=Le.get(le),jt=f.state.lights;if(K===!0&&(te===!0||A!==y)){let un=A===y&&le.id===_;J.setState(le,A,un)}let pt=!1;le.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==jt.state.version||Xe.outputColorSpace!==ke||ne.isBatchedMesh&&Xe.batching===!1||!ne.isBatchedMesh&&Xe.batching===!0||ne.isBatchedMesh&&Xe.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&Xe.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&Xe.instancing===!1||!ne.isInstancedMesh&&Xe.instancing===!0||ne.isSkinnedMesh&&Xe.skinning===!1||!ne.isSkinnedMesh&&Xe.skinning===!0||ne.isInstancedMesh&&Xe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Xe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Xe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Xe.instancingMorph===!1&&ne.morphTexture!==null||Xe.envMap!==ze||le.fog===!0&&Xe.fog!==Se||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==J.numPlanes||Xe.numIntersection!==J.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==Je||Xe.morphTargets!==Ge||Xe.morphNormals!==lt||Xe.morphColors!==dt||Xe.toneMapping!==Ft||Xe.morphTargetsCount!==ht)&&(pt=!0):(pt=!0,Xe.__version=le.version);let Jn=Xe.currentProgram;pt===!0&&(Jn=Ke(le,ee,ne));let lr=!1,Cn=!1,ra=!1,St=Jn.getUniforms(),Dn=Xe.uniforms;if(_e.useProgram(Jn.program)&&(lr=!0,Cn=!0,ra=!0),le.id!==_&&(_=le.id,Cn=!0),lr||y!==A){_e.buffers.depth.getReversed()?(j.copy(A.projectionMatrix),Md(j),bd(j),St.setValue(G,"projectionMatrix",j)):St.setValue(G,"projectionMatrix",A.projectionMatrix),St.setValue(G,"viewMatrix",A.matrixWorldInverse);let xn=St.map.cameraPosition;xn!==void 0&&xn.setValue(G,Me.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&St.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&St.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,Cn=!0,ra=!0)}if(ne.isSkinnedMesh){St.setOptional(G,ne,"bindMatrix"),St.setOptional(G,ne,"bindMatrixInverse");let un=ne.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),St.setValue(G,"boneTexture",un.boneTexture,O))}ne.isBatchedMesh&&(St.setOptional(G,ne,"batchingTexture"),St.setValue(G,"batchingTexture",ne._matricesTexture,O),St.setOptional(G,ne,"batchingIdTexture"),St.setValue(G,"batchingIdTexture",ne._indirectTexture,O),St.setOptional(G,ne,"batchingColorTexture"),ne._colorsTexture!==null&&St.setValue(G,"batchingColorTexture",ne._colorsTexture,O));let Un=oe.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&me.update(ne,oe,Jn),(Cn||Xe.receiveShadow!==ne.receiveShadow)&&(Xe.receiveShadow=ne.receiveShadow,St.setValue(G,"receiveShadow",ne.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Dn.envMap.value=ze,Dn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&ee.environment!==null&&(Dn.envMapIntensity.value=ee.environmentIntensity),Cn&&(St.setValue(G,"toneMappingExposure",x.toneMappingExposure),Xe.needsLights&&Yt(Dn,ra),Se&&le.fog===!0&&X.refreshFogUniforms(Dn,Se),X.refreshMaterialUniforms(Dn,le,L,N,f.state.transmissionRenderTarget[A.id]),Gr.upload(G,gt(Xe),Dn,O)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Gr.upload(G,gt(Xe),Dn,O),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&St.setValue(G,"center",ne.center),St.setValue(G,"modelViewMatrix",ne.modelViewMatrix),St.setValue(G,"normalMatrix",ne.normalMatrix),St.setValue(G,"modelMatrix",ne.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let un=le.uniformsGroups;for(let xn=0,Uc=un.length;xn<Uc;xn++){let ws=un[xn];$.update(ws,Jn),$.bind(ws,Jn)}}return Jn}function Yt(A,ee){A.ambientLightColor.needsUpdate=ee,A.lightProbe.needsUpdate=ee,A.directionalLights.needsUpdate=ee,A.directionalLightShadows.needsUpdate=ee,A.pointLights.needsUpdate=ee,A.pointLightShadows.needsUpdate=ee,A.spotLights.needsUpdate=ee,A.spotLightShadows.needsUpdate=ee,A.rectAreaLights.needsUpdate=ee,A.hemisphereLights.needsUpdate=ee}function hi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,ee,oe){Le.get(A.texture).__webglTexture=ee,Le.get(A.depthTexture).__webglTexture=oe;let le=Le.get(A);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=oe===void 0,le.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,ee){let oe=Le.get(A);oe.__webglFramebuffer=ee,oe.__useDefaultFramebuffer=ee===void 0};let Nt=G.createFramebuffer();this.setRenderTarget=function(A,ee=0,oe=0){W=A,R=ee,F=oe;let le=!0,ne=null,Se=!1,Ne=!1;if(A){let ze=Le.get(A);if(ze.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(G.FRAMEBUFFER,null),le=!1;else if(ze.__webglFramebuffer===void 0)O.setupRenderTarget(A);else if(ze.__hasExternalTextures)O.rebindTextures(A,Le.get(A.texture).__webglTexture,Le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(ze.__boundDepthTexture!==Ge){if(Ge!==null&&Le.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(A)}}let Ye=A.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ne=!0);let Je=Le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[ee])?ne=Je[ee][oe]:ne=Je[ee],Se=!0):A.samples>0&&O.useMultisampledRTT(A)===!1?ne=Le.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?ne=Je[oe]:ne=Je,M.copy(A.viewport),T.copy(A.scissor),E=A.scissorTest}else M.copy(Q).multiplyScalar(L).floor(),T.copy(re).multiplyScalar(L).floor(),E=se;if(oe!==0&&(ne=Nt),_e.bindFramebuffer(G.FRAMEBUFFER,ne)&&le&&_e.drawBuffers(A,ne),_e.viewport(M),_e.scissor(T),_e.setScissorTest(E),Se){let ze=Le.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ze.__webglTexture,oe)}else if(Ne){let ze=Le.get(A.texture),Ye=ee;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.__webglTexture,oe,Ye)}else if(A!==null&&oe!==0){let ze=Le.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ze.__webglTexture,oe)}_=-1},this.readRenderTargetPixels=function(A,ee,oe,le,ne,Se,Ne){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){_e.bindFramebuffer(G.FRAMEBUFFER,ke);try{let ze=A.texture,Ye=ze.format,Je=ze.type;if(!Ce.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=A.width-le&&oe>=0&&oe<=A.height-ne&&G.readPixels(ee,oe,le,ne,xe.convert(Ye),xe.convert(Je),Se)}finally{let ze=W!==null?Le.get(W).__webglFramebuffer:null;_e.bindFramebuffer(G.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,ee,oe,le,ne,Se,Ne){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){let ze=A.texture,Ye=ze.format,Je=ze.type;if(!Ce.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=A.width-le&&oe>=0&&oe<=A.height-ne){_e.bindFramebuffer(G.FRAMEBUFFER,ke);let Ge=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ge),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),G.readPixels(ee,oe,le,ne,xe.convert(Ye),xe.convert(Je),0);let lt=W!==null?Le.get(W).__webglFramebuffer:null;_e.bindFramebuffer(G.FRAMEBUFFER,lt);let dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await yd(G,dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ge),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.deleteBuffer(Ge),G.deleteSync(dt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,ee=null,oe=0){A.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,A=arguments[1]);let le=Math.pow(2,-oe),ne=Math.floor(A.image.width*le),Se=Math.floor(A.image.height*le),Ne=ee!==null?ee.x:0,ke=ee!==null?ee.y:0;O.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Ne,ke,ne,Se),_e.unbindTexture()};let En=G.createFramebuffer(),An=G.createFramebuffer();this.copyTextureToTexture=function(A,ee,oe=null,le=null,ne=0,Se=null){A.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,A=arguments[1],ee=arguments[2],Se=arguments[3]||0,oe=null),Se===null&&(ne!==0?(ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=ne,ne=0):Se=0);let Ne,ke,ze,Ye,Je,Ge,lt,dt,Ft,At=A.isCompressedTexture?A.mipmaps[Se]:A.image;if(oe!==null)Ne=oe.max.x-oe.min.x,ke=oe.max.y-oe.min.y,ze=oe.isBox3?oe.max.z-oe.min.z:1,Ye=oe.min.x,Je=oe.min.y,Ge=oe.isBox3?oe.min.z:0;else{let Un=Math.pow(2,-ne);Ne=Math.floor(At.width*Un),ke=Math.floor(At.height*Un),A.isDataArrayTexture?ze=At.depth:A.isData3DTexture?ze=Math.floor(At.depth*Un):ze=1,Ye=0,Je=0,Ge=0}le!==null?(lt=le.x,dt=le.y,Ft=le.z):(lt=0,dt=0,Ft=0);let ht=xe.convert(ee.format),Xe=xe.convert(ee.type),jt;ee.isData3DTexture?(O.setTexture3D(ee,0),jt=G.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(O.setTexture2DArray(ee,0),jt=G.TEXTURE_2D_ARRAY):(O.setTexture2D(ee,0),jt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,ee.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,ee.unpackAlignment);let pt=G.getParameter(G.UNPACK_ROW_LENGTH),Jn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),lr=G.getParameter(G.UNPACK_SKIP_PIXELS),Cn=G.getParameter(G.UNPACK_SKIP_ROWS),ra=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,At.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,At.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),G.pixelStorei(G.UNPACK_SKIP_ROWS,Je),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ge);let St=A.isDataArrayTexture||A.isData3DTexture,Dn=ee.isDataArrayTexture||ee.isData3DTexture;if(A.isDepthTexture){let Un=Le.get(A),un=Le.get(ee),xn=Le.get(Un.__renderTarget),Uc=Le.get(un.__renderTarget);_e.bindFramebuffer(G.READ_FRAMEBUFFER,xn.__webglFramebuffer),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,Uc.__webglFramebuffer);for(let ws=0;ws<ze;ws++)St&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.get(A).__webglTexture,ne,Ge+ws),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.get(ee).__webglTexture,Se,Ft+ws)),G.blitFramebuffer(Ye,Je,Ne,ke,lt,dt,Ne,ke,G.DEPTH_BUFFER_BIT,G.NEAREST);_e.bindFramebuffer(G.READ_FRAMEBUFFER,null),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||Le.has(A)){let Un=Le.get(A),un=Le.get(ee);_e.bindFramebuffer(G.READ_FRAMEBUFFER,En),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,An);for(let xn=0;xn<ze;xn++)St?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Un.__webglTexture,ne,Ge+xn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Un.__webglTexture,ne),Dn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,Se,Ft+xn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,Se),ne!==0?G.blitFramebuffer(Ye,Je,Ne,ke,lt,dt,Ne,ke,G.COLOR_BUFFER_BIT,G.NEAREST):Dn?G.copyTexSubImage3D(jt,Se,lt,dt,Ft+xn,Ye,Je,Ne,ke):G.copyTexSubImage2D(jt,Se,lt,dt,Ye,Je,Ne,ke);_e.bindFramebuffer(G.READ_FRAMEBUFFER,null),_e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Dn?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(jt,Se,lt,dt,Ft,Ne,ke,ze,ht,Xe,At.data):ee.isCompressedArrayTexture?G.compressedTexSubImage3D(jt,Se,lt,dt,Ft,Ne,ke,ze,ht,At.data):G.texSubImage3D(jt,Se,lt,dt,Ft,Ne,ke,ze,ht,Xe,At):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,lt,dt,Ne,ke,ht,Xe,At.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,lt,dt,At.width,At.height,ht,At.data):G.texSubImage2D(G.TEXTURE_2D,Se,lt,dt,Ne,ke,ht,Xe,At);G.pixelStorei(G.UNPACK_ROW_LENGTH,pt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,lr),G.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ra),Se===0&&ee.generateMipmaps&&G.generateMipmap(jt),_e.unbindTexture()},this.copyTextureToTexture3D=function(A,ee,oe=null,le=null,ne=0){return A.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,le=arguments[1]||null,A=arguments[2],ee=arguments[3],ne=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,ee,oe,le,ne)},this.initRenderTarget=function(A){Le.get(A).__webglFramebuffer===void 0&&O.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?O.setTextureCube(A,0):A.isData3DTexture?O.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?O.setTexture2DArray(A,0):O.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){R=0,F=0,W=null,_e.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var{sin:Bt,cos:Kt,PI:gn,pow:ii,abs:Xr,max:qr,min:pu,sqrt:lx}=Math,Lt=gn*2,je=(n,e,t)=>n+(e-n)*t,Ks=n=>qr(0,pu(1,n));function ac(n,e,t){let i=Ks((t-n)/(e-n));return i*i*(3-2*i)}var fu=n=>new ie(...n),ep=(n,e)=>n.map((t,i)=>t+e[i]);function Js(n,e,t){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[i],r=n[i+1],a=n[qr(0,i-1)],o=n[pu(i+2,n.length-1)],l=r[0]-s[0],c=Ks((t-s[0])/l),u=1-c,h=(w,g)=>(g[e]-w[e])/(g[0]-w[0]),d=(w,g,f)=>{let b=h(w,g),S=h(g,f);return b*S>0?2*b*S/(b+S):0},m=a===s?h(s,r):d(a,s,r),v=r===o?h(s,r):d(s,r,o);return je(s[e],r[e],c*c*(3-2*c))+c*u*l*(u*m-c*v)}function oc(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ks(i);return s.anisotropy=2,s}function cx(){let n=oc(1024,256,(e,t,i)=>{let s=99491,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=e.createLinearGradient(0,0,0,i);[["0","#101e37"],[".25","#45628a"],[".429","#c4e0f2"],[".46","#405178"],[".48","#121828"],[".51","#040811"],[".54","#21293a"],[".58","#070918"],[".75","#526171"],["1","#000307"]].forEach(([o,l])=>a.addColorStop(+o,l)),e.fillStyle=a,e.fillRect(0,0,t,i);for(let o=0;o<135;o++){let l=Math.floor(r()*t),c=Math.floor(72+r()*43),u=6+Math.floor(r()*18);e.fillStyle=["#091224","#1f2a42","#20304c","#162132"][o%4],e.fillRect(l,c,u,130-c);let h=r()>.5?"#ffc99e":"#89d6ff";for(let d=c+2;d<128;d+=4)for(let m=l+1;m<l+u-1;m+=3)r()>.59&&(e.fillStyle=h,e.globalAlpha=.25+r()*.74,e.fillRect(m,d,2,2));e.globalAlpha=1}for(let[o,l,c,u,h]of[[0,45,95,3,"#9cd9ff"],[120,90,133,3,"#fff0da"],[85,18,260,4,"#88cbff"],[315,51,76,4,"#ffc79d"],[365,73,46,43,"#79ceff"],[440,30,160,3,"#b3e2ff"],[570,59,107,5,"#f6d5ba"],[660,80,40,28,"#fee2ad"],[830,93,155,3,"#aecaff"],[722,29,258,3,"#81acdc"],[960,45,65,3,"#9cd9ff"],[0,132,1024,1,"#e6e8ff"]])e.fillStyle=h,e.shadowColor=h,e.shadowBlur=9,e.fillRect(o,l,c,u),e.shadowBlur=0});return n.wrapS=Fi,n}function hx(n,e){let t=Ql.clone(Pe.fog);return Object.assign(t,{env:{value:cx()},wrap:{value:n},wingShade:{value:+e},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new ie},power:{value:0},progress:{value:0}}),new Ht({side:mn,fog:!0,uniforms:t,vertexShader:`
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
            }
            if(color==1)coat=vec3(.038,.046,.073);
            if(color==2)coat=vec3(.023,.107,.212);
            if(color==3)coat=vec3(.99,.999,1.);
            if(color==4)coat=vec3(.55,.93,.984);
            if(color==5)coat=vec3(1.,.69,.147);
            if(color==6)coat=vec3(1.,.932,.786);
            if(color==7)coat=vec3(.02,.665,.764);
            if(color==8)coat=vec3(.272,.018,.063);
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
      }`})}function tp(n){let e=[],t=[],i=[],s=[],r=(u,h,d,m)=>{let v=e.length/3;for(let w=0;w<=h;w++)for(let g=0;g<=u;g++){let f=g/u,b=w/h;e.push(...d(f,b));let[S,x=0,C=0]=typeof m=="function"?m(f,b):m;if(t.push((S>>16)/255,(S>>8&255)/255,(S&255)/255),i.push(x,C),g&&w){let R=v+g+w*(u+1),F=R-u-2;s.push(F,F+1,R,R,R-1,F)}}};function a(u,h){r(u[0].length-1,u.length-1,(d,m)=>u[Math.round(m*(u.length-1))][Math.round(d*(u[0].length-1))],h)}function o(u,h,d,m=5){let v,w=[];for(let g=0;g<u.length;g++){let f=fu(u[g]),b=fu(u[pu(g+1,u.length-1)]).sub(fu(u[qr(g-1,0)])).normalize();v||(v=Xr(b.y)>.9?new ie(1,0,0):new ie(0,1,0));let S=new ie().crossVectors(b,v).normalize();v=new ie().crossVectors(S,b).normalize(),w.push(Array.from({length:m+1},(x,C)=>f.clone().addScaledVector(v,h*Kt(C*Lt/m)).addScaledVector(S,h*Bt(C*Lt/m)).toArray()))}a(w,d)}function l([u,h,d],m,v,w,g,f=12){r(f,6,(b,S)=>[u+m*Kt(b*Lt)*Bt(S*gn),h+v*Kt(S*gn),d+w*Bt(b*Lt)*Bt(S*gn)],g)}function c(){let u=new tn;for(let[h,d,m]of[["position",e,3],["tint",t,3],["shine",i,2]])u.setAttribute(h,new on(d,m));return u.setIndex(s),u.computeVertexNormals(),new Rt(u,n)}return{surface:r,strip:a,pipe:o,ellipse:l,mesh:c}}var Pt=[790295,.07],_n=[66057,0],yn=[1580329,.18],si=[11977427,1.12],ux=[1120552,1.28],du=[659744,1.53],$s=[5331306,.8],et=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i));function lc(n=0,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},a=n===1,o=n===3,l=n===4,c=n===2||o,u=new Qn,h=hx(+t,!o&&s!==1),d=[e?.paint??[14942473,2568002,15724524,15907109,2119621][n],1.03,5];d[1]=d[0]===2568002?1.42:n===2?.86:.98;let m=[d[0],d[1],6],v=[1120037,.5],w=[14785094,1.12],g=[1580587,.64],f=[d[0]===14942473?16759617:16071446,.65],b=p=>p-Math.sign(p)*(.125*Ks(Xr(p)/.89)+(p>0?.21:.11)*Ks((Xr(p)-1.68)/(p>0?.55:.535))),{surface:S,pipe:x,strip:C,ellipse:R,mesh:F}=tp(h),W=-1.285,_=1.285,y=.338,M=.375,T=-2.215,E=2.23,I=o?[[T,.811,.709,.674],[-2.073,.877,.773,.734],[-1.37,.893,.808,.792],[-.83,.887,.847,.832],[.2,.891,.857,.856],[1.32,.917,.88,.883],[1.93,.892,.898,.895],[E,.859,.889,.867]]:l?[[T,.812,.485,.482],[-2.04,.896,.549,.578],[-1.63,.937,.664,.708],[-1.282,.948,.755,.8],[-.8,.915,.757,.779],[.12,.894,.775,.759],[.75,.922,.785,.784],[1.23,.963,.829,.848],[1.71,.951,.862,.866],[E,.905,.85,.839]]:c?[[T,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[E,.883,.86,.844]]:[[T,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[E,.873,.857,.803]],z=p=>Js(I,1,p),B=p=>Js(I,2,p),N=p=>Js(I,3,p);function L(p,P,U){let D=ii(Xr(p)/.932,c?6:4);return P+ac(-1.73,T,P)*(D*(c?.062:.188)+.024*ii((U-.39)/.29,2))-ac(1.74,E,P)*(D*(c?.052:.126)+.018*ii((U-.51)/.38,2))}function V(p,P,U){return[p,P,L(p,U,P)]}function H(p){let P=z(p),U=B(p),D=N(p),k=Xr(Xr(p)-_),Y=1-ac(.38,.55,k),X=k<M?y+lx(qr(0,M*M-k*k)):.133,Z=D-.05,he=qr(X,Z-.22),J=(1-Y)*.043;return[[0,U],[P*.36,U-.004],[P*.6,U-.013],[P*.74,U-.021],[P*.85,je(D,U,.28)],[P*.92,D],[P*.966,D-.011],[P*.987,D-.027],[P*.996,Z],[P,je(Z,he,.33)],[P,je(Z,he,.75)],[P-.002,he],[P-J*.43,je(he,X,.33)],[P-J,je(he,X,.73)],[P-J*.7,je(he,X,.84)],[P-.012,je(he,X,.92)],[P-.024,X]]}let Q=[...et(8,p=>je(T,W-M-.002,p)),...et(26,p=>W-M*Kt(p*gn)),...et(19,p=>je(W+M+.002,_-M-.002,p)),...et(26,p=>_-M*Kt(p*gn)),...et(9,p=>je(_+M+.002,E,p))];for(let p of[-1,1]){let P=Q.map(Y=>H(Y).map(([X,Z])=>V(p*X,Z,Y)));C(P,d);for(let Y of[W,_]){let X=et(26,Z=>{let he=Y-M*Kt(Z*gn),J=y+M*Bt(Z*gn);return[p*(z(he)-.024),J,he]});C([X,X.map(([Z,he,J])=>[p*.69,he,J])],Pt),C([X,X.map(([Z,he,J],ae)=>[p*(z(J)-.003),he+.015*Bt(ae*gn/26),J-.015*Kt(ae*gn/26)])],d),C([X.map(([Z,he,J])=>[p*.7,he,J]),X.map(([Z,he,J])=>[p*.7,.136,J])],_n)}let U=et(9,Y=>{let X=je(-.906,.906,Y),Z=p*(z(X)-.015);return[[Z-p*.03,.205,X],[Z+.014*p,.167,X],[Z+.033*p,.135,X],[Z+.02*p,.108,X],[Z-.02*p,.11,X]]});C(U,d),C([U.map(Y=>Y[3]),U.map(Y=>[Y[3][0],.098,Y[3][2]])],yn);let D=(Y,X,Z=0)=>{let he=H(Y).slice(8),J=0;for(;J<he.length-2&&X<he[J+1][1];)J++;let ae=he[J],ge=he[J+1];return V(p*(je(ae[0],ge[0],Ks((ae[1]-X)/qr(1e-4,ae[1]-ge[1])))+Z),X,Y)};if(x([D(-.804,.72,.004),D(-.802,.5,.005),D(-.764,.31,.006),D(-.65,.25,.007),...et(9,Y=>D(je(-.62,.42,Y),.247,.006)),D(.505,.27,.007),D(.58,.34,.005),D(.645,.57,.004),D(.644,.767,.002),[p*.852,.819,.628],[p*.771,.848,.61]],.0045,Pt,4),!c){let Y=(X,Z)=>D(je(.624+.072*X,.79+.051*X,Z),je(.248+.07*Z,.453+.024*Z,X),.007);S(4,5,(X,Z)=>Y(Z,X),Pt),x(et(6,X=>Y(X,0)),.009,d),x(et(6,X=>Y(X,1)),.012,d)}let k=D(.428,.706,.006);R(k,.012,.028,.097,Pt),R(ep(k,[p*.013,.004,0]),.014,.018,.081,d);for(let Y of[-1.823,1.849]){let X=D(Y,.442,.004);R(X,.008,.02,.072,Pt),R(ep(X,[p*.005,0,0]),.007,.013,.063,[Y<0?14912035:14292250,.63,-.61])}if(x(et(12,Y=>D(je(1.604,2.225,Y),.555+.004*Bt(gn*Y),.002)),.0028,Pt,4),x(et(12,Y=>D(je(-2.195,-1.67,Y),.38+.022*Y,.002)),.0028,yn,4),C(et(10,Y=>{let X=je(1.668,2.223,Y),Z=p*(z(X)-.025);return[V(Z,.137,X),V(Z-.017*p,.115,X),V(p*.671,.126,X)]}),yn),x(et(17,Y=>{let X=je(-2.03,-.906,Y);return V(p*z(X)*.59,B(X)-.011,X)}),.003,yn,4),a)for(let Y=0;Y<5;Y++){let X=(Z,he)=>{let J=-1.61+Y*.082+Z*.065+he;return V(p*(.212+Z*.259),B(J)+.001-.011*Z,J)};S(5,1,(Z,he)=>X(Z,he*.047),_n),x(et(5,Z=>X(Z,.046)),.006,v,4)}}for(let p of[T,E]){let P=H(p).slice(0,9);P.unshift(...P.slice(1).reverse().map(([D,k])=>[-D,k]));let U=et(5,D=>P.map(([k,Y])=>V(k*(1-D*.014),je(Y,.133,D),p)));C(U,d),C([U[5],U[5].map(([D,k,Y])=>[D,.103,Y])],Pt);for(let D of[-1,1]){let k=H(p).slice(8),Y=k[0][0],X=k[0][1];C(k.map(([J,ae])=>[V(D*J,ae,p),V(D*Y*(1-.014*(X-ae)/(X-.133)),ae,p)]),d);let Z=D*(z(p)-.018),he=p>0?.16:.186;C([[[Z,.14,p-Math.sign(p)*he],[Z,.103,p-Math.sign(p)*he]],[V(Z,.14,p),V(Z,.103,p)]],d)}}S(1,1,(p,P)=>[je(-.754,.754,p),.142,je(T+.14,E-.14,P)],_n);let re=o?[[0,-1.166,.769,.73],[.092,-.963,.966,.691],[.32,-.335,1.395,.641],[.383,-.128,1.442,.639],[.51,.327,1.452,.644],[.775,1.666,1.44,.658],[.802,1.766,1.418,.661],[.884,1.989,1.244,.691],[1,2.222,.882,.807]]:l?[[0,-1.081,.668,.736],[.1,-.831,.859,.659],[.315,-.207,1.13,.596],[.41,.096,1.187,.597],[.518,.463,1.196,.597],[.64,.909,1.136,.634],[.84,1.508,.953,.69],[1,1.928,.812,.739]]:c?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function se(p,P,U,D=0){let k=Js(re,1,p),Y=Js(re,2,p),X=Js(re,3,p),Z=Ks(P/.76),he=Ks((P-.76)/.24),J=k+ii(P,2.5)*(.234-.532*p),ae=je(B(J),N(J),.62)-.016,ge=X*Z,me=Y-.048*Z*Z;if(P>.76){let fe=z(J)*.908;ge=X+(fe-X)*ii(he,.74),me=je(me,ae,he*he*.57+he*.43)}return[U*(ge+D*P),me+D*(1-.58*he),J]}for(let p of[-1,1]){let P=function(D,k,Y,X){for(let Z of[!0,!1])S(10,8,(he,J)=>{let ae=he*(Z?.75:.728),ge=he**11,me=Z?0:.012;return se(je(D+Y*he*he+me+.019*ge,k+X*he*he-me-.022*ge,J),ae,p,Z?.004:.007)},Z?Pt:du)},U=function(D,k,Y){let X=Y?0:.01,Z=Y?0:.008;S(15,7,(he,J)=>{let ae=.8+Z,ge=.985-Z,me=D+X+(D<.33?.073*ii(1-J,3):.007*(1-J)),fe=k-X-(k>.65?.087*ii(1-J,2):.005*J),Re=je(me,fe,he),xe=je(ae,ge,J);return xe+=ii(1-he,11)*.015*(.58-J)+ii(he,11)*.023*(.46-J),se(Re,xe,p,Y?.004:.008)},Y?_n:ux)};S(32,20,(D,k)=>se(D,k,p),d),P(.022,c?.331:.33,.02,-.005),P(o?.814:l?.537:c?.647:.55,o?.964:.948,o?.001:.033,o?-.01:-.05),U(.084,.795,!0),U(.084,.56,!1),U(.56,.795,!1);for(let D of o?[.845,.869,.893,.917,.94]:[.62,.653,.686,.719,.752,.785,.818,.851])x(et(7,k=>se(D+(o?0:.023)*k*k,k*.666,p,.009)),95e-5,[1382426,.2],3);x(et(23,D=>se(je(.085,.792,D),.99,p,.005)),.008,yn),x(et(15,D=>se(je(.075,.324,D),.764,p,.004)),.008,d),x([[p*.776,.844,-.614],[p*.921,.872,-.59],[p*.958,.902,-.594]],.028,Pt),R([p*.964,.921,-.596],.123,.064,.079,d,14),R([p*.966,.92,-.554],.112,.054,.044,yn),R([p*.966,.921,-.548],.105,.047,.044,[6254984,1.24])}x(et(10,p=>se(.866,p*.61,1,.018)),.007,Pt,4);let q=c?yn:m;function K(p,P,U,D,k,Y,X=0){C(et(24,Z=>{let he=je(-p,p,Z),J=he*he/(p*p),ae=P+.026*J,ge=U+X*J;return[[he,ae,ge-D],[he,ae+.033,ge-D+.035],[he,ae+.036+k,ge],[he,ae+k,ge],[he,ae,ge-D]]}),Y)}if(s===2){let p=o?1.645:1.355;for(let P of[-1,1]){C(et(5,Y=>{let X=P*(.45+.083*Y),Z=je(o?1.378:.813,p+.022,Y),he=(o?1.667:1.917)+(o?.437:.243)*Y;return[[X-.018,Z,he-.08],[X-.018,Z,he+.08],[X+.018,Z,he+.08],[X+.018,Z,he-.08],[X-.018,Z,he-.08]]}),v);let U=.965*P,D=[[U,p-.04,1.97],[U,p+.072,1.938],[U,p+.137,2.343],[U,p-.047,2.358],[U,p-.093,2.26],[U,p-.04,1.97]],k=D.map(([Y,X,Z])=>[Y+.018*P,X,Z]);C([D,k],f),C([D,D.map(()=>[U,p,2.16])],v),C([k,k.map(()=>[U+.018*P,p,2.16])],v),C([k.slice(1,3),k.slice(1,3).map(([Y,X,Z])=>[Y+.005*P,X-.029,Z])],f)}K(.97,p,2.325,.32,.052,v,-.038),K(.939,p+.087,2.329,.052,.009,f,-.038)}else if(s===0&&o){K(.739,1.405,2.044,.43,.005,m,-.024),K(.73,1.392,2.06,.15,.008,v,-.024);for(let p of[-1,1])C([[[p*.72,1.426,1.61],[p*.72,1.426,2.007],[p*.72,1.266,1.814]],[[p*.68,1.426,1.61],[p*.68,1.426,2.007],[p*.68,1.266,1.814]]],m)}else if(s===0&&l)K(.856,.854,2.279,.224,.057,m,-.055),K(.851,.907,2.298,.101,.016,v,-.055);else if(s===0&&a){for(let p of[-1,1])C(et(9,P=>{let U=p*je(.57,.782,P),D=.85+P*.295,k=1.928+.128*P;return[[U-.038,D,k-.095],[U-.021,D,k+.122],[U+.021,D,k+.122],[U+.038,D,k-.095],[U-.038,D,k-.095]]}),v);K(.868,1.103,2.228,.234,.047,v,-.082),K(.824,1.176,2.243,.075,.021,m,-.082)}else if(s===0&&c){for(let p of[-1,1])C(et(4,P=>{let U=p*je(.63,.69,P),D=.86+P*.222,k=1.96+.13*P;return[[U-.035,D,k-.156],[U-.024,D,k+.103],[U+.024,D,k+.103],[U+.035,D,k-.156],[U-.035,D,k-.156]]}),q);C(et(14,p=>{let P=je(-.86,.86,p),U=1.06+.025*(P*P);return[[P,U,1.939],[P,U+.034,1.96],[P,U+.046,2.2],[P,U+.019,2.2],[P,U,1.939]]}),q)}else if(s===0){let p=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let P of[-1,1]){let U=et(23,D=>{let[k,Y,X,Z,he]=[1,2,3,4,5].map(ae=>Js(p,ae,D)),J=ac(.25,.45,D)*gn*.5;return et(12,ae=>{let ge=Kt(Lt*ae)*he*(1-.28*Bt(Lt*ae));return[P*(k+ge*Kt(J)),Y+ge*Bt(J)+.015*Bt(Lt*ae),X+Z*Bt(Lt*ae)]})});C(U,q)}}let te=(p,P,U,D)=>L(p,U?E:T,P)+(U?1:-1)*D;function j(p,P,U,D,k,Y,X,Z=!0,he=0,J=0){let ae=[];for(let me=0;me<4;me++)for(let fe=0;fe<=3;fe++){let Re=(me+fe/3)*gn*.5,xe=(me===0||me===3?1:-1)*(U-k)+k*Kt(Re),Fe=(me<2?1:-1)*(D-k)+k*Bt(Re);ae.push([xe,Fe])}ae.push(ae[0]);let ge=et(2,me=>ae.map(([fe,Re])=>{let xe=p+fe*me*(1+Re*he),Fe=P+me*(Re+fe*J);return[xe,Fe,te(xe,Fe,Z,Y)]}));C(ge,X)}function ce(p,P,U){C(p.map(([D,k,Y])=>et(28,X=>{let Z=je(-Y,Y,X);return[Z,D,te(Z,D,P,k)]})),U)}ce([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,d);for(let p of[-1,1])C([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([P,U,D])=>[[p*D,P,te(D,P,!0,U)],[p*(D+.01),P,te(D+.01,P,!0,-.005)]]),d),j(p*.661,.27,.108,.015,.013,.053,Pt),j(p*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);ce([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,yn),ce([[.173,.068,.769],[.156,.07,.759]],!0,Pt);for(let p=-2;p<=2;p++){let P=p*.156;C([[[P-.008,.184,2.289],[P-.008,.115,2.311],[P-.008,.113,2.203]],[[P+.008,.184,2.289],[P+.008,.115,2.311],[P+.008,.113,2.203]]],yn)}if(r){ce([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,v),ce([[.117,.211,.904],[.097,.208,.913]],!1,f),ce([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,v),ce([[.096,.139,.904],[.078,.143,.906]],!0,f);for(let p of[-1,1]){C(et(12,P=>{let U=je(-.922,.92,P),D=.958+.043*ii(P,6);return[[p*.857,.167,U],[p*D,.125,U],[p*D,.072,U],[p*.858,.074,U]]}),v),C(et(12,P=>{let U=je(-.922,.92,P),D=.961+.043*ii(P,6);return[[p*D,.108,U],[p*D,.079,U]]}),f),C([[[p*.895,.119,-2.242],[p*.924,.226,-2.089],[p*.91,.101,-1.984]],[[p*.88,.12,-2.241],[p*.908,.233,-2.087],[p*.894,.101,-1.988]]],v);for(let P=0;P<3;P++){let U=p*(.083+P*.143);C([[[U,.178,2.342],[U,.059,2.416],[U,.063,2.127]],[[U+.022,.178,2.342],[U+.022,.059,2.416],[U+.022,.063,2.127]]],g)}}}ce([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,d),ce([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,yn),j(0,.26,.464,.116,.053,.072,_n,!1,-.65);for(let p=0;p<5;p++)j(0,.195+.031*p,.412,.004,.003,.077,$s,!1);j(0,.361,.374,.153,.044,.059,[d[0]===14942473?6883599:3487811,.44],!0,.29),j(0,.361,.347,.137,.042,.066,yn,!0,.24),j(0,.363,.276,.084,.008,.076,_n),j(0,.811,.153,.019,.015,.009,Pt),j(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let p of[-1,1])x(et(10,P=>{let U=p*je(.496,.858,P),D=.553-.006*P;return[U,D,te(U,D,!0,.029)]}),.0028,Pt,4);if(x(et(25,p=>{let P=je(-.42,.42,p);return[P,.568+.022*P*P,te(P,.568,!0,.021)]}),.006,Pt,4),x([[-.048,.45,T-.004],[.048,.45,T-.004],[0,.413,T-.004],[-.048,.45,T-.004]],.005,si,5),x([[-.048,.714,E+.002],[.047,.714,E+.002],[0,.673,E+.002],[-.048,.714,E+.002]],.006,si,5),x([[-.026,.714,E+.002],[0,.694,E+.009],[.023,.714,E+.002]],.004,$s,4),l){j(0,.663,.829,.09,.032,.026,_n),j(0,.66,.812,.066,.024,.033,[6294292,.59]);for(let p of[.637,.674])j(0,p,.785,.011,.008,.045,[16721430,.46,1.17]);j(0,.667,.161,.042,.011,.06,yn);for(let p of[-.112,-.054,0,.054,.112])j(p,.665,.014,.017,.008,.063,si)}if(o){j(0,.541,.371,.105,.023,.016,_n,!1);for(let p of[.484,.53,.576])j(0,p,.35,.006,.003,.024,$s,!1);j(0,.798,.277,.025,.009,.024,v),j(0,.809,.141,.011,.009,.036,[16586782,.38,1.19])}for(let p of[-1,1]){j(p*.615,.265,.112,.079,.031,.064,_n,!1,-.36),j(p*.613,.31,.083,.013,.012,.069,[16756819,.25,-1],!1);let P=o?.55:l?.389:c?.56:.455;if(l){let k=-p*.085;j(p*.555,P,.225,.055,.016,.028,_n,!1,0,k),j(p*.56,P,.207,.035,.011,.035,du,!1,0,k),j(p*.56,P,.194,.011,.009,.043,[13561599,.74,-1.22],!1,0,k);for(let Y of[.371,.666])x(et(10,X=>{let Z=je(-1.937,-1.66,X);return V(p*Y,B(Z)-(.003+(Y-.371)*.035),Z)}),.004,Pt,4)}else if(o)j(p*.589,P,.214,.106,.018,.014,yn,!1),j(p*.589,P,.199,.094,.015,.021,si,!1),j(p*.548,P,.146,.082,.012,.028,[14872319,.5,-1],!1),j(p*.742,P,.041,.082,.01,.028,[16683550,.43,-.86],!1),j(p*.313,.256,.087,.084,.083,.088,si,!1),j(p*.313,.256,.072,.068,.066,.095,[16761391,.61,-.96],!1);else{j(p*.539,P,.218,.072,c?.021:.07,.01,Pt,!1,.26,p*.086),j(p*.539,P,.208,.063,c?.015:.062,.017,du,!1,.26,p*.086),a&&j(p*.539,P-.036,.173,.009,.009,.031,[9622783,.48,-1.1],!1,.26,p*.086);for(let k=0;k<3;k++){let Y=p*(.427+.112*k),X=P+.008*(k-1)+(a?.009:0);j(Y,X,.053,.049,.049,.023,si,!1),j(Y,X,.042,.041,.04,.026,$s,!1),j(Y,X,.033,.033,.033,.03,[12182783,.51,-1.1],!1)}}let U=p*.59,D=.665;if(o){j(p*.665,D,.173,.169,.022,.02,_n),j(p*.665,D+.001,.159,.153,.015,.026,[7343379,.63]);for(let k=0;k<3;k++)j(p*.663,.579+.092*k,.142,.037,.009,.031,k===2?[16023585,.41,-.89]:[16524321,.51,1.02]),j(p*.663,.571+.092*k,.131,.006,.003,.038,k===2?[16764529,.41,-1]:[16740708,.38,.96])}else if(l)for(let k=0;k<3;k++)j(p*(.611+.067*k),D,.016,.054,.01,.053,[16725787,.45,.94]);else if(c){j(U,D,.241,.109,.021,.015,_n),j(U,D,.228,.098,.016,.022,[6623774,.41]);for(let k=0;k<3;k++)j(p*(.494+.12*k),D,.051,.079,.014,.033,[15931167,.34,.91]),j(p*(.494+.12*k),D,.025,.066,.013,.039,[16538679,.12,.94]);j(p*.401,D,.027,.079,.015,.035,si)}else{j(U,D,.266,.108,.102,.013,_n,!0,.015,-p*.031),j(U,D,.258,.099,.095,.022,[3215642,.64],!0,.015,-p*.031);for(let k=0;k<4;k++){let Y=a||k===1||k===2,X=p*[.389,.514,.67,.791][k],Z=D+.006*(1-k),he=k===1||k===2?.079:.051,J=(ae,ge)=>C(ae.map(([me,fe])=>et(20,Re=>{let xe=X+he*me*Kt(Lt*Re),Fe=Z+he*me*Bt(Lt*Re);return[xe,Fe,te(xe,Fe,!0,.026+fe)]})),ge);J([[1.045,0],[1,.006],[.952,.011]],Pt),Y?(J([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),J([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),a?(J([[.767,.026],[.682,.029]],[16741690,.1,.93]),J([[.686,.029],[.442,.025],[0,.023]],[4589581,.26,.65])):(J([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),J([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),J([[.23,.031],[0,.032]],[16745057,.1,1]))):(J([[.962,.01],[.74,.021],[.59,.024]],[k?7418161:6580344,.78]),J([[.61,.023],[0,.025]],[k?10105632:2962503,.55]))}}}for(let p=0;p<2;p++){let P=-.63+p*.126,U=(D,k,Y)=>C([D,k].map(([X,Z])=>et(18,he=>[P+X*Kt(he*Lt),.149+X*Bt(he*Lt),Z])),Y);U([.063,2.121],[.063,2.337],$s),U([.063,2.337],[.052,2.341],si),U([.052,2.341],[.05,2.261],Pt),U([.05,2.261],[0,2.259],_n)}let Me=[];function pe(p){let P=tp(h),U=(X,Z,he=28)=>P.strip(X.map(([J,ae])=>et(he,ge=>[p*ae,Kt(Lt*ge)*J,Bt(Lt*ge)*J])),Z);U([[0,-.116],[.297,-.116],[.324,-.103],[.338,-.078],[.338,.068],[.328,.101],[.314,.121],[.295,.127],[.263,.123],[.243,.12],[.244,.071]],[1513761,.21]),U([[.304,.126],[.302,.128],[.298,.128]],[2369594,.2]),U([[.263,.123],[.257,.125],[.254,.126]],Pt),U([[.25,.113],[.246,.129],[.233,.129],[.225,.121]],i===1?w:i===2?[16185076,.98]:si),U([[.225,.121],[.221,.107],[.221,.065],[0,.065]],yn),U([[.186,.073],[.163,.076],[.108,.076],[.077,.071]],[4277844,.19]),U([[.078,.075],[.062,.118],[.048,.122]],$s,18),U([[.048,.122],[.037,.131],[0,.132]],Pt,18);let D=[5,10,6,8,7][n],k=[[6581633,.96],[10660022,1.08],[5529207,.96],[10922934,.96],[7898774,1.04]][n];if(i===1&&(D=6,k=w),i===2&&(D=14,k=[16316653,1.04]),i===3){D=5,k=[1251623,.58],U([[.227,.119],[.216,.127],[.195,.114],[.18,.105]],si),U([[.069,.124],[.049,.124],[.047,.129]],f);for(let X=0;X<18;X++){let Z=Lt*X/18;P.ellipse([p*.128,.218*Kt(Z),.218*Bt(Z)],.004,.006,.006,$s,4)}}for(let X=0;X<D;X++){let Z=X*Lt/D,he=(ge,me,fe)=>[p*fe,ge*Kt(Z)+me*Bt(Z),ge*Bt(Z)-me*Kt(Z)],ae=[[.042,.035,.012,.111],[.072,.037,.011,.124],[.192,.022,.026,.132],[.228,.03,.024,.116]].map(([ge,me,fe,Re])=>(i===2?me*=.43:i===1?(me*=.87,Re-=ge<.1?.009:0):i===3?(me*=1.12,Re=.097+.04*ge):n===1||o?me*=.53:l&&(me*=.74,fe+=ge*ge*1.48),[[-me,.081],[-me,Re-.016],[-me+.007,Re],[me-.007,Re],[me,Re-.016],[me,.081]].map(([xe,Fe])=>he(ge,xe+fe*.3,Fe))));P.strip(ae,k)}for(let X=0;X<5;X++)Y(X*Lt/5);function Y(X){let Z=[[.008,.122],[.007,.128],[0,.128]].map(([he,J])=>et(6,ae=>[p*J,.052*Kt(X)+he*Kt(Lt*ae),.052*Bt(X)+he*Bt(Lt*ae)]));P.strip(Z,si)}return P.mesh()}for(let p of[-1,1]){let P=pe(p);for(let U of[W,_]){let D=U===W?P:P.clone();D.position.set(p*(U===W?.796:.81),y,U),D.rotation.order="YXZ",u.add(D),Me.push(D),R([D.position.x+p*.084,y+.018,U+.139],.014,.087,.035,[11605772,.4],9)}}if(u.add(F()),o){let p=u.children.at(-1).geometry,P=p.attributes.position;for(let U=0;U<P.count;U++)P.setZ(U,b(P.getZ(U)));p.computeVertexNormals();for(let U of Me)U.position.z=b(U.position.z)}let ye=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||["NP 0024","NP 0025","NP 0032","NP 0016","NP 0030"][n],de=oc(512,142,(p,P,U)=>{p.fillStyle="#f9ae19",p.fillRect(0,0,P,U),p.fillStyle="#121317",p.font="bold 122px Arial, sans-serif",p.textAlign="center",p.textBaseline="middle",p.fillText(ye,256,79,469);for(let D of[11,501])for(let k of[12,130])p.beginPath(),p.arc(D,k,4,0,Lt),p.fill()});de.colorSpace=zt;let Ae=new Rt(new kn(.516,.143),new ti({map:de}));Ae.position.set(0,.363,E+.081-(o?.335:0)),u.add(Ae);let G=oc(128,256,(p,P,U)=>{p.filter="blur(7px)",p.fillStyle="#000",p.fillRect(19,22,P-38,U-44)}),Te=new Rt(new kn(2.98,5.68),new ti({transparent:!0,map:G,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));o&&(Te.scale.y=.88),Te.position.y=.013,Te.rotation.x=-gn*.5,Te.renderOrder=-2,u.add(Te);let Ee=oc(128,256,(p,P,U)=>{for(let D of[!1,!0]){let k=p.createRadialGradient(64,64,0,64,64,64);for(let[Y,X]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])k.addColorStop(Y,(D?"rgba(180,218,255,":"rgba(252,18,8,")+X+")");p.fillStyle=k,p.fillRect(0,0,P,U/2),p.translate(0,U/2)}});Ee.colorSpace=zt;let Ce=new ti({transparent:!0,blending:yi,map:Ee,depthWrite:!1,vertexColors:!0}),_e=Ce.clone();function We(p,P,U,D,k,Y,X){let Z=new tn,he=[],J=[],ae=[];for(let fe of[-1,1])for(let Re of[!1,!0]){let xe=he.length/3;for(let Fe=0;Fe<4;Fe++){let $=Fe%2,Ie=Fe>>1,ue=fe*(Re?.539:.584)+p*($-.5)*(Re&&!Y?-1:1),ve=P*(Ie-.5),De=0;Re&&Y?ve+=2*k+.32:Re?(ve=ve*.78+(l?.389:c?.56:.455)-D,De=T-.042-k+(o?.235:0)):o&&(De=-.335),he.push(ue,ve,De),J.push($,(Re?0:.5)+Ie*.5)}ae.push(xe,xe+1,xe+2,xe+2,xe+1,xe+3)}Z.setIndex(ae),Z.setAttribute("position",new on(he,3)),Z.setAttribute("uv",new on(J,2));let ge=new Vt(new Float32Array(16*4).fill(1),4);Z.setAttribute("color",ge);let me=new Rt(Z,U);return me.position.set(0,D,k),me.rotation.x=Y,me.renderOrder=X,u.add(me),(fe,Re)=>{if(!(ge.getW(0)===Math.fround(fe)&&ge.getW(4)===Math.fround(Re))){for(let xe=0;xe<16;xe++)ge.setW(xe,xe&4?Re:fe);ge.needsUpdate=!0}}}let Le=We(.86,.55,Ce,.665,E+.079,0,2),O=We(.9,3.7,_e,.017,2.68,-gn/2,1);return u.userData.update=({speed:p=0,brake:P=0,steer:U=0,rain:D=!1,night:k=!0,dt:Y=.016,s:X,period:Z=40})=>{h.uniforms.stop.value=P,h.uniforms.dark.value=k?1:0,h.uniforms.wet.value=D?1:0;let he=(X??0)%Z,J=he>Z*.5?he-Z:he;h.uniforms.lamp.value.set(-2.15,5.7,J).normalize().applyQuaternion(u.quaternion),h.uniforms.power.value=k?X===void 0?.55:Math.exp(-J*J*.007):0,h.uniforms.progress.value=X??0,Le((k?.57:.16)+P*.65,k?.65:.11),O(D?(k?.6:.22)+P*.35:(k?.18:.04)+P*.22,D?k?.46:.12:k?.09:.015);for(let ae of Me)ae.rotation.x=(ae.rotation.x-Y*p/(3.6*y))%Lt,ae.position.z<0&&(ae.rotation.y=-.35*U)},u.userData.update({}),u}var{PI:fx,sin:Gi,cos:dx,max:Hn,min:Yr,round:Zr,abs:Ve,sqrt:ip,atan2:px}=Math,mu=fx*2,cc=(n,e)=>n-e*Math.floor(n/e),ri=n=>Yr(1,Hn(0,n));function mx(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var gu;function np(n){let{width:e,height:t}=n;return{w:e,h:t,data:n.getContext("2d").getImageData(0,0,e,t).data}}function gx(n,e){let t=lc(n,e),i=[];return t.updateMatrixWorld(!0),t.traverseVisible(s=>{if(!s.isMesh||s.material.transparent)return;let r=s.geometry,a=s.material,o=r.attributes;if(!o.position||!r.index)return;!gu&&a.uniforms?.env?.value?.image&&(gu=np(a.uniforms.env.value.image));let l=a.map?.image?np(a.map.image):null;if(!l&&!o.tint)return;let c=o.position.clone().applyMatrix4(s.matrixWorld).array,u=o.normal?.clone().applyNormalMatrix(new $e().getNormalMatrix(s.matrixWorld)).array,h=r.index.array;i.push({pos:c,normal:u,index:h,tex:l,wrap:a.uniforms?.wrap?.value||0,wing:a.uniforms?.wingShade?.value||0,uv:o.uv?.array,tint:o.tint?.array,shine:o.shine?.array})}),i}var Hi=null;function vx(n,e){if(!Hi||Hi.face.length<n||Hi.xyz.length<e){let t=Hn(n,Hi?.face.length||0);Hi={face:new Int32Array(t),depth:new Float32Array(t),s:new Float32Array(t),t:new Float32Array(t),xyz:new Float32Array(Hn(e,Hi?.xyz.length||0))}}return Hi.face.fill(0,0,n),Hi.depth.fill(-100,0,n),Hi}function xx(n,e,t,i,s,r,a,o,l,c){let{pos:u,index:h}=n,{xyz:d,face:m,depth:v,s:w,t:g}=e,f=i*.75;for(let b=0;b<u.length;b+=3){let S=u[b],x=u[b+1],C=u[b+2],R=r*S+a*C;d[b]=t*.5+s*(a*S-r*C),d[b+1]=f+s*(o*R-l*x),d[b+2]=l*R+o*x}for(let b=0;b<h.length;b+=3){let S=h[b]*3,x=h[b+1]*3,C=h[b+2]*3,R=d[S],F=d[S+1],W=d[S+2],_=d[x],y=d[x+1],M=d[C],T=d[C+1],E=Hn(0,Math.ceil(Yr(R,_,M))),I=Yr(t-1,Math.floor(Hn(R,_,M)));if(E>I)continue;let z=Hn(0,Math.ceil(Yr(F,y,T))),B=Yr(i-1,Math.floor(Hn(F,y,T)));if(z>B)continue;let N=(_-R)*(T-F)-(y-F)*(M-R);if(Ve(N)<1e-5)continue;let L=1/N,V=(T-F)*L,H=(R-M)*L,Q=(F-y)*L,re=(_-R)*L,se=d[x+2]-W,q=d[C+2]-W;for(let K=z;K<=B;K++){let te=V*(E-R)+H*(K-F),j=Q*(E-R)+re*(K-F),ce=K*t+E;for(let Me=E;Me<=I;Me++,ce++,te+=V,j+=Q){if(te<-1e-5||j<-1e-5||te+j>1.00001)continue;let pe=W+te*se+j*q;pe<=v[ce]||(v[ce]=pe,m[ce]=c+b,w[ce]=te,g[ce]=j)}}}}function _x(n,e,t,i,s,r,a,o,l,c,u){let h=s*o,d=a,m=r*o,{face:v,s:w,t:g}=t,f=gu.data;for(let b=0;b<i;b++){let S=v[b];if(!S)continue;let x=e[(S>>>24)-1],C=S&16777215,R=x.index,F=R[C],W=R[C+1],_=R[C+2],y=w[b],M=g[b],T=1-y-M,E=b*4;if(x.tex){let Y=x.uv,X=x.tex,Z=ri(T*Y[F*2]+y*Y[W*2]+M*Y[_*2]),he=1-ri(T*Y[F*2+1]+y*Y[W*2+1]+M*Y[_*2+1]),J=4*(Zr(he*(X.h-1))*X.w+Zr(Z*(X.w-1)));n[E]=X.data[J],n[E+1]=X.data[J+1],n[E+2]=X.data[J+2],n[E+3]=255;continue}let I=F*3,z=W*3,B=_*3,N=x.normal,L=x.tint,V=x.shine,H=T*L[I]+y*L[z]+M*L[B],Q=T*L[I+1]+y*L[z+1]+M*L[B+1],re=T*L[I+2]+y*L[z+2]+M*L[B+2],se=V[F*2],q=V[F*2+1];if(q!==0&&q<3){if(q>0&&q<2||q<0&&re>H){let X=(q<0?2:0)+(x.pos[F*3]>0?1:0),Z=c[X];Z.x+=b%u,Z.y+=Math.floor(b/u),Z.area++}let Y=q<0?-q*1.24:q<2?q*1.32:.35;n[E]=255*H*Y,n[E+1]=255*Q*Y,n[E+2]=255*re*Y,n[E+3]=255;continue}let K=T*N[I]+y*N[z]+M*N[B],te=T*N[I+1]+y*N[z+1]+M*N[B+1],j=T*N[I+2]+y*N[z+2]+M*N[B+2],ce=K*h+te*d+j*m,Me=(ce<0?-1:1)/ip(K*K+te*te+j*j+1e-10);K*=Me,te*=Me,j*=Me,ce*=Me;let pe=(1-ce)*(1-ce)*(1-ce),ye=2*K*ce-h,de=2*te*ce-d,Ae=2*j*ce-m,G=Zr((px(Ae,ye)/mu+.55)*1024)&1023,Te=Zr(ri(.47-.45*de)*255),Ee=(Te*1024+G)*4,Ce=q>=4,We=(l?.48:.39)+.42*Hn(0,te*.84-K*.34+j*.34)+.2*te+.11*ce;if(Ce){let Y=T*x.pos[I+1]+y*x.pos[z+1]+M*x.pos[B+1],X=Ve(T*x.pos[I]+y*x.pos[z]+M*x.pos[B]),Z=T*x.pos[I+2]+y*x.pos[z+2]+M*x.pos[B+2];if(q>4.5&&q<5.5){if(x.wrap===1){let J=Yr(Ve(X-.16)-.115,Ve(X-.312)-.012),ae=ri(.5-J*(l?130:65));H+=(.986-H)*ae,Q+=(.99-Q)*ae,re+=(1-re)*ae,se+=(.68-se)*ae}else if(x.wrap===2){if(Z<-.916?Y>.438&&X<.715:Z>1.07?Y>.536&&X<.805:Y>.786&&X<.777){let J=l?.017*Gi((X+Y-Z*.75)*215)*Gi((X+Y+Z)*133):0;H=.06+J,Q=.075+J,re=.098+J,se=.69}}else if(x.wrap===3){let J=0;if(Y<.83&&X>.79){let ae=Z+.96-Y*1.22,ge=ri((Z+.59)/1.52),me=Ve(.195+.42*ge*ge*(3-2*ge)-Y);me<.163&&Z<1.28&&Z>-.94&&(J=1),me<.092&&Z<1.32&&Z>-.94&&(J=2),(Ve(ae-.49)<.21||Ve(ae-.82)<.045)&&(J=3),Ve(ae-.16)<.064&&(J=2)}if(Z>1.69&&Y<.81){let ae=X-.205-.44*Y;Ve(ae)<.145&&(J=1),Ve(ae)<.119&&(J=3),Ve(ae-.203)<.034&&(J=2)}if(Z<-.94&&X<.75&&Y>.35){let ae=X+.198*Z;Ve(ae)<.075&&(J=2),Ve(ae-.15)<.042&&(J=3)}J===1&&(H=.05,Q=.06,re=.1),J===2&&(H=.99,Q=.99,re=.99),J===3&&(H=1,Q=.27,re=.035)}else if(x.wrap>=4){let J=T*x.pos[I]+y*x.pos[z]+M*x.pos[B],ae=X,ge=Y,me=Z,fe=0,Re=ae>.79&&ge<.824&&Ve(me)<1.78;if(x.wrap===4){let xe=J-.315;if((Ve(xe)<.154||Ve(xe+.211)<.021)&&(fe=1),Re){let Fe=ge-.422-.112*me+.057*Gi(3.8*me);Ve(Fe)<.187&&Ve(me)<1.28&&(Ve(Fe)>.168||cc(Math.floor((Fe+.168)/.112)+Math.floor((me-.38*ge)/.135),2)<1)&&(fe=1),Ve(Fe+.24)<.025&&(fe=1)}else me>1.68&&ge<.84&&J<-.12&&cc(Math.floor(J/.093)+Math.floor(ge/.093),2)<1&&ge>.255&&ge<.81&&(fe=1)}else if(x.wrap===5){if(Re){let xe=me-1.82*ge,Fe=ge-.432-.127*me;Ve(Fe)<.155&&(fe=2),Ve(Fe+.192)<.013&&(fe=3);let $=cc(xe+.14,.372);Ve(Fe+.069*Gi(13*xe))<.278&&$<.095&&(fe=3),Ve(Fe)<.3&&$>.154&&$<.176&&(fe=4)}else if(ae<.773){let xe=me>1.87||me<-1.97?ge:me*.78,Fe=cc(J+.38*xe,.38);Fe<.139&&(fe=2),Fe<.061&&(fe=3),Fe>.194&&Fe<.212&&(fe=4)}}else if(x.wrap===6)if(Re){let xe=ge-.287-.534*Ve(me+.25);xe<.034&&Ve(me)<1.13&&ge>.237+.084*me&&(fe=1),(Ve(xe)<.071||Ve(xe-.145)<.017)&&(fe=5),Ve(xe+.079)<.012&&(fe=6)}else{let xe=ae-.265-.524*Ve(ge-.61);(ge>.81||Ve(me)<1.78)&&(xe=ae-.382-.14*(Ve(me)-1.36)),xe>.03&&xe<.17&&(fe=1),(Ve(xe)<.052||Ve(xe-.16)<.014)&&(fe=5),Ve(xe+.058)<.01&&(fe=6)}else if(x.wrap===7){let xe=Re?me:J,Fe=ge-.363-.092*Gi(xe*5.3+.3)-.043*Gi(xe*8.6)-(Re?.104*me:0);if(ge<.81&&(Re||Ve(me)>1.88)&&(Fe<.107&&(fe=2),Fe<.023&&(fe=7),(Ve(Fe+.049)<.025||Ve(Fe-.126)<.022)&&(fe=3),Fe<-.128&&(fe=2)),ae<.768&&ge>.61&&Ve(me)<1.9){let $=J+.26+.156*Gi(me*3.61);Ve($)<.092&&(fe=2),Ve($-.093)<.043&&(fe=7),Ve($+.14)<.019&&(fe=3)}}else if(x.wrap===8){let xe=J+.319;if(Ve(xe)<.113&&(fe=6),(Ve(xe+.175)<.033||Ve(xe-.156)<.014)&&(fe=5),Re&&Ve(me)<1.55){let Fe=ge-.414-.156*me,$=me-1.29*ge+.362;Ve(Fe)<.149&&(fe=8),(Ve(Fe)<.078||Ve($)<.106)&&(fe=6),(Ve(Fe-.149)<.021||Ve($+.24)<.044||Ve($-.204)<.025)&&(fe=5)}}fe===1&&(H=.038,Q=.046,re=.073),fe===2&&(H=.023,Q=.107,re=.212),fe===3&&(H=.99,Q=.999,re=1),fe===4&&(H=.55,Q=.93,re=.984),fe===5&&(H=1,Q=.69,re=.147),fe===6&&(H=1,Q=.932,re=.786),fe===7&&(H=.02,Q=.665,re=.764),fe===8&&(H=.272,Q=.018,re=.063)}}let he=x.wing*ri((Z-1.52)/.31)*ri((2.21-Z)/.29)*ri((1.06-Y)/.15);We*=.65+.35*ri((Y-.1)/.46)-.28*he}let Le=ri(1-2.7*Ve(.74-.51*ye+.27*Ae-de)),O=Le*Le*Le*Le*Hn(0,.6-.7*Ae),p=Hn(0,-.53*ye+.56*de+.63*Ae),P=Hn(0,.72*ye+.58*de-.38*Ae),U=se*((p>.87?p**70:0)+(P>.88?P**80:0)*.72+O*.21),D=se*(.225+.39*pe+(Ce?.139*ri(1-6*Ve(te-.015)):0))/255,k=se*pe*36;n[E]=H*We*255+D*f[Ee]**2*(.71+.58*H)+U*235+k*.77,n[E+1]=Q*We*255+D*f[Ee+1]**2*(.71+.58*Q)+U*244+k*.82,n[E+2]=re*(We+.055)*255+D*f[Ee+2]**2*(.71+.58*re)+U*255+k,n[E+3]=255}}function yx(n,e,t){let i=t?870:386,s=Zr(i*.54),r=i/5.5,a=Gi(e),o=dx(e),l=Gi(t?.2:.177),c=ip(1-l*l),u=vx(i*s,Hn(...n.map(g=>g.pos.length)));for(let g=0;g<n.length;g++)xx(n[g],u,i,s,r,a,o,l,c,g+1<<24);let h=mx(i,s),d=h.getContext("2d"),m=d.createImageData(i,s),v=Array.from({length:4},(g,f)=>({x:0,y:0,area:0,front:f>=2}));_x(m.data,n,u,i*s,a,o,l,c,t,v,i),h.lights=v.filter(g=>g.area>r*.08);for(let g of h.lights)g.x=g.x/g.area-i*.5,g.y=g.y/g.area-s*.75;d.putImageData(m,0,0),d.save(),d.globalCompositeOperation="destination-over",d.translate(i*.5,s*.75),d.scale(r,r*l),d.rotate(e);let w=d.createRadialGradient(0,0,.59,0,0,1.2);return w.addColorStop(0,"#020309fa"),w.addColorStop(.5,"#030409c9"),w.addColorStop(1,"#02030a00"),d.scale(1.14,2.42),d.fillStyle=w,d.fillRect(-1.25,-1.25,2.5,2.5),d.restore(),h}var Xa=class{constructor(e,t,i=!1){this.parts=gx(e,t),this.studio=i,this.frames=new Map}image(e){let t=this.studio?240:48,i=(Zr(e*t/mu)%t+t)%t,s=this.frames,r=s.get(i);if(r)s.delete(i);else{if(s.size>=(this.studio?4:14)){let a=s.keys().next().value;s.get(a).width=0,s.delete(a)}r=yx(this.parts,i*mu/t,this.studio)}return s.set(i,r),r}};var{floor:_u,round:qa,PI:ap,cos:Jr,sin:Mn,abs:hc,atan2:dc,exp:sp,min:ps,max:Xi}=Math,js=(n,e,t)=>n+(e-n)*t,Ya=(n,e,t)=>ps(t,Xi(e,n)),Mx=ap*2;function bx(n){let e=n.points,t=0;for(let i=0;i<e.length;i++){let s=e[Xi(0,i-1)],r=e[ps(i+1,e.length-1)],a=dc(r.x-s.x,s.z-r.z);t+=dc(Mn(a-t),Jr(a-t)),e[i].dir=t}}function Wi(n,e,t=0,i=0){let s=Ya(_u(e*.5),0,n.points.length-2),r=e*.5-s,a=n.points[s],o=n.points[s+1],l=js(a.dir,o.dir,r);return{s:e,x:js(a.x,o.x,r)+Jr(l)*t,y:js(a.y,o.y,r)+i,z:js(a.z,o.z,r)+Mn(l)*t,d:l,w:js(a.w,o.w,r),k:a.k}}var vu={};function Za(n){if(!vu[n]){let e=new Image;e.src=ART[n],vu[n]=e}return vu[n]}var Sx=(...n)=>Promise.all(n.map(e=>Za(e).decode().catch(()=>null))),rp=n=>"sky"+(n.day?n.rain?3:2:n.route===1||n.route===4?1:0);function wx(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var xu=[];function Tx(n){if(xu[+n])return xu[+n];let e=Za("trees"),t=wx(720,720),i=t.getContext("2d");if(!e.naturalWidth)return null;i.drawImage(e,0,0,720,720);let s=i.getImageData(0,0,720,720),r=s.data;for(let a=0;a<r.length;a+=4){let o=Ya((r[a+3]-116)/60,0,1)*Ya((154-ps(r[a],r[a+2]))/28,0,1);r[a+3]=qa(255*o)}return i.putImageData(s,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=n?"#34314d33":"#051525c8",i.fillRect(0,0,720,720),xu[+n]=t}function uc(n,e,t,i,s,r,a=!1,o=null,l=!1){if(o){let c=o.image(r),u=s*5.5/c.width;if(n.drawImage(c,t-c.width*.5*u,i-c.height*.75*u,c.width*u,c.height*u),l||a){n.save(),n.globalCompositeOperation="lighter";for(let h of c.lights)n.globalAlpha=h.front?l?.69:0:a?.92:.46,fc(n,t+h.x*u,i+h.y*u,s*(h.front?.66:a?.61:.47),h.front?"172,219,255":"255,36,14");n.restore()}}else{let c=Za("roadcar"+e);if(!c.naturalWidth)return;let u=(qa(r/Mx*24)%24+24)%24,h=c.naturalWidth/6,d=c.naturalHeight/4,m=s*5.5/h;n.drawImage(c,h*(u%6),d*_u(u/6),h,d,t-h*.5*m,i-d*.75*m,h*m,d*m)}!o&&a&&Jr(r)>.989&&(fc(n,t-s*.61,i-s*.56,s*.55,"255,18,2"),fc(n,t+s*.61,i-s*.56,s*.55,"255,18,2"))}function Ex(n,e={}){return n>2||e?.rims||e?.wrap||e?.kit||e?.wing||e?.plate||e?.paint!=null&&e.paint!==[14942473,2568002,15724524][n]}function fc(n,e,t,i,s){if(i<=0||e+i<0||e-i>n.canvas.width||t+i<0||t-i>n.canvas.height)return;let r=n.createRadialGradient(e,t,0,e,t,i);for(let[a,o]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(a,"rgba("+s+","+o+")");n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var pc=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,i){let s=ps(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][i]/e/t));this.canvas.width=qa(e*s),this.canvas.height=qa(t*s),this.w=e,this.h=t}clear(){this.canvas.style.display="none",this.scene=null,this.track=null,this.cart=this.own=this.other=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e,t={}){this.clear(),this.scene="garage",this.canvas.style.display="block",this.cart=new Xa(e,t,!0)}showroom(e){let t=this.ctx,i=t.canvas.width,s=t.canvas.height,r=.64*i,a=.65*s,o=ps(.121*i,.216*s),l=e;t.clearRect(0,0,i,s),t.save(),t.translate(0,a*2),t.scale(1,-1),t.globalAlpha=.115,uc(t,0,r,a,o,l,!1,this.cart),t.restore(),uc(t,0,r,a,o,l,!1,this.cart)}setup(e,t){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,bx(e);let i=["trees",rp(t),"terrain0"],s=(r,a)=>Ex(r,a)?new Xa(r,a):(i.push("roadcar"+r),null);this.rival=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<5?t.rival:t.car===1?0:1,this.own=s(t.car,t.look),this.other=s(this.rival,t.rivalLook),this.files=Sx(...i)}async texturesReady(){await this.files,this.trees=Tx(this.op.day),this.road=this.ctx.createPattern(Za("terrain0"),"repeat")}race(e,t,i,s,r=0){let{p:a,bot:o}=e,l=i===1,c=i===2,u=Xi(0,r-1)*.5,h=a.s-(l?-.78:c?10:7.05)-u*1.7,d=Wi(this.track,h,a.x*(l?1:.92)-u*2.67,l?1.34:(c?3.32:2.42)+u),m=Wi(this.track,a.s+10,a.x*.86+a.yaw*4,l?.54:c?-.7:-.14),v=[{...a,id:this.op.car,hide:l,model:this.own}];o&&v.push({...o,id:this.rival,model:this.other});let w=this.canvas.width,g=this.canvas.height;if(this.render(d,m,v,w,g,1,l?.87:1.09-a.speed*75e-5),s){let f=this.ctx,b=ps(.234*w,.475*g),S=b/4.18;f.save(),f.translate((w+b)*.5,.034*g),f.scale(-1,1),f.beginPath(),f.rect(0,0,b,S),f.clip(),this.render(Wi(this.track,a.s,a.x,1.49),Wi(this.track,a.s-18,a.x,.92),v.slice(1),b,S,-1,1.55),f.restore()}}film(e){let t={...e,car:0};return this.setup(Es(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(i,s,r)=>{let a=r*r*(3-2*r),o=138+79*r,l=-1.51,c=o-2.1+3.3*a,u=1.57,h=[o+8,-3.5+6.9*a,1.15],d=[o,0,.72],m=1.31,v=-1;i==="launch"?(o=Xi(0,r-.25)**2*31,c=o*.78,h=[-6.5,-3+1.45*a,.84+a],d=[o,-.4,.76],v=1,m=1.08):i==="sweep"?(c=null,l=-1+2*Mn(r*ap),h=[o-15+6*a,3-3*a,6.8-4*a],d=[o,l,.47],v=1):i==="park"?(o=97,c=98,v=1,h=[o-7,-4+5*a,1.26+a],d=[o,0,.72],m=1.17):i==="pass"?(o=110+76*r,c=o-2,h=[o-9.2,-4+5*a,1.1+.7*a],d=[o,0,.72],v=1,m=1.39):i==="home"&&(o=this.track.length-53+68*r,c=o-1.2,h=[o-8-a*14,.18,1.6+4*a],d=[o+2,0,.61],v=1);let w=[{s:o,x:l,id:0}];c!==null&&w.push({s:c,x:u,id:1}),this.render(Wi(this.track,...h),Wi(this.track,...d),w,this.canvas.width,this.canvas.height,v,m)}}}render(e,t,i,s,r,a,o){let l=this.ctx,c=this.track,u=this.op,h=!u.day,d=Za(rp(u)),m=this.trees,v=t.x-e.x,w=e.z-t.z,g=dc(v,w),f=Mn(g),b=Jr(g),S=ps(r*o,s*.684),x=r*.5+(t.y-e.y)*S/Math.hypot(v,w);function C(L){let V=L.x-e.x,H=e.z-L.z,Q=V*f+H*b,re=S/Xi(.2,Q);return{x:s*.5+(V*b-H*f)*re,y:x+(e.y-L.y)*re,k:re,z:Q}}function R(L,V,H,Q,re){l.fillStyle=re,l.fillRect(L,V,H,Q)}function F(L,V,H,Q,re,se){l.lineWidth=Xi(.65,re),l.strokeStyle=se,l.beginPath(),l.moveTo(L,V),l.lineTo(H,Q),l.stroke()}function W(L,V,H,Q,re,se,q,K,te){l.fillStyle=te,l.beginPath(),l.moveTo(L,V),l.lineTo(H,Q),l.lineTo(re,se),l.lineTo(q,K),l.fill()}let _=Xi(s*1.52,r*2.06),y=_*.56,M=Ya(x-y*.48,r-y,0);R(0,0,s,r,h?"#071420":"#ad9e98"),d.naturalWidth&&l.drawImage(d,(s-_)*(.5+.43*Mn(g)),M,_,y);let T=h?"#0d1924":"#364238",E=h?"#183553":"#c5c2b8";R(0,Xi(x+r*.12,r*.46),s,r,T);let I=null,z=[],B=_u(e.s/2)*2+a*180;for(let L=B;a*(L-e.s)>.96;L-=2*a){let V=Wi(c,L),H=C(V);if(H.z<.63){I=null;continue}let Q=(te,j=0)=>{let ce=Wi(c,L,te,j);return C(ce)},re=Q(-V.w*a),se=Q(V.w*a),q=H.k;if((re.z<.1||se.z<.1)&&H.z>7){I=null;continue}let K={s:L,q:H,l:re,b:se,a:V,k:q};if(I){let te=I,j=hc((L+16020)%40-20),ce=sp(-(j**2)*.011),Me=h?sp(-((H.z-21)**2)*.0019):0,pe=qa((h?39:77)+ce*(h?19:5)+Me*21+Mn(L*245.3)*1.35),ye="rgb("+pe+","+(pe+(h?3:0))+","+(pe+(u.rain?17:h?12:4))+")";W(re.x,re.y-1,re.x-7*q,re.y+3.6*q,te.l.x-7*te.k,te.l.y+3.6*te.k,te.l.x,te.l.y-1,T),W(se.x,se.y-1,se.x+7*q,se.y+3.6*q,te.b.x+7*te.k,te.b.y+3.6*te.k,te.b.x,te.b.y-1,T),W(re.x,re.y+.65,se.x,se.y+.65,te.b.x,te.b.y-.7,te.l.x,te.l.y-.7,ye),this.road&&H.z<48&&(l.globalAlpha=u.rain?.13:.14,W(re.x,re.y,se.x,se.y,te.b.x,te.b.y,te.l.x,te.l.y,this.road),l.globalAlpha=1);let de=h?"#c5d2dc":"#e4e1d9";for(let Ae of["l","b"]){let G=K[Ae],Te=te[Ae],Ee=Ae==="l"?1:-1;F(G.x+Ee*q*.19,G.y,Te.x+Ee*te.k*.19,Te.y,.13*q,de)}if(hc(V.k)>.006)for(let Ae of[-.11,.11])W(H.x+q*(Ae-.057),H.y,H.x+q*(Ae+.057),H.y,te.q.x+te.k*(Ae+.057),te.q.y,te.q.x+te.k*(Ae-.057),te.q.y,de);else L%6===0&&F(H.x,H.y,te.q.x,te.q.y,.14*q,de);if(L===0||L===c.length)for(let Ae=0;Ae<24;Ae++){let G=Ae/24,Te=(Ae+1)/24,Ee=(_e,We)=>js(_e.l.x,_e.b.x,We),Ce=(_e,We)=>js(_e.l.y,_e.b.y,We);W(Ee(K,G),Ce(K,G),Ee(K,Te),Ce(K,Te),Ee(te,Te),Ce(te,Te),Ee(te,G),Ce(te,G),Ae%2?"#17191e":"#ddd")}H.z>65&&(l.globalAlpha=ps(.75,(H.z-65)*.006),W(re.x,re.y+.5,se.x,se.y+.5,te.b.x,te.b.y-.5,te.l.x,te.l.y-.5,E),l.globalAlpha=1),z.push({...K,j:te})}I=K}for(let L of i){if(L.hide)continue;let V=Wi(c,L.s,L.x),H=C(V);if(H.z<1.15||H.z>170||a*(L.s-e.s)<0||hc(L.s-e.s)>170)continue;let Q=dc((e.x-V.x)*Jr(V.d)+(e.z-V.z)*Mn(V.d),-(e.x-V.x)*Mn(V.d)+(e.z-V.z)*Jr(V.d))+(L.yaw||0);z.push({actor:L,q:H,yaw:Q})}z.sort((L,V)=>V.q.z-L.q.z);for(let L of z){let{actor:V,q:H,l:Q,b:re,s:se,k:q,a:K,j:te}=L;if(V){l.globalAlpha=1,u.rain&&(l.save(),l.translate(0,2*H.y),l.scale(1,-1),l.globalAlpha=.18,uc(l,V.id,H.x,H.y,H.k,L.yaw,!1,V.model),l.restore()),uc(l,V.id,H.x,H.y,H.k,L.yaw,V.brake>.28,V.model,h);continue}l.globalAlpha=Ya((180-H.z)*.018,.02,1);for(let j of[-1,1]){let ce=j===-1?Q:re,Me=j===-1?te.l:te.b;if(ce.z<.45||Me.z<.45)continue;let{x:pe,y:ye}=ce,de=ce.k,Ae=(u.reverse?-1:1)*(u.route===1||u.route===4?-1:1)*a===j||Mn((se+90)*.026)>.25;if(pe<-11*de||pe>s+11*de)continue;if(Ae&&W(pe,ye,pe+j*de*8,ye-de*(4+Mn(se*.4)),Me.x+j*Me.k*8,Me.y-Me.k*(4+Mn(te.s*.4)),Me.x,Me.y,h?"#0b1720":"#223530"),m&&se%4===0&&(Ae||Mn(se*.079)>.49)){let Ce=Mn(se*6.2+j*31),_e=(8.9+2.1*Ce)*de,We=ye-_e*.92,Le=Mn(se*27.5)>.15?1:0;l.drawImage(m,360*Le+2,2,356,356,pe+j*(.47*_e+de*.46)-_e*.5,We,_e,_e),H.z<74&&l.drawImage(m,362,362,356,356,pe+j*2.22*de-2.15*de,ye-de*2.12,4.3*de,2.4*de)}se%4===0&&R(pe-.08*de,ye-.84*de,.16*de,.84*de,h?"#47515d":"#838581");let G=Me.x,Te=Me.y*1,Ee=Me.k;if(W(pe,ye-.53*de,G,Te-.53*Ee,G,Te-.82*Ee,pe,ye-.82*de,h?"#526579":"#9ca5af"),F(pe,ye-.8*de,G,Te-.8*Ee,.065*de,h?"#a6b1bc":"#e3e8ef"),F(pe,ye-.62*de,G,Te-.62*Ee,.052*de,"#2a3340"),se%8===0&&R(pe-.055*de,ye-.91*de,.115*de,.13*de,j<0?"#ffa095":"#ffdf90"),se%12===0&&K.k*a*j<-.007){R(pe-de*.055,ye-de*1.47,de*.11,de*.7,"#82909d"),R(pe-.49*de,ye-de*2.03,de*.98,de,"#10151e");let Ce=pe+j*.22*de,_e=pe-j*.22*de;F(Ce,ye-de*1.91,_e,ye-de*1.54,de*.18,"#fff8db"),F(_e,ye-de*1.54,Ce,ye-1.16*de,de*.18,"#fff8db")}if(se%40===0&&j*a===-1){let Ce=ye-6*de,_e=pe-j*1.67*de;F(pe+j*de*.22,ye,pe+j*de*.22,Ce,.108*de,"#677687"),F(pe+j*de*.22,Ce,_e,Ce-.44*de,.105*de,"#868e92"),h&&(fc(l,_e,Ce-.42*de,de*2.9,"255,197,99"),R(_e-.33*de,Ce-.45*de,de*.65,de*.12,"#fff3c9"))}}if(se===c.length||se===0){let j=hc(re.x-Q.x),ce=H.y-4.95*q;F(Q.x,Q.y,Q.x,ce,.18*q,"#bec6cf"),F(re.x,re.y,re.x,ce,.18*q,"#bec6cf"),R(Q.x,ce,j,1.1*q,"#161c23"),R(Q.x,ce,j,.12*q,"#f32b21"),R(Q.x,ce+q,j,.1*q,"#f32b21"),l.textAlign="center",l.fillStyle="white",l.font="italic bold "+Xi(2,q*.93)+"px sans-serif",l.fillText(se?"FINISH":"START",(re.x+Q.x)/2,ce+q*.9)}}l.globalAlpha=1;let N=l.createLinearGradient(0,0,0,r);N.addColorStop(0,"#0407173f"),N.addColorStop(.55,"#07092100"),N.addColorStop(1,"#05091d38"),R(0,0,s,r,N)}};(function(){"use strict";let n=Math.PI*2,e=Math.sin,t=Math.exp,i=(b,S=0,x=1)=>Math.max(S,Math.min(x,b)),s,r=!1,a="menu",o,l=!1,c=()=>typeof document<"u"&&document.hidden,u=12801,h=()=>(u=Math.imul(u,1664525)+1013904223|0)/2147483648;function*d(){function S(N,L,V=1){let H=Math.round(N*16e3),Q=s?s.createBuffer(V,H,16e3):new AudioBuffer({length:H,numberOfChannels:V,sampleRate:16e3});for(let re=0;re<V;re++)L(Q.getChannelData(re),re);return Q}function x(N,L){return S(N,V=>{for(let H=0;H<V.length;H++)V[H]=L(H/16e3,H)*Math.min(1,(V.length-H-1)/80)})}let C=S(3.2,N=>{let L=0,V=0,H=0;for(let Q=0;Q<N.length;Q++){let re=h();L+=.029*(re-L),V+=.35*(re-V),H+=.69*(re-H),N[Q]=(L*1.84+V*.44+H*.13)*(.9+.1*e(n*Q/N.length))}for(let Q=0;Q<132;Q++){let re=Math.floor((h()*.5+.5)*N.length),se=n*(2400+1670*h())/16e3,q=.21*(1+h()),K=0;for(let te=0;te<490;te++)K+=.4*(h()-K),N[(re+te)%N.length]+=q*(K+.39*e(se*te-.003*te*te)),q*=.99}},2);yield;let R=S(1.8,N=>{for(let L=0;L<N.length;L++)N[L]=h()},2);yield;let F=S(2,N=>{let L=[1,.86,.95,.89,.98,.84],V=N.length/360;for(let H=0;H<360;H++){let Q=Math.round(V*(H+.09+.057*h())),re=L[H%6]*(.91+.15*h());for(let se=0;se<172;se++){let q=se/V;N[(Q+se)%N.length]+=re*(1.62*e(5.6*q)*t(-3.54*q)+.53*e(14*q)*t(-3*q)+.18*e(30*q)*t(-5*q)-.48*e(3*q)*t(-1.67*q)+.325*h()*t(-3.05*q))}}for(let H=0;H<N.length;H++){let Q=n*H/V;N[H]=Math.tanh((N[H]-.11)*1.7+.32*e(Q/2)+.15*e(Q/3)+.063*e(Q*4+.14*e(Q/6))+.034*e(Q*7+.31*e(Q/3)))}});yield;let W=x(2.4,N=>{let L=n*261.6256*N+.035*e(32*N);return(.63*e(L+.75*t(-5*N)*e(2.01*L))+.26*e(L*1.004)+.1*e(2.002*L))*t(-1.81*N)*(1-t(-350*N))});yield;let _=S(3.4,(N,L)=>{let V=L?.997:1.003;for(let H=0;H<N.length;H++){let Q=H/16e3,re=Q*n*261.6256,se=re*V+.22*e(4.2*Q+L);N[H]=(.39*e(re)+.34*e(se)+.14*e(2*se)+.083*e(3*re)+.048*e(4*se)+.031*e(5*re))*(1-t(-12*Q))*t(-.23*Q)}},2);yield;let y=x(1.6,N=>{let L=n*65.4064*N+.13*(1-t(-210*N));return(.71*e(L)+.26*e(2*L)+(.21*e(3*L)+.14*e(4*L)+.08*e(6*L))*t(-8*N))*t(-1.5*N)}),M=x(.47,N=>.95*e(n*(53*N+1.16*(1-t(-64*N))))*t(-10*N)+.2*h()*t(-240*N)),T=x(.36,N=>{let L=t(-19*(N<.031?N%.011:N-.025));return .45*e(n*(178*N+.42*(1-t(-90*N))))*t(-23*N)+h()*(.41*L+.17*t(-9*N))}),E=0,I=x(.34,N=>{let L=h(),V=L-E;return E=L,(V*.51+.11*e(28700*N)+.09*e(36100*N))*t(-16*N)});yield;let z=x(.091,N=>(.28*h()+.62*e(8e3*N)+.43*e(4200*N))*t(-91*N)),B=x(.68,N=>{let L=e(911*N)+.41*e(2431*N)+.18*e(5170*N);return .47*h()*t(-9*N)+.58*e(296*N+2*e(74*N))*t(-8*N)+.21*L*t(-12*N)+h()*.32*t(-34*(N%.036))*t(-6*N)});return{rain:C,hiss:R,motor:F,key:W,pad:_,bass:y,kick:M,snap:T,hat:I,tap:z,impact:B}}let m=d(),v;function w(){if(!(v||c()))try{v=m.next().value,v||window.requestIdleCallback(w)}catch{m=d()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(w);function g(){let b=s;for(;!v;){let He=m.next();if(He.done&&!He.value)throw Error("Audio initialization failed");v=He.value}let{rain:S,hiss:x,motor:C,key:R,pad:F,bass:W,kick:_,snap:y,hat:M,tap:T,impact:E}=v;function I(He,Be){return He.connect(Be),He}function z(He,Be=1){let Oe=I(b.createGain(),He);return Oe.gain.value=Be,Oe}function B(He,Be){if(!b.createStereoPanner)return He;let Oe=I(b.createStereoPanner(),He);return Oe.pan.value=Be,Oe}function N(He,Be,Oe,Ke=.7){let gt=I(b.createBiquadFilter(),He);return gt.type=Be,gt.frequency.value=Oe,gt.Q.value=Ke,gt}function L(He,Be,Oe,Ke=b.currentTime){He.setTargetAtTime(Be,Ke,Oe)}function V(He,Be,Oe=.1){L(He.gain,Be,Oe)}let H=z(b.destination,0),Q=I(b.createDynamicsCompressor(),H);Q.threshold.value=-9,Q.ratio.value=5,Q.knee.value=8,Q.attack.value=.004,Q.release.value=.17;let re=N(Q,"highpass",29),se=z(re),q=z(re,0),K=z(re,0),te=z(K),j=z(K),ce=z(K),Me=z(re,0);function pe(He,Be,Oe=0){let Ke=z(Be,Oe),gt=I(b.createBufferSource(),Ke);return gt.buffer=He,gt.loop=!0,gt.start(0,Math.random()*He.duration),{amp:Ke,speed:gt.playbackRate}}function ye(He,Be,Oe,Ke,gt=1,Ut=0,hn=.002,Yt=.07){let hi=z(Be,0),Nt=I(b.createBufferSource(),hi);Nt.buffer=He,Nt.playbackRate.value=gt;let En=hi.gain,An=He.duration/gt;return En.setValueAtTime(0,Oe),En.linearRampToValueAtTime(Ke,Oe+hn),Nt.start(Oe),Ut&&Ut+Yt<An&&(En.setValueAtTime(Ke,Oe+Ut),En.linearRampToValueAtTime(0,Oe+Ut+Yt),Nt.stop(Oe+Ut+Yt+.01)),Nt}pe(S,q,1);let de=N(Me,"peaking",155,1.5);de.gain.value=3;let Ae=N(de,"peaking",790,1.1);Ae.gain.value=4;let G=N(Ae,"lowpass",400,.92),Te=pe(C,G),Ee=N(B(Me,.23),"bandpass",540,1.25),Ce=pe(x,Ee),_e=N(Me,"lowpass",170),We=pe(x,_e),Le=N(B(Me,-.24),"bandpass",1800,8),O=pe(x,Le),p=N(Me,"bandpass",950,11),P=pe(x,p),U=N(Me,"bandpass",720,1.9),D=pe(x,U),k=N(se,"bandpass",1040,1.12),Y=B(Me,-.55),X=N(Y,"lowpass",680),Z=pe(C,X),he=-1,J=1/0,ae=!1,ge=0,me=-1;function fe(He){let Be=b.currentTime,Oe=Be-he;if(Oe<.023||a!=="race"||r||c())return;he=Be;let Ke=i((+He.speed||0)/185),gt=i(+He.rpm||0,850,8500),Ut=i(+He.throttle||0),hn=i(+He.brake||0),Yt=gt/8500,hi=i(+He.slip||0)*i(Ke*5);ae!==!!He.rain&&(ae=!!He.rain,V(q,ae?.143:0,.3)),ge>.68&&Ut<.26&&Yt>.54&&Be-me>.45&&(ye(x,k,Be,.16*Yt,.84,.053,.018,.19),me=Be),ge=Ut;let Nt=.004*e(Be*31)+.002*e(Be*47)+.013*(1-Ke)*e(Be*12);if(L(Te.speed,gt/3600*(1+Nt),.037),V(Te.amp,.097+Ut*.067+Yt*.039,.048),L(G.frequency,295+Yt*710+Ut*(470+Yt*1660),.065),L(Ee.frequency,260+Yt*760,.09),V(Ce.amp,.039+Ut*.177+Ke*.068,.068),L(Le.frequency,860+Yt*1870,.17),V(O.amp,Yt*Ut*.21,.1),L(_e.frequency,90+280*Ke+(ae?130:0),.145),V(We.amp,Ke*(ae?.65:.56),.15),L(p.frequency,750+370*Ke+160*hi+55*e(Be*17)+20*e(Be*31),.045),V(P.amp,hi*(ae?.54:.99),.052),V(D.amp,(.32*hi+.13*Ke*hn)*(ae?1.25:1),.058),He.rival==null||!Number.isFinite(He.rival))V(Z.amp,0,.14),J=1/0;else{let En=He.rival,An=Math.abs(En),A=Oe<.3&&isFinite(J)?i((En-J)/Oe,-27,27):0,ee=i(Ke+A*.0195),oe=i(1050+ee*13300,950,5e3)+ee*4%1*1920;L(Z.speed,oe/3600*(1-Math.sign(En)*A/320),.115),V(Z.amp,.133/(1+(An/14)**1.5),.075),Y.pan&&L(Y.pan,-.64/(1+An/14),.09),L(X.frequency,520+1450/(1+An/10),.14),J=En}}let Re=15/94,xe=(He,Be=60)=>2**((He-Be)/12),Fe=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],$=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],Ie=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],ue=B(j,.1),ve=B(K,.62),De=B(K,-.62),Ue=I(b.createDelay(1),z(De,.3));Ue.delayTime.value=Re*3;let Ze=I(b.createDelay(1),z(ve,.17));Ze.delayTime.value=Re*3,j.connect(Ue),Ue.connect(Ze);let bt=B(te,.29),qt=B(ce,-.25),ft=B(te,-.08);function Tn(He,Be){let Oe=He%16,Ke=Math.floor(He/16)%32,gt=Ke>>3,Ut=Fe[$[gt][Ke%8]],hn=gt===2,Yt=Ke<2||Ke===31;if(Oe===0)for(let Nt=1;Nt<5;Nt++)ye(F,ce,Be+.02*Nt,.063,xe(Ut[Nt]),Re*14,.13,.62);if(Oe===0||!Yt&&!hn&&(Oe===6||Oe===10||Oe===14)||hn&&Oe===10){let Nt=Oe===14?12:Oe===6&&Ke%2?7:0;ye(W,te,Be,.162,xe(Ut[0]+Nt,36),Re*(Oe===0?4.5:Oe===14?1:2.6),.007,.095)}let hi=Ie[gt===1?8+Ke%8:gt===2?8+(Ke+2)%8:Ke%8];for(let[Nt,En,An]of hi)if(Oe===Nt&&(!hn||An>=5)){let A=hn?Ut[3]+12:En;ye(R,ue,Be,.137+(An>4?.043:0),xe(A),Re*An,.008,.22),gt===3&&An>4&&ye(R,j,Be+.017,.064,xe(A-12),Re*An,.022,.22)}if(!Yt&&(Oe%4===2||Ke%4===3&&Oe===13)){let Nt=Ut[[2,3,1,4][Oe>>2]]+(Oe===6||Oe===14?12:0);ye(R,qt,Be,.049,xe(Nt),.19,.009,.15)}Yt||((Oe===0||Oe===8||!hn&&((Ke%2?Oe===7:Oe===10)||Ke%4===3&&Oe===14))&&ye(_,te,Be,hn?.16:.26),(Oe===4||Oe===12)&&(!hn||Oe===12)&&ye(y,ft,Be,.19),(Oe%2===0||!hn&&Oe===15&&Ke%2)&&(!hn||Oe%4===2)&&ye(M,bt,Be+.013*(Oe%4===2),Oe%4===2?.062:.036,1+h()*.04,Oe===14?.18:.041,.001,.025))}let Zn=0,ji=0,Qi;function ci(){if(b.state!=="running"||r||c())return;let He=b.currentTime;for(ji<He&&(ji=He+.025);ji<He+.24;)Tn(Zn++,ji),ji+=Re}function sa(He){if(r||c())return;let Be=b.currentTime+.002;switch(He){case"tap":ye(T,se,Be,.138,1+.04*h());break;case"go":ye(x,k,Be,.32,.74,.16,.134,.29),ye(_,se,Be+.095,.29,.8),ye(R,se,Be+.113,.12,xe(62));break;case"tick":ye(T,se,Be,.17,.72),ye(R,se,Be,.255,xe(69),.085,.004,.082);break;case"start":ye(R,se,Be,.21,xe(81),.24,.004,.27),ye(R,se,Be,.154,xe(74),.2,.004,.27),ye(_,se,Be,.32);break;case"shift":ye(E,se,Be,.119,1.82,.05,.001,.07),ye(x,k,Be,.23,.91,.046,.016,.14);break;case"hit":ye(E,se,Be,.58,.87+.09*h()),ye(E,se,Be+.094,.2,1.21),ye(_,se,Be,.36,.7);break;case"win":case"loss":{let Oe=He==="win";ye(_,se,Be,.29,.8),ye(x,k,Be,.12,.72,.37,.21,.63),(Oe?[62,65,69,72,74,81]:[69,65,64,57]).forEach((Ke,gt)=>{ye(R,se,Be+gt*(Oe?.096:.155),.253,xe(Ke))});break}}}function lo(){let He=!r&&!c(),Be=a==="story",Oe=a==="race",Ke=a==="pause";if(V(H,He?.9:0,.018),V(K,Ke?.22:Oe?.31:Be?.55:.97,.23),V(te,Be?.26:Oe?1.4:.92,.19),V(j,Be?.68:Oe?.48:1,.22),V(Me,Oe?1:0,.065),V(q,Oe?ae?.143:0:Ke?.039:Be?.088:.066,.33),!Oe&&he>=0){J=1/0,he=-1,ge=0,ae=!1,L(Te.speed,.27,.07),V(Te.amp,.099);for(let gt of[Z,Ce,O,We,P,D])V(gt.amp,0,.06)}He&&!Qi&&(ci(),Qi=setInterval(ci,75)),!He&&Qi&&(clearInterval(Qi),Qi=0)}return{drive:fe,fx:sa,update:lo}}function f(){if(!(l||c()))try{if(!s){let b=window.AudioContext||window.webkitAudioContext;if(!b){l=!0;return}s=new b({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),o||(o=g(),o.update())}catch{l=!0}}window.Sound={unlock:f,mute(b){r=!!b,o&&o.update()},scene(b){a!==b&&(a=b,o&&o.update())},fx(b){o&&o.fx(b)},drive(b){o&&o.drive(b)}},document.addEventListener("visibilitychange",()=>{o&&(!c()&&!r&&f(),o.update())})})();var{sin:vn,cos:Ja,atan2:$a,hypot:Ax,abs:yu,PI:wi,min:$r,max:Yi}=Math,op=n=>Yi(0,$r(1,n)),mc=(n,e,t)=>n+(e-n)*t,lp=n=>n*n*(3-2*n),qi=(n,e,t)=>lp(op((t-n)/(e-n)));function Cx(n){let e=Es(n.route,n.reverse),t=e.points,i=204,s=t.length-1,r=s-150,a=t[i],o=t[r],l=m=>$a(t[m+1].x-t[m-1].x,t[m-1].z-t[m+1].z),c=l(i)-l(r),u=Ja(c),h=vn(c),d=t.slice(r+1).map(m=>({...m,x:a.x+u*(m.x-o.x)-h*(m.z-o.z),z:a.z+h*(m.x-o.x)+u*(m.z-o.z),y:a.y+m.y-o.y}));return{length:(i+d.length)*2,points:t.slice(0,i+1).concat(d)}}function Rx(n){let e=new kn(1,1),t=()=>new Ht({transparent:!0,blending:yi,depthWrite:!1,uniforms:{tint:{value:new ie}},vertexShader:`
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
    }`}),i=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let a=new Rt(e,r);return a.renderOrder=4,n.add(a),a})}),s=new ie;return(r,a,o,l,c,u)=>{let h=i[a];s.copy(o.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let d=s.z<0,m=yu(s.z)/Yi(.01,s.length()),v=qi(.18,.94,m),w=(l?.34:1)*(d?.71:.36+.44*c)*v*(.78+.26*u),g=h[0].material.uniforms.tint.value;d?g.set(.57,.8,1):g.set(1,.075,.023),g.multiplyScalar(w);for(let f=0;f<2;f++){let b=h[f];b.visible=r.visible&&w>.008,b.visible&&(b.position.set((f?1:-1)*(d?.58:.56),d?.485:.663,d?-2.242:2.284),b.position.applyMatrix4(r.matrixWorld),b.quaternion.copy(o.quaternion),b.scale.set(d?4.8:4.1,d?1.02:.95,1))}}}function Ix(n){let e=new tn,t=160,i=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<t;u++)i.set([a(),a(),a()],u*3),s.set([a(),u&1?1:-1],u*2);e.setAttribute("position",new Vt(i,3)),e.setAttribute("trail",new Vt(s,2));let o=()=>{let u=new Ht({transparent:!0,depthWrite:!1,blending:yi,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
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
     `}),h=new Ia(e,u);return h.frustumCulled=!1,h.renderOrder=1,n.add(h),h},l=[o(),o()],c=(u,h,d,m,v,w,g)=>{let f=l[h],b=f.material.uniforms;b.amount.value=v*$r(w/68,1)*.39+g*.54,f.visible=u.visible&&b.amount.value>.005,f.visible&&(f.position.copy(u.position),f.quaternion.copy(u.quaternion),b.clock.value=d,b.distance.value=1.7+w*.045,b.H.value=m)};return c.dispose=()=>{e.dispose();for(let u of l)u.removeFromParent(),u.material.dispose()},c}function cp(n,e){let t={...e,car:0,tune:0,ai:1},i=Cx(t),s=uo(i,t),{p:r,bot:a}=s;n.setup(i,t,s);let{scene:o,player:l,rival:c}=n,u=Rx(o),h=Ix(o),d=new ie,m=new ie,v=(_,y,M,T)=>{let E=Yi(0,$r(i.points.length-2,Math.floor(y*.5))),I=i.points[E],z=i.points[E+1],B=y*.5-E,N=mc(I.dir,z.dir,B);_.set(mc(I.x,z.x,B)+Ja(N)*M,mc(I.y,z.y,B)+T,mc(I.z,z.z,B)+vn(N)*M)},w="",g=0,f=0,b=!1,S=_=>i.points[Yi(0,$r(i.points.length-1,Math.round(_/2)))],x=160,C=0;for(let _=160;_<=294;_+=2){let y=yu(S(_).k)*(1-yu(_-215)*.001);y>C&&(x=_,C=y)}let R=Math.sign(S(x).k)||1,F=(_,y)=>{for(let M of _.children)M.position.y===.338&&(M.rotation.x=-y/.338)};function W(_,y,M){if(b||n.scene!==o)return;let T=op(M??y/3),E=lp(T),I=y||0,z=w!==_||I<g,B=0,N=-1.58,L=0,V=1.58,H=0,Q=0,re=44,se=0,q=0,K=0,te=0,j=!0,ce,Me,pe,ye,de,Ae;switch(_){case"duel":{B=x-64+T*82,L=B-3.4+5.15*E,N=-1.5+.23*vn(wi*T),V=1.48+.22*Ja(wi*T),H=97,Q=H+9.2*vn(wi*T),ce=B+5.8+1.29*E,Me=-3.35+6.47*E,pe=.54+.5*vn(wi*T)+.26*E,ye=B+.45,de=-.66+1.26*E,Ae=.632,re=33.3+8.9*vn(wi*T),se=.067-.1*E;break}case"launch":{let Te=Yi(0,T-.29),Ee=qi(.26,.31,T);N=-1.78,V=1.76,B=27*Te*Te,L=23*Yi(0,Te-.027)**2,H=64.8*Te,Q=55.2*Yi(0,Te-.027),q=1-Ee,K=1-qi(.305,.36,T),te=Ee*(1-qi(.48,.78,T));let Ce=qi(.16,.81,T),_e=(1-Ce)*(.003+.008*qi(.06,.3,T));ce=-1.97-1.22*Ce+B*.32,Me=-3.82+.96*Ce,pe=.32+.58*E+_e*vn(70*I),ye=B-1.24+1.89*Ce,de=N+.06+1.34*Ce,Ae=.41+.29*Ce,re=36+6*E,se=-.046+.06*E;break}case"sweep":{B=x-46+84*T,L=B-58,H=95,j=!1,N=R*(-1.81+3.48*vn(wi*T)),q=qi(0,.13,T)*(1-qi(.3,.49,T));let Te=1-E;ce=B-7.19-7.62*Te,Me=N*.36-R*2.7*Te,pe=1.44+9.72*Te,ye=B+1.4+3.13*Te,de=N*.86,Ae=.53,re=32+7*E,se=-R*.072*vn(wi*T);break}case"pass":{let Ee=x-27,Ce=T-.48;B=Ee+72*Ce,L=B-4.8+2.2*T,H=86,Q=89,N=-1.39+.36*E,V=1.27+.42*E,ce=Ee+.72*Ce,Me=-3.94,pe=.4+.43*T,ye=B-.65,de=-.36,Ae=.64;let _e=Math.exp(-Ce*Ce*36);re=14.5+45*_e+3*T,se=-.073*_e;break}case"home":{B=i.length-59+77*T,L=B-.68-1.35*vn(wi*T),N=-1.73,V=1.68,H=Q=91,ce=B-7.65-19.32*E,Me=-2.4+4.65*E,pe=1.34+4.65*E,ye=B+1.2,de=0,Ae=.9,re=34-8*E,se=.015*(1-E);break}case"park":default:{B=t.route===1?92:80,L=B+1.3,N=-1.61,V=1.63,q=.14+.34*qi(.61,.75,T),K=.16;let Te=-.73+.89*(.48*T+.52*E);ce=B-6.6*Ja(Te),Me=6.6*vn(Te),pe=.6+1.04*E,ye=B+.16,de=-.68+.57*E,Ae=.65,re=31.3,se=-.025*(1-E)}}let G=(Te,Ee,Ce,_e,We)=>{Te.s=Ee,Te.x=Ce,Te.brake=We,Te.speed=_e,Te.steer=S(Ee).k*12,Te.yaw=-Te.steer*.044};G(r,B,N,H,q),G(a,L,V,Q,K),v(d,ce,Me,pe),v(m,ye,de,Ae),n.race(s,0,0,!1,0,(Te,Ee)=>{c.visible=j;for(let p of n.set.chunks)p.group.visible=p.start-216<ce&&p.start+312>ce;let Ce=$a(m.x-d.x,d.z-m.z);f=z?Ce:f+$a(vn(Ce-f),Ja(Ce-f)),Te.position.copy(d),Te.lookAt(m);let _e=H/110*.0027;Te.rotateZ(se+_e*vn(29*I)),Te.rotateX(_e*.37*vn(23*I)),Te.fov=2*$a(Math.tan(re*wi/360)*Yi(1,1.9/Te.aspect),1)*180/wi,Te.updateProjectionMatrix();let We=$a(m.y-d.y,Ax(m.x-d.x,m.z-d.z));Ee(f,Te.aspect,Te.fov,We*.79);let Le=o.background;Le.repeat.y=$r(1,Le.repeat.y),Le.offset.y=Yi(0,$r(1-Le.repeat.y,.5-Le.repeat.y*.5+We*.79)),F(l,B),F(c,L);let O=1+.15*vn(I*18);u(l,0,Te,t.day,q,O),u(c,1,Te,t.day,K,O),h(l,0,I,n.r.domElement.height,+!!t.rain,H,te),h(c,1,I,n.r.domElement.height,+!!t.rain,Q,te)}),w=_,g=I}return{draw:W,dispose(){b||(h.dispose(),n.scene===o&&n.clear(),b=!0)}}}function hp(){let e=2*Math.PI,{sin:t,exp:i,min:s,max:r,abs:a}=Math,o=new Map,l,c,u,h=!1,d=705041,m=()=>(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296,v=()=>2*m()-1;function w(M,T,E=!1){let I=l.createBuffer(E?2:1,Math.round(M*24e3),24e3);for(let z=0;z<I.numberOfChannels;z++){let B=I.getChannelData(z);T(B,z);let N=0,L=0,V=.01;for(let H=0;H<B.length;H++)L=B[H]-N+.992*L,N=B[H],B[H]=L*s(1,H/14,(B.length-H-1)/92),V=r(V,a(B[H]));for(let H=0;H<B.length;H++)B[H]/=V}return I}function g(M,T,E,I,z,B=0,N=0){let L=E*e/24e3,V=i(-1/(24e3*z)),H=Math.floor(T*24e3),Q=s(M.length,H+Math.ceil(z*24e3*6));if(B){let re=0,se=B*e/24e3;for(let q=H;q<Q;q++)re+=L+se,se*=.996,M[q]+=I*t(re),I*=V}else{let re=2*V*Math.cos(L),se=V*V,q=i(-1/(24e3*r(1e-4,N))),K=I*t(L),te=0,j=N?1:0;for(let ce=H;ce<Q;ce++){M[ce]+=K*(1-j);let Me=re*K-se*te;te=K,K=Me,j*=q}}}function f(M,T,E,I,z=.8,B=.001){let N=Math.floor(T*24e3),L=s(M.length,N+Math.ceil(I*24e3*6)),V=i(-1/(24e3*I)),H=1/(B*24e3),Q=0,re=0;for(let se=N;se<L;se++)Q+=z*(v()-Q),re+=z*.15*(Q-re),M[se]+=(Q-re)*E*s(1,(se-N)*H),E*=V}function b(M,T,E,I){f(M,T,.95*E,.012,.72),g(M,T,I,.38*E,.023,I*.28),g(M,T,I*2.48,.17*E,.012)}function S(M,T,E){f(M,T,E,.018,.59),f(M,T+.004,E*.53,.032,.23),g(M,T+.002,172,E*.18,.021,152)}let x={hum:()=>w(1.2,M=>{let T=0;for(let E=0;E<M.length;E++){let I=e*50*E/24e3;T+=.035*(v()-T),M[E]=.36*t(I)+.25*t(2*I)+.13*t(4*I)+T*.72+(.026*t(13*I)+.015*t(42*I)+v()*.036)*(.5+.44*t(2*I))}}),spanner:()=>w(1.3,M=>{for(let[T,E]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){b(M,T,E,347);for(let[I,z]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])g(M,T,I,E*z,.086+.057*m())}f(M,.25,.25,.13,.41,.04)}),keys:()=>w(.94,M=>{for(let[T,E]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let I=.96+m()*.16;f(M,T,E*.5,.009),g(M,T,875*I,E*.17,.02);for(let z of[2130,3284,4705,6623,7551])g(M,T,z*I,.165*E,.032+m()*.055)}f(M,.09,.12,.16,.38,.04),b(M,.31,.31,310)}),shutter:()=>w(1.87,M=>{let T=0;for(let E=0;E<1.22;E+=.037+m()*.021+.02*i(-E*3)){let I=(.64+.2*v())*(1-.2*t(E*9));f(M,E,I*.66,.028,.46),g(M,E,158+11*v(),.24*I,.065),g(M,E+.01,812+103*v(),.12*I,.04),g(M,E+.009,393+18*v(),.115*I,.075),T++%3===0&&b(M,E,.5*I,410)}for(let[E,I]of[[1.226,1],[1.292,.36],[1.348,.18]])f(M,E,I*.81,.055),g(M,E,77,I*.84,.106,70),g(M,E,316,I*.38,.17),g(M,E,1047,I*.21,.09)}),starter:()=>w(.89,M=>{b(M,0,.83,285),b(M,.058,.37,987);let T=0;for(let E=1800;E<16400;E++){let I=(E-1800)/14600,z=t(e*(4*I+1.38*I*I));T+=(.046+.032*z+.043*I)*s(1,12*I),M[E]+=(.17*t(T)+.064*t(T*4)+.04*t(T*6.4)+v()*.091)*(.65+.34*z)*s(1,I*20,(1-I)*12)}for(let E of[.57,.65,.708])g(M,E,59,.42,.055,138);f(M,.64,.52,.066,.22)}),engine:()=>w(1,M=>{for(let T=0;T<180;T++){let E=Math.round((T+.04*v())*24e3/180),I=[1,.92,.87,1,.83,.93][T%6]*(1+.1*v());for(let z=0;z<236;z++){let B=z*180/24e3;M[(E+z+M.length)%M.length]+=I*(.72*t(B*5.57)+.47*t(B*12.31)+.31*t(B*21)+v()*.36)*i(-B*3.52)}}for(let T=0;T<M.length;T++){let E=e*180*T/24e3;M[T]=Math.tanh(2*M[T]+.63*t(E)+.24*t(E*.5)+.21*t(2*E)+.13*t(3*E+.3*t(E/6))+.081*t(4*E)+.052*t(9*E))}}),phone:()=>w(1.06,M=>{for(let T of[.025,.449]){let E=Math.floor(T*24e3),I=0;for(let z=0;z<8800;z++){let B=z/24e3,N=s(1,B*29,r(0,(.365-B)*10));I+=e/24e3*(116+29*N+4*t(46*B)),M[z+E]+=N*(.54*t(I)+.25*t(I*2)+.14*t(I*3.03)+r(0,t(I*2)-.46)*(.29+v()*.51))}b(M,T,.25,211)}}),tape:()=>w(1,M=>{f(M,0,.45,.117,.27,.036);for(let[T,E,I]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])b(M,T,E,I);g(M,.41,203,.25,.051,226);for(let T=0;T<12;T++)g(M,.482+.04*T,852+v()*23,.031,.02)}),radio:()=>w(.69,M=>{b(M,0,.86,510);let T=0,E=0;for(let I=0;I<M.length;I++){let z=I/24e3,B=s(1,z*170)*(i(-z*7)+.46*i(-a(z-.309)*27));T+=.73*(v()-T),E+=.27*(T-E),M[I]+=B*(T-E+.081*t(11231*z+.9*T))}b(M,.383,.47,673)}),gloves:()=>w(.74,M=>{f(M,.01,.43,.073,.29,.05),S(M,.123,.9),S(M,.162,.61),g(M,.119,88,.37,.057,80),g(M,.124,314,.17,.045),f(M,.195,.24,.108,.25,.069)}),click:()=>w(.23,M=>{b(M,0,1,1180),b(M,.044,.71,476),g(M,.001,235,.28,.036,73)}),camera:()=>w(.56,M=>{for(let[T,E,I]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])b(M,T,E,I);f(M,.039,.55,.026,.66),f(M,.134,.22,.076,.32),g(M,.114,1159,.034,.066,-215)}),rain:()=>w(2.18,(M,T)=>{let E=0,I=0;for(let B=0;B<M.length;B++)E+=.088*(v()-E),I+=.29*(v()-I),M[B]=.31*E+.18*I+.056*v();let z=Array.from({length:7},(B,N)=>{let L=new Float32Array(2200);return f(L,0,1,.015,.6),g(L,0,1300+350*N,.42,.026,580),g(L,0,[393,502][T],.47,.041,40),L});for(let B=0;B<93;B++){let N=z[B%7],L=.23*m()**1.5,V=Math.floor(m()*(M.length-N.length));for(let H=0;H<N.length;H++)M[V+H]+=L*N[H]}},!0),crowd:()=>w(2.41,(M,T)=>{let E=0,I=0,z=0;for(let N=0;N<M.length;N++){let L=N/24e3;E+=.3*(v()-E),I+=.14*(E-I),z+=.07*(I-z),M[N]+=(.44*(I-z)+.13*E)*(.94+.21*t(L*5.1+T))}let B=Array.from({length:5},()=>{let N=new Float32Array(2520);return S(N,0,1),S(N,.008+.01*m(),.47),N});for(let N=0;N<51;N++){let L=B[N%5],V=.21+.37*m(),H=Math.floor(m()*(M.length-L.length));for(let Q=0;Q<L.length;Q++)M[H+Q]+=V*L[Q]}for(let N=0;N<8;N++){let L=0,V=Math.floor(m()*1.67*24e3),H=218+m()*178,Q=11800+Math.floor(m()*5e3);for(let re=0;re<Q;re+=3){let se=re/Q,q=4*se*(1-se);L+=3*e*H/24e3*(.86+.34*q+.022*t(31*se+N));let K=t(L),te=Math.cos(L),j=.032*q*(K+.76*K*te+.24*(3*K-4*K*K*K)+.48*v());M[re+V]+=j,M[re+V+1]+=j,M[re+V+2]+=j}}},!0),impact:()=>w(1.68,M=>{for(let E=0;E<3250;E++)M[E]=v()*.2*(E/3250)**3;let T=.136;g(M,T,51,.83,.302,149),g(M,T,104,.42,.161,52),g(M,T+.005,146,.19,.31,12),f(M,T,.84,.16,.36),f(M,T+.025,.45,.21,.054),f(M,T+.109,.16,.086,.27),g(M,T+.04,890,.046,.27,-110)}),end:()=>w(3.9,(M,T)=>{[38,57,62,65,69,76,74].forEach((I,z)=>{let B=[.03,.076,.11,.21,.37,.61,.99][z],N=440*2**((I-69)/12)*(T?.9992:1.0008),L=[.33,.16,.18,.12,.18,.095,.19][z];for(let[V,H]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])g(M,B,N*V,L*H,1/(z<2?1.34:1.03),0,.021)})},!0),noise:()=>w(1.18,M=>{for(let T=0;T<M.length;T++)M[T]=v()})};function C(M){return o.has(M)||o.set(M,x[M]()),o.get(M)}function R(){let M=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function T(){!l||!h||!M.length||(C(M.shift()),M.length&&window.requestIdleCallback(T,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(T,{timeout:500})}function F(){let M=window.AudioContext||window.webkitAudioContext;M&&(l=new M({latencyHint:"interactive"}),c=l.createGain(),c.gain.value=.85,c.connect(l.destination),R())}function W(M){if(h=!!M,!h){_();return}try{l||F(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{h=!1}}function _(){if(!u)return;let M=l.currentTime;u.cut.gain.setTargetAtTime(0,M,.012);for(let T of u.voices)try{T.stop(M+.072)}catch{}u=null}function y(M,T=2.5){if(!h||!l||document.hidden)return;_();let E=l,I=r(.1,s(20,Number(T)||2.5)),z={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(z,M)&&!Object.hasOwn(x,M))return;for(let K of z[M]||[M])C(K);let B=E.createGain(),N=E.createGain(),L=E.createGain(),V=new Set;u={cut:B,voices:V},B.connect(c),N.connect(B);let H=E.currentTime+.004;N.gain.setValueAtTime(1,H),N.gain.setValueAtTime(1,H+I-s(.115,I*.4)),N.gain.linearRampToValueAtTime(0,H+I);let Q=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(M);if(Q)for(let[K,te,j]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let ce=E.createDelay(.25),Me=E.createGain();if(ce.delayTime.value=K,Me.gain.value=te,L.connect(ce),ce.connect(Me),E.createStereoPanner){let pe=E.createStereoPanner();pe.pan.value=j,Me.connect(pe),pe.connect(N)}else Me.connect(N)}function re(K,te,j=H){if(typeof te=="number"){K.value=te;return}te.forEach(([ce,Me],pe)=>pe?K.linearRampToValueAtTime(Me,j+ce):K.setValueAtTime(Me,j+ce))}function se(K,te,j=0,ce=1,Me=0,pe=!1,ye=null){if(j>=I)return;let de=E.createBufferSource(),Ae=E.createGain(),G=H+j;de.buffer=C(K),de.loop=pe,re(de.playbackRate,ce,G),re(Ae.gain,te,G),de.connect(Ae);let Te=Ae;if(ye){let Ee=E.createBiquadFilter();Ee.type=ye[0],Ee.Q.value=ye[2]||.7,re(Ee.frequency,ye[1],G),Te.connect(Ee),Te=Ee}if(Me!==0&&E.createStereoPanner){let Ee=E.createStereoPanner();re(Ee.pan,Me,G),Te.connect(Ee),Te=Ee}Te.connect(N),Q&&Te.connect(L),V.add(de),de.onended=()=>V.delete(de),de.start(G,pe?m()*de.buffer.duration:0),de.stop(H+I+.01)}let q=(K,te=.2)=>[[0,0],[s(I*.18,te),K],[I*.86,K],[I,0]];switch(M){case"garage":se("hum",q(.042),0,1,0,!0),se("spanner",.31,s(.37,I*.22),.96,-.37);break;case"keys":se("keys",.308,.01,1,.14);break;case"shutter":se("shutter",.39,0,r(.94,1.52/I),.15);break;case"ignition":{let K=s(1,I/1.96),te=.581*K;se("starter",.29,0,1/K,-.14),se("engine",[[0,0],[.09*K,.22],[.51*K,.21],[1.03*K,.135],[1.39*K,.11]],te,[[0,.22],[.15*K,.59],[.44*K,1.1],[.98*K,.51],[1.42*K,.31]],.08,!0,["lowpass",[[0,610],[.48*K,2e3],[1.21*K,634]]]),se("noise",[[0,0],[.33*K,.121],[.69*K,.06],[1.2*K,0]],te,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let K=pe=>pe.map(([ye,de])=>[ye*I,de]),te=K([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),j=K([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),ce=K([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),Me=K([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);se("engine",Me,0,j,te,!0,["lowpass",K([[0,450],[.5,3590],[.68,1260],[1,410]])]),se("noise",ce,0,1,te,!0,["bandpass",1263,1.3]),se("noise",ce,0,.7,te,!0,["lowpass",212]);break}case"duel":{for(let[K,te,j]of[[-.55,.39,1],[.58,.64,.89]]){let ce=te*I,Me=[[0,1.19*j],[ce,1.83*j],[ce+I*.054,1.214*j],[I,1.74*j]],pe=[[0,.035],[ce*.61,.139],[ce,.164],[ce+.016*I,.046],[ce+.085*I,.136],[I,.114]];se("engine",pe,0,Me,[[0,K],[I*.55,.52*K],[I,K]],!0,["lowpass",[[0,885],[ce,2006],[I,1737]]]),se("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],ce,1,K,!0,["bandpass",1270,1.23])}se("noise",q(.145),0,1,0,!0,["lowpass",320]);break}case"phone":se("phone",.211,.02,.96,-.1);break;case"tape":se("tape",.267,.01,1,.15),se("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":se("radio",.262,.008,1,-.14);break;case"rain":se("rain",q(.161),0,1,0,!0);break;case"gloves":se("gloves",.348,.01,.934,.22);break;case"camera":se("camera",.31,.01,1,.04);break;case"click":se("click",.31,.01,.89,.13);break;case"crowd":se("crowd",q(.237),0,.97,0,!0),se("camera",.241,.09,.97,-.58),se("camera",.18,.55,1.14,.48),se("camera",.124,1.68,1.04,-.45);break;case"end":se("end",.242,.014);break;case"impact":se("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),{enable:W,cue:y,stop:_}}var Gn=n=>document.getElementById(n),Ji=hp();function vc(n){Ji.enable(n)}var Mu=new Map;function gc(n){if(!Mu.has(n)){let e=new Image;e.src=ART[n],Mu.set(n,e.decode().catch(()=>null))}return Mu.get(n)}var Px=["duel","pass","sweep","launch","park","home"],up={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},bu=n=>("0"+n).slice(-2),Su=(n,e)=>'<span class="persona"><i></i>'+n+"</span><strong>"+e+"</strong>",Zi=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',ms={key:Zi("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:Zi("M6 3l14 9-14 9z"),flip:Zi("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:Zi("M20 12H4m6-7-7 7 7 7"),pause:Zi("M8 5v14m8-14v14"),skip:Zi("M5 5l10 7-10 7zm14 0v14"),again:Zi("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:Zi("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:Zi("M3 12l6 6L21 5")},Qs=(n,e,t,i="")=>'<button class="'+i+'" data-film="'+n+'" aria-label="'+t+'">'+e+"</button>";function Lx(n){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(n)?"amber":"cool"}function Dx(n){return[2,4,17,24,29].includes(n)?"ting":[1,14,18,27,28].includes(n)?"cheung":"both"}function Ux(n){return[2,4,17,18,1,14,24,27,28,29,15].includes(n)}function fp(n,e,t){return Array.isArray(n)?fp(n[e]||n[2]||"",e,t):typeof n=="object"?t[n.k]===1?n.b:n.a:n||""}var dp=n=>n.replace(/[，。！？、]/g,"").length,Nx=(n,e)=>n.sec||Math.max(2.2,Math.min(5.8,1.02+dp(e)*.175)),Fx=Array.from({length:120},(n,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function wu(n){let e=n.pre.concat(n.post,n.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(n.day?2:n.route===1?1:0)]))gc(t)}function pp({ch:n,chapter:e,part:t,watch:i,choices:s,outcome:r,done:a,exit:o,getView:l}){let c=i&&t==="pre"?[...n.pre,...n.raceShots]:n[t],u=Gn("app"),h=Gn("fx"),d=h.getContext("2d"),m=bu(e);h.style.zIndex="2";let v=-1,w=-1,g=0,f=null,b=1,S=!1,x=!1,C=!1,R=null,F=0,W=!0,_=0,y=null,M=!1,T,E,I=null,z=0,B="",N=!1,L=Array.from({length:43},(U,D)=>'<b style="--k:'+D+";--v:"+(16+Math.round(Math.abs(Math.cos(D*9.21)+.82*Math.sin(D*4.53))*38))+'%"></b>').join("");u.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+Qs("back",ms.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+m+'</span><span class="reelTitle">'+n.title+"</span></div><div>"+Qs("skip","\u7565\u904E"+ms.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+Qs("prev",ms.again,"\u4E0A\u4E00\u93E1")+Qs("pause",ms.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(i?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+Qs("next",ms.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+n.title+"</span></div></div>";let V=Gn("film"),H=Gn("stock"),Q=Gn("handles"),re=Gn("subtitle"),se=Gn("onAir"),q=Gn("cineNote"),K=Gn("cutFx"),te=Gn("elapsed"),j=V.querySelector("[data-film=pause]"),ce=()=>{_=0,V.classList.remove("quiet")},Me=()=>V.classList.add("quiet");function pe(U){x=U,ce(),V.classList.toggle("paused",x),j.innerHTML=ms[x?"play":"pause"],j.setAttribute("aria-label",x?"\u7E7C\u7E8C":"\u66AB\u505C"),y&&(U?y.pause():y.play().catch(()=>{})),U?Ji.stop():f?.fx&&!S&&Ji.cue(f.fx,Math.max(.1,b-g))}function ye(){C||(C=!0,y?.pause(),y=null,F++,Ji.stop(),h.style.zIndex="",d.clearRect(0,0,h.width,h.height),R?.dispose(),R=null,u.removeEventListener("click",Le),u.removeEventListener("pointermove",Te),window.removeEventListener("keydown",O,!0),document.removeEventListener("visibilitychange",G))}function de(){C||(ye(),a())}function Ae(){ye(),o()}function G(){document.hidden&&!C&&!x&&pe(!0)}function Te(U){U.pointerType==="mouse"&&ce()}function Ee(U){let D=Dx(U);return'<div class="still '+Lx(U)+" "+D+'" style="background-image:url('+ART["frame"+U]+')"></div>'}function Ce(){let U=T.image;if(H.innerHTML=N?"":U==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+m+"</span><strong>"+T.label+"</strong><em>"+T.at+"</em></div>":Ee(typeof U=="number"?U:up[U]),M){let Y=document.createElement("video");y=Y,Y.muted=!0,Y.playsInline=!0,Y.preload="auto",Y.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",Y.onplaying=()=>Y.style.visibility="visible",Y.src="./assets/duel.mp4",H.appendChild(Y),x||Y.play().catch(()=>{y===Y&&(Y.remove(),y=null)})}T.split&&(H.innerHTML='<div class="phonePair">'+Ee(1)+Ee(2)+"</div>"),Gn("view").style.display=N?"block":"none",V.classList.toggle("has3d",N),V.classList.toggle("withSignal",!!T.signal),V.classList.toggle("callShot",!!T.call),V.classList.toggle("interact",S),V.classList.toggle("exitShot",!!T.last),V.classList.toggle("wideshot",Ux(U));let D="";T.stamp&&(D+='<div class="stamp"><i></i>'+T.stamp+"</div>"),T.signal&&(D+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+L+"</div></div>"),T.split&&(D+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),T.call&&(D+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+T.call+"</b></span></div>"),T.slip&&(D+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),T.last&&(D+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),q.innerHTML=D,re.innerHTML=E?Su(T.who,E):"",re.className=(T.who==="\u963F\u5A77"?"jade":T.who==="\u963F\u7FD4"?"fire":"warm")+(E.length>25?" long":""),Q.innerHTML="",T.options&&(Q.innerHTML='<div class="answerZone"><span class="chooseTitle">'+T.prompt+'</span><div class="answers">'+T.options.map((Y,X)=>Qs("pick"+X,"<b>0"+(X+1)+"</b>"+Y,Y,"answer")).join("")+"</div></div>"),T.action&&(Q.innerHTML='<div class="objectCue" style="left:'+T.at[0]+"%;top:"+T.at[1]+'%">'+Qs("touch","<span>"+ms[T.action]+"</span><b>"+T.label+"</b>",T.label,"useObj")+"</div>"),!S&&i&&T.options&&(Q.innerHTML="",re.className="fire",re.innerHTML=Su("\u963F\u7FD4",T.options[s[T.id]||0])),!S&&i&&T.action&&(Q.innerHTML="");let k=T.flash?"blink":T.slip?"flash":U==="slate"?"black":T.last?"low":"";K.innerHTML=k?'<div class="'+k+'"></div>':"",!x&&T.fx?Ji.cue(T.fx,b):!x&&T.weather&&Ji.cue("rain",S?6:b),Gn("shotId").textContent=bu(v+1)+" / "+bu(c.length),te.style.width=v/c.length*100+"%",se.hidden=!0,!x&&i&&(T.options||T.action)&&Ji.cue(T.action==="play"?"tape":T.action==="key"?"keys":"click",b)}async function _e(U){if(C)return;if(U>=c.length){de();return}let D=++F;if(y?.pause(),y=null,M=!1,U=Math.max(0,U),w=v,v=U,f=c[U],T=f,E=fp(T.words,r,s),g=0,W=!0,N=!1,z=0,I=null,S=!!(T.options||T.action)&&!i,i&&T.options&&s[T.id]===void 0&&(s[T.id]=0),b=Nx(T,T.options?T.options[s[T.id]||0]:E),Px.includes(T.image)){if(!R){U===0&&(se.hidden=!1);let k=l();if(k)try{if(R=k.lite?k.film(n):cp(k,n),k.canvas.style.display="none",k.texturesReady&&await k.texturesReady(),D!==F||C)return}catch(Y){console.warn("3D scene fallback",Y),R?.dispose(),R=null}}if(D!==F||C)return;if(M=!!R&&e===0&&v===0&&T.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),R)try{R.draw(T.image,0,0)}catch{R.dispose(),R=null}N=!!R}T.split&&await Promise.all([gc("frame1"),gc("frame2")]),!N&&T.image!=="slate"&&await gc("frame"+(typeof T.image=="number"?T.image:up[T.image])),!(D!==F||C)&&(!x&&v!==0&&!S&&_>2.45&&Me(),S&&ce(),d.clearRect(0,0,h.width,h.height),Ce(),W=!1)}function We(U){if(!(!S||x||W)){if(ce(),S=!1,V.classList.remove("interact"),T.options)s[T.id]=U,I=U,re.innerHTML=Su("\u963F\u7FD4",T.options[U]),re.className="fire",Q.innerHTML="",Ji.cue("click",.38),z=Math.max(1.14,dp(T.options[U])*.152);else{let D=T.action==="flip";B=T.action,Ji.cue(D?"tape":T.action==="key"?"keys":"click",.9),Q.innerHTML='<div class="confirmed">'+ms.tick+"</div>",K.innerHTML='<div class="'+(D?"splice":"blink")+'"></div>',z=D?.74:.45}g=0,b=z}}function Le(U){if(C)return;let D=U.target.closest("[data-film]")?.dataset.film;if(D&&(U.preventDefault(),U.stopPropagation()),D==="skip"){de();return}if(D==="back"){Ae();return}if(D==="pause"){pe(!x);return}if(D==="prev"&&!W){ce(),_e(v-1);return}if(!W){if(S&&x&&D&&pe(!1),S&&D?.startsWith("pick")){We(Number(D.slice(-1)));return}if(S&&D==="touch"){We(0);return}if(S){ce(),x&&pe(!1);return}if(D==="next"){_e(v+1);return}if(x||V.classList.contains("quiet")){x?pe(!1):ce();return}!D&&U.target.closest("#transport")||_e(v+1)}}function O(U){if(U.repeat||C)return;let D=U.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(D)){if(U.stopImmediatePropagation(),U.preventDefault(),D==="Escape"){Ae();return}if(D==="Space"||D==="KeyP"){pe(!x);return}if(!W){if(D==="ArrowLeft"){_e(v-1);return}if(x){pe(!1);return}if(S){(D==="Digit1"||D==="Digit2"||D==="Enter")&&We(D==="Digit2"||D==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}W||_e(v+1)}}}function p(U){let D=h.width,k=h.height;d.clearRect(0,0,D,k),d.strokeStyle="rgba(245,229,201,.22)",d.lineWidth=.9,d.beginPath();for(let[Y,X,Z]of Fx){let he=(X+U*(8e-4+Z*77e-5))%1*k,J=(Y+.05*(1-he/k))%1*D;d.moveTo(J,he),d.lineTo(J-D*.002,he+(.014+Z*.029)*k)}d.stroke()}function P(U,D){C||W||x||(_+=U,_>2.45&&!S&&Me(),N&&(!y||y.readyState<2)&&R.draw(T.image,g,Math.min(1,g/b)),T.weather&&p(D),!S&&(g+=U,y&&y.currentTime>0&&(g=Math.max(g,y.currentTime)),te.style.width=100*(v+Math.min(1,g/b))/c.length+"%",g>=b&&_e(v+1)))}return u.addEventListener("click",Le),u.addEventListener("pointermove",Te),window.addEventListener("keydown",O,!0),document.addEventListener("visibilitychange",G),wu(n),_e(0),{tick:P,dispose:ye,back:Ae,pause:()=>pe(!0),skip:de}}var gs=Math.PI,Ox=(n,e,t)=>Math.min(t,Math.max(e,n)),Kr=(n,e,t)=>n+(e-n)*t,Tu=new Map,gp=new Map,Bx=new Da;function vp(n){if(!Tu.has(n)){let e;gp.set(n,new Promise(i=>e=i));let t=Bx.load(ART[n],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=Fi,t.anisotropy=4,Tu.set(n,t)}return Tu.get(n)}function Eu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ks(i);return s.colorSpace=zt,s.anisotropy=4,s}function mp(){let n=new Aa,e=new Br(16770501,2);return e.position.set(5,8,1),n.add(e,new Na(14084863,5462388,1.45)),n}function Wn(n,e,t=0,i=0){let s=n.points,r=Ox(Math.floor(e/2),0,s.length-2),a=e*.5-r,o=s[r],l=s[r+1],c=Kr(o.dir,l.dir,a),u=Kr(o.x,l.x,a),h=Kr(o.y,l.y,a)+i,d=Kr(o.z,l.z,a);return{x:u+Math.cos(c)*t,y:h,z:d+Math.sin(c)*t,a:c,w:Kr(o.w,l.w,a),k:Kr(o.k,l.k,a),s:e}}function kx(n){let e=n.points,t=0;e.forEach((i,s)=>{let r=e[Math.min(s+1,e.length-1)],a=e[Math.max(s-1,0)],o=Math.atan2(r.x-a.x,a.z-r.z);for(;o-t>gs;)o-=2*gs;for(;o-t<-gs;)o+=2*gs;i.dir=t=o})}function zx(n){let e=new Set;n.removeFromParent(),n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[t.material].flat())if(i){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s);for(let s of Object.values(i.uniforms||{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose()}var xp=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,Vx=`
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
}`;function _p(n){let e=[],t=[],i=[],s=[],r=[];return{quad(a,o,l,c,u,h=1,d=[0,0,1,0,1,1,0,1]){let m=e.length/3;for(let v of[a,o,l,c])e.push(v.x,v.y,v.z),i.push(v.s,v.d,v.w),s.push(u,Array.isArray(h)?h[s.length/3-m]:h,0);t.push(...d),r.push(m,m+1,m+2,m,m+2,m+3)},finish(){let a=new tn;for(let[o,l,c]of[["position",e,3],["uv",t,2],["param",i,3],["tint",s,3]])a.setAttribute(o,new on(l,c));return a.setIndex(r),a.computeBoundingSphere(),new Rt(a,n)}}}function Hx(n,e,t,i){let s=t.route===3,r=!t.day,a=s?7371:1711,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Eu(s?768:1,s?768:1,(f,b,S)=>{if(s)for(let x=0;x<4;x++){let C=x*192;f.fillStyle=(r?["#10192e","#142133","#152137","#242a37"]:["#879095","#939592","#8f918e","#968b80"])[x],f.fillRect(C,0,192,S);for(let R=0;R<32;R++){let F=R*24,W=!1;f.fillStyle=r?"#354157":"#d3c8b5",f.fillRect(C,F+21,192,2);for(let _=0;_<8;_++){let y=C+_*24;_%2===0&&(W=o()>.57),f.fillStyle=r?"#060d1a":"#4b6070",f.fillRect(y+2,F+2,20,17);let M=r?["#ffd693","#97d2ff","#edd4b3","#74a8d2","#ffad63"]:["#b7c2c5","#d7b892","#a7b3b7","#496377","#7893a7"];f.fillStyle=M[Math.floor(o()*5)],f.globalAlpha=W?.65+o()*.35:.045+o()*.1,f.fillRect(y+3,F+4,18,14),f.globalAlpha=1,f.fillStyle=r?"#19212e":"#564e46",f.fillRect(y+12,F+4,1,14),o()<.38&&(f.fillStyle=r?"#3c4a5d":"#c0bfbb",f.fillRect(y+14,F+15,8,6))}}f.fillStyle=r?"#32425d":"#ccc0b2";for(let R=0;R<192;R+=48)f.fillRect(C+R,0,3,S)}});l.colorSpace=ni,l.wrapT=Fi;let c=new Ht({side:mn,uniforms:{...i,facades:{value:l}},vertexShader:xp,fragmentShader:`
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
   }`});c.map=l;let u=_p(c),h=(f,b,S)=>({x:f,y:b,z:S,s:0,d:0,w:0});function d(f,b,S,x,C,R=1){let{x:F,y:W,z:_}=f,y=h(F-b/2,W,_-x/2),M=h(F+b/2,W,_-x/2),T=h(F+b/2,W,_+x/2),E=h(F-b/2,W,_+x/2),I=z=>({...z,y:z.y+S});for(let[z,B,N]of[[y,M,.85],[M,T,.69],[T,E,1],[E,y,.77]]){let L=Math.floor(o()*4)*.25+.002,V=L+.246,H=S/84;u.quad(z,B,I(B),I(z),C,N*R,[L,0,V,0,V,H,L,H])}u.quad(I(y),I(M),I(T),I(E),1,R)}let m=Math.min(...e.points.map(f=>f.y))-5;s||u.quad(h(-2100,m,480),h(2100,m,480),h(2100,m,-4250),h(-2100,m,-4250),2);let v=[];function w(f,b,S){if(v.some(x=>Math.hypot(f-x.x,b-x.z)<S))return!1;for(let x=0;x<e.points.length;x+=3){let C=e.points[x];if(Math.abs(b-C.z)<S+4&&Math.abs(f-C.x)<S+4)return!1}return v.push({x:f,z:b}),!0}let g=(t.reverse?-1:1)*(s?-1:1);if(s)for(let f=14;f<e.length+85;f+=36){if(o()<.24)continue;let b=Wn(e,f,g*(49+o()*68));for(let S=0;S<4;S++){let x=b.x+o()*40-20,C=b.z+o()*73-36;if(!w(x,C,19))continue;let R=10+o()*6,F=R*(.61+o()*.38),W=b.y-11+o()*31;d(h(x,W-70,C),R,70,F,0,.78+o()*.42),d(h(x,W,C),R+.35,.68,F+.35,1,1.21),d(h(x,W+.64,C),R*.48,2.34,F*.62,1,1.48),o()>.54&&(d(h(x,W+2.95,C),.26,3.8,.26,1,1.86),d(h(x,W+6.73,C),.37,.47,.37,3,0))}}else for(let f=0;f<e.length+140;f+=80){let b=Wn(e,f,g*(75+o()*65)),{x:S,z:x}=b;if(w(S,x,30))if(o()<.48){let C=null,R;for(let F=0;F<=24;F++){let W=F*gs/12,_=Math.cos(W)*29,y=Math.sin(W)*24,M=[h(S+_,m-.7,x+y),h(S+_*.74,m+4+o()*3,x+y*.67),h(S+_*.33+3,m+8+o()*3,x+y*.38),h(S+4,m+14,x-3)];if(F||(R=M),F===24&&(M=R),C)for(let T=0;T<3;T++)u.quad(C[T],M[T],M[T+1],C[T+1],4,.68+o()*.43);C=M}}else d(h(S,m-.3,x),9,1.42,3,1,1.11),d(h(S-1.31,m+1.1,x),4.2,1.52,2.75,1,2.72),d(h(S-1.31,m+1.78,x),4.34,.52,2.84,3,1),d(h(S-1.31,m+2.54,x),.11,6.6,.11,1,2.8),d(h(S-1.31,m+9.12,x),.27,.29,.27,3,0)}n.add(u.finish())}function Gx(n,e,t){let i=1801+t.route*87,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=t.day?0:1,a=t.route===1?46:40,o={carLoc:{value:new ie},dir:{value:new ie},night:{value:r},wet:{value:t.rain?1:0},period:{value:a},fog:{value:r?new ie(.078,.16,.25):new ie(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((g,f)=>o[g]={value:vp(f===4?"trees":"terrain"+f)}),o.skyTex={value:n.background},o.skyScale={value:n.background.repeat},o.skyOffset={value:n.background.offset};let l=t.route===3,c=t.route===4;(l||c)&&Hx(n,e,t,o);let u=new Ht({uniforms:o,vertexShader:xp,fragmentShader:Vx.replace("FINISH",e.length.toFixed(1)),side:mn}),h=Eu(128,128,g=>{let f=g.createRadialGradient(64,64,0,64,64,64);for(let[b,S]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])f.addColorStop(b,"rgba(255,187,94,"+S+")");g.fillStyle=f,g.fillRect(0,0,128,128)}),d=new Nr({map:h,blending:yi,transparent:!0,depthWrite:!1}),m={},v=(g,f,b)=>{let S=g+f+b;if(m[S])return m[S];let x=Eu(b===1?128:768,b===1?128:192,(C,R,F)=>{if(C.fillStyle=b===1?"#0d1115":b===2?"#121a24":"#09518d",C.fillRect(0,0,R,F),C.fillStyle="#fffefa",C.textAlign="center",b===1){C.fillRect(0,0,R,4),C.fillRect(0,124,R,4),g==="L"&&(C.translate(128,0),C.scale(-1,1)),C.beginPath(),C.moveTo(7,6),C.lineTo(62,6),C.lineTo(122,64),C.lineTo(62,122),C.lineTo(7,122),C.lineTo(67,64),C.fill();return}if(b===2){C.fillStyle="#ee2925",C.fillRect(0,0,R,13),C.fillRect(0,F-13,R,13),C.fillStyle="#fff",C.font="italic bold 88px sans-serif",C.fillText(g,R*.5,125);for(let W=0;W<4;W++)for(let _=0;_<4;_++)(W+_)%2===0&&(C.fillRect(24+W*30,36+_*30,30,30),C.fillRect(624+W*30,36+_*30,30,30));return}C.strokeStyle="white",C.lineWidth=6,C.strokeRect(6,6,R-12,F-12),C.font="bold 72px sans-serif",C.fillText(g,380,88),C.font="bold 46px sans-serif",C.fillText(f,380,156)});return m[S]=new ti({map:x})},w=[];for(let g=-96;g<e.length+62;g+=96){let C=function(_,y,M,T,E,I){let z=Wn(e,_,y,M),B=new Rt(new kn(T,E),I);B.position.set(z.x,z.y,z.z),B.rotation.y=-z.a,f.add(B)},R=function(_,y,M,T,E,I=1,z=5){let B=S(_-T,y-T,M),N=S(_+T,y+T,M),L=S(_-T,y+T,M),V=Q=>({...Q,y:Q.y+E});b.quad(B,L,V(L),V(B),z,I),b.quad(L,N,V(N),V(L),z,I*.72);let H=S(_+T,y-T,M);b.quad(H,B,V(B),V(H),z,I*.58),b.quad(N,H,V(H),V(N),z,I*.87)},F=function(_,y,M,T,E,I,z=0,B=1){let N=S(_,y,M),L=N.a+z,V=Math.cos(L)*T*.5,H=Math.sin(L)*T*.5,Q={...N,x:N.x-V,z:N.z-H},re={...N,x:N.x+V,z:N.z+H},se=I%2*.5+.005,q=se+.49,K=I<2?.505:.005,te=K+.49;s()<.5&&([se,q]=[q,se]),b.quad(Q,re,{...re,y:re.y+E},{...Q,y:Q.y+E},1,[B*.52,B*.52,B,B],[se,K,q,K,q,te,se,te])},f=new Qn,b=_p(u),S=(_,y,M)=>({...Wn(e,_,y,M),d:y}),x=(_,y,M=0,T=0)=>S(_,(Wn(e,_).w+M)*y,T),W=_=>(t.route===1||c?-1:1)*(t.reverse?-1:1);for(let _=g;_<g+96;_+=2){let y=_+2,M=Wn(e,_),T=M.w;b.quad(x(_,-1),x(_,1),x(y,1),x(y,-1),0);for(let E of[-1,1]){let B=function(L,V,H,Q,re,se,q=4,K=1){b.quad(x(_,E,L,typeof V=="function"?V(_):V),x(y,E,L,typeof V=="function"?V(y):V),x(y,E,H,typeof Q=="function"?Q(y):Q),x(_,E,H,typeof Q=="function"?Q(_):Q),re,se,[_/q,0,y/q,0,y/q,K,_/q,K])},I=E===W(_),z=L=>3.7+Math.sin(L*.024)*1.43+Math.sin(L*.075)*.5;B(0,0,.09,.105,4,1.24,3,.08),B(.09,.105,.68,.115,4,.92,4,.22),I?(B(.68,.115,.88,.77,4,.8,3,.28),B(.88,.77,3.9,z,2,[.57,.57,1,1],6),B(3.9,z,16,L=>z(L)+6,3,.74,7,1.7)):(B(.68,.115,2,-.42,3,.8),B(2,-.42,17,-9,3,.64,7,2.5)),(!I||Math.abs(M.k)>.012)&&(B(.35,.52,.29,.615,5,.42),B(.29,.615,.36,.7,5,.92),B(.36,.7,.29,.79,5,.52),B(.29,.79,.36,.87,5,1.25),_%4===0&&R(_,E*(T+.5),.06,.07,.79,.65),_%8===0&&R(_,E*(T+.37),.85,.058,.09,E<0?1:0,6));let N=I||(l||c?Math.sin(_*.019+(l?-.95:2.784))>.77:Math.sin((_-136)*.014+t.route*.8)>.12||Math.cos((_-98)*.041)>.82);if(_%4===0&&(N||s()<(l||c?.12:.45))&&F(_+s(),E*(T+(I?1.65:1.32)),I?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,E*(.54+s()*.83),.88+s()*.2),N&&_%6===0){let L=E*(T+3+s()*2.9),V=6+s()*5.3;(l||c)&&(L=E*Math.max(Math.abs(L),T+.57+V*.5)),F(_,L,I?1.1:-1.9,V,V*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),F(_+s()*4,E*(T+7.8),I?1.9:-3.7,11+s()*6,7+s()*5,2,E*1.14,.81)}_%12===0&&M.k*E<-.012&&(R(_,E*(T+.49),.1,.058,1.35,.95),C(_,E*(T+.44),1.53,.98,.98,v(M.k>0?"R":"L","",1)))}if(_%a===0){let E=-T-.63;if(R(_,E,0,.082,6.75,.7),b.quad(S(_,E,6.68),S(_,E+1.84,7.04),S(_,E+1.84,7.13),S(_,E,6.79),5,.91),b.quad(S(_,E+1.55,6.94),S(_,E+2.48,6.94),S(_,E+2.48,7.12),S(_,E+1.55,7.12),6,0),r){let I=new Ra(d),z=S(_-.22,E+2,6.91);I.position.set(z.x,z.y,z.z),I.scale.set(6.6,6.6,1),f.add(I)}}if(_>0&&(_===56||_%500===0)&&_<e.length-80){let E=-T-1.52;R(_,E,0,.072,2.67),C(_,E,2.81,3.9,1,v(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053","\u5C71\u9802\u9053","\u6E05\u6C34\u7063\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road","Peak Road","Clear Water Bay Rd"][t.route]+"   "+((e.length-_)/1e3).toFixed(1)+" km",0))}if((_>=14&&_<=54||_>e.length-60&&_<e.length+24)&&_%8===0)for(let E of[-1,1]){let I=E*(T+.72),z=I-E*.78;R(_,I,0,.038,3.42,.86);let B=_%16===0?1:0;b.quad(S(_,I,3.38),S(_-.15,z,3.28),S(_-.15,z,2.9),S(_,I,2.65),6,B)}if(_===6||_===e.length){for(let E of[-1,1]){R(_,E*(T+.14),0,.132,5.4,.5);for(let I=0;I<4;I++)R(_-.17,E*(T+.14),I+1,.134,.23,1,6)}C(_,0,5.22,2*T+.55,1.31,v(_===6?"START":"FINISH","",2))}}f.add(b.finish()),n.add(f),w.push({group:f,start:g})}return{u:o,chunks:w}}var xc=class{async texturesReady(){await Promise.all(gp.values())}constructor(e){this.canvas=e,this.r=new sc({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new en(50,1,.08,375),this.m=new en(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e,t={},i=0){let{paint:s,rims:r,wing:a,wrap:o,kit:l,plate:c}=t||{},u=JSON.stringify([i,e,s,r||0,a||0,o||0,l||0,c||""]),h=this.cars.get(u),d=h||lc(e,t||{});if(h&&this.cars.delete(u),this.cars.set(u,d),this.cars.size>4){let m=this.cars.keys().next().value;zx(this.cars.get(m)),this.cars.delete(m)}return d}resize(e,t,i=1){this.w=e,this.h=t,this.quality=i,this.c.aspect=e/t;let s=Math.min(devicePixelRatio||1,2.5,Math.sqrt([55e4,105e4,22e5][i]/e/t));this.r.setSize(Math.floor(e*s),Math.floor(t*s),!1),this.c.updateProjectionMatrix()}clear(){for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(i){i&&!e.has(i)&&(i.dispose(),e.add(i))},e=new Set;this.scene.traverse(i=>{(i.isMesh||i.isSprite)&&(i.isMesh&&t(i.geometry),t(i.material.map),t(i.material))})}this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null,this.player=null,this.rival=null}garage(e,t={}){this.clear(),this.canvas.style.display="block",this.scene=mp(),this.player=this.car(e,t),this.scene.add(this.player),this.player.visible=!0,this.garageRadius=e===3?2.36:2.57,this.minDistance=e===3&&t?.wing===2?6.99:6.66;let i=new Br(16737088,2.2);i.position.set(-1,2,-6),this.scene.add(i),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015})}showroom(e){let t=this.c,i=Math.tan(16*gs/180),s=Math.pow(Math.cos(e),10),r=Math.max(this.minDistance,this.garageRadius*Math.hypot(1,1/(.584*i*Math.min(2.42,t.aspect)))*(1-.15*s));t.fov=32,t.position.set(r*Math.sin(e),r*.14,r*Math.cos(e)),t.lookAt(0,0,0),t.setViewOffset(this.w,this.h,-this.w*.14,-this.h*.15,this.w,this.h),this.r.render(this.scene,t),t.clearViewOffset()}setup(e,t,i){this.clear(),this.canvas.style.display="block",kx(e),this.track=e,this.opt=t,this.scene=mp(),this.player=this.car(t.car,t.look),this.scene.add(this.player);let s=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<=4?t.rival:t.car===1?0:1;this.rival=i.bot?this.car(s,t.rivalLook,1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let r=vp("sky"+(t.day?t.rain?3:2:t.route===1||t.route===4?1:0));r.wrapT=mi,r.wrapS=Ir,r.colorSpace=zt,r.image&&(r.needsUpdate=!0),this.scene.background=r,this.set=Gx(this.scene,e,t)}race(e,t,i,s=!1,r=0,a=null){let o=this.c,{p:l,bot:c}=e,u=this.track,{day:h,rain:d}=this.opt,{u:m,chunks:v}=this.set,w=(I,z)=>{let B=Wn(u,z.s,z.x,.024),N=Math.atan2(Wn(u,z.s+1,z.x).y-Wn(u,z.s-1,z.x).y,2);return I.position.set(B.x,B.y,B.z),I.rotation.set(N,-B.a-z.yaw,z.steer*z.speed*32e-5,"YXZ"),I.userData.update({s:z.s,period:this.opt.route===1?46:40,speed:z.speed,brake:z.brake,steer:z.steer,rain:d,night:!h,dt:t}),B},g=w(this.player,l),f=g.a,b=i===1,S=i===2;if(c){let I=c;if(c.finishTime!=null){let z=e.time-c.finishTime;I={...c,s:u.length+Math.min(41,z*c.speed/3.6),brake:1,speed:Math.max(0,c.speed-z*16)}}w(this.rival,I),this.rival.visible=I.s>l.s-130&&I.s<l.s+195}for(let I of v)I.group.visible=I.start-238<l.s&&I.start+(s?208:116)>l.s;m.carLoc.value.set(g.x,g.y,g.z),m.dir.value.set(Math.sin(f+l.yaw),0,-Math.cos(f+l.yaw));let x=l.speed/155,C=Math.max(0,r-1)*.5,R=b?-.72:S?8.85:6.55+x*.3,F=f+l.yaw*(b?.82:.42)-C*.54,W=b?1.31:S?3.73:2.16+.16*x,_=Wn(u,l.s-R,0,W+C*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),o.position.set(g.x-Math.sin(F)*R,_.y+(Math.random()-.5)*this.shake,g.z+Math.cos(F)*R);let y=Wn(u,l.s+(b?14:12),l.x*(b?.95:.85),b?.54:S?-.78:-.15);o.lookAt(y.x+Math.cos(f)*l.yaw*4,y.y,y.z+Math.sin(f)*l.yaw*4),o.rotateZ(.016*l.steer*x),o.fov=(b?62:S?49:48)+5*x+Math.max(0,1.65-o.aspect)*13,o.updateProjectionMatrix();let M=this.scene.background,T=(I,z,B,N)=>{let L=2*Math.atan(Math.tan(B*gs/360)*z)/2.05,V=B/72;M.repeat.set(L,V),M.offset.set(.5-L/2+I/2.05,.5-V/2+N)};T(f,o.aspect,o.fov,(y.y-o.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),this.player.visible=!b,a&&a(o,T);let E=this.r;if(E.render(this.scene,o),s){let I=E.domElement.width,z=E.domElement.height,B=Math.floor(Math.min(.234*I,.475*z)),N=Math.floor(B/4.18),L=Math.round((I-B)*.5),V=Math.floor(z*.966-N),H=this.m;H.aspect=B/N,H.updateProjectionMatrix();let Q=Wn(u,l.s-22,l.x,.8);H.position.set(g.x,g.y+1.46,g.z),H.lookAt(Q.x,Q.y,Q.z),H.projectionMatrix.elements[0]*=-1,this.player.visible=!1,T(f+gs,H.aspect,31,0),E.setViewport(L,V,B,N),E.setScissor(L,V,B,N),E.setScissorTest(!0),E.render(this.scene,H),E.setScissorTest(!1),E.setViewport(0,0,I,z),this.player.visible=!b}}};var yt="\u963F\u7FD4",ut="\u963F\u5A77",Xn="\u5FB7\u53D4",_c="\u5609\u96EF",we=(n,e="",t="",i="",s={})=>({image:n,who:e,words:t,fx:i,...s}),st=(n,e,t,i={})=>we(n,"","",t,{sec:e,...i}),kt=(n,e,t,i={})=>st(n,e,t,i),yc=(n,e,t,i,s={})=>we(n,"","","",{id:i,prompt:e,options:t,...s}),Au=(n,e,t,i={})=>we(n,"","","",{label:e,action:t,...i}),ai=(n,e,t)=>({k:n,a:e,b:t}),vs=(n,e,t)=>[n,e,t],Wx=(n,e,t=1.85)=>st("slate",t,"impact",{label:n,at:e}),er=(n,e,t,i,s,r,a,o,l,c,u,h)=>({title:n,spot:e,at:t,cover:i,route:s,reverse:r,day:a,rain:o,ai:l,pre:c,post:u,tag:h}),jr=[er("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[kt("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),st(24,.68,"click",{flash:!0}),st(23,.56,"ignition"),kt("pass",2.23,"pass"),Wx("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),st(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),we(15,Xn,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),st(13,1.1,"keys"),we(14,yt,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),we(0,Xn,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),Au(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),st(25,1.45,"ignition"),we(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),we(2,ut,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),yc(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),we(2,ut,ai("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),we(1,yt,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),we(2,ut,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),st(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[st(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),we(17,ut,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),we(18,yt,"\u6574\u597D\u5497\u5587\u3002"),we(3,ut,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),st(18,1.38,""),we(19,yt,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),we(17,ut,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),we(4,ut,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),er("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[kt("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),we(5,_c,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),we(4,ut,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),yc(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),we(17,ut,ai("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),we(1,yt,ai("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),st(24,1.4,"radio"),kt("launch",2.8,"ignition")],[we(17,ut,vs(ai("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),we(18,yt,vs(ai("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),we(17,ut,vs(ai("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),st(19,1.8,"rain",{weather:!0}),we(3,ut,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),we(1,yt,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),we(2,ut,"\u2026\u2026\u5187\u558E\u3002"),st(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),er("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[we(5,_c,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),we(3,yt,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),we(5,_c,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),st(14,1.75,"rain"),we(15,Xn,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),we(1,yt,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),we(15,Xn,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),st(25,1.3,"ignition")],[st(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),we(7,Xn,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),Au(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),we(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),we(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),we(7,Xn,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),we(14,yt,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),we(7,yt,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),st(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),er("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[kt("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),we(6,yt,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),we(26,ut,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),we(27,yt,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),we(4,ut,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),st(24,1.12,"click"),kt("pass",2.6,"pass")],[we(6,ut,vs("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),we(27,yt,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),we(26,ut,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),we(6,ut,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),yc(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),we(6,ut,ai("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),we(27,yt,"\u5C0D\u5514\u4F4F\u3002"),st(26,2.5,"rain",{weather:!0}),we(6,ut,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),er("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[we(18,yt,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),we(17,ut,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),we(18,yt,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),we(3,yt,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),we(4,ut,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),st(23,.83,"click"),we(5,_c,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),kt("duel",2.87,"duel")],[we(17,ut,vs("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),we(18,yt,vs("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),st(19,1.44,""),we(17,ut,"\u597D\u5440\u3002"),we(18,yt,"\u2026\u2026\u5413\uFF1F"),we(3,ut,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),st(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),er("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[st(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),we(8,Xn,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),we(29,ut,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),we(28,yt,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),we(8,Xn,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),kt("sweep",3.15,"pass")],[Au(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),st(21,1.2,"click"),we(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),we(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),we(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),st(28,2.5,""),we(8,Xn,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),we(28,yt,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),st(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),er("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[st(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),we(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),we(29,ut,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),we(28,yt,"\u9EDE\u89E3\u5440\uFF1F"),we(29,ut,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),yc(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),we(29,ut,ai("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),kt("launch",2.6,"ignition")],[we(10,ut,vs("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),we(28,yt,vs("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),we(29,ut,ai("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),st(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),we(30,Xn,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),we(11,yt,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),we(30,Xn,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),st(12,1.4,"garage"),we(11,yt,ai("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),st(13,1.12,"keys"),we(11,ut,ai("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),we(31,Xn,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),we(12,yt,"\u7559\u591A\u9663\u5566\u3002","garage"),st(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],Xx=[[kt("sweep",3.35,"pass")],[kt("duel",2.8,"duel"),st(24,.62,"click"),kt("home",3.05,"pass")],[kt("sweep",3.2,"pass",{weather:!0})],[st(23,.65,"ignition"),kt("duel",2.7,"duel",{weather:!0}),kt("home",2.9,"pass",{weather:!0})],[kt("pass",2.55,"pass"),st(24,.8,"click"),kt("home",2.65,"duel")],[st(28,1.56,"crowd")],[kt("duel",3.15,"duel"),st(23,.56,"click"),kt("pass",2.27,"pass"),kt("home",3.47,"duel")]];jr.forEach((n,e)=>n.raceShots=Xx[e]);var xt=n=>document.getElementById(n),zu=xt("app"),bs=xt("over"),Cu=xt("cover"),Pu=xt("fx"),xs=Pu.getContext("2d"),Qr=(n,e,t)=>Math.max(e,Math.min(t,n)),ta=n=>("0"+n).slice(-2),Sp=n=>ta(Math.floor(n/6e4))+":"+ta(Math.floor(n/1e3)%60)+"."+("000"+n%1e3).slice(-3),Sn=n=>n==null?"\u2014":Sp(Math.floor(n*1e3)),wp=new FontFace("Race","url("+ART.race+")");document.fonts.add(wp);wp.load();var qx={league:"M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v5M6 21h12M9 19h6",car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},Dt=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+qx[n]+'"/></svg>',_t=(n,e,t="",i="")=>'<button data-a="'+n+'" class="'+t+'" '+(i?'aria-label="'+i+'"':"")+">"+e+"</button>",Ms=(n,e,t)=>_t(n,Dt(e),"round",t),_s=Dt("go"),na=n=>'<div class="eyebrow">'+n+"</div>",Lc=(n,e,t="")=>'<header class="top"><div class="row">'+_t("back",Dt("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+n+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",ia=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"],["\u5C71\u9802","THE PEAK",3.2,"\u5C71\u9802\u5EE3\u5834","\u8584\u6276\u6797\u9053"],["\u6E05\u6C34\u7063","CLEAR WATER BAY",3.8,"\u9F8D\u8766\u7063","\u5927\u5773\u9580"]],Tp=n=>n.route===1||n.route===4?n.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":n.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",ar=n=>ia[n.route][0]+" \xB7 "+Tp(n),Qa=n=>(n.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(n.rain?"\u96E8\u5929":"\u4E7E\u5730"),Yx=n=>ar(n)+"\u3000"+ia[n.route][2].toFixed(2)+" km\u3000"+Qa(n),eo=null,Ep={},Zx={badges:{},choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},be={...Zx};try{Object.assign(be,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function sr(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(be))}catch{}}Xc(be,Wc(be));(!be.badges||typeof be.badges!="object")&&(be.badges={});Sound.mute(be.muted);var wn=0,Vu="story",Tc=!1,yp="",Ec=null,Mc=0,Lu=new Map;function Ap(n,e){return[n.route,+n.reverse,+n.day,+n.rain,+n.assist,n.car,e,mo(Xt.bank[n.car][e].tune)].join(".")}function Cp(n){return["A","B"].map((e,t)=>e+"\u3000"+Sn(Lu.get(Ap(n,t)))).join("\u3000\uFF0F\u3000")}var Ac={route:0,reverse:!1,day:!1,rain:!1,ai:0},nt="home",Ei="",qe="story",Tt=be.ch,Jx="pre";var Cc=2,bn=!1,li,Yn,to,Du,cn,Ti,ot,tt,nr=0,Ka=0,Uu=1,Nu=0,bc,Rc=0,tr=0,Fu=0,Rp={route:0,reverse:!1,day:!1,rain:!1,ai:2},Ou="home",Xt={car:0,tune:0},nn=-.87,ys=null,rr=new Map,$i=new Set,no={throttle:0,brake:0},ea=null;function Hu(){let n=innerWidth,e=innerHeight;to=n<e,li=Math.max(n,e),Yn=Math.min(n,e),Du=Math.min(li/100,Yn/51),document.documentElement.style.fontSize=Du+"px",xt("game").classList.toggle("turn",to),xt("game").style.width=li+"px",xt("game").style.height=Yn+"px",Pu.width=li,Pu.height=Yn,cn?.resize(li,Yn,be.quality),Ec=null,(nt==="pause"||nt==="finish")&&ot&&cn.race(ot,0,be.cam,be.cam===1&&be.mirror)}addEventListener("resize",Hu);Hu();function or(){rr.clear(),$i.clear(),ea=null,no={throttle:0,brake:0},ys=null}function Ss(n,e,t="",i="center",s=""){eo?.dispose(),eo=null,or(),bs.innerHTML="",Ei="",xs.clearRect(0,0,li,Yn),cn?.scene&&n!=="race"&&n!=="garage"&&cn.clear(),nt=n,Cu.className=s,Cu.style.backgroundImage=t?"url("+ART[t]+")":"",Cu.style.backgroundPosition=i,zu.innerHTML=e}function ir(){Sound.scene("menu"),qe="story",bn=!1,Ss("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+Ms("audio",be.muted?"muted":"sound","\u97F3\u6548")+Ms("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?Ms("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["league","\u8ECA\u624B\u6311\u6230","RIVALS"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([n,e,t])=>_t(n,"<b>"+Dt(n)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner">'+_t("garage",Dt("car")+"\u6211\u7684\u8ECA\u623F"+Dt("right"),"smallBtn openShop")+'<div class="en" style="margin-top:.7rem">'+Qt[be.car][0]+" \xB7 "+(be.slots[be.car]?"B":"A")+"\u3000"+nf(be.tune)+"</div></div></section>","hero","77% 50%")}function io(){qe="story",bn=!1,Sound.scene("story");let n=jr[Tt],e=Tt===6?"TEAM":n.ai?"DUEL":"SOLO";Ss("selector",'<div class="veil darkside storyVeil"></div>'+Lc("\u56DE\u7A0B\u7559\u71C8","STORY",_t("watch",Dt("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+na("CHAPTER "+ta(Tt)+"\u3000/\u3000"+e)+"<h1>"+n.title+"</h1><p>"+n.tag+'</p><div class="sub">'+Dt("pin")+n.spot+'\u3000<span class="num">'+n.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(be.clears).length+" / 7\u3000"+(be.clears[Tt]?Sn(be.clears[Tt].time):"")+'</div><div class="chIdx">'+jr.map((t,i)=>_t("ch"+i,i>be.ch?Dt("lock"):ta(i),(i===Tt?"on ":"")+(be.clears[i]?"done":""),"\u7AE0\u7BC0 "+i)).join("")+'</div></div><div class="chBtns">'+(be.clears[Tt]?_t("brief","\u91CD\u8DD1","flat"):"")+_t("chapter",(be.clears[Tt]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+_s,"primary")+"</div></div>","frame"+n.cover,"center 40%"),wu(n)}function ja(n="pre"){Jx=n,Sound.scene("story"),Ss("dialogue","");let e=jr[Tt];eo=pp({ch:e,chapter:Tt,part:n,watch:bn,choices:bn?Ep:be.choices,outcome:bn?2:Cc,getView:()=>Gu(!0)?cn:null,exit:()=>{bn=!1,Tt=Math.min(be.ch,Tt),io()},done:()=>{bn||sr(),n==="pre"?bn?(Cc=2,ja("post")):qn():Tt===6?(bn||(be.end=!0,sr()),$x()):(Tt++,bn?ja():io())}})}function $x(){Sound.scene("story"),Ss("end",'<div class="veil darkside"></div><div class="chS enter">'+na("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+_t("home","\u56DE\u4E3B\u9078\u55AE","flat")+_t("story","\u7AE0\u7BC0\u9078\u64C7"+_s,"primary")+"</div>","frame31")}function Ip(n,e,t){return'<div class="buttons">'+e.map((i,s)=>_t(n+s,i,s===Number(t)?"on":"")).join("")+"</div>"}var oi=(n,e,t,i)=>'<div class="buttonrow"><span>'+n+"</span>"+Ip(e,t,i)+"</div>";function Kx(n){let e=Es(n.route,n.reverse).points.filter((c,u)=>u%6===0),t=e.map(c=>-c.z),i=e.map(c=>c.x),s=Math.min(...t),r=Math.min(...i),a=Math.min(385/(Math.max(...t)-s),120/(Math.max(...i)-r)),o=e.map(c=>[13+(-c.z-s)*a,14+(c.x-r)*a].map(Math.round)),l=o.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+o.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+o[0][0]+'" cy="'+o[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var so=n=>[qe,n.route,+n.reverse,+n.day,+n.rain,n.ai,n.car,mo(n.tune),+n.assist].join("."),Pp=["\u91D1","\u9280","\u9285"];function Lp(n){let e=[123,112,134,137,132][n.route]*(n.reverse?1.028:1)*(n.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function Dp(n,e){return'<div class="medals">'+Lp(n).map((t,i)=>'<span class="m'+i+(e&&e<=t?" earned":"")+'"><i>'+Pp[i]+'</i><b class="num">'+Sn(t).slice(0,5)+"</b></span>").join("")+"</div>"}var Up=n=>"sky"+(n.day?n.rain?3:2:[1,4].includes(n.route)?1:0),Bu=["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B","\u738B\u724C"];function ro(){qe="league",Sound.scene("menu");let n=In[wn],e=Ai(be,wn),t=In.reduce((a,o,l)=>a+Yc(Ai(be,l)),0),i=In.map((a,o)=>_t("event"+o,'<b class="en">0'+(o+1)+'</b><img src="'+ART["rival"+o]+'" alt=""><span><strong>'+a.name+"</strong><em>"+ia[a.route][0]+"\u3000"+Qt[a.rival][0]+'</em></span><span class="starLine">'+qc(Ai(be,o))+"</span>",o===wn?"focus":"")).join(""),s=["\u7387\u5148\u885D\u7DDA","\u9650\u6642 "+Sn(n.limit).slice(0,5),"\u5168\u7A0B\u96F6\u78B0\u649E"].map((a,o)=>'<span class="'+(e&1<<o?"won":"")+'"><i>\u2605</i>'+a+"</span>").join(""),r='<article class="fighter enter" style="--rival:'+la(n.rivalLook.paint)+'">'+na("RIVAL\u30000"+(wn+1)+"\u3000 /\u3000"+Qt[n.rival][0])+'<div class="fighterName"><img class="rivalShow" src="'+ART["rival"+wn]+'" alt="'+n.alias+" "+Qt[n.rival][0]+'"><strong>'+n.name+"</strong><em>"+n.alias+"</em></div><p>"+n.quote+'</p><div class="fighterCourse">'+ar(n)+"\u3000\uFF0F\u3000"+Qa(n)+"\u3000\uFF0F\u3000"+Bu[n.ai-1]+'</div><div class="goals">'+s+'</div><div class="leagueFoot"><span class="bonus">'+Dt("car")+(e&1?"\u5DF2\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F":"\u8D0F\u53D6 "+Qt[n.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F")+"</span>"+_t("challenge","\u6311\u6230"+n.name+_s,"primary")+"</div></article>";Ss("league",'<div class="veil leagueShade"></div>'+Lc("\u8ECA\u624B\u6311\u6230","RIVALS",'<span class="tally"><b>\u2605</b> '+t+" / 15</span>"+_t("garage",Dt("car")+As(be),"smallBtn"))+'<div class="lineup">'+i+"</div>"+r,Up(n),"center 43%")}function qn(){let n=qe==="story",e=qe==="test",t=qe==="league",i=n?jr[Tt]:t?In[wn]:e?Ac:Rp,s=ia[i.route],r=n&&!Tc,a=e?fi(Xt):be;tt={...i,car:r?0:e?Xt.car:be.car,tune:r?0:a.tune,look:r?{}:ca(a.look),ai:qe==="clock"||e?0:i.ai,assist:be.assist},n&&i.ai&&(tt.rival=1);let o=n?"\u51FA\u767C\u524D":e?"\u8A66\u8ECA":t?"\u8ECA\u624B\u6311\u6230":qe==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",l=n?"CH. "+ta(Tt)+" \u30FB "+i.title:e?"TEST DRIVE":t?"RIVALS\u3000\uFF0F\u3000"+i.name:qe==="clock"?"TIME ATTACK":"VERSUS",c=be.times[so(tt)],u=na("ROUTE\u3000"+ta(i.route+1)+"\u3000/\u3000"+s[1])+"<h2>"+ar(i)+'</h2><div class="sub">'+s[i.reverse?4:3]+"\u3000\u2192\u3000"+s[i.reverse?3:4]+"\u3000 /\u3000 "+s[2].toFixed(2)+" km</div>"+Kx(i)+'<div class="tiny">'+(e?"\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000"+Cp(tt):'\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+Sn(c)+"</b>")+"</div>",h=n?'<div class="sub">'+Qa(i)+"\u3000\uFF0F\u3000"+(r?"\u539F\u88DD T24":As(be))+'</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(Tt===6?"\u62CD\u6A94\u3000\u963F\u5A77":i.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA"+Tp(i))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(Tt===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":i.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':t?na("VS\u3000"+Qt[i.rival][0])+"<h2>"+i.name+"\u3000\uFF0F\u3000"+Bu[i.ai-1]+"</h2><p>"+Qa(i)+"\u3000\u30FB\u3000"+As(be)+'</p><div class="goalrows">\u7387\u5148\u885D\u7DDA\u53EF\u7372\u5F97\u5C0D\u624B\u7684\u8ECA\u968A\u6B3E\u5F0F\u3002<br>\u9650\u6642 '+Sn(i.limit).slice(0,5)+" \u53CA\u96F6\u78B0\u649E\u5404\u6709\u4E00\u661F\u3002<br>\u6BCF\u9805\u76EE\u6A19\u53EF\u5206\u958B\u5B8C\u6210\u3002</div>":'<div class="routeOptions">'+Ip("route",ia.map(m=>m[0]),i.route)+"</div>"+oi("\u65B9\u5411","rev",[1,4].includes(i.route)?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],i.reverse)+oi("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],i.day)+oi("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],i.rain)+(qe==="duel"?oi("\u5C0D\u624B","level",Bu,i.ai-1):e?'<div class="tryNote">'+As(Xt)+"\u3000\u30FB\u3000\u8FD4\u56DE\u8ECA\u623F\u5F8C\u53EF\u7E7C\u7E8C\u4FEE\u6539</div>":Dp(tt,c)),d=n?_t("own",Dt("car")+(Tc?"\u7528\u5287\u60C5\u539F\u8ECA":"\u7528\u6211\u7684 "+Qt[be.car][0]),"smallBtn"):e?"":_t("garage",Dt("car")+As(be)+"\u3000\u6539\u8ECA","smallBtn");Ss("brief",'<div class="veil menuBg"></div>'+Lc(o,l,d+Ms("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+u+'</div><div class="optionList">'+h+_t("start",(e?"\u958B\u59CB\u8A66\u8ECA":"\u958B\u59CB\u6BD4\u8CFD")+_s,"primary")+"</div></section>",n?"frame"+(i.day?9:i.ai?4:1):Up(i))}function Gu(n=!1){if(cn)return!0;try{let e=xt("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?cn=new xc(e):cn=new pc(e),cn.resize(li,Yn,be.quality),!0}catch(e){return n||(console.error(e),Wu("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}function oo(){if(!Gu())return;let n=fi(Xt),e=JSON.stringify([Xt.car,n.look]),t=nt==="garage"&&e===yp,i=Object.fromEntries(["left","right","check","replay","duel"].map(s=>[s,Dt(s)]));Ss("garage",of(Xt,be,i),"workshop","center 52%","shopRoom"),t||(cn.garage(Xt.car,n.look),yp=e),Ec=nn,cn.showroom(nn)}function jx(n){let e=Xt,t=fi(e),i=t.look,s=/^([a-z]+)(\d+)$/.exec(n);if(s&&!n.startsWith("letter")){let r=s[1],a=+s[2];if(r==="car")e.car=a;else if(r==="tab")e.tab=a,a===3?nn=0:Math.abs(nn)<.05&&(nn=-.97);else if(r==="slot")e.slots[e.car]=a;else if(r==="surface")e.rain=!!a;else if(r==="preset")t.tune={...rf[a]},e.focus="tyres",e.rain=a===1;else if(["engine","tyres","gears","brakes"].includes(r))t.tune={...fr(t.tune),[r]:a},e.focus=r;else if(r==="paint")af(i,a);else if(["wrap","rims","wing","kit"].includes(r))i[r]=a,r==="rims"||r==="wrap"&&a===3?nn=-1.32:r==="wing"?nn=-.86:(r==="kit"||r==="wrap")&&(nn=-2.25);else return!1}else if(/^letter[A-Z0-9]$/.test(n))i.plate=po(i.plate+n.slice(-1));else if(n==="plateSpace")i.plate=po(i.plate+" ");else if(n==="eraseplate")i.plate="";else if(n==="eraseOne")i.plate=i.plate.slice(0,-1);else if(n==="team"){let r=In.findIndex(a=>a.rival===e.car);Ai(be,r)&1&&(t.look=ca({...In[r].rivalLook,plate:t.look.plate})),nn=-1.01}else if(n==="factory")t.look=ca(),t.tune=0;else return n==="rotateL"||n==="rotateR"?(nn+=(n==="rotateR"?1:-1)*Math.PI/4,!0):n==="test"?(Vu=qe,Ac.rain=e.rain,qe="test",qn(),!0):!1;return oo(),!0}document.addEventListener("change",n=>{if(nt==="garage"&&n.target.id==="mixPaint"){let e=parseInt(n.target.value.slice(1),16);Number.isFinite(e)&&(fi(Xt).look.paint=e,oo())}});function Mp(){Ei="settings",bs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+Ms("close","close","\u95DC\u9589")+"</h2>"+oi("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],be.quality)+oi("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],be.assist)+oi("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F"],be.cam)+oi("\u8ECA\u982D\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],be.mirror)+oi("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],be.auto)+oi("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],be.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function Wu(n,e){Ei="notice",bs.innerHTML='<div class="panelShade"><section class="panel"><h2>'+n+"</h2><p>"+e+'</p><div class="op">'+_t("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function Np(){Ei="",bs.innerHTML="",nt==="brief"&&qn(),nt==="home"&&ir()}var Fp=()=>'<div class="race"><div class="hudL">'+(ot.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+ar(tt)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+Ms("camera","cam","\u66F4\u63DB\u93E1\u982D")+Ms("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+Dt("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+Dt("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+Dt("up")+(be.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+Dt("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',Xu=[],Sc=0,wc=0,ku="",ao=0,qu=0,Ic=5,Yu=0,Ru=!1,Iu=()=>new Promise(n=>requestAnimationFrame(n));async function Qx(){if(!Gu())return;Sound.scene("race"),Sound.fx("go");let n=++Ka;if(nt="loading",or(),Ei="",bs.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+ar(tt)+'</h2><div class="sub">'+Qa(tt)+"\u3000 /\u3000"+ia[tt.route][2].toFixed(2)+" km</div></div>",await Iu(),await Iu(),Ka===n)try{if(Ti=Es(tt.route,tt.reverse),ot=uo(Ti,tt),cn.setup(Ti,tt,ot),await cn.texturesReady(),Ka!==n||(cn.race(ot,0,be.cam,be.cam===1&&be.mirror,3),await Iu(),Ka!==n))return;Xu=[],Sc=wc=0,ku="",bc=be.times[so(tt)],Uu=1,Nu=Rc=tr=Fu=0,Ic=5,Yu=0,qu=performance.now()+3210,ao=performance.now(),nr=-3.21,Ss("race",Fp()),Dc(),document.hidden&&Ki()}catch(e){console.error(e),qn(),Wu("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function Ki(){nt==="race"&&(nt="pause",or(),Sound.scene("pause"),bs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+Sn(ot.time)+"</span></h2><p>"+Yx(tt)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+oi("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],be.auto)+'<div class="op">'+_t("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+_t("retry","\u91CD\u65B0\u958B\u59CB","flat")+_t("resume","\u7E7C\u7E8C"+Dt("play"),"primary")+"</div></section></div>")}function Zu(){nt==="pause"&&(bs.innerHTML="",nt="race",or(),Sound.scene("race"),ao=performance.now(),qu=ao+Math.max(0,-nr)*1e3,zu.innerHTML=Fp(),Ic=6,Dc())}function Op(){if(Ka++,ot=null,Ti=null,Sound.scene(qe==="story"?"story":"menu"),qe==="test"){qe=Vu,oo();return}if(qe==="league"){ro();return}qn()}function Bp(){be.cam=(be.cam+1)%3,sr(),Yu=ot.time+1.45,Dc()}function kp(){let n=Array.from(rr.values()),e=(o,l,c)=>!!(n.includes(o)||$i.has(l)||$i.has(c)),t=e("left","ArrowLeft","KeyA"),i=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=$i.has("ArrowDown")||$i.has("KeyS")?1:no.brake,a=r?0:be.auto||$i.has("ArrowUp")||$i.has("KeyW")?1:no.throttle;for(let[o,l]of[["left",t],["right",i],["hand",s]])xt(o).classList.toggle("on",l);return xt("pedal").className=r?"brake":a?"gas":"",{steer:Number(i)-Number(t),throttle:a,brake:r,hand:s}}function e_(){let n=xt("map").getContext("2d"),e=Ti.points,t=ot.p,i=e[Math.floor(t.s/2)],s=i.dir;n.clearRect(0,0,240,280),n.save(),n.translate(120,221),n.rotate(-s);let r=n.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),n.beginPath();for(let a=Math.max(0,Math.floor(t.s/2)-18);a<Math.min(e.length,t.s/2+125);a+=2)n.lineTo((e[a].x-i.x)*1.22,(e[a].z-i.z)*1.22);if(n.lineCap="round",n.lineJoin="round",n.lineWidth=13,n.strokeStyle="#0005",n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.stroke(),ot.bot&&Math.abs(ot.bot.s-t.s)<180){let a=e[Math.floor(ot.bot.s/2)];n.beginPath(),n.arc((a.x-i.x)*1.22+ot.bot.x,(a.z-i.z)*1.22,8,0,7),n.fillStyle="#ffc160",n.fill()}n.restore(),n.translate(120+t.x,221),n.rotate(t.yaw),n.beginPath(),n.moveTo(0,-19),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fillStyle="#fe2924",n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.setTransform(1,0,0,1,0,0)}function t_(){let n=ot.p,e=Math.floor(n.s/2),t=Ti.points,i=0,s=0;for(let c=e;c<Math.min(e+57,t.length);c++){let u=t[c].k;if(i&&u*i<=0)break;Math.abs(u)>.0048&&(i||(s=(c-e)*2),Math.abs(u)>Math.abs(i)&&(i=u))}let r=ef(i,tt.rain,tt.car,tt.tune),a=i&&n.speed>r+2&&s<Math.max(14,(n.speed*n.speed-r*r)/(25.92*n.spec.brakes*.83)+19),o=xt("turnHint");o.className=a?"warn":"";let l=i?Dt(i>0?"bendR":"bendL")+(a?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";o._markup!==l&&(o.innerHTML=l,o._markup=l)}function Dc(){let{p:n,bot:e,time:t}=ot;if(xt("timer").textContent=Sn(t),xt("speed").textContent=Math.round(n.speed),xt("gear").textContent="D"+n.gear,xt("rpm").style.width=Qr(n.rpm/80,0,100)+"%",xt("loc").textContent=ar(tt)+"\u3000"+((Ti.length-n.s)/1e3).toFixed(2)+" km",xt("progress").style.width=100*n.s/Ti.length+"%",xt("hit").style.opacity=Qr(n.impact*3,0,1),xt("mirror").className=be.cam===1&&be.mirror?"mirror":"",e){let s=n.s-e.s;Math.abs(s)<.5&&(s=0),xt("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let i=Math.ceil(-nr);for(i!==Ic&&(Ic=i,xt("count").innerHTML=i>3||i<0?"":"<span>"+(i||"GO")+"</span>",i>=0&&i<=3&&Sound.fx(i?"tick":"start"));n.s>=Ti.length*(tr+1)/3&&tr<2;){let s=Ti.length*(tr+1)/3,r=wc+(t-wc)*Qr((s-Sc)/Math.max(1e-5,n.s-Sc),0,1),a=be.sectors[so(tt)]?.[tr],o=a==null?null:r-a;Xu.push(r),tr++,Fu=t+2.5,ku="\u7B2C "+tr+" \u6BB5\u3000"+Sn(r)+(o==null?"":"\u3000"+(o>0?"+":"")+o.toFixed(2)+" s"),xt("split").style.color=o==null?"white":o<=0?"#7effd6":"#ffd491"}wc=t,Sc=n.s,Fu>t?xt("split").textContent=ku:xt("split").textContent=Yu>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2"][be.cam]:t>1.15&&t<7.4&&n.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",e_(),t_()}function n_(){let n=ot.p,e=ot.bot,t=ot.time;if(Cc=ot.won?0:1,Ru=bc==null||t<bc,qe==="test"){let l=Ap(tt,Xt.slots[tt.car]);Lu.set(l,Math.min(t,Lu.get(l)??1/0))}if(Ru&&qe!=="test"&&(be.times[so(tt)]=t,be.sectors[so(tt)]=Xu.slice()),qe!=="test"&&(be.plays++,e&&ot.won&&be.wins++),qe==="league"){let l=(ot.won?1:0)|(t<=tt.limit?2:0)|(n.hit===0?4:0),c=Ai(be,wn);Mc=l&~c,be.badges[wn]=c|l}if(qe==="story"){let l=be.clears[Tt];be.clears[Tt]={time:Math.min(t,l?.time??1/0),won:ot.won},be.ch=Qr(Math.max(be.ch,Tt+1),0,6)}sr(),or(),nt="finish",Sound.scene("finish"),Sound.fx(ot.won?"win":"loss");let i=(l,c)=>"<span>"+l+"<b>"+c+"</b></span>",s=Lp(tt).findIndex(l=>t<=l),r=qe==="story"&&Tt===6,a=qe==="test"?"\u8A66\u8ECA\u5B8C\u6210":qe==="league"?ot.won?"\u64CA\u6557"+tt.name:"\u6311\u6230\u672A\u6210":r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?ot.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":qe==="clock"&&s>=0?Pp[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",o=qe==="test"?_t("exit","\u8FD4\u56DE\u8ECA\u623F"+_s,"primary"):qe==="league"?_t("exit","\u8ECA\u624B\u6311\u6230"+_s,"primary"):qe==="story"?_t("post","\u7E7C\u7E8C\u5287\u60C5"+_s,"primary"):_t("exit","\u9078\u64C7\u8CFD\u9053"+_s,"primary");zu.innerHTML='<div class="veil menuBg"></div>'+Lc("\u8CFD\u4E8B\u7D50\u679C","RESULTS",qe==="test"?"":Ms("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+na(qe==="test"?"TEST DRIVE":qe==="league"?"RIVALS\u3000/\u3000"+(wn+1):Ru?"PERSONAL BEST":"FINISH")+"<h1>"+a+'</h1><div class="num">'+Sn(t)+"</div>"+(qe==="clock"?Dp(tt,t):qe==="league"?'<div class="resultsStars">'+qc(Ai(be,wn))+" <span>"+(Mc&1?"\u5DF2\u89E3\u9396 "+Qt[tt.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F":Mc?"\u65B0\u589E "+Yc(Mc)+" \u661F":"\u7D2F\u7A4D\u9032\u5EA6")+"</span></div>":qe==="test"?'<div class="practiceNote">\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000'+Cp(tt)+"</div>":"")+'<div class="op">'+(qe==="test"?_t("retry","\u91CD\u8A66","flat")+_t("swapTrial","\u8A66\u8DD1 "+(Xt.slots[tt.car]?"A":"B"),"flat"):_t("retry","\u518D\u8DD1\u4E00\u6B21","flat"))+o+'</div></div><div class="stats"><h3>'+ar(tt)+"</h3>"+(r?i("\u963F\u7FD4",Sn(t))+i("\u963F\u5A77",Sn(ot.otherTime()))+i("\u5FB7\u8A18\u5408\u8A08",Sp(Math.floor(t*1e3)+Math.floor(ot.otherTime()*1e3))):i("\u5EA7\u99D5",Qt[tt.car][0])+(qe==="test"?i("\u65B9\u6848",As(Xt)):i("\u5148\u524D\u6700\u4F73",Sn(bc)))+(e?i("\u5C0D\u624B\u6642\u9593",Sn(ot.otherTime())):""))+i("\u6700\u9AD8\u8ECA\u901F",Math.round(Rc)+" km/h")+i("\u78B0\u649E\u6B21\u6578",n.hit)+"</div></section>"}function bp(n,e){if(xs.clearRect(0,0,li,Yn),!e&&nt!=="home")return;let t=e?ot.p.speed:0;if(!(e&&!tt.rain)){xs.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",xs.lineWidth=Math.max(.65,Du*.075),xs.beginPath();for(let i=0;i<(e?156:90);i++){let s=i*.48747%1,r=i*.614087%1,a=(r+n*(45e-5+s*45e-5))%1,o=(i*.72743+(1-a)*.077)%1,l=Yn*(.006+s*.022);xs.moveTo(o*li,a*Yn),xs.lineTo(o*li-l*.15+(o-.5)*t*.11,a*Yn+l+(a-.43)*t*.094)}xs.stroke()}}function zp(n){requestAnimationFrame(zp);let e=Math.max(1e-4,Math.min(.095,(n-ao)*.001));if(ao=n,nt==="home"){Ei||bp(n,!1);return}if(nt==="dialogue"){eo?.tick(e,n);return}if(nt==="garage"){Ec!==nn&&(cn.showroom(nn),Ec=nn);return}if(nt!=="race")return;let t=kp();nr<0?nr=Math.min(0,(n-qu)*.001):(nr+=e,ot.step(e,t));let{p:i,bot:s}=ot;Rc=Math.max(Rc,i.speed),Uu!==i.gear&&(Uu=i.gear,Sound.fx("shift")),i.hit!==Nu&&(Nu=i.hit,Sound.fx("hit")),Sound.drive({speed:i.speed,rpm:i.rpm,throttle:t.throttle,brake:i.brake,slip:i.slip,rain:tt.rain,rival:s&&!s.finishTime?s.s-i.s:null}),cn.race(ot,e,be.cam,be.cam===1&&be.mirror,Math.max(0,-nr)),Dc(),bp(n,!0),ot.done&&n_()}function Pc(){if(Ei)return Np(),!0;switch(nt){case"home":return!1;case"garage":Ou==="brief"?qn():Ou==="league"?ro():ir();break;case"league":ir();break;case"selector":case"end":ir();break;case"dialogue":eo?.back();break;case"brief":qe==="story"?io():qe==="test"?(qe=Vu,oo()):qe==="league"?ro():ir();break;case"loading":case"finish":Op();break;case"race":Ki();break;case"pause":Zu();break}return!0}window.nightPassBack=Pc;window.nightPassPause=Ki;function Vp(n){if(Sound.unlock(),["chapter","post","watch"].includes(n)&&vc(!be.muted),n!=="audio"&&Sound.fx("tap"),nt==="garage"&&jx(n))return;let e=/^([a-z]+)(\d+)$/.exec(n);if(e){let t=e[1],i=+e[2];if(t==="ch"){i>be.ch?Wu("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(Tt=i,io());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(be.muted=!!i,Sound.mute(be.muted),vc(!be.muted)):t==="quality"||t==="cam"?(be[t]=i,Hu()):be[t]=!!i,sr(),nt==="pause"?(nt="race",Ki()):Mp();return}if(t==="event"){wn=i,ro();return}let s=qe==="test"?Ac:Rp;qe==="test"&&t==="rain"&&(Xt.rain=!!i),t==="level"?s.ai=i+1:t==="route"?s.route=i:s[t==="rev"?"reverse":t]=!!i,qn();return}switch(n){case"home":ir();break;case"back":Pc();break;case"story":Tt=be.ch,io();break;case"chapter":bn=!1,ja();break;case"watch":bn=!0,Ep={...be.choices},Cc=2,ja();break;case"post":bn=!1,ja("post");break;case"league":wn=Math.max(0,In.findIndex((t,i)=>!(Ai(be,i)&1))),ro();break;case"challenge":qe="league",qn();break;case"own":Tc=!Tc,qn();break;case"duel":case"clock":qe=n,qn();break;case"brief":bn=!1,qn();break;case"swapTrial":nt==="finish"&&qe==="test"&&(Xt.slots[tt.car]^=1,qn());break;case"garage":if(nt==="brief"||nt==="league"){let t=nt==="brief"?tt:In[wn];for(let i of["route","day","reverse","rain"])Ac[i]=t[i]}Ou=nt,nn=-.97,Xt=Wc(be),Xt.rain=nt==="brief"?tt.rain:nt==="league"?In[wn].rain:!1,oo();break;case"equip":Xc(be,Xt),sr(),Pc();break;case"settings":Mp();break;case"close":Np();break;case"audio":be.muted=!be.muted,sr(),Sound.mute(be.muted),vc(!be.muted),document.querySelector("[data-a=audio]").innerHTML=Dt(be.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"start":case"retry":Qx();break;case"pause":Ki();break;case"resume":Zu();break;case"exit":Op();break;case"camera":Bp();break}}document.addEventListener("click",n=>{let e=n.target.closest("button[data-a]");e&&(!Ei||bs.contains(e))&&nt!=="loading"&&Vp(e.dataset.a)});var Hp=n=>to?[n.clientY,Yn-n.clientX]:[n.clientX,n.clientY];function Gp(n){let e=xt("pedal").getBoundingClientRect(),t=to?(e.right-n.clientX)/e.width:(n.clientY-e.top)/e.height;no={throttle:t<.47?Qr((.49-t)*4.8,.52,1):0,brake:t>.53?Qr((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",n=>{Sound.unlock();let e=n.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||Ei)){if(e.id==="spin"&&nt==="garage"){ys={id:n.pointerId,x:Hp(n)[0],angle:nn},e.setPointerCapture(n.pointerId);return}nt==="race"&&(n.preventDefault(),e.setPointerCapture(n.pointerId),e.id==="pedal"?(ea=n.pointerId,Gp(n)):rr.set(n.pointerId,e.id))}});document.addEventListener("pointermove",n=>{if(ys&&n.pointerId===ys.id){nn=ys.angle+(Hp(n)[0]-ys.x)*6/li;return}if(nt==="race"&&(n.pointerId===ea&&Gp(n),["left","right"].includes(rr.get(n.pointerId)))){let e=xt("left").parentElement.getBoundingClientRect();rr.set(n.pointerId,(to?n.clientY<(e.top+e.bottom)/2:n.clientX<(e.left+e.right)/2)?"left":"right")}});function i_(n){let e=rr.has(n.pointerId)||ea===n.pointerId;rr.delete(n.pointerId),ea===n.pointerId&&(no={throttle:0,brake:0},ea=null),ys?.id===n.pointerId&&(ys=null),e&&nt==="race"&&kp()}for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,i_);document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){n.preventDefault(),Pc();return}if(nt==="garage"&&!Ei&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(["ArrowLeft","ArrowRight"].includes(n.code)){n.preventDefault(),nn+=(n.code==="ArrowRight"?1:-1)*Math.PI/12;return}if(Xt.tab===3&&document.activeElement?.tagName!=="INPUT"){let e=n.key.toUpperCase();if(/^[A-Z0-9]$/.test(e)||e==="BACKSPACE"||e===" "){n.preventDefault(),Vp(e==="BACKSPACE"?"eraseOne":e===" "?"plateSpace":"letter"+e);return}}}if(Sound.unlock(),n.code==="KeyP"&&["race","pause"].includes(nt)){nt==="pause"?Zu():Ki();return}nt==="race"&&(n.code==="KeyC"&&Bp(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(n.code)&&(n.preventDefault(),$i.add(n.code)))}});document.addEventListener("keyup",n=>$i.delete(n.code));addEventListener("blur",()=>{or(),Ki()});document.addEventListener("visibilitychange",()=>{document.hidden&&(or(),Ki())});xt("view").addEventListener("webglcontextlost",n=>{n.preventDefault(),Ki()});ir();requestAnimationFrame(zp);})();
