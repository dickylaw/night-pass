const ART={"classics":"./assets/classics.webp?v=8.0","compare":"./assets/compare.webp?v=8.0","frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","model0":"./assets/model0.webp?v=8.0","model1":"./assets/model1.webp?v=8.0","model2":"./assets/model2.webp?v=8.0","model3":"./assets/model3.webp?v=8.0","model4":"./assets/model4.webp?v=8.0","model5":"./assets/model5.webp?v=8.0","model6":"./assets/model6.webp?v=8.0","model7":"./assets/model7.webp?v=8.0","model8":"./assets/model8.webp?v=8.0","model9":"./assets/model9.webp?v=8.0","race":"./assets/race.ttf","rival0":"./assets/rival0.webp?v=8.0","rival1":"./assets/rival1.webp?v=8.0","rival2":"./assets/rival2.webp?v=8.0","rival3":"./assets/rival3.webp?v=8.0","rival4":"./assets/rival4.webp?v=8.0","rival5":"./assets/rival5.webp?v=8.0","rival6":"./assets/rival6.webp?v=8.0","rival7":"./assets/rival7.webp?v=8.0","rival8":"./assets/rival8.webp?v=8.0","rival9":"./assets/rival9.webp?v=8.0","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp","workshop":"./assets/workshop.webp"};
(()=>{var{sin:R1,cos:P1,floor:Gu,min:Hu,max:Dc,abs:ul}=Math,Vu=new Path2D("M0-17 12 12 0 7-12 12Z");function E1(n,e,t=0){let i=Dc(0,Hu(n.length-2,Gu(.5*e))),s=.5*e-i,r=n[i],o=n[i+1],a=r.dir+s*(o.dir-r.dir);return{x:r.x+s*(o.x-r.x)+P1(a)*t,z:r.z+s*(o.z-r.z)+R1(a)*t,t:a}}var C1=new WeakMap;function wg(n){let e=C1.get(n);if(!e){let t=n.createLinearGradient(120,0,120,280);t.addColorStop(0,"#dce9f472"),t.addColorStop(.51,"#f5fbff"),t.addColorStop(.772,"#f8fdff"),t.addColorStop(.78,"#ffffff76"),t.addColorStop(1,"#b6c4cb1a");let i=n.createRadialGradient(120,209,8,120,209,33);i.addColorStop(0,"#ff44268a"),i.addColorStop(1,"#ff361000");let s=n.createLinearGradient(0,-17,0,12);s.addColorStop(0,"#ffa157"),s.addColorStop(.64,"#ff3620"),s.addColorStop(1,"#fd120d"),e={road:t,arrow:s,halo:i},C1.set(n,e)}return e}function I1(n,e,t){let i=n.getContext("2d"),{p:s,bot:r}=t,o=e.points;i.save(),i.clearRect(0,0,n.width,n.height),i.scale(n.width/240,n.height/280);let{road:a,arrow:l,halo:c}=wg(i),u=s.s,f=E1(o,u),p=P1(f.t),m=R1(f.t),g=T=>(T.x-f.x)*p+(T.z-f.z)*m,y=T=>(T.z-f.z)*p-(T.x-f.x)*m,d=Hu(e.length,u+235),h=Dc(0,Gu((u-52)/2)),b=Hu(Gu(d/2),o.length-1),_=T=>120+1.34*T/(1+.0073*ul(T)),x=T=>209+1.3*T/(1+.00185*ul(T)),L=(T,M)=>{i.lineWidth=T,i.strokeStyle=M,i.stroke()};i.lineJoin="round",i.lineCap="round",i.beginPath();for(let T=h-h%2;T<=b;T+=2){let M=o[T];i.lineTo(_(g(M)),x(y(M)))}i.lineTo(_(g(o[b])),x(y(o[b]))),L(18,"#06111e91"),L(10,a),i.lineCap="butt";for(let T=h+4-h%4;T<=b-2;T+=4){let M=o[T];if(ul(M.k)<.012||T*2-u>170||T*2<u+7)continue;let A=o[T+2],w=_(g(M)),I=x(y(M)),E=_(g(A)),S=x(y(A)),U=(M.k>0?-1:1)*8/Dc(.01,Math.hypot(S-I,E-w)),V=(I-S)*U,Y=(E-w)*U;i.beginPath(),i.moveTo(w+V,I+Y),i.lineTo(E+V,S+Y),L(4,"#ff6f44")}if(e.length-u<215){let T=o[o.length-1];i.save(),i.translate(_(g(T)),x(y(T))),i.rotate(T.dir-f.t),i.fillStyle="#04111e",i.fillRect(-19,-7,38,14),i.fillStyle="white";for(let M=0;M<6;M++)i.fillRect(M*6-18,M%2*6-6,6,6);i.restore()}if(i.fillStyle=c,i.fillRect(64,161,112,103),r&&ul(r.s-u)<180){let T=E1(o,r.s,r.x),M=_(g(T)),A=x(y(T));if(A<=272&&A>=7){let w=M-120-1.34*s.x,I=A-209,E=24.5,S=Math.sqrt(Dc(0,E*E-I*I)),U=r.x>=s.x?1:-1,V=ul(w)<S?120+1.34*s.x+U*S:M;i.beginPath(),i.arc(V,A,9,0,7),L(5,"#16232f"),i.fillStyle="#ffca56",i.fill()}}i.translate(120+1.34*s.x,209),i.rotate(s.yaw),i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#061322aa",i.stroke(Vu),i.fillStyle=l,i.fill(Vu),i.lineWidth=2.7,i.strokeStyle="#fff",i.stroke(Vu),i.restore()}var Ko=[{name:"\u539F\u88DD",accent:12830668},{name:"\u6731\u7D05",accent:16730943,trim:10688806,seat:3481383,dash:3743527,dial:16750971},{name:"\u51B0\u85CD",accent:6608639,trim:1990811,seat:1650246,dash:1848395,dial:8448767},{name:"\u7425\u73C0",accent:16237953,trim:11429943,seat:6832687,dash:4797741,dial:16764281},{name:"\u677E\u7DA0",accent:5369024,trim:1275233,seat:1259572,dash:1651248,dial:7929802},{name:"\u9226\u7070",accent:14147295,trim:6449521,seat:2633012,dash:2303536,dial:14938879}],br=n=>n?.trim?Ko[n.trim]:void 0;var qn=(n,e,t)=>Math.max(e,Math.min(t,n)),Mi=n=>qn(n,0,1),Qo=(n,e,t)=>n+(e-n)*t,Si=n=>(1-Math.cos(Math.PI*Mi(n)))*.5,Mr=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),{abs:An,min:Dn,max:Pn,sign:ml,sin:Yu,cos:D1,sqrt:Sr,PI:Tg}=Math,Li=2,L1=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]},{length:3200,bends:[[46,148,-52],[164,286,48],[302,396,-22],[414,520,73],[552,682,-76],[702,792,-7],[806,912,-63],[936,1050,60],[1076,1166,-14],[1186,1296,78],[1310,1446,-75],[1476,1600,4],[1740,1842,-54],[1860,1948,34],[1962,2050,-22],[2076,2166,76],[2186,2312,-78],[2344,2476,74],[2496,2616,-70],[2654,2794,76],[2822,2926,-23],[2956,3032,36],[3048,3140,0]],profile:[[0,-2,5.35],[170,-6.2,4.55],[364,-5.8,4.4],[604,-9,4.35],[876,-7,4.55],[1090,-5.7,4.4],[1360,-8.9,4.4],[1590,-2.3,5.05],[1760,-3.4,4.9],[1960,-6.8,4.45],[2120,-8.5,4.3],[2360,-6,4.4],[2530,-7.4,4.35],[2720,-8.8,4.45],[2930,-4.7,4.5],[3200,-1.6,5.4]]},{length:3800,bends:[[74,218,24],[286,490,-40],[534,722,52],[746,870,-26],[922,1050,45],[1068,1214,-70],[1252,1384,6],[1450,1652,-36],[1730,1932,46],[1962,2100,-24],[2120,2228,66],[2254,2396,-64],[2428,2554,17],[2592,2754,-49],[2836,3004,8],[3260,3376,75],[3394,3516,-61],[3534,3650,35],[3670,3750,0]],profile:[[0,-.5,5.5],[344,-2.7,5],[632,1.4,5.15],[856,4.2,4.8],[1110,1.7,4.5],[1310,-3.6,4.7],[1630,-1.1,5.15],[1920,2.8,5],[2100,4.4,4.75],[2280,-1.6,4.45],[2560,-4.2,4.8],[2760,1.3,4.95],[3020,.8,5.2],[3240,-2,5.15],[3454,-2.3,4.5],[3620,1.7,4.65],[3800,-.8,5.45]]}];function wr(n=0,e=!1){let{length:t,bends:i,profile:s}=L1[n]||L1[0],r=0,o=new Float64Array(t/Li+1);for(let[g,y,d]of i){let h=Li*Math.round((y-g)*.205/Li),b=(d-r)*Tg/(180*(y-g-h));for(let _=g;_<y;_+=Li)o[_/Li]=b*Si(Dn(_-g,y-_)/h);r=d}let a=0,l=0,c=0,u=0,f=0,p=0,m=[];for(let g=0;g<o.length;g++){let y=e?o.length-1-g:g,d=y*Li,h=e?-o[y]:o[y],b=1;for(;s[b][0]<d;)b++;let _=s[b-1],x=s[b],L=Si((d-_[0])/(x[0]-_[0])),T=Qo(_[1],x[1],L)*(e?-.01:.01),M=Qo(_[2],x[2],L);if(g){let A=(h+f)*Li*.5,w=(T+p)*.5,I=Li/Sr(1+w*w);a+=Yu(u+A*.5)*I,c-=D1(u+A*.5)*I,l+=w*I,u+=A}m.push({x:a,y:l,z:c,w:M,k:h}),f=h,p=T}return{length:t,points:m}}var Uc=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95},{top:145,power:5.6,grip:11.36,agility:1.23},{top:181,power:5.47,grip:9.93,agility:.9},{top:149,power:5.49,grip:11.09,agility:1.15},{top:179,power:5.36,grip:10.23,agility:1.01},{top:159,power:5.86,grip:10.49,agility:.97},{top:153,power:5.18,grip:11.43,agility:1.18},{top:157,power:5.59,grip:11.02,agility:1.08}];function Ag(n){let e=t=>t===2?2:t===1?1:0;return{engine:e(n?.engine),tyres:e(n?.tyres),gears:e(n?.gears),brakes:e(n?.brakes)}}function ea(n,e,t){let i=Uc[n]||Uc[0],{engine:s,tyres:r,gears:o,brakes:a}=Ag(e),l=[1,.89,1.1][o],c=(t?[1,.89,1.16]:[1,1.105,.95])[r],u=(t?[1,.94,1.08]:[1,1.04,.97])[r],f=(t?[1,1.1,1.04]:[1,1.095,1.19])[a],p=n===7&&t;return{top:i.top/3.6*(t?.975:1)*l*[1,1.01,1.075][s],power:i.power*(e===2?1.115:1)*(t&&!p?.965:1)*[1,1.092,1.17][s]*[1,1.145,.9][o],grip:i.grip*(e===1?1.095:1)*(p?.873:t?.79:1)*c,agility:i.agility*(e===1?1.045:1)*(t?.944:1)*u,brakes:(t?9.5:11.5)*f*Sr(c),ratio:l,engine:s,compact:n===3,mid:n===4?.36:n===3?-.065:0,model:Number.isInteger(n)&&Uc[n]?n:0}}function Zu(n=0,e=0,t=!1){let{top:i,power:s,grip:r,brakes:o,agility:a}=ea(n,e,t);return{top:i*3.6,power:s,grip:r,brakes:o,agility:a}}function U1(n,e=!1,t=0,i=0){let s=ea(t,i,e);return Math.round(3.6*Dn(s.top,Sr(s.grip*.91/Pn(1e-5,An(n)))))}function kc(n,e){let t=qn(e/Li,0,n.points.length-1),i=Dn(t|0,n.points.length-2),s=n.points[i],r=n.points[i+1];return{k:Qo(s.k,r.k,t-i),w:Qo(s.w,r.w,t-i),grade:(r.y-s.y)/Li}}function Nc(n,e){return{x:n,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0,boost:0}}var Eg=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16},{limit:205,grip:.949,power:1,brake:10.6,delay:.065,apex:1.24}];function Wu(n,e,t,i){let s=Eg[t],r=e.spec,o=n.points,a=o.length,l=new Float32Array(a),c=new Float32Array(a),u=s.brake*(i?.82:1),f=Dn(s.limit/3.6,r.top);for(let p=a-1;p>=0;p--){let m=o[p],g=An(m.k),y=Sr(r.grip*s.grip/Pn(1e-5,g)),d=p===a-1?f:Sr(l[p+1]**2+2*Li*u);l[p]=Dn(f,y,d);let h=qn(m.k*82,-1,1),b=qn(o[Dn(a-1,p+26)].k*82,-1,1);c[p]=(h*1.12-b*.82)*s.apex}return{pace:s,speeds:l,lines:c,side:1}}function Fc(n,e){let t=qn(e/Li,0,n.length-1),i=Dn(t|0,n.length-2);return Qo(n[i],n[i+1],t-i)}function qu(n,e,t,i,s){let{pace:r,speeds:o,lines:a}=n,{v:l,s:c,x:u}=e,f=t?t.s-c:1/0,p=Fc(o,c+1.8+l*.11),m=Fc(a,c+l*.32+1)+Yu(c*.023)*.12,g=t?Pn(17,(l-t.v)*2+10):0;if(f>g||f<-12)n.side=0;else{(!n.side||f>6&&t.x*n.side>1.2)&&(n.side=An(t.x)>.6?-ml(t.x):ml(u-t.x)||1),An(f)<4.6&&An(u-t.x)>1.65&&(n.side=ml(u-t.x));let L=1-Si((An(f)-6)/((f>0?g:12)-6)),T=n.side*Pn(1.93,t.x*n.side+2.38);m=Qo(m,T,L)}m=qn(m,1.57-i.w,i.w-1.57);let y=m-u,d=i.k*l*l/e.spec.grip,h=qn(d+y*.51-e.lateral*.055,-1,1),b=p-l,_=qn(.64+b*.7,0,1)*r.power,x=qn(-b*.57,0,1);return f>0&&f<9&&An(u-t.x)<2.1&&l>t.v+.5&&(_=0,x=Pn(x,Mi((l-t.v)*.3-(f-4.5)*.1))),{steer:h,throttle:s<r.delay?0:_,brake:x,hand:!1}}function Cg(n,e,t){let{model:i,engine:s}=n.spec;if(i===6||i===7){let o=i===6,a=s===2,l=s===1,c=n.rpm,u=o?.55*Si((c-2050)/1700)+.45*Si((c-4090)/1700):Si((c-1950)/2400),f=l?10:a?3.8:6.3;n.boost=Mr(n.boost,u*e,e>.5?f:6,t);let p=l?.046:a?.22:.116,m=1-p+p*n.boost;return o?m*(1+.36*n.boost*Si((n.v-10)/13)):m*(1+.23*(1-Si((n.v-5)/14)))}s===2&&(n.boost=Mr(n.boost,e*Si((n.v-7)/15),e>.5?3.9:5.2,t));let r=s===2?.74+.26*n.boost:1;return i===9?r*(.882+.214*Si((n.rpm-5250)/1050)):r}function dl(n,e,t,i,s,r,o){let a=n.spec,l=a.model,c=qn(+e.steer||0,-1,1),u=Mi(+e.brake||0),f=Mi(+e.throttle||0)*(1-u);n.throttle=f,n.steer=Mr(n.steer,c,a.agility*(o?13:c===0?12:9.4),i),n.hand=Mr(n.hand,e.hand?Mi((n.v-3)*.18):0,e.hand?9:5,i),n.brake=Pn(u,n.hand*.95),n.shift=Pn(0,n.shift-i),n.impact=Pn(0,n.impact-i);let p=n.v/a.top,m=Cg(n,f,i),g=a.power*f*(n.shift>0?.56:1)*m,y=a.mid&&Si((p-.22)/.39)*(1-Si((p-.76)/.24)),d=g*(1-.47*p-.36*p**2)*(1+a.mid*y),h=.26+.69*p**2+(1-f)*.74,b=a.brakes*u+n.hand*4.4,_=-t.grade*8.25,x=t.k*n.v*n.v/a.grip,L=Dn(An(x)**2,4)*.5,T=An(n.steer)*.27+Pn(0,An(x)-1)*2.4,M=d-h-b+_-L-T;n.v=qn(n.v+M*i,0,a.top*1.016);let A=Mi(n.v/8),w=1+n.hand*.12*An(n.steer),I=x/w,E=An(I),S=ml(I),U=n.steer*S,V=n.steer-I,Y=0,F=0;if(l>=5&&U>0){let B=Si((E-.22)/.72)*U,se=B*Si((f-.28)/.72)*(n.shift>0?.56:1);if(l===5||l===6){let ne=l===5?.125:.031+.045*n.boost;F=S*se*ne*(s?1.16:1),Y=An(F)*2.7,V+=F*.81}else if(l===9){let ne=se*(s?.158:.132);V-=S*ne,F=-S*ne*.27,Y=ne*.65}else l===8&&(F=S*B*.035)}if(r){let B=Dn(.46,E*.51)*S;V+=B*(1-Pn(0,U));let se=Mi(An(t.k)*126)*Mi((n.v-7)/9);if(U>0&&V*S>0){let ie=Mi((n.x*S+2.7)/5.25);V*=1-se*(.39+.54*ie)}let ne=Mi((An(n.x)-(t.w-2.25))/1.15);V*n.x>0&&E<1&&(V*=1-ne*.62)}E>1&&(V-=S*(E-1)*.68);let G=a.agility*(o?7.8:6.35)*(1-n.hand*.39)*(l===8?1.32:1),D=Dn(n.v*.31,4.25+n.v*.041)*a.agility,H=qn(V,-1.48,1.48)*D;n.lateral=Mr(n.lateral,H,G,i),n.lateral=qn(n.lateral,-n.v*.36,n.v*.36),n.x+=n.lateral*i;let K=l>=5?Pn(0,(E-.86)*1.4):(E-.86)*1.4;n.slip=Mr(n.slip,Mi(K+n.hand*.8+u*.08+Y)*A,9,i);let te=n.hand*.3*n.steer,Ae=Math.atan2(n.lateral,Pn(6,n.v))*(1-.71*n.slip)+A*n.steer*(.048+.09*n.slip)+te+F;n.yaw=Mr(n.yaw,qn(Ae,-.53,.53),l===8?19:11,i);let oe=Sr(Pn(0,n.v*n.v-n.lateral*n.lateral));n.distance=i*oe/(1-n.x*t.k),n.s+=n.distance,Lg(n,t,i)}function pl(n){n.impact<=0&&(n.hit++,n.impact=.72)}var Rg=[0,0,0,.235,0,0,.066,0,.191,.17],Pg=[0,0,0,.335,0,0,.117,0,.24,.33],Ig=[2.19,2.19,2.19,1.96,2.19,2.19,2.12,2.19,2,2.01];function Xu(n,e){return e.w-(.96*D1(n.yaw)+Ig[n.spec.model]*An(Yu(n.yaw)))}function Lg(n,e,t){let i=Xu(n,e),s=ml(n.x);if(An(n.x)<=i){An(n.x)<Dn(i-.25,e.w-1.65)&&(n.rail=0);return}if(n.rail!==s&&n.v>3){let r=Mi(An(n.lateral)*.2);pl(n),n.v*=1-(.24+.34*r),n.lateral=-s*Dn(1.5,n.v*.18)}else n.lateral=s*Dn(0,n.lateral*s);n.rail=s,n.x=s*i,n.v=Pn(0,n.v-t*Pn(0,n.v-7)*1.12)}function Dg(n,e,t,i){let s=An(n.s-e.s),r=An(n.x-e.x),o=n.s<e.s?n:e,a=o===n?e:n,l=4.52-Rg[o.spec.model]-Pg[a.spec.model];if(s>=l||r>3.45)return;let c=An(n.yaw-e.yaw)*1.95+An(n.yaw+e.yaw)*.4*s,u=1.94+Dn(1.5,c);if(r>=u)return;if(l-s<u-r&&s>l-.82){let h=o,b=a,_=Pn(0,h.v-b.v);_>1.65&&(pl(h),pl(b)),h.v=Pn(0,Dn(h.v,b.v+_*.24-.15)),b.v=Dn(b.spec.top*1.016,b.v+_*.26),h.s=Pn(0,b.s-l);return}let f=n.x>e.x?n:e,p=f===n?e:n,m=Xu(f,f===n?t:i),g=Xu(p,p===n?t:i),y=qn((p.x+f.x)*.5,-g+u*.5,m-u*.5);p.x=y-u*.5,f.x=y+u*.5;let d=Pn(0,p.lateral-f.lateral);d>1.85&&(p.impact<=0&&(p.v*=.965),f.impact<=0&&(f.v*=.965),pl(p),pl(f)),p.lateral=Dn(p.lateral-d*.58,0),f.lateral=Pn(f.lateral+d*.58,0)}var Ug=[0,52,84,114,143,178],kg={5:[0,44,71,98,127,155],6:[0,56,91,124,156,185],7:[0,48,79,106,136,164],8:[0,50,78,106,134,160],9:[0,48,73,101,130,161]};function gl(n,e){n.speed=n.v*3.6;let t=n.spec.model,i=kg[t]||Ug,s=n.speed/n.spec.ratio,r=n.gear;n.shift<=0&&(r<5&&s>i[r]&&r++,r>1&&s<i[r-1]*.83&&r--,r!==n.gear&&(n.shift=t===6?.079:.115,n.gear=r));let o=925+n.throttle*1250,a=t===6?7890:t===9?7790:t===7?6960:7310,l=Pn(o,s/i[r]*a+n.throttle*310+n.hand*360);n.rpm=Mr(n.rpm,Dn(8250,l),t===6?32:16,e)}function zc(n,{car:e=0,tune:t=0,ai:i=0,rain:s=!1,assist:r=!0,rival:o}={}){let a=qn(i|0,0,4),l=Nc(a?-1.95:0,ea(e,t,s)),c=Number.isInteger(o)&&Uc[o]?o:e===1?0:1,f=a?Nc(1.95,ea(c,a===4?{engine:2,tyres:s?2:1,brakes:s?1:2}:a===3?1:0,s)):null,p=f?Wu(n,f,a,s):null,m={p:l,bot:f,time:0,done:!1,won:!1,step:b,otherTime:h},g=0,y=null;function d(_,x,L,T){return _+x*Mi((n.length-L)/Pn(1e-6,T-L))}function h(){if(!f||!m.done)return null;if(f.finishTime!==null)return f.finishTime;if(y!==null)return y;let _={...f,spec:{...f.spec}},x={...p},L=1/120,T=g;for(;_.s<n.length;){let M=_.s,A=kc(n,M),w=qu(x,_,null,A,T);if(dl(_,w,A,L,s,!1,!0),gl(_,L),_.s>=n.length)return y=d(T,L,M,_.s),y;T+=L}return null}function b(_,x={}){if(!(_>0)||!Number.isFinite(_)||m.done)return;let L=Math.ceil(_*120),T=_/L;for(let M=0;M<L&&!m.done;M++){let A=kc(n,l.s),w=l.s;if(f&&f.finishTime===null){let I=kc(n,f.s),E=f.s,S=qu(p,f,l,I,m.time);dl(f,S,I,T,s,!1,!0),dl(l,x,A,T,s,r,!1),Dg(l,f,A,I),gl(f,T),f.s>=n.length&&(f.finishTime=d(m.time,T,E,f.s),f.s=n.length)}else dl(l,x,A,T,s,r,!1);gl(l,T),l.s>=n.length?(l.finishTime=d(m.time,T,w,l.s),l.s=n.length,m.done=!0,m.won=!f||f.finishTime===null||l.finishTime<=f.finishTime,g=m.time+T,f&&f.finishTime>l.finishTime&&(y=f.finishTime,f.finishTime=null),m.time=l.finishTime):m.time+=T}}return m}function Ju(n,{car:e=0,tune:t=0,rain:i=!1,rival:s=5}={},r=0){let o=Nc(-1.3,ea(e,t,i)),a=Nc(.42,ea(s,0,i)),l=Wu(n,o,2,i),c=Wu(n,a,2,i),u=l.speeds,f=Dn(o.spec.grip,a.spec.grip)*.635;for(let d=u.length-1;d>=0;d--){let h=Sr(f/Pn(An(n.points[d].k),1e-4)),b=Sr((u[d+1]??31)**2+2*Li*(i?5.53:6.6));u[d]=Dn(i?29.5:32.2,h,b)}c.speeds=u;let p=(d,h)=>{d.s=h,d.v=Dn(22,Fc(u,h+2)*.89),d.gear=d.v*3.6>68?3:2;for(let b=0;b<15;b++)gl(d,1/60)};p(o,r),p(a,r+13.8);let m={p:o,bot:a,time:0,done:!1,step:y};function g(d,h,b,_){let x=kc(n,d.s),L=qu(h,d,null,x,m.time+1),T=Fc(u,d.s+2+d.v*.1),M=Dn(T*1.065,T+b)-d.v;L.throttle=qn(.56+M*.63,0,1),L.brake=Mi(-M*.52),dl(d,L,x,_,i,!1,!0),gl(d,_)}function y(d){if(!(d>0)||m.done)return;let h=Math.ceil(d*120),b=d/h;for(let _=0;_<h;_++){let x=a.s-o.s,L=x-13.8,T=qn(L*.63,-8,2);if(g(a,c,qn(-L*.45,-9,1.6),b),g(o,l,T,b),m.time+=b,o.s>=n.length){m.done=!0;break}}}return m}var sn=[["T24","\u7DCB\u7D05","\u5168\u80FD\u8DD1\u8ECA",14942473,"NP 0024","\u5E73\u8861\u51FA\u5F4E\u52A0\u901F\u8207\u9AD8\u901F\u7A69\u5B9A\u6027\u3002"],["T24 S","\u66DC\u9ED1","\u8F15\u91CF\u8DD1\u8ECA",2568002,"NP 0025","\u8F49\u5411\u76F4\u63A5\uFF0C\u9069\u5408\u9023\u7E8C\u5F4E\u3002"],["R32","\u6708\u767D","\u9AD8\u901F\u96D9\u9580",15724524,"NP 0032","\u4E2D\u5F8C\u6BB5\u6709\u529B\uFF0C\u9069\u5408\u9577\u76F4\u8DEF\u3002"],["K16","\u7425\u73C0","\u77ED\u8EF8\u6380\u80CC",15907109,"NP 0016","\u8ECA\u8EAB\u8F15\u5DE7\uFF0C\u6700\u64C5\u9577\u7A84\u5F4E\u3002"],["S30","\u6DF1\u85CD","\u9577\u9014 GT",2119621,"NP 0030","\u9577\u76F4\u8DEF\u5C3E\u901F\u9AD8\uFF0C\u5165\u5F4E\u8981\u65E9\u715E\u8ECA\u3002"],["H16","\u6696\u74F7\u767D","\u8DF3\u71C8\u659C\u80CC",16117211,"NP 0085","\u5F4E\u4E2D\u88DC\u6CB9\uFF0C\u8ECA\u5C3E\u6703\u9010\u6B65\u5E36\u51FA\u3002"],["V13","\u70C8\u6A59","\u96D9\u8F49\u5B50\u8DD1\u8ECA",16738334,"NP 0013","\u96D9\u6E26\u8F2A\u5206\u6BB5\u767C\u529B\uFF0C\u64C5\u9577\u9AD8\u901F\u8DEF\u6BB5\u3002"],["X20","\u9237\u85CD","\u56DB\u9A45\u623F\u8ECA",2510779,"NP 0207","\u8D77\u6B65\u5FEB\uFF0C\u6FD5\u5730\u51FA\u5F4E\u6642\u5C24\u5176\u7A69\u5B9A\u3002"],["M20","\u78A7\u7DA0","\u4E2D\u7F6E\u96D9\u5EA7",432011,"NP 0020","\u8F49\u5411\u53CD\u61C9\u5FEB\uFF0C\u5165\u5F4E\u8F15\u9EDE\u65B9\u5411\u3002"],["F18","\u9752\u6AB8","\u9AD8\u8F49\u6380\u80CC",10143282,"NP 0018","\u9AD8\u8F49\u6709\u529B\uFF0C\u51FA\u5F4E\u592A\u65E9\u8E29\u76E1\u6703\u63A8\u982D\u3002"]],ta=[["FR","3.0 L \u76F4\u516D"],["FR","3.0 L \u76F4\u516D"],["AWD","2.6 L \u76F4\u516D"],["FF","1.6 L \u76F4\u56DB"],["FR","3.0 L \u516D\u7F38"],["FR","1.6 L \u76F4\u56DB"],["FR","1.3 L \u96D9\u8F49\u5B50"],["AWD","2.0 L \u6E26\u8F2A"],["MR","2.0 L \u76F4\u56DB"],["FF","1.8 L \u76F4\u56DB"]],N1=n=>[0,2,6,7].includes(n),gi=[{name:"\u963F\u6D1B",alias:"\u534A\u5C71\u901F\u905E",quote:"\u300C\u4F60\u67B6\u8ECA\u5FEB\u904E\u6211\u3002\u53EF\u60DC\u5462\u5EA6\u5187\u4E5C\u76F4\u8DEF\u3002\u300D",route:3,reverse:!1,day:!1,rain:!1,ai:1,rival:3,limit:154,rivalLook:{paint:16757530,wrap:4,wing:1,kit:1,rims:3,plate:"LOK 16"}},{name:"\u6674\u59D0",alias:"\u77F3\u6FB3\u96E8\u71D5",quote:"\u300C\u5481\u5927\u96E8\uFF0C\u4F60\u4EF2\u7528\u55F0\u5957\u80CE\u5440\uFF1F\u300D",route:1,reverse:!0,day:!1,rain:!0,ai:2,rival:1,limit:139,rivalLook:{paint:1293231,wrap:5,kit:1,wing:2,rims:2,plate:"RAIN 25"}},{name:"\u5353\u4ED4",alias:"\u6668\u5149\u8ECA\u6703",quote:"\u300C\u7B49\u9663\u904E\u5497\u500B\u9AEE\u593E\u5F4E\uFF0C\u4E00\u9F4A\u7747\u65E5\u51FA\u5416\u3002\u300D",route:2,reverse:!1,day:!0,rain:!1,ai:3,rival:2,limit:132,rivalLook:{paint:5387449,wrap:6,kit:1,wing:2,rims:1,plate:"DAWN 32"}},{name:"\u68EE\u54E5",alias:"\u6771\u5CB8\u5FEB\u7DDA",quote:"\u300C\u898B\u5230\u500B\u6D77\uFF0C\u671B\u4E0B\u5012\u5F8C\u93E1\u3002\u5230\u6642\u6211\u5C31\u904E\u4F60\u3002\u300D",route:4,reverse:!1,day:!0,rain:!1,ai:3,rival:4,limit:129,rivalLook:{paint:16733206,wrap:7,kit:1,rims:3,wing:1,plate:"EAST 30"}},{name:"\u963F\u5A77",alias:"\u5FB7\u8A18\u8ECA\u623F",quote:"\u300C\u67B6\u8ECA\u6539\u5230\u5481\uFF0C\u4EF2\u4F7F\u5514\u4F7F\u6211\u8B93\u4F60\u4E09\u79D2\uFF1F\u300D",route:0,reverse:!0,day:!1,rain:!0,ai:4,rival:0,limit:138,rivalLook:{paint:10423586,wrap:8,wing:2,rims:1,kit:1,plate:"TING 24"}},{name:"\u57F9\u53D4",alias:"\u8001\u53CB\u8A18",quote:"\u300C\u7576\u5E74\u6211\u63F8\u5462\u67B6\u8ECA\uFF0C\u4EF2\u672A\u6709\u4F60\u5440\u3002\u300D",route:0,reverse:!1,day:!0,rain:!1,ai:2,rival:5,limit:138,rivalLook:{paint:12067887,wrap:9,wing:0,rims:1,kit:1,plate:"PUI 85"}},{name:"\u963F\u7199",alias:"\u6771\u5CB8\u8F49\u5B50",quote:"\u300C\u6211\u4E00\u64BB\u8ECA\uFF0C\u6210\u689D\u8857\u90FD\u77E5\u6211\u51FA\u5497\u9580\u3002\u300D",route:4,reverse:!0,day:!1,rain:!1,ai:3,rival:6,limit:137,rivalLook:{paint:1385812,wrap:10,wing:2,rims:1,kit:1,plate:"HEI 13"}},{name:"\u5BB6\u742A",alias:"\u96E8\u591C\u5FEB\u8ECA",quote:"\u300C\u807D\u671D\u5148\u505C\u96E8\u558E\u3002\u4E0D\u5982\u4F9D\u5BB6\u8DD1\uFF1F\u300D",route:2,reverse:!0,day:!1,rain:!0,ai:3,rival:7,limit:155,rivalLook:{paint:15198181,wrap:11,wing:0,rims:2,kit:1,plate:"KAY 20"}},{name:"\u963F\u8B19",alias:"\u5C71\u9802\u591C\u66F4",quote:"\u300C\u982D\u5148\u55F0\u500B\u5F4E\uFF0C\u4F60\u65E9\u5497\u5C11\u5C11\u626D\u8EDA\u3002\u300D",route:3,reverse:!0,day:!1,rain:!1,ai:4,rival:8,limit:141,rivalLook:{paint:7022203,wrap:12,wing:0,rims:3,kit:1,plate:"HIM 2"}},{name:"\u5C0F\u55AC",alias:"\u5357\u5340\u9AD8\u8F49",quote:"\u300C\u4F60\u807D\u5230\u6211\u8F49\u6CE2\uFF0C\u5C31\u77E5\u6211\u8FFD\u5230\u569F\u5587\u3002\u300D",route:1,reverse:!1,day:!0,rain:!1,ai:4,rival:9,limit:115,rivalLook:{paint:11193638,wrap:13,wing:2,rims:3,kit:1,plate:"KIU 18"}}],k1=["\u539F\u5EE0","\u8CFD\u8ECA\u7D05","\u73CA\u745A\u6A59","\u7425\u73C0\u9EC3","\u677E\u8449\u7DA0","\u6E56\u6C34\u7DA0","\u51B0\u5DDD\u85CD","\u8CFD\u9053\u85CD","\u7D2B\u7F85\u862D","\u6AFB\u82B1\u7C89","\u73CD\u73E0\u767D","\u9226\u9280","\u66DC\u9ED1"],ju=[null,15536406,16404753,16235796,946753,771754,6472951,1527772,8010708,16014999,15725291,8752535,1646124],Bc=[["engine","\u5F15\u64CE",["\u539F\u88DD","\u9AD8\u8F49 NA","\u6E26\u8F2A"],["\u7DDA\u6027\u8F38\u51FA\uFF0C\u5BB9\u6613\u638C\u63E1\u6CB9\u9580\u3002","\u6CB9\u9580\u53CD\u61C9\u76F4\u63A5\uFF0C\u8D77\u6B65\u8F03\u5FEB\u3002","\u4E2D\u9AD8\u901F\u63A8\u529B\u5F37\uFF0C\u4F4E\u8F49\u6642\u6709\u9072\u6EEF\u3002"]],["tyres","\u8F2A\u80CE",["\u8857\u80CE","\u534A\u71B1\u7194","\u96E8\u80CE"],["\u517C\u9867\u4E7E\u5730\u53CA\u6FD5\u5730\u3002","\u4E7E\u5730\u54AC\u5730\u66F4\u597D\uFF0C\u96E8\u5730\u5BB9\u6613\u6253\u6ED1\u3002","\u96E8\u5730\u6293\u5730\u63D0\u5347\uFF0C\u4E7E\u5730\u7A0D\u5F31\u3002"]],["gears","\u9F52\u6BD4",["\u539F\u88DD","\u5BC6\u9F52","\u758F\u9F52"],["\u517C\u9867\u52A0\u901F\u8207\u5C3E\u901F\u3002","\u51FA\u5F4E\u52A0\u901F\u66F4\u5FEB\uFF0C\u72A7\u7272\u5C3E\u901F\u3002","\u76F4\u8DEF\u6975\u901F\u8F03\u9AD8\uFF0C\u8D77\u6B65\u8F03\u6162\u3002"]],["brakes","\u715E\u8ECA",["\u539F\u88DD","\u904B\u52D5","\u7AF6\u8CFD"],["\u539F\u88DD\u715E\u8ECA\u529B\u5EA6\u3002","\u4E7E\u6FD5\u5730\u8868\u73FE\u5747\u8861\uFF0C\u96E8\u5730\u5236\u52D5\u6700\u5F37\u3002","\u4E7E\u5730\u5236\u52D5\u6700\u5F37\uFF0C\u96E8\u5730\u5B9C\u9078\u904B\u52D5\u3002"]]],Ng=[["wrap","\u62C9\u82B1",["\u6DE8\u8272","\u96D9\u7DDA","\u78B3\u7E96","\u659C\u7D0B"]],["rims","\u8F2A\u5708",["\u539F\u88DD","\u9285\u516D\u5E45","\u767D\u5BC6\u5E45","\u9ED1\u6DF1\u5507"]],["wing","\u5C3E\u7FFC",["\u539F\u88DD","\u7121\u7FFC","GT \u7FFC"]],["kit","\u5305\u570D",["\u539F\u88DD","\u4E0B\u64FE\u6D41\u5957\u4EF6"]]],eo=n=>"#"+(n>>>0).toString(16).padStart(6,"0"),is=(n,e=2)=>Number.isInteger(n)&&n>0&&n<=e?n:0,Oc=n=>typeof n=="string"?n.toUpperCase().replace(/[^A-Z0-9 ]/g,"").replace(/  +/g," ").trimStart().slice(0,8):"";function na(n={}){return Object.fromEntries(Bc.map(([e])=>[e,is(n?.[e])]))}function Vc(n){if(typeof n=="number")return is(n);let e=Object.values(na(n)).join("");return e==="0000"?0:"T"+e}function F1(n,e){let t=Vc(n);return typeof t=="number"?["STOCK","GRIP","POWER"][t]:(N1(e)?["BOOST","SPORT","BOOST+"]:["STREET","NA","TURBO"])[n.engine||0]+" \xB7 "+["ROAD","DRY","WET"][n.tyres||0]}function vl(n={}){let e=n?.paint;return{...Number.isInteger(e)&&e>=0&&e<16777216?{paint:e}:{},...is(n?.trim,Ko.length-1)?{trim:n.trim}:{},wrap:is(n?.wrap,gi.length+3),rims:is(n?.rims,3),wing:is(n?.wing),kit:is(n?.kit,1),plate:Oc(n?.plate)}}function Gc(n){let e=is(n.car,sn.length-1),t={},i={};for(let s=0;s<sn.length;s++)i[s]=is(n.slots?.[s],1),t[s]=[0,1].map(r=>{let o=n.bank?.[s]?.[r]||(s===e&&r===i[s]?n:{});return{tune:typeof o.tune=="number"?is(o.tune):na(o.tune),look:vl(o.look)}});return{bank:t,slots:i,car:e,tab:0,rain:!1,focus:"engine"}}var ss=n=>n.bank[n.car][n.slots[n.car]];function Ku(n,e){for(let i of Object.values(e.bank))for(let s of i)s.look.plate=s.look.plate.trim();let t=ss(e);Object.assign(n,{car:e.car,bank:e.bank,slots:e.slots,tune:t.tune,look:t.look})}var to=n=>sn[n.car][0]+"  /  "+(n.slots?.[n.car]===1?"B":"A"),Qu=n=>[1,2,4].map(e=>'<i class="'+(e&n?"lit":"")+'">\u2605</i>').join(""),Bs=(n,e)=>is(n.badges?.[e],7),e0=n=>(n&1)+(n>>1&1)+(n>>2&1),Fg=n=>("0"+n).slice(-2),Di=(n,e,t=!1,i="",s="")=>'<button type="button" data-a="'+n+'" class="'+(t?"picked":"")+'" aria-pressed="'+!!t+'" '+(i?'aria-label="'+i+'" ':"")+s+">"+e+"</button>";function $u(n,e,t){return'<div class="picks">'+e.map((i,s)=>Di(n+s,i,s===t)).join("")+"</div>"}function z1(n,e,t,i){return'<div class="partRow"><b>'+e+"</b>"+$u(n,t,i)+"</div>"}function t0(n,e){return'<div class="divisions">'+["\u8857\u8DD1\u8ECA\u7CFB","\u5C71\u8DEF\u7D93\u5178"].map((t,i)=>Di(e+i,"<span>"+t+"</span><b>"+(i?"06\u201310":"01\u201305")+"</b>",n===i)).join("")+"</div>"}function zg(n){let e=Math.floor(n.car/5);return'<div class="fleet">'+t0(e,"fleet")+'<div class="catalogue">'+sn.map(([t,i,s],r)=>{if(Math.floor(r/5)!==e)return"";let o=n.bank[r][n.slots[r]],a=r===n.car;return Di("car"+r,"<em>"+Fg(r+1)+'</em><img src="'+ART["model"+r]+'" alt=""><span><strong>'+t+" <sup>"+ta[r][0]+"</sup></strong><small>"+s+'</small></span><i style="--tone:'+eo(o.look.paint??sn[r][3])+'"></i>',a,t+" "+s)}).join("")+"</div></div>"}function Bg(n){let e=ss(n),t=typeof e.tune=="number"&&e.tune>0,i=Bc.find(([s])=>s===n.focus)||Bc[0];return'<div class="tuneBox">'+Bc.map(([s,r,o])=>z1(s,r,s==="engine"&&N1(n.car)?["\u539F\u88DD","\u9748\u654F","\u9AD8\u589E\u58D3"]:o,t?-1:na(e.tune)[s])).join("")+'<div class="tipBand"><i></i>'+(t?"\u6CBF\u7528\u820A\u7248"+(e.tune===1?"\u6293\u5730":"\u52D5\u529B")+"\u5957\u88DD\u3002\u9078\u96F6\u4EF6\u5F8C\u6539\u70BA\u7368\u7ACB\u8A2D\u5B9A\u3002":i[3][na(e.tune)[i[0]]])+'</div><div class="presets"><b>\u5FEB\u9078</b>'+["\u5C71\u8DEF","\u96E8\u6230","\u9AD8\u901F"].map((s,r)=>Di("preset"+r,s)).join("")+"</div></div>"}var B1=[{engine:1,tyres:1,gears:1,brakes:2},{engine:1,tyres:2,gears:0,brakes:1},{engine:2,tyres:1,gears:2,brakes:2}];function Og(n,e){let{look:t}=ss(n),i=t.paint,s=i===void 0?0:ju.indexOf(i),r=eo(i??sn[n.car][3]),o=gi.findIndex(l=>l.rival===n.car),a=Bs(e,o)&1;return'<div class="looks"><div class="paintcap"><b>\u8ECA\u6F06\u3000<span>'+(k1[s]||r.toUpperCase())+"</span></b>"+(a?Di("team",(t.wrap===o+4?"\u2713 ":"\u5957\u7528")+gi[o].name+"\u6B3E\u5F0F",t.wrap===o+4):"<span>\u8D0F"+gi[o].name+"\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F</span>")+'</div><div class="palette">'+ju.map((l,c)=>Di("paint"+c,'<i style="--tone:'+eo(l??sn[n.car][3])+'">'+(c===0?"\u539F":"")+"</i>",s===c,k1[c])).join("")+'<label class="paintMix" aria-label="\u81EA\u8A02\u984F\u8272"><input type="color" value="'+r+'" id="mixPaint" aria-label="\u81EA\u8A02\u984F\u8272"><b>\uFF0B</b></label></div>'+Ng.map(([l,c,u])=>z1(l,c,u,t[l])).join("")+"</div>"}function O1(n,e){e?n.paint=ju[e]:delete n.paint}function Vg(n){let{look:e}=ss(n);return'<div class="plateBox"><div class="plateTop"><div class="tagPlate">'+(e.plate||sn[n.car][4])+"</div><em>"+e.plate.length+' / 8</em></div><div class="typePad">'+Array.from("1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(t=>Di("letter"+t,t)).join("")+Di("plateSpace","\u7A7A\u683C")+Di("eraseplate","\u6E05\u7A7A")+Di("eraseOne","\u232B",!1,"\u522A\u9664\u4E00\u500B\u5B57\u5143")+"</div></div>"}function Gg(n){let e=ss(n),t=Zu(n.car,e.tune,n.rain),i=Zu(n.car,0,n.rain);return'<div class="meters">'+[["top","\u6975\u901F",225],["power","\u52A0\u901F",8],["grip","\u6293\u5730",14],["brakes","\u5236\u52D5",16]].map(([s,r,o])=>{let a=t[s],l=a-i[s],c=s==="top"?0:2;return'<div><div class="meterTop"><span>'+r+"</span><b>"+a.toFixed(c)+"</b><small>"+(s==="top"?"km/h":"m/s\xB2")+'</small><em class="'+(l>.001?"more":l<-.001?"less":"")+'">'+(Math.abs(l)<.001?"\u2014":(l>0?"+":"")+l.toFixed(c))+'</em></div><div class="meterLine"><i style="width:'+Math.min(100,100*a/o)+'%"></i><s style="left:'+Math.min(99.3,100*i[s]/o)+'%"></s></div></div>'}).join("")+"</div>"}function V1(n,e,t){let i=sn[n.car],s=n.slots[n.car];return'<div class="shop"><header class="shopHeader"><button data-a="back" class="round" aria-label="\u53D6\u6D88\u4E26\u8FD4\u56DE">'+t.left+'</button><strong>\u5FB7\u8A18\u8ECA\u623F</strong><div class="benches">'+["\u63C0\u8ECA","\u6027\u80FD","\u5916\u89C0","\u8ECA\u724C"].map((r,o)=>Di("tab"+o,r,n.tab===o)).join("")+'</div><button class="resetCar" data-a="factory">'+t.replay+' \u539F\u88DD</button><button class="commitCar" data-a="equip">'+t.check+' \u5132\u5B58\u4E26\u4F7F\u7528</button></header><div class="bench">'+[zg,Bg,Og,Vg][n.tab](n,e)+'</div><div class="shopModel"><span class="en">'+i[0]+"</span><div><strong>"+i[2]+"<em>"+ta[n.car][0]+"</em><small>"+ta[n.car][1]+"</small></strong><span>"+i[5]+'</span></div></div><div class="slotBox"><span>\u65B9\u6848</span>'+$u("slot",["A","B"],s)+'</div><div id="spin" aria-label="\u62D6\u52D5\u8ECA\u8F1B\u65CB\u8F49"></div><div class="inspect">'+Di("rotateL",t.left,!1,"\u5411\u5DE6\u8F49")+"<span>\u62D6\u52D5\u65CB\u8F49</span>"+Di("rotateR",t.right,!1,"\u5411\u53F3\u8F49")+'</div><button class="inspectBtn" data-a="inspect">'+t.inspect+' \u8CDE\u8ECA</button><button data-a="revSound" class="listen" aria-label="\u8A66\u807D\u5F15\u64CE\u8072">'+(e.muted?t.muted:t.sound)+'<span>\u8A66\u807D</span><i></i><i></i><i></i><i></i></button><div class="shopBottom"><div class="weatherBench"><div>\u5C0D\u6BD4\u539F\u88DD</div>'+$u("surface",["\u4E7E\u5730","\u96E8\u5730"],+n.rain)+"</div>"+Gg(n)+'<button data-a="test" class="trycar">'+t.duel+" \u8A66\u8ECA</button></div></div>"}var{PI:i0,sin:s0,cos:Hg,min:Wg,max:Hc,floor:Os}=Math,Tr=3072,no=256,n0=220,G1,H1;function qg(n,e,t){let i=n*4+(e?t?2:1:0);if(H1===i)return G1;H1=i;let s=G1=document.createElement("canvas");s.width=Tr,s.height=no;let r=s.getContext("2d"),o=2649+n*411,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=(g,y,d,h,b)=>{r.fillStyle=b,r.fillRect(g,y,d,h)},c=e?t?["#406082","#537696","#7494af","#57718e"]:["#645e76","#776a7e","#907e89","#9b8284"]:["#132843","#253952","#294261","#374364"],u=(g,y,d,h)=>{let b=r.createRadialGradient(g,y,0,g,y,d);b.addColorStop(0,h+"8e"),b.addColorStop(.3,h+"32"),b.addColorStop(1,h+"00"),l(g-d,y-d,2*d,2*d,b)};function f(g,y,d,h=0){let b=h>0,_=n0-d,x=Os(y*(.17+a()*.18)),L=c[Os(a()*4)],T=e?t?"#acdade":"#ffe3ac":["#fff1cb","#9eeeef","#ffc77c","#e1eeff"][Os(a()*4)],M=r.createLinearGradient(g,_,g,n0);M.addColorStop(0,L),M.addColorStop(.43,c[0]),M.addColorStop(1,e?t?"#182d48":"#322f45":"#071522"),l(g,_,y,d,M),l(g,_,x,d,e?"#ffc29c3a":"#87ccff18"),l(g+x,_,2,d,"#0913204c"),l(g+y-2,_,2,d,"#07091446"),l(g+x,_-3,y*.48,3,L),l(g+x+2,_-6,3,4,L);for(let A=_+3;A<n0-13;A+=b?3:4){let w=(A-_)%8===3,I=a()>.24;l(g+1,A,y-2,1.4,e?"#16263144":"#030b1663");for(let E=g+1;E<g+y-2;E+=3)E===g+x+1||a()<(e?.81:b?.45:.68)||(r.globalAlpha=.14+a()*(e?.44:.86),l(E,A,b?2.35:1.65,w?1.7:1.2,I?T:"#c3dafa"));r.globalAlpha=1}if(d>68&&(l(g+x,_-12,.8,10,L),e||(u(g+x,_-12,4,"#ff4839"),l(g+x-1,_-13,2,2,"#ff7c59"))),b){let A=e?"#ffdcbd":h===2?"#c0eeff":h===3?"#ff677a":"#90d4ff";if(r.globalAlpha=e?.59:.89,l(g+x,_,1,d-27,A),l(g,_,y,1.6,A),h===2){l(g+y-2,_,1,d-31,A),l(g,_-18,1.2,25,A),l(g+x,_-23,1,24,A),r.beginPath(),r.moveTo(g,_);for(let w=1;w<=4;w++)r.lineTo(g+(w%2?y:0),_+w*d*.189);r.lineWidth=1.2,r.strokeStyle=A,r.stroke()}else{for(let w=2;w<y-1;w+=4)l(g+w,_-6,1,6,A);l(g+x,_+d*.23,y-x,1,A)}e||(u(g+x,_,16,A),u(g+y*.75,_+d*.23,11,A)),r.globalAlpha=1}}let p=n===3?[185,562,941,1269,1801,2089,2620,2900]:n===0?[182,736,1218,1896,2220,2814]:[183,576,1086,1406,1841,2220,2650];for(let g=0;g<p.length;g++){let y=p[g],d=n===3;for(let h=-5;h<6;h++){let b=38+Os((1-Math.abs(h)*.11)*(d?87:65)*(.6+a()*.63));f(y+h*23,Os(14+a()*13),b)}f(y-34,d?34:27,(d?190:144)-Os(a()*20),g%3+1),f(y+14,27,(d?148:115)-Os(a()*18),1);for(let h=-2;h<=2;h++)f(y+h*28+13,22+Os(a()*12),39+Os(a()*37))}let m=r.createLinearGradient(0,130,0,no);m.addColorStop(0,e?"#b7917200":"#28345c00"),m.addColorStop(.5,e?t?"#2d455865":"#6b606777":"#07183083"),m.addColorStop(1,e?"#192733":"#091420"),r.fillStyle=m,r.fillRect(0,130,Tr,no-130),r.fillStyle=e?t?"#253b51":"#333847":"#0a1722",r.beginPath(),r.moveTo(0,no);for(let g=0;g<=Tr;g+=4){let y=g*2*i0/Tr;r.lineTo(g,197+13*s0(y*9)+6*Hg(y*23)+3*s0(y*51)+a()*3)}return r.lineTo(Tr,no),r.fill(),s}function W1(n,e,t,i,s,r,o,a,l){let c=!a.day,u=a.route===1||a.route===4,f=(u?.014:.094)+o.y*9e-5+(a.reverse&&!u?-.018:0),p=Hc(e*1.52,t*2.06),m=p*.56,g=Wg(0,Hc(s-m*(u?.5:c?.579:.54)-i*f,t-m));n.fillStyle=c?"#071420":"#ad9e98",n.fillRect(0,0,e,t),l.naturalWidth&&n.drawImage(l,(e-p)*(.5+.43*s0(r)),g,p,m);let y=Hc(s+t*.32,t*.65);if(n.fillStyle=c?"#0d1924":"#364238",n.fillRect(0,y,e,t),u||t<96)return;let d=qg(a.route,a.day,a.rain),h=Hc(e/(Tr-4),i*(2*i0/Tr)),b=Tr*h,_=r*b/(2*i0)+o.x*h*.108,x=s+i*(a.route===3?.069:.089)+i*f-184*h,L=e*.5-b*.5-_;for(let T=L-Math.ceil(L/b)*b;T<e;T+=b)n.drawImage(d,T-.5,x,b+1,no*h+1);n.fillStyle=a.day?a.rain?"#253b51":"#333847":"#0a1722",n.fillRect(0,x+no*h,e,t)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xf="174";var xp=0,W0=1,yp=2;var q0=1,_p=2,As=3,js=0,ni=1,un=2,er=0,co=1,hi=2,X0=3,Y0=4,bp=5,Lr=100,Mp=101,Sp=102,wp=103,Tp=104,Ap=200,Ep=201,Cp=202,Rp=203,xf=204,yf=205,Pp=206,Ip=207,Lp=208,Dp=209,Up=210,kp=211,Np=212,Fp=213,zp=214,Yf=0,Zf=1,Jf=2,fo=3,jf=4,$f=5,Kf=6,Qf=7,eh=0,Bp=1,Op=2,tr=0,Vp=1,Gp=2,Hp=3,Wp=4,qp=5,Xp=6,Yp=7;var Z0=300,wo=301,To=302,th=303,nh=304,ic=306,fi=1e3,bs=1001,ba=1002,ei=1003,Zp=1004;var sc=1005;var Nn=1006,ih=1007;var wi=1008;var Xi=1009,J0=1010,j0=1011,Pa=1012,sh=1013,Fr=1014,Es=1015,Ia=1016,rh=1017,oh=1018,Ao=1020,$0=35902,K0=1021,Q0=1022,ui=1023,ed=1024,td=1025,lo=1026,ho=1027,nd=1028,ah=1029,id=1030,lh=1031;var ch=1033,rc=33776,oc=33777,ac=33778,lc=33779,fh=35840,hh=35841,uh=35842,dh=35843,ph=36196,mh=37492,gh=37496,vh=37808,xh=37809,yh=37810,_h=37811,bh=37812,Mh=37813,Sh=37814,wh=37815,Th=37816,Ah=37817,Eh=37818,Ch=37819,Rh=37820,Ph=37821,cc=36492,Ih=36494,Lh=36495,sd=36283,Dh=36284,Uh=36285,kh=36286;var El=2300,_f=2301,vf=2302,L0=2400,D0=2401,U0=2402;var Jp=3200,jp=3201;var rd=0,$p=1,Yi="",ln="srgb",uo="srgb-linear",Cl="linear",fn="srgb";var ao=7680;var k0=519,Kp=512,Qp=513,em=514,od=515,tm=516,nm=517,im=518,sm=519,bf=35044,Nh=35048;var ad="300 es",Ms=2e3,Rl=2001;var $s=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var r0=Math.PI/180,Mf=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[e&255]+li[e>>8&255]+"-"+li[e>>16&15|64]+li[e>>24&255]+"-"+li[t&63|128]+li[t>>8&255]+"-"+li[t>>16&255]+li[t>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function Wt(n,e,t){return Math.max(e,Math.min(t,n))}function Xg(n,e){return(n%e+e)%e}function o0(n,e,t){return(1-t)*n+t*e}function _s(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],p=i[2],m=i[5],g=i[8],y=s[0],d=s[3],h=s[6],b=s[1],_=s[4],x=s[7],L=s[2],T=s[5],M=s[8];return r[0]=o*y+a*b+l*L,r[3]=o*d+a*_+l*T,r[6]=o*h+a*x+l*M,r[1]=c*y+u*b+f*L,r[4]=c*d+u*_+f*T,r[7]=c*h+u*x+f*M,r[2]=p*y+m*b+g*L,r[5]=p*d+m*_+g*T,r[8]=p*h+m*x+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*r,m=c*r-o*l,g=t*f+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=p*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(a0.makeScale(e,t)),this}rotate(e){return this.premultiply(a0.makeRotation(-e)),this}translate(e,t){return this.premultiply(a0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},a0=new zt;function ld(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rm(){let n=Ma("canvas");return n.style.display="block",n}var q1={};function zr(n){n in q1||(q1[n]=!0,console.warn(n))}function om(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function am(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var X1=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y1=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yg(){let n={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fn&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fn&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?Cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uo]:{primaries:e,whitePoint:i,transfer:Cl,toXYZ:X1,fromXYZ:Y1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:fn,toXYZ:X1,fromXYZ:Y1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Qt=Yg();function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ia,Sf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ia===void 0&&(ia=Ma("canvas")),ia.width=e.width,ia.height=e.height;let i=ia.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ia}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zs(t[i]/255)*255):t[i]=Zs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zg=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ys(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(l0(s[o].image)):r.push(l0(s[o]))}else r=l0(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function l0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jg=0,oi=class n extends $s{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bs,s=bs,r=Nn,o=wi,a=ui,l=Xi,c=n.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Ys(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Z0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fi:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fi:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Z0;oi.DEFAULT_ANISOTROPY=1;var qt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],m=l[5],g=l[9],y=l[2],d=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(m+1)/2,L=(h+1)/2,T=(u+p)/4,M=(f+y)/4,A=(g+d)/4;return _>x&&_>L?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=M/i):x>L?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=A/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=M/r,s=A/r),this.set(i,s,r,t),this}let b=Math.sqrt((d-g)*(d-g)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(d-g)/b,this.y=(f-y)/b,this.z=(p-u)/b,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this.w=Wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this.w=Wt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wf=class extends $s{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new oi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends wf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Pl=class extends oi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tf=class extends oi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],p=r[o+0],m=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=y;return}if(f!==y||l!==p||c!==m||u!==g){let d=1-a,h=l*p+c*m+u*g+f*y,b=h>=0?1:-1,_=1-h*h;if(_>Number.EPSILON){let L=Math.sqrt(_),T=Math.atan2(L,h*b);d=Math.sin(d*T)/L,a=Math.sin(a*T)/L}let x=a*b;if(l=l*d+p*x,c=c*d+m*x,u=u*d+g*x,f=f*d+y*x,d===1-a){let L=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=L,c*=L,u*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*f+l*m-c*p,e[t+1]=l*g+u*p+c*f-a*m,e[t+2]=c*g+u*m+a*p-l*f,e[t+3]=u*g-a*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),f=a(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"YZX":this._x=p*u*f+c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f-p*m*g;break;case"XZY":this._x=p*u*f-c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=i+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Me=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Wt(this.x,e.x,t.x),this.y=Wt(this.y,e.y,t.y),this.z=Wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Wt(this.x,e,t),this.y=Wt(this.y,e,t),this.z=Wt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return c0.copy(this).projectOnVector(e),this.sub(c0)}reflect(e){return this.sub(c0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},c0=new Me,Z1=new Ks,Dr=class{constructor(e=new Me(1/0,1/0,1/0),t=new Me(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rs):rs.fromBufferAttribute(r,o),rs.applyMatrix4(e.matrixWorld),this.expandByPoint(rs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wc.copy(i.boundingBox)),Wc.applyMatrix4(e.matrixWorld),this.union(Wc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rs),rs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xl),qc.subVectors(this.max,xl),sa.subVectors(e.a,xl),ra.subVectors(e.b,xl),oa.subVectors(e.c,xl),Ar.subVectors(ra,sa),Er.subVectors(oa,ra),io.subVectors(sa,oa);let t=[0,-Ar.z,Ar.y,0,-Er.z,Er.y,0,-io.z,io.y,Ar.z,0,-Ar.x,Er.z,0,-Er.x,io.z,0,-io.x,-Ar.y,Ar.x,0,-Er.y,Er.x,0,-io.y,io.x,0];return!f0(t,sa,ra,oa,qc)||(t=[1,0,0,0,1,0,0,0,1],!f0(t,sa,ra,oa,qc))?!1:(Xc.crossVectors(Ar,Er),t=[Xc.x,Xc.y,Xc.z],f0(t,sa,ra,oa,qc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vs=[new Me,new Me,new Me,new Me,new Me,new Me,new Me,new Me],rs=new Me,Wc=new Dr,sa=new Me,ra=new Me,oa=new Me,Ar=new Me,Er=new Me,io=new Me,xl=new Me,qc=new Me,Xc=new Me,so=new Me;function f0(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){so.fromArray(n,r);let a=s.x*Math.abs(so.x)+s.y*Math.abs(so.y)+s.z*Math.abs(so.z),l=e.dot(so),c=t.dot(so),u=i.dot(so);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var jg=new Dr,yl=new Me,h0=new Me,po=class{constructor(e=new Me,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yl.subVectors(e,this.center);let t=yl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(h0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yl.copy(e.center).add(h0)),this.expandByPoint(yl.copy(e.center).sub(h0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gs=new Me,u0=new Me,Yc=new Me,Cr=new Me,d0=new Me,Zc=new Me,p0=new Me,Il=class{constructor(e=new Me,t=new Me(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){u0.copy(e).add(t).multiplyScalar(.5),Yc.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(u0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Yc),a=Cr.dot(this.direction),l=-Cr.dot(Yc),c=Cr.lengthSq(),u=Math.abs(1-o*o),f,p,m,g;if(u>0)if(f=o*l-a,p=o*a-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let y=1/u;f*=y,p*=y,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(u0).addScaledVector(Yc,p),m}intersectSphere(e,t){Gs.subVectors(e.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,i,s,r){d0.subVectors(t,e),Zc.subVectors(i,e),p0.crossVectors(d0,Zc);let o=this.direction.dot(p0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cr.subVectors(this.origin,e);let l=a*this.direction.dot(Zc.crossVectors(Cr,Zc));if(l<0)return null;let c=a*this.direction.dot(d0.cross(Cr));if(c<0||l+c>o)return null;let u=-a*Cr.dot(p0);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class n{constructor(e,t,i,s,r,o,a,l,c,u,f,p,m,g,y,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,f,p,m,g,y,d)}set(e,t,i,s,r,o,a,l,c,u,f,p,m,g,y,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=g,h[11]=y,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/aa.setFromMatrixColumn(e,0).length(),r=1/aa.setFromMatrixColumn(e,1).length(),o=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*u,m=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,m=l*f,g=c*u,y=c*f;t[0]=p+y*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,m=l*f,g=c*u,y=c*f;t[0]=p-y*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,m=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-p*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=p-y*f}else if(e.order==="XZY"){let p=o*l,m=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($g,e,Kg)}lookAt(e,t,i){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Rr.crossVectors(i,Ui),Rr.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Rr.crossVectors(i,Ui)),Rr.normalize(),Jc.crossVectors(Ui,Rr),s[0]=Rr.x,s[4]=Jc.x,s[8]=Ui.x,s[1]=Rr.y,s[5]=Jc.y,s[9]=Ui.y,s[2]=Rr.z,s[6]=Jc.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],p=i[9],m=i[13],g=i[2],y=i[6],d=i[10],h=i[14],b=i[3],_=i[7],x=i[11],L=i[15],T=s[0],M=s[4],A=s[8],w=s[12],I=s[1],E=s[5],S=s[9],U=s[13],V=s[2],Y=s[6],F=s[10],G=s[14],D=s[3],H=s[7],K=s[11],te=s[15];return r[0]=o*T+a*I+l*V+c*D,r[4]=o*M+a*E+l*Y+c*H,r[8]=o*A+a*S+l*F+c*K,r[12]=o*w+a*U+l*G+c*te,r[1]=u*T+f*I+p*V+m*D,r[5]=u*M+f*E+p*Y+m*H,r[9]=u*A+f*S+p*F+m*K,r[13]=u*w+f*U+p*G+m*te,r[2]=g*T+y*I+d*V+h*D,r[6]=g*M+y*E+d*Y+h*H,r[10]=g*A+y*S+d*F+h*K,r[14]=g*w+y*U+d*G+h*te,r[3]=b*T+_*I+x*V+L*D,r[7]=b*M+_*E+x*Y+L*H,r[11]=b*A+_*S+x*F+L*K,r[15]=b*w+_*U+x*G+L*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],m=e[14],g=e[3],y=e[7],d=e[11],h=e[15];return g*(+r*l*f-s*c*f-r*a*p+i*c*p+s*a*m-i*l*m)+y*(+t*l*m-t*c*p+r*o*p-s*o*m+s*c*u-r*l*u)+d*(+t*c*f-t*a*m-r*o*f+i*o*m+r*a*u-i*c*u)+h*(-s*a*u-t*l*f+t*a*p+s*o*f-i*o*p+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],m=e[11],g=e[12],y=e[13],d=e[14],h=e[15],b=f*d*c-y*p*c+y*l*m-a*d*m-f*l*h+a*p*h,_=g*p*c-u*d*c-g*l*m+o*d*m+u*l*h-o*p*h,x=u*y*c-g*f*c+g*a*m-o*y*m-u*a*h+o*f*h,L=g*f*l-u*y*l-g*a*p+o*y*p+u*a*d-o*f*d,T=t*b+i*_+s*x+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/T;return e[0]=b*M,e[1]=(y*p*r-f*d*r-y*s*m+i*d*m+f*s*h-i*p*h)*M,e[2]=(a*d*r-y*l*r+y*s*c-i*d*c-a*s*h+i*l*h)*M,e[3]=(f*l*r-a*p*r-f*s*c+i*p*c+a*s*m-i*l*m)*M,e[4]=_*M,e[5]=(u*d*r-g*p*r+g*s*m-t*d*m-u*s*h+t*p*h)*M,e[6]=(g*l*r-o*d*r-g*s*c+t*d*c+o*s*h-t*l*h)*M,e[7]=(o*p*r-u*l*r+u*s*c-t*p*c-o*s*m+t*l*m)*M,e[8]=x*M,e[9]=(g*f*r-u*y*r-g*i*m+t*y*m+u*i*h-t*f*h)*M,e[10]=(o*y*r-g*a*r+g*i*c-t*y*c-o*i*h+t*a*h)*M,e[11]=(u*a*r-o*f*r-u*i*c+t*f*c+o*i*m-t*a*m)*M,e[12]=L*M,e[13]=(u*y*s-g*f*s+g*i*p-t*y*p-u*i*d+t*f*d)*M,e[14]=(g*a*s-o*y*s-g*i*l+t*y*l+o*i*d-t*a*d)*M,e[15]=(o*f*s-u*a*s+u*i*l-t*f*l-o*i*p+t*a*p)*M,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,p=r*c,m=r*u,g=r*f,y=o*u,d=o*f,h=a*f,b=l*c,_=l*u,x=l*f,L=i.x,T=i.y,M=i.z;return s[0]=(1-(y+h))*L,s[1]=(m+x)*L,s[2]=(g-_)*L,s[3]=0,s[4]=(m-x)*T,s[5]=(1-(p+h))*T,s[6]=(d+b)*T,s[7]=0,s[8]=(g+_)*M,s[9]=(d-b)*M,s[10]=(1-(p+y))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=aa.set(s[0],s[1],s[2]).length(),o=aa.set(s[4],s[5],s[6]).length(),a=aa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],os.copy(this);let c=1/r,u=1/o,f=1/a;return os.elements[0]*=c,os.elements[1]*=c,os.elements[2]*=c,os.elements[4]*=u,os.elements[5]*=u,os.elements[6]*=u,os.elements[8]*=f,os.elements[9]*=f,os.elements[10]*=f,t.setFromRotationMatrix(os),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ms){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),m,g;if(a===Ms)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Rl)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ms){let l=this.elements,c=1/(t-e),u=1/(i-s),f=1/(o-r),p=(t+e)*c,m=(i+s)*u,g,y;if(a===Ms)g=(o+r)*f,y=-2*f;else if(a===Rl)g=r*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},aa=new Me,os=new Sn,$g=new Me(0,0,0),Kg=new Me(1,1,1),Rr=new Me,Jc=new Me,Ui=new Me,J1=new Sn,j1=new Ks,ls=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return J1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(J1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return j1.setFromEuler(this),this.setFromQuaternion(j1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var Ll=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qg=0,$1=new Me,la=new Ks,Hs=new Sn,jc=new Me,_l=new Me,e3=new Me,t3=new Ks,K1=new Me(1,0,0),Q1=new Me(0,1,0),ep=new Me(0,0,1),tp={type:"added"},n3={type:"removed"},ca={type:"childadded",child:null},m0={type:"childremoved",child:null},ti=class n extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Me,t=new ls,i=new Ks,s=new Me(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Sn},normalMatrix:{value:new zt}}),this.matrix=new Sn,this.matrixWorld=new Sn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(K1,e)}rotateY(e){return this.rotateOnAxis(Q1,e)}rotateZ(e){return this.rotateOnAxis(ep,e)}translateOnAxis(e,t){return $1.copy(e).applyQuaternion(this.quaternion),this.position.add($1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(K1,e)}translateY(e){return this.translateOnAxis(Q1,e)}translateZ(e){return this.translateOnAxis(ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jc.copy(e):jc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(_l,jc,this.up):Hs.lookAt(jc,_l,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),la.setFromRotationMatrix(Hs),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tp),ca.child=e,this.dispatchEvent(ca),ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n3),m0.child=e,this.dispatchEvent(m0),m0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tp),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,e3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,t3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};ti.DEFAULT_UP=new Me(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var as=new Me,Ws=new Me,g0=new Me,qs=new Me,fa=new Me,ha=new Me,np=new Me,v0=new Me,x0=new Me,y0=new Me,_0=new qt,b0=new qt,M0=new qt,Xs=class n{constructor(e=new Me,t=new Me,i=new Me){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),as.subVectors(e,t),s.cross(as);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){as.subVectors(s,t),Ws.subVectors(i,t),g0.subVectors(e,t);let o=as.dot(as),a=as.dot(Ws),l=as.dot(g0),c=Ws.dot(Ws),u=Ws.dot(g0),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qs.x),l.addScaledVector(o,qs.y),l.addScaledVector(a,qs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return _0.setScalar(0),b0.setScalar(0),M0.setScalar(0),_0.fromBufferAttribute(e,t),b0.fromBufferAttribute(e,i),M0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_0,r.x),o.addScaledVector(b0,r.y),o.addScaledVector(M0,r.z),o}static isFrontFacing(e,t,i,s){return as.subVectors(i,t),Ws.subVectors(e,t),as.cross(Ws).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return as.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),as.cross(Ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fa.subVectors(s,i),ha.subVectors(r,i),v0.subVectors(e,i);let l=fa.dot(v0),c=ha.dot(v0);if(l<=0&&c<=0)return t.copy(i);x0.subVectors(e,s);let u=fa.dot(x0),f=ha.dot(x0);if(u>=0&&f<=u)return t.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(fa,o);y0.subVectors(e,r);let m=fa.dot(y0),g=ha.dot(y0);if(g>=0&&m<=g)return t.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ha,a);let d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return np.subVectors(r,s),a=(f-u)/(f-u+(m-g)),t.copy(s).addScaledVector(np,a);let h=1/(d+y+p);return o=y*h,a=p*h,t.copy(i).addScaledVector(fa,o).addScaledVector(ha,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},$c={h:0,s:0,l:0};function S0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var It=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Qt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Qt.workingColorSpace){if(e=Xg(e,1),t=Wt(t,0,1),i=Wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=S0(o,r,e+1/3),this.g=S0(o,r,e),this.b=S0(o,r,e-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Qt.fromWorkingColorSpace(ci.copy(this),e),Math.round(Wt(ci.r*255,0,255))*65536+Math.round(Wt(ci.g*255,0,255))*256+Math.round(Wt(ci.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qt.workingColorSpace){Qt.fromWorkingColorSpace(ci.copy(this),t);let i=ci.r,s=ci.g,r=ci.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=ln){Qt.fromWorkingColorSpace(ci.copy(this),e);let t=ci.r,i=ci.g,s=ci.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL($c);let i=o0(Pr.h,$c.h,t),s=o0(Pr.s,$c.s,t),r=o0(Pr.l,$c.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new It;It.NAMES=cm;var i3=0,Ss=class extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i3++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=co,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xf,this.blendDst=yf,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=k0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(i.blending=this.blending),this.side!==js&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xf&&(i.blendSrc=this.blendSrc),this.blendDst!==yf&&(i.blendDst=this.blendDst),this.blendEquation!==Lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==k0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ao&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ao&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ao&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends Ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var On=new Me,Kc=new nt,s3=0,gn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s3++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bf,this.updateRanges=[],this.gpuType=Es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kc.fromBufferAttribute(this,t),Kc.applyMatrix3(e),this.setXY(t,Kc.x,Kc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_s(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_s(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_s(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_s(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bf&&(e.usage=this.usage),e}};var Dl=class extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ul=class extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},r3=0,Vi=new Sn,w0=new ti,ua=new Me,ki=new Dr,bl=new Dr,Qn=new Me,Ft=class n extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r3++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ld(e)?Ul:Dl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return w0.lookAt(e),w0.updateMatrix(),this.applyMatrix4(w0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Me(-1/0,-1/0,-1/0),new Me(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ki.setFromBufferAttribute(r),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Me,1/0);return}if(e){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bl.setFromBufferAttribute(a),this.morphTargetsRelative?(Qn.addVectors(ki.min,bl.min),ki.expandByPoint(Qn),Qn.addVectors(ki.max,bl.max),ki.expandByPoint(Qn)):(ki.expandByPoint(bl.min),ki.expandByPoint(bl.max))}ki.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qn.fromBufferAttribute(a,c),l&&(ua.fromBufferAttribute(e,c),Qn.add(ua)),s=Math.max(s,i.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new Me,l[A]=new Me;let c=new Me,u=new Me,f=new Me,p=new nt,m=new nt,g=new nt,y=new Me,d=new Me;function h(A,w,I){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,I),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,I),u.sub(c),f.sub(c),m.sub(p),g.sub(p);let E=1/(m.x*g.y-g.x*m.y);isFinite(E)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(E),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(E),a[A].add(y),a[w].add(y),a[I].add(y),l[A].add(d),l[w].add(d),l[I].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,w=b.length;A<w;++A){let I=b[A],E=I.start,S=I.count;for(let U=E,V=E+S;U<V;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new Me,x=new Me,L=new Me,T=new Me;function M(A){L.fromBufferAttribute(s,A),T.copy(L);let w=a[A];_.copy(w),_.sub(L.multiplyScalar(L.dot(w))).normalize(),x.crossVectors(T,w);let E=x.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,E)}for(let A=0,w=b.length;A<w;++A){let I=b[A],E=I.start,S=I.count;for(let U=E,V=E+S;U<V;U+=3)M(e.getX(U+0)),M(e.getX(U+1)),M(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new Me,r=new Me,o=new Me,a=new Me,l=new Me,c=new Me,u=new Me,f=new Me;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),y=e.getX(p+1),d=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new gn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new Sn,ro=new Il,Qc=new po,sp=new Me,ef=new Me,tf=new Me,nf=new Me,T0=new Me,sf=new Me,rp=new Me,rf=new Me,St=class extends ti{constructor(e=new Ft,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sf.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(T0.fromBufferAttribute(f,e),o?sf.addScaledVector(T0,u):sf.addScaledVector(T0.sub(t),u))}t.add(sf)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qc.copy(i.boundingSphere),Qc.applyMatrix4(r),ro.copy(e.ray).recast(e.near),!(Qc.containsPoint(ro.origin)===!1&&(ro.intersectSphere(Qc,sp)===null||ro.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),ro.copy(e.ray).applyMatrix4(ip),!(i.boundingBox!==null&&ro.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ro)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],h=o[d.materialIndex],b=Math.max(d.start,m.start),_=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let x=b,L=_;x<L;x+=3){let T=a.getX(x),M=a.getX(x+1),A=a.getX(x+2);s=of(this,h,e,i,c,u,f,T,M,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let d=g,h=y;d<h;d+=3){let b=a.getX(d),_=a.getX(d+1),x=a.getX(d+2);s=of(this,o,e,i,c,u,f,b,_,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],h=o[d.materialIndex],b=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let x=b,L=_;x<L;x+=3){let T=x,M=x+1,A=x+2;s=of(this,h,e,i,c,u,f,T,M,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let d=g,h=y;d<h;d+=3){let b=d,_=d+1,x=d+2;s=of(this,o,e,i,c,u,f,b,_,x),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function o3(n,e,t,i,s,r,o,a){let l;if(e.side===ni?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===js,a),l===null)return null;rf.copy(a),rf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rf);return c<t.near||c>t.far?null:{distance:c,point:rf.clone(),object:n}}function of(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ef),n.getVertexPosition(l,tf),n.getVertexPosition(c,nf);let u=o3(n,e,t,i,ef,tf,nf,rp);if(u){let f=new Me;Xs.getBarycoord(rp,ef,tf,nf,f),s&&(u.uv=Xs.getInterpolatedAttribute(s,a,l,c,f,new nt)),r&&(u.uv1=Xs.getInterpolatedAttribute(r,a,l,c,f,new nt)),o&&(u.normal=Xs.getInterpolatedAttribute(o,a,l,c,f,new Me),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new Me,materialIndex:0};Xs.getNormal(ef,tf,nf,p.normal),u.face=p,u.barycoord=f}return u}var Gi=class n extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function g(y,d,h,b,_,x,L,T,M,A,w){let I=x/M,E=L/A,S=x/2,U=L/2,V=T/2,Y=M+1,F=A+1,G=0,D=0,H=new Me;for(let K=0;K<F;K++){let te=K*E-U;for(let fe=0;fe<Y;fe++){let Ae=fe*I-S;H[y]=Ae*b,H[d]=te*_,H[h]=V,c.push(H.x,H.y,H.z),H[y]=0,H[d]=0,H[h]=T>0?1:-1,u.push(H.x,H.y,H.z),f.push(fe/M),f.push(1-K/A),G+=1}}for(let K=0;K<A;K++)for(let te=0;te<M;te++){let fe=p+te+Y*K,Ae=p+te+Y*(K+1),oe=p+(te+1)+Y*(K+1),B=p+(te+1)+Y*K;l.push(fe,Ae,B),l.push(Ae,oe,B),D+=6}a.addGroup(m,D,w),m+=D,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function di(n){let e={};for(let t=0;t<n.length;t++){let i=Eo(n[t]);for(let s in i)e[s]=i[s]}return e}function a3(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function cd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qt.workingColorSpace}var Fh={clone:Eo,merge:di},l3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l3,this.fragmentShader=c3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=a3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},kl=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Sn,this.projectionMatrix=new Sn,this.projectionMatrixInverse=new Sn,this.coordinateSystem=Ms}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new Me,op=new nt,ap=new nt,Xn=class extends kl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(r0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mf*2*Math.atan(Math.tan(r0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,op,ap),t.subVectors(ap,op)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(r0*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},da=-90,pa=1,Af=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(da,pa,e,t);s.layers=this.layers,this.add(s);let r=new Xn(da,pa,e,t);r.layers=this.layers,this.add(r);let o=new Xn(da,pa,e,t);o.layers=this.layers,this.add(o);let a=new Xn(da,pa,e,t);a.layers=this.layers,this.add(a);let l=new Xn(da,pa,e,t);l.layers=this.layers,this.add(l);let c=new Xn(da,pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ms)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(f,p,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nl=class extends oi{constructor(e,t,i,s,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:wo,super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ef=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:er});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=Nn),new Af(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},rn=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},f3={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Me,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Me),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Me,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Me),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,i),h=this._getHandJoint(c,y);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f3)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var cs=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bf,this.updateRanges=[],this.version=0,this.uuid=Ys()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ys()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ys()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vi=new Me,mo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=_s(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_s(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_s(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_s(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_s(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Aa=class extends Ss{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma,Ml=new Me,ga=new Me,va=new Me,xa=new nt,Sl=new nt,fm=new Sn,af=new Me,wl=new Me,lf=new Me,lp=new nt,A0=new nt,cp=new nt,Fl=class extends ti{constructor(e=new Aa){if(super(),this.isSprite=!0,this.type="Sprite",ma===void 0){ma=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ta(t,5);ma.setIndex([0,1,2,0,2,3]),ma.setAttribute("position",new mo(i,3,0,!1)),ma.setAttribute("uv",new mo(i,2,3,!1))}this.geometry=ma,this.material=e,this.center=new nt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ga.setFromMatrixScale(this.matrixWorld),fm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ga.multiplyScalar(-va.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;cf(af.set(-.5,-.5,0),va,o,ga,s,r),cf(wl.set(.5,-.5,0),va,o,ga,s,r),cf(lf.set(.5,.5,0),va,o,ga,s,r),lp.set(0,0),A0.set(1,0),cp.set(1,1);let a=e.ray.intersectTriangle(af,wl,lf,!1,Ml);if(a===null&&(cf(wl.set(-.5,.5,0),va,o,ga,s,r),A0.set(0,1),a=e.ray.intersectTriangle(af,lf,wl,!1,Ml),a===null))return;let l=e.ray.origin.distanceTo(Ml);l<e.near||l>e.far||t.push({distance:l,point:Ml.clone(),uv:Xs.getInterpolation(Ml,af,wl,lf,lp,A0,cp,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function cf(n,e,t,i,s,r){xa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Sl.x=r*xa.x-s*xa.y,Sl.y=s*xa.x+r*xa.y):Sl.copy(xa),n.copy(e),n.x+=Sl.x,n.y+=Sl.y,n.applyMatrix4(fm)}var go=class extends oi{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ei,u=ei,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zl=class extends gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var E0=new Me,h3=new Me,u3=new zt,ys=class{constructor(e=new Me(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=E0.subVectors(i,t).cross(h3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(E0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||u3.getNormalMatrix(e),s=this.coplanarPoint(E0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oo=new po,ff=new Me,Ea=class{constructor(e=new ys,t=new ys,i=new ys,s=new ys,r=new ys,o=new ys){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ms){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],p=s[7],m=s[8],g=s[9],y=s[10],d=s[11],h=s[12],b=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,p-c,d-m,x-h).normalize(),i[1].setComponents(l+r,p+c,d+m,x+h).normalize(),i[2].setComponents(l+o,p+u,d+g,x+b).normalize(),i[3].setComponents(l-o,p-u,d-g,x-b).normalize(),i[4].setComponents(l-a,p-f,d-y,x-_).normalize(),t===Ms)i[5].setComponents(l+a,p+f,d+y,x+_).normalize();else if(t===Rl)i[5].setComponents(a,f,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(e){return oo.center.set(0,0,0),oo.radius=.7071067811865476,oo.applyMatrix4(e.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ff.x=s.normal.x>0?e.max.x:e.min.x,ff.y=s.normal.y>0?e.max.y:e.min.y,ff.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ff)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cf=class extends Ss{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new Sn,N0=new Il,hf=new po,uf=new Me,Bl=class extends ti{constructor(e=new Ft,t=new Cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hf.copy(i.boundingSphere),hf.applyMatrix4(s),hf.radius+=r,e.ray.intersectsSphere(hf)===!1)return;fp.copy(s).invert(),N0.copy(e.ray).applyMatrix4(fp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=p,y=m;g<y;g++){let d=c.getX(g);uf.fromBufferAttribute(f,d),hp(uf,d,l,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=p,y=m;g<y;g++)uf.fromBufferAttribute(f,g),hp(uf,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hp(n,e,t,i,s,r,o){let a=N0.distanceSqToPoint(n);if(a<t){let l=new Me;N0.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ol=class extends oi{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=ei,this.minFilter=ei,this.generateMipmaps=!1,this.needsUpdate=!0}};var Vn=class extends oi{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vl=class extends oi{constructor(e,t,i,s,r,o,a,l,c,u=lo){if(u!==lo&&u!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===lo&&(i=Fr),i===void 0&&u===ho&&(i=Ao),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ei,this.minFilter=l!==void 0?l:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new nt:new Me);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new Me,s=[],r=[],o=[],a=new Me,l=new Sn;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new Me)}r[0]=new Me,o[0]=new Me;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Wt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Wt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ca=class extends Ni{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new nt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*f+this.aX,c=p*f+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rf=class extends Ca{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var df=new Me,C0=new fd,R0=new fd,P0=new fd,Ur=class extends Ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Me){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(df.subVectors(s[0],s[1]).add(s[0]),c=df);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(df.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=df),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(u),m);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),C0.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,y,d),R0.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,y,d),P0.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,y,d)}else this.curveType==="catmullrom"&&(C0.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),R0.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),P0.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return i.set(C0.calc(l),R0.calc(l),P0.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function up(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function d3(n,e){let t=1-n;return t*t*e}function p3(n,e){return 2*(1-n)*n*e}function m3(n,e){return n*n*e}function Tl(n,e,t,i){return d3(n,e)+p3(n,t)+m3(n,i)}function g3(n,e){let t=1-n;return t*t*t*e}function v3(n,e){let t=1-n;return 3*t*t*n*e}function x3(n,e){return 3*(1-n)*n*n*e}function y3(n,e){return n*n*n*e}function Al(n,e,t,i,s){return g3(n,e)+v3(n,t)+x3(n,i)+y3(n,s)}var Gl=class extends Ni{constructor(e=new nt,t=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new nt){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Al(e,s.x,r.x,o.x,a.x),Al(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pf=class extends Ni{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Al(e,s.x,r.x,o.x,a.x),Al(e,s.y,r.y,o.y,a.y),Al(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends Ni{constructor(e=new nt,t=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new nt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new nt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},If=class extends Ni{constructor(e=new Me,t=new Me){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends Ni{constructor(e=new nt,t=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new nt){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(e,s.x,r.x,o.x),Tl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends Ni{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Tl(e,s.x,r.x,o.x),Tl(e,s.y,r.y,o.y),Tl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new nt){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(up(a,l.x,c.x,u.x,f.x),up(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new nt().fromArray(s))}return this}},Lf=Object.freeze({__proto__:null,ArcCurve:Rf,CatmullRomCurve3:Ur,CubicBezierCurve:Gl,CubicBezierCurve3:Pf,EllipseCurve:Ca,LineCurve:Hl,LineCurve3:If,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:ql,SplineCurve:Xl}),Df=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Lf[s.type]().fromJSON(s))}return this}},vo=class extends Df{constructor(e){super(),this.type="Path",this.currentPoint=new nt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hl(this.currentPoint.clone(),new nt(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Wl(this.currentPoint.clone(),new nt(e,t),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Gl(this.currentPoint.clone(),new nt(e,t),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Ca(e,t,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Yl=class n extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Me,u=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let m=i+f/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(a,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Hi=class n extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],m=[],g=0,y=[],d=i/2,h=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(p,3)),this.setAttribute("uv",new Mt(m,2));function b(){let x=new Me,L=new Me,T=0,M=(t-e)/i;for(let A=0;A<=r;A++){let w=[],I=A/r,E=I*(t-e)+e;for(let S=0;S<=s;S++){let U=S/s,V=U*l+a,Y=Math.sin(V),F=Math.cos(V);L.x=E*Y,L.y=-I*i+d,L.z=E*F,f.push(L.x,L.y,L.z),x.set(Y,M,F).normalize(),p.push(x.x,x.y,x.z),m.push(U,1-I),w.push(g++)}y.push(w)}for(let A=0;A<s;A++)for(let w=0;w<r;w++){let I=y[w][A],E=y[w+1][A],S=y[w+1][A+1],U=y[w][A+1];(e>0||w!==0)&&(u.push(I,E,U),T+=3),(t>0||w!==r-1)&&(u.push(E,S,U),T+=3)}c.addGroup(h,T,0),h+=T}function _(x){let L=g,T=new nt,M=new Me,A=0,w=x===!0?e:t,I=x===!0?1:-1;for(let S=1;S<=s;S++)f.push(0,d*I,0),p.push(0,I,0),m.push(.5,.5),g++;let E=g;for(let S=0;S<=s;S++){let V=S/s*l+a,Y=Math.cos(V),F=Math.sin(V);M.x=w*F,M.y=d*I,M.z=w*Y,f.push(M.x,M.y,M.z),p.push(0,I,0),T.x=Y*.5+.5,T.y=F*.5*I+.5,m.push(T.x,T.y),g++}for(let S=0;S<s;S++){let U=L+S,V=E+S;x===!0?u.push(V,V+1,U):u.push(V+1,V,U),A+=3}c.addGroup(h,A,x===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qs=class extends vo{constructor(e){super(e),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new vo().fromJSON(s))}return this}},F0=class{static triangulate(e,t,i=2){let s=t&&t.length,r=s?t[0]*i:e.length,o=hm(e,0,r,i,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,u,f,p,m,g;if(s&&(o=w3(e,t,o,i)),e.length>80*i){l=u=e[0],c=f=e[1];for(let y=i;y<r;y+=i)p=e[y],m=e[y+1],p<l&&(l=p),m<c&&(c=m),p>u&&(u=p),m>f&&(f=m);g=Math.max(u-l,f-c),g=g!==0?32767/g:0}return Zl(o,a,i,l,c,g,0),a}};function hm(n,e,t,i,s){let r,o;if(s===k3(n,e,t,i)>0)for(r=e;r<t;r+=i)o=dp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=dp(r,n[r],n[r+1],o);return o&&zh(o,o.next)&&(jl(o),o=o.next),o}function xo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zh(t,t.next)||In(t.prev,t,t.next)===0)){if(jl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Zl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&R3(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?b3(n,i,s,r):_3(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),jl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=M3(xo(n),e,t),Zl(n,e,t,i,s,r,2)):o===2&&S3(n,e,t,i,s,r):Zl(xo(n),e,t,i,s,r,1);break}}}function _3(n){let e=n.prev,t=n,i=n.next;if(In(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=m&&ya(s,a,r,l,o,c,g.x,g.y)&&In(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function b3(n,e,t,i){let s=n.prev,r=n,o=n.next;if(In(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,p=o.y,m=a<l?a<c?a:c:l<c?l:c,g=u<f?u<p?u:p:f<p?f:p,y=a>l?a>c?a:c:l>c?l:c,d=u>f?u>p?u:p:f>p?f:p,h=z0(m,g,e,t,i),b=z0(y,d,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=h&&x&&x.z<=b;){if(_.x>=m&&_.x<=y&&_.y>=g&&_.y<=d&&_!==s&&_!==o&&ya(a,u,l,f,c,p,_.x,_.y)&&In(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=m&&x.x<=y&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&ya(a,u,l,f,c,p,x.x,x.y)&&In(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=h;){if(_.x>=m&&_.x<=y&&_.y>=g&&_.y<=d&&_!==s&&_!==o&&ya(a,u,l,f,c,p,_.x,_.y)&&In(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=m&&x.x<=y&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&ya(a,u,l,f,c,p,x.x,x.y)&&In(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function M3(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!zh(s,r)&&um(s,i,i.next,r)&&Jl(s,r)&&Jl(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),jl(i),jl(i.next),i=n=r),i=i.next}while(i!==n);return xo(i)}function S3(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L3(o,a)){let l=dm(o,a);o=xo(o,o.next),l=xo(l,l.next),Zl(o,e,t,i,s,r,0),Zl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function w3(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=hm(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(I3(c));for(s.sort(T3),r=0;r<s.length;r++)t=A3(s[r],t);return t}function T3(n,e){return n.x-e.x}function A3(n,e){let t=E3(n,e);if(!t)return e;let i=dm(t,n);return xo(i,i.next),xo(t,t.next)}function E3(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>i&&(i=p,s=t.x<t.next.x?t:t.next,p===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&ya(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Jl(t,n)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&C3(s,t)))&&(s=t,u=f)),t=t.next;while(t!==a);return s}function C3(n,e){return In(n.prev,n,e.prev)<0&&In(e.next,n,n.next)<0}function R3(n,e,t,i){let s=n;do s.z===0&&(s.z=z0(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,P3(s)}function P3(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function z0(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function I3(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ya(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function L3(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!D3(n,e)&&(Jl(n,e)&&Jl(e,n)&&U3(n,e)&&(In(n.prev,n,e.prev)||In(n,e.prev,e))||zh(n,e)&&In(n.prev,n,n.next)>0&&In(e.prev,e,e.next)>0)}function In(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zh(n,e){return n.x===e.x&&n.y===e.y}function um(n,e,t,i){let s=mf(In(n,e,t)),r=mf(In(n,e,i)),o=mf(In(t,i,n)),a=mf(In(t,i,e));return!!(s!==r&&o!==a||s===0&&pf(n,t,e)||r===0&&pf(n,i,e)||o===0&&pf(t,n,i)||a===0&&pf(t,e,i))}function pf(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function mf(n){return n>0?1:n<0?-1:0}function D3(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&um(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Jl(n,e){return In(n.prev,n,n.next)<0?In(n,e,n.next)>=0&&In(n,n.prev,e)>=0:In(n,e,n.prev)<0||In(n,n.next,e)<0}function U3(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dm(n,e){let t=new B0(n.i,n.x,n.y),i=new B0(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function dp(n,e,t,i){let s=new B0(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function B0(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function k3(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Js=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];pp(e),mp(i,e);let o=e.length;t.forEach(pp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,mp(i,t[l]);let a=F0.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function pp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yo=class n extends Ft{constructor(e=new Qs([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:N3,_,x=!1,L,T,M,A;h&&(_=h.getSpacedPoints(u),x=!0,p=!1,L=h.computeFrenetFrames(u,!1),T=new Me,M=new Me,A=new Me),p||(d=0,m=0,g=0,y=0);let w=a.extractPoints(c),I=w.shape,E=w.holes;if(!Js.isClockWise(I)){I=I.reverse();for(let de=0,ce=E.length;de<ce;de++){let W=E[de];Js.isClockWise(W)&&(E[de]=W.reverse())}}let U=Js.triangulateShape(I,E),V=I;for(let de=0,ce=E.length;de<ce;de++){let W=E[de];I=I.concat(W)}function Y(de,ce,W){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(ce,W)}let F=I.length,G=U.length;function D(de,ce,W){let Te,Ee,Ne,Le=de.x-ce.x,je=de.y-ce.y,$e=W.x-de.x,N=W.y-de.y,k=Le*Le+je*je,ve=Le*N-je*$e;if(Math.abs(ve)>Number.EPSILON){let Se=Math.sqrt(k),Ce=Math.sqrt($e*$e+N*N),Ue=ce.x-je/Se,Ze=ce.y+Le/Se,Be=W.x-N/Ce,He=W.y+$e/Ce,Xe=((Be-Ue)*N-(He-Ze)*$e)/(Le*N-je*$e);Te=Ue+Le*Xe-de.x,Ee=Ze+je*Xe-de.y;let Ie=Te*Te+Ee*Ee;if(Ie<=2)return new nt(Te,Ee);Ne=Math.sqrt(Ie/2)}else{let Se=!1;Le>Number.EPSILON?$e>Number.EPSILON&&(Se=!0):Le<-Number.EPSILON?$e<-Number.EPSILON&&(Se=!0):Math.sign(je)===Math.sign(N)&&(Se=!0),Se?(Te=-je,Ee=Le,Ne=Math.sqrt(k)):(Te=Le,Ee=je,Ne=Math.sqrt(k/2))}return new nt(Te/Ne,Ee/Ne)}let H=[];for(let de=0,ce=V.length,W=ce-1,Te=de+1;de<ce;de++,W++,Te++)W===ce&&(W=0),Te===ce&&(Te=0),H[de]=D(V[de],V[W],V[Te]);let K=[],te,fe=H.concat();for(let de=0,ce=E.length;de<ce;de++){let W=E[de];te=[];for(let Te=0,Ee=W.length,Ne=Ee-1,Le=Te+1;Te<Ee;Te++,Ne++,Le++)Ne===Ee&&(Ne=0),Le===Ee&&(Le=0),te[Te]=D(W[Te],W[Ne],W[Le]);K.push(te),fe=fe.concat(te)}for(let de=0;de<d;de++){let ce=de/d,W=m*Math.cos(ce*Math.PI/2),Te=g*Math.sin(ce*Math.PI/2)+y;for(let Ee=0,Ne=V.length;Ee<Ne;Ee++){let Le=Y(V[Ee],H[Ee],Te);ne(Le.x,Le.y,-W)}for(let Ee=0,Ne=E.length;Ee<Ne;Ee++){let Le=E[Ee];te=K[Ee];for(let je=0,$e=Le.length;je<$e;je++){let N=Y(Le[je],te[je],Te);ne(N.x,N.y,-W)}}}let Ae=g+y;for(let de=0;de<F;de++){let ce=p?Y(I[de],fe[de],Ae):I[de];x?(M.copy(L.normals[0]).multiplyScalar(ce.x),T.copy(L.binormals[0]).multiplyScalar(ce.y),A.copy(_[0]).add(M).add(T),ne(A.x,A.y,A.z)):ne(ce.x,ce.y,0)}for(let de=1;de<=u;de++)for(let ce=0;ce<F;ce++){let W=p?Y(I[ce],fe[ce],Ae):I[ce];x?(M.copy(L.normals[de]).multiplyScalar(W.x),T.copy(L.binormals[de]).multiplyScalar(W.y),A.copy(_[de]).add(M).add(T),ne(A.x,A.y,A.z)):ne(W.x,W.y,f/u*de)}for(let de=d-1;de>=0;de--){let ce=de/d,W=m*Math.cos(ce*Math.PI/2),Te=g*Math.sin(ce*Math.PI/2)+y;for(let Ee=0,Ne=V.length;Ee<Ne;Ee++){let Le=Y(V[Ee],H[Ee],Te);ne(Le.x,Le.y,f+W)}for(let Ee=0,Ne=E.length;Ee<Ne;Ee++){let Le=E[Ee];te=K[Ee];for(let je=0,$e=Le.length;je<$e;je++){let N=Y(Le[je],te[je],Te);x?ne(N.x,N.y+_[u-1].y,_[u-1].x+W):ne(N.x,N.y,f+W)}}}oe(),B();function oe(){let de=s.length/3;if(p){let ce=0,W=F*ce;for(let Te=0;Te<G;Te++){let Ee=U[Te];ie(Ee[2]+W,Ee[1]+W,Ee[0]+W)}ce=u+d*2,W=F*ce;for(let Te=0;Te<G;Te++){let Ee=U[Te];ie(Ee[0]+W,Ee[1]+W,Ee[2]+W)}}else{for(let ce=0;ce<G;ce++){let W=U[ce];ie(W[2],W[1],W[0])}for(let ce=0;ce<G;ce++){let W=U[ce];ie(W[0]+F*u,W[1]+F*u,W[2]+F*u)}}i.addGroup(de,s.length/3-de,0)}function B(){let de=s.length/3,ce=0;se(V,ce),ce+=V.length;for(let W=0,Te=E.length;W<Te;W++){let Ee=E[W];se(Ee,ce),ce+=Ee.length}i.addGroup(de,s.length/3-de,1)}function se(de,ce){let W=de.length;for(;--W>=0;){let Te=W,Ee=W-1;Ee<0&&(Ee=de.length-1);for(let Ne=0,Le=u+d*2;Ne<Le;Ne++){let je=F*Ne,$e=F*(Ne+1),N=ce+Te+je,k=ce+Ee+je,ve=ce+Ee+$e,Se=ce+Te+$e;_e(N,k,ve,Se)}}}function ne(de,ce,W){l.push(de),l.push(ce),l.push(W)}function ie(de,ce,W){re(de),re(ce),re(W);let Te=s.length/3,Ee=b.generateTopUV(i,s,Te-3,Te-2,Te-1);le(Ee[0]),le(Ee[1]),le(Ee[2])}function _e(de,ce,W,Te){re(de),re(ce),re(Te),re(ce),re(W),re(Te);let Ee=s.length/3,Ne=b.generateSideWallUV(i,s,Ee-6,Ee-3,Ee-2,Ee-1);le(Ne[0]),le(Ne[1]),le(Ne[3]),le(Ne[1]),le(Ne[2]),le(Ne[3])}function re(de){s.push(l[de*3+0]),s.push(l[de*3+1]),s.push(l[de*3+2])}function le(de){r.push(de.x),r.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return F3(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lf[s.type]().fromJSON(s)),new n(i,e.options)}},N3={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],p=e[s*3],m=e[s*3+1],g=e[s*3+2],y=e[r*3],d=e[r*3+1],h=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-f),new nt(p,1-g),new nt(y,1-h)]:[new nt(a,1-l),new nt(u,1-f),new nt(m,1-g),new nt(d,1-h)]}};function F3(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cn=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,f=e/a,p=t/l,m=[],g=[],y=[],d=[];for(let h=0;h<u;h++){let b=h*p-o;for(let _=0;_<c;_++){let x=_*f-r;g.push(x,-b,0),y.push(0,0,1),d.push(_/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let _=b+c*h,x=b+c*(h+1),L=b+1+c*(h+1),T=b+1+c*h;m.push(_,x,T),m.push(x,L,T)}this.setIndex(m),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var $l=class n extends Ft{constructor(e=new Qs([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(u){let f=s.length/3,p=u.extractPoints(t),m=p.shape,g=p.holes;Js.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,h=g.length;d<h;d++){let b=g[d];Js.isClockWise(b)===!0&&(g[d]=b.reverse())}let y=Js.triangulateShape(m,g);for(let d=0,h=g.length;d<h;d++){let b=g[d];m=m.concat(b)}for(let d=0,h=m.length;d<h;d++){let b=m[d];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let d=0,h=y.length;d<h;d++){let b=y[d],_=b[0]+f,x=b[1]+f,L=b[2]+f;i.push(_,x,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z3(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function z3(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var _o=class n extends Ft{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new Me,p=new Me,m=[],g=[],y=[],d=[];for(let h=0;h<=i;h++){let b=[],_=h/i,x=0;h===0&&o===0?x=.5/t:h===i&&l===Math.PI&&(x=-.5/t);for(let L=0;L<=t;L++){let T=L/t;f.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),d.push(T+x,1-_),b.push(c++)}u.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let _=u[h][b+1],x=u[h][b],L=u[h+1][b],T=u[h+1][b+1];(h!==0||o>0)&&m.push(_,x,T),(h!==i-1||l<Math.PI)&&m.push(x,L,T)}this.setIndex(m),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bo=class n extends Ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new Me,f=new Me,p=new Me;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let y=g/s*r,d=m/i*Math.PI*2;f.x=(e+t*Math.cos(d))*Math.cos(y),f.y=(e+t*Math.cos(d))*Math.sin(y),f.z=t*Math.sin(d),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let y=(s+1)*m+g-1,d=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,b=(s+1)*m+g;o.push(y,d,b),o.push(d,h,b)}this.setIndex(o),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kl=class n extends Ft{constructor(e=new ql(new Me(-1,-1,0),new Me(-1,1,0),new Me(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Me,l=new Me,c=new nt,u=new Me,f=[],p=[],m=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(p,3)),this.setAttribute("uv",new Mt(m,2));function y(){for(let _=0;_<t;_++)d(_);d(r===!1?t:0),b(),h()}function d(_){u=e.getPointAt(_/t,u);let x=o.normals[_],L=o.binormals[_];for(let T=0;T<=s;T++){let M=T/s*Math.PI*2,A=Math.sin(M),w=-Math.cos(M);l.x=w*x.x+A*L.x,l.y=w*x.y+A*L.y,l.z=w*x.z+A*L.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let L=(s+1)*(_-1)+(x-1),T=(s+1)*_+(x-1),M=(s+1)*_+x,A=(s+1)*(_-1)+x;g.push(L,T,A),g.push(T,M,A)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Lf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Wi=class extends Ss{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new It(16777215),this.specular=new It(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rd,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Uf=class extends Ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kf=class extends Ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gf(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function B3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mo=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nf=class extends Mo{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L0,endingEnd:L0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case D0:r=e,a=2*t-i;break;case U0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case D0:o=e,l=2*i-t;break;case U0:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),y=g*g,d=y*g,h=-p*d+2*p*y-p*g,b=(1+p)*d+(-1.5-2*p)*y+(-.5+p)*g+1,_=(-1-m)*d+(1.5+m)*y+.5*g,x=m*d-m*y;for(let L=0;L!==a;++L)r[L]=h*o[u+L]+b*o[c+L]+_*o[l+L]+x*o[f+L];return r}},Ff=class extends Mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*u;return r}},zf=class extends Mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gf(t,this.TimeBufferType),this.values=gf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gf(e.times,Array),values:gf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case El:t=this.InterpolantFactoryMethodDiscrete;break;case _f:t=this.InterpolantFactoryMethodLinear;break;case vf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return El;case this.InterpolantFactoryMethodLinear:return _f;case this.InterpolantFactoryMethodSmooth:return vf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&B3(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vf,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,p=f-i,m=f+i;for(let g=0;g!==i;++g){let y=t[f+g];if(y!==t[p+g]||y!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=_f;var kr=class extends qi{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=El;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bf=class extends qi{};Bf.prototype.ValueTypeName="color";var Of=class extends qi{};Of.prototype.ValueTypeName="number";var Vf=class extends Mo{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ks.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ql=class extends qi{InterpolantFactoryMethodLinear(e){return new Vf(this.times,this.values,this.getValueSize(),e)}};Ql.prototype.ValueTypeName="quaternion";Ql.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends qi{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=El;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gf=class extends qi{};Gf.prototype.ValueTypeName="vector";var O0={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Hf=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},pm=new Hf,Ra=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wf=class extends Ra{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=O0.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ma("img");function l(){u(),O0.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ec=class extends Ra{constructor(e){super(e)}load(e,t,i,s){let r=new oi,o=new Wf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},tc=class extends ti{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new It(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},So=class extends tc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},I0=new Sn,gp=new Me,vp=new Me,V0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),I0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(I0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(I0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ws=class extends kl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},G0=class extends V0{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new G0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nc=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qf=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var hd="\\[\\]\\.:\\/",O3=new RegExp("["+hd+"]","g"),ud="[^"+hd+"]",V3="[^"+hd.replace("\\.","")+"]",G3=/((?:WC+[\/:])*)/.source.replace("WC",ud),H3=/(WCOD+)?/.source.replace("WCOD",V3),W3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),q3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),X3=new RegExp("^"+G3+H3+W3+q3+"$"),Y3=["material","materials","bones","map"],H0=class{constructor(e,t,i){let s=i||Mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Mn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O3,"")}static parseTrackName(e){let t=X3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Y3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mn.Composite=H0;Mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mn.prototype.GetterByBindingType=[Mn.prototype._getValue_direct,Mn.prototype._getValue_array,Mn.prototype._getValue_arrayElement,Mn.prototype._getValue_toArray];Mn.prototype.SetterByBindingTypeAndVersioning=[[Mn.prototype._setValue_direct,Mn.prototype._setValue_direct_setNeedsUpdate,Mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_array,Mn.prototype._setValue_array_setNeedsUpdate,Mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_arrayElement,Mn.prototype._setValue_arrayElement_setNeedsUpdate,Mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mn.prototype._setValue_fromArray,Mn.prototype._setValue_fromArray_setNeedsUpdate,Mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sb=new Float32Array(1);function dd(n,e,t,i){let s=Z3(i);switch(t){case K0:return n*e;case ed:return n*e;case td:return n*e*2;case nd:return n*e/s.components*s.byteLength;case ah:return n*e/s.components*s.byteLength;case id:return n*e*2/s.components*s.byteLength;case lh:return n*e*2/s.components*s.byteLength;case Q0:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case ch:return n*e*4/s.components*s.byteLength;case rc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ac:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:case dh:return Math.max(n,16)*Math.max(e,8)/4;case fh:case uh:return Math.max(n,8)*Math.max(e,8)/2;case ph:case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case cc:case Ih:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case sd:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uh:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z3(n){switch(n){case Xi:case J0:return{byteLength:1,components:1};case Pa:case j0:case Ia:return{byteLength:2,components:1};case rh:case oh:return{byteLength:2,components:4};case Fr:case sh:case Es:return{byteLength:4,components:1};case $0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function J3(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<f.length;m++){let g=f[p],y=f[m];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,f[p]=y)}f.length=p+1;for(let m=0,g=f.length;m<g;m++){let y=f[m];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var j3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$3=`#ifdef USE_ALPHAHASH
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
#endif`,K3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cv=`#ifdef USE_IRIDESCENCE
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
#endif`,fv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,_v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,Zv=`struct PhysicalMaterial {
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
}`,Jv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t5=`#include <common>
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
}`,n5=`#if DEPTH_PACKING == 3200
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
}`,i5=`#define DISTANCE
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
}`,s5=`#define DISTANCE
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
}`,r5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a5=`uniform float scale;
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
}`,l5=`uniform vec3 diffuse;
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
}`,c5=`#include <common>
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
}`,f5=`uniform vec3 diffuse;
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
}`,h5=`#define LAMBERT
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
}`,u5=`#define LAMBERT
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
}`,d5=`#define MATCAP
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
}`,p5=`#define MATCAP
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
}`,m5=`#define NORMAL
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
}`,g5=`#define NORMAL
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
}`,v5=`#define PHONG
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
}`,x5=`#define PHONG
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
}`,y5=`#define STANDARD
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
}`,_5=`#define STANDARD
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
}`,b5=`#define TOON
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
}`,M5=`#define TOON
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
}`,S5=`uniform float size;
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
}`,w5=`uniform vec3 diffuse;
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
}`,T5=`#include <common>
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
}`,A5=`uniform vec3 color;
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
}`,E5=`uniform float rotation;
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
}`,C5=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:j3,alphahash_pars_fragment:$3,alphamap_fragment:K3,alphamap_pars_fragment:Q3,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:lv,iridescence_fragment:cv,bumpmap_pars_fragment:fv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:uv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:vv,color_vertex:xv,common:yv,cube_uv_reflection_fragment:_v,defaultnormal_vertex:bv,displacementmap_pars_vertex:Mv,displacementmap_vertex:Sv,emissivemap_fragment:wv,emissivemap_pars_fragment:Tv,colorspace_fragment:Av,colorspace_pars_fragment:Ev,envmap_fragment:Cv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Gv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:kv,fog_pars_fragment:Nv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:zv,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:Ov,lights_pars_begin:Vv,lights_toon_fragment:Hv,lights_toon_pars_fragment:Wv,lights_phong_fragment:qv,lights_phong_pars_fragment:Xv,lights_physical_fragment:Yv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:jv,lights_fragment_end:$v,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:fx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:vx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Mx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Ex,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:kx,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:zx,specularmap_fragment:Bx,specularmap_pars_fragment:Ox,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Hx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:jx,backgroundCube_vert:$x,backgroundCube_frag:Kx,cube_vert:Qx,cube_frag:e5,depth_vert:t5,depth_frag:n5,distanceRGBA_vert:i5,distanceRGBA_frag:s5,equirect_vert:r5,equirect_frag:o5,linedashed_vert:a5,linedashed_frag:l5,meshbasic_vert:c5,meshbasic_frag:f5,meshlambert_vert:h5,meshlambert_frag:u5,meshmatcap_vert:d5,meshmatcap_frag:p5,meshnormal_vert:m5,meshnormal_frag:g5,meshphong_vert:v5,meshphong_frag:x5,meshphysical_vert:y5,meshphysical_frag:_5,meshtoon_vert:b5,meshtoon_frag:M5,points_vert:S5,points_frag:w5,shadow_vert:T5,shadow_frag:A5,sprite_vert:E5,sprite_frag:C5},dt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Cs={basic:{uniforms:di([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:di([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new It(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:di([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:di([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:di([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new It(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:di([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:di([dt.points,dt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:di([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:di([dt.common,dt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:di([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:di([dt.sprite,dt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:di([dt.common,dt.displacementmap,{referencePosition:{value:new Me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:di([dt.lights,dt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Cs.physical={uniforms:di([Cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Bh={r:0,b:0,g:0},Co=new ls,R5=new Sn;function P5(n,e,t,i,s,r,o){let a=new It(0),l=r===!0?0:1,c,u,f=null,p=0,m=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,L=g(_);L===null?h(a,l):L&&L.isColor&&(h(L,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(_,x){let L=g(x);L&&(L.isCubeTexture||L.mapping===ic)?(u===void 0&&(u=new St(new Gi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Eo(Cs.backgroundCube.uniforms),vertexShader:Cs.backgroundCube.vertexShader,fragmentShader:Cs.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Co.copy(x.backgroundRotation),Co.x*=-1,Co.y*=-1,Co.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Co.y*=-1,Co.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(R5.makeRotationFromEuler(Co)),u.material.toneMapped=Qt.getTransfer(L.colorSpace)!==fn,(f!==L||p!==L.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=L,p=L.version,m=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new St(new cn(2,2),new jt({name:"BackgroundMaterial",uniforms:Eo(Cs.background.uniforms),vertexShader:Cs.background.vertexShader,fragmentShader:Cs.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(L.colorSpace)!==fn,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(f!==L||p!==L.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=L,p=L.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function h(_,x){_.getRGB(Bh,cd(n)),i.buffers.color.setClear(Bh.r,Bh.g,Bh.b,x,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,h(a,l)},render:y,addToRenderList:d,dispose:b}}function I5(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(I,E,S,U,V){let Y=!1,F=f(U,S,E);r!==F&&(r=F,c(r.object)),Y=m(I,U,S,V),Y&&g(I,U,S,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(I,E,S,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function f(I,E,S){let U=S.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let Y=V[E.id];Y===void 0&&(Y={},V[E.id]=Y);let F=Y[U];return F===void 0&&(F=p(l()),Y[U]=F),F}function p(I){let E=[],S=[],U=[];for(let V=0;V<t;V++)E[V]=0,S[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:S,attributeDivisors:U,object:I,attributes:{},index:null}}function m(I,E,S,U){let V=r.attributes,Y=E.attributes,F=0,G=S.getAttributes();for(let D in G)if(G[D].location>=0){let K=V[D],te=Y[D];if(te===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(te=I.instanceColor)),K===void 0||K.attribute!==te||te&&K.data!==te.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(I,E,S,U){let V={},Y=E.attributes,F=0,G=S.getAttributes();for(let D in G)if(G[D].location>=0){let K=Y[D];K===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let te={};te.attribute=K,K&&K.data&&(te.data=K.data),V[D]=te,F++}r.attributes=V,r.attributesNum=F,r.index=U}function y(){let I=r.newAttributes;for(let E=0,S=I.length;E<S;E++)I[E]=0}function d(I){h(I,0)}function h(I,E){let S=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;S[I]=1,U[I]===0&&(n.enableVertexAttribArray(I),U[I]=1),V[I]!==E&&(n.vertexAttribDivisor(I,E),V[I]=E)}function b(){let I=r.newAttributes,E=r.enabledAttributes;for(let S=0,U=E.length;S<U;S++)E[S]!==I[S]&&(n.disableVertexAttribArray(S),E[S]=0)}function _(I,E,S,U,V,Y,F){F===!0?n.vertexAttribIPointer(I,E,S,V,Y):n.vertexAttribPointer(I,E,S,U,V,Y)}function x(I,E,S,U){y();let V=U.attributes,Y=S.getAttributes(),F=E.defaultAttributeValues;for(let G in Y){let D=Y[G];if(D.location>=0){let H=V[G];if(H===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(H=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(H=I.instanceColor)),H!==void 0){let K=H.normalized,te=H.itemSize,fe=e.get(H);if(fe===void 0)continue;let Ae=fe.buffer,oe=fe.type,B=fe.bytesPerElement,se=oe===n.INT||oe===n.UNSIGNED_INT||H.gpuType===sh;if(H.isInterleavedBufferAttribute){let ne=H.data,ie=ne.stride,_e=H.offset;if(ne.isInstancedInterleavedBuffer){for(let re=0;re<D.locationSize;re++)h(D.location+re,ne.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let re=0;re<D.locationSize;re++)d(D.location+re);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let re=0;re<D.locationSize;re++)_(D.location+re,te/D.locationSize,oe,K,ie*B,(_e+te/D.locationSize*re)*B,se)}else{if(H.isInstancedBufferAttribute){for(let ne=0;ne<D.locationSize;ne++)h(D.location+ne,H.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ne=0;ne<D.locationSize;ne++)d(D.location+ne);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let ne=0;ne<D.locationSize;ne++)_(D.location+ne,te/D.locationSize,oe,K,te*B,te/D.locationSize*ne*B,se)}}else if(F!==void 0){let K=F[G];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(D.location,K);break;case 3:n.vertexAttrib3fv(D.location,K);break;case 4:n.vertexAttrib4fv(D.location,K);break;default:n.vertexAttrib1fv(D.location,K)}}}}b()}function L(){A();for(let I in i){let E=i[I];for(let S in E){let U=E[S];for(let V in U)u(U[V].object),delete U[V];delete E[S]}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let E=i[I.id];for(let S in E){let U=E[S];for(let V in U)u(U[V].object),delete U[V];delete E[S]}delete i[I.id]}function M(I){for(let E in i){let S=i[E];if(S[I.id]===void 0)continue;let U=S[I.id];for(let V in U)u(U[V].object),delete U[V];delete S[I.id]}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:M,initAttributes:y,enableAttribute:d,disableUnusedAttributes:b}}function L5(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,p){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,f);let g=0;for(let y=0;y<f;y++)g+=u[y]*p[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D5(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==ui&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let A=M===Ia&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Xi&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Es&&!A)}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:L,maxSamples:T}}function U5(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ys,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,h=n.get(f);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{let b=r?0:i,_=b*4,x=h.clippingState||null;l.value=x,x=u(g,p,_,m);for(let L=0;L!==_;++L)x[L]=t[L];h.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,m,g){let y=f!==null?f.length:0,d=null;if(y!==0){if(d=l.value,g!==!0||d===null){let h=m+y*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(d===null||d.length<h)&&(d=new Float32Array(h));for(let _=0,x=m;_!==y;++_,x+=4)o.copy(f[_]).applyMatrix4(b,a),o.normal.toArray(d,x),d[x+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}function k5(n){let e=new WeakMap;function t(o,a){return a===th?o.mapping=wo:a===nh&&(o.mapping=To),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===th||a===nh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ef(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Da=4,mm=[.125,.215,.35,.446,.526,.582],Io=20,pd=new ws,gm=new It,md=null,gd=0,vd=0,xd=!1,Po=(1+Math.sqrt(5))/2,La=1/Po,vm=[new Me(-Po,La,0),new Me(Po,La,0),new Me(-La,0,Po),new Me(La,0,Po),new Me(0,Po,-La),new Me(0,Po,La),new Me(-1,1,-1),new Me(1,1,-1),new Me(-1,1,1),new Me(1,1,1)],N5=new Me,Gh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=N5}=r;md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(md,gd,vd),this._renderer.xr.enabled=xd,e.scissorTest=!1,Oh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wo||e.mapping===To?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),md=this._renderer.getRenderTarget(),gd=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Ia,format:ui,colorSpace:uo,depthBuffer:!1},s=xm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F5(r)),this._blurMaterial=z5(r,e,t)}return s}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,pd)}_sceneToCubeUV(e,t,i,s,r){let l=new Xn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(gm),f.toneMapping=tr,f.autoClear=!1;let g=new En({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),y=new St(new Gi,g),d=!1,h=e.background;h?h.isColor&&(g.color.copy(h),e.background=null,d=!0):(g.color.copy(gm),d=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let x=this._cubeSize;Oh(s,_*x,b>2?x:0,x,x),f.setRenderTarget(s),d&&f.render(y,l),f.render(e,l)}y.geometry.dispose(),y.material.dispose(),f.toneMapping=m,f.autoClear=p,e.background=h}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===wo||e.mapping===To;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ym());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Oh(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,pd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vm[(s-r-1)%vm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new St(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Io-1),y=r/g,d=isFinite(r)?1+Math.floor(u*y):Io;d>Io&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Io}`);let h=[],b=0;for(let M=0;M<Io;++M){let A=M/y,w=Math.exp(-A*A/2);h.push(w),M===0?b+=w:M<d&&(b+=2*w)}for(let M=0;M<h.length;M++)h[M]=h[M]/b;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;let x=this._sizeLods[s],L=3*x*(s>_-Da?s-_+Da:0),T=4*(this._cubeSize-x);Oh(t,L,T,3*x,2*x),l.setRenderTarget(t),l.render(f,pd)}};function F5(n){let e=[],t=[],i=[],s=n,r=n-Da+1+mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Da?l=mm[o-n+Da-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,y=3,d=2,h=1,b=new Float32Array(y*g*m),_=new Float32Array(d*g*m),x=new Float32Array(h*g*m);for(let T=0;T<m;T++){let M=T%3*2/3-1,A=T>2?0:-1,w=[M,A,0,M+2/3,A,0,M+2/3,A+1,0,M,A,0,M+2/3,A+1,0,M,A+1,0];b.set(w,y*g*T),_.set(p,d*g*T);let I=[T,T,T,T,T,T];x.set(I,h*g*T)}let L=new Ft;L.setAttribute("position",new gn(b,y)),L.setAttribute("uv",new gn(_,d)),L.setAttribute("faceIndex",new gn(x,h)),e.push(L),s>Da&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function xm(n,e,t){let i=new xi(n,e,t);return i.texture.mapping=ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oh(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function z5(n,e,t){let i=new Float32Array(Io),s=new Me(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:Io,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function ym(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cd(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function _m(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function Cd(){return`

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
	`}function B5(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===th||l===nh,u=l===wo||l===To;if(c||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Gh(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Gh(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function O5(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function V5(n,e,t,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let m in p)e.update(p[m],n.ARRAY_BUFFER)}function c(f){let p=[],m=f.index,g=f.attributes.position,y=0;if(m!==null){let b=m.array;y=m.version;for(let _=0,x=b.length;_<x;_+=3){let L=b[_+0],T=b[_+1],M=b[_+2];p.push(L,T,T,M,M,L)}}else if(g!==void 0){let b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let L=_+0,T=_+1,M=_+2;p.push(L,T,T,M,M,L)}}else return;let d=new(ld(p)?Ul:Dl)(p,1);d.version=y;let h=r.get(f);h&&e.remove(h),r.set(f,d)}function u(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function G5(n,e,t){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),t.update(m,i,1)}function c(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,p*o,g),t.update(m,i,g))}function u(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let d=0;for(let h=0;h<g;h++)d+=m[h];t.update(d,i,1)}function f(p,m,g,y){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<p.length;h++)c(p[h]/o,m[h],y[h]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,y,0,g);let h=0;for(let b=0;b<g;b++)h+=m[b]*y[b];t.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function H5(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function W5(n,e,t){let i=new WeakMap,s=new qt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==f){let w=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,L=1;x>e.maxTextureSize&&(L=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*L*4*f),M=new Pl(T,x,L,f);M.type=Es,M.needsUpdate=!0;let A=_*4;for(let I=0;I<f;I++){let E=d[I],S=h[I],U=b[I],V=x*L*4*I;for(let Y=0;Y<E.count;Y++){let F=Y*A;m===!0&&(s.fromBufferAttribute(E,Y),T[V+F+0]=s.x,T[V+F+1]=s.y,T[V+F+2]=s.z,T[V+F+3]=0),g===!0&&(s.fromBufferAttribute(S,Y),T[V+F+4]=s.x,T[V+F+5]=s.y,T[V+F+6]=s.z,T[V+F+7]=0),y===!0&&(s.fromBufferAttribute(U,Y),T[V+F+8]=s.x,T[V+F+9]=s.y,T[V+F+10]=s.z,T[V+F+11]=U.itemSize===4?s.w:1)}}p={count:f,texture:M,size:new nt(x,L)},i.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function q5(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Bm=new oi,bm=new Vl(1,1),Om=new Pl,Vm=new Tf,Gm=new Nl,Mm=[],Sm=[],wm=new Float32Array(16),Tm=new Float32Array(9),Am=new Float32Array(4);function ka(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wh(n,e){let t=Sm[e];t===void 0&&(t=new Int32Array(e),Sm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X5(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;n.uniform2fv(this.addr,e),Zn(t,e)}}function Z5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yn(t,e))return;n.uniform3fv(this.addr,e),Zn(t,e)}}function J5(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;n.uniform4fv(this.addr,e),Zn(t,e)}}function j5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zn(t,e)}else{if(Yn(t,i))return;Am.set(i),n.uniformMatrix2fv(this.addr,!1,Am),Zn(t,i)}}function $5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zn(t,e)}else{if(Yn(t,i))return;Tm.set(i),n.uniformMatrix3fv(this.addr,!1,Tm),Zn(t,i)}}function K5(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zn(t,e)}else{if(Yn(t,i))return;wm.set(i),n.uniformMatrix4fv(this.addr,!1,wm),Zn(t,i)}}function Q5(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;n.uniform2iv(this.addr,e),Zn(t,e)}}function t4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;n.uniform3iv(this.addr,e),Zn(t,e)}}function n4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;n.uniform4iv(this.addr,e),Zn(t,e)}}function i4(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yn(t,e))return;n.uniform2uiv(this.addr,e),Zn(t,e)}}function r4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yn(t,e))return;n.uniform3uiv(this.addr,e),Zn(t,e)}}function o4(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yn(t,e))return;n.uniform4uiv(this.addr,e),Zn(t,e)}}function a4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bm.compareFunction=od,r=bm):r=Bm,t.setTexture2D(e||r,s)}function l4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vm,s)}function c4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gm,s)}function f4(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Om,s)}function h4(n){switch(n){case 5126:return X5;case 35664:return Y5;case 35665:return Z5;case 35666:return J5;case 35674:return j5;case 35675:return $5;case 35676:return K5;case 5124:case 35670:return Q5;case 35667:case 35671:return e4;case 35668:case 35672:return t4;case 35669:case 35673:return n4;case 5125:return i4;case 36294:return s4;case 36295:return r4;case 36296:return o4;case 35678:case 36198:case 36298:case 36306:case 35682:return a4;case 35679:case 36299:case 36307:return l4;case 35680:case 36300:case 36308:case 36293:return c4;case 36289:case 36303:case 36311:case 36292:return f4}}function u4(n,e){n.uniform1fv(this.addr,e)}function d4(n,e){let t=ka(e,this.size,2);n.uniform2fv(this.addr,t)}function p4(n,e){let t=ka(e,this.size,3);n.uniform3fv(this.addr,t)}function m4(n,e){let t=ka(e,this.size,4);n.uniform4fv(this.addr,t)}function g4(n,e){let t=ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v4(n,e){let t=ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function x4(n,e){let t=ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y4(n,e){n.uniform1iv(this.addr,e)}function _4(n,e){n.uniform2iv(this.addr,e)}function b4(n,e){n.uniform3iv(this.addr,e)}function M4(n,e){n.uniform4iv(this.addr,e)}function S4(n,e){n.uniform1uiv(this.addr,e)}function w4(n,e){n.uniform2uiv(this.addr,e)}function T4(n,e){n.uniform3uiv(this.addr,e)}function A4(n,e){n.uniform4uiv(this.addr,e)}function E4(n,e,t){let i=this.cache,s=e.length,r=Wh(t,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Bm,r[o])}function C4(n,e,t){let i=this.cache,s=e.length,r=Wh(t,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vm,r[o])}function R4(n,e,t){let i=this.cache,s=e.length,r=Wh(t,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Gm,r[o])}function P4(n,e,t){let i=this.cache,s=e.length,r=Wh(t,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Zn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Om,r[o])}function I4(n){switch(n){case 5126:return u4;case 35664:return d4;case 35665:return p4;case 35666:return m4;case 35674:return g4;case 35675:return v4;case 35676:return x4;case 5124:case 35670:return y4;case 35667:case 35671:return _4;case 35668:case 35672:return b4;case 35669:case 35673:return M4;case 5125:return S4;case 36294:return w4;case 36295:return T4;case 36296:return A4;case 35678:case 36198:case 36298:case 36306:case 35682:return E4;case 35679:case 36299:case 36307:return C4;case 35680:case 36300:case 36308:case 36293:return R4;case 36289:case 36303:case 36311:case 36292:return P4}}var _d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h4(t.type)}},bd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I4(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},yd=/(\w+)(\])?(\[|\.)?/g;function Em(n,e){n.seq.push(e),n.map[e.id]=e}function L4(n,e,t){let i=n.name,s=i.length;for(yd.lastIndex=0;;){let r=yd.exec(i),o=yd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Em(t,c===void 0?new _d(a,n,e):new bd(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Md(a),Em(t,f)),t=f}}}var Ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);L4(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var D4=37297,U4=0;function k4(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Rm=new zt;function N4(n){Qt._getMatrix(Rm,Qt.workingColorSpace,n);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(Qt.getTransfer(n)){case Cl:return[e,"LinearTransferOETF"];case fn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+k4(n.getShaderSource(e),o)}else return s}function F4(n,e){let t=N4(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z4(n,e){let t;switch(e){case Vp:t="Linear";break;case Gp:t="Reinhard";break;case Hp:t="Cineon";break;case Wp:t="ACESFilmic";break;case Xp:t="AgX";break;case Yp:t="Neutral";break;case qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vh=new Me;function B4(){Qt.getLuminanceCoefficients(Vh);let n=Vh.x.toFixed(4),e=Vh.y.toFixed(4),t=Vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fc).join(`
`)}function V4(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G4(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function fc(n){return n!==""}function Im(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(H4,q4)}var W4=new Map;function q4(n,e){let t=Gt[e];if(t===void 0){let i=W4.get(e);if(i!==void 0)t=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Sd(t)}var X4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(n){return n.replace(X4,Y4)}function Y4(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Um(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Z4(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===q0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===As&&(e="SHADOWMAP_TYPE_VSM"),e}function J4(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wo:case To:e="ENVMAP_TYPE_CUBE";break;case ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j4(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case To:e="ENVMAP_MODE_REFRACTION";break}return e}function $4(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eh:e="ENVMAP_BLENDING_MULTIPLY";break;case Bp:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function K4(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Q4(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Z4(t),c=J4(t),u=j4(t),f=$4(t),p=K4(t),m=O4(t),g=V4(r),y=s.createProgram(),d,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fc).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(fc).join(`
`),h.length>0&&(h+=`
`)):(d=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fc).join(`
`),h=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?Gt.tonemapping_pars_fragment:"",t.toneMapping!==tr?z4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,F4("linearToOutputTexel",t.outputColorSpace),B4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fc).join(`
`)),o=Sd(o),o=Im(o,t),o=Lm(o,t),a=Sd(a),a=Im(a,t),a=Lm(a,t),o=Dm(o),a=Dm(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let _=b+d+o,x=b+h+a,L=Cm(s,s.VERTEX_SHADER,_),T=Cm(s,s.FRAGMENT_SHADER,x);s.attachShader(y,L),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function M(E){if(n.debug.checkShaderErrors){let S=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(L).trim(),V=s.getShaderInfoLog(T).trim(),Y=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,L,T);else{let G=Pm(s,L,"vertex"),D=Pm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+S+`
`+G+`
`+D)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(U===""||V==="")&&(F=!1);F&&(E.diagnostics={runnable:Y,programLog:S,vertexShader:{log:U,prefix:d},fragmentShader:{log:V,prefix:h}})}s.deleteShader(L),s.deleteShader(T),A=new Ua(s,y),w=G4(s,y)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(y,D4)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U4++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=T,this}var ey=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Td(e),t.set(e,i)),i}},Td=class{constructor(e){this.id=ey++,this.code=e,this.usedTimes=0}};function ty(n,e,t,i,s,r,o){let a=new Ll,l=new wd,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return c.add(w),w===0?"uv":`uv${w}`}function d(w,I,E,S,U){let V=S.fog,Y=U.geometry,F=w.isMeshStandardMaterial?S.environment:null,G=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),D=G&&G.mapping===ic?G.image.height:null,H=g[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let K=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,te=K!==void 0?K.length:0,fe=0;Y.morphAttributes.position!==void 0&&(fe=1),Y.morphAttributes.normal!==void 0&&(fe=2),Y.morphAttributes.color!==void 0&&(fe=3);let Ae,oe,B,se;if(H){let P=Cs[H];Ae=P.vertexShader,oe=P.fragmentShader}else Ae=w.vertexShader,oe=w.fragmentShader,l.update(w),B=l.getVertexShaderID(w),se=l.getFragmentShaderID(w);let ne=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),_e=U.isInstancedMesh===!0,re=U.isBatchedMesh===!0,le=!!w.map,de=!!w.matcap,ce=!!G,W=!!w.aoMap,Te=!!w.lightMap,Ee=!!w.bumpMap,Ne=!!w.normalMap,Le=!!w.displacementMap,je=!!w.emissiveMap,$e=!!w.metalnessMap,N=!!w.roughnessMap,k=w.anisotropy>0,ve=w.clearcoat>0,Se=w.dispersion>0,Ce=w.iridescence>0,Ue=w.sheen>0,Ze=w.transmission>0,Be=k&&!!w.anisotropyMap,He=ve&&!!w.clearcoatMap,Xe=ve&&!!w.clearcoatNormalMap,Ie=ve&&!!w.clearcoatRoughnessMap,We=Ce&&!!w.iridescenceMap,et=Ce&&!!w.iridescenceThicknessMap,Ke=Ue&&!!w.sheenColorMap,X=Ue&&!!w.sheenRoughnessMap,ye=!!w.specularMap,O=!!w.specularColorMap,Z=!!w.specularIntensityMap,z=Ze&&!!w.transmissionMap,ge=Ze&&!!w.thicknessMap,ee=!!w.gradientMap,pe=!!w.alphaMap,xe=w.alphaTest>0,ae=!!w.alphaHash,v=!!w.extensions,R=tr;w.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(R=n.toneMapping);let C={shaderID:H,shaderType:w.type,shaderName:w.name,vertexShader:Ae,fragmentShader:oe,defines:w.defines,customVertexShaderID:B,customFragmentShaderID:se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:re,batchingColor:re&&U._colorsTexture!==null,instancing:_e,instancingColor:_e&&U.instanceColor!==null,instancingMorph:_e&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:uo,alphaToCoverage:!!w.alphaToCoverage,map:le,matcap:de,envMap:ce,envMapMode:ce&&G.mapping,envMapCubeUVHeight:D,aoMap:W,lightMap:Te,bumpMap:Ee,normalMap:Ne,displacementMap:p&&Le,emissiveMap:je,normalMapObjectSpace:Ne&&w.normalMapType===$p,normalMapTangentSpace:Ne&&w.normalMapType===rd,metalnessMap:$e,roughnessMap:N,anisotropy:k,anisotropyMap:Be,clearcoat:ve,clearcoatMap:He,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Ie,dispersion:Se,iridescence:Ce,iridescenceMap:We,iridescenceThicknessMap:et,sheen:Ue,sheenColorMap:Ke,sheenRoughnessMap:X,specularMap:ye,specularColorMap:O,specularIntensityMap:Z,transmission:Ze,transmissionMap:z,thicknessMap:ge,gradientMap:ee,opaque:w.transparent===!1&&w.blending===co&&w.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:ae,combine:w.combine,mapUv:le&&y(w.map.channel),aoMapUv:W&&y(w.aoMap.channel),lightMapUv:Te&&y(w.lightMap.channel),bumpMapUv:Ee&&y(w.bumpMap.channel),normalMapUv:Ne&&y(w.normalMap.channel),displacementMapUv:Le&&y(w.displacementMap.channel),emissiveMapUv:je&&y(w.emissiveMap.channel),metalnessMapUv:$e&&y(w.metalnessMap.channel),roughnessMapUv:N&&y(w.roughnessMap.channel),anisotropyMapUv:Be&&y(w.anisotropyMap.channel),clearcoatMapUv:He&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:et&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ke&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:X&&y(w.sheenRoughnessMap.channel),specularMapUv:ye&&y(w.specularMap.channel),specularColorMapUv:O&&y(w.specularColorMap.channel),specularIntensityMapUv:Z&&y(w.specularIntensityMap.channel),transmissionMapUv:z&&y(w.transmissionMap.channel),thicknessMapUv:ge&&y(w.thicknessMap.channel),alphaMapUv:pe&&y(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ne||k),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(le||pe),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ie,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:fe,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:R,decodeVideoTexture:le&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===fn,decodeVideoTextureEmissive:je&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===fn,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===un,flipSided:w.side===ni,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:v&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(v&&w.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return C.vertexUv1s=c.has(1),C.vertexUv2s=c.has(2),C.vertexUv3s=c.has(3),c.clear(),C}function h(w){let I=[];if(w.shaderID?I.push(w.shaderID):(I.push(w.customVertexShaderID),I.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)I.push(E),I.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(b(I,w),_(I,w),I.push(n.outputColorSpace)),I.push(w.customProgramCacheKey),I.join()}function b(w,I){w.push(I.precision),w.push(I.outputColorSpace),w.push(I.envMapMode),w.push(I.envMapCubeUVHeight),w.push(I.mapUv),w.push(I.alphaMapUv),w.push(I.lightMapUv),w.push(I.aoMapUv),w.push(I.bumpMapUv),w.push(I.normalMapUv),w.push(I.displacementMapUv),w.push(I.emissiveMapUv),w.push(I.metalnessMapUv),w.push(I.roughnessMapUv),w.push(I.anisotropyMapUv),w.push(I.clearcoatMapUv),w.push(I.clearcoatNormalMapUv),w.push(I.clearcoatRoughnessMapUv),w.push(I.iridescenceMapUv),w.push(I.iridescenceThicknessMapUv),w.push(I.sheenColorMapUv),w.push(I.sheenRoughnessMapUv),w.push(I.specularMapUv),w.push(I.specularColorMapUv),w.push(I.specularIntensityMapUv),w.push(I.transmissionMapUv),w.push(I.thicknessMapUv),w.push(I.combine),w.push(I.fogExp2),w.push(I.sizeAttenuation),w.push(I.morphTargetsCount),w.push(I.morphAttributeCount),w.push(I.numDirLights),w.push(I.numPointLights),w.push(I.numSpotLights),w.push(I.numSpotLightMaps),w.push(I.numHemiLights),w.push(I.numRectAreaLights),w.push(I.numDirLightShadows),w.push(I.numPointLightShadows),w.push(I.numSpotLightShadows),w.push(I.numSpotLightShadowsWithMaps),w.push(I.numLightProbes),w.push(I.shadowMapType),w.push(I.toneMapping),w.push(I.numClippingPlanes),w.push(I.numClipIntersection),w.push(I.depthPacking)}function _(w,I){a.disableAll(),I.supportsVertexTextures&&a.enable(0),I.instancing&&a.enable(1),I.instancingColor&&a.enable(2),I.instancingMorph&&a.enable(3),I.matcap&&a.enable(4),I.envMap&&a.enable(5),I.normalMapObjectSpace&&a.enable(6),I.normalMapTangentSpace&&a.enable(7),I.clearcoat&&a.enable(8),I.iridescence&&a.enable(9),I.alphaTest&&a.enable(10),I.vertexColors&&a.enable(11),I.vertexAlphas&&a.enable(12),I.vertexUv1s&&a.enable(13),I.vertexUv2s&&a.enable(14),I.vertexUv3s&&a.enable(15),I.vertexTangents&&a.enable(16),I.anisotropy&&a.enable(17),I.alphaHash&&a.enable(18),I.batching&&a.enable(19),I.dispersion&&a.enable(20),I.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reverseDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let I=g[w.type],E;if(I){let S=Cs[I];E=Fh.clone(S.uniforms)}else E=w.uniforms;return E}function L(w,I){let E;for(let S=0,U=u.length;S<U;S++){let V=u[S];if(V.cacheKey===I){E=V,++E.usedTimes;break}}return E===void 0&&(E=new Q4(n,I,w,r),u.push(E)),E}function T(w){if(--w.usedTimes===0){let I=u.indexOf(w);u[I]=u[u.length-1],u.pop(),w.destroy()}}function M(w){l.remove(w)}function A(){l.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:x,acquireProgram:L,releaseProgram:T,releaseShaderCache:M,programs:u,dispose:A}}function ny(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function iy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function km(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,p,m,g,y,d){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:y,group:d},n[e]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=y,h.group=d),e++,h}function a(f,p,m,g,y,d){let h=o(f,p,m,g,y,d);m.transmission>0?i.push(h):m.transparent===!0?s.push(h):t.push(h)}function l(f,p,m,g,y,d){let h=o(f,p,m,g,y,d);m.transmission>0?i.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function c(f,p){t.length>1&&t.sort(f||iy),i.length>1&&i.sort(p||km),s.length>1&&s.sort(p||km)}function u(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function sy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Nm,n.set(i,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Me,color:new It};break;case"SpotLight":t={position:new Me,direction:new Me,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Me,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Me,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new Me,halfWidth:new Me,halfHeight:new Me};break}return n[e.id]=t,t}}}function oy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ay=0;function ly(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cy(n){let e=new ry,t=oy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Me);let s=new Me,r=new Sn,o=new Sn;function a(c){let u=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,g=0,y=0,d=0,h=0,b=0,_=0,x=0,L=0,T=0,M=0;c.sort(ly);for(let w=0,I=c.length;w<I;w++){let E=c[w],S=E.color,U=E.intensity,V=E.distance,Y=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=S.r*U,f+=S.g*U,p+=S.b*U;else if(E.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(E.sh.coefficients[F],U);M++}else if(E.isDirectionalLight){let F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,D=t.get(E);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=E.shadow.matrix,b++}i.directional[m]=F,m++}else if(E.isSpotLight){let F=e.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(S).multiplyScalar(U),F.distance=V,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,i.spot[y]=F;let G=E.shadow;if(E.map&&(i.spotLightMap[L]=E.map,L++,G.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[y]=G.matrix,E.castShadow){let D=t.get(E);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,i.spotShadow[y]=D,i.spotShadowMap[y]=Y,x++}y++}else if(E.isRectAreaLight){let F=e.get(E);F.color.copy(S).multiplyScalar(U),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),i.rectArea[d]=F,d++}else if(E.isPointLight){let F=e.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let G=E.shadow,D=t.get(E);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=E.shadow.matrix,_++}i.point[g]=F,g++}else if(E.isHemisphereLight){let F=e.get(E);F.skyColor.copy(E.color).multiplyScalar(U),F.groundColor.copy(E.groundColor).multiplyScalar(U),i.hemi[h]=F,h++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==d||A.hemiLength!==h||A.numDirectionalShadows!==b||A.numPointShadows!==_||A.numSpotShadows!==x||A.numSpotMaps!==L||A.numLightProbes!==M)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=d,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=M,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=d,A.hemiLength=h,A.numDirectionalShadows=b,A.numPointShadows=_,A.numSpotShadows=x,A.numSpotMaps=L,A.numLightProbes=M,i.version=ay++)}function l(c,u){let f=0,p=0,m=0,g=0,y=0,d=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let _=c[h];if(_.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),f++}else if(_.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(d),y++}}}return{setup:a,setupView:l,state:i}}function Fm(n){let e=new cy(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fm(n),e.set(s,[a])):r>=o.length?(a=new Fm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function dy(n,e,t){let i=new Ea,s=new nt,r=new nt,o=new qt,a=new Uf({depthPacking:jp}),l=new kf,c={},u=t.maxTextureSize,f={[js]:ni,[ni]:js,[un]:un},p=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new St(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q0;let h=this.type;this.render=function(T,M,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let w=n.getRenderTarget(),I=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),S=n.state;S.setBlending(er),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let U=h!==As&&this.type===As,V=h===As&&this.type!==As;for(let Y=0,F=T.length;Y<F;Y++){let G=T[Y],D=G.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let H=D.getFrameExtents();if(s.multiply(H),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,D.mapSize.y=r.y)),D.map===null||U===!0||V===!0){let te=this.type!==As?{minFilter:ei,magFilter:ei}:{};D.map!==null&&D.map.dispose(),D.map=new xi(s.x,s.y,te),D.map.texture.name=G.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let K=D.getViewportCount();for(let te=0;te<K;te++){let fe=D.getViewport(te);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),S.viewport(o),D.updateMatrices(G,te),i=D.getFrustum(),x(M,A,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===As&&b(D,A),D.needsUpdate=!1}h=this.type,d.needsUpdate=!1,n.setRenderTarget(w,I,E)};function b(T,M){let A=e.update(y);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xi(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(M,null,A,p,y,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(M,null,A,m,y,null)}function _(T,M,A,w){let I=null,E=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)I=E;else if(I=A.isPointLight===!0?l:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let S=I.uuid,U=M.uuid,V=c[S];V===void 0&&(V={},c[S]=V);let Y=V[U];Y===void 0&&(Y=I.clone(),V[U]=Y,M.addEventListener("dispose",L)),I=Y}if(I.visible=M.visible,I.wireframe=M.wireframe,w===As?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:f[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let S=n.properties.get(I);S.light=A}return I}function x(T,M,A,w,I){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===As)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let U=e.update(T),V=T.material;if(Array.isArray(V)){let Y=U.groups;for(let F=0,G=Y.length;F<G;F++){let D=Y[F],H=V[D.materialIndex];if(H&&H.visible){let K=_(T,H,w,I);T.onBeforeShadow(n,T,M,A,U,K,D),n.renderBufferDirect(A,null,U,K,T,D),T.onAfterShadow(n,T,M,A,U,K,D)}}}else if(V.visible){let Y=_(T,V,w,I);T.onBeforeShadow(n,T,M,A,U,Y,null),n.renderBufferDirect(A,null,U,Y,T,null),T.onAfterShadow(n,T,M,A,U,Y,null)}}let S=T.children;for(let U=0,V=S.length;U<V;U++)x(S[U],M,A,w,I)}function L(T){T.target.removeEventListener("dispose",L);for(let A in c){let w=c[A],I=T.target.uuid;I in w&&(w[I].dispose(),delete w[I])}}}var py={[Yf]:Zf,[Jf]:Kf,[jf]:Qf,[fo]:$f,[Zf]:Yf,[Kf]:Jf,[Qf]:jf,[$f]:fo};function my(n,e){function t(){let z=!1,ge=new qt,ee=null,pe=new qt(0,0,0,0);return{setMask:function(xe){ee!==xe&&!z&&(n.colorMask(xe,xe,xe,xe),ee=xe)},setLocked:function(xe){z=xe},setClear:function(xe,ae,v,R,C){C===!0&&(xe*=R,ae*=R,v*=R),ge.set(xe,ae,v,R),pe.equals(ge)===!1&&(n.clearColor(xe,ae,v,R),pe.copy(ge))},reset:function(){z=!1,ee=null,pe.set(-1,0,0,0)}}}function i(){let z=!1,ge=!1,ee=null,pe=null,xe=null;return{setReversed:function(ae){if(ge!==ae){let v=e.get("EXT_clip_control");ge?v.clipControlEXT(v.LOWER_LEFT_EXT,v.ZERO_TO_ONE_EXT):v.clipControlEXT(v.LOWER_LEFT_EXT,v.NEGATIVE_ONE_TO_ONE_EXT);let R=xe;xe=null,this.setClear(R)}ge=ae},getReversed:function(){return ge},setTest:function(ae){ae?ne(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(ae){ee!==ae&&!z&&(n.depthMask(ae),ee=ae)},setFunc:function(ae){if(ge&&(ae=py[ae]),pe!==ae){switch(ae){case Yf:n.depthFunc(n.NEVER);break;case Zf:n.depthFunc(n.ALWAYS);break;case Jf:n.depthFunc(n.LESS);break;case fo:n.depthFunc(n.LEQUAL);break;case jf:n.depthFunc(n.EQUAL);break;case $f:n.depthFunc(n.GEQUAL);break;case Kf:n.depthFunc(n.GREATER);break;case Qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=ae}},setLocked:function(ae){z=ae},setClear:function(ae){xe!==ae&&(ge&&(ae=1-ae),n.clearDepth(ae),xe=ae)},reset:function(){z=!1,ee=null,pe=null,xe=null,ge=!1}}}function s(){let z=!1,ge=null,ee=null,pe=null,xe=null,ae=null,v=null,R=null,C=null;return{setTest:function(P){z||(P?ne(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(P){ge!==P&&!z&&(n.stencilMask(P),ge=P)},setFunc:function(P,j,J){(ee!==P||pe!==j||xe!==J)&&(n.stencilFunc(P,j,J),ee=P,pe=j,xe=J)},setOp:function(P,j,J){(ae!==P||v!==j||R!==J)&&(n.stencilOp(P,j,J),ae=P,v=j,R=J)},setLocked:function(P){z=P},setClear:function(P){C!==P&&(n.clearStencil(P),C=P)},reset:function(){z=!1,ge=null,ee=null,pe=null,xe=null,ae=null,v=null,R=null,C=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,m=[],g=null,y=!1,d=null,h=null,b=null,_=null,x=null,L=null,T=null,M=new It(0,0,0),A=0,w=!1,I=null,E=null,S=null,U=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=G>=2);let H=null,K={},te=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),Ae=new qt().fromArray(te),oe=new qt().fromArray(fe);function B(z,ge,ee,pe){let xe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(z,ae),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let v=0;v<ee;v++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(ge+v,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ae}let se={};se[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(fo),Ee(!1),Ne(W0),ne(n.CULL_FACE),W(er);function ne(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function ie(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function _e(z,ge){return f[z]!==ge?(n.bindFramebuffer(z,ge),f[z]=ge,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ge),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function re(z,ge){let ee=m,pe=!1;if(z){ee=p.get(ge),ee===void 0&&(ee=[],p.set(ge,ee));let xe=z.textures;if(ee.length!==xe.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,v=xe.length;ae<v;ae++)ee[ae]=n.COLOR_ATTACHMENT0+ae;ee.length=xe.length,pe=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ee)}function le(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let de={[Lr]:n.FUNC_ADD,[Mp]:n.FUNC_SUBTRACT,[Sp]:n.FUNC_REVERSE_SUBTRACT};de[wp]=n.MIN,de[Tp]=n.MAX;let ce={[Ap]:n.ZERO,[Ep]:n.ONE,[Cp]:n.SRC_COLOR,[xf]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Lp]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[yf]:n.ONE_MINUS_SRC_ALPHA,[Dp]:n.ONE_MINUS_DST_COLOR,[Ip]:n.ONE_MINUS_DST_ALPHA,[kp]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[Fp]:n.CONSTANT_ALPHA,[zp]:n.ONE_MINUS_CONSTANT_ALPHA};function W(z,ge,ee,pe,xe,ae,v,R,C,P){if(z===er){y===!0&&(ie(n.BLEND),y=!1);return}if(y===!1&&(ne(n.BLEND),y=!0),z!==bp){if(z!==d||P!==w){if((h!==Lr||x!==Lr)&&(n.blendEquation(n.FUNC_ADD),h=Lr,x=Lr),P)switch(z){case co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case X0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Y0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case X0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Y0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,_=null,L=null,T=null,M.set(0,0,0),A=0,d=z,w=P}return}xe=xe||ge,ae=ae||ee,v=v||pe,(ge!==h||xe!==x)&&(n.blendEquationSeparate(de[ge],de[xe]),h=ge,x=xe),(ee!==b||pe!==_||ae!==L||v!==T)&&(n.blendFuncSeparate(ce[ee],ce[pe],ce[ae],ce[v]),b=ee,_=pe,L=ae,T=v),(R.equals(M)===!1||C!==A)&&(n.blendColor(R.r,R.g,R.b,C),M.copy(R),A=C),d=z,w=!1}function Te(z,ge){z.side===un?ie(n.CULL_FACE):ne(n.CULL_FACE);let ee=z.side===ni;ge&&(ee=!ee),Ee(ee),z.blending===co&&z.transparent===!1?W(er):W(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let pe=z.stencilWrite;a.setTest(pe),pe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),je(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(z){I!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),I=z)}function Ne(z){z!==xp?(ne(n.CULL_FACE),z!==E&&(z===W0?n.cullFace(n.BACK):z===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),E=z}function Le(z){z!==S&&(F&&n.lineWidth(z),S=z)}function je(z,ge,ee){z?(ne(n.POLYGON_OFFSET_FILL),(U!==ge||V!==ee)&&(n.polygonOffset(ge,ee),U=ge,V=ee)):ie(n.POLYGON_OFFSET_FILL)}function $e(z){z?ne(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function N(z){z===void 0&&(z=n.TEXTURE0+Y-1),H!==z&&(n.activeTexture(z),H=z)}function k(z,ge,ee){ee===void 0&&(H===null?ee=n.TEXTURE0+Y-1:ee=H);let pe=K[ee];pe===void 0&&(pe={type:void 0,texture:void 0},K[ee]=pe),(pe.type!==z||pe.texture!==ge)&&(H!==ee&&(n.activeTexture(ee),H=ee),n.bindTexture(z,ge||se[z]),pe.type=z,pe.texture=ge)}function ve(){let z=K[H];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ze(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ke(z){Ae.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ae.copy(z))}function X(z){oe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function ye(z,ge){let ee=c.get(ge);ee===void 0&&(ee=new WeakMap,c.set(ge,ee));let pe=ee.get(z);pe===void 0&&(pe=n.getUniformBlockIndex(ge,z.name),ee.set(z,pe))}function O(z,ge){let pe=c.get(ge).get(z);l.get(ge)!==pe&&(n.uniformBlockBinding(ge,pe,z.__bindingPointIndex),l.set(ge,pe))}function Z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},H=null,K={},f={},p=new WeakMap,m=[],g=null,y=!1,d=null,h=null,b=null,_=null,x=null,L=null,T=null,M=new It(0,0,0),A=0,w=!1,I=null,E=null,S=null,U=null,V=null,Ae.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:ie,bindFramebuffer:_e,drawBuffers:re,useProgram:le,setBlending:W,setMaterial:Te,setFlipSided:Ee,setCullFace:Ne,setLineWidth:Le,setPolygonOffset:je,setScissorTest:$e,activeTexture:N,bindTexture:k,unbindTexture:ve,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:We,texImage3D:et,updateUBOMapping:ye,uniformBlockBinding:O,texStorage2D:Xe,texStorage3D:Ie,texSubImage2D:Ue,texSubImage3D:Ze,compressedTexSubImage2D:Be,compressedTexSubImage3D:He,scissor:Ke,viewport:X,reset:Z}}function gy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,k){return m?new OffscreenCanvas(N,k):Ma("canvas")}function y(N,k,ve){let Se=1,Ce=$e(N);if((Ce.width>ve||Ce.height>ve)&&(Se=ve/Math.max(Ce.width,Ce.height)),Se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ue=Math.floor(Se*Ce.width),Ze=Math.floor(Se*Ce.height);f===void 0&&(f=g(Ue,Ze));let Be=k?g(Ue,Ze):f;return Be.width=Ue,Be.height=Ze,Be.getContext("2d").drawImage(N,0,0,Ue,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Ue+"x"+Ze+")."),Be}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),N;return N}function d(N){return N.generateMipmaps}function h(N){n.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(N,k,ve,Se,Ce=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ue=k;if(k===n.RED&&(ve===n.FLOAT&&(Ue=n.R32F),ve===n.HALF_FLOAT&&(Ue=n.R16F),ve===n.UNSIGNED_BYTE&&(Ue=n.R8)),k===n.RED_INTEGER&&(ve===n.UNSIGNED_BYTE&&(Ue=n.R8UI),ve===n.UNSIGNED_SHORT&&(Ue=n.R16UI),ve===n.UNSIGNED_INT&&(Ue=n.R32UI),ve===n.BYTE&&(Ue=n.R8I),ve===n.SHORT&&(Ue=n.R16I),ve===n.INT&&(Ue=n.R32I)),k===n.RG&&(ve===n.FLOAT&&(Ue=n.RG32F),ve===n.HALF_FLOAT&&(Ue=n.RG16F),ve===n.UNSIGNED_BYTE&&(Ue=n.RG8)),k===n.RG_INTEGER&&(ve===n.UNSIGNED_BYTE&&(Ue=n.RG8UI),ve===n.UNSIGNED_SHORT&&(Ue=n.RG16UI),ve===n.UNSIGNED_INT&&(Ue=n.RG32UI),ve===n.BYTE&&(Ue=n.RG8I),ve===n.SHORT&&(Ue=n.RG16I),ve===n.INT&&(Ue=n.RG32I)),k===n.RGB_INTEGER&&(ve===n.UNSIGNED_BYTE&&(Ue=n.RGB8UI),ve===n.UNSIGNED_SHORT&&(Ue=n.RGB16UI),ve===n.UNSIGNED_INT&&(Ue=n.RGB32UI),ve===n.BYTE&&(Ue=n.RGB8I),ve===n.SHORT&&(Ue=n.RGB16I),ve===n.INT&&(Ue=n.RGB32I)),k===n.RGBA_INTEGER&&(ve===n.UNSIGNED_BYTE&&(Ue=n.RGBA8UI),ve===n.UNSIGNED_SHORT&&(Ue=n.RGBA16UI),ve===n.UNSIGNED_INT&&(Ue=n.RGBA32UI),ve===n.BYTE&&(Ue=n.RGBA8I),ve===n.SHORT&&(Ue=n.RGBA16I),ve===n.INT&&(Ue=n.RGBA32I)),k===n.RGB&&ve===n.UNSIGNED_INT_5_9_9_9_REV&&(Ue=n.RGB9_E5),k===n.RGBA){let Ze=Ce?Cl:Qt.getTransfer(Se);ve===n.FLOAT&&(Ue=n.RGBA32F),ve===n.HALF_FLOAT&&(Ue=n.RGBA16F),ve===n.UNSIGNED_BYTE&&(Ue=Ze===fn?n.SRGB8_ALPHA8:n.RGBA8),ve===n.UNSIGNED_SHORT_4_4_4_4&&(Ue=n.RGBA4),ve===n.UNSIGNED_SHORT_5_5_5_1&&(Ue=n.RGB5_A1)}return(Ue===n.R16F||Ue===n.R32F||Ue===n.RG16F||Ue===n.RG32F||Ue===n.RGBA16F||Ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Ue}function x(N,k){let ve;return N?k===null||k===Fr||k===Ao?ve=n.DEPTH24_STENCIL8:k===Es?ve=n.DEPTH32F_STENCIL8:k===Pa&&(ve=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===Fr||k===Ao?ve=n.DEPTH_COMPONENT24:k===Es?ve=n.DEPTH_COMPONENT32F:k===Pa&&(ve=n.DEPTH_COMPONENT16),ve}function L(N,k){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==ei&&N.minFilter!==Nn?Math.log2(Math.max(k.width,k.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?k.mipmaps.length:1}function T(N){let k=N.target;k.removeEventListener("dispose",T),A(k),k.isVideoTexture&&u.delete(k)}function M(N){let k=N.target;k.removeEventListener("dispose",M),I(k)}function A(N){let k=i.get(N);if(k.__webglInit===void 0)return;let ve=N.source,Se=p.get(ve);if(Se){let Ce=Se[k.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&w(N),Object.keys(Se).length===0&&p.delete(ve)}i.remove(N)}function w(N){let k=i.get(N);n.deleteTexture(k.__webglTexture);let ve=N.source,Se=p.get(ve);delete Se[k.__cacheKey],o.memory.textures--}function I(N){let k=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(k.__webglFramebuffer[Se]))for(let Ce=0;Ce<k.__webglFramebuffer[Se].length;Ce++)n.deleteFramebuffer(k.__webglFramebuffer[Se][Ce]);else n.deleteFramebuffer(k.__webglFramebuffer[Se]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[Se])}else{if(Array.isArray(k.__webglFramebuffer))for(let Se=0;Se<k.__webglFramebuffer.length;Se++)n.deleteFramebuffer(k.__webglFramebuffer[Se]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let Se=0;Se<k.__webglColorRenderbuffer.length;Se++)k.__webglColorRenderbuffer[Se]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[Se]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let ve=N.textures;for(let Se=0,Ce=ve.length;Se<Ce;Se++){let Ue=i.get(ve[Se]);Ue.__webglTexture&&(n.deleteTexture(Ue.__webglTexture),o.memory.textures--),i.remove(ve[Se])}i.remove(N)}let E=0;function S(){E=0}function U(){let N=E;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),E+=1,N}function V(N){let k=[];return k.push(N.wrapS),k.push(N.wrapT),k.push(N.wrapR||0),k.push(N.magFilter),k.push(N.minFilter),k.push(N.anisotropy),k.push(N.internalFormat),k.push(N.format),k.push(N.type),k.push(N.generateMipmaps),k.push(N.premultiplyAlpha),k.push(N.flipY),k.push(N.unpackAlignment),k.push(N.colorSpace),k.join()}function Y(N,k){let ve=i.get(N);if(N.isVideoTexture&&Le(N),N.isRenderTargetTexture===!1&&N.version>0&&ve.__version!==N.version){let Se=N.image;if(Se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ve,N,k);return}}t.bindTexture(n.TEXTURE_2D,ve.__webglTexture,n.TEXTURE0+k)}function F(N,k){let ve=i.get(N);if(N.version>0&&ve.__version!==N.version){oe(ve,N,k);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ve.__webglTexture,n.TEXTURE0+k)}function G(N,k){let ve=i.get(N);if(N.version>0&&ve.__version!==N.version){oe(ve,N,k);return}t.bindTexture(n.TEXTURE_3D,ve.__webglTexture,n.TEXTURE0+k)}function D(N,k){let ve=i.get(N);if(N.version>0&&ve.__version!==N.version){B(ve,N,k);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture,n.TEXTURE0+k)}let H={[fi]:n.REPEAT,[bs]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},K={[ei]:n.NEAREST,[Zp]:n.NEAREST_MIPMAP_NEAREST,[sc]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[ih]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},te={[Kp]:n.NEVER,[sm]:n.ALWAYS,[Qp]:n.LESS,[od]:n.LEQUAL,[em]:n.EQUAL,[im]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function fe(N,k){if(k.type===Es&&e.has("OES_texture_float_linear")===!1&&(k.magFilter===Nn||k.magFilter===ih||k.magFilter===sc||k.magFilter===wi||k.minFilter===Nn||k.minFilter===ih||k.minFilter===sc||k.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,H[k.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,H[k.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,H[k.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,K[k.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,K[k.minFilter]),k.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,te[k.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===ei||k.minFilter!==sc&&k.minFilter!==wi||k.type===Es&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function Ae(N,k){let ve=!1;N.__webglInit===void 0&&(N.__webglInit=!0,k.addEventListener("dispose",T));let Se=k.source,Ce=p.get(Se);Ce===void 0&&(Ce={},p.set(Se,Ce));let Ue=V(k);if(Ue!==N.__cacheKey){Ce[Ue]===void 0&&(Ce[Ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ve=!0),Ce[Ue].usedTimes++;let Ze=Ce[N.__cacheKey];Ze!==void 0&&(Ce[N.__cacheKey].usedTimes--,Ze.usedTimes===0&&w(k)),N.__cacheKey=Ue,N.__webglTexture=Ce[Ue].texture}return ve}function oe(N,k,ve){let Se=n.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(Se=n.TEXTURE_2D_ARRAY),k.isData3DTexture&&(Se=n.TEXTURE_3D);let Ce=Ae(N,k),Ue=k.source;t.bindTexture(Se,N.__webglTexture,n.TEXTURE0+ve);let Ze=i.get(Ue);if(Ue.version!==Ze.__version||Ce===!0){t.activeTexture(n.TEXTURE0+ve);let Be=Qt.getPrimaries(Qt.workingColorSpace),He=k.colorSpace===Yi?null:Qt.getPrimaries(k.colorSpace),Xe=k.colorSpace===Yi||Be===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Ie=y(k.image,!1,s.maxTextureSize);Ie=je(k,Ie);let We=r.convert(k.format,k.colorSpace),et=r.convert(k.type),Ke=_(k.internalFormat,We,et,k.colorSpace,k.isVideoTexture);fe(Se,k);let X,ye=k.mipmaps,O=k.isVideoTexture!==!0,Z=Ze.__version===void 0||Ce===!0,z=Ue.dataReady,ge=L(k,Ie);if(k.isDepthTexture)Ke=x(k.format===ho,k.type),Z&&(O?t.texStorage2D(n.TEXTURE_2D,1,Ke,Ie.width,Ie.height):t.texImage2D(n.TEXTURE_2D,0,Ke,Ie.width,Ie.height,0,We,et,null));else if(k.isDataTexture)if(ye.length>0){O&&Z&&t.texStorage2D(n.TEXTURE_2D,ge,Ke,ye[0].width,ye[0].height);for(let ee=0,pe=ye.length;ee<pe;ee++)X=ye[ee],O?z&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,X.width,X.height,We,et,X.data):t.texImage2D(n.TEXTURE_2D,ee,Ke,X.width,X.height,0,We,et,X.data);k.generateMipmaps=!1}else O?(Z&&t.texStorage2D(n.TEXTURE_2D,ge,Ke,Ie.width,Ie.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie.width,Ie.height,We,et,Ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ke,Ie.width,Ie.height,0,We,et,Ie.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){O&&Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ke,ye[0].width,ye[0].height,Ie.depth);for(let ee=0,pe=ye.length;ee<pe;ee++)if(X=ye[ee],k.format!==ui)if(We!==null)if(O){if(z)if(k.layerUpdates.size>0){let xe=dd(X.width,X.height,k.format,k.type);for(let ae of k.layerUpdates){let v=X.data.subarray(ae*xe/X.data.BYTES_PER_ELEMENT,(ae+1)*xe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,ae,X.width,X.height,1,We,v)}k.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,X.width,X.height,Ie.depth,We,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ke,X.width,X.height,Ie.depth,0,X.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,X.width,X.height,Ie.depth,We,et,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ke,X.width,X.height,Ie.depth,0,We,et,X.data)}else{O&&Z&&t.texStorage2D(n.TEXTURE_2D,ge,Ke,ye[0].width,ye[0].height);for(let ee=0,pe=ye.length;ee<pe;ee++)X=ye[ee],k.format!==ui?We!==null?O?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,X.width,X.height,We,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ke,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?z&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,X.width,X.height,We,et,X.data):t.texImage2D(n.TEXTURE_2D,ee,Ke,X.width,X.height,0,We,et,X.data)}else if(k.isDataArrayTexture)if(O){if(Z&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Ke,Ie.width,Ie.height,Ie.depth),z)if(k.layerUpdates.size>0){let ee=dd(Ie.width,Ie.height,k.format,k.type);for(let pe of k.layerUpdates){let xe=Ie.data.subarray(pe*ee/Ie.data.BYTES_PER_ELEMENT,(pe+1)*ee/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,Ie.width,Ie.height,1,We,et,xe)}k.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,We,et,Ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ke,Ie.width,Ie.height,Ie.depth,0,We,et,Ie.data);else if(k.isData3DTexture)O?(Z&&t.texStorage3D(n.TEXTURE_3D,ge,Ke,Ie.width,Ie.height,Ie.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,We,et,Ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ke,Ie.width,Ie.height,Ie.depth,0,We,et,Ie.data);else if(k.isFramebufferTexture){if(Z)if(O)t.texStorage2D(n.TEXTURE_2D,ge,Ke,Ie.width,Ie.height);else{let ee=Ie.width,pe=Ie.height;for(let xe=0;xe<ge;xe++)t.texImage2D(n.TEXTURE_2D,xe,Ke,ee,pe,0,We,et,null),ee>>=1,pe>>=1}}else if(ye.length>0){if(O&&Z){let ee=$e(ye[0]);t.texStorage2D(n.TEXTURE_2D,ge,Ke,ee.width,ee.height)}for(let ee=0,pe=ye.length;ee<pe;ee++)X=ye[ee],O?z&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,We,et,X):t.texImage2D(n.TEXTURE_2D,ee,Ke,We,et,X);k.generateMipmaps=!1}else if(O){if(Z){let ee=$e(Ie);t.texStorage2D(n.TEXTURE_2D,ge,Ke,ee.width,ee.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,We,et,Ie)}else t.texImage2D(n.TEXTURE_2D,0,Ke,We,et,Ie);d(k)&&h(Se),Ze.__version=Ue.version,k.onUpdate&&k.onUpdate(k)}N.__version=k.version}function B(N,k,ve){if(k.image.length!==6)return;let Se=Ae(N,k),Ce=k.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ve);let Ue=i.get(Ce);if(Ce.version!==Ue.__version||Se===!0){t.activeTexture(n.TEXTURE0+ve);let Ze=Qt.getPrimaries(Qt.workingColorSpace),Be=k.colorSpace===Yi?null:Qt.getPrimaries(k.colorSpace),He=k.colorSpace===Yi||Ze===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,k.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,k.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Xe=k.isCompressedTexture||k.image[0].isCompressedTexture,Ie=k.image[0]&&k.image[0].isDataTexture,We=[];for(let pe=0;pe<6;pe++)!Xe&&!Ie?We[pe]=y(k.image[pe],!0,s.maxCubemapSize):We[pe]=Ie?k.image[pe].image:k.image[pe],We[pe]=je(k,We[pe]);let et=We[0],Ke=r.convert(k.format,k.colorSpace),X=r.convert(k.type),ye=_(k.internalFormat,Ke,X,k.colorSpace),O=k.isVideoTexture!==!0,Z=Ue.__version===void 0||Se===!0,z=Ce.dataReady,ge=L(k,et);fe(n.TEXTURE_CUBE_MAP,k);let ee;if(Xe){O&&Z&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,ye,et.width,et.height);for(let pe=0;pe<6;pe++){ee=We[pe].mipmaps;for(let xe=0;xe<ee.length;xe++){let ae=ee[xe];k.format!==ui?Ke!==null?O?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,0,0,ae.width,ae.height,Ke,ae.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,ye,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,0,0,ae.width,ae.height,Ke,X,ae.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe,ye,ae.width,ae.height,0,Ke,X,ae.data)}}}else{if(ee=k.mipmaps,O&&Z){ee.length>0&&ge++;let pe=$e(We[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,ye,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ie){O?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,We[pe].width,We[pe].height,Ke,X,We[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ye,We[pe].width,We[pe].height,0,Ke,X,We[pe].data);for(let xe=0;xe<ee.length;xe++){let v=ee[xe].image[pe].image;O?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,0,0,v.width,v.height,Ke,X,v.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,ye,v.width,v.height,0,Ke,X,v.data)}}else{O?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ke,X,We[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ye,Ke,X,We[pe]);for(let xe=0;xe<ee.length;xe++){let ae=ee[xe];O?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,0,0,Ke,X,ae.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe+1,ye,Ke,X,ae.image[pe])}}}d(k)&&h(n.TEXTURE_CUBE_MAP),Ue.__version=Ce.version,k.onUpdate&&k.onUpdate(k)}N.__version=k.version}function se(N,k,ve,Se,Ce,Ue){let Ze=r.convert(ve.format,ve.colorSpace),Be=r.convert(ve.type),He=_(ve.internalFormat,Ze,Be,ve.colorSpace),Xe=i.get(k),Ie=i.get(ve);if(Ie.__renderTarget=k,!Xe.__hasExternalTextures){let We=Math.max(1,k.width>>Ue),et=Math.max(1,k.height>>Ue);Ce===n.TEXTURE_3D||Ce===n.TEXTURE_2D_ARRAY?t.texImage3D(Ce,Ue,He,We,et,k.depth,0,Ze,Be,null):t.texImage2D(Ce,Ue,He,We,et,0,Ze,Be,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Ne(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Se,Ce,Ie.__webglTexture,0,Ee(k)):(Ce===n.TEXTURE_2D||Ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Se,Ce,Ie.__webglTexture,Ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(N,k,ve){if(n.bindRenderbuffer(n.RENDERBUFFER,N),k.depthBuffer){let Se=k.depthTexture,Ce=Se&&Se.isDepthTexture?Se.type:null,Ue=x(k.stencilBuffer,Ce),Ze=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=Ee(k);Ne(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ue,k.width,k.height):ve?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ue,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ze,n.RENDERBUFFER,N)}else{let Se=k.textures;for(let Ce=0;Ce<Se.length;Ce++){let Ue=Se[Ce],Ze=r.convert(Ue.format,Ue.colorSpace),Be=r.convert(Ue.type),He=_(Ue.internalFormat,Ze,Be,Ue.colorSpace),Xe=Ee(k);ve&&Ne(k)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,He,k.width,k.height):Ne(k)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe,He,k.width,k.height):n.renderbufferStorage(n.RENDERBUFFER,He,k.width,k.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(N,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Se=i.get(k.depthTexture);Se.__renderTarget=k,(!Se.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),Y(k.depthTexture,0);let Ce=Se.__webglTexture,Ue=Ee(k);if(k.depthTexture.format===lo)Ne(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ce,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Ce,0);else if(k.depthTexture.format===ho)Ne(k)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ce,0,Ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Ce,0);else throw new Error("Unknown depthTexture format")}function _e(N){let k=i.get(N),ve=N.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==N.depthTexture){let Se=N.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),Se){let Ce=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,Se.removeEventListener("dispose",Ce)};Se.addEventListener("dispose",Ce),k.__depthDisposeCallback=Ce}k.__boundDepthTexture=Se}if(N.depthTexture&&!k.__autoAllocateDepthBuffer){if(ve)throw new Error("target.depthTexture not supported in Cube render targets");ie(k.__webglFramebuffer,N)}else if(ve){k.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer[Se]),k.__webglDepthbuffer[Se]===void 0)k.__webglDepthbuffer[Se]=n.createRenderbuffer(),ne(k.__webglDepthbuffer[Se],N,!1);else{let Ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=k.__webglDepthbuffer[Se];n.bindRenderbuffer(n.RENDERBUFFER,Ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,Ue)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=n.createRenderbuffer(),ne(k.__webglDepthbuffer,N,!1);else{let Se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=k.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(N,k,ve){let Se=i.get(N);k!==void 0&&se(Se.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ve!==void 0&&_e(N)}function le(N){let k=N.texture,ve=i.get(N),Se=i.get(k);N.addEventListener("dispose",M);let Ce=N.textures,Ue=N.isWebGLCubeRenderTarget===!0,Ze=Ce.length>1;if(Ze||(Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture()),Se.__version=k.version,o.memory.textures++),Ue){ve.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(k.mipmaps&&k.mipmaps.length>0){ve.__webglFramebuffer[Be]=[];for(let He=0;He<k.mipmaps.length;He++)ve.__webglFramebuffer[Be][He]=n.createFramebuffer()}else ve.__webglFramebuffer[Be]=n.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){ve.__webglFramebuffer=[];for(let Be=0;Be<k.mipmaps.length;Be++)ve.__webglFramebuffer[Be]=n.createFramebuffer()}else ve.__webglFramebuffer=n.createFramebuffer();if(Ze)for(let Be=0,He=Ce.length;Be<He;Be++){let Xe=i.get(Ce[Be]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Ne(N)===!1){ve.__webglMultisampledFramebuffer=n.createFramebuffer(),ve.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer);for(let Be=0;Be<Ce.length;Be++){let He=Ce[Be];ve.__webglColorRenderbuffer[Be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ve.__webglColorRenderbuffer[Be]);let Xe=r.convert(He.format,He.colorSpace),Ie=r.convert(He.type),We=_(He.internalFormat,Xe,Ie,He.colorSpace,N.isXRRenderTarget===!0),et=Ee(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,We,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ve.__webglColorRenderbuffer[Be])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ve.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(ve.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(n.TEXTURE_CUBE_MAP,Se.__webglTexture),fe(n.TEXTURE_CUBE_MAP,k);for(let Be=0;Be<6;Be++)if(k.mipmaps&&k.mipmaps.length>0)for(let He=0;He<k.mipmaps.length;He++)se(ve.__webglFramebuffer[Be][He],N,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,He);else se(ve.__webglFramebuffer[Be],N,k,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);d(k)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let Be=0,He=Ce.length;Be<He;Be++){let Xe=Ce[Be],Ie=i.get(Xe);t.bindTexture(n.TEXTURE_2D,Ie.__webglTexture),fe(n.TEXTURE_2D,Xe),se(ve.__webglFramebuffer,N,Xe,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,0),d(Xe)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let Be=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Be=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Be,Se.__webglTexture),fe(Be,k),k.mipmaps&&k.mipmaps.length>0)for(let He=0;He<k.mipmaps.length;He++)se(ve.__webglFramebuffer[He],N,k,n.COLOR_ATTACHMENT0,Be,He);else se(ve.__webglFramebuffer,N,k,n.COLOR_ATTACHMENT0,Be,0);d(k)&&h(Be),t.unbindTexture()}N.depthBuffer&&_e(N)}function de(N){let k=N.textures;for(let ve=0,Se=k.length;ve<Se;ve++){let Ce=k[ve];if(d(Ce)){let Ue=b(N),Ze=i.get(Ce).__webglTexture;t.bindTexture(Ue,Ze),h(Ue),t.unbindTexture()}}}let ce=[],W=[];function Te(N){if(N.samples>0){if(Ne(N)===!1){let k=N.textures,ve=N.width,Se=N.height,Ce=n.COLOR_BUFFER_BIT,Ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ze=i.get(N),Be=k.length>1;if(Be)for(let He=0;He<k.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let He=0;He<k.length;He++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Ce|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Ce|=n.STENCIL_BUFFER_BIT)),Be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[He]);let Xe=i.get(k[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,ve,Se,0,0,ve,Se,Ce,n.NEAREST),l===!0&&(ce.length=0,W.length=0,ce.push(n.COLOR_ATTACHMENT0+He),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ce.push(Ue),W.push(Ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Be)for(let He=0;He<k.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,Ze.__webglColorRenderbuffer[He]);let Xe=i.get(k[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let k=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[k])}}}function Ee(N){return Math.min(s.maxSamples,N.samples)}function Ne(N){let k=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function Le(N){let k=o.render.frame;u.get(N)!==k&&(u.set(N,k),N.update())}function je(N,k){let ve=N.colorSpace,Se=N.format,Ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ve!==uo&&ve!==Yi&&(Qt.getTransfer(ve)===fn?(Se!==ui||Ce!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ve)),k}function $e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=S,this.setTexture2D=Y,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=re,this.setupRenderTarget=le,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ne}function vy(n,e){function t(i,s=Yi){let r,o=Qt.getTransfer(s);if(i===Xi)return n.UNSIGNED_BYTE;if(i===rh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===J0)return n.BYTE;if(i===j0)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===sh)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===Es)return n.FLOAT;if(i===Ia)return n.HALF_FLOAT;if(i===K0)return n.ALPHA;if(i===Q0)return n.RGB;if(i===ui)return n.RGBA;if(i===ed)return n.LUMINANCE;if(i===td)return n.LUMINANCE_ALPHA;if(i===lo)return n.DEPTH_COMPONENT;if(i===ho)return n.DEPTH_STENCIL;if(i===nd)return n.RED;if(i===ah)return n.RED_INTEGER;if(i===id)return n.RG;if(i===lh)return n.RG_INTEGER;if(i===ch)return n.RGBA_INTEGER;if(i===rc||i===oc||i===ac||i===lc)if(o===fn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fh||i===hh||i===uh||i===dh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ph||i===mh||i===gh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ph||i===mh)return o===fn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vh||i===xh||i===yh||i===_h||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Ah||i===Eh||i===Ch||i===Rh||i===Ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===fn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cc||i===Ih||i===Lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===cc)return o===fn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sd||i===Dh||i===Uh||i===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yy=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new oi,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:xy,fragmentShader:yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends $s{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,g=null,y=new Ad,d=t.getContextAttributes(),h=null,b=null,_=[],x=[],L=new nt,T=null,M=new Xn;M.viewport=new qt;let A=new Xn;A.viewport=new qt;let w=[M,A],I=new qf,E=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let B=_[oe];return B===void 0&&(B=new wa,_[oe]=B),B.getTargetRaySpace()},this.getControllerGrip=function(oe){let B=_[oe];return B===void 0&&(B=new wa,_[oe]=B),B.getGripSpace()},this.getHand=function(oe){let B=_[oe];return B===void 0&&(B=new wa,_[oe]=B),B.getHandSpace()};function U(oe){let B=x.indexOf(oe.inputSource);if(B===-1)return;let se=_[B];se!==void 0&&(se.update(oe.inputSource,oe.frame,c||o),se.dispatchEvent({type:oe.type,data:oe.inputSource}))}function V(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let oe=0;oe<_.length;oe++){let B=x[oe];B!==null&&(x[oe]=null,_[oe].disconnect(B))}E=null,S=null,y.reset(),e.setRenderTarget(h),m=null,p=null,f=null,s=null,b=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),d.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ne=null,ie=null;d.depth&&(ie=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=d.stencil?ho:lo,ne=d.stencil?Ao:Fr);let _e={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(_e),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new xi(p.textureWidth,p.textureHeight,{format:ui,type:Xi,depthTexture:new Vl(p.textureWidth,p.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let se={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new xi(m.framebufferWidth,m.framebufferHeight,{format:ui,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(oe){for(let B=0;B<oe.removed.length;B++){let se=oe.removed[B],ne=x.indexOf(se);ne>=0&&(x[ne]=null,_[ne].disconnect(se))}for(let B=0;B<oe.added.length;B++){let se=oe.added[B],ne=x.indexOf(se);if(ne===-1){for(let _e=0;_e<_.length;_e++)if(_e>=x.length){x.push(se),ne=_e;break}else if(x[_e]===null){x[_e]=se,ne=_e;break}if(ne===-1)break}let ie=_[ne];ie&&ie.connect(se)}}let F=new Me,G=new Me;function D(oe,B,se){F.setFromMatrixPosition(B.matrixWorld),G.setFromMatrixPosition(se.matrixWorld);let ne=F.distanceTo(G),ie=B.projectionMatrix.elements,_e=se.projectionMatrix.elements,re=ie[14]/(ie[10]-1),le=ie[14]/(ie[10]+1),de=(ie[9]+1)/ie[5],ce=(ie[9]-1)/ie[5],W=(ie[8]-1)/ie[0],Te=(_e[8]+1)/_e[0],Ee=re*W,Ne=re*Te,Le=ne/(-W+Te),je=Le*-W;if(B.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(je),oe.translateZ(Le),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),ie[10]===-1)oe.projectionMatrix.copy(B.projectionMatrix),oe.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let $e=re+Le,N=le+Le,k=Ee-je,ve=Ne+(ne-je),Se=de*le/N*$e,Ce=ce*le/N*$e;oe.projectionMatrix.makePerspective(k,ve,Se,Ce,$e,N),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function H(oe,B){B===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(B.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let B=oe.near,se=oe.far;y.texture!==null&&(y.depthNear>0&&(B=y.depthNear),y.depthFar>0&&(se=y.depthFar)),I.near=A.near=M.near=B,I.far=A.far=M.far=se,(E!==I.near||S!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),E=I.near,S=I.far),M.layers.mask=oe.layers.mask|2,A.layers.mask=oe.layers.mask|4,I.layers.mask=M.layers.mask|A.layers.mask;let ne=oe.parent,ie=I.cameras;H(I,ne);for(let _e=0;_e<ie.length;_e++)H(ie[_e],ne);ie.length===2?D(I,M,A):I.projectionMatrix.copy(M.projectionMatrix),K(oe,I,ne)};function K(oe,B,se){se===null?oe.matrix.copy(B.matrixWorld):(oe.matrix.copy(se.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(B.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(B.projectionMatrix),oe.projectionMatrixInverse.copy(B.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Mf*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(oe){l=oe,p!==null&&(p.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(I)};let te=null;function fe(oe,B){if(u=B.getViewerPose(c||o),g=B,u!==null){let se=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let ne=!1;se.length!==I.cameras.length&&(I.cameras.length=0,ne=!0);for(let re=0;re<se.length;re++){let le=se[re],de=null;if(m!==null)de=m.getViewport(le);else{let W=f.getViewSubImage(p,le);de=W.viewport,re===0&&(e.setRenderTargetTextures(b,W.colorTexture,p.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(b))}let ce=w[re];ce===void 0&&(ce=new Xn,ce.layers.enable(re),ce.viewport=new qt,w[re]=ce),ce.matrix.fromArray(le.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(le.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(de.x,de.y,de.width,de.height),re===0&&(I.matrix.copy(ce.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ne===!0&&I.cameras.push(ce)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let re=f.getDepthInformation(se[0]);re&&re.isValid&&re.texture&&y.init(e,re,s.renderState)}}for(let se=0;se<_.length;se++){let ne=x[se],ie=_[se];ne!==null&&ie!==void 0&&ie.update(ne,B,c||o)}te&&te(oe,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),g=null}let Ae=new zm;Ae.setAnimationLoop(fe),this.setAnimationLoop=function(oe){te=oe},this.dispose=function(){}}},Ro=new ls,_y=new Sn;function by(n,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function i(d,h){h.color.getRGB(d.fogColor.value,cd(n)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,b,_,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(d,h):h.isMeshToonMaterial?(r(d,h),f(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h)):h.isMeshStandardMaterial?(r(d,h),p(d,h),h.isMeshPhysicalMaterial&&m(d,h,x)):h.isMeshMatcapMaterial?(r(d,h),g(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),y(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,b,_):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===ni&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===ni&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let b=e.get(h),_=b.envMap,x=b.envMapRotation;_&&(d.envMap.value=_,Ro.copy(x),Ro.x*=-1,Ro.y*=-1,Ro.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ro.y*=-1,Ro.z*=-1),d.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(Ro)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,b,_){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*b,d.scale.value=_*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,b){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ni&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function y(d,h){let b=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function My(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let x=_.program;i.uniformBlockBinding(b,x)}function c(b,_){let x=s[b.id];x===void 0&&(g(b),x=u(b),s[b.id]=x,b.addEventListener("dispose",d));let L=_.program;i.updateUBOMapping(b,L);let T=e.render.frame;r[b.id]!==T&&(p(b),r[b.id]=T)}function u(b){let _=f();b.__bindingPointIndex=_;let x=n.createBuffer(),L=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,L,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let _=s[b.id],x=b.uniforms,L=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,M=x.length;T<M;T++){let A=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,I=A.length;w<I;w++){let E=A[w];if(m(E,T,w,L)===!0){let S=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],V=0;for(let Y=0;Y<U.length;Y++){let F=U[Y],G=y(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,S+V,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,_,x,L){let T=b.value,M=_+"_"+x;if(L[M]===void 0)return typeof T=="number"||typeof T=="boolean"?L[M]=T:L[M]=T.clone(),!0;{let A=L[M];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return L[M]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(b){let _=b.uniforms,x=0,L=16;for(let M=0,A=_.length;M<A;M++){let w=Array.isArray(_[M])?_[M]:[_[M]];for(let I=0,E=w.length;I<E;I++){let S=w[I],U=Array.isArray(S.value)?S.value:[S.value];for(let V=0,Y=U.length;V<Y;V++){let F=U[V],G=y(F),D=x%L,H=D%G.boundary,K=D+H;x+=H,K!==0&&L-K<G.storage&&(x+=L-K),S.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=x,x+=G.storage}}}let T=x%L;return T>0&&(x+=L-T),b.__size=x,b.__cache={},this}function y(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function d(b){let _=b.target;_.removeEventListener("dispose",d);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function h(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var Hh=class{constructor(e={}){let{canvas:t=rm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),y=new Int32Array(4),d=null,h=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=tr,this.toneMappingExposure=1;let x=this,L=!1,T=0,M=0,A=null,w=-1,I=null,E=new qt,S=new qt,U=null,V=new It(0),Y=0,F=t.width,G=t.height,D=1,H=null,K=null,te=new qt(0,0,F,G),fe=new qt(0,0,F,G),Ae=!1,oe=new Ea,B=!1,se=!1;this.transmissionResolutionScale=1;let ne=new Sn,ie=new Sn,_e=new Me,re=new qt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ce(){return A===null?D:1}let W=i;function Te($,Pe){return t.getContext($,Pe)}try{let $={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xf}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ae,!1),W===null){let Pe="webgl2";if(W=Te(Pe,$),W===null)throw Te(Pe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch($){throw console.error("THREE.WebGLRenderer: "+$.message),$}let Ee,Ne,Le,je,$e,N,k,ve,Se,Ce,Ue,Ze,Be,He,Xe,Ie,We,et,Ke,X,ye,O,Z,z;function ge(){Ee=new O5(W),Ee.init(),O=new vy(W,Ee),Ne=new D5(W,Ee,e,O),Le=new my(W,Ee),Ne.reverseDepthBuffer&&p&&Le.buffers.depth.setReversed(!0),je=new H5(W),$e=new ny,N=new gy(W,Ee,Le,$e,Ne,O,je),k=new k5(x),ve=new B5(x),Se=new J3(W),Z=new I5(W,Se),Ce=new V5(W,Se,je,Z),Ue=new q5(W,Ce,Se,je),Ke=new W5(W,Ne,N),Ie=new U5($e),Ze=new ty(x,k,ve,Ee,Ne,Z,Ie),Be=new by(x,$e),He=new sy,Xe=new fy(Ee),et=new P5(x,k,ve,Le,Ue,m,l),We=new dy(x,Ue,Ne),z=new My(W,je,Ne,Le),X=new L5(W,Ee,je),ye=new G5(W,Ee,je),je.programs=Ze.programs,x.capabilities=Ne,x.extensions=Ee,x.properties=$e,x.renderLists=He,x.shadowMap=We,x.state=Le,x.info=je}ge();let ee=new Ed(x,W);this.xr=ee,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let $=Ee.get("WEBGL_lose_context");$&&$.loseContext()},this.forceContextRestore=function(){let $=Ee.get("WEBGL_lose_context");$&&$.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function($){$!==void 0&&(D=$,this.setSize(F,G,!1))},this.getSize=function($){return $.set(F,G)},this.setSize=function($,Pe,Fe=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=$,G=Pe,t.width=Math.floor($*D),t.height=Math.floor(Pe*D),Fe===!0&&(t.style.width=$+"px",t.style.height=Pe+"px"),this.setViewport(0,0,$,Pe)},this.getDrawingBufferSize=function($){return $.set(F*D,G*D).floor()},this.setDrawingBufferSize=function($,Pe,Fe){F=$,G=Pe,D=Fe,t.width=Math.floor($*Fe),t.height=Math.floor(Pe*Fe),this.setViewport(0,0,$,Pe)},this.getCurrentViewport=function($){return $.copy(E)},this.getViewport=function($){return $.copy(te)},this.setViewport=function($,Pe,Fe,Ve){$.isVector4?te.set($.x,$.y,$.z,$.w):te.set($,Pe,Fe,Ve),Le.viewport(E.copy(te).multiplyScalar(D).round())},this.getScissor=function($){return $.copy(fe)},this.setScissor=function($,Pe,Fe,Ve){$.isVector4?fe.set($.x,$.y,$.z,$.w):fe.set($,Pe,Fe,Ve),Le.scissor(S.copy(fe).multiplyScalar(D).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function($){Le.setScissorTest(Ae=$)},this.setOpaqueSort=function($){H=$},this.setTransparentSort=function($){K=$},this.getClearColor=function($){return $.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function($=!0,Pe=!0,Fe=!0){let Ve=0;if($){let De=!1;if(A!==null){let Qe=A.texture.format;De=Qe===ch||Qe===lh||Qe===ah}if(De){let Qe=A.texture.type,at=Qe===Xi||Qe===Fr||Qe===Pa||Qe===Ao||Qe===rh||Qe===oh,tt=et.getClearColor(),ft=et.getClearAlpha(),At=tt.r,Rt=tt.g,_t=tt.b;at?(g[0]=At,g[1]=Rt,g[2]=_t,g[3]=ft,W.clearBufferuiv(W.COLOR,0,g)):(y[0]=At,y[1]=Rt,y[2]=_t,y[3]=ft,W.clearBufferiv(W.COLOR,0,y))}else Ve|=W.COLOR_BUFFER_BIT}Pe&&(Ve|=W.DEPTH_BUFFER_BIT),Fe&&(Ve|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(Ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),et.dispose(),He.dispose(),Xe.dispose(),$e.dispose(),k.dispose(),ve.dispose(),Ue.dispose(),Z.dispose(),z.dispose(),Ze.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",q),ee.removeEventListener("sessionend",Q),ue.stop()};function pe($){$.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let $=je.autoReset,Pe=We.enabled,Fe=We.autoUpdate,Ve=We.needsUpdate,De=We.type;ge(),je.autoReset=$,We.enabled=Pe,We.autoUpdate=Fe,We.needsUpdate=Ve,We.type=De}function ae($){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",$.statusMessage)}function v($){let Pe=$.target;Pe.removeEventListener("dispose",v),R(Pe)}function R($){C($),$e.remove($)}function C($){let Pe=$e.get($).programs;Pe!==void 0&&(Pe.forEach(function(Fe){Ze.releaseProgram(Fe)}),$.isShaderMaterial&&Ze.releaseShaderCache($))}this.renderBufferDirect=function($,Pe,Fe,Ve,De,Qe){Pe===null&&(Pe=le);let at=De.isMesh&&De.matrixWorld.determinant()<0,tt=qe($,Pe,Fe,Ve,De);Le.setMaterial(Ve,at);let ft=Fe.index,At=1;if(Ve.wireframe===!0){if(ft=Ce.getWireframeAttribute(Fe),ft===void 0)return;At=2}let Rt=Fe.drawRange,_t=Fe.attributes.position,Vt=Rt.start*At,nn=(Rt.start+Rt.count)*At;Qe!==null&&(Vt=Math.max(Vt,Qe.start*At),nn=Math.min(nn,(Qe.start+Qe.count)*At)),ft!==null?(Vt=Math.max(Vt,0),nn=Math.min(nn,ft.count)):_t!=null&&(Vt=Math.max(Vt,0),nn=Math.min(nn,_t.count));let bn=nn-Vt;if(bn<0||bn===1/0)return;Z.setup(De,Ve,tt,Fe,ft);let an,Ot=X;if(ft!==null&&(an=Se.get(ft),Ot=ye,Ot.setIndex(an)),De.isMesh)Ve.wireframe===!0?(Le.setLineWidth(Ve.wireframeLinewidth*ce()),Ot.setMode(W.LINES)):Ot.setMode(W.TRIANGLES);else if(De.isLine){let Ct=Ve.linewidth;Ct===void 0&&(Ct=1),Le.setLineWidth(Ct*ce()),De.isLineSegments?Ot.setMode(W.LINES):De.isLineLoop?Ot.setMode(W.LINE_LOOP):Ot.setMode(W.LINE_STRIP)}else De.isPoints?Ot.setMode(W.POINTS):De.isSprite&&Ot.setMode(W.TRIANGLES);if(De.isBatchedMesh)if(De._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(De._multiDrawStarts,De._multiDrawCounts,De._multiDrawCount,De._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Ot.renderMultiDraw(De._multiDrawStarts,De._multiDrawCounts,De._multiDrawCount);else{let Ct=De._multiDrawStarts,dn=De._multiDrawCounts,Zt=De._multiDrawCount,Pi=ft?Se.get(ft).bytesPerElement:1,$o=$e.get(Ve).currentProgram.getUniforms();for(let Ii=0;Ii<Zt;Ii++)$o.setValue(W,"_gl_DrawID",Ii),Ot.render(Ct[Ii]/Pi,dn[Ii])}else if(De.isInstancedMesh)Ot.renderInstances(Vt,bn,De.count);else if(Fe.isInstancedBufferGeometry){let Ct=Fe._maxInstanceCount!==void 0?Fe._maxInstanceCount:1/0,dn=Math.min(Fe.instanceCount,Ct);Ot.renderInstances(Vt,bn,dn)}else Ot.render(Vt,bn)};function P($,Pe,Fe){$.transparent===!0&&$.side===un&&$.forceSinglePass===!1?($.side=ni,$.needsUpdate=!0,ze($,Pe,Fe),$.side=js,$.needsUpdate=!0,ze($,Pe,Fe),$.side=un):ze($,Pe,Fe)}this.compile=function($,Pe,Fe=null){Fe===null&&(Fe=$),h=Xe.get(Fe),h.init(Pe),_.push(h),Fe.traverseVisible(function(De){De.isLight&&De.layers.test(Pe.layers)&&(h.pushLight(De),De.castShadow&&h.pushShadow(De))}),$!==Fe&&$.traverseVisible(function(De){De.isLight&&De.layers.test(Pe.layers)&&(h.pushLight(De),De.castShadow&&h.pushShadow(De))}),h.setupLights();let Ve=new Set;return $.traverse(function(De){if(!(De.isMesh||De.isPoints||De.isLine||De.isSprite))return;let Qe=De.material;if(Qe)if(Array.isArray(Qe))for(let at=0;at<Qe.length;at++){let tt=Qe[at];P(tt,Fe,De),Ve.add(tt)}else P(Qe,Fe,De),Ve.add(Qe)}),h=_.pop(),Ve},this.compileAsync=function($,Pe,Fe=null){let Ve=this.compile($,Pe,Fe);return new Promise(De=>{function Qe(){if(Ve.forEach(function(at){$e.get(at).currentProgram.isReady()&&Ve.delete(at)}),Ve.size===0){De($);return}setTimeout(Qe,10)}Ee.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)})};let j=null;function J($){j&&j($)}function q(){ue.stop()}function Q(){ue.start()}let ue=new zm;ue.setAnimationLoop(J),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function($){j=$,ee.setAnimationLoop($),$===null?ue.stop():ue.start()},ee.addEventListener("sessionstart",q),ee.addEventListener("sessionend",Q),this.render=function($,Pe){if(Pe!==void 0&&Pe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if($.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Pe.parent===null&&Pe.matrixWorldAutoUpdate===!0&&Pe.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(Pe),Pe=ee.getCamera()),$.isScene===!0&&$.onBeforeRender(x,$,Pe,A),h=Xe.get($,_.length),h.init(Pe),_.push(h),ie.multiplyMatrices(Pe.projectionMatrix,Pe.matrixWorldInverse),oe.setFromProjectionMatrix(ie),se=this.localClippingEnabled,B=Ie.init(this.clippingPlanes,se),d=He.get($,b.length),d.init(),b.push(d),ee.enabled===!0&&ee.isPresenting===!0){let Qe=x.xr.getDepthSensingMesh();Qe!==null&&Re(Qe,Pe,-1/0,x.sortObjects)}Re($,Pe,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(H,K),de=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,de&&et.addToRenderList(d,$),this.info.render.frame++,B===!0&&Ie.beginShadows();let Fe=h.state.shadowsArray;We.render(Fe,$,Pe),B===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ve=d.opaque,De=d.transmissive;if(h.setupLights(),Pe.isArrayCamera){let Qe=Pe.cameras;if(De.length>0)for(let at=0,tt=Qe.length;at<tt;at++){let ft=Qe[at];we(Ve,De,$,ft)}de&&et.render($);for(let at=0,tt=Qe.length;at<tt;at++){let ft=Qe[at];me(d,$,ft,ft.viewport)}}else De.length>0&&we(Ve,De,$,Pe),de&&et.render($),me(d,$,Pe);A!==null&&M===0&&(N.updateMultisampleRenderTarget(A),N.updateRenderTargetMipmap(A)),$.isScene===!0&&$.onAfterRender(x,$,Pe),Z.resetDefaultState(),w=-1,I=null,_.pop(),_.length>0?(h=_[_.length-1],B===!0&&Ie.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?d=b[b.length-1]:d=null};function Re($,Pe,Fe,Ve){if($.visible===!1)return;if($.layers.test(Pe.layers)){if($.isGroup)Fe=$.renderOrder;else if($.isLOD)$.autoUpdate===!0&&$.update(Pe);else if($.isLight)h.pushLight($),$.castShadow&&h.pushShadow($);else if($.isSprite){if(!$.frustumCulled||oe.intersectsSprite($)){Ve&&re.setFromMatrixPosition($.matrixWorld).applyMatrix4(ie);let at=Ue.update($),tt=$.material;tt.visible&&d.push($,at,tt,Fe,re.z,null)}}else if(($.isMesh||$.isLine||$.isPoints)&&(!$.frustumCulled||oe.intersectsObject($))){let at=Ue.update($),tt=$.material;if(Ve&&($.boundingSphere!==void 0?($.boundingSphere===null&&$.computeBoundingSphere(),re.copy($.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),re.copy(at.boundingSphere.center)),re.applyMatrix4($.matrixWorld).applyMatrix4(ie)),Array.isArray(tt)){let ft=at.groups;for(let At=0,Rt=ft.length;At<Rt;At++){let _t=ft[At],Vt=tt[_t.materialIndex];Vt&&Vt.visible&&d.push($,at,Vt,Fe,re.z,_t)}}else tt.visible&&d.push($,at,tt,Fe,re.z,null)}}let Qe=$.children;for(let at=0,tt=Qe.length;at<tt;at++)Re(Qe[at],Pe,Fe,Ve)}function me($,Pe,Fe,Ve){let De=$.opaque,Qe=$.transmissive,at=$.transparent;h.setupLightsView(Fe),B===!0&&Ie.setGlobalState(x.clippingPlanes,Fe),Ve&&Le.viewport(E.copy(Ve)),De.length>0&&he(De,Pe,Fe),Qe.length>0&&he(Qe,Pe,Fe),at.length>0&&he(at,Pe,Fe),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function we($,Pe,Fe,Ve){if((Fe.isScene===!0?Fe.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Ve.id]===void 0&&(h.state.transmissionRenderTarget[Ve.id]=new xi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Ia:Xi,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let Qe=h.state.transmissionRenderTarget[Ve.id],at=Ve.viewport||E;Qe.setSize(at.z*x.transmissionResolutionScale,at.w*x.transmissionResolutionScale);let tt=x.getRenderTarget();x.setRenderTarget(Qe),x.getClearColor(V),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),de&&et.render(Fe);let ft=x.toneMapping;x.toneMapping=tr;let At=Ve.viewport;if(Ve.viewport!==void 0&&(Ve.viewport=void 0),h.setupLightsView(Ve),B===!0&&Ie.setGlobalState(x.clippingPlanes,Ve),he($,Fe,Ve),N.updateMultisampleRenderTarget(Qe),N.updateRenderTargetMipmap(Qe),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let _t=0,Vt=Pe.length;_t<Vt;_t++){let nn=Pe[_t],bn=nn.object,an=nn.geometry,Ot=nn.material,Ct=nn.group;if(Ot.side===un&&bn.layers.test(Ve.layers)){let dn=Ot.side;Ot.side=ni,Ot.needsUpdate=!0,be(bn,Fe,Ve,an,Ot,Ct),Ot.side=dn,Ot.needsUpdate=!0,Rt=!0}}Rt===!0&&(N.updateMultisampleRenderTarget(Qe),N.updateRenderTargetMipmap(Qe))}x.setRenderTarget(tt),x.setClearColor(V,Y),At!==void 0&&(Ve.viewport=At),x.toneMapping=ft}function he($,Pe,Fe){let Ve=Pe.isScene===!0?Pe.overrideMaterial:null;for(let De=0,Qe=$.length;De<Qe;De++){let at=$[De],tt=at.object,ft=at.geometry,At=Ve===null?at.material:Ve,Rt=at.group;tt.layers.test(Fe.layers)&&be(tt,Pe,Fe,ft,At,Rt)}}function be($,Pe,Fe,Ve,De,Qe){$.onBeforeRender(x,Pe,Fe,Ve,De,Qe),$.modelViewMatrix.multiplyMatrices(Fe.matrixWorldInverse,$.matrixWorld),$.normalMatrix.getNormalMatrix($.modelViewMatrix),De.onBeforeRender(x,Pe,Fe,Ve,$,Qe),De.transparent===!0&&De.side===un&&De.forceSinglePass===!1?(De.side=ni,De.needsUpdate=!0,x.renderBufferDirect(Fe,Pe,Ve,De,$,Qe),De.side=js,De.needsUpdate=!0,x.renderBufferDirect(Fe,Pe,Ve,De,$,Qe),De.side=un):x.renderBufferDirect(Fe,Pe,Ve,De,$,Qe),$.onAfterRender(x,Pe,Fe,Ve,De,Qe)}function ze($,Pe,Fe){Pe.isScene!==!0&&(Pe=le);let Ve=$e.get($),De=h.state.lights,Qe=h.state.shadowsArray,at=De.state.version,tt=Ze.getParameters($,De.state,Qe,Pe,Fe),ft=Ze.getProgramCacheKey(tt),At=Ve.programs;Ve.environment=$.isMeshStandardMaterial?Pe.environment:null,Ve.fog=Pe.fog,Ve.envMap=($.isMeshStandardMaterial?ve:k).get($.envMap||Ve.environment),Ve.envMapRotation=Ve.environment!==null&&$.envMap===null?Pe.environmentRotation:$.envMapRotation,At===void 0&&($.addEventListener("dispose",v),At=new Map,Ve.programs=At);let Rt=At.get(ft);if(Rt!==void 0){if(Ve.currentProgram===Rt&&Ve.lightsStateVersion===at)return Oe($,tt),Rt}else tt.uniforms=Ze.getUniforms($),$.onBeforeCompile(tt,x),Rt=Ze.acquireProgram(tt,ft),At.set(ft,Rt),Ve.uniforms=tt.uniforms;let _t=Ve.uniforms;return(!$.isShaderMaterial&&!$.isRawShaderMaterial||$.clipping===!0)&&(_t.clippingPlanes=Ie.uniform),Oe($,tt),Ve.needsLights=ht($),Ve.lightsStateVersion=at,Ve.needsLights&&(_t.ambientLightColor.value=De.state.ambient,_t.lightProbe.value=De.state.probe,_t.directionalLights.value=De.state.directional,_t.directionalLightShadows.value=De.state.directionalShadow,_t.spotLights.value=De.state.spot,_t.spotLightShadows.value=De.state.spotShadow,_t.rectAreaLights.value=De.state.rectArea,_t.ltc_1.value=De.state.rectAreaLTC1,_t.ltc_2.value=De.state.rectAreaLTC2,_t.pointLights.value=De.state.point,_t.pointLightShadows.value=De.state.pointShadow,_t.hemisphereLights.value=De.state.hemi,_t.directionalShadowMap.value=De.state.directionalShadowMap,_t.directionalShadowMatrix.value=De.state.directionalShadowMatrix,_t.spotShadowMap.value=De.state.spotShadowMap,_t.spotLightMatrix.value=De.state.spotLightMatrix,_t.spotLightMap.value=De.state.spotLightMap,_t.pointShadowMap.value=De.state.pointShadowMap,_t.pointShadowMatrix.value=De.state.pointShadowMatrix),Ve.currentProgram=Rt,Ve.uniformsList=null,Rt}function Ye($){if($.uniformsList===null){let Pe=$.currentProgram.getUniforms();$.uniformsList=Ua.seqWithValue(Pe.seq,$.uniforms)}return $.uniformsList}function Oe($,Pe){let Fe=$e.get($);Fe.outputColorSpace=Pe.outputColorSpace,Fe.batching=Pe.batching,Fe.batchingColor=Pe.batchingColor,Fe.instancing=Pe.instancing,Fe.instancingColor=Pe.instancingColor,Fe.instancingMorph=Pe.instancingMorph,Fe.skinning=Pe.skinning,Fe.morphTargets=Pe.morphTargets,Fe.morphNormals=Pe.morphNormals,Fe.morphColors=Pe.morphColors,Fe.morphTargetsCount=Pe.morphTargetsCount,Fe.numClippingPlanes=Pe.numClippingPlanes,Fe.numIntersection=Pe.numClipIntersection,Fe.vertexAlphas=Pe.vertexAlphas,Fe.vertexTangents=Pe.vertexTangents,Fe.toneMapping=Pe.toneMapping}function qe($,Pe,Fe,Ve,De){Pe.isScene!==!0&&(Pe=le),N.resetTextureUnits();let Qe=Pe.fog,at=Ve.isMeshStandardMaterial?Pe.environment:null,tt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:uo,ft=(Ve.isMeshStandardMaterial?ve:k).get(Ve.envMap||at),At=Ve.vertexColors===!0&&!!Fe.attributes.color&&Fe.attributes.color.itemSize===4,Rt=!!Fe.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),_t=!!Fe.morphAttributes.position,Vt=!!Fe.morphAttributes.normal,nn=!!Fe.morphAttributes.color,bn=tr;Ve.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(bn=x.toneMapping);let an=Fe.morphAttributes.position||Fe.morphAttributes.normal||Fe.morphAttributes.color,Ot=an!==void 0?an.length:0,Ct=$e.get(Ve),dn=h.state.lights;if(B===!0&&(se===!0||$!==I)){let mi=$===I&&Ve.id===w;Ie.setState(Ve,$,mi)}let Zt=!1;Ve.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==dn.state.version||Ct.outputColorSpace!==tt||De.isBatchedMesh&&Ct.batching===!1||!De.isBatchedMesh&&Ct.batching===!0||De.isBatchedMesh&&Ct.batchingColor===!0&&De.colorTexture===null||De.isBatchedMesh&&Ct.batchingColor===!1&&De.colorTexture!==null||De.isInstancedMesh&&Ct.instancing===!1||!De.isInstancedMesh&&Ct.instancing===!0||De.isSkinnedMesh&&Ct.skinning===!1||!De.isSkinnedMesh&&Ct.skinning===!0||De.isInstancedMesh&&Ct.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&Ct.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&Ct.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&Ct.instancingMorph===!1&&De.morphTexture!==null||Ct.envMap!==ft||Ve.fog===!0&&Ct.fog!==Qe||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Ie.numPlanes||Ct.numIntersection!==Ie.numIntersection)||Ct.vertexAlphas!==At||Ct.vertexTangents!==Rt||Ct.morphTargets!==_t||Ct.morphNormals!==Vt||Ct.morphColors!==nn||Ct.toneMapping!==bn||Ct.morphTargetsCount!==Ot)&&(Zt=!0):(Zt=!0,Ct.__version=Ve.version);let Pi=Ct.currentProgram;Zt===!0&&(Pi=ze(Ve,Pe,De));let $o=!1,Ii=!1,hl=!1,Tn=Pi.getUniforms(),Bi=Ct.uniforms;if(Le.useProgram(Pi.program)&&($o=!0,Ii=!0,hl=!0),Ve.id!==w&&(w=Ve.id,Ii=!0),$o||I!==$){Le.buffers.depth.getReversed()?(ne.copy($.projectionMatrix),am(ne),lm(ne),Tn.setValue(W,"projectionMatrix",ne)):Tn.setValue(W,"projectionMatrix",$.projectionMatrix),Tn.setValue(W,"viewMatrix",$.matrixWorldInverse);let bi=Tn.map.cameraPosition;bi!==void 0&&bi.setValue(W,_e.setFromMatrixPosition($.matrixWorld)),Ne.logarithmicDepthBuffer&&Tn.setValue(W,"logDepthBufFC",2/(Math.log($.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Tn.setValue(W,"isOrthographic",$.isOrthographicCamera===!0),I!==$&&(I=$,Ii=!0,hl=!0)}if(De.isSkinnedMesh){Tn.setOptional(W,De,"bindMatrix"),Tn.setOptional(W,De,"bindMatrixInverse");let mi=De.skeleton;mi&&(mi.boneTexture===null&&mi.computeBoneTexture(),Tn.setValue(W,"boneTexture",mi.boneTexture,N))}De.isBatchedMesh&&(Tn.setOptional(W,De,"batchingTexture"),Tn.setValue(W,"batchingTexture",De._matricesTexture,N),Tn.setOptional(W,De,"batchingIdTexture"),Tn.setValue(W,"batchingIdTexture",De._indirectTexture,N),Tn.setOptional(W,De,"batchingColorTexture"),De._colorsTexture!==null&&Tn.setValue(W,"batchingColorTexture",De._colorsTexture,N));let Oi=Fe.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&Ke.update(De,Fe,Pi),(Ii||Ct.receiveShadow!==De.receiveShadow)&&(Ct.receiveShadow=De.receiveShadow,Tn.setValue(W,"receiveShadow",De.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(Bi.envMap.value=ft,Bi.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&Pe.environment!==null&&(Bi.envMapIntensity.value=Pe.environmentIntensity),Ii&&(Tn.setValue(W,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&Je(Bi,hl),Qe&&Ve.fog===!0&&Be.refreshFogUniforms(Bi,Qe),Be.refreshMaterialUniforms(Bi,Ve,D,G,h.state.transmissionRenderTarget[$.id]),Ua.upload(W,Ye(Ct),Bi,N)),Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Ua.upload(W,Ye(Ct),Bi,N),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Tn.setValue(W,"center",De.center),Tn.setValue(W,"modelViewMatrix",De.modelViewMatrix),Tn.setValue(W,"normalMatrix",De.normalMatrix),Tn.setValue(W,"modelMatrix",De.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let mi=Ve.uniformsGroups;for(let bi=0,Ou=mi.length;bi<Ou;bi++){let Qr=mi[bi];z.update(Qr,Pi),z.bind(Qr,Pi)}}return Pi}function Je($,Pe){$.ambientLightColor.needsUpdate=Pe,$.lightProbe.needsUpdate=Pe,$.directionalLights.needsUpdate=Pe,$.directionalLightShadows.needsUpdate=Pe,$.pointLights.needsUpdate=Pe,$.pointLightShadows.needsUpdate=Pe,$.spotLights.needsUpdate=Pe,$.spotLightShadows.needsUpdate=Pe,$.rectAreaLights.needsUpdate=Pe,$.hemisphereLights.needsUpdate=Pe}function ht($){return $.isMeshLambertMaterial||$.isMeshToonMaterial||$.isMeshPhongMaterial||$.isMeshStandardMaterial||$.isShadowMaterial||$.isShaderMaterial&&$.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function($,Pe,Fe){$e.get($.texture).__webglTexture=Pe,$e.get($.depthTexture).__webglTexture=Fe;let Ve=$e.get($);Ve.__hasExternalTextures=!0,Ve.__autoAllocateDepthBuffer=Fe===void 0,Ve.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function($,Pe){let Fe=$e.get($);Fe.__webglFramebuffer=Pe,Fe.__useDefaultFramebuffer=Pe===void 0};let ct=W.createFramebuffer();this.setRenderTarget=function($,Pe=0,Fe=0){A=$,T=Pe,M=Fe;let Ve=!0,De=null,Qe=!1,at=!1;if($){let ft=$e.get($);if(ft.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(W.FRAMEBUFFER,null),Ve=!1;else if(ft.__webglFramebuffer===void 0)N.setupRenderTarget($);else if(ft.__hasExternalTextures)N.rebindTextures($,$e.get($.texture).__webglTexture,$e.get($.depthTexture).__webglTexture);else if($.depthBuffer){let _t=$.depthTexture;if(ft.__boundDepthTexture!==_t){if(_t!==null&&$e.has(_t)&&($.width!==_t.image.width||$.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer($)}}let At=$.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(at=!0);let Rt=$e.get($).__webglFramebuffer;$.isWebGLCubeRenderTarget?(Array.isArray(Rt[Pe])?De=Rt[Pe][Fe]:De=Rt[Pe],Qe=!0):$.samples>0&&N.useMultisampledRTT($)===!1?De=$e.get($).__webglMultisampledFramebuffer:Array.isArray(Rt)?De=Rt[Fe]:De=Rt,E.copy($.viewport),S.copy($.scissor),U=$.scissorTest}else E.copy(te).multiplyScalar(D).floor(),S.copy(fe).multiplyScalar(D).floor(),U=Ae;if(Fe!==0&&(De=ct),Le.bindFramebuffer(W.FRAMEBUFFER,De)&&Ve&&Le.drawBuffers($,De),Le.viewport(E),Le.scissor(S),Le.setScissorTest(U),Qe){let ft=$e.get($.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft.__webglTexture,Fe)}else if(at){let ft=$e.get($.texture),At=Pe;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,ft.__webglTexture,Fe,At)}else if($!==null&&Fe!==0){let ft=$e.get($.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ft.__webglTexture,Fe)}w=-1},this.readRenderTargetPixels=function($,Pe,Fe,Ve,De,Qe,at){if(!($&&$.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=$e.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&at!==void 0&&(tt=tt[at]),tt){Le.bindFramebuffer(W.FRAMEBUFFER,tt);try{let ft=$.texture,At=ft.format,Rt=ft.type;if(!Ne.textureFormatReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Pe>=0&&Pe<=$.width-Ve&&Fe>=0&&Fe<=$.height-De&&W.readPixels(Pe,Fe,Ve,De,O.convert(At),O.convert(Rt),Qe)}finally{let ft=A!==null?$e.get(A).__webglFramebuffer:null;Le.bindFramebuffer(W.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function($,Pe,Fe,Ve,De,Qe,at){if(!($&&$.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=$e.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&at!==void 0&&(tt=tt[at]),tt){let ft=$.texture,At=ft.format,Rt=ft.type;if(!Ne.textureFormatReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Pe>=0&&Pe<=$.width-Ve&&Fe>=0&&Fe<=$.height-De){Le.bindFramebuffer(W.FRAMEBUFFER,tt);let _t=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_t),W.bufferData(W.PIXEL_PACK_BUFFER,Qe.byteLength,W.STREAM_READ),W.readPixels(Pe,Fe,Ve,De,O.convert(At),O.convert(Rt),0);let Vt=A!==null?$e.get(A).__webglFramebuffer:null;Le.bindFramebuffer(W.FRAMEBUFFER,Vt);let nn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await om(W,nn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_t),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Qe),W.deleteBuffer(_t),W.deleteSync(nn),Qe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function($,Pe=null,Fe=0){$.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Pe=arguments[0]||null,$=arguments[1]);let Ve=Math.pow(2,-Fe),De=Math.floor($.image.width*Ve),Qe=Math.floor($.image.height*Ve),at=Pe!==null?Pe.x:0,tt=Pe!==null?Pe.y:0;N.setTexture2D($,0),W.copyTexSubImage2D(W.TEXTURE_2D,Fe,0,0,at,tt,De,Qe),Le.unbindTexture()};let vt=W.createFramebuffer(),kt=W.createFramebuffer();this.copyTextureToTexture=function($,Pe,Fe=null,Ve=null,De=0,Qe=null){$.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),Ve=arguments[0]||null,$=arguments[1],Pe=arguments[2],Qe=arguments[3]||0,Fe=null),Qe===null&&(De!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Qe=De,De=0):Qe=0);let at,tt,ft,At,Rt,_t,Vt,nn,bn,an=$.isCompressedTexture?$.mipmaps[Qe]:$.image;if(Fe!==null)at=Fe.max.x-Fe.min.x,tt=Fe.max.y-Fe.min.y,ft=Fe.isBox3?Fe.max.z-Fe.min.z:1,At=Fe.min.x,Rt=Fe.min.y,_t=Fe.isBox3?Fe.min.z:0;else{let Oi=Math.pow(2,-De);at=Math.floor(an.width*Oi),tt=Math.floor(an.height*Oi),$.isDataArrayTexture?ft=an.depth:$.isData3DTexture?ft=Math.floor(an.depth*Oi):ft=1,At=0,Rt=0,_t=0}Ve!==null?(Vt=Ve.x,nn=Ve.y,bn=Ve.z):(Vt=0,nn=0,bn=0);let Ot=O.convert(Pe.format),Ct=O.convert(Pe.type),dn;Pe.isData3DTexture?(N.setTexture3D(Pe,0),dn=W.TEXTURE_3D):Pe.isDataArrayTexture||Pe.isCompressedArrayTexture?(N.setTexture2DArray(Pe,0),dn=W.TEXTURE_2D_ARRAY):(N.setTexture2D(Pe,0),dn=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Pe.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Pe.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Pe.unpackAlignment);let Zt=W.getParameter(W.UNPACK_ROW_LENGTH),Pi=W.getParameter(W.UNPACK_IMAGE_HEIGHT),$o=W.getParameter(W.UNPACK_SKIP_PIXELS),Ii=W.getParameter(W.UNPACK_SKIP_ROWS),hl=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,an.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,an.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,At),W.pixelStorei(W.UNPACK_SKIP_ROWS,Rt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,_t);let Tn=$.isDataArrayTexture||$.isData3DTexture,Bi=Pe.isDataArrayTexture||Pe.isData3DTexture;if($.isDepthTexture){let Oi=$e.get($),mi=$e.get(Pe),bi=$e.get(Oi.__renderTarget),Ou=$e.get(mi.__renderTarget);Le.bindFramebuffer(W.READ_FRAMEBUFFER,bi.__webglFramebuffer),Le.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ou.__webglFramebuffer);for(let Qr=0;Qr<ft;Qr++)Tn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$e.get($).__webglTexture,De,_t+Qr),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$e.get(Pe).__webglTexture,Qe,bn+Qr)),W.blitFramebuffer(At,Rt,at,tt,Vt,nn,at,tt,W.DEPTH_BUFFER_BIT,W.NEAREST);Le.bindFramebuffer(W.READ_FRAMEBUFFER,null),Le.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(De!==0||$.isRenderTargetTexture||$e.has($)){let Oi=$e.get($),mi=$e.get(Pe);Le.bindFramebuffer(W.READ_FRAMEBUFFER,vt),Le.bindFramebuffer(W.DRAW_FRAMEBUFFER,kt);for(let bi=0;bi<ft;bi++)Tn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Oi.__webglTexture,De,_t+bi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Oi.__webglTexture,De),Bi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,mi.__webglTexture,Qe,bn+bi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,mi.__webglTexture,Qe),De!==0?W.blitFramebuffer(At,Rt,at,tt,Vt,nn,at,tt,W.COLOR_BUFFER_BIT,W.NEAREST):Bi?W.copyTexSubImage3D(dn,Qe,Vt,nn,bn+bi,At,Rt,at,tt):W.copyTexSubImage2D(dn,Qe,Vt,nn,At,Rt,at,tt);Le.bindFramebuffer(W.READ_FRAMEBUFFER,null),Le.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Bi?$.isDataTexture||$.isData3DTexture?W.texSubImage3D(dn,Qe,Vt,nn,bn,at,tt,ft,Ot,Ct,an.data):Pe.isCompressedArrayTexture?W.compressedTexSubImage3D(dn,Qe,Vt,nn,bn,at,tt,ft,Ot,an.data):W.texSubImage3D(dn,Qe,Vt,nn,bn,at,tt,ft,Ot,Ct,an):$.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Qe,Vt,nn,at,tt,Ot,Ct,an.data):$.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Qe,Vt,nn,an.width,an.height,Ot,an.data):W.texSubImage2D(W.TEXTURE_2D,Qe,Vt,nn,at,tt,Ot,Ct,an);W.pixelStorei(W.UNPACK_ROW_LENGTH,Zt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Pi),W.pixelStorei(W.UNPACK_SKIP_PIXELS,$o),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ii),W.pixelStorei(W.UNPACK_SKIP_IMAGES,hl),Qe===0&&Pe.generateMipmaps&&W.generateMipmap(dn),Le.unbindTexture()},this.copyTextureToTexture3D=function($,Pe,Fe=null,Ve=null,De=0){return $.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Fe=arguments[0]||null,Ve=arguments[1]||null,$=arguments[2],Pe=arguments[3],De=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture($,Pe,Fe,Ve,De)},this.initRenderTarget=function($){$e.get($).__webglFramebuffer===void 0&&N.setupRenderTarget($)},this.initTexture=function($){$.isCubeTexture?N.setTextureCube($,0):$.isData3DTexture?N.setTexture3D($,0):$.isDataArrayTexture||$.isCompressedArrayTexture?N.setTexture2DArray($,0):N.setTexture2D($,0),Le.unbindTexture()},this.resetState=function(){T=0,M=0,A=null,Le.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ms}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qt._getUnpackColorSpace()}};var{PI:Ld,sin:Do,cos:qh,acos:Sy,atan2:wy,max:Br,min:Lo,floor:Ti,sqrt:Wm}=Math,Xh=2*Ld,Ty=.91,qm=[{x:-.365,y:.731,rx:.575,ry:.579,start:.102,arc:1.699},{x:.112,y:.746,rx:.644,ry:.66,start:.06,arc:1.819}],Hm=n=>n-Ti(n);function Xm(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Dd(n,e,t,i=!0){let s=new go(n,e,t,ui,Xi);return i&&(s.wrapS=s.wrapT=fi),s.minFilter=s.magFilter=Nn,s.needsUpdate=!0,s}function Ay(){let t=new Uint8Array(3276800),i=Xm(4123);for(let s=0;s<t.length;s+=4)t[s]=t[s+1]=128;for(let s=0;s<3050;s++){let r=i()*1280,o=i()*640,a=Ti(i()*255),l=.53+4.23*i()**4,c=(1+.42*i())*l+.34*l*i()**3,u=(i()-.55)*.24,f=i()*.22,p=l>2.7&&i()<.28?1.4+i()*2.9:0,m=p||1;for(let g=Ti(o-c*m)-1;g<o+c+1;g++){let y=(g-o)/c,d=p&&y<-.6?-.6+(y+.6)*.4/(m-.6):y,h=l*(1+f*d),b=p&&y<-.5?Br(.15,1+1.11*(y+.5)):1,_=r+l*y*u+(p?.34*Do(g*.58)+.56*Do(g*.17):0);for(let x=Ti(_-h)-1;x<_+h+1;x++){let L=(x-_)/(h*b),T=L*L+d*d;if(T>1.55)continue;let M=4*((g+640)%640*1280+(x+1280)%1280),A=Ti(255*Lo(1,Br(0,(1-Wm(T))*h+.45))*(p&&y<-1?.42:1));if(A<=t[M+3])continue;let w=110*Lo(1,l*.54);t[M]=128+Ti(w*Br(-1,Lo(1,L))),t[M+1]=128+Ti(w*Br(-1,Lo(1,d))),t[M+2]=a,t[M+3]=A}}}return Dd(t,1280,640)}function Ey(){let t=new Uint8Array(2150400);for(let s=0;s<560;s++){let r=(s+.5)/560*.8;for(let o=0;o<960;o++){let a=(o+.5)/960*1.44-.99,l=(s*960+o)*4;for(let c=0;c<2;c++){let u=qm[c],f=(u.x-a)/u.rx,p=(u.y-r)/u.ry,m=f*f+p*p;if(m>1.025||m<.036)continue;let g=(wy(p,f)-u.start)/u.arc;if(g<0||g>1.009)continue;m<1&&g<=1&&(t[l+c]=1+Ti(254*Sy(1-2*g)/Ld+.5));let y=Wm(m),d=Br(0,1-Lo(Math.abs(y-1)*95,Math.abs(g-1)*145));t[l+2]=Br(t[l+2],Ti(255*d)),t[l+3]=Ti(125+57*qh(y*128)+34*Do(y*807)+21*qh(y*335)+17*Do(y*371))}}}let i=Dd(t,960,560,!1);return i.minFilter=i.magFilter=ei,i}function Cy(){let t=new Uint8Array(1048576),i=Xm(337);for(let s=0;s<830;s++){let r=s<143?0:s<289?1:2,o=Ti(i()*512),a=Ti(i()*512),l=r===2?1:Ti((r?11:5)*(1+i()**2*2.25)),c=64+i()*184;for(let u=0;u<l;u++){let f=(u+.5)/l,p=4*((o+(a+u)*512)%(512*512));t[p+r]=Ti(c*(r===2?1:Do(Ld*f)))}}return Dd(t,512,512)}var Rd;function Ud(){if(Rd)return Rd;let n=document.createElement("canvas");n.width=1536,n.height=192;let e=n.getContext("2d");e.scale(1.5,1.5),e.translate(0,64);function t(c,u,f=1){e.beginPath(),e.moveTo(c[0],c[1]);for(let p=2;p<c.length;p+=2)e.lineTo(c[p],c[p+1]);e.strokeStyle=u,e.lineWidth=f,e.stroke()}function i(c,u){e.beginPath(),e.moveTo(c[0],c[1]);for(let f=2;f<c.length;f+=2)e.lineTo(c[f],c[f+1]);e.fillStyle=u,e.fill()}let s="#05070b",r="#313b49",o="#96a6b0",a=e.createLinearGradient(0,-7,0,7);for(let[c,u]of[[0,s],[.27,"#0e131b"],[.5,s],[.63,"#4f6173"],[.72,"#222936"],[1,"#020306"]])a.addColorStop(c,u);e.lineCap="round",e.lineJoin="round",e.shadowColor="#071321a1",e.shadowOffsetY=3,e.shadowBlur=8,t([193,-.2,277,-2,581,-4,915,-2,1015,1],s,10),e.shadowBlur=e.shadowOffsetY=0,t([193,0,463,-3,672,-3,1016,1],a,8.1),t([198,3,510,.3,736,.6,1013,4],"#96acbf",1.52),t([198,-4,510,-7,736,-7,1013,-3],s,3);for(let c of[[226,0,276,10,343,13,440,8,478,1],[478,1,535,16,580,18,663,18,728,1],[728,1,767,11,855,12,932,9,976,3],[320,11,393,17,501,23,670,23,775,17,875,11]])t(c,"#050911",7),t(c.map((u,f)=>f%2?u+2:u),"#738293",1.38);function l(c,u,f){e.fillStyle=s,e.beginPath(),e.arc(c,u,f,0,Xh),e.fill(),e.fillStyle=r,e.beginPath(),e.arc(c,u,f*.67,0,Xh),e.fill(),t([c-f*.4,u-f*.36,c+f*.4,u-f*.36],o,1.9)}for(let c of[231,477,729,975])l(c,3,5);i([-2,-32,300,-31,550,-13,600,5,594,17,539,-1,293,-13,-3,-11],s),t([0,-13,300,-15,540,-4,598,12],r,4),t([0,-32,300,-31,536,-14,591,4],"#737d90",2.5),i([0,-45,131,-38,213,-33,225,-13,0,-5],"#090e17"),t([4,-43,134,-36,211,-31],"#47586c",4),l(193,-24,11),i([533,4,548,-3,628,1,646,8,646,23,635,27,548,27,532,20],s),t([541,6,552,3,624,5,638,10],"#92a8b8",4),t([547,22,628,22],r,4);for(let c=0;c<4;c++)t([555+c*7,10,555+c*7,18],"#526077",2);return l(609,13,11),Rd=n,n}function Ry(){let n=new Vn(Ud());return n.flipY=!1,n.generateMipmaps=!0,n.minFilter=wi,n.anisotropy=2,n}var Pd;function Py(){return Pd||(Pd=[Ay(),Ey(),Cy(),Ry()]),Pd}var Id=["srLens","srWipe","srAir","srBlade"],Yh=class{constructor(){this.uniforms={srSky:{value:new qt},srArmA:{value:new qt},srArmB:{value:new qt}};for(let e of Id)this.uniforms[e]={value:null};this.live=!1}update(e,t,i,s,r){if(!this.live){let c=Py();Id.forEach((u,f)=>this.uniforms[u].value=c[f].clone()),this.live=!0}let o=Number.isFinite(e)?e:0,a=Hm(o*.813),l=.5-.5*qh(Xh*Lo(1,a/Ty));this.uniforms.srSky.value.set(t/Br(1,i),a,Br(0,Lo(1.6,(s?.speed||0)/136)),.0024*Do(Xh*o*.03125));for(let c=0;c<2;c++){let u=qm[c],f=u.start+l*u.arc;this.uniforms[c?"srArmB":"srArmA"].value.set(-qh(f),-Do(f),Hm(o/128),r?1.02:.64)}}dispose(){if(this.live)for(let e of Id)this.uniforms[e].value.dispose(),this.uniforms[e].value=null;this.live=!1}},Ym=`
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
`;var{PI:Uo,sin:Iy,cos:$m,acos:Ly,atan2:Km,sqrt:Qm,min:nr,max:Jh,floor:Nd}=Math,Or=n=>n-Nd(n),Zm=n=>nr(1,Jh(0,n)),kd=[{x:.413,y:.751,w:.349,h:.59,from:.091,arc:1.667,heel:.188},{x:.739,y:.747,w:.353,h:.62,from:.109,arc:1.723,heel:.188}],Fd=.9;function Jm(n,e,t){let i=(t.x-n)/t.w,s=(t.y-e)/t.h,r=i*i+s*s,o=(Km(s,i)-t.from)/t.arc;return o<0||o>1||r>1||r<t.heel**2?-1:Fd*.5*Ly(1-2*o)/Uo}function jm(n,e){return n<0?1:nr(Or(e-n),Or(e-Fd+n))}var Zh,hc;function Dy(){let n=942312,e=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;Zh=Array.from({length:1030},()=>{let i=e(),s=e()*.755,r=.0011+.0048*e()**3,o=.5+Qm(nr(1,Uy(i,s)));return{x:i,y:s,r:r*o,q:e(),start:e()*.87,drift:e(),tile:Nd(e()*4),a:Jm(i,s,kd[0]),b:Jm(i,s,kd[1])}}),hc=document.createElement("canvas"),hc.width=160,hc.height=64;let t=hc.getContext("2d");for(let i=0;i<4;i++){t.save(),t.translate(20+i*40,28),t.rotate([.17,-.21,.04,.34][i]),t.scale([.91,.96,.81,.82][i],[1.04,.94,1.22,1.53][i]);let s=t.createLinearGradient(0,-16,0,16);for(let[r,o]of[[0,"#051525d8"],[.49,"#0f2c491a"],[.75,"#91d1ff56"],[.96,"#dbf7fff5"],[1,"#5da8ee88"]])s.addColorStop(r,o);t.beginPath(),t.arc(0,0,15,0,Uo*2),t.fillStyle=s,t.fill(),t.strokeStyle="#152736b5",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(0,0,12,.32,1.91),t.lineWidth=3.4,t.strokeStyle="#dbf6ffcf",t.stroke(),t.beginPath(),t.ellipse(-5,-9,5,2.8,-.35,0,Uo*2),t.ellipse(9,-4,1.7,1.9,0,0,Uo*2),t.fillStyle="#ffffffed",t.fill(),t.restore()}}function Uy(n,e){return Math.abs(n-.49)*1.35+Math.abs(e-.45)*.3}function ky(n,e,t,i,s,r){let{x:o,y:a,w:l,h:c,from:u,arc:f}=i,p=u+s*f,m=-l*e*$m(p),g=-c*t*Iy(p),y=Qm(m*m+g*g),d=Jh(y*.125,nr(t,e*.57)*.066);n.save(),n.translate(o*e,a*t),n.rotate(Km(g,m)),n.imageSmoothingQuality="high",n.drawImage(Ud(),0,-d*.5,y,d),n.restore()}function e2(n,e,t,i,s,r,o=!0){if(!(e>0&&t>0))return;let a=Number.isFinite(s)?s:0,l=i?.speed||0;n.save(),n.lineWidth=Jh(.65,nr(e/100,t/51)*.075),n.strokeStyle=o?r?"#ddf1ff46":"#b7daf635":"rgba(192,225,255,.28)",n.beginPath();for(let c=0;c<(o?104:156);c++){let u=Or(c*.48747),f=Or(c*.614087),p=Or(f+a*(.45+u*.45)),m=Or(c*.72743+(1-p)*.077),g=t*(.006+u*.022);n.moveTo(m*e,p*t),n.lineTo(m*e-g*.15+(m-.5)*l*.11,p*t+g+(p-.43)*l*.094)}if(n.stroke(),o){Zh||Dy();let c=Or(a*.815),u=.5-.5*$m(2*Uo*nr(1,c/Fd)),f=nr(e*.69,t),p=nr(Zh.length,Nd(390+e*t*.001));for(let m=0;m<p;m++){let g=Zh[m],y=nr(jm(g.a,c),jm(g.b,c)),d=g.a<0&&g.b<0,h=d?Or(g.start+a*(.19+.11*g.drift)):y-g.start;if(h<=0)continue;let b=Zm(h*12)*(d?Zm((1-h)*8):1),_=g.r*f*(1+h*.28);if(_<.41)continue;let x=d?(g.drift-.56)*h*h*t*.068:0,L=g.x*e-x*.09,T=g.y*t-x;n.globalAlpha=(r?.79:.72)*b*(.53+.47*g.q),n.drawImage(hc,g.tile*40,0,40,64,L-_*1.25,T-_*1.75,_*2.5,_*4)}n.globalAlpha=1;for(let m of kd)n.strokeStyle=r?"#d3ecff29":"#acd5f621",n.lineWidth=Jh(.5,f*.0015),n.beginPath(),n.ellipse(m.x*e,m.y*t,m.w*e,m.h*t,0,Uo+m.from,Uo+m.from+m.arc),n.stroke(),ky(n,e,t,m,u,r)}n.restore()}var{sin:Zi,cos:Ps,PI:vn,min:za,max:Fa,ceil:Na}=Math,Ny=["#ff5843","#48d8e7","#f79547","#f6c749","#819fff","#fdb568","#ff8844","#65a9ff","#37d8c0","#bdde51"],Fy=["#282833","#222736","#292b32","#302f30","#232e3d","#44332d","#2a2429","#252a36","#1e2f35","#302127"],ut="#04080e",ir="#111926",fs="#828e98";function $h(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Et(n,e,t,i,s,...r){let o=n.createLinearGradient(e,t,i,s);return r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),o}function $t(n,e,t){n.fillStyle=t,n.fill(new Path2D(e))}function pt(n,e,t,i,s,r,o){n.fillStyle=o,n.beginPath(),n.roundRect(e,t,i,s,r),n.fill()}function wt(n,e,t,i,s,r=0,o=0,a=2*vn){n.beginPath(),n.arc(e,t,i,o,a),r?(n.lineWidth=r,n.strokeStyle=s,n.stroke()):(n.fillStyle=s,n.fill())}function Fn(n,e,t,i,s,r){n.font="bold "+s+"px Race, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle=r,n.fillText(e,t,i)}var jh;function Kh(n,e,t,i,s,r){if(!jh){jh=$h(128,128);let o=jh.getContext("2d"),a=o.createImageData(128,128),l=a.data,c=281;for(let u=0;u<l.length;u+=4){c=Math.imul(1664525,c)+1013904223>>>0;let f=c>>>31;l[u]=f?206:0,l[u+1]=f?216:2,l[u+2]=f?238:7,l[u+3]=(c>>>16&255)*(f?.112:.258)}o.putImageData(a,0,0)}n.save(),n.globalAlpha=za(.96,r/(i*s)*12),n.fillStyle=n.createPattern(jh,"repeat"),n.fillRect(e,t,i,s),n.restore()}function t2(n,e,t,i){n.save(),n.translate(e,t);let s=Et(n,0,-57,0,57,"#b5bec8","#464f5c",ut,fs);i?(wt(n,0,0,58,ut),wt(n,0,0,54,s,6),wt(n,0,0,47,"#333c4a",4),wt(n,0,0,44,ut),n.clip(),n.rotate(-.26)):(pt(n,-78,-42,156,84,10,s),pt(n,-76,-39,152,78,8,ut),n.clip());for(let r=-3;r<=3;r++)pt(n,-76,r*12-2,152,7,2,Et(n,0,r*12-2,0,r*12+5,"#515965","#191e23",ut));pt(n,-14,-6,28,12,3,ut),pt(n,-13,-4,26,6,1,Et(n,0,-4,0,2,"#d3dae6","#3c3e41")),n.restore()}function xn(n,e,t,i=1){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function zd(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s+"78"),r.addColorStop(.4,s+"2e"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}function n2(n,e,t,i,s){let r=i?"#f8f8fb":"#fff7e6";wt(n,0,0,104,"#000209"),wt(n,0,0,102,Et(n,0,-102,0,102,"#29354c","#677483","#13171c","#6c727f","#bbbec3"),4),wt(n,0,0,98,"#070910",4);let o=n.createRadialGradient(0,18,15,0,0,96);o.addColorStop(0,"#1b2431"),o.addColorStop(.38,"#0b111a"),o.addColorStop(.8,"#050910"),o.addColorStop(1,"#1a232a"),wt(n,0,0,96,o),wt(n,0,0,94,e+"a1",2);for(let l=24;l<=72;l+=3)wt(n,0,0,l,"#99aac012",.9);let a=t?9:12;for(let l=0;l<=a*5;l++){let c=(.767+1.466*l/(a*5))*vn,u=l%5===0,f=t&&l>=35?"#ff5a30":s?e:r;u&&Fn(n,t?l/5:l*4,63*Ps(c),63*Zi(c),t?19:15,f),n.save(),n.rotate(c),n.shadowColor=f,n.shadowBlur=i?0:u?3:1,n.fillStyle=f,n.fillRect(u?75:84,-1.5,u?15:6,u?3.4:1.8),n.restore()}t&&wt(n,0,0,83,"#ff3f237a",14,1.906*vn,2.23*vn),Fn(n,t?"\xD71000":"km/h",0,41,14,r),wt(n,0,0,53,e+"74",.8,.76*vn,2.23*vn),n.save(),wt(n,0,0,96,"#0000"),n.clip(),$t(n,"M-100 -100L100 -100V-18Q5 -30 -100 39Z",Et(n,0,-90,-15,0,"#bcd7ff07","#bcd7ff23","#bcd7ff0c")),n.restore()}function zy(n,e,t,i){let s=Et(n,20,-92,52,126,"#323942","#a5b1b7","#4c5767","#14181f","#3f4b5c"),r=e?"#778598":"#4a5b6e",o=e?"#262932":"#111721",a=[2,5,7].includes(i);n.save(),n.lineCap="round";for(let c of[-.132,vn+.132,vn*.5]){if(n.save(),n.rotate(c),$t(n,"M30 -56 L252 -27 L259 14 L140 25 L57 69 Z",ut),$t(n,"M57 -46 L235 -26 L245 6 L148 17 L57 53 Z",s),xn(n,"M58 -45 L225 -26",e?"#d7e0ef":"#abbfd0",1.8),a)for(let u=0;u<3;u++)wt(n,112+u*37,-4,14-u*2,fs),wt(n,112+u*37,-5,13-u*2,ut);else pt(n,110,-15,95,25,12,"#8e969d"),pt(n,110,-17,95,25,12,ut),pt(n,115,-9,84,9,4,"#252b35");$t(n,"M235 -88 Q228 -28 194 -20 L198 15 Q232 27 236 58 L277 49 L280 -70 Z",o),n.restore()}let l=n.createRadialGradient(-3,-1,241,0,0,311);[ut,"#141a20",r,o,"#0a0e13","#252c34",ut].forEach((c,u)=>l.addColorStop([0,.075,.38,.71,.86,.96,1][u],c)),wt(n,0,0,277,l,68),wt(n,0,0,309,e?"#a6b2be":"#687686",1.7,1.06*vn,1.97*vn),n.save(),n.beginPath(),n.arc(0,0,306,0,vn*2),n.arc(0,0,246,0,vn*2,!0),n.clip(),Kh(n,-310,-310,620,620,22100);for(let c=0;c<2;c++){n.save(),n.rotate(c*vn);for(let u=0;u<6;u++)for(let f=-21;f<22;f++){let p=(f+u%2*.5)*.028,m=(258+u*8.6)*Ps(p),g=(258+u*8.6)*Zi(p);wt(n,m,g+.93,2.1,"#c6d7e254"),wt(n,m,g,2.05,"#080911e3")}n.restore()}n.fillStyle=Et(n,0,-306,0,-37,e?"#ffedc725":"#bad9ff19","#0913220b","#00010453"),n.fillRect(-310,-310,620,620),n.restore(),wt(n,0,0,252,ut,9),wt(n,0,0,289,e?"#fce3b71f":"#98c7dd1a",8,1.19*vn,1.71*vn),n.save(),n.beginPath();for(let c=0;c<124;c++){let u=c*vn/62;n.moveTo(249*Ps(u),249*Zi(u)),n.lineTo(256*Ps(u+.019),256*Zi(u+.019)),n.lineTo(249*Ps(u+.028),249*Zi(u+.028))}n.strokeStyle=t+"d6",n.lineWidth=2.35,n.stroke(),n.restore();for(let c of[1.2,1.8,.2,.8])n.save(),n.rotate(c*vn),pt(n,246,-3,62,6,2,ut),pt(n,252,3,50,1,0,fs),n.restore();i!==5&&(pt(n,-15,-311,30,66,3,ut),pt(n,-11,-310,22,64,3,Et(n,0,-311,0,-242,"#402622",t,"#fff8df",t,"#532326"))),wt(n,0,0,96,ut),wt(n,0,0,88,s),wt(n,0,0,84,ut),wt(n,0,0,78,Et(n,0,-78,0,78,r,o,ut));for(let c=0;c<6;c++){let u=vn/3*(c+.5),f=64*Ps(u),p=64*Zi(u);wt(n,f,p,7,ut),wt(n,f,p-1,5,fs),wt(n,f,p-1,3,ut)}wt(n,0,0,48,ut),wt(n,0,0,43,t,2),Fn(n,"NP",0,-4,36,"#eeeef0"),n.restore()}function By(n,e,t){let i=t?"#a8b1bc":"#758398",s="#060812",r=t?"#727f93":"#4b5668";n.save(),n.lineJoin=n.lineCap="round",$t(n,"M-6 138 L-58 100 Q-89 32 -68 -34 Q-59 -60 -31 -83 L30 -92 Q90 -43 77 42 L57 113Z","#030611c9");for(let c=0;c<4;c++){n.save(),n.translate(-7+c*8,-77+c*25),n.rotate(-.22+c*.093);let u="M-24 16 Q-42 -14 -17 -21 L29 -23 Q77 -25 82 13 Q81 21 58 32 L0 33Z";$t(n,u,Et(n,0,-24,0,29,r,"#1d2533",s,s)),xn(n,u,ut,2),xn(n,"M25 -18 Q67 -19 72 14","#929fb68c",1.5),n.restore()}let o="M-54 -48 Q-52 -66 -30 -79 L39 -84 Q62 -76 70 -54 L86 -13 Q102 13 95 42 L69 116 L-23 106 Q-51 67 -56 32Z";$t(n,o,Et(n,-49,-19,92,-14,"#090d14","#344151","#252d38","#141b24",s)),n.save(),n.clip(new Path2D(o)),Kh(n,-63,-88,170,205,3540),n.restore(),xn(n,o,ut,2.4);let a="M-33 -59 L25 -74 Q50 -75 60 -53 L77 -12 Q82 3 64 34 L21 69 L-16 35 Z";$t(n,a,Et(n,0,-73,17,45,r,"#424d5a","#202c3c","#0e141f")),n.save(),n.clip(new Path2D(a));for(let c=0;c<18;c++)for(let u=0;u<14;u++)wt(n,-27+u*7+c%2*3.5,-70+c*7.5,1.75,"#080b15ad");n.restore(),xn(n,a,"#647080",2.2),n.save(),n.setLineDash([4,3]),xn(n,a,"#111620",1.65),n.restore();for(let c=0;c<3;c++)n.save(),n.translate(-17+4*c,-54+c*16),n.rotate(-.23),pt(n,0,0,63-c*3,11,5,"#070910"),pt(n,1,1,60-c*3,7,4,Et(n,0,0,0,8,i,r,"#18202b")),n.restore();$t(n,"M85 -33 L75 13 L36 63 L76 48 L97 13Z",e),$t(n,"M42 70 L81 54 L92 36 L85 59Z",t?"#fbe7d0":"#a4acb3"),$t(n,"M-39 -4 Q-77 -42 -81 -22 Q-88 32 -50 58 Q-22 69 -8 98 L11 86 Q1 50 -14 11Z",ut);let l="M-8 95 Q-21 67 -43 58 Q-70 48 -77 16 L-80 -14 Q-75 -36 -56 -27 L-36 5 Q-17 5 -3 31 L18 78Z";$t(n,l,Et(n,-63,-42,-32,90,i,"#455063","#202532","#090f18")),xn(n,l,"#8491a480",1.9),$t(n,"M-73 -8 L-42 2 L-46 -5 L-75 -16Z",e),xn(n,"M-65 30 Q-54 21 -35 20 M-58 39 Q-42 26 -22 31","#0a121ccf",4.9),xn(n,"M-58 43 Q-42 30 -22 35","#8b9aa16b",2.2),$t(n,"M-31 81 L87 58 L91 122 L-14 142Z",Et(n,-28,73,90,65,"#343b46","#0f151e",ut)),xn(n,"M-28 84 L82 63",e,4.2),$t(n,"M-21 91 L30 84 L46 102 L-11 115Z",e),xn(n,"M-4 92 L9 107 M8 90 L21 105 M20 88 L33 103",ut,5),n.restore()}function Oy(n,e,t){$t(n,"M-62 -3 L53 -3 L69 24 L60 52 L72 90 L66 113 L113 320 L-113 320 L-65 95 L-78 51Z",Et(n,-70,0,86,0,ut,t?"#546174":"#303948","#1f2937","#131923",ut));for(let s of[28,69,134])$t(n,"M-66 "+s+" q87 24 135 -21 q-32 67 -135 21",Et(n,0,s-4,0,s+24,"#04080f04","#03060be6"));xn(n,"M53 15 Q44 75 66 117 L96 303",e,5),xn(n,"M59 15 Q51 75 73 117 L102 303","#a0a9b5",2)}function Vy(n,e,t,i,s){let r=t?"#62707b":"#3c4654",o=t?"#343e4a":"#1c2430",a="#080a0f";pt(n,-e,959,2*e,610,0,Et(n,0,970,0,1420,o,ir,ut,"#020205")),pt(n,-e-10,969,Fa(1,e-753),235,27,ut),e>837&&(pt(n,-e-10,975,e-763,222,24,Et(n,0,975,0,1190,o,ir)),pt(n,-839,1002,43,21,5,ut),pt(n,-838,1004,40,10,4,r),Fn(n,"HK    /    "+sn[s][0],-864,933,19,fs)),pt(n,403,951,196,189,22,Et(n,403,951,403,1150,ut,o,ir)),pt(n,417,967,165,59,9,ut);for(let l=0;l<4;l++)pt(n,423+l*39,970,35,49,5,Et(n,0,970,0,1018,r,ir,o)),l<3&&pt(n,433+l*39,979,15,3,1,l>0?"#859299":i);pt(n,433,1037,131,8,4,ut),e>640&&(pt(n,623,878,e-578,198,34,ut),pt(n,629,884,e-567,177,31,o),pt(n,664,926,e,120,21,ut),$t(n,"M674 921 L801 921 L785 939 L675 945 Z",Et(n,0,921,0,945,"#a7afb9","#252b35",r)),$t(n,"M597 1501 Q607 1105 689 1134 L1421 1220 L1464 1511Z",Et(n,0,1156,0,1341,r,o,ut))),pt(n,-322,1045,675,485,72,Et(n,0,1045,0,1446,"#020305",ut,"#10141c"));for(let l=0;l<2;l++){let c=l?192:16,u=l?1215:1224,f=l?62:117,p=l?158:99;pt(n,c,u,f,p,11,a),pt(n,c+5,u+4,f-10,p-10,9,Et(n,c,u,c+46,u+86,"#20242e","#3b4350","#171d27"));for(let m=0;m<(l?2:4);m++)for(let g=0;g<(l?6:4);g++)wt(n,c+18+m*26,u+16+g*21,6,a)}n.save(),n.translate(-553,943),n.transform(.94,-.035,-.09,1,0,0),pt(n,-188,-30,375,760,30,Et(n,-185,0,170,0,ut,r,"#181f29",o,ut)),pt(n,-171,-9,341,725,22,Et(n,-169,0,170,0,o,ut,"#0d1118",o)),pt(n,-160,53,317,181,14,a);for(let l=-1;l<=1;l++){let c=l*99;wt(n,c,113,44,"#020407"),wt(n,c,113,40,Et(n,0,74,0,158,fs,o,ut)),wt(n,c,113,32,ut),l===-1?(wt(n,c,113,44,"#5799e4",3,.77*vn,1.5*vn),wt(n,c,113,44,"#e96350",3,1.5*vn,2.2*vn)):wt(n,c,113,44,"#828893",2,.77*vn,2.22*vn),n.save(),n.translate(c,113),n.rotate(l*.31-.28),pt(n,-3,-31,6,15,2,i),n.restore(),Fn(n,["TEMP","FAN","MODE"][l+1],c,122,13,"#a1a7ae")}for(let l=0;l<6;l++)pt(n,-147+l*49,181,45,39,6,Et(n,0,181,0,221,o,ir)),pt(n,-130+l*49,186,14,3,1,l===1?i:"#525c6a"),Fn(n,["A/C","AUTO","OFF","REAR","IN","OUT"][l],-124+l*49,205,11,"#babbbc");pt(n,-160,250,316,99,9,ut),pt(n,-145,260,290,27,3,a),pt(n,-160,374,316,311,32,Et(n,-190,0,171,0,r,ir,o,r)),pt(n,-150,382,296,290,25,ut),wt(n,-15,527,100,o),wt(n,-15,527,94,ut);for(let l=0;l<8;l++)n.save(),n.translate(-15,527),n.rotate(l*vn/4),$t(n,"M0 -89 L5 -8 L32 -13Z",o),n.restore();pt(n,-36,347,44,186,14,Et(n,-41,0,1,0,ut,r,fs,ut)),wt(n,-14,349,65,ut),wt(n,-14,348,61,Et(n,0,284,0,414,fs,o,ut)),wt(n,-14,343,52,ut),wt(n,-14,343,50,Et(n,0,291,0,401,r,o,ut)),wt(n,-14,343,40,i,2),Fn(n,"P",-14,342,40,"#f0f4f7"),n.restore()}function Gy(n,e,t,i,s,r,o){let a=za(2.3,2080/n,1180/e),l=Na(n*a),c=Na(e*a),u=$h(l,c),f=u.getContext("2d"),p=r?1.057:1,m=l/c*500/p,g=o?"#"+o.accent.toString(16).padStart(6,"0"):Ny[t],y=i?"#6b7581":"#313c4c",d=i?"#363e48":"#1c2534",h=i?"#191f28":"#0b101b",b=[0,4,6,8].includes(t),_=[2,5,7].includes(t),x=o?"#"+o.dash.toString(16).padStart(6,"0"):Fy[t],L=t===1||t===8,T=o?"#"+o.dial.toString(16).padStart(6,"0"):t===8?"#78ffe3":"#83ebff";f.translate(l/2,0),f.scale(c*p/1e3,c*p/1e3),r&&f.translate(0,-502);for(let F of[-1,1]){f.save(),f.scale(F,1);let G=m*(F>0?.91:1.08),D=m*(F>0?.83:1),H=G-za(m*.326,285);$t(f,"M"+(H-18)+" 0 Q"+(G-90)+" 394 "+D+" 738 L"+(m+8)+" 792 L"+(m+6)+" 0Z",ut),$t(f,"M"+H+" 0 Q"+(G-78)+" 394 "+(D+10)+" 738 L"+(m+6)+" 792 L"+(m+6)+" 0Z",Et(f,H,180,G,100,d,h,ut)),F>0&&($t(f,"M"+(H+111)+" 0 L"+(m+12)+" 27 L"+(m+10)+" 705 L"+(D+46)+" 575 Q"+(G+21)+" 341 "+(H+111)+" 0Z","#111b28"),$t(f,"M"+(H+142)+" 0 L"+(m+12)+" 27 L"+(m+10)+" 633 L"+(D+69)+" 544 Q"+(G+39)+" 311 "+(H+142)+" 0Z","#25303b"));let K="M"+(H-13)+" 0 Q"+(G-86)+" 394 "+(D+4)+" 738";xn(f,K,i?"#6c717a":"#424953",3);let te="M"+(H+21)+" 0 Q"+(G-59)+" 394 "+(D+22)+" 738";xn(f,te,ut,4),f.setLineDash([7,5]),xn(f,te,"#959da85b",1.7),f.restore()}pt(f,-m,0,2*m,70,0,Et(f,0,0,0,70,"#080c18ab","#10162200"));let M="#"+(s>>>0).toString(16).padStart(6,"0");$t(f,"M"+-m+" 693 Q-330 633 "+m+" 693 L"+m+" 760 L"+-m+" 760 Z",Et(f,0,656,0,715,M,ut));let A="M"+-m+" 709 Q0 637 "+m+" 708 L"+m+" 1030 L"+-m+" 1030 Z";$t(f,A,Et(f,0,670,0,1e3,h,y,x,d,h,ut)),$t(f,A,Et(f,-m,660,m,732,x+"97","#eff2ff13",x+"78","#13131a35",x+"78")),f.save(),f.clip(new Path2D(A)),Kh(f,-m,666,m*2,301,63e3),xn(f,"M"+-m+" 712 Q0 640 "+m+" 711",i?"#a2a9b2":"#526175",3);let w="M"+-m+" 814 Q0 789 "+m+" 812";xn(f,w,ut,8),xn(f,w,"#9da8b291",2.3),f.save(),f.translate(0,7),f.setLineDash([5,6]),xn(f,w,g+"bf",2.8),f.restore();for(let F of[-1,1]){f.save(),f.scale(F,1);for(let G=0;G<3;G++)pt(f,236+G*4,688+G*6,272-G*11,4,2,"#05080ead");if(xn(f,"M236 706 L487 708","#8ca3b54c",2),m>800){$t(f,"M630 710 L751 713 L817 737 L658 733Z",h);for(let G=0;G<9;G++)xn(f,"M"+(642+G*13)+" 713 l32 17",y,2);xn(f,"M659 735 L818 739","#c5cce34c",2)}f.restore()}f.save(),f.beginPath(),f.rect(-m,876,2*m,177),f.clip();for(let F=-m-64;F<m;F+=14)xn(f,"M"+F+" 871 l101 115","#8c9baa2b",5),xn(f,"M"+F+" 877 l-76 118","#04070b64",4);f.restore(),pt(f,-m,841,m*2,31,4,Et(f,0,841,0,872,ut,d,h)),pt(f,-m,842,m*2,6,1,Et(f,-m,840,m,842,"#424951","#a6a5a1","#414753","#232730","#838c94","#414b56")),pt(f,-m,863,m*2,3,1,g+"7a"),f.restore(),r&&Vy(f,m,i,g,t),f.save(),f.translate(-542,724),f.transform(.94,-.035,-.09,1,0,0),pt(f,-188,-18,373,402,32,Et(f,-188,0,185,0,ut,y,h,d,ut)),pt(f,-177,-12,353,396,30,Et(f,0,0,0,251,d,ut)),pt(f,-164,2,328,383,25,h);for(let F of[-1,1])t2(f,F*(b?78:81),65,b);pt(f,-134,139,268,75,6,ut),pt(f,-94,149,188,49,3,"#06131b");for(let F of[-1,1]){wt(f,114*F,173,16,fs),wt(f,114*F,174,14,ir),wt(f,114*F,165,2,g);for(let G=0;G<3;G++)pt(f,F*109-12,220+G*17,24,12,2,d),pt(f,F*109-5,224+G*17,10,2,1,g)}Fn(f,"NIGHT PASS",-21,171,20,g),Fn(f,sn[t][0],55,171,20,"#d2efff"),pt(f,-92,227,184,65,8,ut);for(let F=0;F<10;F++)pt(f,-81+17*F,258-16*Zi(F*.8),12,27+16*Zi(F*.8),1,g+"91");f.restore(),t2(f,468,826,b);let I="M-410 897 Q-360 690 -236 664 Q-10 623 236 664 Q360 690 410 897 L420 1100 L-420 1100 Z";if($t(f,I,Et(f,0,637,0,860,y,x,h,ut)),f.save(),f.clip(new Path2D(I)),Kh(f,-409,640,818,233,5900),f.restore(),f.save(),f.translate(0,13),f.scale(.97,1),f.lineWidth=2.3,f.setLineDash([6,5]),f.strokeStyle=g+"8b",f.stroke(new Path2D(I)),f.restore(),$t(f,"M-370 945 Q-300 660 0 671 Q300 660 370 945 L380 1100 L-380 1100Z",Et(f,0,666,0,999,ut,"#040711","#151b26")),r){$t(f,"M-420 917 Q-347 1025 -261 1025 L261 1025 Q336 1016 420 917 L420 1103 L-420 1103 Z",Et(f,0,1e3,0,1103,ut,d,h)),pt(f,-386,1062,784,48,13,Et(f,0,1062,0,1110,h,d,ut)),pt(f,-110,1010,220,152,48,Et(f,-110,0,105,0,ut,d,h,ir,ut));for(let F of[-1,1]){f.save(),f.scale(F,1),$t(f,"M75 1027 L338 997 L329 972 L75 987 Z",Et(f,0,973,0,1027,d,ut)),pt(f,279,956,109,55,18,Et(f,0,956,0,1010,y,d,ut));for(let G of[306,337,344,351])pt(f,G,958,4,52,1,ut);f.restore()}wt(f,347,1053,34,ut),wt(f,347,1053,30,Et(f,0,1024,0,1084,fs,ut,d)),wt(f,347,1053,25,_?ir:"#ad2821"),Fn(f,_?"KEY":"START",347,1054,13,"#fdfcf2")}let E=[0,1,4,6,8,9].includes(t);if(L){pt(f,-212,724,424,216,29,Et(f,0,724,0,940,"#728594","#09121b","#425058")),pt(f,-208,728,416,208,25,ut),pt(f,-199,736,398,190,21,Et(f,0,731,0,931,"#0e211e","#03090e","#030b10","#10212b"));for(let F=0;F<=9;F++)Fn(f,F,-102+F*22.6,779,14,F>7?"#ff5439":T);for(let F=0;F<36;F++)pt(f,-114+F*6.4,788,5,15,1,"#233034");Fn(f,sn[t][0],-147,840,24,"#e4f7ff"),Fn(f,"km/h",-145,879,18,T),Fn(f,"RPM",161,840,17,T),Fn(f,"GEAR",110,904,16,"#ebc5a0"),pt(f,66,806,3,83,1,"#345852"),$t(f,"M-191 746 L193 746 L195 794 Q9 772 -193 838Z",Et(f,0,740,0,823,"#dff4ff0c","#b8d7f61d","#b6e1ff03")),i||(f.save(),f.globalAlpha=.36,zd(f,-18,851,86,T),zd(f,109,851,59,"#ff9f36"),f.restore())}else if(E){f.save(),f.translate(0,856),f.scale(1.05,1.05),n2(f,g,!0,i,_),f.restore();for(let F of[-1,1])f.save(),f.translate(152*F,859),f.rotate(F*.068),pt(f,-47,-53,94,115,9,"#000104"),pt(f,-43,-49,86,107,5,Et(f,0,-47,0,53,"#182732","#050c12","#151b27")),Fn(f,F<0?"GEAR":"km/h",0,F<0?-29:37,16,"#ddd8ca"),pt(f,-28,F<0?44:-41,56,2,1,g+"ca"),f.restore()}else{for(let F of[-1,1])f.save(),f.translate(F*132,867),n2(f,g,F<0,i,_),f.restore();pt(f,-43,789,86,116,9,ut),pt(f,-39,795,78,103,4,"#122335"),Fn(f,"km/h",0,855,14,"#b4c6d3")}for(let F of[-1,1]){f.save(),f.translate(277*F,825),f.scale(F,1),pt(f,-29,-18,58,81,7,ut),pt(f,-24,-14,48,72,4,"#161d28");for(let G=0;G<7;G++)pt(f,-16,48-G*8,32,4,1,G<(F>0?5:4)?g:"#10151d");f.restore()}f.save(),f.translate(0,1005),wt(f,0,0,315,"#00040a18",38),wt(f,0,0,312,"#00020934",23),f.restore();let S=$h(Na(c*.67),Na(c*.67)),U=S.getContext("2d");U.translate(S.width*.5,S.height*.5),U.scale(S.width/670,S.height/670),zy(U,i,g,t);let V,Y;if(!r){let F=function(G,D,H,K,te){let fe=$h(Na(c*.001*D),Na(c*.001*H)),Ae=fe.getContext("2d");return Ae.scale(fe.width/D,fe.height/H),Ae.translate(K,te),G(Ae,g,i),fe};V=F(By,204,264,98,110),Y=F(Oy,240,332,120,7)}return{panel:u,rim:S,accent:g,scale:p,central:E,mitt:V,sleeve:Y,digital:L,dialColor:T}}var Rs=null;function Bd(n,e,t,i,s,r,o,a=0,l=0,c=!1){if(!(e>0&&t>0))return;let u=br(s),f=u?.trim??s?.paint??sn[i][3];(!Rs||Rs.W!==e||Rs.H!==t||Rs.id!==i||Rs.paint!==f||Rs.day!==o||Rs.showroom!==c||Rs.theme!==u)&&(Rs={W:e,H:t,id:i,paint:f,day:o,showroom:c,theme:u,...Gy(e,t,i,o,f,c,u)});let{panel:p,rim:m,accent:g,scale:y,central:d,mitt:h,sleeve:b,digital:_,dialColor:x}=Rs,L=((r.s||0)+20)%40-20,T=o||c?0:Math.exp(-L*L*.019),M=za(1,r.speed/153),A=(r.steer||0)*(1.47-.2*M);if(n.save(),n.drawImage(p,0,0,e,t),n.translate(e*.5,0),n.scale(t*.001*y,t*.001*y),c&&n.translate(0,-502),_){let S=Fa(0,za(36,Math.round(r.rpm*.004)));for(let U=0;U<S;U++)n.fillStyle=U<28?x:U<31?"#ffc24a":"#ff4830",n.fillRect(-114+U*6.4,788,5,15);Fn(n,Math.round(r.speed),-25,849,90,x),Fn(n,c?"P":r.gear,108,849,68,"#ffb354")}else{for(let U of[-1,1]){if(d&&U===1)break;let V=U<0?r.rpm/9e3:r.speed/240;n.save(),n.translate(d?0:U*132,d?856:867),n.rotate((.767+1.466*Fa(0,za(1,V)))*vn),d&&n.scale(1.05,1.05),$t(n,"M-16 -4 L89 -1 L89 1 L-16 4Z","#ff4626"),xn(n,"M-4 -1 L82 0","#ffcb8e",1.4),wt(n,0,0,11,"#1f2632"),wt(n,0,0,10,fs),wt(n,0,0,8,ut),wt(n,0,0,5,"#292f3e"),n.restore()}for(let U=0;U<11;U++){let V=r.rpm>(U+1)*706,Y=U>8?"#ff3221":U>6?"#ffb958":g,F=U*15-80,G=d?732:752;pt(n,F,G,11,7,2,V?Y:"#263042"),V&&!o&&zd(n,F+5,G+4,14,Y)}let S=c?"P":(d?"":"D")+r.gear;Fn(n,String(Math.round(r.speed)),d?152:0,d?854:824,d?46:44,"#f5fcff"),Fn(n,S,d?-152:0,d?871:880,d?56:28,g)}let w=c?0:A,I=c?994:1002,E=c?0:3.5*(r.steer||0)*M;if(n.translate(E,I),n.save(),n.rotate(w),n.drawImage(m,-335,-335,670,670),n.restore(),!c)for(let S of[-1,1]){let U=S*w-.377,V=277*Ps(U),Y=277*Zi(U);if(I+Y>1136)continue;n.save(),n.scale(S,1),n.translate(V,Y);let F=U*.6-.134,G=26*Ps(F)-93*Zi(F),D=26*Zi(F)+93*Ps(F),H=Fa(19,405-V-G),K=Fa(78,189-D-Y),te=Math.hypot(H,K);n.save(),n.translate(G,D),n.rotate(-Math.atan2(H,K)),n.scale(1,Fa(1,te/280)),n.drawImage(b,-120,-7,240,332),n.restore(),n.rotate(F),n.drawImage(h,-98,-110,204,264),n.restore()}if(o&&!c){let S=r.s||0,U=n.createLinearGradient(-650,-301,-620,-119);U.addColorStop(0,"#ffb46333"),U.addColorStop(.33,"#ffdec026"),U.addColorStop(1,"#ffcb9700"),n.save(),n.globalAlpha=.5+.27*Zi(S*.135)+.16*Ps(S*.47),n.fillStyle=U,n.fillRect(-1260,-316,2520,197),n.restore()}if(T>.013){n.save();let S=-260-42*L;n.translate(S,-263),n.scale(1,.253);let U=n.createRadialGradient(0,0,0,0,0,610);U.addColorStop(0,"#ffb96b44"),U.addColorStop(.44,"#ffab5423"),U.addColorStop(1,"#ef8d4400"),n.globalAlpha=T,n.globalCompositeOperation="screen",n.fillStyle=U,n.fillRect(-610,-610,1220,1220),n.restore()}n.restore()}var i2=`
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
`;var{sin:mt,cos:Pt,PI:yt,pow:Lt,abs:Xt,max:pn,min:Ji,sqrt:hs}=Math,xt=yt*2,Ge=(n,e,t)=>n+(e-n)*t,wn=n=>pn(0,Ji(1,n));function zn(n,e,t){let i=wn((t-n)/(e-n));return i*i*(3-2*i)}var Od=n=>new Me(...n),Jn=(n,e)=>n.map((t,i)=>t+e[i]);function Ln(n,e,t){let i=0;for(;i<n.length-2&&t>n[i+1][0];)i++;let s=n[i],r=n[i+1],o=n[pn(0,i-1)],a=n[Ji(i+2,n.length-1)],l=r[0]-s[0],c=wn((t-s[0])/l),u=1-c,f=(y,d)=>(d[e]-y[e])/(d[0]-y[0]),p=(y,d,h)=>{let b=f(y,d),_=f(d,h);return b*_>0?2*b*_/(b+_):0},m=o===s?f(s,r):p(o,s,r),g=r===a?f(s,r):p(s,r,a);return Ge(s[e],r[e],c*c*(3-2*c))+c*u*l*(u*m-c*g)}function Fi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Vn(i);return s.anisotropy=2,s}var Vd;function Hy(){Vd||(Vd=Fi(1024,256,(e,t,i)=>{let s=87634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=e.createLinearGradient(0,0,0,i);for(let[l,c]of[[0,"#354458"],[.09,"#243045"],[.25,"#83a5c5"],[.381,"#d2dce8"],[.45,"#5e7892"],[.47,"#20354b"],[.5,"#111c2e"],[.57,"#060b15"],[.66,"#3d4350"],[.9,"#161c28"],[1,"#10141c"]])o.addColorStop(l,c);e.fillStyle=o,e.fillRect(0,0,t,i);function a(l,c,u,f,p,m=0){e.fillStyle=p,e.shadowColor=p,e.shadowBlur=m,e.fillRect(l,c,u,f),e.shadowBlur=0}for(let l=0;l<3;l++)for(let c=0;c<120;c++){let u=Math.floor(r()*t),f=Math.floor(76+l*8+r()*28),p=Math.floor(4+r()*14);a(u,f,p,130-f,["#253650","#162139","#070e1a"][l]),a(u+1,f+1,p*.25,126-f,"#3a485e77");for(let m=u+1;m<u+p-1;m+=3)for(let g=f+2;g<124;g+=4)r()>.56&&a(m,g,1.55,2,r()>.41?"#ffd79c":"#b1dafa")}for(let l=0;l<t;l+=128)if(a(l+4,50,2,89,"#0c1825"),a(l+9,50,.8,82,"#bfdcf2"),a(l+6,132,123,1,r()>.5?"#ffc584":"#9bcfe3",5),l%256!==0){a(l+18,86,93,32,"#08101b");for(let c=0;c<6;c++)a(l+20+c*15,88,12,14,c===2?"#5c7284":"#c9d9ed"),a(l+20+c*15,104,12,11,c===2?"#344357":"#7088a1")}for(let[l,c,u,f,p]of[[3,23,174,8,"#d8eaff"],[235,40,186,11,"#f4f8ff"],[445,16,180,13,"#fff0ca"],[719,37,242,9,"#e5f6ff"],[45,68,192,4,"#ffffff"],[339,84,88,3,"#ffe3c0"],[535,67,117,5,"#e5fbff"],[777,72,177,5,"#f2f6ff"],[95,78,5,41,"#f4d2a5"],[511,73,3,61,"#e2f6ff"],[649,80,6,48,"#ffc473"],[838,74,4,51,"#b8e0ff"],[198,120,54,1.4,"#fd3c14"]])a(l,c,u,f,p,7),u>f&&a(l,c+f+4,u,1.2,p,2);for(let l=0;l<1200;l++){let c=r()*t;a(c,145+r()*80,.5+r()*5,r(),r()>.85?"#efd8ba30":"#0b0f19aa")}}).image);let n=new Vn(Vd);return n.anisotropy=2,n.wrapS=fi,n}function Ba(n,e,t=0){let i=Fh.clone(dt.fog);return Object.assign(i,{env:{value:Hy()},horizon:{value:null},outdoors:{value:0},trailing:{value:0},carId:{value:t},showroom:{value:0},onboard:{value:0},cabinTex:{value:null},paneSize:{value:new nt},wrap:{value:n},wingShade:{value:+e},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new Me},power:{value:0},progress:{value:0}}),new jt({side:un,fog:!0,uniforms:i,vertexShader:`
      #include <fog_pars_vertex>
      uniform float wingShade,onboard;
      attribute vec3 tint;
      attribute vec2 shine;
      varying vec3 normalW, toEye, base;
      varying vec2 polish;
      varying float occlusion;
      varying vec3 panel,localD;
      void main(){
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        // Collapse only the portion hidden behind the driver's A pillar.
        // The external body and the independent bonnet camera are untouched.
        if(onboard>2.)gl_Position.x=min(gl_Position.x,(onboard-2.)*gl_Position.w);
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
      uniform sampler2D env,cabinTex,horizon;uniform float outdoors,trailing;
      uniform vec2 paneSize;
      uniform float wrap,carId,showroom,onboard;
      ${i2}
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
        if(outdoors>.5){
          // World-space reflections sample the same sky as the camera.
          // Finer, moving breaks in the reflection mimic roadside canopy.
          float az=atan(ray.x,-ray.z);
          vec2 lookup=vec2(.5+az/2.05,.53+ray.y*.734);
          vec3 backdrop=texture2D(horizon,lookup,1.75).rgb;
          float tree=sin(az*16.+progress*.43)*.16+sin(az*6.-progress*.12)*.3+.24;
          float opening=smoothstep(tree-.17,tree+.19,ray.y);
          vec3 sky=backdrop*mix(vec3(.24,.31,.37),vec3(1.17,1.11,1.),opening);
          environment=mix(environment,sky,night>.5?.745:.85);
        }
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
        if(outdoors>.5){
          overhead*=.21;
          irradiance*=mix(vec3(1.01,.93,.84),vec3(.56,.64,.79),night);
          // The player's headlight reaches the back of the leading car.
          float pool=trailing*(1.-smoothstep(.74,1.35,panel.y));
          irradiance+=pool*vec3(.61,.67,.77)*max(0.,dot(N,v));
        }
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
          c+=painted*(wash*.72+street*(lampTrace*.48+.042)+environment*.27);
          if(wet>.5&&painted>.5){
            vec2 drop=fract(panel.xz*143.);
            float glint=max(0.,1.-length(drop-.5)*3.5);
            c+=glint*glint*vec3(.055,.067,.08)*(.54+power);
          }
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
      }`})}function Vr(n){let e=[],t=[],i=[],s=[],r=(u,f,p,m)=>{let g=e.length/3;for(let y=0;y<=f;y++)for(let d=0;d<=u;d++){let h=d/u,b=y/f;e.push(...p(h,b));let[_,x=0,L=0]=typeof m=="function"?m(h,b):m;if(t.push((_>>16)/255,(_>>8&255)/255,(_&255)/255),i.push(x,L),d&&y){let T=g+d+y*(u+1),M=T-u-2;s.push(M,M+1,T,T,T-1,M)}}};function o(u,f){r(u[0].length-1,u.length-1,(p,m)=>u[Math.round(m*(u.length-1))][Math.round(p*(u[0].length-1))],f)}function a(u,f,p,m=5){let g,y=[];for(let d=0;d<u.length;d++){let h=Od(u[d]),b=Od(u[Ji(d+1,u.length-1)]).sub(Od(u[pn(d-1,0)])).normalize();g||(g=Xt(b.y)>.9?new Me(1,0,0):new Me(0,1,0));let _=new Me().crossVectors(b,g).normalize();g=new Me().crossVectors(_,b).normalize(),y.push(Array.from({length:m+1},(x,L)=>h.clone().addScaledVector(g,f*Pt(L*xt/m)).addScaledVector(_,f*mt(L*xt/m)).toArray()))}o(y,p)}function l([u,f,p],m,g,y,d,h=12){r(h,6,(b,_)=>[u+m*Pt(b*xt)*mt(_*yt),f+g*Pt(_*yt),p+y*mt(b*xt)*mt(_*yt)],d)}function c(){let u=new Ft;for(let[p,m,g]of[["position",e,3],["tint",t,3],["shine",i,2]])u.setAttribute(p,new Mt(m,g));u.setIndex(s),u.computeVertexNormals();let f=u.attributes.normal.array;for(let p=0,m=0;p<e.length;p+=3,m+=2)if(Xt(e[p])<1e-4&&e[p+1]>.41&&i[m+1]>=5&&Xt(f[p])<.24){f[p]=0;let g=Math.hypot(f[p+1],f[p+2])||1;f[p+1]/=g,f[p+2]/=g}return new St(u,n)}return{surface:r,strip:o,pipe:a,ellipse:l,mesh:c}}var ot=[790295,.07],bt=[66057,0],lt=[1580329,.18],on=[11977427,1.12],Gd=[1120552,1.28],Gr=[659744,1.53],Bt=[5331306,.8],ke=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n,i));var{hypot:Wy,abs:qy,sign:Xy}=Math,Hd=(n,e)=>Wy(n[0]-e[0],n[1]-e[1]);function Wd(n){let e=[];for(let t=0;t<n.length;t++){let i=n[t],s=n[t+1];if(e.push(i),t<2||t>7)continue;let r=n[t-1],o=n[t+2],a=Hd(i,s),l=a/(a+Hd(r,i)),c=a/(a+Hd(s,o));e.push(i.map((u,f)=>.5*(u+s[f])+.105*(l*(s[f]-r[f])-c*(o[f]-u))))}return e}var Qh=14,qd=(n,e,t,i)=>n+(2*(e-n)+(n-2*e+t)*i)*i,yi=34;function Va({id:n,belt:e,skin:t,strip:i,nose:s,tail:r,front:o,back:a,arch:l,paint:c,petrol:u,dark:f}){let p=[.052,.052,.031,.036,.043,.028,.055,.033,.037,.047][n],m=.133,g=[];for(let b of[s,r]){let _=p*(b===s?.91:1),x=b-Xy(b)*_,L=Wd(e(x)),T=Wd(e(b)),[M,A]=T[Qh],w=_*.74,I=T.map(([Y,F],G)=>{if(G<Qh)return[Y-_*(Y/M)**4,F-w];let D=(A-F)/(A-m);return[(M-_)*(1-D*.014),Ge(A-w,m,D)]}),E=ke(6,Y=>L.map(([F,G],D)=>{let[H,K]=T[D],[te,fe]=I[D];return t(qd(F,H,te,Y),qd(G,K,fe,Y),qd(x,b,b,Y))}));g.push(b===s?E.reverse():E);let S=I.slice(0,Qh+1);S.unshift(...S.slice(1).reverse().map(([Y,F])=>[-Y,F]));let U=I.slice(Qh).map(([,Y])=>{let F=(A-w-Y)/(A-w-m);return S.map(([G,D])=>t(G*(1-F*.014),Ge(D,m,F),b))}),V=U.at(-1);i(U,u?(Y,F)=>F>.49?u:c:c),i([V,V.map(([Y,,F])=>[Y,.103,F])],f);for(let Y of[-1,1]){let F=E.map(D=>D.at(-1)),G=ke(8,D=>{let H=Ge(x,b===s?o-l-.002:a+l+.002,D);return t(...e(H).at(-1),H)}).slice(1);b===s?F.push(...G):F.unshift(...G.reverse()),i([F.map(([D,H,K])=>[Y*D,H,K]),F.map(([D,,H])=>[Y*(D-.011),.107,H]),F.map(([D,,H])=>[Y*(D-.087),.104,H])],f)}}let y=[...ke(9,b=>Ge(s+p*.91,o-l-.002,b)).slice(1),...ke(yi,b=>o-l*Pt(b*yt)),...ke(21,b=>Ge(o+l+.002,a-l-.002,b)),...ke(yi,b=>a-l*Pt(b*yt)),...ke(10,b=>Ge(a+l+.002,r-p,b)).slice(0,-1)],d=[...g[0],...y.map(b=>Wd(e(b)).map(([_,x])=>t(_,x,b))),...g[1]],h=u?(b,_)=>{let[,x,L]=d[Math.round(_*(d.length-1))][Math.round(b*(d[0].length-1))];return x<.43&&qy(L)>1.68?u:c}:c;i(d,h),i(d.map(b=>b.map(([_,x,L])=>[-_,x,L])),h)}function Ga(n,e,t,i,s,r,o,a=0){let l=Math.min(.043,s*.31),c=ke(26,u=>{let f=e*mt((u-.5)*yt),p=f*f/(e*e),m=t+.026*p,g=i+a*p,y=zn(.966,1,p),d=g-s+y*l*.32;return[[d,.009],[d+l*.13,.021],[d+l*.54,.032],[d+l,.036+r*.11],[Ge(d,g,.62),.039+r*.67],[g-.006,.035+r],[g-.001,.031+r],[g,.009+r],[g-.004,.003+r],[Ge(d,g,.55),.001+r*.44],[d+l*.39,-.002],[d+l*.09,.002],[d,.009]].map(([h,b])=>[f,m+Ge(b,.019+r*.51,y*.28),h])});n(c,o);for(let u of[c[0],c.at(-1)]){let f=u[0].map((p,m)=>Ge(u[2][m],u[8][m],.46));n([u,u.map(()=>f)],o)}}function Ha(n,e,t,i){let s=[...ke(8,r=>r*.72),.735,.747,.757,.763,.77,.779,.79,.803,.82,.842,.87,.902,.94,.975,1];n(s.map(r=>ke(50,o=>e(o,r,t))),i)}function Oa(n,e,t,i,s,r,o,a){let l=r+(s?-.286:.294);n(o.map(([c,u,f])=>{let p=i(l)-.013-.026*(1-zn(.11,.27,c))-.019*zn(.49,.58,c),m=e(p,c,l)[2],g=ke(9,d=>{let h=Ge(f,p,d*(2-d));return[h,c,Ge(t(h,c,s,u),m,d*d)]}).slice(1),y=ke(28,d=>{let h=Ge(-f,f,d);return[h,c,t(h,c,s,u)]});return[...g.map(([d,h,b])=>[-d,h,b]).reverse(),...y,...g]}),a)}function Wa(n,e,t,i,s,r,o){Oa(n,e,t,i,!1,s,[[.339,-.006,.765],[.3,.009,.777],[.2,.049,.792],[.177,.06,.793],[.148,.08,.792],[.136,.084,.787],[.12,.083,.78],[.111,.081,.771]],r),Oa(n,e,t,i,!1,s,[[.121,.09,.796],[.113,.094,.796],[.096,.092,.788],[.097,.054,.772]],o)}var Yy=[15835978,1.11],r2=[16776691,1],o2=[2304310,.82],Zy=[[5,22,9,37,[9542314,1.07]],[5,15,5,-47,on],[6,26,3,0,[7899299,1.04]],[8,17,19,0,[12107209,.91]],[7,18,34,0,[9936563,1.09]],[8,20,0,0,[5398126,.91]],[9,15,-21,0,[10003644,1]],[11,12,0,0,[15907664,1.04]],[5,19,-21,27,[11910861,1.06]],[5,26,31,0,r2]],Jy=[null,[6,24,0,0,Yy],[14,10,0,0,r2],[5,19,9,32,o2]],jy=[2303018,.19],$y=[2171691,.22],s2=[3356224,.25],Ky=[16464163,16758063,14886437,16074274,16755998,15615271,15939113,16066590,16750625,16133668];function qa(n,e,t,i=0){let s=Vr(n),r=[],o=0,a=(S,U,V=!1)=>{let Y=S[0].length;if(V)for(let F=0;F<S.length;F++){let G=o+F*Y;r.push([G,G+Y-1])}o+=Y*S.length,s.strip(S,U)},[l,c,u,f,p]=Jy[i]||Zy[t],m=!i&&t===5,g=i===3||m,d=!i&&t!==7||i===3?on:p,h=(S,U,V)=>[e*U*.001,S*Pt(V)*.001,S*mt(V)*.001],b=(S,U,V=36)=>a(S.map(([Y,F])=>ke(V,G=>h(Y,F,G*xt))),U,!0),_=[[0,-116],[299,-116],[324,-101],[337,-78],[338,-51],[333,-47],[338,-43],[338,-4],[333,0],[338,4],[338,43],[333,47],[338,51],[337,78],[328,103],[312,120],[299,125],[278,126],[250,121],[240,108]];b(_,(S,U)=>{let V=Math.round(U*(_.length-1));return[5,8,11].includes(V)?bt:V<14?jy:$y},36);for(let S of[-1,1])for(let U=0;U<36;U+=S<0?2:1){let V=U*xt/36;a([[338,51,.002],[336.8,78,.031],[S<0?323.5:327.4,S<0?101:103,.071]].map(([Y,F,G])=>[h(Y,S*F,V+G),h(Y-.36,S*F,V+G+.023)]),bt)}b([[309,120.9],[304,125],[301,124.4]],s2,36),b([[266,123],[258,127],[251,121]],ot,36);for(let S=0;S<36;S++){let U=(Math.floor(S/6)+S%6*.042)*xt/6;a([[271,125.7],[291,126.25]].map(([V,Y],F)=>[0,.019].map(G=>h(V,Y,U+G+F*.029))),s2)}b([[252,116],[247,130],[241,131],[238,126]],d,36),b([[238,126],[235,121],[229,122]],g?Bt:p,36);let x=g?199:221;if(b([[229,122],[x+2,g?99:116],[x,87],[x,18],[0,18]],(S,U)=>U===0?d:U===.25&&g?on:U<1?lt:bt,36),g){b([[217,108],[211,112],[200,98]],on,36);for(let S=0;S<18;S++){let U=S*xt/18;a([1,-1].map(V=>[-1,0,1].map(Y=>[e*(.1125+(1-Y*Y)*.002),(211*Pt(U)+Y*4.5)*.001,(211*mt(U)+V*(4.5-2*Y*Y))*.001])),Bt)}}let L=[9013903,.37],M=[ot,Bt,Bt,bt,Bt,[12435392,.59],L,L,[7829628,.36],L,ot];b([[95,26],[181,26],[183,32],[180,36],[183,40],[182,50],[175,52],[147,52],[145,52],[103,52],[96,51]],(S,U)=>M[Math.round(U*10)],32),b([[101,51],[95,57],[92,59],[62,59]],Bt,24);for(let S=0;S<32;S++){let U=S*xt/32;a([32,40].map(V=>[.009,.066].map(Y=>h(182.75,V,U+Y))),Bt)}for(let S=0;S<14;S++)for(let U=0;U<3;U++){let V=xt*S/14+U*.105+U*U*.015,Y=117+U*23,F=Y*Pt(V),G=Y*mt(V);a([1,-1].map(D=>[-1,0,1].map(H=>[e*.05245,(F+H*4.3)*.001,(G+D*(4.3-2*H*H))*.001])),ot)}let A=g?97:109;for(let S=0;S<l;S++){let U=xt*S/l,V=Pt(U),Y=mt(U),F=(G,D,H)=>[e*H*.001,(G*V-D*Y)*.001,(G*Y+D*V)*.001];for(let G of f?[-1,1]:[0]){let D=f<0?11:0,H=c*(f<0?.79:f?.83:1.06),K=u+G*Math.abs(f),te=f?c*.58:c*1.11,fe=[[61,H,G*D,A-4],[95,H*.94,u*.12+G*(f<0?20:9),A+4],[x-37,c*(f?.54:.82),K*.69,g?108:130],[x+4,te,K,g?103:120]];a(fe.map(([Ae,oe,B,se])=>{let ne=Ji(6,oe*.43);return[[-oe,79],[-oe,se-9],[-oe+ne,se],[oe-ne,se],[oe,se-9],[oe,79]].map(([ie,_e])=>F(Ae,B+ie,_e))}),(Ae,oe)=>Ae===0||Ae===1?lt:(Ae===.2||Ae===.8)&&i===3?Bt:p)}}b([[71,57],[75,A-6],[69,A+1],[33,A+1]],p,24),b([[34,A],[31,A+6],[27,A+7]],i===3?[16202787,.79]:on,20),b([[27,A+7],[22,A+10],[0,A+10]],o2,20);for(let S of[-7,4])a([-10,10].map(U=>[0,6].map(V=>[e*(A+10.7)*.001,U*.001,(S+V+.44*U)*.001])),d);let w=[3,5,9].includes(t)?4:5;for(let S=0;S<w;S++){let U=xt*(S+.5)/w;a([[13,1],[11,3],[8,3],[8,8],[6,10],[0,10]].map(([Y,F])=>ke(6,G=>[e*(A+F)*.001,(51*Pt(U)+Y*Pt(xt*G))*.001,(51*mt(U)+Y*mt(xt*G))*.001])),(Y,F)=>F<.4?ot:F===1?Bt:on)}let I=s.mesh(),E=I.geometry.attributes.normal;for(let[S,U]of r){let V=E.getX(S)+E.getX(U),Y=E.getY(S)+E.getY(U),F=E.getZ(S)+E.getZ(U),G=Math.hypot(V,Y,F)||1;E.setXYZ(S,V/G,Y/G,F/G),E.setXYZ(U,V/G,Y/G,F/G)}return I}function Xa({surface:n,strip:e,pipe:t,ellipse:i},s,r,o,a,l,c){let u=[Ky[l],.78],f=(g,y,d)=>[r+s*g*.001,o+y*.001,a+d*.001],p=[[-75,125,165,65],[-62,119,180,70],[-36,124,188,75],[0,134,193,71],[36,124,188,75],[62,119,180,70],[75,125,165,65]],m=([g,y,d,h])=>[[53,y+8],[60,y],[h-4,y+5],[h,y+13],[h,d-11],[h-6,d],[32,d],[28,d-8],[29,d-16],[53,d-17],[53,y+8]].map(([b,_])=>f(b,g,_));e(p.map(m),u);for(let g of[-1,1])e(m([75*g,125,165,65]).map(y=>[y,f(58,75*g,150)]),u),t([f(75,29*g,145),f(72,52*g,146)],.004,on,4),e([1,-1].map(y=>[-1,0,1].map(d=>f(74-d*d*1.4,54*g+d*7,163+y*(7-d*d*3)))),Bt);e([-17,17].map(g=>[146,170].map(y=>f(74,g,y))),ot);for(let g of[-10,0,10])e([0,5].map(y=>[-8,8].map(d=>f(75,g+y+d*.3,158+d))),on)}function a2(n=5,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===5,a=n===7,l=n===9,c=new rn,u=Ba(+t,!l&&s!==1,n),f=[e?.paint??(o?16117211:a?2510779:10143282),o?.82:.99,5],p=[1055015,1.18,7],m=[10070195,.96],g=[526862,.16],y=[4607062,.5],d=[1258297,.61],h=[f[0],f[1],6],b=[1120037,.5],_=[1580587,.64],x=[a?16360987:o?16088355:16661031,.72],L=X=>X-Math.sign(X)*(.048*wn(Xt(X)/.89)+(X>0?.282:.122)*wn((Xt(X)-1.68)/(X>0?.55:.535))),{surface:T,pipe:M,strip:A,ellipse:w,mesh:I}=Vr(u),E=-1.285,S=1.285,U=.338,V=.375,Y=-2.215,F=2.23,G=o?[[Y,.825,.604,.6],[-2.139,.884,.654,.648],[-1.313,.916,.768,.785],[-.814,.901,.838,.816],[.34,.899,.858,.855],[1.281,.918,.887,.894],[2.136,.904,.928,.904],[F,.891,.916,.897]]:a?[[Y,.857,.734,.714],[-2.094,.93,.795,.776],[-1.34,.961,.862,.855],[-.849,.9,.887,.872],[.2,.914,.901,.882],[1.36,.971,.949,.932],[1.891,.944,.968,.936],[F,.91,.944,.915]]:[[Y,.771,.556,.556],[-2.136,.836,.623,.621],[-1.679,.896,.761,.774],[-1.283,.913,.804,.806],[-.862,.874,.818,.806],[.05,.877,.852,.855],[1.3,.931,.884,.915],[2.095,.919,.928,.907],[F,.835,.94,.875]],D=X=>Ln(G,1,X),H=X=>Ln(G,2,X),K=X=>Ln(G,3,X);function te(X,ye,O){let Z=Lt(Xt(X)/.932,o?7:a?5:4);return ye+zn(-1.73,Y,ye)*(Z*(o?.108:a?.143:.18)+.024*Lt((O-.39)/.29,2))-zn(1.74,F,ye)*(Z*(o?.084:a?.126:.158)+.018*Lt((O-.51)/.38,2))}function fe(X,ye,O){return[X,ye,te(X,O,ye)]}function Ae(X){let ye=D(X),O=H(X),Z=K(X),z=Xt(Xt(X)-S),ge=1-zn(.38,.55,z),ee=z<=V+1e-7?U+hs(pn(0,V*V-z*z)):.133,pe=Z-.05,xe=pn(ee,pe-.205),ae=(1-ge)*(o?.035:.047);return[[0,O],[ye*.36,O-.004],[ye*.6,O-.013],[ye*.74,O-.017],[ye*.85,Ge(Z,O,.28)-.007],[ye*.92,Z],[ye*.966,Z-.009],[ye*.987,Z-.027],[ye*.996,pe],[ye,Ge(pe,xe,.23)],[ye-.008*(1-ge),Ge(pe,xe,.68)],[ye-.004,xe],[ye-ae*.43,Ge(xe,ee,.33)],[ye-ae,Ge(xe,ee,.73)],[ye-ae*.7,Ge(xe,ee,.84)],[ye-.012,Ge(xe,ee,.92)],[ye-.024,ee]]}Va({id:n,belt:Ae,skin:fe,strip:A,nose:Y,tail:F,front:E,back:S,arch:V,paint:f,dark:ot,petrol:o?d:null});for(let X of[-1,1]){for(let ae of[E,S]){let v=ke(yi,R=>{let C=ae-V*Pt(R*yt),P=U+V*mt(R*yt);return[X*(D(C)-.024),P,C]});A([v,v.map(([R,C,P])=>[X*.69,C,P])],ot),A([v,v.map(([R,C,P],j)=>[X*(D(P)-.003),C+.015*mt(j*yt/yi),P-.015*Pt(j*yt/yi)])],f),A([v.map(([R,C,P])=>[X*.7,C,P]),v.map(([R,C,P])=>[X*.7,.136,P])],bt)}for(let ae of[E,S])A(ke(23,v=>{let R=mt(v*yt),C=Pt(v*yt),P=ae-V*C,j=U+V*R,J=X*(D(P)-.02);return[[J-.04*X,j-.006*R,P+.006*C],[J+.005*X,j-.006*R,P+.006*C],[J+.011*X,j+.001*R,P-.001*C]]}),g),M(ke(24,v=>{let R=ae-(V+.017)*Pt(yt*v);return[X*(D(R)+.001),U+(V+.017)*mt(yt*v),R]}),.0031,o?y:h,4);let ye=ke(9,ae=>{let v=Ge(-.906,.906,ae),R=X*(D(v)-.015);return[[R-X*.03,.205,v],[R+.014*X,.167,v],[R+.033*X,.135,v],[R+.02*X,.108,v],[R-.02*X,.11,v]]});A(ye,o?d:f),A([ye.map(ae=>ae[3]),ye.map(ae=>[ae[3][0],.098,ae[3][2]])],lt);for(let ae of[0,9]){let v=ye[ae];A([v,v.map(([,R,C])=>[X*.817,R,C])],lt)}let O=(ae,v,R=0)=>{let C=Ae(ae).slice(8),P=0;for(;P<C.length-2&&v<C[P+1][1];)P++;let j=C[P],J=C[P+1];return fe(X*(Ge(j[0],J[0],wn((j[1]-v)/pn(1e-4,j[1]-J[1])))+R),v,ae)},Z=ae=>M(ae.map(([v,R])=>O(v,R,.008)),.004,ot,4),z=(ae,v)=>{let R=(P,j,J,q)=>A(ke(11,Q=>{let ue=2*Q-1,Re=j*hs(pn(0,1-Lt(ue,6))),me=ae+ue*P;return[O(me,v-Re,J),O(me,v,J+.003),O(me,v+Re,J)]}),q);R(.102,.034,.007,g),R(.091,.025,.009,lt),A(ke(9,P=>{let j=ae+Ge(-.085,.083,P),J=.014+.011*mt(P*yt);return[O(j,v-.004,J),O(j,v+.01,J+.002),O(j,v+.014,J-.004),O(j,v+.013,.013)]}),o?m:h);let C=O(ae-.073,v-.014,.017);w(C,.004,.008,.008,Bt,6),M([Jn(C,[.005*X,-.005,0]),Jn(C,[.005*X,.005,0])],.0018,bt,3)};a?(Z([[-.733,.824],[-.741,.459],[-.723,.292],[-.644,.236],[.115,.239],[.133,.704],[.156,.841]]),Z([[.115,.239],[.69,.239],[.818,.31],[.902,.517],[.99,.669],[1.135,.767],[1.167,.848]]),z(-.028,.761),z(.876,.762)):(Z([[-.806,.77],[-.802,.45],[-.748,.273],[-.627,.225],[.477,.231],[.594,.307],[.673,.695],[.681,.826]]),z(.51,.735));let ge=ke(52,ae=>{let v=Ge(-1.943,2.125,ae);return O(v,K(v)-.062,.003)});M(ge,.0028,o?y:h,4);let ee=a?1.736:1.61,pe=a?.793:o?.774:.769;if(X===-1){let ae=v=>Math.sign(v)*hs(Xt(v));M(ke(20,v=>O(ee+.105*ae(Pt(xt*v)),pe+.079*ae(mt(xt*v)),.006)),.0034,ot,4),M([O(ee-.104,pe-.016,.011),O(ee-.104,pe+.015,.011)],.005,lt,4)}for(let ae of a?[-.732,.15,1.166]:[-.806,.68]){let v=K(ae)-.068;M([O(ae,v-.019,.006),O(ae,v+.01,.005),fe(X*(D(ae)*.987),v+.043,ae),fe(X*(D(ae)*.922),v+.072,ae)],.0033,lt,4)}let xe=(ae,v,R,C)=>{for(let[P,j]of[[Y,-1.665],[-.904,.904],[1.666,F]])A(ke(23,J=>{let q=Ge(P,j,J);return[O(q,ae,.001),O(q,ae-.006,C),O(q,ae-v,C),O(q,ae-v-.008,.001)]}),R)};o?(xe(.459,.286,d,.018),xe(.475,.039,ot,.025),xe(.516,.013,d,.016),xe(.352,.011,Bt,.026),xe(.165,.035,lt,.021)):a?(xe(.505,.04,h,.014),xe(.467,.011,ot,.012)):xe(.494,.036,lt,.016);for(let ae of[-1.823,1.849]){let v=O(ae,.571,.004);w(v,.008,.02,.072,ot),w(Jn(v,[X*.005,0,0]),.007,.013,.063,[ae<0?14912035:14292250,.63,-.61])}for(let ae of[-1.823,1.849])for(let R=-3;R<=3;R++){let C=ae+R*.014;M([O(C,.571-.009,.016),O(C,.571+.009,.016)],.0022,ae<0?[16757547,.33,-.82]:[16732467,.4,.71],3)}M(ke(12,ae=>O(Ge(1.604,2.225,ae),.555+.004*mt(yt*ae),.002)),.0028,ot,4),M(ke(12,ae=>O(Ge(-2.195,-1.67,ae),.38+.022*ae,.002)),.0028,lt,4),A(ke(10,ae=>{let v=Ge(1.668,2.223,ae),R=X*(D(v)-.025);return[fe(R,.137,v),fe(R-.017*X,.115,v),fe(X*.671,.126,v)]}),lt),A(ke(17,ae=>{let v=Ge(-2.09,-1.01,ae),R=D(v)*(.331+.144*ae);return[-.024,0,.027].map(C=>fe(X*(R+C),H(v)-.003-.006*ae+(.011-Xt(C)*.41)*mt(yt*ae),v))}),f),M(ke(12,ae=>fe(X*D(-2.043)*.589*ae,H(-2.043)-.012*ae*ae+.002,-2.043)),.003,lt,4),M(ke(17,ae=>{let v=Ge(-2.03,-.906,ae);return fe(X*D(v)*.59,H(v)-.011,v)}),.003,lt,4)}T(1,1,(X,ye)=>[Ge(-.754,.754,X),.142,Ge(Y+.14,F-.14,ye)],bt);let oe=o?[[0,-.98,.797,.781],[.19,-.51,1.117,.687],[.315,-.206,1.302,.616],[.347,-.109,1.333,.613],[.54,.707,1.351,.631],[.629,1.073,1.34,.637],[.666,1.178,1.306,.645],[.932,1.945,.978,.739],[1,2.081,.896,.772]]:a?[[0,-1.001,.839,.748],[.14,-.643,1.193,.668],[.301,-.309,1.413,.642],[.406,-.024,1.455,.643],[.598,.67,1.45,.658],[.705,.978,1.403,.67],[.872,1.391,1.139,.706],[1,1.625,.913,.754]]:[[0,-1.286,.734,.755],[.119,-.942,1.004,.703],[.312,-.287,1.299,.627],[.451,.134,1.367,.632],[.592,.878,1.373,.641],[.723,1.506,1.353,.663],[.788,1.731,1.302,.683],[.881,2.021,1.152,.725],[1,2.206,.898,.771]];function B(X,ye,O,Z=0){let z=Ln(oe,1,X),ge=Ln(oe,2,X),ee=Ln(oe,3,X),pe=wn(ye/.76),xe=wn((ye-.76)/.24),ae=z+Lt(ye,2.5)*(o?.122-.253*X:.203-.437*X),v=Ge(H(ae),K(ae),.62)-.016,R=ee*pe,C=ge-(o?.022:.042)*pe*pe;if(ye>.76){let P=D(ae)*.908;R=ee+(P-ee)*Lt(xe,o?.96:.75),C=Ge(C,v,xe*xe*.57+xe*.43)}return[O*(R+Z*ye),C+Z*(1-.58*xe),ae]}for(let X of[-1,1]){let ye=function(j,J,q,Q){for(let ue of[!0,!1])T(17,15,(Re,me)=>{let we=Re*(ue?.75:.728),he=Re**11,be=ue?0:.012;return B(Ge(j+q*Re*Re+be+.019*he,J+Q*Re*Re-be-.022*he,me),we,X,ue?.006:.011)},ue?g:p)},O=function(j,J,q){let Q=q?0:.01,ue=q?0:.008;T(25,10,(Re,me)=>{let we=.8+ue,he=.985-ue,be=j+Q+(j<.33?.073*Lt(1-me,3):.007*(1-me)),ze=J-Q-(J>.65?.087*Lt(1-me,2):.005*me),Ye=Ge(be,ze,Re),Oe=Ge(we,he,me);return Oe+=Lt(1-Re,11)*.015*(.58-me)+Lt(Re,11)*.023*(.46-me),B(Ye,Oe,X,q?.006:.012)},q?bt:p)};Ha(A,B,X,f),ye(.026,o?.324:.329,.02,-.006),ye(l?.758:o?.639:.718,.958,.019,-.034);let Z=o?.549:a?.45:.541,z=o?.837:a?.866:.815;O(.082,z,!0),O(.083,Z,!1),O(Z,z,!1),a&&M(ke(9,j=>B(.789,.8+j*.184,X,.011)),.012,lt,4);for(let j of ke(6,J=>Ge(l?.79:o?.681:.763,.913,J)))M(ke(9,J=>B(j+.004*J*J,J*.683,X,.014)),.0013,[7032899,.24],3);M(ke(23,j=>B(Ge(.085,z,j),.99,X,.005)),o?.014:.009,lt),M(ke(15,j=>B(Ge(.075,.324,j),.764,X,.004)),.009,o?ot:f);let ge=l?.758:o?.639:.718;for(let[j,J]of[[.055,.308],[ge+.041,.898]])M(ke(14,q=>B(Ge(j,J,q),.746,X,.011)),.007,g,4),M(ke(14,q=>B(Ge(j,J,q),.755,X,.014)),.0025,o?m:y,4);M(ke(29,j=>B(Ge(.222,ge+.114,j),.762,X,.012)),.0075,lt,5),M(ke(29,j=>B(Ge(.222,ge+.114,j),.76,X,.015)),.004,o?m:h,4),M(ke(18,j=>B(Ge(.103,z-.023,j),.989,X,.014)),.0036,o?m:Bt,4),M(ke(12,j=>B(Z,.802+j*.181,X,.012)),.004,_,4),T(14,1,(j,J)=>B(.052+.018*j*j+.013*J,.68*j,X,.013),lt);let ee=(j,J,q)=>B(j+.019*J*J,Xt(J),J<0?-1:1,q),pe=X===1?.078:-.572,xe=ee(.054,pe,.017);w(xe,.016,.012,.014,g,6),M([xe,ee(.058,pe+.116,.021),ee(.066,pe+.291,.026)],.007,g,5),M(ke(12,j=>ee(.059+.014*j+.004*mt(j*yt),pe+.028+.541*j,.021)),.009,lt,5),M(ke(10,j=>ee(.062+.014*j,pe+.068+.449*j,.026)),.0038,Bt,4);let ae=X*(a?.996:.977),v=a?1.001:.974,R=l?-.791:-.603,C=B(.132,.962,X,.011);M([C,[X*.881,v-.057,R+.025],[ae-.06*X,v-.018,R]],.025,g,7),w(C,.031,.038,.068,lt,8);let P=(j,J,q=0)=>ke(28,Q=>{let ue=Pt(xt*Q),Re=mt(xt*Q),me=we=>Math.sign(we)*Lt(Xt(we),o?.6:.79);return[ae+.118*j*me(ue),v+.061*j*me(Re)+q+.01*ue*X,R+J+.022*ue*X]});A([P(.001,-.094),P(.28,-.091),P(.46,-.082),P(.676,-.069),P(.83,-.051),P(.936,-.031),P(.992,-.008),P(1,.032)],o?d:h),A([P(1,.028),P(1,.044),P(.916,.051),P(.85,.046)],g),A([P(.85,.046),P(.55,.055),P(.001,.062)],[6519434,1.63]),o||M(ke(7,j=>[ae+Ge(-.07,.07,j),v-.019,R-.091+.04*(j-.5)*(j-.5)]),.0047,Bt,4)}if(!a){for(let X of[-1,1]){let ye=l?.832:.884;T(10,2,(O,Z)=>B(ye+.04*Z,.219*O,X,.014),ot),T(27,3,(O,Z)=>B(ye+.007+.026*Z,.195*O,X,.019+.0015*(Math.round(O*27)%2)),(O,Z)=>[Math.round(O*27)%2?16724258:8918553,.2,2.5])}M(ke(10,X=>B(.94-.049*X-.024*X*X,.631*X,1,.025)),.008,ot,4),M(ke(9,X=>B(.926-.041*X*X-.013*X,.189+.485*X,1,.024)),.006,lt,4)}if(!l)for(let X of[-1,1])M(ke(18,ye=>{let O=Ge(a?1.608:1.925,2.222,ye);return fe(X*(.728+.024*ye),H(O)-.006,O)}),.004,ot,4);a||w(B(.939,.009,1,.025),.026,.018,.018,lt,7);let se=(...X)=>Ga(A,...X);if(s===2){let X=l?1.531:1.355;for(let ye of[-1,1]){A(ke(5,ge=>{let ee=ye*(.45+.083*ge),pe=Ge(l?1.272:.877,X+.022,ge),xe=(l?1.64:1.917)+(l?.437:.243)*ge;return[[ee-.018,pe,xe-.08],[ee-.018,pe,xe+.08],[ee+.018,pe,xe+.08],[ee+.018,pe,xe-.08],[ee-.018,pe,xe-.08]]}),b);let O=.965*ye,Z=[[O,X-.04,1.97],[O,X+.072,1.938],[O,X+.137,2.343],[O,X-.047,2.358],[O,X-.093,2.26],[O,X-.04,1.97]],z=Z.map(([ge,ee,pe])=>[ge+.018*ye,ee,pe]);A([Z,z],x),A([Z,Z.map(()=>[O,X,2.16])],b),A([z,z.map(()=>[O+.018*ye,X,2.16])],b),A([z.slice(1,3),z.slice(1,3).map(([ge,ee,pe])=>[ge+.005*ye,ee-.029,pe])],x)}se(.97,X,2.325,.32,.052,b,-.038),se(.939,X+.087,2.329,.052,.009,x,-.038)}else if(s===0&&l){se(.737,1.33,2.041,.447,.012,h,-.042),se(.72,1.317,2.037,.158,.011,b,-.042);for(let X of[-1,1])A(ke(9,ye=>{let O=X*(.593+.087*ye),Z=1.244+ye*.117,z=1.696+.08*ye;return[[O-.019,Z,z-.104],[O-.022,Z,z+.141],[O+.022,Z,z+.141],[O+.016,Z,z-.104],[O-.019,Z,z-.104]]}),h)}else if(s===0&&a){for(let X of[-1,1])A(ke(16,ye=>{let O=X*(.688+.072*ye),Z=.878+.535*ye,z=1.922+.13*ye,ge=.265-.127*mt(ye*yt*.63);return[[O-.032,Z,z-ge],[O-.043,Z,z+.127],[O-.028,Z,z+.144],[O+.031,Z,z+.144],[O+.043,Z,z+.126],[O+.043,Z,z-ge],[O+.005,Z,z-ge-.025],[O-.032,Z,z-ge]]}),h);se(.796,1.358,2.214,.328,.032,h,-.024),se(.733,1.327,2.216,.108,.027,b,-.02),se(.702,.941,2.194,.213,.031,h,-.035)}else if(s===0){for(let X of[-1,1])A(ke(12,ye=>{let O=X*(.61+.125*ye),Z=.899+.014*ye;return[[O,Z-.026,2.008],[O,Z+.031,2.051],[O,Z+.061,2.182],[O,Z-.009,2.154]]}),d);se(.876,.903,2.325,.258,.052,d,-.054),se(.874,.963,2.331,.079,.017,ot,-.06)}let ne=(X,ye,O,Z)=>te(X,O?F:Y,ye)+(O?1:-1)*Z;function ie(X,ye,O,Z,z,ge,ee,pe=!0,xe=0,ae=0){let v=O>.29?10:6,R=Z>.086?6:4;T(v,R,(C,P)=>{let j=2*P-1,J=Z*(j*(1.46-.46*j*j)),q=(2*C-1)*(O-z+hs(pn(0,z*z-Lt(pn(0,Xt(J)-Z+z),2)))),Q=X+q*(1+J*xe),ue=ye+J+q*ae;return[Q,ue,ne(Q,ue,pe,ge)]},ee)}let _e=[[6161680,14947093,16743500,.96],[6435072,16746247,16768105,-.86],[3622744,11057090,15595263,-.65],[6836520,15579979,16773029,-.97],[1847358,10205897,15595519,-1.1],[3605770,10096661,16726045,.79]];function re(X,ye,O,Z,z,ge,ee=8,pe=!0,xe=0){let[ae,v,R,C]=_e[ge];T(2*ee,6,(P,j)=>{let J=X+(P*2-1)*O*(1-.072*Lt(2*j-1,6)),q=ye+Z*(j*2-1)+xe*(J-X),Q=Math.round(2*ee*P)%2,ue=Xt(j-.5);return[J,q,ne(J,q,pe,z+.0032*Q+.003*(.5-ue))]},(P,j)=>{let J=Math.round(2*ee*P)%2,q=Math.round(6*j);return!q||q===6?[ae,.56]:q===3&&J?[R,.37,C]:q===5?[v,.37,C*.62]:[v,.55,C*(J?.94:.56)]})}function le(X,ye,O,Z,z=!1){let ge=(ee,pe)=>ke(20,xe=>{let ae=X+Pt(xt*xe)*O*ee,v=ye+mt(xt*xe)*O*ee;return[ae,v,ne(ae,v,!1,Z+pe)]});A([ge(1,0),ge(.966,.006),ge(.877,.007)],g),A([ge(.877,.007),ge(.763,.011),ge(.588,.005)],(ee,pe)=>[pe===1?4405805:z?16765284:13162460,.85]),A([ge(.588,.005),ge(.525,.008),ge(.308,.013),ge(.001,.015)],(ee,pe)=>[z?pe<.33?13270300:16771454:pe<.33?7837875:15924479,.72,-.53-.8*pe]);for(let ee=0;ee<14;ee++){let pe=ee/14*xt;A([[.61,.88],[.61,.88]].map((xe,ae)=>xe.map(v=>{let R=X+O*v*Pt(pe+ae*.095),C=ye+O*v*mt(pe+ae*.095);return[R,C,ne(R,C,!1,Z+.013)]})),[z?16761670:12242650,.94,-.85])}}function de(X,ye,O,Z,z,ge,ee,pe=!1){ie(0,X,ye+.023,O+.015,.034,Z-.009,lt,!1,ee),ie(0,X,ye+.015,O+.009,.028,Z-.005,y,!1,ee),ie(0,X,ye+.008,O+.003,.023,Z,bt,!1,ee);for(let v of[-1,1])A(ke(6,R=>{let C=2*O*(R-.5),P=v*(ye+.014-.008*Lt(2*R-1,8))*(1+C*ee);return[[P,X+C,ne(P,X+C,!1,Z-.004)],[P*.974,X+C,ne(P*.974,X+C,!1,.002)]]}),g),A(ke(14,R=>{let C=(2*R-1)*ye*(1+v*O*ee),P=X+v*(O+.009);return[[C,P,ne(C,P,!1,Z-.005)],[C,P,ne(C,P,!1,.002)]]}),lt);let xe=(v,R,C)=>{let P=ye*v*(1+R*O*ee),j=X+O*R;return[P,j,ne(P,j,!1,Z+C)]};for(let v=1;v<=ge;v++){let R=2*v/(ge+1)-1;A(ke(14,C=>[xe(C*1.972-.986,R-.059,.005),xe(C*1.972-.986,R,.011),xe(C*1.972-.986,R+.028,.011)]),pe?_:y),pe||M(ke(10,C=>xe(C*1.956-.978,R+.03,.013)),.0018,Bt,3)}let ae=pe?z+Math.ceil(z*O/ye):z;for(let v=-ae;v<=ae;v++)if(pe)for(let R of[-1,1]){let C=v/z,P=O/ye,j=R*P,J=pn(-1,(-.98-R*C)/P),q=Ji(1,(.98-R*C)/P);q<=J||A(ke(4,Q=>{let ue=Ge(J,q,Q);return[xe(C+ue*j-.004,ue,.013),xe(C+ue*j+.004,ue,.014)]}),R<0?y:Bt)}else{let R=v/(z+.382);A(ke(3,C=>[xe(R-.009,C*1.95-.97,.003),xe(R+.009,C*1.95-.97,.004)]),Bt)}}function ce(X,ye,O,Z){let z={H:["06","28","35"],1:["317","68"],6:["206853"],X:["08","26"],2:["025368"],0:["02860"],F:["602","34"],8:["02860","35"]},ge=o?"H16":a?"X20":"F18";for(let ee=0;ee<3;ee++)for(let pe of z[ge[ee]])for(let xe=1;xe<pe.length;xe++){let ae=(C,P)=>{let j=.5*(1-Math.floor(C/3)),J=X+O*((ee-1)*.94+.35*(C%3-1)+.21*j),q=ye+O*j;return[J,q,ne(J,q,!0,Z+P)]},v=pe[xe-1],R=pe[xe];M([ae(v,0),ae(R,0)],.0049,bt,4),M([ae(v,.004),ae(R,.004)],.0038,[13949403,1.13,-.84],5)}}function W(X,ye,O){A(X.map(([Z,z,ge])=>ke(28,ee=>{let pe=Ge(-ge,ge,ee);return[pe,Z,ne(pe,Z,ye,z)]})),O)}let Te=o?d:f,Ee=(X,ye,O)=>{W(X,ye,O);for(let Z of[-1,1])A(X.map(([z,ge,ee])=>ke(9,pe=>{let xe=pe*yt*.5,R=(ye?F:Y)-(ye?1:-1)*.179,C=ne(ee,z,ye,ge),P=D(R)+(o?.006:0)-.034*zn(.566,.249,z),j=Ge(ee,P,mt(xe))+pn(0,ge)*.28*mt(2*xe);return[Z*j,z,Ge(C,R,1-Pt(xe))]})),O)};Ee([[.587,-.003,.821],[.565,.016,.823],[.53,.042,.826],[.479,.049,.831],[.31,.047,.819],[.27,.045,.812],[.242,.042,.811],[.233,.058,.809],[.201,.061,.799],[.17,.022,.781],[.148,-.019,.762]],!0,Te);for(let X of[-1,1])ie(X*.661,.27,.108,.015,.013,.053,ot),ie(X*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);W([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,lt),W([[.173,.068,.769],[.156,.07,.759]],!0,ot);for(let X=-2;X<=2;X++){let ye=X*.156;A([[[ye-.008,.184,2.289],[ye-.008,.115,2.311],[ye-.008,.113,2.203]],[[ye+.008,.184,2.289],[ye+.008,.115,2.311],[ye+.008,.113,2.203]]],lt)}if(r){W([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,b),W([[.117,.211,.904],[.097,.208,.913]],!1,x),W([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,b),W([[.096,.139,.904],[.078,.143,.906]],!0,x);for(let X of[-1,1]){A(ke(12,Z=>{let z=Ge(-.922,.92,Z),ge=.958+.043*Lt(Z,6);return[[X*.857,.167,z],[X*ge,.125,z],[X*ge,.072,z],[X*.858,.074,z]]}),b),A(ke(12,Z=>{let z=Ge(-.922,.92,Z),ge=.961+.043*Lt(Z,6);return[[X*ge,.108,z],[X*ge,.079,z]]}),x);let ye=[[.878,.109,-2.238],[.91,.204,-2.066],[.889,.091,-1.97],[.878,.109,-2.238]],O=[-.011,.011].map(Z=>ye.map(([z,ge,ee])=>[X*(z+Z),ge,ee]));A(O,b);for(let Z of O)A([Z,Z.map(()=>[X*.895,.13,-2.09])],lt);A([[[X*.796,.092,-2.31],[X*.92,.092,-2.26],[X*.92,.092,-1.93]],[[X*.796,.117,-2.31],[X*.92,.117,-2.26],[X*.92,.117,-1.93]]],b);for(let Z of[-.922,.92]){let z=Z<0?.958:1.001;A([[[X*.857,.167,Z],[X*z,.125,Z]],[[X*.858,.074,Z],[X*z,.072,Z]]],b)}for(let Z=0;Z<3;Z++){let z=X*(.083+Z*.143);A([[[z,.178,2.342],[z,.059,2.416],[z,.063,2.127]],[[z+.022,.178,2.342],[z+.022,.059,2.416],[z+.022,.063,2.127]]],_)}}}Wa(A,fe,ne,D,Y,Te,lt),de(.269,o?.42:.436,.096,.078,o?7:15,4,-.69,!o),ie(0,.361,.374,.153,.044,.059,b,!0,.29),ie(0,.361,.347,.137,.042,.066,lt,!0,.24),ie(0,.363,.276,.084,.008,.076,bt),ie(0,.452,.277,.006,.004,.079,Bt);for(let X of[-1,1]){let ye=(O,Z,z,ge,ee,pe)=>{let xe=(v,R)=>[O+v*z,Z+R*ge],ae=[xe(-1,-1),xe(-1,1),xe(1,1),xe(1,-1),xe(-1,-1)];A([-.006,pe].map(v=>ae.map(([R,C])=>[R,C,ne(R,C,ee,v)])),g)};X===1&&(ye(0,.407,.278,.079,!1,.095),ye(0,.363,.268,.079,!0,.076)),o&&(ye(X*.596,.541,.191,.043,!1,.064),ye(X*.59,.283,.122,.063,!1,.079)),ie(X*.151,.47,.052,.012,.007,.068,y),ie(X*.151,.465,.042,.004,.003,.075,[16773574,.37,-.77]),re(X*.661,.27,.088,.01,.062,5,7)}ie(0,.407,.283,.083,.011,.094,b,!1),ie(0,.407,.274,.081,.008,.097,y,!1),ie(0,.407,.265,.076,.007,.099,g,!1);function Ne(X,ye){for(let O of[-1,1]){let Z=(z,ge,ee)=>[z,X+ge,ne(z,X+ge,!1,ye+ee)];A(ke(5,z=>{let ge=O*.05*z;return[Z(ge,.003+.022*z,.002),Z(ge,-.008+.025*z,.006),Z(ge,-.026+.033*z,.001)]}),[13819365,1.36,-.83])}}let Le=(X,ye,O,Z,z,ge,ee,pe=0)=>{A(ke(12,xe=>{let ae=X+Ge(-Z,Z,xe),v=ye-Ji(.018,z*.19)*Lt(xe*2-1,8),R=O+.009*Lt(xe*2-1,8);return[[ae,v-z,R],[ae,v+z-.011,R],[ae,v+z,R+.014],[ae,v+z-pe,R+ge],[ae,v-z,R+ge],[ae,v-z,R]]}),ee);for(let xe of[X-Z,X+Z])A([[[xe,ye-z,O+.008],[xe,ye+z-.021,O+.008]],[[xe,ye-z,O+ge],[xe,ye+z-.018-pe,O+ge]]],ee)};if(o){Ee([[.53,.003,.804],[.519,.034,.818],[.466,.057,.822],[.311,.055,.824],[.156,.032,.796],[.135,-.028,.778]],!1,d),Ee([[.494,.061,.824],[.456,.061,.827]],!1,ot),Ee([[.502,.053,.829],[.464,.059,.832]],!0,ot),ie(0,.71,.854,.113,.021,.021,ot),ie(0,.71,.319,.094,.012,.027,[4334121,.81]);for(let X=-5;X<=5;X++)ie(0,.713+.015*X,.308,.0024,.001,.031,[7090480,.77]);ce(0,.708,.071,.036),de(.544,.326,.048,.067,9,3,.32),Ne(.551,.091),M(ke(23,X=>{let ye=1.655*(X-.5);return[ye,.844,ne(ye,.844,!0,.006)]}),.0036,m,4)}else if(a){Le(0,.825,-1.561,.319,.126,.536,f,.094),Le(0,.872,-1.568,.273,.057,.086,ot,.015),Le(0,.867,-1.572,.257,.043,.061,bt);for(let X of[-.19,-.063,.063,.19])Le(X,.866,-1.574,.006,.041,.025,Bt);de(.583,.313,.089,.037,10,3,1.14,!0),ie(0,.583,.064,.034,.026,.057,Bt,!1),ie(0,.583,.058,.029,.024,.062,lt,!1),Ne(.588,.071),ie(0,.828,.213,.026,.017,.024,ot),ie(0,.828,.199,.017,.011,.044,[16720914,.1,2.5]),ie(0,.717,.067,.024,.022,.022,on),ie(0,.717,.057,.018,.016,.027,Gr),ce(-.18,.657,.052,.026);for(let X=-8;X<=8;X++)ie(.022*X,.828,.009,.011,.004,.046,[16721179,.2,2.4])}else de(.477,.218,.038,.025,9,2,.31,!0),Ne(.505,.052),ie(0,.751,.119,.026,.018,.032,ot),ie(0,.751,.103,.01,.009,.038,Bt),ce(-.237,.645,.057,.029),Ee([[.488,.061,.831],[.452,.062,.829]],!0,lt);for(let X of[-1,1]){if(!o){let ye=l?.412:.329;M([[X*(ye+.024),.858,ne(ye+.024,.858,!0,.019)],[X*ye,.819,ne(ye,.819,!0,.017)],[X*(ye-.019),.609,ne(ye-.019,.609,!0,.018)],[X*(ye-.063),.562,ne(ye-.063,.562,!0,.021)],[0,.562,ne(0,.562,!0,.021)]],.0045,_,4)}if(o){let ye=X*.538,O=(ee,pe,xe=0)=>{let ae=2*ee-1,v=2*pe-1,R=ye+ae*(.179-.012*v*v),C=.756+.087*v-.009*Lt(ae,6);return[R,C,-2.083-.022*(1-ae*ae)+.013*v+.004*v*v-xe]},Z=[[-2.111,.185,.836,.013],[-2.099,.2,.849,.014],[-2.072,.202,.856,.016],[-1.954,.199,.84,.014],[-1.791,.194,.777,.016],[-1.688,.189,.744,.018],[-1.581,.182,.722,.015]],z=(ee,pe,xe,ae,v)=>{let R=v*2-1;return[ye+pe*R,xe-ae*(.57*R*R+.43*Lt(R,8)),ee+.021*Lt(R,4)]};A(Z.map(ee=>ke(12,pe=>z(...ee,pe))),h);for(let ee of[-1,1])A(Z.map(pe=>{let xe=z(...pe,(ee+1)*.5),[ae,v,R]=xe;return[xe,[ae+ee*.003,v-.007,R],[ae+ee*.002,v-.014,R+.001],[ae+ee*.001,v-.021,R+.002]]}),h),A(Z.map(pe=>{let[xe,ae,v]=z(...pe,(ee+1)*.5);return[[xe-ee*.007,ae-.012,v],[xe-ee*.009,ae-.03,v],[xe-ee*.015,.655,v-.017]]}),g),M(Z.slice(1,6).map(pe=>{let[xe,ae,v]=z(...pe,(ee+1)*.5);return[xe,ae-.024,v]}),.0031,y,4);A([ke(12,ee=>z(...Z[0],ee)),ke(12,ee=>O(ee,.884)),ke(12,ee=>O(ee,.05)),ke(12,ee=>{let[pe,xe,ae]=O(ee,.017);return[pe,.632,ae+.006]})],g);let ge=(ee,pe,xe)=>T(12,4,(ae,v)=>O(.5+(ae-.5)*ee,.5+(v-.5)*pe,xe[0]),xe[1]);ge(.987,.95,[.007,lt]),ge(.943,.891,[.009,y]),ge(.874,.827,[.012,m]),ge(.824,.772,[.014,g]),T(30,10,(ee,pe)=>{let xe=Math.round(ee*30)%2;return O(.103+.794*ee,.14+.705*pe,.017+.009*mt(ee*yt)*mt(pe*yt)+.002*xe)},(ee,pe)=>{let xe=Math.round(30*ee),ae=Math.round(10*pe),v=xe%2,R=mt(yt*ee)*mt(yt*pe);return[ae===10||ae===0?6583681:!v&&xe%4===0?13028818:15921369,.82,-(.49+.85*R+.154*v+.117*(ae%2))]});for(let ee of[.29,.616,.767])M(ke(18,pe=>O(.11+pe*.78,ee,.029)),.0015,[10859204,.69,-.77],3);for(let ee of[-1,1])w(O(.5+.454*ee,.47,.018),.005,.006,.004,Bt,4);ie(X*.596,.541,.198,.045,.012,.064,bt,!1),re(X*.526,.541,.113,.031,.071,2,11,!1),re(X*.714,.541,.053,.031,.071,1,5,!1),ie(X*.59,.283,.131,.067,.013,.079,bt,!1),ie(X*.59,.283,.118,.057,.009,.083,y,!1),re(X*.59,.283,.11,.049,.088,3,13,!1),ie(X*.57,.712,.244,.097,.012,.034,[6558500,.59]);for(let ee of[.666,.733,.782]){let pe=ee===.666;re(X*(pe?.574:.537),ee,pe?.144:.183,pe?.031:.021,.039,0,pe?13:17),re(X*.764,ee,.041,pe?.031:.021,.039,pe?0:1,4)}re(X*.385,.666,.036,.031,.041,2,4),ie(X*.828,.718,.009,.064,.005,.034,[7541529,.5])}else if(a){ie(X*.598,.575,.242,.105,.029,.015,ot,!1,.28,X*.104),ie(X*.595,.575,.229,.094,.022,.021,y,!1,.28,X*.104),ie(X*.586,.574,.206,.085,.02,.026,Gd,!1,.28,X*.104),le(X*.469,.565,.069,.03),le(X*.629,.584,.079,.03),re(X*.769,.596,.045,.079,.035,1,7,!1,X*.13),ie(X*.651,.269,.161,.14,.086,.063,h,!1),le(X*.651,.269,.131,.074,!0);for(let ye=-1;ye<=1;ye++)M(ke(9,O=>{let Z=.269+ye*.036,z=X*.651+(O-.5)*.227;return[z,Z,ne(z,Z,!1,.092)]}),.0028,y,4);ie(X*.607,.707,.263,.139,.032,.017,ot,!0,.23,X*.053),ie(X*.607,.707,.253,.126,.023,.026,[7866393,.6],!0,.23,X*.053);for(let ye=0;ye<3;ye++){let O=X*(.455+.154*ye),Z=.711+.009*(ye-1);re(O,Z+.057,.073,.049,.034,ye===0?2:ye===1?1:0,8,!0,X*.053),re(O,Z-.049,.072,.046,.034,0,8,!0,X*.053),ie(O,Z-.051,.059,.005,.003,.046,[16731178,.42,1.03])}for(let ye=0;ye<3;ye++){let O=-1.543+.096*ye;Le(X*.476,H(O)-.018,O,.097,.021,.053,_,.008)}}else{ie(X*.538,.459,.239,.081,.071,.014,ot,!1,.41,X*.157),ie(X*.538,.459,.226,.071,.063,.021,m,!1,.41,X*.157),ie(X*.503,.451,.18,.065,.055,.026,Gd,!1,.4,X*.157),le(X*.427,.441,.055,.033),le(X*.574,.474,.06,.033),re(X*.704,.483,.031,.044,.038,1,5,!1,.14*X),ie(X*.607,.259,.117,.056,.046,.062,bt,!1);for(let ye=-1;ye<=1;ye++)ie(X*.607,.259+.023*ye,.088,.005,.004,.071,Bt,!1);ie(X*.633,.712,.202,.149,.068,.017,ot,!0,.25,X*.08),ie(X*.633,.712,.193,.138,.059,.026,[7210521,.51],!0,.25,X*.08),re(X*.633,.775,.168,.052,.032,0,16,!0,X*.087),re(X*.565,.698,.093,.023,.035,2,9,!0,X*.087),re(X*.739,.706,.064,.024,.036,1,6,!0,X*.087),re(X*.63,.635,.149,.032,.036,0,14,!0,X*.087)}}for(let X=0;X<(l?2:1);X++){let ye=a?.556:-.593+.124*X,O=a?.073:l?.052:.056,Z=(ge,ee)=>ke(26,pe=>[ye+O*ge*Pt(pe*xt),.149+O*ge*mt(pe*xt),ee+.018*mt(pe*xt)]),z=r?2.413:2.344;A([Z(1.38,2.118),Z(1.27,z-.09),Z(1.01,z-.067)],y),A([Z(1.012,z-.068),Z(1.02,z-.028),Z(1.014,z-.009)],r?[4275554,1.19]:Bt),A([Z(1.017,z-.009),Z(.98,z),Z(.912,z+.002),Z(.869,z-.004)],on),A([Z(.869,z-.004),Z(.833,z-.019),Z(.812,z-.051),Z(.002,z-.053)],g),A([Z(.801,z-.013),Z(.002,z-.013)],bt)}let je=[],$e=X=>qa(u,X,n,i);for(let X of[-1,1]){let ye=$e(X);for(let O of[E,S]){let Z=O===E?ye:ye.clone();Z.position.set(X*(O===E?.796:.81),U,O),Z.rotation.order="YXZ",c.add(Z),je.push(Z),Xa({surface:T,strip:A,pipe:M,ellipse:w},X,Z.position.x,U,O,n,i)}}if(c.add(I()),l){let X=c.children.at(-1).geometry,ye=X.attributes.position;for(let O=0;O<ye.count;O++)ye.setZ(O,L(ye.getZ(O)));X.computeVertexNormals();for(let O of je)O.position.z=L(O.position.z)}let N=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0085":a?"NP 0207":"NP 0018"),k=X=>Fi(512,142,(ye,O,Z)=>{ye.fillStyle=X?"#edf0e9":"#f9ae19",ye.fillRect(0,0,O,Z),ye.fillStyle="#121317",ye.font="bold 122px Arial, sans-serif",ye.textAlign="center",ye.textBaseline="middle",ye.fillText(N,256,79,469);for(let z of[11,501])for(let ge of[12,130])ye.beginPath(),ye.arc(z,ge,4,0,xt),ye.fill()}),ve=k(!1),Se=k(!0);Se.colorSpace=ln;let Ce=new St(new cn(.516,.143),new En({map:Se}));Ce.rotation.y=yt,Ce.position.set(0,.407,Y-.103+(l?.17:0)),c.add(Ce),ve.colorSpace=ln;let Ue=new St(new cn(.516,.143),new En({map:ve}));Ue.position.set(0,.363,F+.081-(l?.33:0)),c.add(Ue);let Ze=Fi(128,256,(X,ye,O)=>{X.filter="blur(7px)",X.fillStyle="#000",X.fillRect(19,22,ye-38,O-44)}),Be=new St(new cn(2.98,5.68),new En({transparent:!0,map:Ze,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l&&(Be.scale.y=.88),Be.position.y=.013,Be.rotation.x=-yt*.5,Be.renderOrder=-2,c.add(Be);let He=Fi(128,256,(X,ye,O)=>{for(let Z of[!1,!0]){let z=X.createRadialGradient(64,64,0,64,64,64);for(let[ge,ee]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])z.addColorStop(ge,(Z?"rgba(180,218,255,":"rgba(252,18,8,")+ee+")");X.fillStyle=z,X.fillRect(0,0,ye,O/2),X.translate(0,O/2)}});He.colorSpace=ln;let Xe=new En({transparent:!0,blending:hi,map:He,depthWrite:!1,vertexColors:!0}),Ie=Xe.clone();function We(X,ye,O,Z,z,ge,ee){let pe=new Ft,xe=[],ae=[],v=[];for(let P of[-1,1])for(let j of[!1,!0]){let J=xe.length/3;for(let q=0;q<4;q++){let Q=q%2,ue=q>>1,Re=P*(j?.539:.584)+X*(Q-.5)*(j&&!ge?-1:1),me=ye*(ue-.5),we=0;j&&ge?me+=2*z+.32:j?(me=me*.78+(o?.742:a?.575:.467)-Z,we=Y-.045-z+(l?.17:o?.114:0)):l&&(we=-.33),xe.push(Re,me,we),ae.push(Q,(j?0:.5)+ue*.5)}v.push(J,J+1,J+2,J+2,J+1,J+3)}pe.setIndex(v),pe.setAttribute("position",new Mt(xe,3)),pe.setAttribute("uv",new Mt(ae,2));let R=new gn(new Float32Array(16*4).fill(1),4);pe.setAttribute("color",R);let C=new St(pe,O);return C.position.set(0,Z,z),C.rotation.x=ge,C.renderOrder=ee,c.add(C),(P,j)=>{if(!(R.getW(0)===Math.fround(P)&&R.getW(4)===Math.fround(j))){for(let J=0;J<16;J++)R.setW(J,J&4?j:P);R.needsUpdate=!0}}}let et=We(.86,.55,Xe,.71,F+.079,0,2),Ke=We(.9,3.7,Ie,.017,2.68,-yt/2,1);return c.userData.update=({speed:X=0,brake:ye=0,steer:O=0,rain:Z=!1,night:z=!0,dt:ge=.016,s:ee,period:pe=40})=>{u.uniforms.stop.value=ye,u.uniforms.dark.value=z?1:0,u.uniforms.wet.value=Z?1:0;let xe=(ee??0)%pe,ae=xe>pe*.5?xe-pe:xe;u.uniforms.lamp.value.set(-2.15,5.7,ae).normalize().applyQuaternion(c.quaternion),u.uniforms.power.value=z?ee===void 0?.55:Math.exp(-ae*ae*.007):0,u.uniforms.progress.value=ee??0,et((z?.57:.16)+ye*.65,z?.65:.11),Ke(Z?(z?.6:.22)+ye*.35:(z?.18:.04)+ye*.22,Z?z?.46:.12:z?.09:.015);for(let v of je)v.rotation.x=(v.rotation.x-ge*X/(3.6*U))%xt,v.position.z<0&&(v.rotation.y=-.35*O)},c.userData.update({}),c}function l2(n,e={}){let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===8,a=new rn,l=Ba(+t,s!==1,n),c=[e?.paint??(o?432011:16738334),o?1.12:.96,5],u=[c[0],c[1],6],f=[1120037,.5],p=[1580587,.64],m=[o?16038980:16728342,.72],g=v=>v-Math.sign(v)*((o?.072:.044)*wn(Xt(v)/.89)+(o?v>0?.168:.119:v>0?.073:.022)*wn((Xt(v)-1.68)/(v>0?.55:.535))),{surface:y,pipe:d,strip:h,ellipse:b,mesh:_}=Vr(l),x=-1.285,L=1.285,T=.338,M=.375,A=-2.215,w=2.23,I=o?[[A,.842,.515,.498],[-2.01,.878,.569,.569],[-1.52,.91,.728,.758],[-1.285,.923,.757,.79],[-.88,.88,.777,.788],[.045,.859,.789,.792],[.78,.934,.827,.861],[1.285,.956,.84,.889],[1.766,.926,.856,.893],[w,.865,.867,.855]]:[[A,.785,.529,.52],[-2.062,.854,.573,.581],[-1.713,.906,.662,.706],[-1.287,.942,.737,.793],[-.976,.91,.762,.762],[-.324,.858,.775,.712],[.217,.864,.765,.739],[.852,.935,.809,.849],[1.294,.979,.855,.929],[1.671,.956,.872,.903],[2.025,.905,.859,.858],[w,.848,.821,.806]],E=v=>Ln(I,1,v),S=v=>Ln(I,2,v),U=v=>Ln(I,3,v);function V(v,R,C){let P=Lt(Xt(v)/.932,o?6:3);return R+zn(-1.73,A,R)*(P*(o?.078:.232)+.021*Lt((C-.39)/.29,2))-zn(1.74,w,R)*(P*(o?.061:.19)+.019*Lt((C-.51)/.38,2))}function Y(v,R,C){return[v,R,V(v,C,R)]}let F=[1055015,1.18,7],G=[7964313,.86],D=[3621974,.56],H=[14607596,1.1],K=v=>Math.sign(v)*Xt(v)**.72;function te(v,R,C,P=D){for(let j of[-1,1])for(let J=1;J<R+C;J++){let q=pn(0,(J-R)/C),Q=Ji(1,J/C);h(ke(3,ue=>{let Re=Ge(q,Q,ue),me=(J-C*Re)/R;return[-.048,.048].map(we=>v(wn((j>0?me:1-me)+we/R),Re,j>0?.001:.0025))}),P)}}function fe(v,R,C,P=16){h(v.map(([j,J])=>ke(P,q=>R(j*Pt(xt*q),j*mt(xt*q),J))),C)}function Ae(v){let R=E(v),C=S(v),P=U(v),j=Xt(Xt(v)-L),J=1-zn(.38,.55,j),q=j<=M+1e-7?T+hs(pn(0,M*M-j*j)):.133,Q=P-.05,ue=pn(q,Q-.22),Re=(1-J)*.043,me=o?.014:.038;return[[0,C],[R*.36,C-.004],[R*.6,C-.013],[R*.74,Ge(C,P,o?.13:.51)-.011],[R*.85,Ge(C,P,.85)],[R*.92,P],[R*.966,P-me*.34],[R*.987,P-me],[R*.996,Q],[R,Ge(Q,ue,.33)],[R,Ge(Q,ue,.75)],[R-.002,ue],[R-Re*.43,Ge(ue,q,.33)],[R-Re,Ge(ue,q,.73)],[R-Re*.7,Ge(ue,q,.84)],[R-.012,Ge(ue,q,.92)],[R-.024,q]]}Va({id:n,belt:Ae,skin:Y,strip:h,nose:A,tail:w,front:x,back:L,arch:M,paint:c,dark:ot});for(let v of[-1,1]){for(let he of[x,L]){let be=ke(yi,ze=>{let Ye=he-M*Pt(ze*yt),Oe=T+M*mt(ze*yt);return[v*(E(Ye)-.024),Oe,Ye]});h([be,be.map(([ze,Ye,Oe])=>[v*.69,Ye,Oe])],ot);for(let ze of[0,yi]){let[Ye,Oe,qe]=be[ze];h([[[Ye,Oe,qe],[v*.69,Oe,qe]],[[Ye,.118,qe],[v*.69,.118,qe]]],lt)}h([be,be.map(([ze,Ye,Oe],qe)=>[v*(E(Oe)-.003),Ye+.015*mt(qe*yt/yi),Oe-.015*Pt(qe*yt/yi)])],c),h([be.map(([ze,Ye,Oe])=>[v*.7,Ye,Oe]),be.map(([ze,Ye,Oe])=>[v*.7,.136,Oe])],bt)}let R=ke(9,he=>{let be=Ge(-.906,.906,he),ze=v*(E(be)-.015);return[[ze-v*.03,.205,be],[ze+.014*v,.167,be],[ze+.033*v,.135,be],[ze+.02*v,.108,be],[ze-.02*v,.11,be]]});h(R,c),h([R.map(he=>he[3]),R.map(he=>[he[3][0],.098,he[3][2]])],lt);for(let he of[0,9]){let be=R[he];h([be,be.map(([ze,Ye,Oe])=>[v*.817,Ye,Oe])],lt)}let C=(he,be,ze=0)=>{let Ye=Ae(he).slice(8),Oe=0;for(;Oe<Ye.length-2&&be<Ye[Oe+1][1];)Oe++;let qe=Ye[Oe],Je=Ye[Oe+1];return Y(v*(Ge(qe[0],Je[0],wn((qe[1]-be)/pn(1e-4,qe[1]-Je[1])))+ze),be,he)},P=o?-.84:-.559,j=o?.246:.697,J=he=>C(P+.033*(1-he)**5,Ge(.295,o?.763:.702,he),.005),q=he=>C(j+.026*mt(he*yt),Ge(.321,o?.762:.774,he),.005);d([...ke(8,he=>J(1-he)),C(P+.059,.26,.006),...ke(20,he=>C(Ge(P+.112,j-.079,he),.236,.006)),C(j-.018,.264,.006),...ke(9,q)],.0044,bt,5),d(ke(14,he=>C(Ge(P+.131,j-.119,he),.225,.005)),.0028,u,4);for(let[he,be]of[[P,J],[j,q]]){let Ye=Ae(he).slice(4,9).reverse().map(([Oe,qe])=>Y(v*(Oe+.004),qe+.002,he));d([be(1),...Ye],.004,bt,4)}let Q=j-.13,ue=o?.688:.659,Re=(he,be,ze)=>C(Q+.091*K(he),ue+.026*K(be),ze);if(fe([[1.14,.004],[1,.01],[.86,.012]],Re,lt),fe([[.93,.01],[0,.009]],Re,bt),h(ke(9,he=>{let be=Q+.164*(he-.5),ze=.013+.01*mt(yt*he);return[C(be,ue-.001,ze),C(be,ue+.012,ze+.002),C(be,ue+.017,ze-.006)]}),u),b(C(Q+.114,ue-.009,.006),.006,.011,.011,G,7),d([C(Q+.114,ue-.015,.014),C(Q+.114,ue-.005,.014)],.0023,bt,3),v<0){let he=(be,ze,Ye)=>C(1.664+.104*(o?K(be):be),.701+.098*(o?K(ze):ze),Ye);fe([[1.023,.004],[.972,.006]],he,ot,24),fe([[.974,.006],[.919,.007]],he,u,24)}if(o){let he=(be,ze,Ye=0)=>{let Oe=Ge(.286+.151*ze,.84-.017*ze,be),qe=Ge(.27+.058*be,.639+.088*be,ze),Je=.051*(1-be)**.35;return C(Oe,qe,Je+Ye)};y(11,7,(be,ze)=>he(be,ze),bt),te(he,12,9,[2503490,.4]);for(let be of[0,1])h(ke(12,ze=>[he(ze,be),he(ze,be,.027),he(ze,be+(be?.15:-.21),.003),he(ze,be+(be?.24:-.28),-.074)]),u);h(ke(8,be=>[he(0,be),he(0,be,.023),he(-.153,be,-.011),he(-.265,be,-.083)]),c);for(let be of[.33,.66])h(ke(9,ze=>[he(ze,be,.006),he(ze,be+.03,.027),he(ze,be+.064,.024),he(ze,be+.082,.003)]),lt),h(ke(9,ze=>[he(ze,be+.044,.027),he(ze,be+.058,.026)]),G);d(ke(10,be=>C(Ge(-.891,.886,be),.752+.01*be,.002)),.006,u)}else{let he=(be,ze)=>C(-.877+.037*ze+.189*be*(1-ze*.18),.606-.303*ze-.024*be,.008+.009*(1-be));y(5,8,he,ot),te((be,ze,Ye)=>Jn(he(be,ze),[v*(Ye+.002),0,0]),6,10),h(ke(9,be=>[he(0,be),C(-.895+.046*be,.606-.303*be,.031),C(-.924+.044*be,.613-.318*be,-.008)]),u);for(let be=1;be<4;be++){let ze=(Ye,Oe,qe)=>Jn(he(Ye,be*.239+Oe),[v*qe,0,0]);h(ke(7,Ye=>[ze(Ye,-.035,.005),ze(Ye,-.026,.019),ze(Ye,.01,.021),ze(Ye,.038,.008)]),lt),h(ke(7,Ye=>[ze(Ye,-.022,.02),ze(Ye,-.012,.021)]),G)}d(ke(20,be=>C(Ge(-.679,.765,be),.281+.142*Lt(be,3),.002)),.006,u,5)}for(let he of[-1.823,1.849]){let be=(ze,Ye,Oe)=>C(he+.071*K(ze),.443+.018*K(Ye),Oe);fe([[1.1,.003],[1,.013],[0,.013]],be,ot,12),fe([[.93,.012],[.88,.016],[0,.017]],be,he<0?[13454352,.64,-.78]:[10293787,.31,-.6],12);for(let ze=-4;ze<=4;ze++)h([[-.54,.51].map(Ye=>be(ze*.176,Ye,.018)),[-.54,.51].map(Ye=>be(ze*.176+.045,Ye,.018))],he<0?[16757595,.47,-.91]:[15607840,.42,-.67])}d(ke(12,he=>C(Ge(1.604,2.225,he),.555+.004*mt(yt*he),.002)),.0028,ot,4),d(ke(12,he=>C(Ge(-2.195,-1.67,he),.38+.022*he,.002)),.0028,lt,4),h(ke(10,he=>{let be=Ge(1.668,2.223,he),ze=v*(E(be)-.025);return[Y(ze,.137,be),Y(ze-.017*v,.115,be),Y(v*.671,.126,be)]}),lt);let me=ke(19,he=>{let be=Ge(o?-1.599:-1.897,o?-1.248:-.846,he),ze=E(be)*(.606+.04*he*he);return Y(v*ze,Le(ze,be)+.004,be)});d(me,.0036,bt,4),d(me.map(he=>Jn(he,[.009*v,.001,0])),.0026,u,4);let we=ke(18,he=>{let be=Ge(o?1.837:1.788,w,he),ze=Ge(.565,.663,he);return Y(v*ze,Le(ze,be)+.005,be)});d(we,.004,ot,4)}y(1,1,(v,R)=>[Ge(-.754,.754,v),.142,Ge(A+.14,w-.14,R)],bt);let oe=o?[[0,-1.391,.695,.702],[.083,-1.17,.85,.669],[.258,-.787,1.086,.617],[.373,-.525,1.227,.606],[.428,-.398,1.255,.608],[.637,.122,1.251,.611],[.716,.36,1.232,.629],[.764,.454,1.211,.632],[.852,.595,1.066,.636],[1,.809,.807,.652]]:[[0,-.944,.73,.696],[.095,-.692,.875,.665],[.259,-.314,1.107,.601],[.368,-.015,1.202,.571],[.473,.244,1.229,.572],[.585,.554,1.21,.598],[.697,.921,1.126,.634],[.938,1.646,.911,.693],[1,1.862,.841,.732]];function B(v,R,C,P=0){let j=Ln(oe,1,v),J=Ln(oe,2,v),q=Ln(oe,3,v),Q=wn(R/.76),ue=wn((R-.76)/.24),Re=j+Lt(R,2.5)*(o?.275-.394*v:.261-.559*v),me=Ge(S(Re),U(Re),.62)-.019,we=q*Q,he=J-(o?.029:.065)*Q*Q;if(R>.76){let be=E(Re)*.908;we=q+(be-q)*Lt(ue,.74),he=Ge(he,me,ue*ue*.57+ue*.43)}if(o&&Re<-.84&&Xt(Re-x)<M&&we>.58){let be=T+hs(pn(0,M*M-(Re-x)**2))+.008;he=pn(he,be)}return[C*(we+P*R),he+P*(1-.58*ue),Re]}function se(v,R,C,P){let j=(Q,ue=0)=>B(P+.023*Q*Q,Xt(Q),Math.sign(Q)||1,.023+ue),J=B(.045,Xt(v),Math.sign(v)||1,.024),q=j(Ge(R,C,.46),.017);b(J,.021,.014,.021,lt,7),d([J,Jn(J,[0,.011,-.01]),q],.007,lt,5),d(ke(12,Q=>j(Ge(R,C,Q))),.0054,bt,4),d(ke(9,Q=>j(Ge(R,C,.16+Q*.68),.012*mt(yt*Q))),.006,f,4),d([Jn(q,[-.026,0,0]),Jn(q,[.021,0,0])],.008,D,5)}se(-.116,-.044,.552,.069),se(-.599,-.579,-.015,.088);for(let v of[-1,1]){let R=function(Q,ue,Re,me){for(let we of[!0,!1])y(17,15,(he,be)=>{let ze=he*(we?.754:.723),Ye=he**11,Oe=we?0:.012;return B(Ge(Q+Re*he*he+Oe+.019*Ye,ue+me*he*he-Oe-.022*Ye,be),ze,v,we?.008:.014)},we?bt:F);d(ke(16,we=>B(Q+Re*we*we+.02*we**11,.75*we,v,.009)),.005,lt,5),d(ke(16,we=>B(ue+me*we*we-.021*we**11,.75*we,v,.01)),.006,lt,5),d(ke(16,we=>B(Ge(Q+Re+.018,ue+me-.019,we),.753,v,.008)),.006,D,4)};if(Ha(h,B,v,c),R(.025,o?.375:.344,.016,-.008),R(o?.773:.565,.962,o?.012:.03,-.026),o){y(10,7,(ue,Re)=>B(Ge(.377,.666,Re),ue*.78,v,.008),Gr);for(let ue of[.388,.666,.744])d(ke(12,Re=>B(ue,Re*.783,v,.011)),.005,ot);let Q=(ue,Re)=>{let me=.241+1.566*ue,we=S(me)-.023,he=pn(we,1.216-.347*ue);return[v*(.607+.079*ue+.15*Re),Ge(he,we,Lt(Re,2.1)),me]};y(20,6,Q,u),h(ke(20,ue=>[Q(ue,0),[v*(.613+.079*ue),.819,.241+1.566*ue]]),lt),d(ke(20,ue=>Q(ue,.12)),.01,u),d(ke(16,ue=>Jn(Q(ue,.03),[-v*.011,-.021,0])),.005,D,4),y(8,15,(ue,Re)=>{let me=Ge(.826,1.858,Re);return[v*ue*.603,S(me)+.008,me]},ot);for(let ue=0;ue<9;ue++){let Re=.849+ue*.108,me=S(Re)+.017,we=he=>{let be=v*(.043+he*.521);return[[be,me,Re],[be,me+.023,Re+.061],[be,me+.017,Re+.072],[be,me-.002,Re+.071]]};h(ke(4,we),ue%3===2?u:Bt);for(let he of[0,1])h([[we(he)[0],we(he)[1]],[we(he)[3],we(he)[2]]],lt)}h(ke(12,ue=>{let Re=Ge(.804,1.882,ue),me=S(Re);return[[0,me+.042,Re],[v*.031,me+.041,Re],[v*.042,me+.036,Re],[v*.043,me,Re]]}),u);for(let ue of[0,1])for(let Re of[.027,.581]){let me=.891+ue*.943,we=S(me)+(Re<.1?.043:.012);b([v*Re,we,me],.009,.005,.009,Bt,6)}}let C=o?.674:.827,P=(Q,ue,Re)=>{let me=.077+.071*Lt(1-ue,3),we=C-(o?.024:.082)*Lt(1-ue,2),he=Ge(.797,.986,ue)+Lt(1-Q,11)*.015*(.58-ue)+Lt(Q,11)*.023*(.46-ue);return B(Ge(me,we,Q),he,v,Re)};y(27,11,(Q,ue)=>P(Q,ue,.006),bt),y(27,11,(Q,ue)=>P(.015+Q*.966,.032+ue*.924,.013),F),d(ke(26,Q=>P(Q,.012,.018)),.006,lt),d(ke(26,Q=>P(Q,.975,.017)),.009,lt),d(ke(26,Q=>P(Q,.995,.021)),.0035,G,4),d(ke(26,Q=>B(Ge(.104,C-.044,Q),.777,v,.005)),.005,ot),d(ke(26,Q=>B(Ge(.104,C-.044,Q),.763,v,.004)),.005,u);for(let Q of[0,1])d(ke(9,ue=>P(Q,ue,.011)),.008,lt,4);o||(y(1,10,(Q,ue)=>P(.692+.039*Q+.027*ue,ue,.018),lt),d(ke(12,Q=>P(.694+.027*Q,Q,.022)),.0035,D,4));for(let Q=0;Q<8;Q++)d(ke(9,ue=>B(Ge(o?.806:.607,.914,Q/7)+.012*ue*ue,ue*.685,v,.016)),.0011,[3284510,.16],3);let j=o?-.948:-.538,J=o?.896:.826;b([v*.783,J-.065,j],.043,.045,.07,lt,8),d([[v*.786,J-.066,j],[v*.879,J-.049,j+.013],[v*.927,J-.026,j]],.026,ot,7);let q=(Q,ue,Re)=>[v*(.956+.117*K(Q)),J+.06*K(ue)+.006*Q,j+Re-.015*Q];fe([[0,-.079],[.34,-.075],[.53,-.067],[.72,-.052],[.892,-.034],[1,-.014],[1.05,.009],[1,.046]],q,u,28),fe([[1,.046],[.968,.053],[.861,.054],[.815,.046]],q,lt,28),fe([[.837,.047],[.796,.049],[.53,.053],[0,.056]],q,[6583696,1.42],28),d(ke(13,Q=>q(Pt(yt*Q)*1.04,-mt(yt*Q)*1.04,.016)),.004,D,4)}let ne=(...v)=>Ga(h,...v);if(s===2){for(let R of[-1,1]){for(let C of[-1,1]){let P=R*.464+C*.043,j=Le(Xt(P),1.951);b([P,j+.012,1.951],.013,.011,.013,Bt,6)}b([R*.464,Le(.464,1.95)+.004,1.95],.078,.016,.139,f,10);for(let C of[2.045,2.231])b([R*.985,1.398,C],.007,.013,.013,on,6)}for(let R of[-1,1]){h(ke(5,J=>{let q=R*(.45+.083*J),Q=Ge(.813,1.355+.022,J),ue=1.917+.243*J;return[[q-.018,Q,ue-.08],[q-.018,Q,ue+.08],[q+.018,Q,ue+.08],[q+.018,Q,ue-.08],[q-.018,Q,ue-.08]]}),f);let C=.965*R,P=[[C,1.355-.04,1.97],[C,1.355+.072,1.938],[C,1.355+.137,2.343],[C,1.355-.047,2.358],[C,1.355-.093,2.26],[C,1.355-.04,1.97]],j=P.map(([J,q,Q])=>[J+.018*R,q,Q]);h([P,j],m),h([P,P.map(()=>[C,1.355,2.16])],f),h([j,j.map(()=>[C+.018*R,1.355,2.16])],f),h([j.slice(1,3),j.slice(1,3).map(([J,q,Q])=>[J+.005*R,q-.029,Q])],m)}ne(.97,1.355,2.325,.32,.052,f,-.038),ne(.939,1.355+.087,2.329,.052,.009,m,-.038)}else if(s===0&&o){for(let v of[-1,1])h(ke(6,R=>{let C=v*(.682+.081*R),P=.83+.17*R,j=1.884+.173*R;return[[C-v*.05,P,j-.195],[C+v*.078,P,j-.122],[C+v*.078,P,j+.102],[C-v*.05,P,j+.165],[C-v*.05,P,j-.195]]}),u);ne(.855,.972,2.271,.268,.029,u,-.057),ne(.813,1.021,2.281,.056,.009,f,-.057)}else if(s===0){let v=[[0,.706,.789,1.775,.339,.126],[.22,.753,.921,1.937,.226,.069],[.33,.736,1.02,2.008,.172,.05],[.409,.681,1.079,2.032,.144,.045],[.53,.54,1.089,2.042,.12,.038],[.76,.274,1.065,2.085,.115,.029],[1,0,1.048,2.102,.103,.026]];for(let R of[-1,1])h(ke(34,C=>{let[P,j,J,q,Q]=[1,2,3,4,5].map(Re=>Ln(v,Re,C)),ue=zn(.27,.445,C)*yt*.5;return ke(18,Re=>{let me=Pt(xt*Re)*Q*(1-.37*mt(xt*Re));return[R*(P+me*Pt(ue)),j+me*mt(ue)+.025*mt(xt*Re),J+q*mt(xt*Re)]})}),u);for(let R=-8;R<=8;R++){let C=R*.021;h([[-.008,.008].map(P=>[C+P,1.066+C*C*.19,2.219-C*C*.136]),[-.008,.008].map(P=>[C+P,1.08+C*C*.19,2.219-C*C*.136])],[16726045,.26,2.5])}}let ie=(v,R,C,P)=>V(v,C?w:A,R)+(C?1:-1)*P;function _e(v,R,C,P,j,J,q,Q=!0,ue=0,Re=0){let me=[];for(let he=0;he<4;he++)for(let be=0;be<=3;be++){let ze=(he+be/3)*yt*.5,Ye=(he===0||he===3?1:-1)*(C-j)+j*Pt(ze),Oe=(he<2?1:-1)*(P-j)+j*mt(ze);me.push([Ye,Oe])}me.push(me[0]);let we=ke(2,he=>me.map(([be,ze])=>{let Ye=v+be*he*(1+ze*ue),Oe=R+he*(ze+be*Re);return[Ye,Oe,ie(Ye,Oe,Q,J)]}));h(we,q)}function re(v,R,C){h(v.map(([P,j,J])=>ke(28,q=>{let Q=Ge(-J,J,q);return[Q,P,ie(Q,P,R,j)]})),C)}let le=(v,R,C,P=!0)=>[v,R,ie(v,R,P,C)];function de(v,R,C,P,j,J,q,Q=!0,ue=0){let Re=me=>Math.sign(me)*Lt(Xt(me),j);fe(J,(me,we,he)=>{let be=Re(we)*P;return le(v+Re(me)*C*(1+ue*be),R+be,he,Q)},q,24)}function ce(v,R,C,P,j,J,q,Q=!0){for(let ue=0;ue<j;ue++){let Re=R+P*2*((ue+.5)/j-.5);h(ke(6,me=>[[Re+.004,J],[Re,J+.005],[Re-.005,J+.003]].map(([we,he])=>le(v+C*(me*2-1),we,he,Q))),q)}}let W={V:[[[0,1],[.42,0],[1,1]]],M:[[[0,0],[.02,1],[.5,.42],[.98,1],[1,0]]],1:[[[.05,.71],[.47,1],[.47,0]]],2:[[[.02,.918],[.122,1],[.87,1],[.961,.856],[.961,.669],[.081,.166],[.081,0],[.966,0]]],3:[[[0,1],[.84,1],[.978,.856],[.919,.59],[.67,.511],[.943,.409],[.959,.118],[.862,0],[0,0]],[[.224,.511],[.67,.511]]],0:[[[.012,.17],[.012,.833],[.186,1],[.796,1],[.975,.828],[.975,.178],[.804,0],[.174,0],[.012,.17]]]},Te=o?"M20":"V13",Ee=o?.47:.474;for(let v=0;v<3;v++)for(let R of W[Te[v]]){let C=P=>R.map(([j,J])=>le(.504+v*.055+.042*j+.009*J,Ee+.038*(J-.5),P));d(C(.053),.0064,f,4),d(C(.061),.0047,v===0?[15396593,1.11]:on,6)}Oa(h,Y,ie,E,!0,w,[[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],c);for(let v of[-1,1]){d(ke(23,C=>le(v*C*.85,.544+.004*C,.037)),.004,bt,4);let R=v*.681;de(R,.275,.096,.017,.58,[[1.12,.046],[1,.055],[.84,.058],[0,.059]],lt);for(let C=0;C<8;C++){let P=R+.0185*(C-3.5),j=.009-15e-5*(C-3.5)**2;h(ke(2,J=>[le(P-.008,.275+j*(2*J-1),.061),le(P+.008,.275+j*(2*J-1),.061)]),[11802898,.38,-.62])}}re([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,lt),re([[.173,.068,.769],[.156,.07,.759]],!0,ot);let Ne=r?2.409:2.319;for(let v of[-1,1])for(let R=0;R<(r?3:2);R++){let C=v*(.09+R*(r?.139:.216)),P=r?.065:.096;h([[.187,Ne-.063],[P+.013,Ne],[P,Ne-.03],[P,2.174],[.168,2.129],[.187,Ne-.063]].map(([j,J])=>[[C-.009,j,J],[C+.009,j,J]]),D);for(let j of[-1,1]){let J=C+j*.009;h([[[J,.187,Ne-.063],[J,P+.013,Ne],[J,P,Ne-.03]],[[J,.168,2.129],[J,P+.011,2.159],[J,P,2.174]]],f)}}if(r){re([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,f),re([[.117,.211,.904],[.097,.208,.913]],!1,m),re([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,f),re([[.096,.139,.904],[.078,.143,.906]],!0,m);for(let v of[-1,1])h(ke(12,R=>{let C=Ge(-.922,.92,R),P=.958+.043*Lt(R,6);return[[v*.857,.167,C],[v*P,.125,C],[v*P,.072,C],[v*.858,.074,C]]}),f),h(ke(12,R=>{let C=Ge(-.922,.92,R),P=.961+.043*Lt(R,6);return[[v*P,.108,C],[v*P,.079,C]]}),m),h([[[v*.895,.119,-2.242],[v*.924,.226,-2.089],[v*.91,.101,-1.984]],[[v*.88,.12,-2.241],[v*.908,.233,-2.087],[v*.894,.101,-1.988]]],f)}Wa(h,Y,ie,E,A,c,lt);function Le(v,R){let C=Ae(R),P=0;for(;P<7&&v>C[P+1][0];)P++;let[j,J]=C[P],[q,Q]=C[P+1];return Ge(J,Q,wn((v-j)/(q-j)))}let je=[15265791,.29,-1.1],$e=[12509183,.42,-1.13],N=[16748856,.21,-.98],k=[16720148,.28,1.04],ve=[16744800,.21,1.06],Se=o?.234:.508;de(0,.361,.351,.142,Se,[[1.083,.043],[1,.066],[.965,.068]],u,!0,.18),de(0,.361,.351,.142,Se,[[.965,.068],[.849,.057],[.68,.056],[0,.057]],lt,!0,.18),_e(0,.363,.275,.082,.01,.078,bt);for(let v of[-1,1]){let R=v*.139;_e(R,.46,.047,.012,.007,.071,lt),_e(R,.455,.037,.004,.003,.074,[12441317,.5,-.66])}let Ce=o?.403:.431,Ue=.251,Ze=o?.096:.113,Be=o?.27:.663,He=(v,R,C)=>{let P=(2*R-1)*Ze,j=(2*v-1)*Ce*(o?.91-.072*P/Ze:.921*hs(1-.643*(P/Ze)**2));return le(j,Ue+P,C,!1)};de(0,Ue,Ce,Ze,Be,[[1.14,-.011],[1,.087],[.942,.093]],u,!1,o?-.76:.73),de(0,Ue,Ce,Ze,Be,[[.942,.093],[.801,.068],[.754,.067],[0,.067]],bt,!1,o?-.76:.73);for(let v=0;v<6;v++){let R=.21+.122*v;h(ke(10,C=>[He(.094+.812*C,R,.071),He(.094+.812*C,R+.023,.074),He(.094+.812*C,R+.041,.072)]),D)}te((v,R,C)=>He(.081+.838*v,.137+.726*R,.077+C),27,7,[5330787,.41]);let Xe=o?.436:.464;de(0,Xe,.048,.026,o?.625:.95,[[1.23,.001],[1,.018],[.62,.019],[0,.02]],on,!1),de(0,Xe,.038,.02,o?.64:.94,[[1,.021],[0,.021]],f,!1);for(let v of[-1,1])d([le(v*.024,Xe+.009,.025,!1),le(v*.009,Xe-.009,.026,!1),le(0,Xe+.001,.026,!1)],.0044,H,4);let Ie=o?.337:.338;_e(0,Ie,.252,.076,.009,.104,bt,!1);for(let v of[-1,1]){let R=v*.221;h([[[R,Ie-.049,A-.104],[R,Ie+.021,A-.104]],[[R,Ie-.073,A+.012],[R,Ie+.021,A+.012]]],ot)}let We=o?.816:.766;o&&re([[.79,.012,.829],[.816,.023,.832],[.837,.006,.81]],!0,f),_e(0,We,.194,.019,.012,.03,[3607572,.5]);for(let v=-8;v<=8;v++)h([-.011,.011].map(R=>[-.008,.008].map(C=>le(C+v*.021,We+R,.036))),[16724504,.15,2.5]);if(o){de(0,.658,.835,.134,.18,[[1.052,.001],[1,.027],[.93,.028],[0,.027]],bt),de(0,.658,.801,.123,.181,[[1,.028],[.886,.033],[0,.031]],[2626085,.66]),_e(0,.66,.271,.081,.016,.041,f);for(let v=-5;v<=5;v++){let R=v*.042;h([[-.009,.041],[.001,.052],[.013,.044]].map(([C,P])=>[[R+C-.008,.593,w+P],[R+C+.008,.727,w+P]]),D)}}function et(v,R,C,P,j,J,q,Q=!1,ue=0){for(let Re=0;Re<J;Re++){let me=v-C+(Re+.5)*C*2/J,we=C/J,he=(be,ze)=>[-1,1].map(Ye=>le(me+we*be+Ye*ue,R+Ye*P,j+ze,Q));h([he(-.899,0),he(-.24,.004)],q[0]),h([he(-.24,.004),he(.899,0)],q[1])}}for(let v of[-1,1])if(o){let R=(P,j)=>{let J=Ge(-2.096,-1.642,j)+P*.084,q=Ge(.384,.768,P);return Y(v*q,Le(q,J)+.007,J)};y(10,7,R,c);for(let P of[0,1])d(ke(9,j=>R(P,j)),.005,ot),d(ke(11,j=>R(j,P)),.005,ot);let C=v*.566;de(C,.413,.213,.062,.34,[[1.072,.003],[1,.021],[.84,.03],[0,.022]],bt,!1),de(C,.413,.203,.055,.33,[[1,.028],[.815,.032],[.71,.034],[0,.035]],G,!1);for(let P=0;P<2;P++){let j=v*(.472+P*.144);de(j,.415,.068,.045,.526,[[1.07,.031],[1,.041],[.86,.045]],on,!1),de(j,.415,.068,.045,.526,[[.86,.045],[.737,.047],[0,.045]],ot,!1),et(j,.416,.054,.03,.049,9,[P?$e:je,[7114421,.51,-1]],!1,v*.002),_e(j,.416,.032,.012,.011,.056,je,!1)}_e(v*.733,.414,.028,.043,.009,.04,[9382402,.58,-.64],!1),et(v*.733,.415,.024,.038,.046,4,[N,[15820046,.6,-.8]]),de(v*.588,.245,.145,.078,.32,[[1.109,.038],[1,.075],[.721,.061],[0,.06]],bt,!1),de(v*.588,.248,.104,.048,.43,[[1.076,.063],[.91,.082],[0,.08]],on,!1),et(v*.588,.249,.093,.036,.083,14,[[16772240,.3,-1],[12022817,.63,-1]]),_e(v*.588,.249,.063,.017,.01,.089,[16773023,.4,-1.03],!1);for(let P=0;P<3;P++)for(let j=0;j<4;j++){let J=v*(.365+.11*j+.027*(P-1)),q=.591+.066*P,Q=j===3&&P===2,ue=(Re,me,we,he)=>h([-me,me].map(be=>[-Re,Re].map(ze=>le(J+ze+v*be*.41,q+be,we))),he);ue(.055,.033,.037,[2494233,.67]),ue(.051,.03,.041,Q?[10038536,.39]:[7276565,.61]),ue(.047,.025,.046,Q?N:[12125968,.59,.82]),et(J,q,.046,.021,.049,5,Q?[N,[16760143,.32,-1]]:[k,[14161440,.26,.83]],!0,v*.009),ue(.036,.005,.055,Q?[16769400,.31,-1]:ve)}de(v*.608,.378,.131,.04,.43,[[1,.05],[.91,.067],[.732,.057],[0,.054]],f),ce(v*.608,.377,.11,.029,3,.062,G)}else{let R=(q,Q,ue)=>{let Re=wn((q-.375)/.625),me=wn(q/.375),we=Xt(Q*2-1)**6,he=Ge(.361+.249*Re,.744+.055*Re,Q)+.018*(1-me),be=A+pn(0,.351*Re+.043*Q*Re-.066*we*Re*Re),ze=Ge(.378+.021*Q+.034*we,Le(he,be)+.012,me);return[v*he,ze+ue*me,V(he,be,ze)-(.039+ue)*(1-zn(.35,.6,q))]};y(24,12,(q,Q)=>R(q,Q,.003),bt),y(24,10,(q,Q)=>R(.021+.953*q,.032+.936*Q,.008),Gr),h(ke(16,q=>[R(0,q,.003),Jn(R(0,q,.003),[0,-.008,.05])]),ot);for(let q=0;q<=1;q++)h(ke(10,Q=>[R(Q*.58,q,.003),Jn(R(Q*.58,q,.003),[0,-.01,.046])]),u),d(ke(16,Q=>R(Q,q,.008)),.004,u,5);for(let q=0;q<4;q++){let Q=.57+.088*q;h(ke(10,ue=>[R(Q,.117+.757*ue,.012),R(Q+.014,.117+.757*ue,.013)]),D)}d(ke(14,q=>R(.047+.866*q,.069,.013)),.0029,on,4);for(let q of[0,1]){let Q=.477+q*.16,ue=.452+.012*q,Re=q?.061:.052,me=(we,he,be)=>le(v*(Q+Re*we),ue+Re*he,be-.18*Re*he,!1);fe([[1.112,.045],[1.07,.057],[.952,.061]],me,D,20),fe([[.957,.061],[.913,.065],[.817,.063]],me,on,20),fe([[.827,.061],[0,.058]],me,bt,18);for(let we=0;we<14;we++){let he=xt*we/14;h([he,he+.2,he+.403].map(be=>[me(Pt(be)*.81,mt(be)*.81,.065),me(Pt(be)*.5,mt(be)*.5,.068)]),we%2?[7770802,.87,-.78]:[12900321,.7,-.93])}fe([[.629,.07],[.581,.074],[.478,.076]],me,q?$e:on,18),fe([[.503,.076],[.373,.08],[0,.083]],me,q?je:$e,18)}let C=v*.597;de(C,.253,.115,.085,.714,[[1.15,.031],[1,.08],[.861,.069],[0,.068]],ot,!1),et(C,.287,.077,.017,.081,9,[N,[13978640,.42,-.77]]);let P=(q,Q,ue)=>le(C+.042*q,.219+.035*Q,ue,!1);fe([[1.126,.075],[1.037,.087],[.818,.089]],P,G),fe([[.82,.089],[.716,.084],[0,.083]],P,ot),fe([[.69,.085],[.49,.091],[0,.093]],P,je);let j=(q,Q,ue)=>{let Re=.839*q,me=zn(0,.65,q),he=.655+.04*(1-me)+(.041+.067*me-.026*Lt(q,5))*(Q*2-1);return[v*Re,he,ie(Re,he,!0,ue)]};y(26,5,(q,Q)=>j(q,Q,.016),bt),y(26,8,(q,Q)=>j(q*.987,.047+.902*Q,.025),[2166810,.83]);for(let q of[0,1])d(ke(18,Q=>j(Q,q,.019)),.004,lt,4);for(let q=0;q<2;q++){let Q=(ue,Re,me)=>{let we=Ge(.152,.531,ue),he=.648+.046*q-.038*ue+.014*ue*ue;return le(v*we,he+Re*(.008+.006*ue),me)};h(ke(14,ue=>[Q(ue,-1.46,.029),Q(ue,1.46,.029)]),[5244948,.56]);for(let ue=0;ue<11;ue++){let Re=[ue/11,(ue+.913)/11];h(Re.map(me=>[Q(me,-1,.036),Q(me,.2,.04),Q(me,1,.037)]),q?k:[12978698,.24,.92]),h(Re.map(me=>[Q(me,.13,.042),Q(me,.32,.042)]),[16740433,.3,1])}}let J=(q,Q,ue)=>{let Re=.636+.161*q,me=.651+.098*Q+.055*(Re-.636);return le(v*Re,me,ue)};fe([[1.073,.029],[1,.04],[.952,.046]],J,[3671829,.7],32),fe([[.967,.047],[.894,.053],[.841,.051]],J,[9898009,.34,.64],32),fe([[.842,.051],[.707,.054],[.617,.052]],J,[13833496,.18,.84],32),fe([[.63,.052],[.592,.055],[.521,.048],[0,.044]],J,[2297623,.79],32);for(let q=0;q<30;q++){let Q=(ue,Re)=>[0,.476,.92].map(me=>{let we=xt*(q+me)/30;return J(ue*Pt(we),ue*mt(we),Re)});h([Q(.909,.054),Q(.816,.062),Q(.765,.06)],k),h([Q(.756,.06),Q(.665,.055)],ve),h([Q(.595,.057),Q(.535,.055)],[9768215,.17,.81])}de(v*.636,.652,.06,.024,.68,[[1.17,.048],[.91,.061],[0,.057]],D),et(v*.636,.652,.052,.017,.065,7,[N,[11683095,.65,-.77]],!0),de(v*.488,.388,.071,.025,.46,[[1.08,.052],[.94,.064],[0,.057]],D),et(v*.488,.389,.061,.014,.066,9,[[10004673,.88],[15267070,.6]],!0)}for(let v of o?[-.56,.56]:[-.564]){let R=o?.066:.084,C=(P,j,J)=>[v+P*R,.164+j*R,J-j*.009];fe([[1.32,2.193],[1.217,2.285],[.773,2.287],[0,2.284]],C,bt,20),fe([[.85,2.211],[1,2.307],[1.012,2.342]],C,Bt,24),fe([[1,2.339],[1.023,2.355],[1,2.373]],C,o?G:[4608653,.94],24),fe([[1,2.372],[.953,2.381],[.895,2.38],[.851,2.373]],C,on,24),fe([[.86,2.373],[.841,2.344],[.839,2.31],[0,2.303]],C,ot,24);for(let P=0;P<18;P++){let j=P*xt/18;h([j,j+.169].map(J=>[C(.871*Pt(J),.871*mt(J),2.376),C(.79*Pt(J),.79*mt(J),2.373)]),D)}}let Ke=[],X=v=>qa(l,v,n,i);for(let v of[-1,1]){let R=X(v);for(let C of[x,L]){let P=C===x?R:R.clone();P.position.set(v*(C===x?.796:.81),T,C),P.rotation.order="YXZ",a.add(P),Ke.push(P),Xa({surface:y,strip:h,pipe:d,ellipse:b},v,P.position.x,T,C,n,i)}}a.add(_());{let v=a.children.at(-1).geometry,R=v.attributes.position;for(let C=0;C<R.count;C++)R.setZ(C,g(R.getZ(C)));if(c[0]===16738334){let{tint:C,shine:P}=v.attributes;for(let j=0;j<C.count;j++)(P.getY(j)===5||P.getY(j)===6)&&C.setXYZ(j,C.getX(j)*1.21,C.getY(j)*1.13,C.getZ(j))}v.computeVertexNormals();for(let C of Ke)C.position.z=g(C.position.z)}let ye=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||(o?"NP 0020":"NP 0013");for(let v of[!1,!0]){let R=Fi(512,142,(P,j,J)=>{P.fillStyle=v?"#edf0ef":"#ffb72a",P.fillRect(0,0,j,J),P.strokeStyle="#182031",P.lineWidth=3,P.strokeRect(4,4,j-8,J-8),P.fillStyle="#11151c",P.font="bold 125px Arial, sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText(ye,256,79,461);for(let q of[13,499])for(let Q of[14,128])P.fillStyle="#282d36",P.beginPath(),P.arc(q,Q,5,0,xt),P.fill(),P.fillStyle="#bcc1be",P.beginPath(),P.arc(q,Q-1,3,0,xt),P.fill()});R.colorSpace=ln;let C=new St(new cn(.516,.143),new En({map:R}));v?(C.position.set(0,Ie,g(A)-.109),C.rotation.y=yt,C.scale.setScalar(.928)):C.position.set(0,.363,g(w)+.083),a.add(C)}let O=Fi(128,256,(v,R,C)=>{v.filter="blur(7px)",v.fillStyle="#000",v.fillRect(19,22,R-38,C-44)}),Z=new St(new cn(2.98,5.68),new En({transparent:!0,map:O,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Z.scale.y=o?.918:.962,Z.position.y=.013,Z.rotation.x=-yt*.5,Z.renderOrder=-2,a.add(Z);let z=Fi(128,256,(v,R,C)=>{for(let P of[!1,!0]){let j=v.createRadialGradient(64,64,0,64,64,64);for(let[J,q]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])j.addColorStop(J,(P?"rgba(180,218,255,":"rgba(252,18,8,")+q+")");v.fillStyle=j,v.fillRect(0,0,R,C/2),v.translate(0,C/2)}});z.colorSpace=ln;let ge=new En({transparent:!0,blending:hi,map:z,depthWrite:!1,vertexColors:!0}),ee=ge.clone();function pe(v,R,C,P,j,J,q){let Q=new Ft,ue=[],Re=[],me=[];for(let be of[-1,1])for(let ze of[!1,!0]){let Ye=ue.length/3;for(let Oe=0;Oe<4;Oe++){let qe=Oe%2,Je=Oe>>1,ht=be*(ze?.552:.584)+v*(qe-.5)*(ze&&!J?-1:1),ct=R*(Je-.5),vt=0;ze&&J?ct+=2*j+.32:ze&&(ct=ct*.78+(o?.416:.463)-P,vt=g(A)-.058-j),ue.push(ht,ct,vt),Re.push(qe,(ze?0:.5)+Je*.5)}me.push(Ye,Ye+1,Ye+2,Ye+2,Ye+1,Ye+3)}Q.setIndex(me),Q.setAttribute("position",new Mt(ue,3)),Q.setAttribute("uv",new Mt(Re,2));let we=new gn(new Float32Array(16*4).fill(1),4);Q.setAttribute("color",we);let he=new St(Q,C);return he.position.set(0,P,j),he.rotation.x=J,he.renderOrder=q,a.add(he),(be,ze)=>{if(!(we.getW(0)===Math.fround(be)&&we.getW(4)===Math.fround(ze))){for(let Ye=0;Ye<16;Ye++)we.setW(Ye,Ye&4?ze:be);we.needsUpdate=!0}}}let xe=pe(.86,.55,ge,.65,g(w)+.079,0,2),ae=pe(.9,3.7,ee,.017,2.68,-yt/2,1);return a.userData.update=({speed:v=0,brake:R=0,steer:C=0,rain:P=!1,night:j=!0,dt:J=.016,s:q,period:Q=40})=>{l.uniforms.stop.value=R,l.uniforms.dark.value=j?1:0,l.uniforms.wet.value=P?1:0;let ue=(q??0)%Q,Re=ue>Q*.5?ue-Q:ue;l.uniforms.lamp.value.set(-2.15,5.7,Re).normalize().applyQuaternion(a.quaternion),l.uniforms.power.value=j?q===void 0?.55:Math.exp(-Re*Re*.007):0,l.uniforms.progress.value=q??0,xe((j?.57:.16)+R*.65,j?.65:.11),ae(P?(j?.6:.22)+R*.35:(j?.18:.04)+R*.22,P?j?.46:.12:j?.09:.015);for(let me of Ke)me.rotation.x=(me.rotation.x-J*v/(3.6*T))%xt,me.position.z<0&&(me.rotation.y=-.35*C)},a.userData.update({}),a}function eu(n=0,e={}){if(n===5||n===7||n===9)return a2(n,e);if(n===6||n===8)return l2(n,e);let{wrap:t=0,rims:i=0,wing:s=0,kit:r=0}=e||{},o=n===1,a=n===3,l=n===4,c=n===2||a,u=new rn,f=Ba(+t,!a&&s!==1,n),p=[e?.paint??[14942473,2568002,15724524,15907109,2119621][n],1.03,5];p[1]=p[0]===2568002?1.42:n===2?.86:.98;let m=[p[0],p[1],6],g=[1120037,.5],y=[14785094,1.12],d=[1580587,.64],h=[p[0]===14942473?16759617:16071446,.65],b=v=>v-Math.sign(v)*(.125*wn(Xt(v)/.89)+(v>0?.21:.11)*wn((Xt(v)-1.68)/(v>0?.55:.535))),{surface:_,pipe:x,strip:L,ellipse:T,mesh:M}=Vr(f),A=[1055015,1.18,7],w=[7569040,.84],I=[10200758,1.15],E=[5003368,.57],S=[16415007,.33,-.91],U=[14939647,.49,-1.17],V=[16725797,.32,1.01],Y=-1.285,F=1.285,G=.338,D=.375,H=-2.215,K=2.23,te=a?[[H,.811,.709,.674],[-2.073,.877,.773,.734],[-1.37,.893,.808,.792],[-.83,.887,.847,.832],[.2,.891,.857,.856],[1.32,.917,.88,.883],[1.93,.892,.898,.895],[K,.859,.889,.867]]:l?[[H,.812,.485,.482],[-2.04,.896,.549,.578],[-1.63,.937,.664,.708],[-1.282,.948,.755,.8],[-.8,.915,.757,.779],[.12,.894,.775,.759],[.75,.922,.785,.784],[1.23,.963,.829,.848],[1.71,.951,.862,.866],[K,.905,.85,.839]]:c?[[H,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[K,.883,.86,.844]]:[[H,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[K,.873,.857,.803]],fe=v=>Ln(te,1,v),Ae=v=>Ln(te,2,v),oe=v=>Ln(te,3,v);function B(v,R,C){let P=Lt(Xt(v)/.932,c?6:4);return R+zn(-1.73,H,R)*(P*(c?.062:.188)+.024*Lt((C-.39)/.29,2))-zn(1.74,K,R)*(P*(c?.052:.126)+.018*Lt((C-.51)/.38,2))}function se(v,R,C){return[v,R,B(v,C,R)]}function ne(v){let R=fe(v),C=Ae(v),P=oe(v),j=Xt(Xt(v)-F),J=1-zn(.38,.55,j),q=j<=D+1e-7?G+hs(pn(0,D*D-j*j)):.133,Q=P-.05,ue=pn(q,Q-.22),Re=(1-J)*.043;return[[0,C],[R*.36,C-.004],[R*.6,C-.013],[R*.74,C-.021],[R*.85,Ge(P,C,.28)],[R*.92,P],[R*.966,P-.011],[R*.987,P-.027],[R*.996,Q],[R,Ge(Q,ue,.33)],[R,Ge(Q,ue,.75)],[R-.002,ue],[R-Re*.43,Ge(ue,q,.33)],[R-Re,Ge(ue,q,.73)],[R-Re*.7,Ge(ue,q,.84)],[R-.012,Ge(ue,q,.92)],[R-.024,q]]}function ie(v,R,C=.004){let P=ne(R),j=Xt(v),J=0;for(;J<7&&P[J+1][0]<j;)J++;let[q,Q]=P[J],[ue,Re]=P[J+1];return se(v,Ge(Q,Re,wn((j-q)/(ue-q)))+C,R)}Va({id:n,belt:ne,skin:se,strip:L,nose:H,tail:K,front:Y,back:F,arch:D,paint:p,dark:ot});for(let v of[-1,1]){for(let me of[Y,F]){let we=ke(yi,he=>{let be=me-D*Pt(he*yt),ze=G+D*mt(he*yt);return[v*(fe(be)-.024),ze,be]});L([we,we.map(([he,be,ze])=>[v*.69,be,ze])],ot),L([we,we.map(([he,be,ze],Ye)=>[v*(fe(ze)-.003),be+.015*mt(Ye*yt/yi),ze-.015*Pt(Ye*yt/yi)])],p),L([we.map(([he,be,ze])=>[v*.7,be,ze]),we.map(([he,be,ze])=>[v*.7,.136,ze])],bt)}let R=ke(9,me=>{let we=Ge(-.906,.906,me),he=v*(fe(we)-.015);return[[he-v*.03,.205,we],[he+.014*v,.167,we],[he+.033*v,.135,we],[he+.02*v,.108,we],[he-.02*v,.11,we]]});L(R,p),L([R.map(me=>me[3]),R.map(me=>[me[3][0],.098,me[3][2]])],lt);for(let me of[0,9]){let we=R[me];L([we,we.map(([,he,be])=>[v*.817,he,be])],lt)}let C=(me,we,he=0)=>{let be=ne(me).slice(8),ze=0;for(;ze<be.length-2&&we<be[ze+1][1];)ze++;let Ye=be[ze],Oe=be[ze+1];return se(v*(Ge(Ye[0],Oe[0],wn((Ye[1]-we)/pn(1e-4,Ye[1]-Oe[1])))+he),we,me)},P=a?-.801:-.784,j=a?.476:.632;for(let[me,we]of[[P,-.022],[j,.014]])x([C(me,.55,.003),C(me,oe(me)-.054,.003),...ke(7,he=>ie(v*fe(me)*Ge(.994,.886,he),me+we*he))],.0037,ot,4);x([C(P,.55,.003),C(P+.008,.387,.004),C(P+.048,.296,.004),...ke(12,me=>C(Ge(P+.115,j-.155,me),.253,.005)),C(j-.078,.28,.004),C(j-.028,.351,.003),C(j,.55,.003)],.004,ot,4),x(ke(14,me=>C(Ge(-.866,.86,me),.222,.006)),.0035,d,4);let J=C(j-.155,.702,.005);if(T(J,.014,.026,.109,ot),L(ke(8,me=>{let[we,he,be]=Jn(J,[v*(.014+.013*mt(me*yt)),.004,(me-.5)*.18]);return[[we-v*.008,he-.011,be],[we,he-.013,be],[we+v*.008,he+.004,be],[we,he+.015,be],[we-v*.018,he+.016,be]]}),a?lt:m),T(Jn(J,[v*.014,.002,.089]),.008,.012,.012,I,7),v===-1){let me=oe(1.616)-.138;x(ke(21,we=>C(1.616+.081*Pt(xt*we),me+.078*mt(xt*we),.004)),.0035,ot,3)}if(c){let me=(we,he)=>L(ke(14,be=>{let ze=Ge(we,he,be),Ye=.464+.015*ze;return[C(ze,Ye+.023,.003),C(ze,Ye+.017,.012),C(ze,Ye-.012,.014),C(ze,Ye-.017,.002)]}),a?lt:m);me(-.886,.889),me(1.672,2.178),me(-2.166,-1.675)}else{let me=(he,be)=>C(Ge(.624+.072*he,.79+.051*he,be),Ge(.248+.07*be,.453+.024*be,he),.007),we=(he,be)=>Jn(me(be,he),[v*.007,0,0]);_(4,5,we,bt);for(let he=1;he<5;he++)x(ke(4,be=>we(be,he/5)),.0055,Bt,4);x(ke(6,he=>me(he,0)),.009,m),x(ke(6,he=>me(he,1)),.012,m)}for(let me of[-1.823,1.849]){let we=C(me,.442,.004);T(we,.008,.02,.072,ot),T(Jn(we,[v*.005,0,0]),.007,.013,.063,[me<0?14912035:14292250,.63,-.61])}x(ke(12,me=>C(Ge(1.604,2.225,me),.555+.004*mt(yt*me),.002)),.0028,ot,4),x(ke(12,me=>C(Ge(-2.195,-1.67,me),.38+.022*me,.002)),.0028,lt,4),L(ke(10,me=>{let we=Ge(1.668,2.223,me),he=v*(fe(we)-.025);return[se(he,.137,we),se(he-.017*v,.115,we),se(v*.671,.126,we)]}),lt);let q=a?-2.022:l?-2.12:-2.075,Q=(me,we)=>l?.432+.162*we:fe(me)*(.53+.182*we);x(ke(22,me=>{let we=Ge(q,a?-1.066:-.953,me);return ie(v*Q(we,me),we)}),.0035,lt,4),x(ke(14,me=>ie(v*Q(q,0)*me,q-.021*(1-me*me))),.003,lt,4),!a&&!l&&L(ke(19,me=>{let we=Ge(-1.98,-1.014,me),he=v*fe(we)*(.49+.16*me),be=mt(me*yt);return[ie(he,we,.002),ie(he-.017*v,we,.003+.011*be),ie(he-.092*v,we,.002)]}),p);let Re=a?.452:l?.719:.634;if(x(ke(16,me=>ie(v*Re,Ge(a?2.114:1.42,K,me))),.003,ot,4),o)for(let me=0;me<5;me++){let we=(he,be)=>{let ze=-1.61+me*.082+he*.065+be;return se(v*(.212+he*.259),Ae(ze)+.001-.011*he,ze)};_(5,1,(he,be)=>we(he,be*.047),bt),x(ke(5,he=>we(he,.046)),.006,g,4)}if(l){let me=(we,he)=>ie(v*(.493+.239*we+.046*he),-2.013+.306*he+.031*we,.006);for(let we of[0,1])x(ke(6,he=>me(we,he)),.0037,ot,4),x(ke(6,he=>me(he,we)),.0037,ot,4)}}_(1,1,(v,R)=>[Ge(-.754,.754,v),.142,Ge(H+.14,K-.14,R)],bt);let _e=a?[[0,-1.166,.769,.73],[.092,-.963,.966,.691],[.32,-.335,1.395,.641],[.383,-.128,1.442,.639],[.51,.327,1.452,.644],[.775,1.666,1.44,.658],[.802,1.766,1.418,.661],[.884,1.989,1.244,.691],[1,2.222,.882,.807]]:l?[[0,-1.081,.668,.736],[.1,-.831,.859,.659],[.315,-.207,1.13,.596],[.41,.096,1.187,.597],[.518,.463,1.196,.597],[.64,.909,1.136,.634],[.84,1.508,.953,.69],[1,1.928,.812,.739]]:c?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function re(v,R,C,P=0){let j=Ln(_e,1,v),J=Ln(_e,2,v),q=Ln(_e,3,v),Q=wn(R/.76),ue=wn((R-.76)/.24),Re=j+Lt(R,2.5)*(.234-.532*v),me=Ge(Ae(Re),oe(Re),.62)-.016,we=q*Q,he=J-.048*Q*Q;if(R>.76){let be=fe(Re)*.908;we=q+(be-q)*Lt(ue,.74),he=Ge(he,me,ue*ue*.57+ue*.43)}return[C*(we+P*R),he+P*(1-.58*ue),Re]}for(let v of[-1,1]){let R=function(Q,ue,Re,me){for(let we of[!0,!1])_(17,15,(he,be)=>{let ze=he*(we?.75:.728),Ye=he**11,Oe=we?0:.012;return re(Ge(Q+Re*he*he+Oe+.019*Ye,ue+me*he*he-Oe-.022*Ye,be),ze,v,we?.006:.012)},we?ot:A)},C=function(Q,ue,Re){let me=Re?0:.01,we=Re?0:.008;_(25,10,(he,be)=>{let ze=.8+we,Ye=.985-we,Oe=Q+me+(Q<.33?.073*Lt(1-be,3):.007*(1-be)),qe=ue-me-(ue>.65?.087*Lt(1-be,2):.005*be),Je=Ge(Oe,qe,he),ht=Ge(ze,Ye,be);return ht+=Lt(1-he,11)*.015*(.58-be)+Lt(he,11)*.023*(.46-be),re(Je,ht,v,Re?.006:.013)},Re?bt:A)};Ha(L,re,v,p),R(.022,c?.331:.33,.02,-.005),R(a?.814:l?.537:c?.647:.55,a?.964:.948,a?.001:.033,a?-.01:-.05),C(.084,.795,!0),C(.084,.56,!1),C(.56,.795,!1);for(let Q of a?[.845,.869,.893,.917,.94]:[.62,.653,.686,.719,.752,.785,.818,.851])x(ke(7,ue=>re(Q+(a?0:.023)*ue*ue,ue*.666,v,.015)),95e-5,[1382426,.2],3);x(ke(23,Q=>re(Ge(.085,.792,Q),.99,v,.005)),.008,lt),x(ke(15,Q=>re(Ge(.075,.324,Q),.764,v,.004)),.008,p),x(ke(27,Q=>re(Ge(.074,a?.807:.752,Q),.772,v,.009)),.007,ot,4),x(ke(21,Q=>re(Ge(.11,.776,Q),.981,v,.011)),.0036,a?Bt:w,4),x(ke(7,Q=>re(.562-.007*Q,.807+Q*.166,v,.012)),.007,d,4);let P=Q=>re(.066+.032*Q+.018*Q*Q,.046+.606*Q,v,.021);x(ke(9,P),.0065,lt,4),x([re(.056,.56,v,.016),re(.069,.503,v,.026),P(.46)],.009,ot,5);let j=re(.161,.951,v,.011),J=a?.974:l?.863:.929;T(j,.034,.058,.081,ot,9),x([j,[v*.891,J-.056,-.573],[v*.95,J-.031,-.568]],.026,lt,6);let q=(Q,ue)=>L(Q.map(([Re,me])=>ke(28,we=>{let he=Pt(xt*we),be=mt(xt*we);return[v*(.989+.138*Re*he),J+.067*Re*be+.011*he,me-.019*he]})),ue);q([[0,-.676],[.32,-.673],[.51,-.667],[.73,-.653],[.879,-.633],[.957,-.614],[1,-.592],[1,-.56]],o?g:m),q([[1,-.561],[.979,-.544],[.846,-.539],[.804,-.554]],ot),q([[.826,-.551],[.59,-.546],[0,-.543]],[6913426,1.36])}let le=v=>re(.902-.02*v,v*.683,1,.026);x(ke(9,le),.007,lt,4),x([re(.922,.026,1,.025),re(.911,.188,1,.032),le(.599)],.011,ot,4);let de=c?lt:m,ce=(...v)=>Ga(L,...v);if(s===2){let v=a?1.645:1.355;for(let R of[-1,1]){L(ke(5,J=>{let q=R*(.45+.083*J),Q=Ge(a?1.378:.813,v+.022,J),ue=(a?1.667:1.917)+(a?.437:.243)*J;return[[q-.018,Q,ue-.08],[q-.018,Q,ue+.08],[q+.018,Q,ue+.08],[q+.018,Q,ue-.08],[q-.018,Q,ue-.08]]}),g);let C=.965*R,P=[[C,v-.04,1.97],[C,v+.072,1.938],[C,v+.137,2.343],[C,v-.047,2.358],[C,v-.093,2.26],[C,v-.04,1.97]],j=P.map(([J,q,Q])=>[J+.018*R,q,Q]);L([P,j],h),L([P,P.map(()=>[C,v,2.16])],g),L([j,j.map(()=>[C+.018*R,v,2.16])],g),L([j.slice(1,3),j.slice(1,3).map(([J,q,Q])=>[J+.005*R,q-.029,Q])],h)}ce(.97,v,2.325,.32,.052,g,-.038),ce(.939,v+.087,2.329,.052,.009,h,-.038)}else if(s===0&&a){ce(.739,1.405,2.044,.43,.005,m,-.024),ce(.73,1.392,2.06,.15,.008,g,-.024);for(let v of[-1,1])L([[[v*.72,1.426,1.61],[v*.72,1.426,2.007],[v*.72,1.266,1.814]],[[v*.68,1.426,1.61],[v*.68,1.426,2.007],[v*.68,1.266,1.814]]],m)}else if(s===0&&l){for(let v of[-1,1])L(ke(12,R=>{let C=v*(.589+.149*R),P=.828+.007*R;return[[C,P-.03,1.993],[C,P+.047,2.027],[C,P+.079,2.16],[C,P-.007,2.146]]}),m);ce(.856,.854,2.279,.224,.057,m,-.055),ce(.851,.907,2.298,.101,.016,g,-.055)}else if(s===0&&o){for(let v of[-1,1])L(ke(9,R=>{let C=v*Ge(.57,.782,R),P=.85+R*.295,j=1.928+.128*R;return[[C-.038,P,j-.095],[C-.021,P,j+.122],[C+.021,P,j+.122],[C+.038,P,j-.095],[C-.038,P,j-.095]]}),g);ce(.868,1.103,2.228,.234,.047,g,-.082),ce(.824,1.176,2.243,.075,.021,m,-.082)}else if(s===0&&c){for(let v of[-1,1])L(ke(4,R=>{let C=v*Ge(.63,.69,R),P=.86+R*.222,j=1.96+.13*R;return[[C-.035,P,j-.156],[C-.024,P,j+.103],[C+.024,P,j+.103],[C+.035,P,j-.156],[C-.035,P,j-.156]]}),de);ce(.86,1.06,2.2,.261,.016,de)}else if(s===0){let v=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let R of[-1,1]){let C=ke(34,P=>{let[j,J,q,Q,ue]=[1,2,3,4,5].map(me=>Ln(v,me,P)),Re=zn(.25,.45,P)*yt*.5;return ke(18,me=>{let we=Pt(xt*me)*ue*(1-.28*mt(xt*me));return[R*(j+we*Pt(Re)),J+we*mt(Re)+.015*mt(xt*me),q+Q*mt(xt*me)]})});L(C,de)}}let W=(v,R,C,P)=>B(v,C?K:H,R)+(C?1:-1)*P;function Te(v,R,C,P,j,J,q,Q=!0,ue=0,Re=0){let me=[];for(let he=0;he<4;he++)for(let be=0;be<=3;be++){let ze=(he+be/3)*yt*.5,Ye=(he===0||he===3?1:-1)*(C-j)+j*Pt(ze),Oe=(he<2?1:-1)*(P-j)+j*mt(ze);me.push([Ye,Oe])}me.push(me[0]);let we=ke(2,he=>me.map(([be,ze])=>{let Ye=v+be*he*(1+ze*ue),Oe=R+he*(ze+be*Re);return[Ye,Oe,W(Ye,Oe,Q,J)]}));L(we,q)}function Ee(v,R,C,P,j,J,q,Q,ue=!0,Re=0,me=0){let we=(he,be)=>{let ze=[],Ye=pn(.002,j-he),Oe=(qe,Je)=>{let ht=v+qe*(1+Re*Je),ct=R+Je+me*qe;ze.push([ht,ct,W(ht,ct,ue,be)])};for(let qe=0;qe<4;qe++){let Je=(qe===0||qe===3?1:-1)*(C-j),ht=(qe<2?1:-1)*(P-j);for(let ct=0;ct<=3;ct++){let vt=(qe+ct/3)*yt/2;Oe(Je+Ye*Pt(vt),ht+Ye*mt(vt))}if(!(qe%2)){let ct=Math.ceil(C/.075);for(let vt=1;vt<ct;vt++)Oe(Je*(1-vt*2/ct),ht+Ye*(qe?-1:1))}}return ze.push(ze[0]),ze};L([we(0,J-.014),we(q*.26,J),we(q,J+.003)],Q),L([we(q,J+.003),we(q+.003,J-.009)],ot)}function Ne(v,R,C,P,j,J,q=!0,Q=0){let ue=(Re,me)=>{let we=C+P*me+Q*(Re-(v+R)/2);return[Re,we,W(Re,we,q,j)]};L(ke(Math.ceil(Xt(R-v)/.056),Re=>{let me=Ge(v,R,Re);return[ue(me,-1),ue(me,1)]}),J)}function Le(v,R,C,P,j,J,q=!0){let Q=(ue,Re,me)=>[v+ue,R+Re,W(v+ue,R+Re,q,j+me)];L([-P,P].map(ue=>[Q(-C,ue,0),Q(0,ue,.003),Q(C,ue,0)]),J)}function je(v,R,C,P,j,J=16){L(P.map(([q,Q])=>ke(J,ue=>{let Re=v+q*Pt(xt*ue),me=R+q*mt(xt*ue);return[Re,me,W(Re,me,C,Q)]})),j)}function $e(v,R,C,P,j,J){let q=[3160393,.54];for(let Q of[-1,1]){let ue=P*1.12;for(let Re=-Math.floor((C+ue)/J);Re<=(C+ue)/J;Re++){let me=Re*J,we=pn(-C,me-ue),he=Ji(C,me+ue);if(he-we<.003)continue;let be=ze=>{let Ye=v+ze,Oe=R+(ze-me)/1.12*Q,qe=W(Ye,Oe,!1,j+.001*Q);return[[Ye,Oe-.0029,qe],[Ye,Oe+.0029,qe]]};L([be(we),be(he)],Q===1?E:q)}}}function N(v,R,C){L(v.map(([P,j,J])=>ke(28,q=>{let Q=Ge(-J,J,q);return[Q,P,W(Q,P,R,j)]})),C)}Oa(L,se,W,fe,!0,K,[[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],p);for(let v of[-1,1]){Ee(v*.652,.265,.114,.022,.017,.063,.007,d),Te(v*.652,.265,.102,.014,.01,.061,[9375770,.56,-.77]);for(let R=-4;R<=4;R++)Le(v*.652+.019*R,.265,.003,.011,.064,[16400954,.48,-.83])}let k=r?.238:.211;N([[k+.024,.043,.773],[k,.071,.79],[.152,.08,.773],[.102,.071,.751],[.094,-.095,.703]],!0,g);for(let v of[-1,1]){let R=r?.158:.094;for(let C=0;C<3;C++){let P=v*(.073+.133*C),j=K+R-.021*C,J=[[P,k-.014,j-.054],[P,k-.027,j],[P,.081,j+.025],[P,.09,j-.254],[P,k-.014,j-.054]],q=J.map(([Q,ue,Re])=>[Q+v*.017,ue,Re]);L([J,q],Bt);for(let Q of[J,q])L([Q,Q.map(()=>Q[0])],lt)}}if(r){N([[.135,.077,.84],[.118,.208,.901],[.073,.198,.912],[.074,-.064,.904]],!1,g),N([[.117,.211,.904],[.097,.208,.913]],!1,h),N([[.206,.053,.827],[.173,.113,.868],[.075,.139,.902],[.082,-.061,.905]],!0,g),N([[.096,.139,.904],[.078,.143,.906]],!0,h);for(let v of[-1,1]){L(ke(12,R=>{let C=Ge(-.922,.92,R),P=.958+.043*Lt(R,6);return[[v*.857,.167,C],[v*P,.125,C],[v*P,.072,C],[v*.858,.074,C]]}),g),L(ke(12,R=>{let C=Ge(-.922,.92,R),P=.961+.043*Lt(R,6);return[[v*P,.108,C],[v*P,.079,C]]}),h),L([[[v*.895,.119,-2.242],[v*.924,.226,-2.089],[v*.91,.101,-1.984]],[[v*.88,.12,-2.241],[v*.908,.233,-2.087],[v*.894,.101,-1.988]]],g);for(let R=0;R<3;R++){let C=v*(.083+R*.143);L([[[C,.178,2.342],[C,.059,2.416],[C,.063,2.127]],[[C+.022,.178,2.342],[C+.022,.059,2.416],[C+.022,.063,2.127]]],d)}}}Wa(L,se,W,fe,H,p,lt);let ve=a?.464:l?.437:o?.476:.457,Se=l?.098:.119,Ce=l?.244:.261;Te(0,Ce,ve,Se,.046,.064,bt,!1,-.52),Ee(0,Ce,ve+.018,Se+.012,.047,.083,.021,o?g:m,!1,-.52);for(let v=-3;v<=3;v++)Ne(-ve+.057,ve-.057,Ce+Se*v*.228,.004,.068,Bt,!1);$e(0,Ce,ve-.06,Se-.014,.076,a?.048:.041);let Ue=a?.272:l?.242:.293,Ze=a?.377:.449,Be=Ze*.278;Te(0,Ue,Ze*.5+.017,Be*.5+.015,.012,.099,ot,!1),Ee(0,Ue,Ze*.5+.014,Be*.5+.011,.009,.102,.006,Bt,!1);for(let v of[-1,1])Le(v*.139,Ue,.019,.072,.087,lt,!1);Te(0,.361,.374,.153,.044,.059,[p[0]===14942473?6883599:3487811,.44],!0,.29),Te(0,.361,.347,.137,.042,.066,lt,!0,.24),Te(0,.363,.276,.084,.008,.076,bt),Ee(0,.361,.36,.144,.042,.068,.017,d,!0,.24),Ee(0,.363,.277,.087,.014,.079,.008,w);for(let v of[-1,1]){Te(v*.142,.474,.051,.014,.008,.075,bt),Ne(v*.142-.034,v*.142+.034,.471,.004,.077,[16773070,.37,-.7]);let R=a?.451:c?.325:.292,P=ie(v*(a?.452:.634),K),j=a?[[R-.055,.565],[R-.008,.587],[R,.699],[R,.814]]:[[R-.055,.565],[R-.008,.587],[R,.699],[R+.008,.764],[R+.086,.796],[.568,.812],[.613,.826]];l||x([...j.map(([J,q])=>[v*J,q,W(J,q,!0,.006)]),P],.003,ot,4)}Te(0,.811,.153,.019,.015,.009,ot),Te(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let v of[-1,1])x(ke(10,R=>{let C=v*Ge(.496,.858,R),P=.553-.006*R;return[C,P,W(C,P,!0,.029)]}),.0028,ot,4);let He=a?.399:l?.815:c?.271:.238;x(ke(22,v=>{let R=Ge(-He,He,v);return[R,.566,W(R,.566,!0,.021)]}),.004,ot,4);let Xe=(v,R,C,P)=>{let j=(v?K:H)+(v?C:-C),J=[[0,-.77],[-1,.517],[-.905,.65],[.905,.65],[1,.517],[0,-.77]],q=(Q,ue)=>J.map(([Re,me])=>[P*Re*Q,R+P*me*Q,j+ue*(v?1:-1)]);L([q(1,-.012),q(1,0),q(.824,.003)],on),L([q(.837,.003),q(.002,.004)],d),L([q(.57,.005),q(.28,.007)],o?h:I)};Xe(!1,l?.431:a?.546:c?.556:.454,a?.057:c?.052:.023,l?.041:.049),l||Xe(!0,.709,.021,.051);function Ie(v,R,C,P){let j={T:["0979","3930"],K:["0009","0379","3470"],R:["00096978756404","3470"],S:["79190806156473716000"],0:["010819697871601001"],1:["173930"],2:["081969787654130170"],3:["096978716000","2474"],4:["290474","5950"],6:["79190801106071736404"]},J=.0046;for(let q=0;q<v.length;q++){let Q=v[q],ue=R+J*(q*10-5*v.length+1);for(let Re of j[Q]){let me=[];for(let we=0;we<Re.length;we+=2){let he=ue+J*(+Re[we]+.146*Re[we+1]),be=C+J*(Re[we+1]-4.5);me.push([he,be,W(he,be,!0,P)])}x(me,.0046,Q==="S"?h:on,5)}}}let We=["T24","T24S","R32","K16","S30"][n];if(l?Ie(We,0,.665,.074):Ie(We,.588,.437,.063),l){Te(0,.663,.829,.09,.032,.026,bt),Te(0,.66,.812,.066,.024,.033,[6294292,.59]);for(let v of[.637,.674])Te(0,v,.785,.011,.008,.045,[16721430,.46,1.17]);Te(0,.667,.161,.042,.011,.06,lt);for(let v=-16;v<=16;v++)Xt(v)<4||Le(v*.046,.656,.004,.04,.047,[14957087,.42,.61])}if(a){Te(0,.541,.371,.105,.023,.016,bt,!1),$e(0,.541,.328,.088,.021,.04);for(let v of[.484,.53,.576])Te(0,v,.35,.006,.003,.024,Bt,!1);Te(0,.798,.277,.025,.009,.024,g),Te(0,.809,.141,.011,.009,.036,[16586782,.38,1.19])}else if(c){Te(0,.556,.307,.079,.027,.013,bt,!1,.38),Ee(0,.556,.322,.092,.034,.031,.013,lt,!1,.38),$e(0,.556,.295,.068,.024,.037);for(let v of[.531,.584])Ne(-.296,.296,v,.006,.031,Bt,!1)}for(let v of[-1,1]){let R=v*(l?.597:.638),C=l?.224:.268;Te(R,C,.115,.072,.026,.061,bt,!1,-.36),Ee(R,C,.128,.084,.032,.079,.012,o||l?d:m,!1,-.36);for(let q=-1;q<=1;q++)Ne(R-.093,R+.093,C-.019+q*.021,.005,.071,Bt,!1);Ne(R-.082,R+.082,C+.039,.014,.071,S,!1);for(let q=-3;q<=3;q++)Le(R+q*.02,C+.039,.003,.014,.073,[16764514,.43,-.97],!1);let P=a?.55:l?.389:c?.56:.455;if(l){let q=-v*.085;Te(v*.555,P,.225,.055,.016,.028,bt,!1,0,q),Te(v*.56,P,.207,.035,.011,.035,Gr,!1,0,q),Ee(v*.555,P,.234,.061,.02,.036,.011,Bt,!1,0,q);for(let Q=-2;Q<=2;Q++){let ue=v*(.558+Q*.075),Re=P-.0065*Q;Te(ue,Re,.034,.019,.009,.044,[6198715,.91,-.91],!1,0,q),Te(ue,Re,.029,.009,.005,.047,U,!1,0,q)}}else if(a){Ee(v*.589,P,.223,.117,.023,.027,.016,ot,!1),Te(v*.589,P,.205,.102,.015,.019,on,!1),Te(v*.548,P,.146,.082,.012,.028,[9676468,.66,-.83],!1),Te(v*.548,P,.122,.061,.036,.033,U,!1),Te(v*.742,P,.041,.082,.01,.028,S,!1);for(let Q=-6;Q<=6;Q++)Le(v*(.548+.021*Q),P,.003,.077,.035,[11979743,.47,-.88],!1);for(let Q=-2;Q<=2;Q++)Ne(v*.742-.036,v*.742+.036,P+Q*.028,.004,.033,[16764529,.52,-.95],!1);let q=v*.343;je(q,.256,!1,[[.097,.073],[.096,.104],[.087,.109]],d,22),je(q,.256,!1,[[.087,.109],[.077,.116],[.071,.114]],on,22),je(q,.256,!1,[[.072,.114],[.051,.118],[0,.122]],[16757548,.67,-1.06],22);for(let Q=-2;Q<=2;Q++)Le(q+Q*.023,.256,.004,.071-.006*Q*Q,.124,lt,!1);Ne(q-.068,q+.068,.256,.004,.125,lt,!1)}else{let q=v*(c?.564:.539),Q=v*(c?.056:.086),ue=c?.089:.078,Re=c?.244:.224;Ee(q,P,Re+.008,ue+.007,c?.028:.073,.029,.012,o?lt:Bt,!1,.26,Q),Te(q,P,Re,ue,c?.023:.071,.018,ot,!1,.26,Q),Te(q,P,Re-.011,ue-.01,c?.018:.063,.022,Gr,!1,.26,Q),o&&Ne(q-.176,q+.176,P-.044,.008,.055,[9622783,.48,-1.1],!1,Q);for(let me=0;me<(c?2:3);me++){let we=v*(c?.431+.152*me:.426+.111*me),he=P+Q*(we-q)+(o?.009:0),be=(c?.066:me===1?.052:.047)*(o?.92:1),ze=(Ye,Oe)=>je(we,he,!1,Ye.map(([qe,Je])=>[be*qe,Je]),Oe,16);ze([[1.05,.022],[1,.035],[.876,.041]],on),ze([[.886,.041],[.756,.032],[.536,.032]],[3888491,1.11]),ze([[.692,.032],[.647,.042],[.57,.049]],[10473192,.53,-.98]),ze([[.579,.049],[.327,.054],[0,.056]],U);for(let Ye=0;Ye<7;Ye++){let Oe=xt*Ye/7;Le(we+.806*be*Pt(Oe),he+.806*be*mt(Oe),.002,.004,.042,I,!1)}}if(c){let me=v*.739;Te(me,P+.013,.047,.057,.013,.033,S,!1);for(let we=-2;we<=2;we++)Le(me+we*.016,P+.013,.003,.052,.034,[16763501,.4,-.92],!1)}}let j=v*.59,J=.665;if(a){Ee(v*.665,J,.185,.176,.028,.033,.014,ot),Te(v*.665,J,.173,.169,.022,.02,bt),Te(v*.665,J+.001,.159,.153,.015,.026,[7343379,.63]);for(let q=0;q<3;q++){Te(v*.663,.579+.092*q,.142,.037,.009,.031,q===2?[16023585,.41,-.89]:[16524321,.51,1.02]),Te(v*.663,.571+.092*q,.131,.006,.003,.038,q===2?[16764529,.41,-1]:[16740708,.38,.96]);let Q=q===2?[11951385,.51,-.91]:[11999506,.45,.91];for(let ue=-5;ue<=5;ue++)Le(v*.663+ue*.025,.579+.092*q,.004,.032,.04,Q)}}else if(l)for(let q=0;q<3;q++)Te(v*(.611+.067*q),J,.016,.054,.01,.053,[16725787,.45,.94]);else if(c){Ee(j,J,.25,.119,.028,.032,.013,ot),Te(j,J,.241,.109,.021,.015,bt),Te(j,J,.228,.098,.016,.022,[6623774,.41]);for(let q=0;q<3;q++){Te(v*(.494+.12*q),J,.051,.079,.014,.033,[15931167,.34,.91]),Te(v*(.494+.12*q),J,.025,.066,.013,.039,[16538679,.12,.94]);for(let Q=-3;Q<=3;Q++)Ne(v*(.494+.12*q)-.046,v*(.494+.12*q)+.046,J+Q*.018,.003,.043,Q===0?V:[14361626,.48,.76])}Te(v*.401,J,.027,.079,.015,.035,on)}else{Ee(j,J,.274,.116,.106,.032,.012,d,!0,.015,-v*.031),Te(j,J,.266,.108,.102,.013,bt,!0,.015,-v*.031),Te(j,J,.258,.099,.095,.022,[3215642,.64],!0,.015,-v*.031);for(let q=0;q<4;q++){let Q=o||q===1||q===2,ue=v*[.389,.514,.67,.791][q],Re=J+.006*(1-q),me=q===1||q===2?.079:.051,we=(he,be)=>L(he.map(([ze,Ye])=>ke(20,Oe=>{let qe=ue+me*ze*Pt(xt*Oe),Je=Re+me*ze*mt(xt*Oe);return[qe,Je,W(qe,Je,!0,.026+Ye)]})),be);we([[1.045,0],[1,.006],[.952,.011]],ot),we([[1.015,.004],[.985,.011],[.935,.014]],w);for(let he=0;he<12;he++){let be=xt*he/12,ze=me*.872,Ye=ue+ze*Pt(be),Oe=Re+ze*mt(be);Le(Ye,Oe,.003,.004,.051,Q?[16755317,.32,1.08]:q?S:on)}Q?(we([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),we([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),o?(we([[.767,.026],[.682,.029]],[16741690,.1,.93]),we([[.686,.029],[.442,.025],[0,.023]],[4589581,.26,.65])):(we([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),we([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),we([[.23,.031],[0,.032]],[16745057,.1,1]))):(we([[.962,.01],[.74,.021],[.59,.024]],[q?7418161:6580344,.78]),we([[.61,.023],[0,.025]],[q?10105632:2962503,.55]))}}}let et=l?[-.625,.625]:o?[-.625]:a?[-.598]:[-.656,-.515];for(let v of et){let R=o?.091:a?.064:l?.077:.061,C=K+(r?.188:.142),P=(j,J)=>L(j.map(([q,Q])=>ke(22,ue=>{let Re=.163+q*R*mt(xt*ue);return[v+q*R*Pt(xt*ue)*(l?1.31:1),Re,C+Q+.157*(Re-.163)]})),J);P([[1.13,-.135],[1.12,-.076],[.993,-.073]],d),P([[1,-.086],[1,-.022],[1.022,-.009]],o?[3762599,1.42]:Bt),P([[1.023,-.011],[1.013,-.003],[.95,0],[.853,-.003],[.825,-.009]],on),P([[.831,-.009],[.821,-.022],[.818,-.047]],ot),P([[.83,-.045],[.79,-.087],[0,-.087]],bt)}let Ke=[],X=v=>qa(f,v,n,i);for(let v of[-1,1]){let R=X(v);for(let C of[Y,F]){let P=C===Y?R:R.clone();P.position.set(v*(C===Y?.796:.81),G,C),P.rotation.order="YXZ",u.add(P),Ke.push(P),Xa({surface:_,strip:L,pipe:x,ellipse:T},v,P.position.x,G,C,n,i)}}if(u.add(M()),a){let v=u.children.at(-1).geometry,R=v.attributes.position;for(let C=0;C<R.count;C++)R.setZ(C,b(R.getZ(C)));v.computeVertexNormals();for(let C of Ke)C.position.z=b(C.position.z)}let ye=String(e?.plate||"").toUpperCase().replace(/[^0-9A-Z ]/g,"").trim().slice(0,8)||["NP 0024","NP 0025","NP 0032","NP 0016","NP 0030"][n];for(let v of[!0,!1]){let R=Fi(512,142,(P,j,J)=>{P.fillStyle=v?"#f9ae19":"#f5f4ef",P.fillRect(0,0,j,J),P.fillStyle="#121317",P.font="bold 122px Arial, sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText(ye,256,79,469);for(let q of[11,501])for(let Q of[12,130])P.beginPath(),P.arc(q,Q,4,0,xt),P.fill()});R.colorSpace=ln;let C=new St(new cn(v?.516:Ze,v?.143:Be),new En({map:R}));v?C.position.set(0,.363,K+.084-(a?.335:0)):(C.rotation.y=yt,C.position.set(0,Ue,H-.109+(a?.235:0))),u.add(C)}let O=Fi(128,256,(v,R,C)=>{v.filter="blur(7px)",v.fillStyle="#000",v.fillRect(19,22,R-38,C-44)}),Z=new St(new cn(2.98,5.68),new En({transparent:!0,map:O,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));a&&(Z.scale.y=.88),Z.position.y=.013,Z.rotation.x=-yt*.5,Z.renderOrder=-2,u.add(Z);let z=Fi(128,256,(v,R,C)=>{for(let P of[!1,!0]){let j=v.createRadialGradient(64,64,0,64,64,64);for(let[J,q]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])j.addColorStop(J,(P?"rgba(180,218,255,":"rgba(252,18,8,")+q+")");v.fillStyle=j,v.fillRect(0,0,R,C/2),v.translate(0,C/2)}});z.colorSpace=ln;let ge=new En({transparent:!0,blending:hi,map:z,depthWrite:!1,vertexColors:!0}),ee=ge.clone();function pe(v,R,C,P,j,J,q){let Q=new Ft,ue=[],Re=[],me=[];for(let be of[-1,1])for(let ze of[!1,!0]){let Ye=ue.length/3;for(let Oe=0;Oe<4;Oe++){let qe=Oe%2,Je=Oe>>1,ht=be*(ze?.539:.584)+v*(qe-.5)*(ze&&!J?-1:1),ct=R*(Je-.5),vt=0;ze&&J?ct+=2*j+.32:ze?(ct=ct*.78+(l?.389:c?.56:.455)-P,vt=H-.042-j+(a?.235:0)):a&&(vt=-.335),ue.push(ht,ct,vt),Re.push(qe,(ze?0:.5)+Je*.5)}me.push(Ye,Ye+1,Ye+2,Ye+2,Ye+1,Ye+3)}Q.setIndex(me),Q.setAttribute("position",new Mt(ue,3)),Q.setAttribute("uv",new Mt(Re,2));let we=new gn(new Float32Array(16*4).fill(1),4);Q.setAttribute("color",we);let he=new St(Q,C);return he.position.set(0,P,j),he.rotation.x=J,he.renderOrder=q,u.add(he),(be,ze)=>{if(!(we.getW(0)===Math.fround(be)&&we.getW(4)===Math.fround(ze))){for(let Ye=0;Ye<16;Ye++)we.setW(Ye,Ye&4?ze:be);we.needsUpdate=!0}}}let xe=pe(.86,.55,ge,.665,K+.079,0,2),ae=pe(.9,3.7,ee,.017,2.68,-yt/2,1);return u.userData.update=({speed:v=0,brake:R=0,steer:C=0,rain:P=!1,night:j=!0,dt:J=.016,s:q,period:Q=40,sky:ue=null,beam:Re=0})=>{f.uniforms.outdoors.value=ue?1:0,f.uniforms.horizon.value=ue,f.uniforms.trailing.value=Re,f.uniforms.stop.value=R,f.uniforms.dark.value=j?1:0,f.uniforms.wet.value=P?1:0;let me=(q??0)%Q,we=me>Q*.5?me-Q:me;f.uniforms.lamp.value.set(-2.15,5.7,we).normalize().applyQuaternion(u.quaternion),f.uniforms.power.value=j?q===void 0?.55:Math.exp(-we*we*.007):0,f.uniforms.progress.value=q??0,xe((j?.57:.16)+R*.65,j?.65:.11),ae(P?(j?.6:.22)+R*.35:(j?.18:.04)+R*.22,P?j?.46:.12:j?.09:.015);for(let he of Ke)he.rotation.x=(he.rotation.x-J*v/(3.6*G))%xt,he.position.z<0&&(he.rotation.y=-.35*C)},u.userData.update({}),u}var{PI:Qy,sin:Is,cos:f2,max:Bn,min:jn,round:ko,abs:it,sqrt:Ls,atan2:e_}=Math,Yd=Qy*2,Zd=.14,Ya=(n,e)=>n-e*Math.floor(n/e),Un=n=>jn(1,Bn(0,n));function t_(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var uc;function c2(n){let{width:e,height:t}=n;return{w:e,h:t,data:n.getContext("2d").getImageData(0,0,e,t).data}}function n_(n,e,t){let i=eu(n,e),s=[];return i.updateMatrixWorld(!0),i.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry,a=r.material,l=o.attributes;if(!l.position||!o.index)return;!uc&&a.uniforms?.env?.value?.image&&(uc=c2(a.uniforms.env.value.image));let c=a.map?.image?c2(a.map.image):null;if(!c&&!l.tint)return;let u=l.position.clone().applyMatrix4(r.matrixWorld).array,f=l.normal?.clone().applyNormalMatrix(new zt().getNormalMatrix(r.matrixWorld)).array,p=o.index.array,m=l.tint&&it(r.position.x)>.48&&it(r.position.z)>.75&&r.position.y>.23?r.position.toArray():null;m&&r.position.x<0&&r.position.z<0&&(t[3]=[r.position.x-.122,r.position.y,r.position.z]),s.push({pos:u,normal:f,index:p,tex:c,wheel:m,wrap:a.uniforms?.wrap?.value||0,wing:a.uniforms?.wingShade?.value||0,uv:l.uv?.array,tint:l.tint?.array,shine:l.shine?.array})}),s}var sr=null;function i_(n,e){if(!sr||sr.face.length<n||sr.xyz.length<e){let t=Bn(n,sr?.face.length||0);sr={face:new Int32Array(t),depth:new Float32Array(t),s:new Float32Array(t),t:new Float32Array(t),xyz:new Float32Array(Bn(e,sr?.xyz.length||0))}}return sr.face.fill(0,0,n),sr.depth.fill(-100,0,n),sr}function s_(n,e,t,i,s,r,o,a,l,c,u,f){let{pos:p,index:m}=n,{xyz:g,face:y,depth:d,s:h,t:b}=e;if(n.wheel){let[_,x,L]=n.wheel,T=.41*s,M=u+s*(o*_-r*L),A=f+s*(a*(r*_+o*L)-l*x);if(M<-T||M>t+T||A<-T||A>i+T)return}for(let _=0;_<p.length;_+=3){let x=p[_],L=p[_+1],T=p[_+2],M=r*x+o*T;g[_]=u+s*(o*x-r*T),g[_+1]=f+s*(a*M-l*L),g[_+2]=l*M+a*L}for(let _=0;_<m.length;_+=3){let x=m[_]*3,L=m[_+1]*3,T=m[_+2]*3,M=g[x],A=g[x+1],w=g[x+2],I=g[L],E=g[L+1],S=g[T],U=g[T+1],V=Bn(0,Math.ceil(jn(M,I,S))),Y=jn(t-1,Math.floor(Bn(M,I,S)));if(V>Y)continue;let F=Bn(0,Math.ceil(jn(A,E,U))),G=jn(i-1,Math.floor(Bn(A,E,U)));if(F>G)continue;let D=(I-M)*(U-A)-(E-A)*(S-M);if(it(D)<1e-5)continue;let H=1/D,K=(U-A)*H,te=(M-S)*H,fe=(A-E)*H,Ae=(I-M)*H,oe=g[L+2]-w,B=g[T+2]-w;for(let se=F;se<=G;se++){let ne=K*(V-M)+te*(se-A),ie=fe*(V-M)+Ae*(se-A),_e=se*t+V;for(let re=V;re<=Y;re++,_e++,ne+=K,ie+=fe){if(ne<-1e-5||ie<-1e-5||ne+ie>1.00001)continue;let le=w+ne*oe+ie*B;le<=d[_e]||(d[_e]=le,y[_e]=c+_,h[_e]=ne,b[_e]=ie)}}}}function r_(n,e,t,i,s,r,o,a){let l=e.id;i=.82+(i-.82)*e.roofScale,o*=e.roofScale;let c=l===3||l===9,u=l===8,f=u?1.01:c?1.87:l===5?1.77:1.44;s+=u?.31:c?.1:0;let p=it(r)<5e-4?100:((r<0?-.782:.782)-t)/r,m=it(a)<5e-4?100:((a<0?-.965:f)-s)/a,g=Bn(.005,jn(p,m)),y=p<m,d=i+g*o,h=y?s+a*g:it(t+r*g),b=y?jn(1.231,.834+(h+.84)*.65,.824+(f-h)*.59):1.219-.045*h-.49*Un((h-.49)/.21),_=y?.84+.025*h:a<0?.852:.884,x=Un(jn(b-d,d-_)*30);y&&(x*=Un((it(h-(l===7?.136:.335)-.12*(1.2-d))-.038)*35));let L=.038+x*(.15+.085*Un((d-.84)*2.4))+.06*Un(1-it(d-_+.018)*35),T=0,M=(.802-i)/o;if(M>0&&M<g){let I=s+M*a;I<-.394&&(g=M,L=.116-.055*Un(1-it(I+.713)*27)),I>.76&&(g=M,L=.059)}for(let I=0;I<4;I++){let E=I>1,S=E?.088:.119,U=E?.104:.278,V=E?.136:.246,Y=(t-(I%2?.356:-.356))/V,F=(i-(E?1.119:.781))/U,G=(s-(E?.348:.286+.26*(i-.81)))/S,D=r/V,H=o/U,K=(a-(E?0:.26*o))/S,te=D*D+H*H+K*K,fe=Y*D+F*H+G*K,Ae=fe*fe-te*(Y*Y+F*F+G*G-1);if(Ae<=0)continue;let oe=(-fe-Ls(Ae))/te;if(oe<=.001||oe>=g)continue;g=oe;let B=Y+D*oe,se=F+H*oe,ne=G+K*oe,ie=1-Un(-(B*D+se*H+ne*K)/Ls(te));L=.056+.105*Bn(0,-.35*B+.84*se+.34*ne)+.102*ie*ie+.053*Un((it(B)-.55)*3.5),T=.15*Un(1-it(it(B)-(E?.72:.61)+.075*se)*16)}let A=(-.271-s-.415*(i-.834))/(a+.415*o);if(A>0&&A<g){let I=t+A*r-.356,E=(i+A*o-.834)*1.082,S=Ls(I*I+E*E);(it(S-.154)<.019||S<.054||S<.15&&jn(it(E+.042-.22*it(I)),Bn(E,it(I)))<.014)&&(g=A,T=0,L=.038+.16*Un((S-.151)*44)+(S>.066&&S<.148?.084:0))}let w=(-.2-s)/a;if(w>0&&w<g){let I=it(t+w*r),E=i+w*o-1.148;(I<.11&&it(E)<.035||I<.011&&E>.02)&&(L=a<0&&I<.1&&it(E)<.027?.17:.035,T=0)}n[0]=L*.84+T,n[1]=L*1.12+T*.36,n[2]=L*1.43+T*.16}var Xd=n=>n>.78?199+57*(n-.78)/(n-.556):255*n;function o_(n,e,t,i,s,r,o,a,l,c,u,f,p){let m=p?4.9:7.7,g=l?.126:0,y=s*a*m+(p?p[0]:0),d=o*m+(p?p[1]:0),h=r*a*m+(p?p[2]:0),b=uc.w,_=uc.h,x=b*4,L=l?1.015:.91,T=[0,0,0],{face:M,s:A,t:w}=t,I=uc.data;for(let E=0;E<i;E++){let S=M[E];if(!S)continue;let U=e[(S>>>24)-1],V=S&16777215,Y=U.index,F=Y[V],G=Y[V+1],D=Y[V+2],H=A[E],K=w[E],te=1-H-K,fe=E*4;if(U.tex){let xe=U.uv,ae=U.tex,v=Un(te*xe[F*2]+H*xe[G*2]+K*xe[D*2]),R=1-Un(te*xe[F*2+1]+H*xe[G*2+1]+K*xe[D*2+1]),C=4*(ko(R*(ae.h-1))*ae.w+ko(v*(ae.w-1)));n[fe]=ae.data[C],n[fe+1]=ae.data[C+1],n[fe+2]=ae.data[C+2],n[fe+3]=255;continue}let Ae=F*3,oe=G*3,B=D*3,se=U.normal,ne=U.tint,ie=U.shine,_e=te*ne[Ae]+H*ne[oe]+K*ne[B],re=te*ne[Ae+1]+H*ne[oe+1]+K*ne[B+1],le=te*ne[Ae+2]+H*ne[oe+2]+K*ne[B+2],de=ie[F*2],ce=ie[F*2+1];if(ce!==0&&ce<3){if(ce>0&&ce<2||ce<0&&le>_e){let ae=(ce<0?2:0)+(U.pos[F*3]>0?1:0),v=c[ae];v.x+=E%u,v.y+=Math.floor(E/u),v.area++}let xe=ce<0?-ce*(l?.975:1.12):ce<2?ce*(l?1:1.12):.25;n[fe]=255*_e*xe,n[fe+1]=255*re*xe,n[fe+2]=255*le*xe,n[fe+3]=255;continue}let W=te*se[Ae]+H*se[oe]+K*se[B],Te=te*se[Ae+1]+H*se[oe+1]+K*se[B+1],Ee=te*se[Ae+2]+H*se[oe+2]+K*se[B+2],Ne=te*U.pos[Ae]+H*U.pos[oe]+K*U.pos[B],Le=te*U.pos[Ae+1]+H*U.pos[oe+1]+K*U.pos[B+1],je=te*U.pos[Ae+2]+H*U.pos[oe+2]+K*U.pos[B+2],$e=y-Ne,N=d-Le,k=h-je,ve=1/Ls($e*$e+N*N+k*k);$e*=ve,N*=ve,k*=ve;let Se=W*$e+Te*N+Ee*k,Ce=(Se<0?-1:1)/Ls(W*W+Te*Te+Ee*Ee+1e-10);W*=Ce,Te*=Ce,Ee*=Ce,Se=Un(Se*Ce);let Ue=1-Se,Ze=.055+.82*Ue*Ue*Ue*Ue*Ue,Be=2*W*Se-$e,He=2*Te*Se-N,Xe=2*Ee*Se-k,Ie=it(Ne),We=ce>4.49&&ce<6.51,et=1;if(We){if(ce>4.5&&ce<5.5){if(U.wrap===1){let ae=jn(it(Ie-.16)-.115,it(Ie-.312)-.012),v=Un(.5-ae*(l?130:65));_e+=(.986-_e)*v,re+=(.99-re)*v,le+=(1-le)*v,de+=(.68-de)*v}else if(U.wrap===2){if(je<-.916?Le>.438&&Ie<.715:je>1.07?Le>.536&&Ie<.805:Le>.786&&Ie<.777){let ae=l?.017*Is((Ie+Le-je*.75)*215)*Is((Ie+Le+je)*133):0;_e=.06+ae,re=.075+ae,le=.098+ae,de=.69}}else if(U.wrap===3){let ae=0;if(Le<.83&&Ie>.79){let v=je+.96-Le*1.22,R=Un((je+.59)/1.52),C=it(.195+.42*R*R*(3-2*R)-Le);C<.163&&je<1.28&&je>-.94&&(ae=1),C<.092&&je<1.32&&je>-.94&&(ae=2),(it(v-.49)<.21||it(v-.82)<.045)&&(ae=3),it(v-.16)<.064&&(ae=2)}if(je>1.69&&Le<.81){let v=Ie-.205-.44*Le;it(v)<.145&&(ae=1),it(v)<.119&&(ae=3),it(v-.203)<.034&&(ae=2)}if(je<-.94&&Ie<.75&&Le>.35){let v=Ie+.198*je;it(v)<.075&&(ae=2),it(v-.15)<.042&&(ae=3)}ae===1&&(_e=.05,re=.06,le=.1),ae===2&&(_e=.99,re=.99,le=.99),ae===3&&(_e=1,re=.27,le=.035)}else if(U.wrap>=4){let ae=te*U.pos[Ae]+H*U.pos[oe]+K*U.pos[B],v=Ie,R=Le,C=je,P=0,j=v>.79&&R<.824&&it(C)<1.78;if(U.wrap===4){let J=ae-.315;if((it(J)<.154||it(J+.211)<.021)&&(P=1),j){let q=R-.422-.112*C+.057*Is(3.8*C);it(q)<.187&&it(C)<1.28&&(it(q)>.168||Ya(Math.floor((q+.168)/.112)+Math.floor((C-.38*R)/.135),2)<1)&&(P=1),it(q+.24)<.025&&(P=1)}else C>1.68&&R<.84&&ae<-.12&&Ya(Math.floor(ae/.093)+Math.floor(R/.093),2)<1&&R>.255&&R<.81&&(P=1)}else if(U.wrap===5){if(j){let J=C-1.82*R,q=R-.432-.127*C;it(q)<.155&&(P=2),it(q+.192)<.013&&(P=3);let Q=Ya(J+.14,.372);it(q+.069*Is(13*J))<.278&&Q<.095&&(P=3),it(q)<.3&&Q>.154&&Q<.176&&(P=4)}else if(v<.773){let J=C>1.87||C<-1.97?R:C*.78,q=Ya(ae+.38*J,.38);q<.139&&(P=2),q<.061&&(P=3),q>.194&&q<.212&&(P=4)}}else if(U.wrap===6)if(j){let J=R-.287-.534*it(C+.25);J<.034&&it(C)<1.13&&R>.237+.084*C&&(P=1),(it(J)<.071||it(J-.145)<.017)&&(P=5),it(J+.079)<.012&&(P=6)}else{let J=v-.265-.524*it(R-.61);(R>.81||it(C)<1.78)&&(J=v-.382-.14*(it(C)-1.36)),J>.03&&J<.17&&(P=1),(it(J)<.052||it(J-.16)<.014)&&(P=5),it(J+.058)<.01&&(P=6)}else if(U.wrap===7){let J=j?C:ae,q=R-.363-.092*Is(J*5.3+.3)-.043*Is(J*8.6)-(j?.104*C:0);if(R<.81&&(j||it(C)>1.88)&&(q<.107&&(P=2),q<.023&&(P=7),(it(q+.049)<.025||it(q-.126)<.022)&&(P=3),q<-.128&&(P=2)),v<.768&&R>.61&&it(C)<1.9){let Q=ae+.26+.156*Is(C*3.61);it(Q)<.092&&(P=2),it(Q-.093)<.043&&(P=7),it(Q+.14)<.019&&(P=3)}}else if(U.wrap===8){let J=ae+.319;if(it(J)<.113&&(P=6),(it(J+.175)<.033||it(J-.156)<.014)&&(P=5),j&&it(C)<1.55){let q=R-.414-.156*C,Q=C-1.29*R+.362;it(q)<.149&&(P=8),(it(q)<.078||it(Q)<.106)&&(P=6),(it(q-.149)<.021||it(Q+.24)<.044||it(Q-.204)<.025)&&(P=5)}}else if(U.wrap===9){if(j){let J=jn(1,Bn(0,(C+.49)*.71)),q=1.13*(R-.558-.168*J*J*(3-2*J));q+=.16*Bn(0,it(C)-1.09),q<.137&&q>-.141&&(P=8),q<.119&&q>.013&&(P=5),q<.004&&q>-.118&&(P=9),it(q-.14)<.016&&(P=6)}else if(v<.78||C>1.78){let J=ae-.366;if(it(J)<.13&&(P=8),J>.005&&J<.116&&(P=9),J<-.004&&J>-.114&&(P=5),it(J+.155)<.017&&(P=6),C>1.78&&ae<-.28&&R<.54){let q=R-.236-.14*v;it(q)<.112&&(P=9),q>.015&&q<.112&&(P=5),it(q-.151)<.016&&(P=6)}}}else if(U.wrap===10){if(j){let J=C+.77,q=R-.245-.088*J-.113*J*J,Q=R-.641+.095*J-.092*J*J;q<.113&&q>-.094*J&&(P=10),q<.112&&q>.111-.109*J&&(P=11),it(q-.177)<.016&&C>-.76&&(P=10),Q<.008&&Q>-.174+.101*J&&C>-1.46&&(P=11),Q<-.041&&Q>-.145+.097*J&&C>-1.49&&(P=10)}else if(v<.802||it(C)>1.78){let J=v-.281-.17*it(C-.53)-.12*(.62-R);if(J>-.153&&J<.046&&v<.795&&(P=10),J>-.068&&J<.076&&v<.795&&(P=11),it(J+.201)<.016&&(P=11),C>1.78&&R<.73){let q=R-.159-.36*v;it(q)<.097&&v>.155&&(P=10),it(q-.035)<.03&&v>.26&&(P=11)}}}else if(U.wrap===11)if(j){let J=C-1.27*R,q=C+.732*R;J>-.681&&q<1.47&&(P=12),J>-.97&&J<-.728&&(P=13),J>-.565&&J<-.462&&(P=3),q>.77&&q<1.1&&(P=13),R<.225&&C<.93&&(P=13)}else{let J=ae+.197*C-.26;J<-.195&&J>-.535&&(P=12),J>-.121&&J<.111&&(P=13),it(J+.61)<.025&&(P=13),C>1.82&&ae>.093&&ae-.64*R>.09&&(P=12),C>1.82&&ae-.64*R>.26&&(P=13),C<-1.82&&ae<-.31&&ae+.71*R<-.07&&(P=13)}else if(U.wrap===12){let J=j?C:ae,q=j?R-.414-.21*C:R-.354+.093*ae,Q=J-.77*q;!j&&it(C)<1.87&&(q=ae+.139+.172*C,Q=C-.77*q),it(q)<.196&&(P=15,Ya(Math.floor((q+.195)/.13)+Math.floor(Q/.151),2)<1&&(P=14)),it(q-.233)<.017&&(P=16),it(q+.229)<.015&&(P=14)}else if(U.wrap===13)if(j){let J=C-1.26*R,q=C+.82*R;(J<-.76&&q>-1.32||J>-.39&&J<-.095||J>.012&&J<.121)&&(P=1),(J<-.97&&J>-1.16||J>-.71&&J<-.612)&&(P=3),q>.12&&q<.385&&(P=3),(q>.23&&q<.34||R<.197)&&(P=1)}else{let J=ae+.14-.16*C;if(C>1.69&&(J=ae-.136-.53*(.92-R)),(it(J)<.193||it(J+.337)<.054)&&(P=1),(it(J+.063)<.054||it(J-.256)<.024)&&(P=3),C>1.86&&ae<-.285&&R<.58){let q=Ya(ae+.67*R,.249);q>.094&&(P=1),q<.034&&(P=3)}}P===1&&(_e=.038,re=.046,le=.073),P===2&&(_e=.023,re=.107,le=.212),P===3&&(_e=.99,re=.999,le=1),P===4&&(_e=.55,re=.93,le=.984),P===5&&(_e=1,re=.69,le=.147),P===6&&(_e=1,re=.932,le=.786),P===7&&(_e=.02,re=.665,le=.764),P===8&&(_e=.272,re=.018,le=.063),P===9&&(_e=1,re=.316,le=.047),P===10&&(_e=.009,re=.876,le=.849),P===11&&(_e=.786,re=.891,le=.972),P===12&&(_e=.037,re=.175,le=.764),P===13&&(_e=.989,re=.056,le=.101),P===14&&(_e=1,re=.182,le=.521),P===15&&(_e=.123,re=.059,le=.273),P===16&&(_e=1,re=.632,le=.319)}}let xe=U.wing*Un((je-1.52)/.31)*Un((2.21-je)/.29)*Un((1.06-Le)/.15);et=(.72+.28*Un((Le-.1)/.46)-.37*xe)*(.79+.21*Un((Le-.12)/.56))}let Ke=.5+.5*Te,X=Bn(0,-.312*W+.843*Te-.437*Ee),ye=Bn(0,.509*W+.546*Te+.666*Ee),O=Bn(0,-.72*W+.375*Te+.586*Ee),Z=(.18+.45*Ke+.31*X+.2*ye+.16*O)*L,z=We?Z*(.7+.36*Ls(Se))*et+.115*X*Ke:Z*(.89+.1*X),ge=_e*z,ee=re*z,pe=le*z;if(de>.015||ce===7){let xe=Be+Ne*g,ae=He+(Le-.75)*g,v=Xe+je*g,R=(e_(v,xe)/Yd+.5)*b,C=Un(.47-.45*ae/Ls(xe*xe+ae*ae+v*v))*(_-1),P=R|0,j=C|0,J=4*(j*b+P%b),q=4*(j*b+(P+1)%b),Q=I[J],ue=I[J+1],Re=I[J+2];if(l){let qe=R-P,Je=C-j,ht=(1-qe)*(1-Je),ct=qe*(1-Je),vt=(1-qe)*Je,kt=qe*Je;Q=Q*ht+I[q]*ct+I[J+x]*vt+I[q+x]*kt,ue=ue*ht+I[q+1]*ct+I[J+x+1]*vt+I[q+x+1]*kt,Re=Re*ht+I[q+2]*ct+I[J+x+2]*vt+I[q+x+2]*kt}Q*=Q/65025,ue*=ue/65025,Re*=Re/65025;let me=.509*Be+.546*He+.666*Xe,we=-.312*Be+.843*He-.437*Xe,he=-.72*Be+.375*He+.586*Xe,be=me>.88?.7*me**82+.71*me**540:0,ze=(we>.89?.39*we**96+.7*we**350:0)+(he>.81?.21*he**45+.84*he**410:0),Ye=de*de,Oe=Ke*Ke;if(ce>6.9&&ce<7.1){r_(T,f,Ne,Le,je,-s*a,-o,-r*a);let qe=(1-.55*Ze)*(l?.94:.68),Je=(.18+.42*Ze)*(l?1:.78),ht=.36+Oe;ge=T[0]*qe+Je*Q+.21*(be+.72*ze)+.032*ht,ee=T[1]*qe+Je*ue+.21*(.93*be+.88*ze)+.056*ht,pe=T[2]*qe+Je*Re+.21*(.87*be+ze)+.083*ht}else{let qe=jn(1.1,de)*(l?.95:.8),Je=qe*(.078+.19*Ye+.58*Ze),ht=qe*(.19+.46*Ye),ct=qe*Ue*Ue*Ue;if(ge+=Q*Je+ht*(be+.72*ze)+.06*ct,ee+=ue*Je+ht*(.93*be+.88*ze)+.08*ct,pe+=Re*Je+ht*(.87*be+ze)+.121*ct,We){let vt=.19*jn(1,de);ge+=_e*Q*vt+.026*Oe,ee+=re*ue*vt+.034*Oe,pe+=le*Re*vt+.045*Oe}}}n[fe]=Xd(ge),n[fe+1]=Xd(ee),n[fe+2]=Xd(pe),n[fe+3]=255}}function a_(n,e,t,i,s){let{parts:r,studio:o}=n,a=Is(e),l=f2(e),c=Is(o?t===3?.068:Zd:.177),u=Ls(1-c*c),f=i/5.5,p=i*.5,m=s*.75,g=null;if(t>=2){g=n.anchors[t];let[L,T,M]=g;f=t===3?jn(i/1.55,s/1.15):jn(i/2.4,s/1.47),p=i*.5-f*(l*L-a*M),m=s*.5-f*(c*(a*L+l*M)-u*T)}let y=i_(i*s,n.vertexCount);for(let L=0;L<r.length;L++)s_(r[L],y,i,s,f,a,l,c,u,L+1<<24,p,m);let d=t_(i,s),h=d.getContext("2d"),b=h.createImageData(i,s),_=Array.from({length:4},(L,T)=>({x:0,y:0,area:0,front:T>=2}));o_(b.data,r,y,i*s,a,l,c,u,o,_,i,n,g),d.lights=_.filter(L=>L.area>f*.08);for(let L of d.lights)L.x=L.x/L.area-p,L.y=L.y/L.area-m;h.putImageData(b,0,0),h.save(),h.globalCompositeOperation="destination-over",h.translate(p,m),h.scale(f,f*c),h.rotate(e);let x=h.createRadialGradient(0,0,.59,0,0,1.2);if(x.addColorStop(0,"#020309fa"),x.addColorStop(.5,"#030409c9"),x.addColorStop(1,"#02030a00"),h.scale(1.14,2.27),h.fillStyle=x,h.fillRect(-1.25,-1.25,2.5,2.5),h.restore(),o){h.save(),h.globalCompositeOperation="destination-over";for(let{wheel:L}of r)if(L){let[T,,M]=L;h.save(),h.translate(p+f*(l*T-a*M),m+f*c*(a*T+l*M)),h.scale(f*.28,f*.083);let A=h.createRadialGradient(0,0,.18,0,0,1);A.addColorStop(0,"#000108f0"),A.addColorStop(1,"#01010600"),h.fillStyle=A,h.fillRect(-1,-1,2,2),h.restore()}h.restore(),h.save(),h.globalCompositeOperation="lighter";for(let L of d.lights){h.save(),h.translate(p+L.x,m+L.y),h.scale(f*.4,f*.24);let T=h.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,L.front?"#a7d5ff4f":"#ff2e183d"),T.addColorStop(.4,L.front?"#82baff17":"#ff160813"),T.addColorStop(1,"#0000"),h.globalAlpha=it(l)*Un(L.area/(f*f*.008)),h.fillStyle=T,h.fillRect(-1,-1,2,2),h.restore()}h.restore()}return d}var dc=class{constructor(e,t,i=!1,s=1){if(this.id=e,this.studio=i,this.frames=new Map,this.small=s===0||(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2,this.anchors=[null,null,[-.55,.54,-2.2],[-.91,.34,-1.285],[-.59,.69,2.22]],this.parts=n_(e,t,this.anchors),this.vertexCount=Bn(...this.parts.map(f=>f.pos.length)),this.roofScale=.5/([1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37][e]-.82),!i)return;let r=0,o=0,a=Is(Zd),l=f2(Zd),c=[0,0,0,0],u=[0,0,0,0];for(let{pos:f,shine:p,tint:m}of this.parts)for(let g=0,y=0;g<f.length;g+=3,y+=2){let d=f[g],h=f[g+1],b=f[g+2],_=Ls(d*d+b*b);if(r=Bn(r,_),o=Bn(o,l*h+a*_),p&&d<-.28&&d>-.85&&h>.32){let x=p[y+1],L=b<-1.5&&x<0&&m[g+2]>=m[g]?c:b>1.5&&x>0&&x<2?u:null;L&&(L[0]+=d,L[1]+=h,L[2]+=b,L[3]++)}}for(let[f,p]of[[2,c],[4,u]])p[3]&&(this.anchors[f]=[p[0]/p[3],p[1]/p[3],p[2]/p[3]]);this.radius=r,this.top=o}scale(e,t,i){return e?jn(.448*t/this.radius,.535*i/this.top,.375*i):jn(.286*t/this.radius,.37*i/this.top,.242*i)}dispose(){for(let e of this.frames.values())e.width=0;this.frames.clear()}image(e,t=0,i=1120,s=630,r=!1){let{small:o,studio:a}=this,l=a?t>=2?720:360:48,c=(ko(e*l/Yd)%l+l)%l,u=this.frames,f,p;if(t>=2){let d=jn(1.32,Ls((r?o?91e3:148e3:o?392e3:816e3)/(i*s)));f=Bn(1,ko(i*d)),p=Bn(1,ko(s*d))}else f=a?jn(r?o?448:576:o?912:t?1400:1170,Bn(480,ko(this.scale(t,i,s)*5.5*1.48))):o?316:404,p=ko(f*.54);let m=a?t+":"+f+":"+p+":"+c:c,g=u.get(m);if(g)u.delete(m);else{if(u.size>=(a?o?2:3:o?8:12)){let y=u.keys().next().value;u.get(y).width=0,u.delete(y)}g=a_(this,c*Yd/l,t,f,p)}return u.set(m,g),g}};var{floor:p2,round:Za,PI:m2,cos:Hr,sin:$n,abs:pc,atan2:nu,exp:iu,min:Ds,max:us}=Math,Wr=(n,e,t)=>n+(e-n)*t,No=(n,e,t)=>Ds(t,us(e,n));function l_(n){let e=n.points,t=0;for(let i=0;i<e.length;i++){let s=e[us(0,i-1)],r=e[Ds(i+1,e.length-1)],o=nu(r.x-s.x,s.z-r.z);t+=nu($n(o-t),Hr(o-t)),e[i].dir=t}}function rr(n,e,t=0,i=0){let s=No(p2(e*.5),0,n.points.length-2),r=e*.5-s,o=n.points[s],a=n.points[s+1],l=Wr(o.dir,a.dir,r);return{s:e,x:Wr(o.x,a.x,r)+Hr(l)*t,y:Wr(o.y,a.y,r)+i,z:Wr(o.z,a.z,r)+$n(l)*t,d:l,w:Wr(o.w,a.w,r),k:o.k}}var Jd={};function su(n){if(!Jd[n]){let e=new Image;e.src=ART[n],Jd[n]=e}return Jd[n]}var c_=(...n)=>Promise.all(n.map(e=>su(e).decode().catch(()=>null))),h2=n=>"sky"+(n.day?n.rain?3:2:n.route===1||n.route===4?1:0);function g2(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}var jd=[];function f_(n){if(jd[+n])return jd[+n];let e=su("trees"),t=g2(720,720),i=t.getContext("2d");if(!e.naturalWidth)return null;i.drawImage(e,0,0,720,720);let s=i.getImageData(0,0,720,720),r=s.data;for(let o=0;o<r.length;o+=4){let a=No((r[o+3]-116)/60,0,1)*No((154-Ds(r[o],r[o+2]))/28,0,1);r[o+3]=Za(255*a)}return i.putImageData(s,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=n?"#34314d33":"#051525c8",i.fillRect(0,0,720,720),jd[+n]=t}function u2(n,e,t,i,s,r,o=!1,a=!1){let l=e.image(r),c=s*5.5/l.width;if(n.drawImage(l,t-l.width*.5*c,i-l.height*.75*c,l.width*c,l.height*c),a||o){n.save(),n.globalCompositeOperation="lighter";for(let u of l.lights)n.globalAlpha=u.front?a?.54:0:o?.95:.39,Ja(n,t+u.x*c,i+u.y*c,s*(u.front?.66:o?.61:.47),u.front?"172,219,255":"255,36,14");n.restore()}}function Ja(n,e,t,i,s){if(i<=0||e+i<0||e-i>n.canvas.width||t+i<0||t-i>n.canvas.height)return;let r=n.createRadialGradient(e,t,0,e,t,i);for(let[o,a]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(o,"rgba("+s+","+a+")");n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}var tu;function d2(n,e,t,i,s,r=!1){if(!(i<1||s<1||!Number.isFinite(i+s+e+t))){if(!tu){tu=[];for(let o=0;o<2;o++){let c=g2(92,160),u=c.getContext("2d"),f=u.createImageData(92,160),p=f.data,m=61,g=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296;for(let y=0;y<160;y++){let d=y/160,h=1-g()*2,b=g()*.7;for(let _=0;_<92;_++){let x=(y*92+_)*4,L=(_/92-.5)*2+h*.051+(g()-.5)*.082,T=L/(.3+d),M=.15+b+g()*1.55,A=$n(d*m2)**1.4*(iu(-pc(T)*6)*.61+iu(-T*T*6)*.21);p[x]=255,p[x+1]=o?33:172,p[x+2]=o?17:74,p[x+3]=Ds(255,238*M*A)}}u.putImageData(f,0,0),tu.push(c)}}n.drawImage(tu[+r],e-i/2,t,i,s)}}var ru=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,i=1){clearTimeout(this.refine),this.quality=i;let s=Ds(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][i]/e/t));this.canvas.width=Za(e*s),this.canvas.height=Za(t*s),this.w=e,this.h=t}clear(){clearTimeout(this.refine),this.lastView=null,this.canvas.style.display="none",this.scene=null,this.track=null;for(let e of[this.cart,this.own,this.other])e?.dispose();this.cart=this.own=this.other=this.rival=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e,t={}){this.clear(),this.scene="garage",this.parked={id:e,look:t},this.canvas.style.display="block",this.cart=new dc(e,t,!0,this.quality)}showroom(e,t=0,i=0,s=!1,r=900){let o=this.ctx,a=o.canvas.width,l=o.canvas.height,c=this.cart;if(!c||!a||!l)return;let u=this.lastView!==null&&performance.now()-this.lastView<115;if(clearTimeout(this.refine),t===5){o.clearRect(0,0,a,l),Bd(o,a,l,this.parked.id,this.parked.look,{speed:0,steer:0,rpm:r,gear:0},!0,e,i,!0);return}let f=p=>{let m=c.image(e,t,a,l,p);if(o.clearRect(0,0,a,l),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality=p?"low":"high",t>=2)o.drawImage(m,0,0,a,l);else{let g=(t?.5:.64)*a,y=(t?.68:.65)*l,d=5.5*c.scale(t,a,l),h=d*m.height/m.width,b=()=>o.drawImage(m,g-d*.5,y-h*.75,d,h);o.save(),o.translate(0,y*2),o.scale(1,-1),o.globalAlpha=.15,b(),o.restore();let _=o.createLinearGradient(0,y,0,y+l*.25);_.addColorStop(0,"#000"),_.addColorStop(1,"#0000"),o.save(),o.globalCompositeOperation="destination-in",o.fillStyle=_,o.fillRect(0,0,a,l),o.restore(),b()}o.restore()};f(u),this.lastView=performance.now(),u&&(this.refine=setTimeout(()=>{c===this.cart&&f(!1)},130))}setup(e,t,i){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,l_(e);let s=["trees",h2(t),"terrain0"],r=(o,a)=>new dc(o,a,!1,this.quality);this.own=r(t.car,t.look),(i?i.bot:t.ai)&&(this.rival=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1,this.other=r(this.rival,t.rivalLook)),this.files=c_(...s)}async texturesReady(){await this.files,this.trees=f_(this.op.day),this.road=this.ctx.createPattern(su("terrain0"),"repeat")}race(e,t,i,s,r=0){let{p:o,bot:a}=e,l=i===1||i===3,c=i===2,u=l?0:No((r-1)*.5,0,1),f=a&&!l?No(1-o.s/16,0,1):0,p=f*f*(3-2*f)*No(2.8-this.w/this.h,.3,1.3),m=o.s-(l?-.78:c?10:7.05)-u*1.7,g=rr(this.track,m,o.x*(l?1:.92)-u*2.67+p,l?1.34:(c?3.32:2.42)+u),y=rr(this.track,o.s+10,o.x*.86+o.yaw*4+p,l?.54:c?-.7:-.14);if(i===3){let _=(o.steer||0)*Ds(1,o.speed/115);g.x+=Hr(g.d)*.29,g.z+=$n(g.d)*.29,g.y-=.15,y.x+=Hr(y.d)*(.29+_*.34),y.z+=$n(y.d)*(.29+_*.34),y.y-=.6}let d=[{...o,hide:l,model:this.own}];a&&d.push({...a,model:this.other});let h=this.canvas.width,b=this.canvas.height;if(this.render(g,y,d,h,b,1,i===3?.963-61e-5*o.speed:l?.87:1.09-o.speed*75e-5,i===3),i===3&&this.op.rain&&e2(this.ctx,h,b,o,e.time-r,this.op.day,!0),i===3&&Bd(this.ctx,h,b,this.op.car,this.op.look,o,this.op.day),s){let _=this.ctx,x=Ds(.234*h,.475*b),L=x/4.18;_.save(),_.translate((h+x)*.5,.034*b),_.scale(-1,1),_.beginPath(),_.rect(0,0,x,L),_.clip(),this.render(rr(this.track,o.s,o.x,1.49),rr(this.track,o.s-18,o.x,.92),d.slice(1),x,L,-1,1.55),_.restore()}}film(e){let t={...e,car:0,ai:1,rival:1};return this.setup(wr(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(i,s,r)=>{let o=r*r*(3-2*r),a=138+79*r,l=-1.51,c=a-2.1+3.3*o,u=1.57,f=[a+8,-3.5+6.9*o,1.15],p=[a,0,.72],m=1.31,g=-1;i==="launch"?(a=us(0,r-.25)**2*31,c=a*.78,f=[-6.5,-3+1.45*o,.84+o],p=[a,-.4,.76],g=1,m=1.08):i==="sweep"?(c=null,l=-1+2*$n(r*m2),f=[a-15+6*o,3-3*o,6.8-4*o],p=[a,l,.47],g=1):i==="park"?(a=97,c=98,g=1,f=[a-7,-4+5*o,1.26+o],p=[a,0,.72],m=1.17):i==="pass"?(a=110+76*r,c=a-2,f=[a-9.2,-4+5*o,1.1+.7*o],p=[a,0,.72],g=1,m=1.39):i==="home"&&(a=this.track.length-53+68*r,c=a-1.2,f=[a-8-o*14,.18,1.6+4*o],p=[a+2,0,.61],g=1);let y=[{s:a,x:l,model:this.own}];c!==null&&y.push({s:c,x:u,model:this.other}),this.render(rr(this.track,...f),rr(this.track,...p),y,this.canvas.width,this.canvas.height,g,m)}}}render(e,t,i,s,r,o,a,l=!1){let c=this.ctx,u=this.track,f=this.op,p=!f.day,m=su(h2(f)),g=this.trees,y=t.x-e.x,d=e.z-t.z,h=nu(y,d),b=$n(h),_=Hr(h),x=Ds(r*a,s*.684),L=r*.5+(t.y-e.y)*x/Math.hypot(y,d);function T(G){let D=G.x-e.x,H=e.z-G.z,K=D*b+H*_,te=x/us(.2,K);return{x:s*.5+(D*_-H*b)*te,y:L+(e.y-G.y)*te,k:te,z:K}}function M(G,D,H,K,te){c.fillStyle=te,c.fillRect(G,D,H,K)}function A(G,D,H,K,te,fe){c.lineWidth=us(.65,te),c.strokeStyle=fe,c.beginPath(),c.moveTo(G,D),c.lineTo(H,K),c.stroke()}function w(G,D,H,K,te,fe,Ae,oe,B){c.fillStyle=B,c.beginPath(),c.moveTo(G,D),c.lineTo(H,K),c.lineTo(te,fe),c.lineTo(Ae,oe),c.fill()}W1(c,s,r,x,L,h,e,f,m);let I=p?"#0d1924":"#364238",E=p?"#183553":"#c5c2b8",S=null,U=[],V=[],Y=p2(e.s/2)*2+o*180;for(let G=Y;o*(G-e.s)>.96;G-=2*o){let D=rr(u,G),H=T(D);if(H.z<.63){S=null;continue}let K=(B,se=0)=>{let ne=rr(u,G,B,se);return T(ne)},te=K(-D.w*o),fe=K(D.w*o),Ae=H.k;if((te.z<.1||fe.z<.1)&&H.z>7){S=null;continue}let oe={s:G,q:H,l:te,b:fe,a:D,k:Ae};if(S){let B=S,se=pc((G+16020)%40-20),ne=iu(-(se**2)*.011),ie=p?iu(-((H.z-21)**2)*.0019):0,_e=Za((p?39:77)+ne*(p?19:5)+ie*21+$n(G*245.3)*1.35),re="rgb("+_e+","+(_e+(p?3:0))+","+(_e+(f.rain?17:p?12:4))+")";if(l){let de=$n((G+184)*.351)*1.8,ce=Wr(f.rain?33:38,59,ie),W=p?0:(.64+.27*$n(G*.39)+.27*Hr(G*.17))*Ds(1,us(0,G/160)),Te=Za((p?ce:f.rain?76:87)-W*22+ne*(p?7:0)+de),Ee=p||f.rain?0:Za(12-11*W);oe.surface="rgb("+(Te+Ee)+","+(Te+5)+","+(Te+(p?18:12)-Ee*.64)+")",B.surface&&H.z<34?(re=c.createLinearGradient(H.x,H.y,H.x,B.q.y),re.addColorStop(0,oe.surface),re.addColorStop(1,B.surface)):re=oe.surface}w(te.x,te.y-1,te.x-7*Ae,te.y+3.6*Ae,B.l.x-7*B.k,B.l.y+3.6*B.k,B.l.x,B.l.y-1,I),w(fe.x,fe.y-1,fe.x+7*Ae,fe.y+3.6*Ae,B.b.x+7*B.k,B.b.y+3.6*B.k,B.b.x,B.b.y-1,I),w(te.x,te.y+.65,fe.x,fe.y+.65,B.b.x,B.b.y-.7,B.l.x,B.l.y-.7,re),l&&H.z<62&&te.z>.3&&fe.z>.3&&B.b.z>.3&&B.l.z>.3&&p&&G%40===0&&V.push({x:te.x+1.67*te.k,y:te.y,h:te.k,z:te.z}),this.road&&H.z<48&&(c.globalAlpha=l?f.rain?.245:.2:f.rain?.13:.14,w(te.x,te.y,fe.x,fe.y,B.b.x,B.b.y,B.l.x,B.l.y,this.road),c.globalAlpha=1);let le=p?"#c5d2dc":"#e4e1d9";l&&H.z<50&&(le=p?"#e9f1ff":"#fff9dd");for(let de of["l","b"]){let ce=oe[de],W=B[de],Te=de==="l"?1:-1,Ee=Te*.132,Ne=Te*.248,Le=ce.k,je=W.k;w(ce.x+Le*Ee,ce.y+.25,ce.x+Le*Ne,ce.y+.25,W.x+je*Ne,W.y-.25,W.x+je*Ee,W.y-.25,le),l&&G%6===0&&H.z<40&&M(ce.x+Te*Le*.35-.049*Le,ce.y-.027*Le,.1*Le,us(1,.046*Le),de==="l"?"#ff945d":"#fff0ad")}if(pc(D.k)>.006)for(let de of[-.11,.11])w(H.x+Ae*(de-.057),H.y+.3,H.x+Ae*(de+.057),H.y+.3,B.q.x+B.k*(de+.057),B.q.y-.3,B.q.x+B.k*(de-.057),B.q.y-.3,le);else G%6===0&&w(H.x-.07*Ae,H.y,H.x+.07*Ae,H.y,B.q.x+.07*B.k,B.q.y,B.q.x-.07*B.k,B.q.y,le);if(l&&G%6===0&&H.z<40&&M(H.x-Ae*.031,H.y-Ae*.008,Ae*.062,us(1,Ae*.026),"#ffe791"),G===0||G===u.length)for(let de=0;de<24;de++){let ce=de/24,W=(de+1)/24,Te=(Ne,Le)=>Wr(Ne.l.x,Ne.b.x,Le),Ee=(Ne,Le)=>Wr(Ne.l.y,Ne.b.y,Le);w(Te(oe,ce),Ee(oe,ce),Te(oe,W),Ee(oe,W),Te(B,W),Ee(B,W),Te(B,ce),Ee(B,ce),de%2?"#17191e":"#ddd")}H.z>65&&(c.globalAlpha=Ds(.75,(H.z-65)*.006),w(te.x,te.y+.5,fe.x,fe.y+.5,B.b.x,B.b.y-.5,B.l.x,B.l.y-.5,E),c.globalAlpha=1),U.push({...oe,j:B})}S=oe}if(l){c.save(),c.beginPath();let G=U.filter(D=>D.q.z<58&&D.l.z>.35&&D.b.z>.35);if(G.length){c.moveTo(G[0].l.x,G[0].l.y);for(let H of G)c.lineTo(H.l.x,H.l.y);for(let H=G.length-1;H>=0;H--)c.lineTo(G[H].b.x,G[H].b.y);c.closePath(),c.clip();let D=c.createLinearGradient(0,0,s,0);if(D.addColorStop(0,"#02050865"),D.addColorStop(.22,"#adcbef1a"),D.addColorStop(.38,"#080b0b25"),D.addColorStop(.54,f.rain?"#a3cbeb1e":"#a3cbeb0c"),D.addColorStop(.69,"#080b0b20"),D.addColorStop(.82,"#a3cbeb11"),D.addColorStop(1,"#02050860"),M(0,0,s,r,D),c.globalCompositeOperation="screen",p){c.save(),c.translate(s*.5,r*.557),c.scale(1,.39),c.globalAlpha=.2;for(let H of[-1,1])Ja(c,H*.178*r,0,r*.68,"168,198,255");c.restore();for(let H of V)H.z<3||H.x<-.25*s||H.x>s*1.25||(c.globalAlpha=f.rain?.89:.18,d2(c,H.x,H.y-H.h*1.6,H.h*11.8,H.h*14.4))}else if(!f.rain){c.globalAlpha=.28;let H=(s-us(s*1.52,r*2.06))*(.5+.43*$n(h))+us(s*1.52,r*2.06)*.255;Ja(c,H,L,r*.66,"255,176,94")}}c.restore()}for(let G of i){if(G.hide)continue;let D=rr(u,G.s,G.x),H=T(D);if(H.z<1.15||H.z>170||o*(G.s-e.s)<0||pc(G.s-e.s)>170)continue;let K=nu((e.x-D.x)*Hr(D.d)+(e.z-D.z)*$n(D.d),-(e.x-D.x)*$n(D.d)+(e.z-D.z)*Hr(D.d))+(G.yaw||0);U.push({actor:G,q:H,yaw:K})}U.sort((G,D)=>D.q.z-G.q.z);for(let G of U){let{actor:D,q:H,l:K,b:te,s:fe,k:Ae,a:oe,j:B}=G;if(D){if(c.globalAlpha=1,f.rain){if(l&&p){c.save(),c.globalAlpha=D.brake>.28?.8:.37,c.globalCompositeOperation="screen";for(let se of[-1,1])d2(c,H.x+H.k*se*.54,H.y,H.k*1.31,H.k*2.13,!0);c.restore()}c.save(),c.translate(0,2*H.y),c.scale(1,-1),c.globalAlpha=.18,u2(c,D.model,H.x,H.y,H.k,G.yaw),c.restore()}l&&(c.save(),c.translate(H.x,H.y),c.scale(1,.12),Ja(c,0,0,H.k*1.85,"0,1,3"),c.restore()),u2(c,D.model,H.x,H.y,H.k,G.yaw,D.brake>.28,p);continue}c.globalAlpha=No((180-H.z)*.018,.02,1);for(let se of[-1,1]){let ne=se===-1?K:te,ie=se===-1?B.l:B.b;if(ne.z<.45&&!l||ie.z<.45)continue;let{x:_e,y:re}=ne,le=ne.k,de=(f.reverse?-1:1)*(f.route===1||f.route===4?-1:1)*o===se||!((f.route===0||f.route===3)&&fe<136)&&$n((fe+90)*.026)>(f.route===3?.9:.57);if((_e<-11*le||_e>s+11*le)&&(!l||ie.x<0||ie.x>s))continue;if(de&&w(_e,re,_e+se*le*8,re-le*(4+$n(fe*.4)),ie.x+se*ie.k*8,ie.y-ie.k*(4+$n(B.s*.4)),ie.x,ie.y,p?"#0b1720":"#223530"),g&&fe%4===0&&(de||(f.route!==0&&f.route!==3||fe>138)&&$n(fe*.079)>(f.route===3?.97:.78))){let Ee=$n(fe*6.2+se*31),Ne=(8.9+2.1*Ee)*le,Le=re-Ne*.92,je=$n(fe*27.5)>.15?1:0;c.drawImage(g,360*je+2,2,356,356,_e+se*(.47*Ne+le*.46)-Ne*.5,Le,Ne,Ne),H.z<74&&c.drawImage(g,362,362,356,356,_e+se*2.22*le-2.15*le,re-le*2.12,4.3*le,2.4*le)}l&&w(_e,re-.1*le,ie.x,ie.y-.1*ie.k,ie.x+se*2.4*ie.k,ie.y+ie.k*.33,_e+se*2.4*le,re+.33*le,p?"#091016":"#283034"),fe%4===0&&(M(_e-.08*le,re-.84*le,.16*le,.84*le,p?"#47515d":"#838581"),l&&M(_e-.03*le,re-.84*le,.095*le,.84*le,p?"#1f2b35":"#464745"));let ce=ie.x,W=ie.y*1,Te=ie.k;if(w(_e,re-.53*le,ce,W-.53*Te,ce,W-.82*Te,_e,re-.82*le,p?"#526579":"#9ca5af"),A(_e,re-.8*le,ce,W-.8*Te,.065*le,p?"#a6b1bc":"#e3e8ef"),A(_e,re-.62*le,ce,W-.62*Te,.052*le,"#2a3340"),l&&H.z<55&&(w(_e,re-.727*le,ce,W-.727*Te,ce,W-.792*Te,_e,re-.792*le,p?"#8897ac":"#c1cecd"),A(_e,re-.55*le,ce,W-.55*Te,.046*le,p?"#94aab4":"#d9e4e0"),fe%4===0&&(M(_e-.082*le,re-.78*le,le*.164,.194*le,"#00040b39"),M(_e-.019*le,re-.687*le,le*.038,le*.049,p?"#d8e5ee":"#f0f4ed")),fe%8===0&&p&&(c.save(),c.globalCompositeOperation="lighter",Ja(c,_e,re-.86*le,.26*le,se<0?"255,72,18":"255,193,101"),c.restore())),fe%8===0&&M(_e-.055*le,re-.91*le,.115*le,.13*le,se<0?"#ffa095":"#ffdf90"),fe%12===0&&oe.k*o*se<-.007){M(_e-le*.055,re-le*1.47,le*.11,le*.7,"#82909d"),M(_e-.49*le,re-le*2.03,le*.98,le,"#10151e");let Ee=_e+se*.22*le,Ne=_e-se*.22*le;A(Ee,re-le*1.91,Ne,re-le*1.54,le*.18,"#fff8db"),A(Ne,re-le*1.54,Ee,re-1.16*le,le*.18,"#fff8db")}if(fe%40===0&&se*o===-1){let Ee=re-6*le,Ne=_e-se*1.67*le;A(_e+se*le*.22,re,_e+se*le*.22,Ee,.108*le,"#677687");let Le=Ee-.44*le;A(_e+se*le*.22,Ee,Ne,Le,.105*le,"#868e92"),A(Ne-.39*le,Le,Ne+.39*le,Le,.205*le,"#36424c"),A(Ne-.4*le,Le-.1*le,Ne+.4*le,Le-.1*le,.067*le,p?"#777d87":"#cbdce0"),A(Ne-.31*le,Le+.05*le,Ne+.31*le,Le+.05*le,.095*le,p?"#fff1af":"#abbfc3"),p&&(l&&(c.save(),c.globalCompositeOperation="screen",c.globalAlpha*=.25,w(Ne-.18*le,Ee-.46*le,Ne+.18*le,Ee-.46*le,Ne+2.92*le,re,Ne-2.65*le,re,"#ffdfa429"),c.restore()),Ja(c,Ne,Ee-.42*le,le*2.9,"255,197,99"),M(Ne-.33*le,Le+.04*le,le*.65,le*.12,"#fff3c9"))}}if(fe===u.length||fe===0){let se=pc(te.x-K.x),ne=H.y-4.95*Ae;A(K.x,K.y,K.x,ne,.18*Ae,"#bec6cf"),A(te.x,te.y,te.x,ne,.18*Ae,"#bec6cf"),M(K.x,ne,se,1.1*Ae,"#161c23"),M(K.x,ne,se,.12*Ae,"#f32b21"),M(K.x,ne+Ae,se,.1*Ae,"#f32b21"),c.textAlign="center",c.fillStyle="white",c.font="italic bold "+us(2,Ae*.93)+"px sans-serif",c.fillText(fe?"FINISH":"START",(te.x+K.x)/2,ne+Ae*.9)}}c.globalAlpha=1;let F=c.createLinearGradient(0,0,0,r);if(F.addColorStop(0,"#0407173f"),F.addColorStop(.55,"#07092100"),F.addColorStop(1,"#05091d38"),M(0,0,s,r,F),l){let G=c.createRadialGradient(s*.48,r*.47,r*.16,s*.48,r*.48,s*.63);G.addColorStop(0,"#0f112100"),G.addColorStop(.45,"#10172210"),G.addColorStop(1,"#02051285"),M(0,0,s,r,G)}}};(function(){"use strict";let n=Math.PI*2,e=Math.sin,t=Math.exp,i=(b,_=0,x=1)=>Math.max(_,Math.min(x,b)),s,r=!1,o="menu",a,l=!1,c=()=>typeof document<"u"&&document.hidden,u=12801,f=()=>(u=Math.imul(u,1664525)+1013904223|0)/2147483648;function*p(){function _(F,G,D=1){let H=Math.round(F*16e3),K=s?s.createBuffer(D,H,16e3):new AudioBuffer({length:H,numberOfChannels:D,sampleRate:16e3});for(let te=0;te<D;te++)G(K.getChannelData(te),te);return K}function x(F,G){return _(F,D=>{for(let H=0;H<D.length;H++)D[H]=G(H/16e3,H)*Math.min(1,(D.length-H-1)/80)})}let L=_(3.2,F=>{let G=0,D=0,H=0;for(let K=0;K<F.length;K++){let te=f();G+=.029*(te-G),D+=.35*(te-D),H+=.69*(te-H),F[K]=(G*1.84+D*.44+H*.13)*(.9+.1*e(n*K/F.length))}for(let K=0;K<132;K++){let te=Math.floor((f()*.5+.5)*F.length),fe=n*(2400+1670*f())/16e3,Ae=.21*(1+f()),oe=0;for(let B=0;B<490;B++)oe+=.4*(f()-oe),F[(te+B)%F.length]+=Ae*(oe+.39*e(fe*B-.003*B*B)),Ae*=.99}},2);yield;let T=_(1.8,F=>{for(let G=0;G<F.length;G++)F[G]=f()},2);yield;let M=x(2.4,F=>{let G=n*261.6256*F+.035*e(32*F);return(.63*e(G+.75*t(-5*F)*e(2.01*G))+.26*e(G*1.004)+.1*e(2.002*G))*t(-1.81*F)*(1-t(-350*F))});yield;let A=_(3.4,(F,G)=>{let D=G?.997:1.003;for(let H=0;H<F.length;H++){let K=H/16e3,te=K*n*261.6256,fe=te*D+.22*e(4.2*K+G);F[H]=(.39*e(te)+.34*e(fe)+.14*e(2*fe)+.083*e(3*te)+.048*e(4*fe)+.031*e(5*te))*(1-t(-12*K))*t(-.23*K)}},2);yield;let w=x(1.6,F=>{let G=n*65.4064*F+.13*(1-t(-210*F));return(.71*e(G)+.26*e(2*G)+(.21*e(3*G)+.14*e(4*G)+.08*e(6*G))*t(-8*F))*t(-1.5*F)}),I=x(.47,F=>.95*e(n*(53*F+1.16*(1-t(-64*F))))*t(-10*F)+.2*f()*t(-240*F)),E=x(.36,F=>{let G=t(-19*(F<.031?F%.011:F-.025));return .45*e(n*(178*F+.42*(1-t(-90*F))))*t(-23*F)+f()*(.41*G+.17*t(-9*F))}),S=0,U=x(.34,F=>{let G=f(),D=G-S;return S=G,(D*.51+.11*e(28700*F)+.09*e(36100*F))*t(-16*F)});yield;let V=x(.091,F=>(.28*f()+.62*e(8e3*F)+.43*e(4200*F))*t(-91*F)),Y=x(.68,F=>{let G=e(911*F)+.41*e(2431*F)+.18*e(5170*F);return .47*f()*t(-9*F)+.58*e(296*F+2*e(74*F))*t(-8*F)+.21*G*t(-12*F)+f()*.32*t(-34*(F%.036))*t(-6*F)});return{rain:L,hiss:T,key:M,pad:A,bass:w,kick:I,snap:E,hat:U,tap:V,impact:Y}}let m=p(),g;function y(){if(!(g||c()))try{g=m.next().value,g||window.requestIdleCallback(y)}catch{m=p()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(y);function d(){let b=s;for(;!g;){let Oe=m.next();if(Oe.done&&!Oe.value)throw Error("Audio initialization failed");g=Oe.value}let{rain:_,hiss:x,key:L,pad:T,bass:M,kick:A,snap:w,hat:I,tap:E,impact:S}=g;function U(Oe,qe){return Oe.connect(qe),Oe}function V(Oe,qe=1){let Je=U(b.createGain(),Oe);return Je.gain.value=qe,Je}function Y(Oe,qe){if(!b.createStereoPanner)return Oe;let Je=U(b.createStereoPanner(),Oe);return Je.pan.value=qe,Je}function F(Oe,qe,Je,ht=.7){let ct=U(b.createBiquadFilter(),Oe);return ct.type=qe,ct.frequency.value=Je,ct.Q.value=ht,ct}function G(Oe,qe,Je,ht=b.currentTime){Oe.setTargetAtTime(qe,ht,Je)}function D(Oe,qe,Je=.1){G(Oe.gain,qe,Je)}let H=V(b.destination,0),K=U(b.createDynamicsCompressor(),H);K.threshold.value=-9,K.ratio.value=5,K.knee.value=8,K.attack.value=.004,K.release.value=.17;let te=F(K,"highpass",29),fe=V(te),Ae=V(te,0),oe=V(te),B=V(oe,0),se=V(B),ne=V(B),ie=V(B),_e=V(te,0);function re(Oe,qe,Je=0){let ht=V(qe,Je),ct=U(b.createBufferSource(),ht);return ct.buffer=Oe,ct.loop=!0,ct.start(0,Math.random()*Oe.duration),{amp:ht,speed:ct.playbackRate,src:ct}}function le(Oe,qe,Je,ht,ct=1,vt=0,kt=.002,$=.07){let Pe=V(qe,0),Fe=U(b.createBufferSource(),Pe);Fe.buffer=Oe,Fe.playbackRate.value=ct;let Ve=Pe.gain,De=Oe.duration/ct;return Ve.setValueAtTime(0,Je),Ve.linearRampToValueAtTime(ht,Je+kt),Fe.start(Je),vt&&vt+$<De&&(Ve.setValueAtTime(ht,Je+vt),Ve.linearRampToValueAtTime(0,Je+vt+$),Fe.stop(Je+vt+$+.01)),Fe}re(_,Ae,1);let de=[[[1,.84,.95,.87,.99,.88],[.32,.27,.13,.08],142,754,7250,1.03,!0],[[1,.9,.94,.98,.85,.95],[.22,.48,.2,.16],169,922,7820,.88,!1],[[1,.8,.91,.83,.99,.84],[.41,.32,.13,.24],123,824,7650,1.08,!0],[[1,.74,.95,.89],[.32,.48,.16,.17],187,1050,6860,1.01,!1],[[1,.84,.99,.78,.91,.74],[.47,.13,.12,.14],105,641,6550,1.17,!0],[[1,.86,.99,.79],[.23,.53,.34,.18],191,1200,7800,.91,!1],[[1,.91,.95,.93],[.12,.79,.18,.66],239,1490,8470,.81,!0],[[1,.67,.87,.57],[.68,.19,.38,.12],119,733,7080,1.14,!0],[[1,.81,.99,.9],[.41,.47,.13,.32],147,953,7530,.94,!1],[[1,.94,.97,.9],[.2,.34,.62,.4],226,1340,8310,.83,!1]],ce=new Map;function W(Oe){if(ce.has(Oe))return ce.get(Oe);let[qe,Je]=de[Oe],ht=Oe===6,ct=Oe===7,vt=b.createBuffer(1,12800,16e3),kt=vt.getChannelData(0),$=24*qe.length,Pe=kt.length/$,Fe=1121+Oe,Ve=0,De=0,Qe=()=>(Fe=Math.imul(Fe,1664525)+1013904223|0)/2147483648;for(let tt=0;tt<$;tt++){let ft=qe[tt%qe.length]*(1+Qe()*(ht?.035:.09)),At=ct&&tt%2?.108:0,Rt=Math.floor(Pe*(tt+.065+At+Qe()*(ht?.013:.04)));for(let _t=0;_t<Pe*2;_t++){let Vt=_t/Pe;kt[(Rt+_t)%kt.length]+=ft*((1.53*e(5.9*Vt)+.48*e(14*Vt)+.24*e(33*Vt)+.3*Qe())*t(-3.5*Vt)-.37*e(3*Vt)*t(-1.84*Vt))}}for(let tt=0;tt<kt.length;tt++){let ft=n*tt/Pe,At=ht?.63*e(ft/6):.13*e(ft/qe.length),Rt=kt[tt]+Je[0]*e(ft/2)+Je[1]*e(ft*2+At)+Je[2]*e(ft*3+.47)+Je[3]*e(ft*4-.52+At)+.085*e(ft*7+.37*e(ft/2));kt[tt]=Math.tanh(1.24*Rt),Ve+=kt[tt]}Ve/=kt.length;for(let tt=0;tt<kt.length;tt++)De+=(kt[tt]-Ve)**2;let at=.55/Math.sqrt(De/kt.length);for(let tt=0;tt<kt.length;tt++)kt[tt]=(kt[tt]-Ve)*at;return ce.size===3&&ce.delete(ce.keys().next().value),ce.set(Oe,vt),vt}function Te(Oe,qe,Je){let[,,ht,ct,vt,kt,$]=de[Oe],Pe=qe?.engine===1,Fe=qe?.engine===2||!Pe&&$,Ve=F(Je,"peaking",ht,1.5);Ve.gain.value=3;let De=F(Ve,"peaking",ct,1.27);De.gain.value=Pe||Oe===9?5:3.6;let Qe=F(De,"lowpass",400,.87),at=re(W(Oe),Qe),tt=F(Y(Je,.23),"bandpass",540,1.42),ft=re(x,tt),At=Fe&&F(Y(Je,-.24),"bandpass",1800,8),Rt=Fe&&re(x,At),_t=Fe?[at,ft,Rt]:[at,ft];function Vt(bn,an,Ot,Ct=.038){let dn=i(bn/8500),Zt=Oe===9||Pe?i((dn-.63)*13):0,Pi=.004*e(Ot*31)+.002*e(Ot*47)+.013*(1-dn)*e(Ot*12);G(at.speed,bn/3600*(1+Pi),Ct,Ot),G(at.amp.gain,.103+an*.082+dn*.027+.026*Zt*an,.043,Ot),G(Qe.frequency,231+ct*.156+dn*820+an*(455+dn*ct*1.82+Zt*540),.054,Ot),G(tt.frequency,ct*(.4+.71*dn)+Zt*210,.079,Ot),G(ft.amp.gain,.035+an*(.15+.07*dn+.15*Zt),.061,Ot),Fe&&(G(At.frequency,830+dn*2080,.15,Ot),G(Rt.amp.gain,dn*an*(qe?.engine===2?.35:.245),.09,Ot))}return{set:Vt,stop:bn=>{for(let an of _t)an.src.stop(bn)},boost:Fe,red:Pe?Math.min(8500,vt+410):vt,spool:Pe?kt*.9:kt}}function Ee(Oe){return Number.isInteger(Oe)&&de[Oe]?Oe:0}let Ne=null;function Le(){if(!Ne)return;let{gate:Oe,voice:qe,tails:Je,until:ht}=Ne,ct=b.currentTime;if(Ne=null,ct<ht){Oe.gain.cancelScheduledValues(ct),G(Oe.gain,0,.006,ct),qe.stop(ct+.033);for(let vt of Je)vt.stop(ct+.033);oe.gain.cancelScheduledValues(ct),G(oe.gain,1,.1,ct)}}function je(Oe,qe){if(r||c()||o==="race")return!1;Le(),Oe=Ee(Oe);let Je=V(te,0),ht=Te(Oe,qe,Je),ct=[],vt=b.currentTime+.004,kt=ht.red,$=ht.spool;G(oe.gain,.29,.078,vt),G(Je.gain,1.09,.021,vt);let Pe=[[1010,0,0,.008],[.64*kt,1,.093,.104*$],[.33*kt,.06,.279,.152*$],[kt,1,.434,.159*$],[.968*kt,.79,.83,.064*$],[.48*kt,0,.976,.212*$],[965,0,1.28,.208*$]];for(let[Fe,Ve,De,Qe]of Pe)ht.set(Fe,Ve,vt+De,Qe);if(ht.boost){let Fe=F(Y(Je,-.2),"bandpass",1330,1.16);ct.push(le(x,Fe,vt+.982,.25,.88,.06,.018,.235))}return(Oe===6||Oe===7)&&ct.push(le(S,Je,vt+1.14,.085,2.13,.014,.001,.05)),G(Je.gain,0,.069,vt+1.602),ht.stop(vt+2),G(oe.gain,1,.22,vt+1.54),Ne={gate:Je,voice:ht,tails:ct,until:vt+2,t:vt,automation:Pe},!0}let $e=F(_e,"lowpass",170),N=re(x,$e),k=F(_e,"bandpass",950,11),ve=re(x,k),Se=F(_e,"bandpass",720,1.9),Ce=re(x,Se),Ue=F(fe,"bandpass",1040,1.12),Ze=Y(_e,-.55),Be=F(Ze,"lowpass",680),He=null,Xe=-1,Ie=null,We=-1,et=-1,Ke=-1,X=1/0,ye=!1,O=0,Z=-1;function z(Oe){let qe=b.currentTime,Je=qe-Ke;if(Je<.023||o!=="race"||r||c())return;Ke=qe;let ht=i((+Oe.speed||0)/185),ct=i(+Oe.rpm||0,850,8500),vt=i(+Oe.throttle||0),kt=i(+Oe.brake||0),$=ct/8500,Pe=i(+Oe.slip||0)*i(ht*5);ye!==!!Oe.rain&&(ye=!!Oe.rain,D(Ae,ye?.143:0,.3));let Fe=Ee(Oe.car),Ve=Oe.tune?.engine||0;if((Ie===null||We!==Fe||Ve!==et)&&(Ie&&Ie.stop(qe),We=Fe,et=Ve,Ie=Te(Fe,Oe.tune,_e)),Ie.boost&&O>.68&&vt<.26&&$>.54&&qe-Z>.45&&(le(x,Ue,qe,.16*$,.84,.053,.018,.19),(Fe===6||Fe===7)&&$>.7&&le(S,_e,qe+.112,.097*$,2.13,.014,.001,.05),Z=qe),O=vt,Ie.set(ct,vt,qe),G($e.frequency,90+280*ht+(ye?130:0),.145),D(N.amp,ht*(ye?.65:.56),.15),G(k.frequency,750+370*ht+160*Pe+55*e(qe*17)+20*e(qe*31),.045),D(ve.amp,Pe*(ye?.54:.99),.052),D(Ce.amp,(.32*Pe+.13*ht*kt)*(ye?1.25:1),.058),Oe.rival==null||!Number.isFinite(Oe.rival))He&&D(He.amp,0,.14),X=1/0;else{let De=Ee(Oe.rivalId);Xe!==De&&(He&&He.src.stop(qe),Xe=De,He=re(W(Xe),Be));let Qe=Oe.rival,at=Math.abs(Qe),tt=Je<.3&&isFinite(X)?i((Qe-X)/Je,-27,27):0,ft=i(ht+tt*.0195),At=i(1050+ft*13300,950,5e3)+ft*4%1*1920;G(He.speed,At/3600*(1-Math.sign(Qe)*tt/320),.115),D(He.amp,.133/(1+(at/14)**1.5),.075),Ze.pan&&G(Ze.pan,-.64/(1+at/14),.09),G(Be.frequency,520+1450/(1+at/10),.14),X=Qe}}let ge=15/94,ee=(Oe,qe=60)=>2**((Oe-qe)/12),pe=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],xe=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],ae=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],v=Y(ne,.1),R=Y(B,.62),C=Y(B,-.62),P=U(b.createDelay(1),V(C,.3));P.delayTime.value=ge*3;let j=U(b.createDelay(1),V(R,.17));j.delayTime.value=ge*3,ne.connect(P),P.connect(j);let J=Y(se,.29),q=Y(ie,-.25),Q=Y(se,-.08);function ue(Oe,qe){let Je=Oe%16,ht=Math.floor(Oe/16)%32,ct=ht>>3,vt=pe[xe[ct][ht%8]],kt=ct===2,$=ht<2||ht===31;if(Je===0)for(let Fe=1;Fe<5;Fe++)le(T,ie,qe+.02*Fe,.063,ee(vt[Fe]),ge*14,.13,.62);if(Je===0||!$&&!kt&&(Je===6||Je===10||Je===14)||kt&&Je===10){let Fe=Je===14?12:Je===6&&ht%2?7:0;le(M,se,qe,.162,ee(vt[0]+Fe,36),ge*(Je===0?4.5:Je===14?1:2.6),.007,.095)}let Pe=ae[ct===1?8+ht%8:ct===2?8+(ht+2)%8:ht%8];for(let[Fe,Ve,De]of Pe)if(Je===Fe&&(!kt||De>=5)){let Qe=kt?vt[3]+12:Ve;le(L,v,qe,.137+(De>4?.043:0),ee(Qe),ge*De,.008,.22),ct===3&&De>4&&le(L,ne,qe+.017,.064,ee(Qe-12),ge*De,.022,.22)}if(!$&&(Je%4===2||ht%4===3&&Je===13)){let Fe=vt[[2,3,1,4][Je>>2]]+(Je===6||Je===14?12:0);le(L,q,qe,.049,ee(Fe),.19,.009,.15)}$||((Je===0||Je===8||!kt&&((ht%2?Je===7:Je===10)||ht%4===3&&Je===14))&&le(A,se,qe,kt?.16:.26),(Je===4||Je===12)&&(!kt||Je===12)&&le(w,Q,qe,.19),(Je%2===0||!kt&&Je===15&&ht%2)&&(!kt||Je%4===2)&&le(I,J,qe+.013*(Je%4===2),Je%4===2?.062:.036,1+f()*.04,Je===14?.18:.041,.001,.025))}let Re=0,me=0,we;function he(){if(b.state!=="running"||r||c())return;let Oe=b.currentTime;for(me<Oe&&(me=Oe+.025);me<Oe+.24;)ue(Re++,me),me+=ge}function be(Oe){if(r||c())return;let qe=b.currentTime+.002;switch(Oe){case"tap":le(E,fe,qe,.138,1+.04*f());break;case"go":le(x,Ue,qe,.32,.74,.16,.134,.29),le(A,fe,qe+.095,.29,.8),le(L,fe,qe+.113,.12,ee(62));break;case"tick":le(E,fe,qe,.17,.72),le(L,fe,qe,.255,ee(69),.085,.004,.082);break;case"start":le(L,fe,qe,.21,ee(81),.24,.004,.27),le(L,fe,qe,.154,ee(74),.2,.004,.27),le(A,fe,qe,.32);break;case"shift":le(S,fe,qe,.119,1.82,.05,.001,.07),le(x,Ue,qe,Ie?.boost?.23:.079,.91,.046,.016,.14);break;case"hit":le(S,fe,qe,.58,.87+.09*f()),le(S,fe,qe+.094,.2,1.21),le(A,fe,qe,.36,.7);break;case"win":case"loss":{let Je=Oe==="win";le(A,fe,qe,.29,.8),le(x,Ue,qe,.12,.72,.37,.21,.63),(Je?[62,65,69,72,74,81]:[69,65,64,57]).forEach((ht,ct)=>{le(L,fe,qe+ct*(Je?.096:.155),.253,ee(ht))});break}}}function ze(){let Oe=!r&&!c(),qe=o==="story",Je=o==="race",ht=o==="pause";if((!Oe||o!=="garage")&&Le(),D(H,Oe?.9:0,.018),D(B,ht?.22:Je?.31:qe?.55:.97,.23),D(se,qe?.26:Je?1.4:.92,.19),D(ne,qe?.68:Je?.48:1,.22),D(_e,Je?1:0,.065),D(Ae,Je?ye?.143:0:ht?.039:qe?.088:.066,.33),!Je&&Ke>=0){X=1/0,Ke=-1,O=0,ye=!1,Ie&&Ie.set(925,0,b.currentTime,.054);for(let ct of[He,N,ve,Ce])ct&&D(ct.amp,0,.06)}Oe&&!we&&(he(),we=setInterval(he,75)),!Oe&&we&&(clearInterval(we),we=0)}function Ye(){if(!Ne||b.currentTime>=Ne.until)return 0;let{t:Oe,automation:qe}=Ne,Je=b.currentTime-Oe,ht=940;for(let ct=0;ct<qe.length;ct++){let[vt,,kt,$]=qe[ct];if(Je<kt)break;let Pe=Math.min(Je,qe[ct+1]?.[2]??Je);ht=vt+(ht-vt)*Math.exp(-(Pe-kt)/$)}return ht}return{drive:z,fx:be,update:ze,rev:je,stopRev:Le,previewRpm:Ye}}function h(){if(!(l||c()))try{if(!s){let b=window.AudioContext||window.webkitAudioContext;if(!b){l=!0;return}s=new b({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),a||(a=d(),a.update())}catch{l=!0}}window.Sound={unlock:h,mute(b){r=!!b,a&&a.update()},scene(b){o!==b&&(o=b,a&&a.update())},rev(b,_){return r||c()?!1:(h(),a?a.rev(b,_):!1)},stopRev(){a&&a.stopRev()},previewRpm(){return a?.previewRpm()||0},fx(b){a&&a.fx(b)},drive(b){a&&a.drive(b)}},document.addEventListener("visibilitychange",()=>{a&&(!c()&&!r&&h(),a.update())})})();var{sin:_i,cos:mc,atan2:gc,hypot:h_,abs:$d,PI:Us,min:ja,max:ar}=Math,v2=n=>ar(0,ja(1,n)),ou=(n,e,t)=>n+(e-n)*t,x2=n=>n*n*(3-2*n),or=(n,e,t)=>x2(v2((t-n)/(e-n)));function u_(n){let e=wr(n.route,n.reverse),t=e.points,i=204,s=t.length-1,r=s-150,o=t[i],a=t[r],l=m=>gc(t[m+1].x-t[m-1].x,t[m-1].z-t[m+1].z),c=l(i)-l(r),u=mc(c),f=_i(c),p=t.slice(r+1).map(m=>({...m,x:o.x+u*(m.x-a.x)-f*(m.z-a.z),z:o.z+f*(m.x-a.x)+u*(m.z-a.z),y:o.y+m.y-a.y}));return{length:(i+p.length)*2,points:t.slice(0,i+1).concat(p)}}function d_(n){let e=new cn(1,1),t=()=>new jt({transparent:!0,blending:hi,depthWrite:!1,uniforms:{tint:{value:new Me}},vertexShader:`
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
    }`}),i=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let o=new St(e,r);return o.renderOrder=4,n.add(o),o})}),s=new Me;return(r,o,a,l,c,u)=>{let f=i[o];s.copy(a.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let p=s.z<0,m=$d(s.z)/ar(.01,s.length()),g=or(.18,.94,m),y=(l?.34:1)*(p?.71:.36+.44*c)*g*(.78+.26*u),d=f[0].material.uniforms.tint.value;p?d.set(.57,.8,1):d.set(1,.075,.023),d.multiplyScalar(y);for(let h=0;h<2;h++){let b=f[h];b.visible=r.visible&&y>.008,b.visible&&(b.position.set((h?1:-1)*(p?.58:.56),p?.485:.663,p?-2.242:2.284),b.position.applyMatrix4(r.matrixWorld),b.quaternion.copy(a.quaternion),b.scale.set(p?4.8:4.1,p?1.02:.95,1))}}}function p_(n){let e=new Ft,t=160,i=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<t;u++)i.set([o(),o(),o()],u*3),s.set([o(),u&1?1:-1],u*2);e.setAttribute("position",new gn(i,3)),e.setAttribute("trail",new gn(s,2));let a=()=>{let u=new jt({transparent:!0,depthWrite:!1,blending:hi,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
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
     `}),f=new Bl(e,u);return f.frustumCulled=!1,f.renderOrder=1,n.add(f),f},l=[a(),a()],c=(u,f,p,m,g,y,d)=>{let h=l[f],b=h.material.uniforms;b.amount.value=g*ja(y/68,1)*.39+d*.54,h.visible=u.visible&&b.amount.value>.005,h.visible&&(h.position.copy(u.position),h.quaternion.copy(u.quaternion),b.clock.value=p,b.distance.value=1.7+y*.045,b.H.value=m)};return c.dispose=()=>{e.dispose();for(let u of l)u.removeFromParent(),u.material.dispose()},c}function y2(n,e){let t={...e,car:0,tune:0,ai:1},i=u_(t),s=zc(i,t),{p:r,bot:o}=s;n.setup(i,t,s);let{scene:a,player:l,rival:c}=n,u=d_(a),f=p_(a),p=new Me,m=new Me,g=(w,I,E,S)=>{let U=ar(0,ja(i.points.length-2,Math.floor(I*.5))),V=i.points[U],Y=i.points[U+1],F=I*.5-U,G=ou(V.dir,Y.dir,F);w.set(ou(V.x,Y.x,F)+mc(G)*E,ou(V.y,Y.y,F)+S,ou(V.z,Y.z,F)+_i(G)*E)},y="",d=0,h=0,b=!1,_=w=>i.points[ar(0,ja(i.points.length-1,Math.round(w/2)))],x=160,L=0;for(let w=160;w<=294;w+=2){let I=$d(_(w).k)*(1-$d(w-215)*.001);I>L&&(x=w,L=I)}let T=Math.sign(_(x).k)||1,M=(w,I)=>{for(let E of w.children)E.position.y===.338&&(E.rotation.x=-I/.338)};function A(w,I,E){if(b||n.scene!==a)return;let S=v2(E??I/3),U=x2(S),V=I||0,Y=y!==w||V<d,F=0,G=-1.58,D=0,H=1.58,K=0,te=0,fe=44,Ae=0,oe=0,B=0,se=0,ne=!0,ie,_e,re,le,de,ce;switch(w){case"duel":{F=x-64+S*82,D=F-3.4+5.15*U,G=-1.5+.23*_i(Us*S),H=1.48+.22*mc(Us*S),K=97,te=K+9.2*_i(Us*S),ie=F+5.8+1.29*U,_e=-3.35+6.47*U,re=.54+.5*_i(Us*S)+.26*U,le=F+.45,de=-.66+1.26*U,ce=.632,fe=33.3+8.9*_i(Us*S),Ae=.067-.1*U;break}case"launch":{let Te=ar(0,S-.29),Ee=or(.26,.31,S);G=-1.78,H=1.76,F=27*Te*Te,D=23*ar(0,Te-.027)**2,K=64.8*Te,te=55.2*ar(0,Te-.027),oe=1-Ee,B=1-or(.305,.36,S),se=Ee*(1-or(.48,.78,S));let Ne=or(.16,.81,S),Le=(1-Ne)*(.003+.008*or(.06,.3,S));ie=-1.97-1.22*Ne+F*.32,_e=-3.82+.96*Ne,re=.32+.58*U+Le*_i(70*V),le=F-1.24+1.89*Ne,de=G+.06+1.34*Ne,ce=.41+.29*Ne,fe=36+6*U,Ae=-.046+.06*U;break}case"sweep":{F=x-46+84*S,D=F-58,K=95,ne=!1,G=T*(-1.81+3.48*_i(Us*S)),oe=or(0,.13,S)*(1-or(.3,.49,S));let Te=1-U;ie=F-7.19-7.62*Te,_e=G*.36-T*2.7*Te,re=1.44+9.72*Te,le=F+1.4+3.13*Te,de=G*.86,ce=.53,fe=32+7*U,Ae=-T*.072*_i(Us*S);break}case"pass":{let Ee=x-27,Ne=S-.48;F=Ee+72*Ne,D=F-4.8+2.2*S,K=86,te=89,G=-1.39+.36*U,H=1.27+.42*U,ie=Ee+.72*Ne,_e=-3.94,re=.4+.43*S,le=F-.65,de=-.36,ce=.64;let Le=Math.exp(-Ne*Ne*36);fe=14.5+45*Le+3*S,Ae=-.073*Le;break}case"home":{F=i.length-59+77*S,D=F-.68-1.35*_i(Us*S),G=-1.73,H=1.68,K=te=91,ie=F-7.65-19.32*U,_e=-2.4+4.65*U,re=1.34+4.65*U,le=F+1.2,de=0,ce=.9,fe=34-8*U,Ae=.015*(1-U);break}case"park":default:{F=t.route===1?92:80,D=F+1.3,G=-1.61,H=1.63,oe=.14+.34*or(.61,.75,S),B=.16;let Te=-.73+.89*(.48*S+.52*U);ie=F-6.6*mc(Te),_e=6.6*_i(Te),re=.6+1.04*U,le=F+.16,de=-.68+.57*U,ce=.65,fe=31.3,Ae=-.025*(1-U)}}let W=(Te,Ee,Ne,Le,je)=>{Te.s=Ee,Te.x=Ne,Te.brake=je,Te.speed=Le,Te.steer=_(Ee).k*12,Te.yaw=-Te.steer*.044};W(r,F,G,K,oe),W(o,D,H,te,B),g(p,ie,_e,re),g(m,le,de,ce),n.race(s,0,0,!1,0,(Te,Ee)=>{c.visible=ne;for(let k of n.set.chunks)k.group.visible=k.start-216<ie&&k.start+312>ie;let Ne=gc(m.x-p.x,p.z-m.z);h=Y?Ne:h+gc(_i(Ne-h),mc(Ne-h)),Te.position.copy(p),Te.lookAt(m);let Le=K/110*.0027;Te.rotateZ(Ae+Le*_i(29*V)),Te.rotateX(Le*.37*_i(23*V)),Te.fov=2*gc(Math.tan(fe*Us/360)*ar(1,1.9/Te.aspect),1)*180/Us,Te.updateProjectionMatrix();let je=gc(m.y-p.y,h_(m.x-p.x,m.z-p.z));Ee(h,Te.aspect,Te.fov,je*.79);let $e=a.background;$e.repeat.y=ja(1,$e.repeat.y),$e.offset.y=ar(0,ja(1-$e.repeat.y,.5-$e.repeat.y*.5+je*.79)),M(l,F),M(c,D);let N=1+.15*_i(V*18);u(l,0,Te,t.day,oe,N),u(c,1,Te,t.day,B,N),f(l,0,V,n.r.domElement.height,+!!t.rain,K,se),f(c,1,V,n.r.domElement.height,+!!t.rain,te,se)}),y=w,d=V}return{draw:A,dispose(){b||(f.dispose(),n.scene===a&&n.clear(),b=!0)}}}function _2(){let e=2*Math.PI,{sin:t,exp:i,min:s,max:r,abs:o}=Math,a=new Map,l,c,u,f=!1,p=705041,m=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,g=()=>2*m()-1;function y(E,S,U=!1){let V=l.createBuffer(U?2:1,Math.round(E*24e3),24e3);for(let Y=0;Y<V.numberOfChannels;Y++){let F=V.getChannelData(Y);S(F,Y);let G=0,D=0,H=.01;for(let K=0;K<F.length;K++)D=F[K]-G+.992*D,G=F[K],F[K]=D*s(1,K/14,(F.length-K-1)/92),H=r(H,o(F[K]));for(let K=0;K<F.length;K++)F[K]/=H}return V}function d(E,S,U,V,Y,F=0,G=0){let D=U*e/24e3,H=i(-1/(24e3*Y)),K=Math.floor(S*24e3),te=s(E.length,K+Math.ceil(Y*24e3*6));if(F){let fe=0,Ae=F*e/24e3;for(let oe=K;oe<te;oe++)fe+=D+Ae,Ae*=.996,E[oe]+=V*t(fe),V*=H}else{let fe=2*H*Math.cos(D),Ae=H*H,oe=i(-1/(24e3*r(1e-4,G))),B=V*t(D),se=0,ne=G?1:0;for(let ie=K;ie<te;ie++){E[ie]+=B*(1-ne);let _e=fe*B-Ae*se;se=B,B=_e,ne*=oe}}}function h(E,S,U,V,Y=.8,F=.001){let G=Math.floor(S*24e3),D=s(E.length,G+Math.ceil(V*24e3*6)),H=i(-1/(24e3*V)),K=1/(F*24e3),te=0,fe=0;for(let Ae=G;Ae<D;Ae++)te+=Y*(g()-te),fe+=Y*.15*(te-fe),E[Ae]+=(te-fe)*U*s(1,(Ae-G)*K),U*=H}function b(E,S,U,V){h(E,S,.95*U,.012,.72),d(E,S,V,.38*U,.023,V*.28),d(E,S,V*2.48,.17*U,.012)}function _(E,S,U){h(E,S,U,.018,.59),h(E,S+.004,U*.53,.032,.23),d(E,S+.002,172,U*.18,.021,152)}let x={hum:()=>y(1.2,E=>{let S=0;for(let U=0;U<E.length;U++){let V=e*50*U/24e3;S+=.035*(g()-S),E[U]=.36*t(V)+.25*t(2*V)+.13*t(4*V)+S*.72+(.026*t(13*V)+.015*t(42*V)+g()*.036)*(.5+.44*t(2*V))}}),spanner:()=>y(1.3,E=>{for(let[S,U]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){b(E,S,U,347);for(let[V,Y]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])d(E,S,V,U*Y,.086+.057*m())}h(E,.25,.25,.13,.41,.04)}),keys:()=>y(.94,E=>{for(let[S,U]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let V=.96+m()*.16;h(E,S,U*.5,.009),d(E,S,875*V,U*.17,.02);for(let Y of[2130,3284,4705,6623,7551])d(E,S,Y*V,.165*U,.032+m()*.055)}h(E,.09,.12,.16,.38,.04),b(E,.31,.31,310)}),shutter:()=>y(1.87,E=>{let S=0;for(let U=0;U<1.22;U+=.037+m()*.021+.02*i(-U*3)){let V=(.64+.2*g())*(1-.2*t(U*9));h(E,U,V*.66,.028,.46),d(E,U,158+11*g(),.24*V,.065),d(E,U+.01,812+103*g(),.12*V,.04),d(E,U+.009,393+18*g(),.115*V,.075),S++%3===0&&b(E,U,.5*V,410)}for(let[U,V]of[[1.226,1],[1.292,.36],[1.348,.18]])h(E,U,V*.81,.055),d(E,U,77,V*.84,.106,70),d(E,U,316,V*.38,.17),d(E,U,1047,V*.21,.09)}),starter:()=>y(.89,E=>{b(E,0,.83,285),b(E,.058,.37,987);let S=0;for(let U=1800;U<16400;U++){let V=(U-1800)/14600,Y=t(e*(4*V+1.38*V*V));S+=(.046+.032*Y+.043*V)*s(1,12*V),E[U]+=(.17*t(S)+.064*t(S*4)+.04*t(S*6.4)+g()*.091)*(.65+.34*Y)*s(1,V*20,(1-V)*12)}for(let U of[.57,.65,.708])d(E,U,59,.42,.055,138);h(E,.64,.52,.066,.22)}),engine:()=>y(1,E=>{for(let S=0;S<180;S++){let U=Math.round((S+.04*g())*24e3/180),V=[1,.92,.87,1,.83,.93][S%6]*(1+.1*g());for(let Y=0;Y<236;Y++){let F=Y*180/24e3;E[(U+Y+E.length)%E.length]+=V*(.72*t(F*5.57)+.47*t(F*12.31)+.31*t(F*21)+g()*.36)*i(-F*3.52)}}for(let S=0;S<E.length;S++){let U=e*180*S/24e3;E[S]=Math.tanh(2*E[S]+.63*t(U)+.24*t(U*.5)+.21*t(2*U)+.13*t(3*U+.3*t(U/6))+.081*t(4*U)+.052*t(9*U))}}),phone:()=>y(1.06,E=>{for(let S of[.025,.449]){let U=Math.floor(S*24e3),V=0;for(let Y=0;Y<8800;Y++){let F=Y/24e3,G=s(1,F*29,r(0,(.365-F)*10));V+=e/24e3*(116+29*G+4*t(46*F)),E[Y+U]+=G*(.54*t(V)+.25*t(V*2)+.14*t(V*3.03)+r(0,t(V*2)-.46)*(.29+g()*.51))}b(E,S,.25,211)}}),tape:()=>y(1,E=>{h(E,0,.45,.117,.27,.036);for(let[S,U,V]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])b(E,S,U,V);d(E,.41,203,.25,.051,226);for(let S=0;S<12;S++)d(E,.482+.04*S,852+g()*23,.031,.02)}),radio:()=>y(.69,E=>{b(E,0,.86,510);let S=0,U=0;for(let V=0;V<E.length;V++){let Y=V/24e3,F=s(1,Y*170)*(i(-Y*7)+.46*i(-o(Y-.309)*27));S+=.73*(g()-S),U+=.27*(S-U),E[V]+=F*(S-U+.081*t(11231*Y+.9*S))}b(E,.383,.47,673)}),gloves:()=>y(.74,E=>{h(E,.01,.43,.073,.29,.05),_(E,.123,.9),_(E,.162,.61),d(E,.119,88,.37,.057,80),d(E,.124,314,.17,.045),h(E,.195,.24,.108,.25,.069)}),click:()=>y(.23,E=>{b(E,0,1,1180),b(E,.044,.71,476),d(E,.001,235,.28,.036,73)}),camera:()=>y(.56,E=>{for(let[S,U,V]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])b(E,S,U,V);h(E,.039,.55,.026,.66),h(E,.134,.22,.076,.32),d(E,.114,1159,.034,.066,-215)}),rain:()=>y(2.18,(E,S)=>{let U=0,V=0;for(let F=0;F<E.length;F++)U+=.088*(g()-U),V+=.29*(g()-V),E[F]=.31*U+.18*V+.056*g();let Y=Array.from({length:7},(F,G)=>{let D=new Float32Array(2200);return h(D,0,1,.015,.6),d(D,0,1300+350*G,.42,.026,580),d(D,0,[393,502][S],.47,.041,40),D});for(let F=0;F<93;F++){let G=Y[F%7],D=.23*m()**1.5,H=Math.floor(m()*(E.length-G.length));for(let K=0;K<G.length;K++)E[H+K]+=D*G[K]}},!0),crowd:()=>y(2.41,(E,S)=>{let U=0,V=0,Y=0;for(let G=0;G<E.length;G++){let D=G/24e3;U+=.3*(g()-U),V+=.14*(U-V),Y+=.07*(V-Y),E[G]+=(.44*(V-Y)+.13*U)*(.94+.21*t(D*5.1+S))}let F=Array.from({length:5},()=>{let G=new Float32Array(2520);return _(G,0,1),_(G,.008+.01*m(),.47),G});for(let G=0;G<51;G++){let D=F[G%5],H=.21+.37*m(),K=Math.floor(m()*(E.length-D.length));for(let te=0;te<D.length;te++)E[K+te]+=H*D[te]}for(let G=0;G<8;G++){let D=0,H=Math.floor(m()*1.67*24e3),K=218+m()*178,te=11800+Math.floor(m()*5e3);for(let fe=0;fe<te;fe+=3){let Ae=fe/te,oe=4*Ae*(1-Ae);D+=3*e*K/24e3*(.86+.34*oe+.022*t(31*Ae+G));let B=t(D),se=Math.cos(D),ne=.032*oe*(B+.76*B*se+.24*(3*B-4*B*B*B)+.48*g());E[fe+H]+=ne,E[fe+H+1]+=ne,E[fe+H+2]+=ne}}},!0),impact:()=>y(1.68,E=>{for(let U=0;U<3250;U++)E[U]=g()*.2*(U/3250)**3;let S=.136;d(E,S,51,.83,.302,149),d(E,S,104,.42,.161,52),d(E,S+.005,146,.19,.31,12),h(E,S,.84,.16,.36),h(E,S+.025,.45,.21,.054),h(E,S+.109,.16,.086,.27),d(E,S+.04,890,.046,.27,-110)}),end:()=>y(3.9,(E,S)=>{[38,57,62,65,69,76,74].forEach((V,Y)=>{let F=[.03,.076,.11,.21,.37,.61,.99][Y],G=440*2**((V-69)/12)*(S?.9992:1.0008),D=[.33,.16,.18,.12,.18,.095,.19][Y];for(let[H,K]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])d(E,F,G*H,D*K,1/(Y<2?1.34:1.03),0,.021)})},!0),noise:()=>y(1.18,E=>{for(let S=0;S<E.length;S++)E[S]=g()})};function L(E){return a.has(E)||a.set(E,x[E]()),a.get(E)}function T(){let E=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function S(){!l||!f||!E.length||(L(E.shift()),E.length&&window.requestIdleCallback(S,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(S,{timeout:500})}function M(){let E=window.AudioContext||window.webkitAudioContext;E&&(l=new E({latencyHint:"interactive"}),c=l.createGain(),c.gain.value=.85,c.connect(l.destination),T())}function A(E){if(f=!!E,!f){w();return}try{l||M(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{f=!1}}function w(){if(!u)return;let E=l.currentTime;u.cut.gain.setTargetAtTime(0,E,.012);for(let S of u.voices)try{S.stop(E+.072)}catch{}u=null}function I(E,S=2.5){if(!f||!l||document.hidden)return;w();let U=l,V=r(.1,s(20,Number(S)||2.5)),Y={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(Y,E)&&!Object.hasOwn(x,E))return;for(let B of Y[E]||[E])L(B);let F=U.createGain(),G=U.createGain(),D=U.createGain(),H=new Set;u={cut:F,voices:H},F.connect(c),G.connect(F);let K=U.currentTime+.004;G.gain.setValueAtTime(1,K),G.gain.setValueAtTime(1,K+V-s(.115,V*.4)),G.gain.linearRampToValueAtTime(0,K+V);let te=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(E);if(te)for(let[B,se,ne]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let ie=U.createDelay(.25),_e=U.createGain();if(ie.delayTime.value=B,_e.gain.value=se,D.connect(ie),ie.connect(_e),U.createStereoPanner){let re=U.createStereoPanner();re.pan.value=ne,_e.connect(re),re.connect(G)}else _e.connect(G)}function fe(B,se,ne=K){if(typeof se=="number"){B.value=se;return}se.forEach(([ie,_e],re)=>re?B.linearRampToValueAtTime(_e,ne+ie):B.setValueAtTime(_e,ne+ie))}function Ae(B,se,ne=0,ie=1,_e=0,re=!1,le=null){if(ne>=V)return;let de=U.createBufferSource(),ce=U.createGain(),W=K+ne;de.buffer=L(B),de.loop=re,fe(de.playbackRate,ie,W),fe(ce.gain,se,W),de.connect(ce);let Te=ce;if(le){let Ee=U.createBiquadFilter();Ee.type=le[0],Ee.Q.value=le[2]||.7,fe(Ee.frequency,le[1],W),Te.connect(Ee),Te=Ee}if(_e!==0&&U.createStereoPanner){let Ee=U.createStereoPanner();fe(Ee.pan,_e,W),Te.connect(Ee),Te=Ee}Te.connect(G),te&&Te.connect(D),H.add(de),de.onended=()=>H.delete(de),de.start(W,re?m()*de.buffer.duration:0),de.stop(K+V+.01)}let oe=(B,se=.2)=>[[0,0],[s(V*.18,se),B],[V*.86,B],[V,0]];switch(E){case"garage":Ae("hum",oe(.042),0,1,0,!0),Ae("spanner",.31,s(.37,V*.22),.96,-.37);break;case"keys":Ae("keys",.308,.01,1,.14);break;case"shutter":Ae("shutter",.39,0,r(.94,1.52/V),.15);break;case"ignition":{let B=s(1,V/1.96),se=.581*B;Ae("starter",.29,0,1/B,-.14),Ae("engine",[[0,0],[.09*B,.22],[.51*B,.21],[1.03*B,.135],[1.39*B,.11]],se,[[0,.22],[.15*B,.59],[.44*B,1.1],[.98*B,.51],[1.42*B,.31]],.08,!0,["lowpass",[[0,610],[.48*B,2e3],[1.21*B,634]]]),Ae("noise",[[0,0],[.33*B,.121],[.69*B,.06],[1.2*B,0]],se,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let B=re=>re.map(([le,de])=>[le*V,de]),se=B([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),ne=B([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),ie=B([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),_e=B([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);Ae("engine",_e,0,ne,se,!0,["lowpass",B([[0,450],[.5,3590],[.68,1260],[1,410]])]),Ae("noise",ie,0,1,se,!0,["bandpass",1263,1.3]),Ae("noise",ie,0,.7,se,!0,["lowpass",212]);break}case"duel":{for(let[B,se,ne]of[[-.55,.39,1],[.58,.64,.89]]){let ie=se*V,_e=[[0,1.19*ne],[ie,1.83*ne],[ie+V*.054,1.214*ne],[V,1.74*ne]],re=[[0,.035],[ie*.61,.139],[ie,.164],[ie+.016*V,.046],[ie+.085*V,.136],[V,.114]];Ae("engine",re,0,_e,[[0,B],[V*.55,.52*B],[V,B]],!0,["lowpass",[[0,885],[ie,2006],[V,1737]]]),Ae("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],ie,1,B,!0,["bandpass",1270,1.23])}Ae("noise",oe(.145),0,1,0,!0,["lowpass",320]);break}case"phone":Ae("phone",.211,.02,.96,-.1);break;case"tape":Ae("tape",.267,.01,1,.15),Ae("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":Ae("radio",.262,.008,1,-.14);break;case"rain":Ae("rain",oe(.161),0,1,0,!0);break;case"gloves":Ae("gloves",.348,.01,.934,.22);break;case"camera":Ae("camera",.31,.01,1,.04);break;case"click":Ae("click",.31,.01,.89,.13);break;case"crowd":Ae("crowd",oe(.237),0,.97,0,!0),Ae("camera",.241,.09,.97,-.58),Ae("camera",.18,.55,1.14,.48),Ae("camera",.124,1.68,1.04,-.45);break;case"end":Ae("end",.242,.014);break;case"impact":Ae("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&w()}),{enable:A,cue:I,stop:w}}var ji=n=>document.getElementById(n),cr=_2();function lu(n){cr.enable(n)}var Kd=new Map;function au(n){if(!Kd.has(n)){let e=new Image;e.src=ART[n],Kd.set(n,e.decode().catch(()=>null))}return Kd.get(n)}var m_=["duel","pass","sweep","launch","park","home"],b2={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},Qd=n=>("0"+n).slice(-2),e1=(n,e)=>'<span class="persona"><i></i>'+n+"</span><strong>"+e+"</strong>",lr=n=>'<svg viewBox="0 0 24 24"><path d="'+n+'"/></svg>',qr={key:lr("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:lr("M6 3l14 9-14 9z"),flip:lr("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:lr("M20 12H4m6-7-7 7 7 7"),pause:lr("M8 5v14m8-14v14"),skip:lr("M5 5l10 7-10 7zm14 0v14"),again:lr("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:lr("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:lr("M3 12l6 6L21 5")},Fo=(n,e,t,i="")=>'<button class="'+i+'" data-film="'+n+'" aria-label="'+t+'">'+e+"</button>";function g_(n){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(n)?"amber":"cool"}function v_(n){return[2,4,17,24,29].includes(n)?"ting":[1,14,18,27,28].includes(n)?"cheung":"both"}function x_(n){return[2,4,17,18,1,14,24,27,28,29,15].includes(n)}function M2(n,e,t){return Array.isArray(n)?M2(n[e]||n[2]||"",e,t):typeof n=="object"?t[n.k]===1?n.b:n.a:n||""}var S2=n=>n.replace(/[，。！？、]/g,"").length,y_=(n,e)=>n.sec||Math.max(2.2,Math.min(5.8,1.02+S2(e)*.175)),__=Array.from({length:120},(n,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function t1(n){let e=n.pre.concat(n.post,n.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(n.day?2:n.route===1?1:0)]))au(t)}function w2({ch:n,chapter:e,part:t,watch:i,choices:s,outcome:r,done:o,exit:a,getView:l}){let c=i&&t==="pre"?[...n.pre,...n.raceShots]:n[t],u=ji("app"),f=ji("fx"),p=f.getContext("2d"),m=Qd(e);f.style.zIndex="2";let g=-1,y=-1,d=0,h=null,b=1,_=!1,x=!1,L=!1,T=null,M=0,A=!0,w=0,I=null,E=!1,S,U,V=null,Y=0,F="",G=!1,D=Array.from({length:43},(Se,Ce)=>'<b style="--k:'+Ce+";--v:"+(16+Math.round(Math.abs(Math.cos(Ce*9.21)+.82*Math.sin(Ce*4.53))*38))+'%"></b>').join("");u.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+Fo("back",qr.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+m+'</span><span class="reelTitle">'+n.title+"</span></div><div>"+Fo("skip","\u7565\u904E"+qr.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+Fo("prev",qr.again,"\u4E0A\u4E00\u93E1")+Fo("pause",qr.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(i?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+Fo("next",qr.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+n.title+"</span></div></div>";let H=ji("film"),K=ji("stock"),te=ji("handles"),fe=ji("subtitle"),Ae=ji("onAir"),oe=ji("cineNote"),B=ji("cutFx"),se=ji("elapsed"),ne=H.querySelector("[data-film=pause]"),ie=()=>{w=0,H.classList.remove("quiet")},_e=()=>H.classList.add("quiet");function re(Se){x=Se,ie(),H.classList.toggle("paused",x),ne.innerHTML=qr[x?"play":"pause"],ne.setAttribute("aria-label",x?"\u7E7C\u7E8C":"\u66AB\u505C"),I&&(Se?I.pause():I.play().catch(()=>{})),Se?cr.stop():h?.fx&&!_&&cr.cue(h.fx,Math.max(.1,b-d))}function le(){L||(L=!0,I?.pause(),I=null,M++,cr.stop(),f.style.zIndex="",p.clearRect(0,0,f.width,f.height),T?.dispose(),T=null,u.removeEventListener("click",$e),u.removeEventListener("pointermove",Te),window.removeEventListener("keydown",N,!0),document.removeEventListener("visibilitychange",W))}function de(){L||(le(),o())}function ce(){le(),a()}function W(){document.hidden&&!L&&!x&&re(!0)}function Te(Se){Se.pointerType==="mouse"&&ie()}function Ee(Se){let Ce=v_(Se);return'<div class="still '+g_(Se)+" "+Ce+'" style="background-image:url('+ART["frame"+Se]+')"></div>'}function Ne(){let Se=S.image;if(K.innerHTML=G?"":Se==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+m+"</span><strong>"+S.label+"</strong><em>"+S.at+"</em></div>":Ee(typeof Se=="number"?Se:b2[Se]),E){let Ze=document.createElement("video");I=Ze,Ze.muted=!0,Ze.playsInline=!0,Ze.preload="auto",Ze.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",Ze.onplaying=()=>Ze.style.visibility="visible",Ze.src="./assets/duel.mp4",K.appendChild(Ze),x||Ze.play().catch(()=>{I===Ze&&(Ze.remove(),I=null)})}S.split&&(K.innerHTML='<div class="phonePair">'+Ee(1)+Ee(2)+"</div>"),ji("view").style.display=G?"block":"none",H.classList.toggle("has3d",G),H.classList.toggle("withSignal",!!S.signal),H.classList.toggle("callShot",!!S.call),H.classList.toggle("interact",_),H.classList.toggle("exitShot",!!S.last),H.classList.toggle("wideshot",x_(Se));let Ce="";S.stamp&&(Ce+='<div class="stamp"><i></i>'+S.stamp+"</div>"),S.signal&&(Ce+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+D+"</div></div>"),S.split&&(Ce+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),S.call&&(Ce+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+S.call+"</b></span></div>"),S.slip&&(Ce+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),S.last&&(Ce+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),oe.innerHTML=Ce,fe.innerHTML=U?e1(S.who,U):"",fe.className=(S.who==="\u963F\u5A77"?"jade":S.who==="\u963F\u7FD4"?"fire":"warm")+(U.length>25?" long":""),te.innerHTML="",S.options&&(te.innerHTML='<div class="answerZone"><span class="chooseTitle">'+S.prompt+'</span><div class="answers">'+S.options.map((Ze,Be)=>Fo("pick"+Be,"<b>0"+(Be+1)+"</b>"+Ze,Ze,"answer")).join("")+"</div></div>"),S.action&&(te.innerHTML='<div class="objectCue" style="left:'+S.at[0]+"%;top:"+S.at[1]+'%">'+Fo("touch","<span>"+qr[S.action]+"</span><b>"+S.label+"</b>",S.label,"useObj")+"</div>"),!_&&i&&S.options&&(te.innerHTML="",fe.className="fire",fe.innerHTML=e1("\u963F\u7FD4",S.options[s[S.id]||0])),!_&&i&&S.action&&(te.innerHTML="");let Ue=S.flash?"blink":S.slip?"flash":Se==="slate"?"black":S.last?"low":"";B.innerHTML=Ue?'<div class="'+Ue+'"></div>':"",!x&&S.fx?cr.cue(S.fx,b):!x&&S.weather&&cr.cue("rain",_?6:b),ji("shotId").textContent=Qd(g+1)+" / "+Qd(c.length),se.style.width=g/c.length*100+"%",Ae.hidden=!0,!x&&i&&(S.options||S.action)&&cr.cue(S.action==="play"?"tape":S.action==="key"?"keys":"click",b)}async function Le(Se){if(L)return;if(Se>=c.length){de();return}let Ce=++M;if(I?.pause(),I=null,E=!1,Se=Math.max(0,Se),y=g,g=Se,h=c[Se],S=h,U=M2(S.words,r,s),d=0,A=!0,G=!1,Y=0,V=null,_=!!(S.options||S.action)&&!i,i&&S.options&&s[S.id]===void 0&&(s[S.id]=0),b=y_(S,S.options?S.options[s[S.id]||0]:U),m_.includes(S.image)){if(!T){Se===0&&(Ae.hidden=!1);let Ue=l();if(Ue)try{if(T=Ue.lite?Ue.film(n):y2(Ue,n),Ue.canvas.style.display="none",Ue.texturesReady&&await Ue.texturesReady(),Ce!==M||L)return}catch(Ze){console.warn("3D scene fallback",Ze),T?.dispose(),T=null}}if(Ce!==M||L)return;if(E=!!T&&e===0&&g===0&&S.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),T)try{T.draw(S.image,0,0)}catch{T.dispose(),T=null}G=!!T}S.split&&await Promise.all([au("frame1"),au("frame2")]),!G&&S.image!=="slate"&&await au("frame"+(typeof S.image=="number"?S.image:b2[S.image])),!(Ce!==M||L)&&(!x&&g!==0&&!_&&w>2.45&&_e(),_&&ie(),p.clearRect(0,0,f.width,f.height),Ne(),A=!1)}function je(Se){if(!(!_||x||A)){if(ie(),_=!1,H.classList.remove("interact"),S.options)s[S.id]=Se,V=Se,fe.innerHTML=e1("\u963F\u7FD4",S.options[Se]),fe.className="fire",te.innerHTML="",cr.cue("click",.38),Y=Math.max(1.14,S2(S.options[Se])*.152);else{let Ce=S.action==="flip";F=S.action,cr.cue(Ce?"tape":S.action==="key"?"keys":"click",.9),te.innerHTML='<div class="confirmed">'+qr.tick+"</div>",B.innerHTML='<div class="'+(Ce?"splice":"blink")+'"></div>',Y=Ce?.74:.45}d=0,b=Y}}function $e(Se){if(L)return;let Ce=Se.target.closest("[data-film]")?.dataset.film;if(Ce&&(Se.preventDefault(),Se.stopPropagation()),Ce==="skip"){de();return}if(Ce==="back"){ce();return}if(Ce==="pause"){re(!x);return}if(Ce==="prev"&&!A){ie(),Le(g-1);return}if(!A){if(_&&x&&Ce&&re(!1),_&&Ce?.startsWith("pick")){je(Number(Ce.slice(-1)));return}if(_&&Ce==="touch"){je(0);return}if(_){ie(),x&&re(!1);return}if(Ce==="next"){Le(g+1);return}if(x||H.classList.contains("quiet")){x?re(!1):ie();return}!Ce&&Se.target.closest("#transport")||Le(g+1)}}function N(Se){if(Se.repeat||L)return;let Ce=Se.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(Ce)){if(Se.stopImmediatePropagation(),Se.preventDefault(),Ce==="Escape"){ce();return}if(Ce==="Space"||Ce==="KeyP"){re(!x);return}if(!A){if(Ce==="ArrowLeft"){Le(g-1);return}if(x){re(!1);return}if(_){(Ce==="Digit1"||Ce==="Digit2"||Ce==="Enter")&&je(Ce==="Digit2"||Ce==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}A||Le(g+1)}}}function k(Se){let Ce=f.width,Ue=f.height;p.clearRect(0,0,Ce,Ue),p.strokeStyle="rgba(245,229,201,.22)",p.lineWidth=.9,p.beginPath();for(let[Ze,Be,He]of __){let Xe=(Be+Se*(8e-4+He*77e-5))%1*Ue,Ie=(Ze+.05*(1-Xe/Ue))%1*Ce;p.moveTo(Ie,Xe),p.lineTo(Ie-Ce*.002,Xe+(.014+He*.029)*Ue)}p.stroke()}function ve(Se,Ce){L||A||x||(w+=Se,w>2.45&&!_&&_e(),G&&(!I||I.readyState<2)&&T.draw(S.image,d,Math.min(1,d/b)),S.weather&&k(Ce),!_&&(d+=Se,I&&I.currentTime>0&&(d=Math.max(d,I.currentTime)),se.style.width=100*(g+Math.min(1,d/b))/c.length+"%",d>=b&&Le(g+1)))}return u.addEventListener("click",$e),u.addEventListener("pointermove",Te),window.addEventListener("keydown",N,!0),document.addEventListener("visibilitychange",W),t1(n),Le(0),{tick:ve,dispose:le,back:ce,pause:()=>re(!0),skip:de}}function b_(n,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d"),s=["#de3628","#158aaa","#eb6018","#3265ac","#148877"][n];i.fillStyle="#0d1520",i.fillRect(0,0,1024,512);let r=(l,c,u,f,p,m="#fff8e9",g="italic 900")=>{i.textAlign="center",i.textBaseline="middle",i.font=g+" "+f+"px sans-serif",i.fillStyle=m,i.fillText(l,c,u,p)},o=(l,c,u,f,p)=>{i.fillStyle=p,i.beginPath(),i.moveTo(l,c),i.lineTo(l+u,c),i.lineTo(l+u-f*.44,c+f),i.lineTo(l-f*.44,c+f),i.closePath(),i.fill()};i.fillStyle=s,i.fillRect(0,0,728,113),o(228,0,484,114,"#121c27"),o(211,0,10,114,"#fff3d9");for(let l=0;l<3;l++)o(708+l*15,0,8,114,"#fff3d9");r("SS 0"+(n+1),100,60,62,139),r(["TAI MO SHAN","SHEK O","FEI NGO SHAN","THE PEAK","CLEAR WATER BAY"][n],436,61,63,404),i.fillStyle="#f2efe5",i.fillRect(0,128,758,101),o(124,128,28,101,s),o(164,128,13,101,s),o(187,128,6,101,s),r("NIGHT PASS",421,182,77,413,"#141b2a");for(let l=0;l<6;l++)for(let c=0;c<4;c++)(l+c)%2===1&&o(686+l*16-c*7,145+c*16,17,17,"#141b2a");for(let l=0;l<10;l++)r(l,38+l*76,303,107,65,"#ffc85b","bold");for(let l=0;l<2;l++)i.fillStyle=s,i.fillRect(0,372+l*70,512,64),r(l?"FINISH":"START",256,405+l*70,60,346);i.save(),i.translate(781,0),i.fillStyle="#193444",i.fillRect(0,0,242,157),i.fillStyle="#57d6df",i.fillRect(7,8,228,7);for(let l=0;l<7;l++)i.fillStyle=l===0?"#ea9042":"#bcded9",i.fillRect(8,26+l*18,18,6),i.fillRect(36,26+l*18,25+14*(l%5),6),i.fillStyle="#48bad0",i.fillRect(131,26+l*18,30,6),i.fillRect(178,26+l*18,45,6);i.restore();let a=new Vn(t);return a.anisotropy=4,a}function T2(n,e,t,i){let{route:s,day:r,reverse:o,rain:a}=t,l=(s===1||s===4?1:-1)*(o?-1:1),c=e.length,u=b_(s,r),f=new nt(3,0),p=[],m=i(e,16.47),g=(i(e,18).y-i(e,14).y)/4,y={o:{value:new qt(m.x-l*(m.w-1.55),m.y,m.z,g)},board:{value:u},tick:{value:f},sun:{value:+r}},d=`
 attribute vec4 tint;
 varying vec3 pt;varying vec2 v; varying vec4 col; varying float distanceToEye;
 void main(){
   pt=position;v=uv;col=tint;vec4 p=modelViewMatrix*vec4(position,1.);
   distanceToEye=length(p.xyz);
   gl_Position=projectionMatrix*p;
 }`,h=`
 uniform vec4 o; uniform vec2 tick;
 uniform float sun;
 varying vec3 pt;varying vec2 v; varying vec4 col; varying float distanceToEye;
 vec3 lamp(float i){
   return tick.x<.5?vec3(.025,1.,.53):tick.x<4.5-i?vec3(1.,.067,.018):vec3(0.);
 }`,b=new jt({side:un,uniforms:y,vertexShader:d,fragmentShader:h+`
 uniform sampler2D board;
 void main(){
   float type=col.w; vec3 c=col.rgb;
   if(type>.5){
     if(type<1.5)c*=texture2D(board,v).rgb;
     else if(type<5.5){
       float r=length(2.*v-1.);
       vec3 lit=lamp(type-1.);
       float energy=max(lit.r,lit.g);
       float dots=smoothstep(.4,.79,length(fract(v*13.)-.5));
       c=vec3(.024,.031,.042)+.1*v.y*v.y+mix(.02,.11,sun);
       float ring=smoothstep(.62,.68,r)*(1.-smoothstep(.74,.79,r));
       c+=.15*ring+lit*(1.-smoothstep(.55,.65,r))*(1.24-.32*dots)+energy*vec3(.76,.42,.24)*max(0.,.58-r);
     }else{
       float elapsed=max(0.,tick.y);
       float place=type-6.;
       float count=place>3.5?elapsed/6.:place>2.5?elapsed/60.:place>1.5?mod(elapsed,60.)/10.:place>.5?elapsed:elapsed*10.;
       float digit=mod(floor(count+.00001),10.);
       c=texture2D(board,(vec2(1.+76.*digit,154.)+vec2(74.*v.x,108.*v.y))/vec2(1024.,512.)).rgb;
     }
   }
   c=mix(c,mix(vec3(.11,.17,.24),vec3(.64,.67,.72),sun),smoothstep(45.,165.,distanceToEye)*.78);
   gl_FragColor=vec4(c,1.);
 }`});b.map=u;let _=new jt({side:un,uniforms:y,vertexShader:d,transparent:!0,depthWrite:!1,blending:hi,fragmentShader:h+`
 void main(){
    if(col.w>8.){
      vec2 line=o.xz-cameraPosition.xz,vec=pt.xz-cameraPosition.xz;
      float len=max(.01,length(line)); line/=len;
      float distanceAlong=dot(line,vec),crosswise=dot(vec,vec2(-line.y,line.x));
      float height=clamp(cameraPosition.y-o.y+(cameraPosition.z-o.z)*o.w,.45,6.);
      float strike=len*height/(height+3.01);
      float ratio=clamp(distanceAlong/len,.02,1.);
      float rough=fract(sin(dot(floor(pt.xz*vec2(19.,65.)),vec2(13.53,17.43)))*1068.741);
      float along=(distanceAlong-strike)/max(2.,strike);
      float width=.052+ratio*(1.11+rough*.76);
      float coverage=exp(-crosswise*crosswise/(width*width)-1.73*along*along);
      float gain=coverage*(.11+.5*rough)*smoothstep(0.,1.7,distanceAlong)*(1.-smoothstep(.76,1.,ratio))*(1.-sun*.68);
      vec3 glint=(lamp(1.)+lamp(2.)+lamp(3.))*.34;
      gl_FragColor=vec4(glint,gain); return;
    }
    vec2 p=2.*v-1.;
    float intensity=pow(max(0.,1.-dot(p,p)),3.)/(1.+dot(p,p)*9.);
    vec3 c=col.rgb;
    if(col.w>.5)c*=lamp(col.w-1.);
    gl_FragColor=vec4(c,intensity*(1.-.49*sun)*(1.-smoothstep(65.,150.,distanceToEye)));
 }`}),x=[14695208,1343380,14179866,3759794,1476215][s];for(let L=0;L<=1;L++){let T=new rn,M=L?c-12:11.61,A=[[],[]],w=([B,se,ne])=>{let ie=i(e,M+ne),_e=l*(ie.w+B);return[ie.x+Math.cos(ie.a)*_e,ie.y+se,ie.z+Math.sin(ie.a)*_e]},I=(B,se,ne,ie,_e,re=1,le=0,de=null,ce=0)=>{let[W,Te,Ee,Ne]=de?[de[0]/1024,1-(de[1]+de[3])/512,de[2]/1024,de[3]/512]:[0,0,1,1],Le=A[ce],je=[_e>>16,_e>>8&255,_e&255];[B,se,ne,ie].forEach(($e,N)=>{let k=N===0||N===3?W:W+Ee,ve=N<2?Te:Te+Ne,Se=(re[N]??re)/255;Le.push(...w($e),k,ve,...je.map(Ce=>Ce*Se),le)})},E=r?.94:.73,S=(B,se,ne,ie,_e,re,le,de=1)=>{let ce=B-ie*.5,W=B+ie*.5,Te=se+_e,Ee=ne-re*.5,Ne=ne+re*.5,Le=(je,$e,N,k,ve)=>I([je,se,$e],[N,se,k],[N,Te,k],[je,Te,$e],le,[.81*ve*de,.81*ve*de,ve*de,ve*de]);Le(ce,Ee,W,Ee,.91),Le(W,Ne,ce,Ne,.63),Le(ce,Ne,ce,Ee,1),Le(W,Ee,W,Ne,.67),I([ce,Te,Ee],[W,Te,Ee],[W,Te,Ne],[ce,Te,Ne],le,de*1.13),I([ce,se,Ne],[W,se,Ne],[W,se,Ee],[ce,se,Ee],le,de*.39)},U=(B,se,ne,ie,_e,re,le=1,de=0,ce=null,W=0)=>{let Te=B-l*ie*.5,Ee=B+l*ie*.5;I([Te,se-_e*.5,ne],[Ee,se-_e*.5,ne],[Ee,se+_e*.5,ne],[Te,se+_e*.5,ne],re,le,de,ce,W)},V=(B,se,ne,ie,_e,re,le,de=0)=>U(B,se,ne,ie,_e,re,le,de,null,1),Y=(B,se,ne,ie,_e,re,le=.99)=>U(B,se,ne,ie,_e,16777215,le,1,re);S(2.6,-2.1,0,3.61,2.36,5.86,2566969,E),S(2.6,.24,0,3.67,.093,5.93,9015963,E);for(let B of[1.05,4.18])for(let se of[-2.62,2.62])S(B,.34,se,.074,2.47,.074,14012605,E),S(B,.34,se,.18,.09,.18,4605524),S(B,2.35,se,.09,.18,.09,3094080);let F=.68,G=4.53,D=2.57,H=2.83;for(let B of[F,G]){let se=B===F?1:.63;for(let ne=0;ne<7;ne++){let ie=-2.97+.85*ne;I([B,H,ie],[B,H,ie+.85],[D,3.88,ie+.85],[D,3.88,ie],ne===6?x:3292237,[.94*se,.78*se,1.26*se,1.09*se])}S(B,2.37,0,.06,.5,5.94,x,E),S(B,2.37,0,.061,.055,5.94,15657422),S(B,2.71,0,.062,.11,5.94,1711400)}for(let B of[-2.98,2.98])I([F,H,B],[G,H,B],[D,3.88,B],[D,3.88,B],x,[.62,.64,.99,.99]),S(2.6,2.3,B,3.91,.55,.078,1252136),S(2.6,2.29,B,3.9,.044,.083,16773075);for(let B of[F,G])for(let se=0;se<2;se++){let ie=B+(D-B)*(.09+.144*se),_e=B+(D-B)*(.14+.144*se);I([ie,H,-2.999],[_e,H,-2.999],[D,3.724-se*.149,-2.999],[D,3.784-se*.149,-2.999],15327171,.91)}Y(2.6,2.573,-3.024,3.85,.54,[0,128,757,101],r?.93:.84);let K=[0,0,727,112];((B,se,ne,ie,_e,re,le)=>{let de=ne+l*ie*.5,ce=ne-l*ie*.5;I([B,se,de],[B,se,ce],[B,se+_e,ce],[B,se+_e,de],16777215,le,1,re)})(.645,2.4,0,5.71,.443,K,1.05),S(4.21,.33,0,.04,2.24,5.47,4933200),S(2.58,.33,2.57,3.36,2.2,.05,4536629),U(2.56,1.45,2.53,3.22,2.12,7952191,[.27,.29,.89,.68]);for(let B=0;B<13;B++){let se=1.05+.25*B;U(se,1.41,2.51,.25,2.07,12818273,[.15,.34,.43+.28*Math.sin(B*4.13),.67+.12*Math.cos(B*1.77)])}Y(2.56,1.79,2.5,2.88,.43,K,.85),S(2.64,.35,-1.32,3.07,.76,.79,3489613),S(2.64,1.106,-1.32,3.15,.069,.86,11240295);for(let B of[1.76,2.61])S(B,1.17,-1.49,.067,.24,.13,2433322),S(B,1.314,-1.48,.74,.45,.06,1316643),Y(B,1.543,-1.514,.684,.409,[782,1,240,155]),V(B,1.545,-1.69,1.27,.78,294088,.41);S(3.62,1.17,-1.4,.45,.62,.44,1382433);for(let B=0;B<5;B++)S(3.62,1.21+B*.11,-1.628,.4,.092,.023,4538433),U(3.74,1.26+B*.11,-1.648,.076,.027,B%3?10026884:16757550);for(let B of[1.7,3.31]){S(B,.34,-2.23,1.44,.62,.75,1975601);for(let se of[.365,.84,.942])S(B,se,-2.23,1.47,.027,.763,10328212);for(let se of[-.65,.65])S(B+se,.35,-2.611,.06,.615,.02,12235428);S(B,.61,-2.624,.34,.098,.024,8946567),S(B,.637,-2.64,.22,.044,.016,1513761)}for(let B of[-1,1])for(let se of[1.05,4.18]){let ne=2.65*B,ie=2.01*B;I([se,1.95,ne],[se,1.99,ne],[se,2.57,ie],[se,2.52,ie],12893876,[.49,.79,.81,.64])}S(1.06,2.149,-2.707,.396,.195,.133,2237739),U(1.06,2.235,-2.785,.336,.141,16771253,1.18),V(1.06,2.21,-2.819,2.11,2.12,16758108,.37),V(1.06,2.22,-2.829,2.59,.253,16769966,.72),S(2.61,2.16,-2.11,2.96,.119,.133,2367786),U(2.61,2.188,-2.181,2.82,.069,16772304,r?.91:1.32),V(2.61,2.175,-2.19,5.64,1.58,16748084,.35),V(2.61,2.176,-2.212,3.47,.492,16768664,.66);let fe=-2*i(e,M).w-.32,Ae=fe+(L?1.31:1.87),oe=L?2.22:5.17;S(fe,.079,oe,.138,3.25,.153,9868940,E),S(fe,.125,oe,.33,.35,.36,5197657),S(fe+1.11,3.263,oe,2.32,.127,.149,9014932),S(Ae,2.195,oe,2.17,1.49,.353,1711143),S(Ae,3.665,oe,2.24,.073,.47,5923700),U(Ae,2.939,oe-.19,2.095,1.415,3291976),Y(Ae,3.464,oe-.196,2.045,.275,[2,374+70*L,508,60]),U(Ae,2.495,oe-.198,2.047,.408,659224);for(let B=0;B<5;B++){let se=Ae+l*[-.735,-.43,-.026,.28,.694][B];U(se,2.495,oe-.202,.253,.343,16777215,1,10-B)}for(let B of[-.221,.481])for(let se=0;se<(B<0?2:1);se++)U(Ae+l*B,2.418+.142*se,oe-.203,.044,.05,16759393);if(L)Y(Ae,3.01,oe-.205,2.03,.51,K);else for(let B=0;B<3;B++){let se=Ae+l*(B-1)*.667;S(se,2.741,oe-.22,.638,.555,.154,856605),U(se,3.012,oe-.302,.559,.549,16777215,1,B+2),V(se,3.012,oe-.313,1.82,1.73,16777215,.66,B+2),V(se,3.012,oe-.313,3.3,.24,16777215,.52,B+2)}if(a&&!L){let B=(se,ne)=>[(ne-1)*i(e,se).w,.008,se-M];for(let se=-2;se<18;se+=2)I(B(se,-1),B(se,1),B(se+2,1),B(se+2,-1),16777215,1,9,null,1)}A.forEach((B,se)=>{let ne=new Ft,ie=new Ta(new Float32Array(B),9),_e=[];for(let le=0;le<B.length/9;le+=4)_e.push(le,le+1,le+2,le,le+2,le+3);for(let[le,de,ce]of[["position",3,0],["uv",2,3],["tint",4,5]])ne.setAttribute(le,new mo(ie,de,ce));ne.setIndex(_e);let re=new St(ne,se?_:b);re.renderOrder=se?2:0,T.add(re)}),n.add(T),p.push([M,T])}n.userData.pit=(L,T,M)=>{f.set(Math.ceil(L),T);for(let[A,w]of p)w.visible=Math.abs(M-A)<158}}var A2=2*Math.PI;function E2(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function C2(n){let e=new Vn(n.canvas);return e.wrapS=fi,e}function M_(n,e){let t=E2(960,512);for(let i=0;i<6;i++){let s=160*i;t.fillStyle=(n?["#16253b","#0d2139","#161831","#1f2436","#132333","#272e42"]:["#907977","#a7a0a1","#7c8493","#ceb5a3","#8195a9","#89a0b1"])[i],t.fillRect(s,0,160,512);let r=["#ffd298","#feb665","#b6e3ff","#fef4e4","#9ebcfb","#ffe6b7","#ffc69e"];for(let o=0;o<32;o++){let a=o*16,l,c;for(let u=0;u<10;u++){let f=s+16*u;(u%2===0||e()<.4)&&(l=e()>(i<4?.66:.38),c=r[Math.floor(e()*7)]),t.fillStyle=n?"#060d20":"#4b6075",t.fillRect(f+1,a+2,14,12),t.fillStyle=n?c:e()>.5?"#feedda":"#dbeafe",t.globalAlpha=(l?.59:0)+e()*.39,t.fillRect(f+2,a+3,12,9+e()*2),t.globalAlpha=.75,t.fillStyle=n?"#253149":"#a2aabb",t.fillRect(f+6,a+2,1,12),e()<.3&&t.fillRect(f+10,a+3,4,11),e()<.44&&t.fillRect(f+2,a+10,6,5),t.globalAlpha=1}t.fillStyle=n?"#364459":"#dbd2cb",t.fillRect(s,a,160,i<4?2:1)}for(let o=0;o<10;o+=i<4?2:5)t.fillStyle=n?"#0d1422":"#606772",t.fillRect(s+o*16,0,5,512),t.fillStyle=n?"#45485c":"#dfc5ba",t.fillRect(s+o*16,0,i<4?3:1,512)}return C2(t)}function S_(n,e){let t=!n.day,i=n.route===3,s=4096,r=384,o=280,a=E2(s,r),l=T=>T[Math.floor(e()*T.length)];function c(T,M,A,w,I){a.fillStyle=I,a.fillRect(T,M,A,w)}function u(T,M,...A){a.strokeStyle=T,a.lineWidth=M,a.beginPath(),a.moveTo(A[0],A[1]);for(let w=2;w<A.length;w+=2)a.lineTo(A[w],A[w+1]);a.stroke()}let f="#86eaff",p="#ff5f8f",m="#ffd698",g="#4effcb",y="#ff6352",d="#e6edff",h=[f,d,m,p,d,y,g,d,f],b=[d,"#90bbee","#ffc66a","#feecd0","#e1f9ff","#ffc797"],_=t?"#294769":n.rain?"#69869e":"#c19b8f";function x(T,M,A,w){if(!t)return;let I=a.createRadialGradient(T,M,0,T,M,A);I.addColorStop(0,w+"c0"),I.addColorStop(.21,w+"4b"),I.addColorStop(1,w+"00"),c(T-A,M-A,2*A,2*A,I)}function L(T,M,A,w,I=0){let E=M-w,S=e(),U=e()<.45,V=l(h),Y=t?l(["#0c1932","#182b49","#121d38","#262541","#1c2442"]):n.rain?"#647994":l(["#7c6573","#8c828d","#6b7081","#af9292"]),F=A*(.16+S*.22),G=T+F,D=T+A,H=a.createLinearGradient(T,E,D,E);H.addColorStop(.01,t?"#0d192e":"#555c72"),H.addColorStop(F/A,Y),H.addColorStop(F/A+.005,t?U?"#344661":"#324062":n.rain?"#9daec0":"#d9b293"),H.addColorStop(1,Y),c(T,E,A,w,H);let K=w>68?2.62:1.97,te=Math.max(2,Math.floor(A/(w>75?2.55:1.97))),fe=A/te;for(let oe=E+2;oe<M-1;oe+=K){let B=l(b),se=e();if(se<.13){c(T,oe,A,.69,t?"#0b1a2f":"#515f73");continue}if(se<.17){c(T,oe,A,1.05,t?B:"#9b8e91");continue}for(let ne=0;ne<te;ne++)e()>.68||(a.globalAlpha=e()*.54+.4,c(T+fe*(ne+.14),oe,fe*(I?.8:.68),K*.55,t?U?l(b):B:e()>.26?"#425875":"#ffe2bb"));a.globalAlpha=1}c(T,E,F,w,t?"#0609225c":"#131f395b"),c(G,E,1,w,t?"#4257799f":"#ffe8cc80");let Ae=t?"#192843":"#6a6673";if(c(T,E,A,1.42,Ae),c(T+A*.29,E-2,A*.35,2,Ae),I===1){for(let oe=1;oe<=3;oe++)c(T+oe*2,E-oe*5,A-4*oe,5,Ae),c(T+oe*2,E-oe*5,A-4*oe,1,t?f:"#fff3cc");for(let oe=0;oe<5;oe++)c(T+(oe+.5)*A/5,E-3,1.15,w,t?"#88cbffd4":"#ffe5bf");for(let oe of[-1,1])c(T+A*.5+oe*3,E-20,.9,7,t?d:Ae);x(T+A/2,E-8,26,f)}else if(I===2){c(G-3,E-27,1,28,Ae),c(G+3,E-27,1,28,Ae);let oe=t?"#cbfaff":"#ffe5c9";c(T,E,1,w,oe),c(D-1,E,1,w,oe);for(let B=E;B<M-2;B+=A*1.13)u(oe,1.15,T,B,D,Math.min(M,B+A*1.13)),B>E&&u(oe,1.15,D,B,T,Math.min(M,B+A*1.13));for(let B of[-1,1])x(G+B*3,E-27,6,y)}else if(I===3){for(let oe=0;oe<10;oe++)c(T+oe*A/20,E-2-oe*1.24,A-oe*A/10,2,t?[f,p,m][oe%3]:Ae);c(T+A/2,E-37,1.15,23,t?d:Ae),x(T+A/2,E-37,8,y)}else if(e()<.44){let oe=E+e()*4;t?(c(T,oe,A,1.22,V),x(G,oe,9,V),w>62&&(c(T+1,oe,1.89,w*.97,V),c(D-1,oe,1,w*.6,V))):c(T,E-3,A*.14,3,Ae)}if(t&&w>77&&I===0){let oe=T%13>8?"#ff4d50":T%13>4?"#14e5ff":"#ffd595";for(let B of[1,A-2])c(T+B,E,1.7,w*.9,oe);c(T,E,A,2.3,oe),c(T,E+w*.35,A,2.15,oe),x(G,E+1,17,oe)}if(t&&w<34&&T%7>4.1&&(c(T,E+2,A,5,V),x(G,E+2,12,V)),w>45&&e()>.36){let oe=T+A*.68;c(oe,E-8,1,8,Ae),t&&(x(oe,E-8,6,y),c(oe,E-8,1.5,1.4,"#ffad90"))}}for(let T=0;T<s;T+=3){let M=o-56-16*Math.sin(T*A2*8/s)-8*Math.sin(T*A2*35/s)-e()*3,A=a.createLinearGradient(0,M,0,o);A.addColorStop(0,_+"00"),A.addColorStop(.25,_+"a8"),A.addColorStop(1,_),c(T,M,3,o-M,A)}for(let T=0;T<3;T++){let M=[8,16,13][T],A=0;for(;A<s;){let w=(.53+e()*.95)*M,I=(.46+.45*Math.cos(A*.013)+.12*Math.sin(A*.037))*(i?1:.75),E=T===0?1:T===1?.89:1,S=T===0?34+e()*27+19*I:T===1?22+e()*35+I*42:9+e()*21;L(A,o-4,w,Math.max(5,S*E)),A+=w+e()*3.4}if(T===1)for(let[w,I,E,S]of[[172,20,136,3],[503,31,148,1],[656,25,115,2],[958,26,116,3],[1122,34,165,0],[1234,30,143,2],[1269,23,117,0],[1453,25,111,3],[1606,30,141,0],[1677,26,133,0],[1799,33,180,1],[1860,24,119,0],[2044,27,137,0],[2314,26,151,1],[2468,21,119,0],[2666,32,149,2],[3077,25,129,3],[3246,25,121,0],[3696,26,131,2]])L(w,o-5,I,E,S);a.globalCompositeOperation="source-atop",c(0,0,s,o,_+["9b","20","0a"][T]),a.globalCompositeOperation="source-over"}c(0,o-6,s,7,t?"#152941":"#747c91");for(let T=0;T<s;T+=2+e()*3){let M=e()<.74?l(b):l(h);c(T,o-e()*4-2,1+e()*3,1.1,t?M:"#ffdfbd"),e()<.06&&x(T,o-3,e()*16+8,M)}for(let T=0;T<s;T+=11+e()*26){let M=l([y,p,f,"#237aff",m,"#ff9134",m,d]);c(T,o-4,4+e()*11,3,t?M:"#c8bac3"),x(T+3,o-3,9+e()*10,M)}return C2(a)}function w_(n,e,t,i,s){let r=S_(t,s),o=t.route===3,{x:a,y:l,z:c}=e.points[Math.floor(e.points.length*.5)],u={city:{value:r},skyTex:i.skyTex,skyScale:i.skyScale,skyOffset:i.skyOffset,night:i.night,wet:i.wet,centre:{value:new Me(a,l,c)},spin:{value:t.reverse?.5:0},profile:{value:new Me(o?.84:t.route===0?.712:.786,o?-.04:t.route===0?-.051:-.064,o?3350:4250)}},f=new jt({uniforms:u,side:ni,depthWrite:!1,vertexShader:`
  varying vec2 waterfront;
  varying vec4 projected;
  uniform vec3 centre,profile;
  uniform float spin;
  void main(){
   vec3 ray=position/128.;
   vec3 delta=(cameraPosition-centre)/profile.z;
   float bearing=1.-uv.x+spin+dot(delta.xz,vec2(-ray.z,ray.x))*.15915494;
   float elev=(ray.y+delta.y-profile.y)/profile.x;
   waterfront=vec2(bearing,elev*651.8986);
   projected=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);
   gl_Position=projected;gl_Position.z=gl_Position.w*.99996;
  }`,fragmentShader:`
  varying vec2 waterfront;
  varying vec4 projected;
  uniform sampler2D city,skyTex;
  uniform vec2 skyScale,skyOffset;
  uniform float night,wet;
  void main(){
   float e=waterfront.y;
   if(e>248.)discard;
   vec2 sky=skyOffset+(.5+.5*projected.xy/projected.w)*skyScale;
   vec3 backdrop=pow(texture2D(skyTex,sky).rgb,vec3(.454545));
   vec3 outCol;
   float major=fwidth(e);
   if(e>=0.){
    vec4 p=texture2D(city,vec2(waterfront.x,(e+104.)/384.),-.46);
    if(p.a<.005)discard;
    outCol=mix(backdrop,p.rgb*(1.+.146*night),p.a*(.99-.034*wet));
   }else{
    // Water, compressed reflections and the wavelets crossing the warm ferry lights.
    // Two long, crossing wave envelopes. Limit the fine ripples to the
    // highest vertical frequency the current mirror/viewport can resolve.
    float x=waterfront.x*6.2831853;
    float broad=sin(61.*x+e*.18+sin(13.*x+e*.41));
    float swell=sin(142.*x-e*.13+sin(e*.67+31.*x));
    float fine=1.-smoothstep(1.,4.,major);
    float ripple=sin(e*1.51+3.*broad+swell)*fine;
    float ofs=(ripple+broad*.72+swell*.54)*(.00034-.0000046*e);
    vec4 land=texture2D(city,vec2(waterfront.x+ofs,(109.-e*1.12)/384.),.45);
    vec3 lit=texture2D(city,vec2(waterfront.x+ofs,.278),.1).rgb;
    vec3 deep=mix(vec3(.215,.356,.508),vec3(.031,.078,.155),night);
    vec3 reflected=mix(backdrop,land.rgb,land.a);
    outCol=deep*.69+reflected*(.317+ripple*.067);
    outCol+=lit*(.45+.08*broad+.18*ripple+.065*swell)*exp(.019*e)*(.44+.56*night);
    outCol+=vec3(.027,.048,.063)*(broad+ripple)*.4;
    if(night<.5)outCol+=vec3(.097,.056,.045)*(1.-wet);
   }
   gl_FragColor=vec4(outCol,1.);
  }`});f.map=r;let p=new St(new Hi(128,128,174,88,1,!0),f);p.frustumCulled=!1,p.renderOrder=8,n.add(p)}function T_(n,e,t,i,s){let r=!t.day,o=t.route===3,a=M_(r,s);a.wrapT=fi;let l=new jt({side:ni,uniforms:{estate:{value:a},fog:i.fog,night:i.night,wet:i.wet},vertexShader:`
  attribute vec3 style;
  varying vec2 st;
  varying vec3 positionW,tint;
  void main(){
   st=uv;positionW=position;tint=style;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`
  varying vec2 st;
  varying vec3 positionW,tint;
  uniform vec3 fog;
  uniform sampler2D estate;
  uniform float night,wet;
  void main(){
   float r=length(cameraPosition-positionW);
   float fade=1.-smoothstep(192.,303.,r);if(fade<.012)discard;
   vec3 col;
   if(tint.x<.5){
    col=texture2D(estate,st).rgb*tint.y;
    col*=mix(vec3(1.,.96,.88),vec3(.94,.97,1.09),night);
    if(night<.5)col+=vec3(.111,.053,.039)*(1.-wet);
    col*=.77+.28*tint.z;
   }else if(tint.x<1.5)col=tint.y*mix(vec3(.57,.5,.48),vec3(.103,.143,.217),night);
   else if(tint.x<2.5)col=mix(vec3(1.,.17,.1),vec3(.73,.94,1.),tint.y);
   else col=mix(vec3(.84,.84,.78),mix(vec3(.82,.31,.19),vec3(.32,.72,.98),tint.y),night);
   float veil=(.43+wet*.18)*smoothstep(41.,290.,r);
   col=mix(col,fog,veil);
   gl_FragColor=vec4(col,fade);
  }`,transparent:!0,depthWrite:!0});l.map=a;let c=[],u=t.reverse?1:-1,f=Math.PI*.5,p=new Map,m=e.points;for(let g=0;g<m.length;g+=o?10:22){let D=function(K,te,fe,Ae=0,oe=0){let B=V.length/3;for(let[ie,_e,re]of K)V.push(b+E*ie-S*re,w+_e,_+E*re+S*ie),F.push(te,fe,_e===0?1:.22);let se=Ae/6+.003,ne=se+.16;Y.push(se,0,ne,0,ne,oe,se,oe),G.push(B,B+1,B+2,B,B+2,B+3)},y=m[g],d=o?54+s()*122:114+s()*62,h=y.dir+(s()-.5)*.35,b=y.x+u*Math.cos(h)*d,_=y.z+u*Math.sin(h)*d,x=9+s()*9,L=x*(.56+.35*s()),T=Math.hypot(x,L)*.5+4;if(c.some(K=>Math.hypot(b-K.x,_-K.z)<K.pad+T))continue;let M=1/0,A=1/0;for(let K=0;K<m.length;K+=3){let te=m[K],fe=Math.hypot(b-te.x,_-te.z);fe<M&&(M=fe),fe<260&&(A=Math.min(A,te.y+fe*.219))}if(M<T+33)continue;c.push({x:b,z:_,pad:T});let w=Math.min(A,y.y+(o?-.09+s()*.208:-.14+s()*.15)*M),I=Math.round(h/f)*f+(s()-.5)*.24,E=Math.cos(I),S=Math.sin(I),U=Math.floor(_/156);p.has(U)||p.set(U,{pos:[],uv:[],style:[],indices:[]});let{pos:V,uv:Y,style:F,indices:G}=p.get(U),H=(K,te,fe,Ae,oe,B=1,se=0,ne=0)=>{let ie=[[se-K/2,ne-te/2],[se+K/2,ne-te/2],[se+K/2,ne+te/2],[se-K/2,ne+te/2]],_e=ie.map(([de,ce])=>[de,fe,ce]),re=ie.map(([de,ce])=>[de,Ae,ce]),le=Math.floor(s()*6);for(let de=0;de<4;de++){let ce=(de+1)%4;D([_e[de],_e[ce],re[ce],re[de]],oe,oe===2||oe===3?B:B*[.75,.89,1,.73][de],le,(Ae-fe)/65)}D(re,oe===0?1:oe,B)};if(H(x,L,-82,0,0,.87+s()*.34),H(x+.38,L+.38,0,.47,1,1.24),H(x*.57,L*.48,.48,2.72,1,1.28,-.4),o&&s()<.46){let K=s();H(x+.14,L+.14,-1.38,-1,3,K);for(let te of[-1,1])H(.18,.18,-54,0,3,K,te*x*.5,L*.5)}s()<.48&&(H(.14,.14,2.72,6.34,1,1.7),H(.45,.45,6.34,6.85,2,0))}for(let{pos:g,uv:y,style:d,indices:h}of p.values()){let b=new Ft;for(let[_,x,L]of[["position",g,3],["uv",y,2],["style",d,3]])b.setAttribute(_,new Mt(x,L));b.setIndex(h),b.computeBoundingSphere(),n.add(new St(b,l))}}function R2(n,e,t,i){if(![0,2,3].includes(t.route))return;let s=13911+941*t.route,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296;w_(n,e,t,i,r),T_(n,e,t,i,r)}function P2(n){let t=n.children.filter(m=>m.geometry?.index&&m.material.uniforms?.carId&&m.rotation.order!=="YXZ").sort((m,g)=>g.geometry.index.count-m.geometry.index.count)[0];if(!t)return null;let i=t.material.uniforms.carId.value,s=[1.03,1.03,1.1,1.04,1.09,.998,.98,1.02,1.392,1.291][i],r=t.geometry,o=r.attributes.position,a=r.index.array,l=[],c=new Map,u=[];for(let m=0;m<a.length;m+=3){let g=-100,y=-10;for(let d=0;d<3;d++){let h=a[m+d];g=Math.max(g,o.getZ(h)),y=Math.max(y,o.getY(h))}if(!(g>-s||y<.44))for(let d=0;d<3;d++){let h=a[m+d];c.has(h)||(c.set(h,u.length),u.push(h)),l.push(c.get(h))}}let f=new Ft;for(let[m,g]of Object.entries(r.attributes)){let y=g.itemSize,d=new Float32Array(y*u.length);for(let h=0;h<u.length;h++)for(let b=0;b<y;b++)d[h*y+b]=g.array[u[h]*y+b];f.setAttribute(m,new gn(d,y))}f.setIndex(l);let p=new St(f,t.material);return p.visible=!1,p}function I2(){let n=new nc,e=new cn(1,1);n.index=e.index,n.attributes.position=e.attributes.position,n.attributes.uv=e.attributes.uv;let t=120,i=new Float32Array(4*t),s=148,r=()=>(s=Math.imul(1103515245,s)+12345>>>0)/4294967296;for(let a=0;a<t;a++)i.set([a%2*2-1,(a+r())/t,r()-.5,r()],a*4);n.setAttribute("seed",new zl(i,4)),n.instanceCount=t;let o=new St(n,new jt({uniforms:{water:{value:new qt}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 seed; varying vec2 v;varying vec4 billow;uniform vec4 water;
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
   void main(){float a=clamp(1.-dot(v,v),0.,1.);gl_FragColor=vec4(billow.rgb,billow.a*a*a);}`}));return o.renderOrder=2,o.frustumCulled=!1,o.visible=!1,o}var L2="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",A_=`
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
}`,E_=`
precision highp float;
varying vec2 vUv;
uniform sampler2D viewMap,glowMap;
uniform vec2 pixel;
uniform float wet,night,pace,hasGlow,shine;
uniform vec4 cabin;
uniform sampler2D demister;
`+Ym+`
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
 if(cabin.w>.5){
   // Reflection of the upper pad and demister louvers in laminated glass.
   // Attenuate it in the driving line, most visible against dark foliage.
   vec2 panel=vec2((q.x-.5)*cabin.x*.462+.504+cabin.y,(q.y-.376)*4.88+cabin.z);
   panel.y+=.28*(panel.x-.38)*(panel.x-.38);
   if(panel.y>.0&&panel.y<1.&&panel.x>0.&&panel.x<1.){
     vec3 ghost=texture2D(demister,panel).rgb;
     float fresnel=smoothstep(.045,.49,abs(panel.x-.512));
     vec3 warm=vec3(.96,.59,.28),cool=vec3(.43,.67,.93);
     vec3 bounced=mix(vec3(1.,.85,.65),cool,night)+warm*shine*night*1.35;
     col=col*(1.-ghost.g*(.055+.145*fresnel))+ghost.r*bounced*(.026+.093*fresnel)*(.91+.45*night);
   }
   // Graduated tint strip and a fine ceramic dot border across the top.
   float top=q.y+.019*pow(abs(2.*q.x-1.),2.);
   col*=1.-smoothstep(.847,1.065,top)*vec3(.37,.19,.112);
   if(top>.934){
    vec2 row=vec2(q.x*cabin.x,top)*134.;
    row.x+=.5*mod(floor(row.y),2.);
    float d=length(fract(row)-.5);
    col*=1.-.68*(1.-smoothstep(-.054,.07,d-.39*smoothstep(.934,.987,top)));
   }
 }
 col*=1.-border*(.074+.063*night);
 // Passing lamps leave a faint warm veil on the lower windscreen.
 col+=shine*night*vec3(.052,.028,.009)*smoothstep(.05,.49,.63-q.y);
 gl_FragColor=vec4(col,1.);
}`;function D2(n,e,t){if(n&&n.image.width===e&&n.image.height===t)return n;n?.dispose();let i=new Ol(e,t);return i.magFilter=i.minFilter=Nn,i.generateMipmaps=!1,i}function C_(){let n=document.createElement("canvas");n.width=768,n.height=160;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,160);for(let[s,r]of[[0,"#000"],[.21,"#030000"],[.47,"#331000"],[.625,"#542300"],[.94,"#210900"],[1,"#000"]])t.addColorStop(s,r);e.fillStyle=t,e.fillRect(0,0,768,160),e.save(),e.translate(244,82),e.transform(1,.015,.32,.86,0,0),e.beginPath(),e.moveTo(-152,0),e.lineTo(148,0),e.lineTo(137,18),e.lineTo(-134,18),e.closePath(),e.fillStyle="#023500",e.fill(),e.strokeStyle="#a51300",e.lineWidth=1.4,e.stroke(),e.fillStyle="#870800";for(let s=-133;s<=133;s+=6)e.fillRect(s,3,1.65,13);e.restore(),e.save(),e.translate(164,78),e.rotate(-.09),e.fillStyle="#990300",e.fillRect(-115,-16,231,1.6),e.fillStyle="#007800",e.fillRect(-115,-14,231,2),e.fillStyle="#982000";for(let s=-112;s<111;s+=6)e.fillRect(s,-10,4,1.45);e.restore();for(let s=0;s<2;s++){e.save(),e.translate(s?566:80,99),e.transform(1,s?-.27:.3,0,1,0,0);for(let r=-3;r<=3;r++)e.fillStyle="#026200",e.fillRect(-20,r*4,42,3),e.fillStyle="#9c0c00",e.fillRect(-20,r*4,42,1);e.restore()}return new Vn(n)}var vc=class{constructor(){this.screen=new cs,this.cam=new ws(-1,1,1,-1,.1,2),this.cam.position.z=1,this.rain=new Yh;let e=this.u={viewMap:{value:null},glowMap:{value:null},pixel:{value:new nt},demister:{value:C_()},cabin:{value:new qt},wet:{value:0},night:{value:0},pace:{value:0},shine:{value:0},hasGlow:{value:0},...this.rain.uniforms},t=i=>new jt({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:L2,fragmentShader:i});this.bright=t(A_),this.compose=t(E_),this.mesh=new St(new cn(2,2),this.compose),this.mesh.frustumCulled=!1,this.screen.add(this.mesh)}draw(e,t,i,s,r,o,a,l=!1){let c=e.domElement.width,u=e.domElement.height,f=this.u;this.input=D2(this.input,c,u),e.copyFramebufferToTexture(this.input),f.viewMap.value=this.input,f.wet.value=+s,f.night.value=+!i,f.pixel.value.set(1/c,1/u),f.cabin.value.set(c/u,(t.steer||0)*.008,(t.brake||0)*.063,l&&a>0?1:0),f.pace.value=Math.max(0,Math.min(1,(t.speed-54)/112));let p=(t.s+o*.5)%o-o*.5;if(f.shine.value=Math.exp(-.022*p*p),s&&this.rain.update(r,c,u,t,i),f.hasGlow.value=a>0?1:0,a){let m=this.glow||(this.glow=new xi(8,8,{depthBuffer:!1,magFilter:Nn,minFilter:wi,generateMipmaps:!0}));m.setSize(Math.ceil(c/4),Math.ceil(u/4)),this.mesh.material=this.bright,e.setRenderTarget(m),e.render(this.screen,this.cam),e.setRenderTarget(null),f.glowMap.value=m.texture}this.mesh.material=this.compose,e.render(this.screen,this.cam)}dispose(){this.u.demister.value.dispose(),this.input?.dispose(),this.glow?.dispose(),this.bright.dispose(),this.compose.dispose(),this.mesh.geometry.dispose(),this.rain.dispose()}},cu=class{constructor(){this.tex={value:null},this.scene=new cs,this.cam=new ws(-1,1,1,-1,.1,2),this.cam.position.z=1,this.main=new St(new cn(2,2),new jt({uniforms:{rear:this.tex},vertexShader:L2,depthTest:!1,depthWrite:!1,fragmentShader:`
   uniform sampler2D rear;varying vec2 vUv;
   void main(){
    vec2 v=vUv-.5;
    vec2 corner=abs(v*vec2(4.18,1.))-vec2(1.98,.39);
    float edge=length(max(corner,0.))+min(max(corner.x,corner.y),0.)-.11;
    if(edge>.0)discard;
    vec3 c=texture2D(rear,.5+v*vec2(.678,.762)).rgb;
    c*=vec3(.924,.97,1.008)*(1.-.48*dot(v,v));
    c+=vec3(.01,.017,.022)+.033*smoothstep(.55,.94,vUv.y);
    vec3 casing=mix(vec3(.021,.026,.035),vec3(.165,.175,.20),smoothstep(.05,.55,v.y));
    c=mix(c,casing,smoothstep(-.042,-.023,edge));
    gl_FragColor=vec4(c,1.);
   }`})),this.main.frustumCulled=!1,this.scene.add(this.main)}capture(e,t,i,s){let r=e.domElement.width,o=e.domElement.height,a=Math.min(r,Math.round(Math.min(r*.59,o*1.24,s?692:390))),l=Math.round(a/4.68);i.aspect=a/l,i.fov=33,i.updateProjectionMatrix(),i.projectionMatrix.elements[0]*=-1,e.setViewport(0,0,a,l),e.setScissor(0,0,a,l),e.setScissorTest(!0),e.render(t,i),this.tex.value=D2(this.tex.value,a,l),e.copyFramebufferToTexture(this.tex.value),e.setScissorTest(!1),e.setViewport(0,0,r,o)}draw(e){let t=e.domElement.width,i=e.domElement.height,s=Math.floor(Math.min(.234*t,.475*i)),r=Math.floor(s/4.18);e.autoClear=!1,e.setViewport(Math.round((t-s)/2),Math.floor(.966*i-r),s,r),e.render(this.scene,this.cam),e.setViewport(0,0,t,i),e.autoClear=!0}dispose(){this.main.geometry.dispose(),this.main.material.dispose(),this.tex.value?.dispose()}};function U2(n,e,t,i){let s=new rn,r=new rn,o=e?.paint??[15471911,3159618,15330281,16499501,1595327,16117474,16409630,3171803,1289129,11264540][n],a=new Wi({color:1316380,shininess:29,specular:7436679}),l=new St(new Hi(.022,.044,.197,10),a);l.position.set(.847,.855,-.598),l.rotation.set(-.21,.1,-1.17),s.add(l),s.add(r),r.position.set(.986,.901,-.564),r.rotation.set(-.096,-.55,.04,"YXZ");let c=new Qs;c.moveTo(-.124,-.008),c.quadraticCurveTo(-.126,.053,-.09,.057),c.bezierCurveTo(-.052,.067,.062,.073,.101,.052),c.quadraticCurveTo(.124,.04,.117,-.014),c.quadraticCurveTo(.112,-.053,.092,-.055),c.lineTo(-.079,-.059),c.quadraticCurveTo(-.127,-.058,-.124,-.008);let u=new yo(c,{depth:.05,bevelSegments:4,bevelSize:.009,bevelThickness:.014,curveSegments:10}),f=new Wi({color:o,shininess:55,specular:8948110}),p=new St(u,f);p.position.z=-.066,r.add(p);let m=new St(new $l(c,16),a);m.position.z=.001,r.add(m);let g=new St(m.geometry,new jt({uniforms:{rear:t,wet:{value:+i}},vertexShader:"varying vec2 v; void main(){v=position.xy*vec2(4.,7.9)+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D rear; uniform float wet; varying vec2 v; void main(){
    vec2 uv=vec2(.735,.483)+(v-.5)*vec2(.385,.91);
    uv.x+=.032*(v.x-.5)*abs(v.y-.5);
    vec3 rgb=texture2D(rear,uv).rgb*vec3(.82,.94,1.);
    rgb+=vec3(.039,.06,.078)+.063*smoothstep(.53,1.,v.y);
    if(wet>.5){
     vec2 cells=v*vec2(22.,10.);
     vec2 cell=floor(cells);
     float seed=fract(sin(dot(cell,vec2(27.16,61.12)))*2793.29);
     vec2 rel=fract(cells)-vec2(.26+.52*seed,.29+.34*fract(seed*11.6));
     float dist=length(rel*vec2(1.,.8));
     float bead=(1.-smoothstep(.072,.14,dist))*smoothstep(.49,.88,seed);
     vec3 drop=texture2D(rear,uv+rel*.65).rgb;
     rgb=mix(rgb,drop*.52+vec3(.36,.47,.56)*smoothstep(-.02,.045,rel.y),bead*.76);
    }
    rgb*=1.-.23*pow(max(0.,length(v-.5)*1.51),4.);
    gl_FragColor=vec4(rgb,1.);
  }`}));return g.scale.set(.955,.908,1),g.position.z=.002,r.add(g),s}var{min:fu,max:R_,sin:Gn,cos:hr,PI:fr}=Math,ur=fr*2,$i=(n,e,t)=>new Me(n,e,t),P_=[14892589,15241255,15812422,16760884,5608677,14335640,16413464,4752099,5429967,14099228],Xr=2567481,$a=1514532,xc=987415,zo=4673630,hu=3620169,uu=14738399;function k2(){let n=[],e=[],t=[];function i(o,a,l,c,u){let f=n.length/3,p=new It(c);for(let m=0;m<=a;m++)for(let g=0;g<=o;g++){let y=g/o,d=m/a,h=l(y,d),b=u?u(y,d):1;if(n.push(h.x,h.y,h.z),e.push(p.r*b,p.g*b,p.b*b),g&&m){let _=f+g+(o+1)*m,x=_-o-2;t.push(x,x+1,_,_,_-1,x)}}}function s(o,a,l,c=12,u=8,f=$i(0,1,0),p=1,m=null){let g=new Ur(o.map(h=>$i(...h))),y=[];for(let h=0;h<=c;h++){let b=h/c,_=g.getPoint(b),x=g.getTangent(b),L=new Me().crossVectors(x,f).normalize();f=new Me().crossVectors(L,x).normalize(),y.push([_,f,L,typeof a=="number"?a:a(b)])}let d=(h,b,_=0)=>{let x=b*c,L=Math.min(Math.floor(x),c-1),T=hr(ur*h),M=Gn(ur*h)*p,A=([w,I,E,S])=>w.clone().addScaledVector(I,(S+_)*T).addScaledVector(E,(S+_)*M);return x===L?A(y[L]):A(y[L]).lerp(A(y[L+1]),x-L)};return i(u,c,d,l,m),d}function r(){let o=new Ft;return o.setAttribute("position",new Mt(n,3)),o.setAttribute("color",new Mt(e,3)),o.scale(.001,.001,.001),o.setIndex(t),o.computeVertexNormals(),o}return{patch:i,tube:s,finish:r}}function I_(n){let{patch:e,tube:t,finish:i}=k2(),s=$i(1,0,0),r=[[32,11.6,1],[10,11.8,1.02],[-11,10.9,.986],[-30,9.6,.922]];for(let d=0;d<4;d++){let[h,b,_]=r[d],x=-.00287*h*h,T=[[18+x,h*.78-15,37],[23+x,h-4,30],[29+x,h,22],[30+x,h,8],[29+x,h,-6],[23+x,h,-17],[10+x,h,-25],[-3+x,h+1,-27],[-13+x,h+4,-22]].map(([M,A,w])=>[M*_,A,w*_]);t(T,M=>b*(1+.15*hr(M*fr))*(M>.88?Math.sqrt(1-((M-.88)/.121)**2):1),hu,15,10,$i(0,1,0),1.04,(M,A)=>(.53+.44*fu(1,A*6))*(.57+.43*(1-hr(M*ur)**8))),t([[26+x,h*.88-7,38*_],[34+x,h-3,32*_],[38+x,h-1,20*_],[39+x,h,11*_]],M=>8.7*Gn(.1+M*2.92)**.45,d===0||d===3?zo:Xr,7,8,$i(0,1,0),.57),t([[32+x,h*.96-2,36*_],[36+x,h,26*_],[39+x,h,18*_]],1.5,d===0?n:zo,5,5)}let o=[[1,21,-3,14,39],[12,19,-2,17,45],[21,13,-3,24,46],[31,9,-6,30,44],[43,15,-16,34,43],[55,27,-30,34,40],[66,40,-46,31,35],[76,47,-58,29,31]],a=o[0].map((d,h)=>o.map(b=>b[h])),l=(d,h)=>{let b=h*(o.length-1),_=fu(Math.floor(b),o.length-2),x=b-_,L=a[d][_],T=a[d][_+1],M=(T-a[d][R_(0,_-1)])*.5,A=(a[d][fu(o.length-1,_+2)]-L)*.5;return L+(T-L)*x*x*(3-2*x)+x*(1-x)*((1-x)*M-x*A)},c=(d,h,b=0)=>{let _=l(0,h),x=l(1,h),L=l(2,h),T=l(3,h),M=l(4,h),A=1+b*.025;return $i(x+T*A*hr(d),L+M*A*Gn(d),_+b*.38)};e(28,16,(d,h)=>c(d*ur,h),Xr,(d,h)=>.45+.54*fu(1,h*2));let f=((d,h,b,_,x=.82)=>{let L=(T,M)=>c((T-.5)*d+h(M),b(M),x);return e(15,10,L,_,(T,M)=>.74+.26*Gn(T*fr)),L})(2.33,d=>1.38+.28*d,d=>.4+d*.5,hu,1.8),p=(d,h,b,_,x,L=12)=>{let T=[];for(let M=0;M<=L;M++)T.push(d(h+(b-h)*M/L).toArray());t(T,_,x,L,5,$i(0,0,1))};p(d=>f(.68,d),0,1,1.08,n),p(d=>f(.19,d),0,1,.92,xc),p(d=>f(.79,d),0,1,.96,xc),p(d=>f(.805,d),.1,.97,.64,zo);for(let d=0;d<7;d++)p(h=>f(.639,h),d/7+.018,d/7+.102,.46,uu,2);let m=(d,h,b=.81)=>f(d,h).add($i(-.16*b,.76*b,.86*b));e(14,4,(d,h)=>m(.12+.55*d,.12+h*.129-.045*Gn(d*fr)),n),e(14,2,(d,h)=>m(.12+.55*d,.24+h*.052-.045*Gn(d*fr)),uu);for(let d of[-1,1])e(6,3,(h,b)=>m(.454+d*.148*h,.57-.129*h+.075*b),uu),e(6,3,(h,b)=>m(.454+d*.104*h,.65-.09*h+.054*b),n);for(let d=0;d<6;d++)for(let h=0;h<3;h++){let b=.258+d*.052,_=.307+h*.059;e(5,1,(x,L)=>m(b+.015*L*hr(ur*x),_+.021*L*Gn(ur*x)),xc)}t([[27,-32,53],[11,-13,47],[-6,6,36],[-16,24,29],[-21,35,17]],d=>17-7*d,Xr,12,10,s,.93,(d,h)=>.61+.36*h);let g=t([[28,-35,60],[12,-18,55],[-4,3,44],[-15,15,37],[-23,24,29],[-24,30,19],[-23,34,9],[-23,34,.2]],d=>(17.5-5*d)*(d<.13?.32+.68*d/.13:d>.83?Math.sqrt(1-((d-.83)/.1701)**2):1),hu,23,14,s,.93,(d,h)=>(.74+.24*h)*(.86+.14*Gn(h*9))),y=(d,h,b=.8)=>g(.71+.228*d-.065*h,.22+h*.55,b);e(8,12,(d,h)=>y(d,h),3817549,(d,h)=>.64+.36*Gn(fr*d));for(let d=0;d<3;d++)p(h=>y(h,.455+d*.075-.036*Gn(fr*h),1),.03,.87,.63,$a,9);p(d=>y(.025,d,1.08),0,.97,.63,xc,14),p(d=>y(.875,d,1.03),0,.79,.68,n,12);for(let d=0;d<7;d++)p(h=>y(.124,h,1.07),d/7+.011,d/7+.089,.39,zo,2);return t([[-27,18,41],[-23,28,41],[-16,33,36],[-12,31,29]],1.06,Xr,8,4),t([[-25,16,46],[-19,24,45],[-12,29,40],[-7,29,31]],1.05,Xr,8,4),i()}function L_(n){let{patch:e,finish:t}=k2(),i=(o,a,l,c,u,f=1)=>{e(32,f,(p,m)=>{let g=ur*p,y=l+(c-l)*m;return $i(hr(g)*y,Gn(g)*y,o+a*m)},u,(p,m)=>.7+.3*Gn((.12+.76*m)*fr))};i(-16,12,32,41,$a,3),i(-6,15,42,43,Xr,3),i(2,3,43,43.7,uu),i(5,7,43.8,44.3,n),i(12,5,44.2,43,$a),i(17,33,43,41,hu,4),i(18,2,43.3,43.2,zo);let s=(o,a,l,c,u,f=1)=>{e(f,2,(p,m)=>{let g=ur*(o+(a-o)*p);return $i(hr(g)*43.72,Gn(g)*43.72,l+c*m+3*p)},u)};s(.094,.391,29,12,$a,14),s(.106,.115,29,11,n,2);for(let o=0;o<12;o++)s(.118+o*.022,.129+o*.022,38,1.5,zo);for(let o=0;o<3;o++)i(24+o*5,2,43,43,xc);i(49,4,43,43,Xr),i(53,10,42,40,$a);let r=(o,a)=>{let l=45+315*a,c=o*ur,u=Gn(l*.125+2*Gn(c*3))+Gn(l*.064-3*hr(c*2)),f=Math.min(1,a*8),p=48+a*12+f*(3.2*u+Gn(c*11+.4*l/21)*2);return $i(hr(c)*p,Gn(c)*p,l)};e(28,25,r,Xr,(o,a)=>.84+.17*Gn(a*21*fr+Gn(o*13))),i(42,4,41,49,$a,3);for(let o of[.208,.409])e(2,18,(a,l)=>{let c=r(o+.009*a,l*.63);return c.x*=1.027,c.y*=1.027,c},zo);return t()}function N2(n,e={}){let t=new rn,i=br(e)?.accent??P_[n];t.rotation.x=-.366,t.position.set(.365,.779,-.157);let s=new Wi({vertexColors:!0,shininess:23,specular:2566189,side:un}),r=new It(i);s.onBeforeCompile=f=>{f.vertexShader=`varying vec3 weave;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
weave=position;`),f.uniforms.gloveTint={value:r},f.fragmentShader=`varying vec3 weave;uniform vec3 gloveTint;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    // Woven twill and a fine pebble grain in grip-local space.
    vec3 coord=weave*vec3(715.,650.,700.);
    vec3 nap=fract(floor(coord)*vec3(.0977,.085,.114));
    nap+=dot(nap,nap.zyx+34.4);
    vec2 grain=fract((nap.xy+nap.yz)*nap.zx)-.5;
    float diag=dot(coord,vec3(.58,.67,-.59));
    float twill=(.5-abs(fract(diag*.73)-.5))*(1.-smoothstep(.48,1.41,fwidth(diag)));
    diffuseColor.rgb*=.88+.37*grain.x+.27*twill;
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   normal=normalize(normal+vec3(grain*.11,0.));
  `).replace("#include <opaque_fragment>",`
   vec3 eye=normalize(vViewPosition);
   float edge=1.-clamp(dot(normal,eye),0.,1.);
   vec3 nrm=inverseTransformDirection(normal,viewMatrix);
   float rim=smoothstep(.34,.88,nrm.y);
   // Interior ambient occlusion from the grip, plus clear grazing
   // highlights on the fingers against the dark rim.
   float ao=.64+.36*smoothstep(.008,.045,weave.z);
   ao*=.74+.26*smoothstep(.009,.033,length(weave.xz));
   outgoingLight+=vec3(.052,.065,.090)*(edge*edge*.55+.35*rim)*(.89+.55*grain.y);
   outgoingLight+=gloveTint*(.012*rim+.006*edge)*(.79+.23*grain.y);
   outgoingLight*=ao;
   #include <opaque_fragment>
  `)};let o=I_(i),a=L_(i),l=[];for(let f of[-1,1]){let p=new rn,m=new St(o,s),g=new St(a,s);p.scale.x=f,p.add(m,g),t.add(p),m.position.x=.17,g.position.set(.214,-.046,.075),l.push({side:f,group:p,sleeve:g})}let c=$i(0,0,1),u=new Me;return t.userData.drive=(f,p)=>{for(let{side:m,group:g,sleeve:y}of l){let d=p*m,h=.349+(d<0?d:.79*Math.tanh(d/.79));g.rotation.z=m*h,u.set(.344,-.372,.41).applyAxisAngle(c,-h).sub(y.position),y.quaternion.setFromUnitVectors(c,u.normalize())}},t.userData.drive({},0),t}function F2(n,e={}){let t=new rn,i=new rn;t.add(i),t.userData.shell=i;let{cos:s,sin:r,PI:o,abs:a,max:l,min:c,pow:u}=Math,f=2*o,p=(N,k,ve)=>N+(k-N)*ve,m=[0,1,6,8,9].includes(n),g=[4,5].includes(n),y=[1,6,8].includes(n),d=[2,3,5,7,9].includes(n),h=790549,b=395277,_=1514274,x=4870236,L=11647166,T=br(e),M=T?.accent??[14366006,16750901,12784178,15705889,5608677,14335640,16413464,4752099,5429967,14099228][n],A=T?.trim??[7937316,3752012,4542817,3816517,3755624,7884857,8140578,2702948,2248273,7873844][n],w=T?.seat??[2566452,2237740,3160137,3356479,3160904,5783089,2631723,2633789,2370098,3093817][n],I=["T24","T24  S","R32","K16","S30","H16","V13","X20","M20","F18"][n],E=n===1||n===6||n===0?10032927:3224891,S=new Map;function U(N){return S.has(N)||S.set(N,new It(N).toArray()),S.get(N)}let V=document.createElement("canvas");V.width=V.height=512;let Y=V.getContext("2d");Y.fillStyle="#fff",Y.fillRect(0,0,512,512);for(let N=3;N<254;N+=8)for(let k=2+(N%16<8?0:4);k<256;k+=8)Y.fillStyle="#757575",Y.fillRect(k,N,2,2),Y.fillStyle="#c1c1c1",Y.fillRect(k,N+2,2,1);for(let N=0;N<512;N+=12)Y.fillStyle="#383838",Y.fillRect(N,273,12,27),Y.fillStyle="#fff",Y.fillRect(N+2,275,8,23);Y.fillStyle="#"+w.toString(16).padStart(6,"0"),Y.fillRect(0,338,512,174),Y.fillStyle="#ece9dd",Y.font="italic 900 95px Arial,sans-serif",Y.textAlign="center",Y.fillText(I,256,445),Y.fillStyle="#"+M.toString(16).padStart(6,"0");for(let N=0;N<3;N++){let k=173+N*54;Y.beginPath(),Y.moveTo(k,460),Y.lineTo(k+41,460),Y.lineTo(k+34,472),Y.lineTo(k-7,472),Y.fill()}let F=2279,G=Y.createImageData(232,248);for(let N=0;N<G.data.length;N+=4){F=Math.imul(F,1664525)+1013904223>>>0;let k=220+(F>>>27);G.data.set([k,k,k,255],N)}Y.putImageData(G,269,4);let D=new Vn(V);D.colorSpace=ln,D.anisotropy=4;let H=new Wi({vertexColors:!0,map:D,side:un,shininess:17,specular:1316378}),K=[],te=[],fe=[],Ae=[];function oe(N){let k=new Ft;k.setAttribute("position",new Mt(K,3)),k.setAttribute("color",new Mt(te,3)),k.setAttribute("uv",new Mt(fe,2)),k.setIndex(Ae),k.computeVertexNormals(),N.add(new St(k,H)),K=[],te=[],fe=[],Ae=[]}let B=[465,315,0,0],se=[273,10,219,235],ne=[5,5,245,245],ie=[2,276,508,20],_e=[507,342,-502,167];function re(N,k,ve,Se,Ce=B,Ue=null){let Ze=K.length/3;for(let Be=0;Be<=k;Be++)for(let He=0;He<=N;He++){let Xe=He/N,Ie=Be/k;K.push(...ve(Xe,Ie,He,Be));let We=U(Se),et=Ue?Ue(Xe,Ie):1;if(te.push(We[0]*et,We[1]*et,We[2]*et),fe.push((Ce[0]+Ce[2]*Xe)/512,1-(Ce[1]+Ce[3]*(1-Ie))/512),He&&Be){let Ke=Ze+Be*(N+1)+He;Ae.push(Ke-N-2,Ke-N-1,Ke,Ke,Ke-1,Ke-N-2)}}}let le=(N,k,ve)=>[p(N[0],k[0],ve),p(N[1],k[1],ve),p(N[2],k[2],ve)];function de(N,k,ve,Se,Ce,Ue){re(1,1,(Ze,Be)=>le(le(N,k,Ze),le(Se,ve,Ze),Be),Ce,Ue)}function ce(N,k,ve,Se,Ce,Ue,Ze){let Be=N-Se/2,He=N+Se/2,Xe=k-Ce/2,Ie=k+Ce/2,We=ve-Ue/2,et=ve+Ue/2;for(let Ke of[Be,He])de([Ke,Xe,We],[Ke,Ie,We],[Ke,Ie,et],[Ke,Xe,et],Ze);for(let Ke of[Xe,Ie])de([Be,Ke,We],[He,Ke,We],[He,Ke,et],[Be,Ke,et],Ze);for(let Ke of[We,et])de([Be,Xe,Ke],[He,Xe,Ke],[He,Ie,Ke],[Be,Ie,Ke],Ze)}function W(N,k,ve,Se,Ce=8){let Ue=new Me(...k).sub(new Me(...N)).normalize(),Ze=Ue.clone().cross(a(Ue.x)>.8?new Me(0,1,0):new Me(1,0,0)).normalize(),Be=Ue.clone().cross(Ze);re(Ce,1,(He,Xe)=>{let Ie=le(N,k,Xe);return new Me(...Ie).addScaledVector(Ze,ve*s(f*He)).addScaledVector(Be,ve*r(f*He)).toArray()},Se)}let Te=N=>Math.sign(N)*u(a(N),.59);function Ee(N,k,ve=16){re(ve,N.length-1,(Se,Ce,Ue,Ze)=>{let[Be,He,Xe,Ie,We]=N[Ze];return[Be+Ie*Te(r(f*Se)),He,Xe+We*Te(s(f*Se))]},k,se,(Se,Ce)=>.67+.41*r(Ce*o))}function Ne(N,k,ve,Se,Ce,Ue,Ze,Be=20){re(Be,3,(He,Xe,Ie,We)=>[N+Se*Ce*[0,.73,1,1][We],k+Ue*[.9,1,.94,.001][We]*s(f*He),ve+Ue*[.9,1,.94,.001][We]*r(f*He)],Ze)}function Le(N){let k=N*.365,ve=g?-.012:0;ce(k,.308,.117,.351,.159,.535,h);for(let Be of[-1,1])ce(k+Be*.139,.238,.125,.037,.06,.604,x);ce(k,.223,-.372,.491,.009,.503,_);for(let Be of[-1,1])ce(k+Be*.236,.229,-.373,.003,.002,.461,A);for(let Be=0;Be<6;Be++)ce(k,.23,-.51+.033*Be,.294,.003,.012,h);Ee([[k,.358,.117,.193,.232],[k,.405,.123,.219,.267],[k,.452,.12,.221,.25],[k,.465,.115,.198,.23],[k,.466,.115,0,0]],_);for(let Be=0;Be<4;Be++)re(6,4,(He,Xe)=>[k+(He-.5)*.287,.481+.014*r(Xe*o)+.02*(2*He-1)**2,-.124+.123*Be+Xe*.12],w,ne);function Se(Be,He,Xe=0){let Ie=(He-.438)/.457;return[k+Be*(.142+.012*Ie),He,.37+.119*Ie-.032*r(o*Ie)+.018*Be*Be+Xe]}let Ce=g?6:m?3:4;for(let Be=0;Be<Ce;Be++)re(10,6,(He,Xe)=>Se(He*2-1,.438+.457*(Be+Xe*.978)/Ce,-.014*r(o*Xe)),Be===Ce-1&&(m||T)?A:w,ne,(He,Xe)=>(.78+r(o*He)*.22)*(.64+.36*r(o*Xe)**.4));Ee([[k,.415,.42,.169,.066],[k,.68,.486,.186,.07],[k,.857,.553,.19,.063],[k,.893,.555,.179,.058],[k,.897,.555,0,0]],h);for(let Be of[-1,1]){let He=k+Be*.17;Ee([[He,.427,.113,.046,.225],[He,.481,.108,.058,.241],[He,.53,.139,.05,.199],[He,.565,.222,.047,.13],[He,.591,.262,.021,.088],[He,.6,.271,0,0]],m||T?A:w);let Xe=[[.436,.164,.377,.052,.085],[.574,.172,.357,.06,.111],[.676,.178,.369,.054,.105],[.777,.176,.436,.046,.072],[.819,.178,.445,.052,.067],[.895,.18,.469,.06,.072],[.932,.173,.49,.051,.066],[.974,.148,.51,.048,.063],[1.01,.12,.516,.038,.055],[1.021,.11,.517,.028,.032]];Ee(Xe.map(([We,et,Ke,X,ye])=>[k+Be*et,We,Ke,X,ye]),m||T?A:w,18),re(Xe.length-1,1,(We,et,Ke)=>{let[X,ye,O,Z,z]=Xe[Ke];return[k+Be*(ye+(et-.5)*.004),X,O-z-.0012]},M,ie),re(Xe.length-1,1,(We,et,Ke)=>{let[X,ye,O,Z,z]=Xe[Ke];return[k+Be*(ye+Z+.001),X,O-z*.16+(et-.5)*.004]},m?M:x,ie),re(15,1,(We,et)=>Se(Be*(.76+.022*et),.451+We*.43,-.016),M,ie);let Ie=k+Be*.199;Ne(Ie,.44,.332,Be,.021,.041,h),Ne(Ie+Be*.017,.44,.332,Be,.009,.025,x,12),Ne(Ie+Be*.025,.44,.332,Be,.003,.021,h,12);for(let We=0;We<3;We++)ce(Ie+Be*.029,.44,.323+.009*We,.003,.018,.003,x);if(Be!==N){ce(k+Be*.212,.609,.352,.004,.033,.061,h);for(let We=0;We<3;We++)ce(k+Be*.215,.611,.343+.008*We,.004,.015,.004,We===2?x:M)}}if(g){ce(k,.914,.55,.351,.067,.127,w);for(let Be of[-1,1])W([k+Be*.069,.94,.533],[k+Be*.069,1.02,.533],.008,L)}else{for(let Be of[-1,1]){let He=(Ie,We,et)=>{let Ke=Te(s(f*Ie)),X=Te(r(f*Ie));return[k+Be*(.063+Ke*(.034+We)),.934+ve+X*(.019+We*.54)+Ke*.003,et+X*.003]};re(32,3,(Ie,We,et,Ke)=>He(Ie,[.015,.012,.004,0][Ke],[.477,.454,.454,.464][Ke]),x),re(32,1,(Ie,We)=>He(Ie,0,.464+We*.117),h);let Xe=(Ie,We)=>{let et=s(f*Ie),Ke=r(f*Ie),X=1/l(a(et),a(Ke)),ye=[k+Be*(.063+.063*et*X),.934+ve+.048*Ke*X,.484+.007*Ke*X];return le(He(Ie,.011,.469),ye,We)};re(32,1,Xe,w),re(32,1,(Ie,We)=>{let et=Xe(Ie,We);return et[2]=.581-.002*We,et},h),re(32,1,(Ie,We)=>{let et=Xe(Ie,1);return et[2]=p(et[2],.58,We),et},_)}for(let Be of[-1,1])ce(k+Be*.137,.935+ve,.538,.034,.101,.102,w)}let Ue=g?1.155:m?1.201:1.18,Ze=g?.992:.974;Ee([[k,Ze-.006,.553,0,0],[k,Ze,.553,.105,.054],[k,Ze+.026,.553,g?.145:.127,.072],[k,1.065,.553,g?.145:.121,.074],[k,Ue-.035,.552,g?.145:.118,.071],[k,Ue-.012,.553,.106,.061],[k,Ue,.553,.084,.044],[k,Ue+.003,.553,0,0]],w,24),re(8,3,(Be,He)=>[k+(Be-.5)*.163,1.052+He*.057,.4777+.005*(2*Be-1)**4],16777215,_e);for(let Be of[-1,1])re(5,1,(He,Xe)=>[k+Be*(.092+.003*Xe),1.014+He*.11,.485+.008*(2*He-1)**2],M,ie);ce(k-N*.228,.501,.285,.037,.081,.066,h),ce(k-N*.228,.544,.285,.031,.01,.047,12262932)}ce(0,.182,.236,1.59,.077,2.36,b),ce(0,.312,.548,.204,.185,.63,h),ce(0,.455,.479,.188,.127,.473,_),Ee([[0,.509,.477,.089,.224],[0,.526,.477,.095,.226],[0,.541,.477,.09,.222],[0,.546,.477,.081,.204],[0,.547,.477,0,0]],w,24);for(let N of[-1,1])re(1,1,(k,ve)=>[N*(.066+.003*ve),.548,.331+.29*k],M,ie);if(ce(0,.528,.245,.062,.012,.009,x),ce(0,.5,1.375,1.543,.665,.407,_),ce(0,.83,1.416,1.553,.045,.485,h),d){ce(0,.428,.982,1.437,.214,.478,w),ce(0,.699,1.246,1.421,.381,.14,w),Ee([[0,.527,1.11,.148,.083],[0,.561,1.126,.153,.098],[0,.832,1.19,.149,.087],[0,.875,1.19,.122,.067],[0,.88,1.192,0,0]],w,24),ce(0,.812,1.093,.071,.017,.011,h),ce(0,.812,1.086,.056,.006,.004,x);for(let N of[-1,1])W([N*.106,.813,1.1],[N*.106,.569,1.036],.0017,A,4),ce(N*.127,.552,1.021,.045,.026,.045,h),ce(N*.127,.566,1.021,.034,.005,.022,9508376)}else{ce(0,.472,1.061,1.491,.658,.411,_);for(let N of[-1,1]){W([N*.683,.684,1.244],[-N*.683,1.031,.945],.022,y?A:x,10);for(let k=0;k<3;k++){let ve=.722+.02*k;W([N*.683*(1-2*ve),p(.684,1.031,ve),p(1.244,.945,ve)],[N*.683*(1-2*(ve+.011)),p(.684,1.031,ve+.011),p(1.244,.945,ve+.011)],.0228,k===0?M:h,10)}ce(N*.678,1.023,.951,.108,.058,.059,h),W([N*.678,1.023,.951],[N*.678,.787,1.007],.019,_)}ce(0,.858,1.093,.081,.045,.056,h);for(let N of[-1,1])W([N*.021,.858,1.061],[N*.021,.858,1.056],.006,x,6);for(let N of[-1,1])ce(N*.067,.664,.853,.125,.124,.024,h);for(let N of[-1,1])for(let k=0;k<5;k++)ce(N*.067,.619+k*.021,.84,.109,.007,.009,_)}for(let N of[-1,1]){if(Le(N),d){let ve=N*.37;for(let Se=0;Se<5;Se++)re(8,4,(Ce,Ue)=>[ve+(Ce-.5)*.421,.514+(Se+.998*Ue)*.074,1.038+.138*(Se+Ue)/5-.014*r(Ue*o)+.035*(2*Ce-1)**2],w,ne);Ee([[ve,.879,1.219,.154,.058],[ve,.968,1.235,.15,.068],[ve,1.008,1.239,.111,.042],[ve,1.009,1.239,0,0]],w)}ce(N*.776,.524,.332,.075,.586,2.342,_),ce(N*.743,.795,.37,.07,.044,1.32,h),ce(N*.703,.768,.346,.007,.005,1.23,M);let k=(ve,Se)=>{let Ce=-.267+ve*.894;return[N*(.73-.026*r(o*ve)*r(Se*o)),.513+.042*ve+Se*(.21-.047*ve),Ce]};re(16,7,k,A,ne,(ve,Se)=>.39+.49*r(Se*o)),re(16,1,(ve,Se)=>{let Ce=k(ve,.9+Se*.016);return Ce[0]-=N*.002,Ce},M,ie),ce(N*.698,.697,-.124,.054,.065,.176,h),ce(N*.664,.696,-.121,.019,.021,.123,L),ce(N*.66,.684,-.121,.011,.005,.12,x),ce(N*.663,.676,-.183,.01,.006,.02,12466471),ce(N*.678,.696,-.191,.044,.034,.016,x),ce(N*.69,.514,.091,.1,.057,.692,h),ce(N*.696,.551,.198,.081,.035,.433,w),re(1,1,(ve,Se)=>[N*.654,.561+.003*Se,.035+.349*ve],M,ie),W([N*.661,.541,.067],[N*.684,.665,-.079],.021,x);for(let ve=0;ve<3;ve++)ce(N*.673,.546,-.216+ve*.046,.036,.016,.036,x),ce(N*.673,.554,-.22+ve*.046,.029,.001,.023,_),ce(N*.673,.555,-.218+ve*.046,.018,.002,.003,L);ce(N*.704,.363,.157,.067,.073,.537,_),ce(N*.707,.399,.157,.057,.011,.52,b),Ne(N*.744,.405,-.294,-N,.025,.095,x),Ne(N*.721,.405,-.294,-N,.003,.088,h),Ne(N*.717,.405,-.294,-N,.005,.044,_),re(24,1,(ve,Se)=>[N*.711,.405+s(f*ve)*.078*Se,-.294+r(f*ve)*.078*Se],_,ne);for(let ve=-3;ve<=3;ve++){let Se=.015*ve;ce(N*.709,.41,-.294+Se,.002,.126,.004,h)}}oe(t);let je=g?3685184:2369325,$e=d?1.37:1.087;re(16,14,(N,k)=>[(N-.5)*1.29,1.315-.026*(2*N-1)**4-.024*(2*k-1)**4,-.226+k*($e+.233)],je);for(let N of[-1,1]){let k=(Xe,Ie,We)=>[N*(p(.772,.646,Ie)+We*s(Xe)),.767+.504*Ie-We*.727*r(Xe),-.731+.534*Ie+We*.687*r(Xe)];re(26,9,(Xe,Ie)=>k(Xe*f,Ie,.04+.002*Math.cos(Ie*9)),g?4406841:3488583,se,(Xe,Ie)=>.6+.55*r(Ie*o)+.1*s(Xe*5));for(let[Xe,Ie,We]of[[-.16,.44,h],[2.72,.32,h],[1.1,.081,_],[1.19,.056,g?9011057:6514546]])re(3,13,(et,Ke)=>k(Xe+et*Ie,Ke,.0427+.002*s(Ke*9)),We,se);let Se=(Xe,Ie,We)=>[N*(.737+Xe*.926-We*.38),.877+Ie,-.611+Xe*.38+We*.926],Ce=(Xe,Ie)=>We=>Se(s(We*f)*Xe,r(We*f)*Xe,Ie);for(let[Xe,Ie,We,et,Ke]of[[.046,.042,-.028,-.002,_],[.042,.037,-.002,.003,x],[.037,.034,.003,.004,h]])re(24,1,(X,ye)=>le(Ce(Xe,We)(X),Ce(Ie,et)(X),ye),Ke);re(14,14,(Xe,Ie)=>Se((Xe-.5)*.067*Math.sqrt(1-2*(Ie-.5)**2),(Ie-.5)*.067*Math.sqrt(1-2*(Xe-.5)**2),.003),3225671,ne),W([N*.75,.815,-.716],[N*.62,1.276,-.201],.013,h,8),W([N*.636,1.266,-.215],[N*.62,1.245,$e],.042,je,12);let Ue=(Xe,Ie)=>[N*p(.736,.62,Ie),.798+Ie*.47,p(.559,.692,Xe)+.012*Ie];re(2,4,Ue,_);for(let Xe of[0,1])W(Ue(Xe,0),Ue(Xe,1),.015,h);ce(N*.66,1.107,.621,.051,.061,.083,h);let Ze=[N*.66,1.105,.621],Be=[N*.636,.355,.448];re(2,6,(Xe,Ie)=>{let[We,et,Ke]=le(Ze,Be,Ie);return[We-.021*N*r(Ie*o),et,Ke+.048*(Xe-.5)]},E,ne),ce(N*.647,.815,.548,.019,.055,.053,x),ce(N*.636,.814,.548,.003,.034,.032,h),Ne(N*.627,1.107,.621,-N,.007,.019,x);let He=(Xe,Ie)=>[N*p(.749,.62,Ie),.811+Ie*.42,$e+p(-.272,.015,Xe)*(.71+.29*(1-Ie))+.294*(1-Ie)];re(4,5,He,je),W(He(0,0),He(0,1),.018,h),W([N*.615,1.235,$e],[N*.744,.812,$e+.269],.038,_),ce(N*.329,1.276,-.091,.434,.027,.18,_),ce(N*.329,1.257,-.091,.184,.013,.105,x),ce(N*.329,1.249,-.091,.174,.006,.096,_),ce(N*.329,1.245,-.053,.059,.004,.006,x);for(let Xe=0;Xe<4;Xe++)ce(N*.485,1.261,-.078-.009*Xe,.076,.003,.004,g?A:x);for(let Xe of[-1,1])ce(N*(.341+Xe*.175),1.276,-.174,.042,.05,.026,h);W([N*.603,1.239,.002],[N*.56,1.212,.05],.012,_),W([N*.56,1.212,.05],[N*.56,1.212,.217],.012,_),W([N*.56,1.212,.217],[N*.603,1.239,.252],.012,_)}ce(0,1.277,-.21,1.31,.053,.043,je),ce(0,1.25,$e,1.23,.073,.063,je),ce(0,1.284,-.1,.152,.026,.181,h);for(let N of[-1,1])ce(N*.037,1.269,-.1,.057,.006,.078,9800054);return oe(i),t}var Bo;function D_(){if(!Bo){let t=7504,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:2048},i),r=new Float32Array(256*256);Bo=new Uint8Array(256*256*4);for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=1e3,c=l;for(let u=(o>>3)-1;u<=(o>>3)+1;u++)for(let f=(a>>3)-1;f<=(a>>3)+1;f++){let p=2*((f&31)+32*(u&31)),m=a/8-f-s[p],g=o/8-u-s[p+1],y=m*m+g*g;y<l?(c=l,l=y):y<c&&(c=y)}r[o*256+a]=.25+.56*Math.min(1,4*(Math.sqrt(c)-Math.sqrt(l)))+i()*.24-.11}for(let o=0;o<256;o++){let a=i();for(let l=0;l<256;l++){let c=l+256*o,u=r[c+1&65535]-r[c-1&65535],f=r[c+256&65535]-r[c-256&65535];Bo[4*c]=127+136*u,Bo[4*c+1]=127+136*f,Bo[4*c+2]=r[c]*255,Bo[4*c+3]=255*(a*.7+i()*.3)}}}let e=new go(Bo,256,256,ui);return e.wrapS=e.wrapT=fi,e.anisotropy=2,e.generateMipmaps=!0,e.minFilter=wi,e.magFilter=Nn,e.needsUpdate=!0,e}function z2(n,e){let t=new Me,i=new It(n),s=new qt,r=new Me,o=new Wi({vertexColors:!0,shininess:18,specular:2500404,side:un});return o.trimBump=D_(),o.onBeforeCompile=l=>{Object.assign(l.uniforms,{trimBump:{value:o.trimBump},dashLight:{value:t},grips:{value:s},motion:{value:r},meterColour:{value:i}}),l.vertexShader=`varying vec3 trimPos;attribute vec2 surface;varying vec2 response;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
trimPos=position;response=surface;`),l.fragmentShader=`uniform vec3 dashLight,meterColour,motion;uniform vec4 grips;uniform sampler2D trimBump;varying vec2 response;varying vec3 trimPos;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    float metallic=response.x;
    bool wheel=response.y>.5;
    float radius=length(trimPos.xy);
    vec2 grainUV=trimPos.xy+trimPos.z*vec2(.43,.92);
    // Slightly larger cells along the hide, finer vertically on the turned alloy.
    vec4 grain=texture2D(trimBump,grainUV*mix(vec2(10.2,12.4),vec2(2.,8.),metallic));
    normal=normalize(normal+vec3((grain.rg-.5)*mix(.395,.086,metallic),0.));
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
     // Occlusion from each hand in local wheel space, allowing the inside
     // hand to slide on large steering inputs.
     float palm=min(length(trimPos.xy-grips.xy),length(trimPos.xy-grips.zw));
     ao*=.28+.72*smoothstep(.026,.098,palm);
     if(radius>.148 && abs(trimPos.x)>.134 && metallic<.4){
      vec2 d=grainUV*196.;
      vec2 spacing=vec2(d.x+mod(floor(d.y),2.)*.5,d.y);
      float fade=1.-smoothstep(.51,1.4,length(fwidth(d)));
      float punch=1.-smoothstep(.13,.275,length(fract(spacing)-.5));
      ao*=1.-.71*fade*punch;
      normal.y+=.18*fade*punch*(fract(spacing.y)-.5);
      normal=normalize(normal);
     }
    }else{
     float panel=smoothstep(.72,.83,trimPos.y);
     // Twin grooves at the leather fold and shadow under the upper eyebrow.
     float seamLine=abs(trimPos.z+.478+.0019*trimPos.x*trimPos.x);
     float wing=1.-smoothstep(.108,.154,trimPos.x);
     ao*=1.-.57*wing*(1.-smoothstep(0.,.013,seamLine))*smoothstep(.804,.821,trimPos.y);
     float dashEdge=abs(trimPos.y-.798);
     ao*=1.-.48*(1.-smoothstep(0.,.042,dashEdge))*(1.-smoothstep(-.396,-.324,trimPos.z));
     vec2 q=(trimPos.xy-vec2(.365,.789))/vec2(.237,.126);
     ao*=1.-.52*(1.-smoothstep(.75,1.12,length(q)))*smoothstep(-.36,-.30,trimPos.z);
     float inHood=1.-smoothstep(.181,.272,abs(trimPos.x-.365));
     ao*=(.55+.45*panel)*(1.-.48*inHood*(1.-smoothstep(.842,.912,trimPos.y)));
     ao*=.63+.37*smoothstep(-.846,-.54,trimPos.z);
     float contact=abs(abs(trimPos.x-.365)-.248);
     ao*=1.-.45*(1.-smoothstep(.015,.064,contact))*(1.-smoothstep(-.457,-.35,trimPos.z));
    }
    diffuseColor.rgb*=mix((1.+.69*nap)*.86,(1.+.35*brush)*.20,metallic);
  `).replace("#include <lights_phong_fragment>",`
    #include <lights_phong_fragment>
    material.specularShininess=mix(29.,72.,metallic);
    material.specularColor=mix(vec3(.022,.024,.027),vec3(.16,.175,.19),metallic)*(.86+nap*.46);
  `).replace("#include <opaque_fragment>",`
    vec3 view=normalize(vViewPosition);
    float edge=1.-clamp(dot(normal,view),0.,1.);
    vec3 ray=inverseTransformDirection(reflect(-view,normal),viewMatrix);
    // The steering wheel picks up the cool horizon below the roof,
    // a warm edge on the leading side and a darker band from the seat.
    float day=dashLight.x,lit=dashLight.y;
    float angle=ray.y-.39*ray.x;
    float window=smoothstep(-.09,.05,angle)*(1.-smoothstep(.41,.59,angle));
    float edgeLine=1.-smoothstep(.015,.103,abs(angle-.128));
    float divider=smoothstep(.03,.105,abs(ray.x+ray.y*.32-.22));
    float warm=smoothstep(.73,1.,dot(ray,normalize(vec3(dashLight.z,.40,-.51))));
    vec3 ambient=mix(vec3(.14,.28,.51),vec3(.67,.79,.95),day);
    vec3 room=ambient*(.074+.092*ray.y+(.67*window+.68*edgeLine)*(.27+.73*divider));
    room+=vec3(.96,.55,.22)*lit*(warm*warm+.12*window);
    room+=vec3(.72,.46,.33)*day*smoothstep(.63,.98,ray.x)*window;
    // Strips of reflected light from the side window and dials.
    float strip=1.-smoothstep(.07,.31,abs(ray.x+.27*ray.z-.42));
    room+=mix(vec3(.18,.25,.38),vec3(.49,.37,.28),day)*strip*max(0.,ray.z*.9);
    vec3 spec=room*(.60+.40*day);
    vec3 leather=spec*(.037+.073*edge+.03*nap);
    vec3 alloy=spec*(.62+.78*edge+.47*brush)*(.46+.68*albedo);
    if(wheel){
     float top=smoothstep(.13,.19,radius);
     float halo=smoothstep(.14,.183,radius)*(1.-smoothstep(.180,.187,radius));
     // Curved highlight at the upper lip of the leather, dial spill on
     // its lower face. Anisotropic machining on the flat spokes.
     float rolls=1.-smoothstep(.0004,.009,abs(radius-.1815-.0018*ray.x));
     leather+=ambient*(.008*halo+.053*rolls)*(.73+.68*nap)*(.7+.3*ray.y);
     leather+=meterColour*(1.-.83*day)*(.009+.18*max(0.,-ray.z)*halo);
     float sweep=abs(dot(trimPos.xy,motion.xy)-.039-.01*ray.x);
     float shine=(1.-smoothstep(.004,.040,sweep));
     float spokes=smoothstep(.047,.078,radius)*(1.-smoothstep(.126,.157,radius));
     alloy=alloy*(1.-spokes*.56)+spokes*(.05+.75*shine+.095*brush)*ambient;
     alloy+=meterColour*(1.-day)*(.03+max(0.,-ray.z)*.22);
     float fold=1.-smoothstep(.0005,.005,abs(radius-.1547));
     ao*=1.-.56*fold*(1.-smoothstep(.013,.014,trimPos.z));
     ao*=1.-.33*top*(1.-smoothstep(.0,.009,trimPos.z));
    }
    if(!wheel){
     // A little reflected instrument colour on the vertical cluster rim.
     vec2 q=(trimPos.xy-vec2(.365,.79))*vec2(4.82,8.1);
     float glow=(1.-smoothstep(.37,1.06,dot(q,q)))*smoothstep(-.38,-.305,trimPos.z);
     leather+=glow*meterColour*vec3(.018,.016,.014)*(.93-.78*day+.38*motion.z);
     alloy+=glow*meterColour*vec3(.026,.034,.036)*(.93-.78*day+.38*motion.z);
    }
    outgoingLight+=mix(leather,alloy,metallic);
    outgoingLight+=vec3(.012,.019,.031)*edge*edge*(.39+.61*day);
    outgoingLight*=ao;
    #include <opaque_fragment>
  `)},{lens:new jt({uniforms:{dashLight:{value:t},instrument:{value:e},lamp:{value:i}},transparent:!0,depthWrite:!1,side:un,forceSinglePass:!0,vertexShader:`varying vec2 st;varying vec3 r;
   void main(){
    st=uv;
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    vec3 n=normalize(mat3(modelMatrix)*normal+vec3((uv-.5)*vec2(.23,.08),0.));
    r=reflect(normalize(p-cameraPosition),n);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`varying vec2 st;varying vec3 r;uniform vec3 dashLight,lamp;uniform float instrument;
   void main(){
    vec2 p=2.*st-1.;
    if(p.y>.97-.58*pow(abs(p.x),5.))discard;
    vec2 q=p*vec2(.2085,.0775);
    q.y-=.004;
    vec2 centre=instrument<.5?vec2(abs(q.x)-.098,q.y-.001)/.062:(q+vec2(0.,.006))/.071;
    float radius=length(centre);
    float dial=(1.-smoothstep(.98,1.,radius))*(1.-step(1.5,instrument));
    // Curved polycarbonate lens. The dark inner gasket and the bright
    // outer bevel sit on different radii from the reflection.
    float angle=centre.y+.54*centre.x+.41*centre.x*centre.x+.52*r.x;
    float lens=smoothstep(.30,.39,angle)*(1.-smoothstep(.75,1.26,angle));
    float line=(1.-smoothstep(.0,.05,abs(angle-.32)));
    float bevel=smoothstep(.83,.98,radius)*(1.-smoothstep(.96,1.,radius));
    float pane=(1.-smoothstep(.0,.32,abs(p.y-.51+.54*p.x)))*(1.-dial);
    float flare=dashLight.y*(1.-smoothstep(.04,.49,abs(r.x-dashLight.z)));
    float bright=.007+.057*pane+dial*(.18*lens+.1*line+.32*bevel);
    bright*=.72+.28*dashLight.x;
    float alpha=bright+flare*(.068+.036*lens);
    vec3 tint=mix(vec3(.26,.45,.74),lamp,bevel*dial);
    gl_FragColor=vec4(mix(tint,vec3(.99,.57,.21),flare),alpha);
    #include <colorspace_fragment>
   }`}),finish:o,update(l,c,u,f){let p=d=>.349+(d<0?d:.79*Math.tanh(d/.79))-d,m=p(-f),g=p(f);l.s==null?s.set(2,2,2,2):s.set(-.17*Math.cos(m),.17*Math.sin(m),.17*Math.cos(g),.17*Math.sin(g)),r.set(Math.cos(.91-f),Math.sin(.91-f),Math.min(1,(l.rpm||0)/9e3));let y=((l.s||0)+20)%40-20;t.set(+c,u,Math.max(-1,Math.min(1,-.3+y*.076)))}}}var yc=new Me;function Ki(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;yc.copy(e),yc[i]=0,yc.normalize();let c=.5*o/(o+a),u=1-yc.angleTo(n)/l;return Math.sign(yc[t])===1?u*c:a/(o+a)+c+c*(1-u)}var du=class extends Gi{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new Me,l=new Me,c=new Me(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new Me,y=.5/s;for(let d=0,h=0;d<u.length;d+=3,h+=2)switch(a.fromArray(u,d),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[d+0]=c.x*Math.sign(a.x)+l.x*r,u[d+1]=c.y*Math.sign(a.y)+l.y*r,u[d+2]=c.z*Math.sign(a.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/m)){case 0:g.set(1,0,0),p[h+0]=Ki(g,l,"z","y",r,i),p[h+1]=1-Ki(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),p[h+0]=1-Ki(g,l,"z","y",r,i),p[h+1]=1-Ki(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),p[h+0]=1-Ki(g,l,"x","z",r,e),p[h+1]=Ki(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),p[h+0]=1-Ki(g,l,"x","z",r,e),p[h+1]=1-Ki(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),p[h+0]=1-Ki(g,l,"x","y",r,e),p[h+1]=1-Ki(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),p[h+0]=Ki(g,l,"x","y",r,e),p[h+1]=1-Ki(g,l,"y","x",r,t);break}}};var{cos:ii,sin:Ai,PI:en}=Math,ds=2*en,B2=[["T24",16763520,14562342,2631731,1,11119801],["T24 S",8447743,16753963,2238262,2,7700369],["R32",14743039,12784178,2698034,0,6515062],["K16",16758343,15705889,3157808,0,9541019],["S30",10217467,5608677,2305597,1,12699341],["H16",16758115,14335640,4469549,0,8945271],["V13",16750705,16413464,2761769,1,11512754],["X20",9823743,4752099,2435638,0,9016225],["M20",8255711,5429967,1978165,2,12110286],["F18",16742233,14099228,3154215,1,7895168]],yn=658191,Hn=1316379,Kn=4343637,Oo=10462385,dr=6646134,U_=n=>"#"+n.toString(16).padStart(6,"0"),k_=n=>new Me(...n),N_,F_;function n1(n,e=0){let t=[],i=[],s=[],r=[],o=[],a=[];return{add(l,c,u,f,p,m=0,g=0,y=0,d=null){let h=i.length/3;l.rotateZ(y),l.rotateX(m),l.rotateY(g),l.translate(u,f,p);let{position:b,normal:_,uv:x}=l.attributes,L=new It(c),T=c===n||c===Oo||c===dr?1:c===Kn?.57:0;i.push(...b.array),r.push(..._.array);for(let M=0;M<b.count;M++)s.push(L.r,L.g,L.b),t.push(T,e),d?o.push((d[0]+x.getX(M)*d[2])/1536,1-(d[1]+(1-x.getY(M))*d[3])/1024):o.push(1/1536,1-1023/1024);if(l.index)for(let M of l.index.array)a.push(h+M);else for(let M=0;M<b.count;M++)a.push(h+M);return h},mesh(l,c){let u=new Ft;for(let[p,m,g]of[["position",i,3],["color",s,3],["normal",r,3],["uv",o,2],["surface",t,2]])u.setAttribute(p,new Mt(m,g));u.setIndex(a);let f=new St(u,c);return l.add(f),f}}}function z_(n,e){let[t]=B2[n],i=U_(e),s="#ff422c",r=document.createElement("canvas");r.width=1536,r.height=1024;let o=r.getContext("2d"),a=(g,y,d,h,b)=>{o.fillStyle=b,o.fillRect(g,y,d,h)},l=(g,y,d,h,b=i,_=700)=>{o.font=_+" "+h+'px "Arial",sans-serif',o.fillStyle=b,o.textAlign="center",o.textBaseline="middle",o.fillText(g,y,d)};function c(g,y,d,h){o.fillStyle=h,o.beginPath(),o.arc(g,y,d,0,ds),o.fill()}function u(g,y,d,h,b,_,x){o.beginPath(),o.strokeStyle=x,o.lineWidth=_,o.arc(g,y,d,h,b),o.stroke()}function f(g,y,d,h,b,_,x){o.save(),o.translate(g,y),o.rotate(d),a(h,-_/2,b-h,_,x),o.restore()}a(0,0,1536,1024,"#07090b"),a(0,1010,14,14,"#ffffff");for(let g of[!0,!1]){let y=g?256:768,d=256,h=o.createRadialGradient(y,d,30,y,d,265);h.addColorStop(0,"#0b1018"),h.addColorStop(.48,"#101725"),h.addColorStop(.7,"#06090e"),h.addColorStop(.9,i+"6b"),h.addColorStop(.968,"#090c0f"),h.addColorStop(1,"#171c21"),c(y,d,255,h);let b=g?9:12,_=L=>(.79+L*1.42)*en,x=g?([6,9].includes(n)?7.8:n===7?7:7.35)/b:1;u(y,d,211,_(0),_(x),45,i+"16"),u(y,d,186,_(0),_(x),4,"#010407"),u(y,d,192,_(0),_(x),2,i+"92"),u(y,d,122,_(0),_(x),1,i+"73");for(let L=1;L<b*2;L++)f(y,d,_(L/(b*2)),L%2?115:107,121,L%2?2:4,L/(b*2)>x?s:i+"85");u(y,d,240,_(0),_(x),2,i),u(y,d,192,_(0),_(1),1,i+"77"),u(y,d,82,0,ds,1,"#090d12");for(let L=0;L<42;L++)u(y,d,79+L*2,0,ds,1,L%3?"#ffffff0b":"#00000049");g&&(u(y,d,211,_(x),_(1),54,s+"4a"),u(y,d,237,_(x),_(1),10,s)),o.save(),o.shadowColor=i,o.shadowBlur=6;for(let L=0;L<=b*5;L++){let T=L/(b*5),M=_(T),A=L%5===0,w=T>x?s:i;o.shadowColor=w,f(y,d,M,A?197:217,237,A?10:4,w),A&&(g||L%10===0)&&l(""+(g?L/5:L*4),y+156*ii(M),d+156*Ai(M),g?53:44,T>x?s:"#fff6e8",750)}o.restore(),l(g?"\xD71000":"km/h",y,d+99,25,i),l(g?"r/min":t,y,d+133,23,"#eaeff8"),u(y,d,61,0,ds,2,"#312e30"),u(y,d,234,_(.214),_(.81),1.8,i+"a0"),u(y,d,249,0,ds,2,"#e7f5ff80")}let p=["abcdef","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg","abcdfg","","abefg"];for(let g=0;g<p.length;g++){let y=g*88,d=521;o.save(),o.translate(y+4,d+5),o.transform(1,0,-.058,1,7,0);for(let[h,[b,_,x]]of[[35,8,0],[63,36,1],[63,92,1],[35,120,0],[7,92,1],[7,36,1],[35,64,0]].entries()){o.save(),o.translate(b,_),o.rotate(x*en/2),o.beginPath(),o.moveTo(-27,0),o.lineTo(-20,-7),o.lineTo(20,-7),o.lineTo(27,0),o.lineTo(20,7),o.lineTo(-20,7),o.closePath();let L=p[g].includes("abcdefg"[h]);o.fillStyle=L?"#fff":"#0d0f12",L&&(o.shadowColor="#ffffffbf",o.shadowBlur=6),o.fill(),o.restore()}o.restore()}a(0,676,860,258,"#080d14"),l("FM",80,749,47),l("90.3",239,755,93),l("STEREO",446,744,30,"#e3e7ed"),l(t,696,747,53),l("AUDIO",695,792,26,"#bebdc8"),a(27,827,796,3,i);for(let g=0;g<31;g++)a(40+g*25.7,849,4,g%5===0?36:18,"#cad3df");a(342,837,8,68,s),l("88",42,910,32),l("108",807,910,32),a(912,688,612,165,"#09151b"),l("A/C",992,770,43),l("22.0\xB0",1176,777,81),l("AUTO",1404,769,44);for(let g=0;g<=9;g++){let y=25+g*86;l(g,y,976,42,g<8?i:s)}l("GEAR",1160,53,59),l("km/h",1160,142,64),l("RPM",1160,237,64),l(t,1274,372,126,"#e1e5ed",900),l("N I G H T    P A S S",1284,477,39,i);for(let g=0;g<2;g++){let y=g?30:51;o.fillStyle=g?"#080b11":"#ff3927",o.beginPath(),o.moveTo(1150,596-y),o.lineTo(1150+y,596+y*.69),o.lineTo(1150-y,596+y*.69),o.fill()}a(1002,900,515,116,"#12161c"),l("1    3    5",1258,930,54,"#dddce6"),l("2    4    R",1258,989,54,"#dddce6"),o.save(),o.strokeStyle="#ffffff",o.lineWidth=6,o.shadowBlur=8,o.shadowColor="#ffffff",o.lineCap="round",o.beginPath(),o.moveTo(1295,555),o.bezierCurveTo(1358,555,1358,626,1295,626),o.quadraticCurveTo(1282,591,1295,555),o.stroke();for(let g=0;g<4;g++)o.beginPath(),o.moveTo(1278,562+16*g),o.lineTo(1240,578+16*g),o.stroke();u(1437,592,35,0,ds,6,"white"),u(1437,592,50,-.8,.8,6,"white"),u(1437,592,50,en-.8,en+.8,6,"white"),a(1433,571,8,28,"white"),c(1437,612,4.5,"white"),o.restore();let m=new Vn(r);return m.colorSpace=ln,m.anisotropy=2,m}function O2(n,e={}){let[,t,i,s,r,o]=B2[n],a=br(e),l=a?.dial??t,c=a?.accent??i,u=a?.dash??s,f=n===5,p=r===2,m=[0,4,6,8].includes(n),g=Number.isInteger(e?.paint)?e.paint:c,y=a?c:f?8608308:[0,4,6].includes(n)?o:g,d=n===3||n===7||n===9,h=new rn,b=new rn;b.rotation.order="XYZ",b.rotation.x=-.366,b.position.set(.365,.779,-.157),h.add(b),h.userData.rotor=b;let _=n1(o),x=n1(o),L=n1(o,1),T=_,M=(O,Z,z,ge,ee,pe,xe,ae=0,v=0,R=0)=>T.add(ae?new du(ee,pe,xe,1,ae):new Gi(ee,pe,xe),O,Z,z,ge,v,0,R),A=(O,Z,z,ge,ee,pe,xe=22,ae=0)=>T.add(new Hi(ee,ee,pe,xe),O,Z,z,ge,en/2+ae),w=(O,Z,z,ge,ee,pe,xe=0,ae=38,v=6,R=0,C=ds)=>T.add(new bo(ee,pe,v,ae,C),O,Z,z,ge,xe,0,R),I=(O,Z,z,ge)=>T.add(new Kl(new Ur(Z.map(k_)),ge||Z.length*2,z,5,!1),O,0,0,0),E=(O,Z,z,ge,ee,pe,xe=0,ae=16777215)=>x.add(new cn(ee,pe),ae,Z,z,ge,xe,0,0,O);M(u,0,.678,-.651,1.554,.255,.482,.049),M(u,0,.687,-.427,1.543,.223,.137,f?.012:.039),M(Hn,0,.558,-.509,1.5,.195,.24,.034);function S(O,Z,z=0){let ge=O*O,ee=Math.pow(O/.77,12),pe=Z>.79?(Z-.79)/.21:0,xe=Z<.15?(Z-.15)/.15:0,ae=.813+.021*(1-(Z*2-1)**2)-.036*ee-.038*pe*pe-.014*xe*xe+.008*O,v=-.896+.531*Z+.112*ge*(1-Z)-.028*ge*Z;return[O,ae+z,v]}function U(O,Z,z,ge){let ee=[],pe=[];for(let ae=0;ae<=z;ae++)for(let v=0;v<=Z;v++){let R=ae*(Z+1)+v;ee.push(...ge(v/Z,ae/z)),v&&ae&&pe.push(R-Z-2,R-1,R,R,R-Z-1,R-Z-2)}let xe=new Ft;xe.setAttribute("position",new Mt(ee,3)),xe.setIndex(pe),xe.computeVertexNormals(),T.add(xe,O,0,0,0)}let V=(O,Z)=>Array.from({length:O+1},(z,ge)=>Z(ge/O));U(u,34,18,(O,Z)=>S((O*2-1)*.771,Z));for(let O of[-1,1]){U(yn,22,4,(Z,z)=>S(O*(.023+Z*.575),.215+.099*z+.007*ii(en*(Z+.5)),.0015));for(let Z=0;Z<3;Z++){let z=V(17,ge=>S(O*(.035+ge*.542),.233+Z*.03+.007*ii(en*(ge+.5)),.0037));I(2698545,z,.0027,19)}for(let Z=0;Z<12;Z++){let z=O*(.042+Z*.048),ge=V(3,ee=>S(z,.219+.091*ee+.007*ii(en*((Math.abs(z)-.023)/.575+.5)),.0042));I(1514016,ge,.00125,2)}for(let Z=0;Z<4;Z++){let z=V(8,ge=>S(O*(.611+.016*Z+.023*ge),.423+ge*(.178-.008*Z),.0026));I(790292,z,.0041,8),I(2369842,z.map(([ge,ee,pe])=>[ge+O*.0041,ee+6e-4,pe]),.0012,8)}}let Y=.787;I(592655,V(29,O=>S(-.72+.86*O,Y,.0017)),.0026,32);for(let O=0;O<2;O++)for(let Z=0;Z<67;Z++){let z=-.624+Z*.011,ge=S(z,Y+(O?.018:-.018),.0021);M(O?c:8686739,...ge,.0076,.0021,.00277,0,-.08)}I(1184793,V(25,O=>S(-.697+.818*O,.99,.0029)),.0049,28),I(Kn,V(25,O=>S(-.697+.818*O,.99,.0033)),.0033,28),I(921879,V(27,O=>S(-.618+.432*O,.515,.0015)),.0016,30);let F=[-.059,.833,-.632];T.add(new _o(1,16,8).scale(.019,.009,.016),725273,...F),A(yn,-.059,.841,-.631,.008,.004,14,-1.38),M(yn,-.417,.615,-.358,.458,.191,.018,.009),M(u,-.417,.614,-.351,.453,.185,.019,.009),M(yn,-.417,.668,-.34,.124,.034,.01,.004),M(dr,-.417,.671,-.334,.096,.014,.009,.004),M(Hn,-.417,.763,-.355,.46,.014,.014,.004),M(y,-.417,.764,-.348,.456,.007,.006,.002),M(c,-.417,.757,-.348,.448,.0027,.003),M(Hn,-.288,.734,-.351,.121,.032,.005,.002),M(dr,-.288,.734,-.347,.104,.029,.004,.001),E([1042,305,468,136],-.288,.734,-.344,.101,.026,0,12107209);function G(O,Z,z,ge,ee,pe=!1){pe?(A(yn,O,Z,ee,.06,.013,32),w(o,O,Z,ee+.008,.058,.0038,0,40,5),w(Kn,O,Z,ee+.008,.056,.003,0,40,5),w(Hn,O,Z,ee+.011,.051,.004,0,32,5)):(M(dr,O,Z,ee,z+.008,ge+.008,.012,.006),M(yn,O,Z,ee+.006,z,ge,.012,.005));for(let xe=-2;xe<=2;xe++){let ae=pe?Math.sqrt(.0025000000000000005-(xe*.017)**2)*2:z-.004;M(1777707,O,Z+xe*.017,ee+.012,ae,.006,.016,0,.28),M(6449524,O,Z+xe*.017,ee+.021,ae,.0019,.002,0,.28)}for(let xe=-3;xe<=3;xe++){let ae=pe?Math.sqrt(.0025000000000000005-(xe*.013)**2)*2:ge-.005;M(1908261,O+xe*.013,Z,ee+.01,.003,ae,.004)}M(Hn,O,Z,ee+.024,.039,.015,.012,.003);for(let xe of[-1,1])M(o,O+xe*.016,Z,ee+.03,.003,.009,.003);pe&&w(y,O,Z,ee+.014,.053,.0013,0,19,4,en*.24,en*.52),M(Oo,O,Z+.0031,ee+.03,.026,.003,.002);for(let xe=-2;xe<=2;xe++)M(Kn,O+xe*.004,Z-.001,ee+.03,.0018,.004,.002)}for(let O of[-1,1])G(O*.691,.71,.107,.092,-.355,m);M(Hn,0,.624,-.352,.317,.392,.091,.025),M(o,0,.623,-.323,.296,.378,.042,.018),M(yn,0,.622,-.317,.288,.371,.042,.018),f?(M(8870982,0,.694,-.292,.276,.009,.008,.003),M(8870982,0,.57,-.292,.276,.009,.008,.003)):(d||p)&&M(y,0,.694,-.292,.248,.004,.008,.002);for(let O of[-1,1])G(O*.076,.75,.119,.082,-.297,m);M(Hn,0,.748,-.276,.026,.04,.016,.003),E([1094,540,112,102],0,.748,-.267,.0215,.02),M(Kn,0,.632,-.303,.263,.105,.023,.008),M(yn,0,.632,-.294,.256,.1,.013,.005),E([0,676,856,258],0,.647,-.286,.165,.048);for(let O=0;O<6;O++)M(Kn,(O-2.5)*.028,.599,-.284,.025,.018,.011,.003),M(dr,(O-2.5)*.028,.602,-.277,.007,.002,.003);let D=(O,Z,z)=>{A(yn,O,Z,-.279,z,.021),w(o,O,Z,-.269,z,.0018),A(Kn,O,Z,-.265,z*.9,.008),A(Hn,O,Z,-.26,z*.79,.005),x.add(new Gi(.002,z*.29,.001),l,O,Z+z*.64,-.256)};for(let O of[-1,1])D(.103*O,.638,.019);E([912,688,612,165],0,.551,-.295,.147,.036);for(let O=-1;O<=1;O++)D(.082*O,.496,.028);for(let O=0;O<=13;O++){let Z=.14*en+O*.72*en/13;x.add(new Gi(.0018,.003,.0016),O<7?16735286:5551349,-.082+.034*ii(Z),.496+.034*Ai(Z),-.292,0,0,Z-en/2)}M(Hn,0,.313,-.005,.235,.222,.624,.037),M(Hn,0,.39,-.31,.237,.135,.136,.015),M(Kn,0,.42,-.092,.201,.029,.303,.012),M(yn,0,.433,-.092,.193,.019,.293,.009),M(u,0,.438,.189,.194,.067,.224,.026);for(let O of[-1,1])M(dr,O*.089,.446,-.097,.004,.003,.279),M(O>0?c:Kn,O*.07,.471,.194,.002,.002,.186);M(yn,.124,.389,.045,.041,.058,.263,.015),M(Hn,.124,.435,.05,.031,.033,.226,.013,-.189),M(Kn,.124,.455,-.044,.034,.034,.015,.005,-.189),A(Oo,.124,.458,-.057,.01,.023,16,.185);for(let O=-3;O<=3;O++)M(dr,.123,.445-O*.004,.006+O*.021,.033,.005,.004,.002,-.189);T.add(new Hi(.024,.079,.079,12),Hn,0,.47,-.084),T.add(new Hi(.012,.012,.098,16),Oo,0,.528,-.084);for(let O=0;O<6;O++){let Z=ds*O/6;I(O%2?c:Kn,[[.069*ii(Z),.442,-.084+.069*Ai(Z)],[.04*ii(Z),.482,-.084+.04*Ai(Z)],[.024*ii(Z),.51,-.084+.024*Ai(Z)]],.0017,4)}T.add(new _o(.034,18,14),f?7687726:p?o:Hn,0,.575,-.084),A(yn,0,.607,-.076,.022,.005,20,-1.32),E([1002,900,515,116],0,.61,-.075,.032,.023,-1.32);let H=.365,K=-.347,te=-.336,fe=Math.sin(te),Ae=ii(te),oe=.793,B=(O,Z,z)=>[H+O,oe+Ae*Z-fe*z,K+fe*Z+Ae*z],se=[],ne=[],ie=[],_e=[],re=(O,Z,z,ge)=>{let ee=E([z?1372:1227,531,130,122],...B(O,Z,.022),.019,.017,te,2106666);_e.push({i:ee,key:z,col:new It(ge)})},le=(O,Z,z,ge)=>{let ee=ge?0:512;A(yn,...B(O,Z,0),z+.007,.027,48,te),w(o,...B(O,Z,.016),z+.004,.0031,te,56),w(dr,...B(O,Z,.0196),z+.005,85e-5,te,42,4),w(c,...B(O,Z,.0196),z+.003,84e-5,te,42,4),w(Kn,...B(O,Z,.017),z+.001,.0018,te,56),w(Hn,...B(O,Z,.016),z,.0026,te,50),x.add(new Yl(z-.0015,48),16777215,...B(O,Z,.0155),te,0,0,[ee,0,512,512]),A(Kn,...B(O,Z,.021),z*.125,.008,24,te),w(Oo,...B(O,Z,.0248),z*.123,z*.013,te,32,5),w(dr,...B(O,Z,.025),z*.08,z*.011,te,24,4),A(yn,...B(O,Z,.0255),z*.077,.005,20,te);let pe=new Ft,xe=[],ae=[],v=[];for(let C=-3;C<=3;C++){let P=xe.length/3;xe.push(C*.0014,-z*.251,0,C*75e-5,z*.945,0);let j=new It(C?Math.abs(C)===1?16735272:Math.abs(C)===2?16719372:8389399:16773034);ae.push(...j.toArray(),...j.toArray()),P&&v.push(P-2,P,P+1,P+1,P-1,P-2)}pe.setAttribute("position",new Mt(xe,3)),pe.setAttribute("color",new Mt(ae,3)),pe.setIndex(v);let R=new St(pe,new En({vertexColors:!0,side:un}));R.rotation.x=te,R.position.set(...B(O,Z,.019)),h.add(R),se.push({needle:R,rpm:ge})},de=(O,Z,z,ge,ee,pe,xe)=>{let ae=E([0,521,88,141],...B(O,Z,.017),z,ge,te,xe);ne.push({i:ae,key:ee,n:pe,last:-1})};function ce(O,Z,z){for(let ge=0;ge<3;ge++)de(O+(ge-1)*z*1.045,Z,z,z*1.63,0,2-ge,l);r===1?E([1030,88,260,103],...B(O,Z-.989*z-.004,.017),z*1.55,z*.5,te):r===2&&E([1030,88,260,103],...B(-.111,-.027,.018),.047,.016,te)}function W(O,Z,z){de(O,Z,z,z*1.63,1,0,16759638),E([1030,0,260,98],...B(O,Z+z*1.16,.017),z*1.42,z*.49,te)}let Te=(O,Z,z,ge,ee,pe)=>{let xe=x.add(new cn(z,ge),2106666,...B(O,Z,.021),te);ie.push({i:xe,n:ee,count:pe,col:new It(ee/pe>.84?16725023:ee/pe>.7?16760129:l)})};M(yn,H,oe-.017,K-.034,.483,.197,.093,.03,te),M(527120,H,oe-.002,K-.011,.475,.173,.037,.016,te);let Ee=(O,Z,z,ge,ee=.003)=>{M(Kn,...B(O,Z,.0078),z+ee,ge+ee,.009,.004,te),M(yn,...B(O,Z,.011),z,ge,.008,.003,te),M(527120,...B(O,Z,.014),z-.004,ge-.004,.003,.001,te)};if(r===0)Ee(0,-.001,.061,.111),M(Kn,...B(0,.004,.016),.052,.001,.001,0,te),le(-.098,.001,.062,!0),le(.098,.001,.062,!1),W(0,.023,.0195),ce(0,-.013,.018),re(-.012,.066,0,5439416),re(.012,.066,1,16728356);else if(r===1){Ee(-.108,.003,.048,.086),Ee(.11,-.009,.067,.069),le(0,-.006,.071,!0),ce(.11,-.004,.019),W(-.108,-.003,.025);for(let O=0;O<12;O++)Te(-.052+O*.0094,.0705-.01*((O-5.5)/5.5)**2,.007,.0055,O,12);re(-.108,-.03,0,5439416),re(.102,.037,1,16728356)}else{Ee(.007,.007,.305,.127,.005),M(Kn,...B(.025,-.005,.016),.001,.06,.001,0,te),M(Kn,...B(.095,-.005,.016),.001,.06,.001,0,te),ce(-.029,-.002,.028),W(.067,-.009,.024),E([0,944,832,67],...B(.006,.054,.018),.203,.018,te);for(let O=0;O<36;O++)Te(-.093+O*.00535,.034,.0046,.015,O,36);E([1042,305,468,136],...B(-.115,-.004,.018),.055,.018,te),E([1030,185,260,92],...B(.124,-.025,.018),.031,.01,te);for(let O=0;O<4;O++)de(.124+(O-1.5)*.012,0,.011,.021,2,3-O,l);re(-.111,.026,0,5439416),re(.111,.026,1,16728356)}let Ne=(O,Z,z)=>{let ge=Math.abs(O),ee=f?.899:p?.893:.908;return[H+O*(.245+z*.008),ee-.015*ge*ge-(f?.045:.085)*ge**(f?12:5)+z*.017-(Z+.32)**2*3.7,Z]},Le=[];for(let O=0;O<=32;O++)Le.push(Ne(O/16-1,-.315,0));I(u,Le,.011,38),I(yn,Le.map(([O,Z,z])=>[O,Z-.006,z+.008]),.004,38);let je=new Ft,$e=[],N=[];for(let O=0;O<=6;O++)for(let Z=0;Z<=32;Z++){$e.push(...Ne(Z/16-1,-.311-O*.033,.33));let z=O*33+Z;O&&Z&&N.push(z-34,z-33,z,z-34,z,z-1)}je.setAttribute("position",new Mt($e,3)),je.setIndex(N),je.computeVertexNormals(),_.add(je,u,0,0,0);for(let O of[-1,1])M(yn,H+O*.245,.752,-.359,.021,.129,.102,.009),M(Hn,H+O*.105,.74,-.286,.13,.019,.019,.006,0,.22*O),M(Hn,H+O*.159,.751,-.286,.041,.026,.026,.007,0,.22*O);A(yn,H,.746,-.238,.054,.168,28,-.366),T=L;let k=.17,ve=f?0:.061;for(let O of[0,en]){let Z=f?3876895:1777705,z=f?6242092:1579808;w(Z,0,0,0,k,.0204,0,16,16,O-.56,1.12);let ge=O===0?ve:0;for(let ee of[-1,1]){let pe=en/2-.56-ge;w(z,0,0,0,k,.0204,0,16,16,O+(ee>0?en/2+ge:.56),pe);let xe=O+ee*.56,ae=new bo(.02036,.00125,4,16);ae.rotateY(en*.5),ae.rotateZ(xe+en/2),T.add(ae,yn,k*ii(xe),k*Ai(xe),0)}T.add(new _o(1,16,10).scale(.021,.032,.022),Z,ii(O)*.145,.047,.004)}if(w(yn,0,0,.012,.154,.002,0,78,4),w(1316379,0,0,.0156,.1574,.0012,0,74,4),!f){w(p?16759328:c,0,0,0,k,.0204,0,6,16,en/2-ve,ve*2);for(let O of[-1,1]){let Z=en/2+O*ve;w(9542562,0,0,0,k,.02072,0,1,16,Z+O*.026-.004,.009),w(c,0,0,0,k,.02072,0,1,16,Z+O*.044-.004,.008);let z=new bo(.02036,8e-4,4,16);z.rotateY(en*.5),z.rotateZ(Z+en/2),T.add(z,yn,k*ii(Z),k*Ai(Z),0)}}let Se=144;for(let O=0;O<Se;O++){let Z=ds*(O+.5)/Se;if(Math.abs(Ai(Z))<.21)continue;let z=.1548*ii(Z),ge=.1548*Ai(Z),ee=new Hi(.00102,96e-5,.0063,3,1,!0);ee.rotateY(Z),ee.rotateZ(O%2===0?.47:-.47),ee.rotateX(O%2===0?.49:-.49),T.add(ee,c,z,ge,.01438,0,0,Z)}let Ce=f?[.14,en-.14]:p?[.045,en-.045,1.415*en,1.585*en]:d?[.015,en-.015,en*1.5]:[.128,en-.128,en*1.5],Ue=(O,Z,z,ge)=>{let ee=new Qs;ee.moveTo(.039,-O-.005),ee.lineTo(.14,-O),ee.lineTo(.161,-O-.003),ee.lineTo(.161,O+.003),ee.lineTo(.14,O),ee.lineTo(.039,O+.005),ee.closePath();for(let xe=0;xe<3;xe++){let ae=new vo;ae.absarc(.074+xe*.025,0,.0084,0,ds,!0),ee.holes.push(ae)}let pe=new yo(ee,{depth:z,bevelEnabled:!0,bevelSize:ge,bevelThickness:ge,bevelSegments:1,steps:1,curveSegments:9});return pe.translate(0,0,Z),pe},Ze=d||p,Be=Ze?null:N_??=Ue(.017,.008,.006,8e-4),He=Ze?null:F_??=Ue(.019,-.008,.015,.0012);for(let O of Ce){let Z=(z,ge)=>[ii(O)*z-Ai(O)*ge,Ai(O)*z+ii(O)*ge];if(Ze)M(Hn,...Z(.091,0),-.003,.14,.047,.023,.009,0,O),M(o,...Z(.091,0),.007,.125,.037,.015,.005,0,O),M(Hn,...Z(.102,0),.013,.087,.024,.009,.004,0,O),M(c,...Z(.106,0),.018,.055,.003,.0018,0,0,O);else{T.add(He.clone(),yn,0,0,0,0,0,O),T.add(Be.clone(),o,0,0,0,0,0,O);for(let z of[-1,1])M(Kn,...Z(.098,z*.016),.01425,.087,82e-5,78e-5,0,0,O)}}if(d)M(1645601,0,0,.008,.144,.111,.037,.017),M(592396,0,0,.021,.124,.093,.015,.007),M(2040359,0,0,.024,.119,.088,.013,.006);else{A(yn,0,0,.001,.061,.033,38),w(o,0,0,.019,.052,.0025);for(let O=0;O<6;O++){let Z=ds*O/6;w(yn,.046*ii(Z),.046*Ai(Z),.019,.005,.001,0,9,4),A(Oo,.046*ii(Z),.046*Ai(Z),.019,.0041,.003,10),A(Hn,.046*ii(Z),.046*Ai(Z),.021,.0021,.0015,6)}w(c,0,0,.019,.038,.00125),w(yn,0,0,.021,.037,.0011),w(Oo,0,0,.025,.036,.001),A(Kn,0,0,.021,.036,.013,36),A(Hn,0,0,.029,.033,.006,36)}for(let O of[-1,1])M(o,O*.009,0,.033,.025,.006,.002,0,0,O*.66);M(c,0,.005,.033,.01,.004,.002);let{finish:Xe,lens:Ie,update:We}=z2(l,r),et=new St(new cn(.417,.155,8,3),Ie);et.position.set(...B(0,-.004,.029)),et.rotation.x=te,h.add(et);let Ke=new En({vertexColors:!0,map:z_(n,l),side:un});_.mesh(h,Xe),L.mesh(b,Xe);let{color:X,uv:ye}=x.mesh(h,Ke).geometry.attributes;return ye.setUsage(Nh),X.setUsage(Nh),h.userData.drive=(O,Z,z=0)=>{let ge=Math.max(0,O.rpm||0),ee=Math.max(0,Math.round(O.speed||0));b.rotation.z=-(O.steer||0)*(1.536-.32*Math.min(ee/120,1)),We(O,Z,z,b.rotation.z);for(let{needle:v,rpm:R}of se)v.rotation.z=en*(1.5-.79-Math.min(1,R?ge/9e3:ee/240)*1.42);let pe=!1,xe=!1;for(let v of ne){let R=v.key===1?O.gear??1:Math.floor((v.key===2?ge:ee)/10**v.n),C=v.key===1&&O.gear===0?11:!R&&v.n?10:R%10;if(C!==v.last){for(let P=0;P<4;P++)ye.setX(v.i+P,(C+(P&1))*88/1536);pe=!0,v.last=C}}let ae=.015;for(let v of _e){let R=v.key?(O.brake||0)>.18:!Z;if(v.on===R)continue;let C=v.col;for(let P=v.i;P<v.i+4;P++)X.setXYZ(P,R?C.r:ae,R?C.g:ae,R?C.b:ae);v.on=R,xe=!0}for(let v of ie){let R=r===1?(ge-3700)/4250>v.n/v.count:ge/9e3>v.n/v.count;if(v.on===R)continue;let C=v.col;for(let P=v.i;P<v.i+4;P++)X.setXYZ(P,R?C.r:ae,R?C.g:ae,R?C.b:ae);v.on=R,xe=!0}pe&&(ye.needsUpdate=!0),xe&&(X.needsUpdate=!0),Ke.color.setScalar(Z?1.01:1.2+Math.min(1,z)*.05)},h.userData.drive({rpm:950,speed:0,gear:1,steer:0},!0,0),h}var i1=(n,e,t)=>Math.min(t,Math.max(e,n)),s1=Math.max,B_=Math.min,O_=[1.29,1.29,1.32,1.45,1.2,1.35,1.23,1.45,1.25,1.37],pu=class{constructor(e,t){this.id=e,this.look=t,this.ride={sway:0,dive:0,previous:0,gear:0,kick:0};let i=this.scene=new cs,s=this.body=new rn,r=this.salon=F2(e,t),o=this.dash=O2(e,t);i.add(s),s.add(r,o),this.cam=new Xn(62,1,.012,9),this.fill=new So(16774893,7766171,1.6),this.key=new Ts(16771543,1.85),this.key.position.set(-2,4,-1),this.rim=new Ts(12771071,.9),this.rim.position.set(1,2,3),this.pulse=new Ts(16757606,0),this.pulse.position.set(.9,2,-1.5),i.add(this.fill,this.key,this.rim,this.pulse)}light(e,t,i=0){this.fill.color.setHex(16774893),this.key.color.setHex(16771543),this.rim.color.setHex(12771071),this.key.position.set(-2,4,-1),this.rim.position.set(1,2,3),this.fill.intensity=t?1.6:.57,this.key.intensity=t?1.85:.4,this.rim.intensity=t?.9:.63,this.pulse.intensity=t?0:i*2.3,this.dash.userData.drive(e,t,i)}dispose(){let e=new Set;this.scene.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let i of[t.material].flat()){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s)}});for(let t of e)t.dispose()}frame(e,t=!1){let i=this.body,s=this.id,r=(O_[s]-.82)/.48;i.scale.set(1,e?r:1,1),i.position.set(0,e?.82*(1-r):0,e?s===8?-.31:s===3||s===9?-.1:0:0),this.hands&&(this.hands.visible=t),this.side&&(this.side.visible=!1);let o=this.salon.userData.shell;o&&(o.visible=!e,o.scale.set(t?1.074:1,1,1),o.position.set(0,t?.022:0,t?.073:0))}glass(e,t,i,s){this.frame(!0),this.light({rpm:920,gear:0,speed:0,steer:0},!0),e.setRenderTarget(i),e.render(this.scene,t),e.setRenderTarget(null),s.cabinTex.value=i.texture,s.paneSize.value.set(e.domElement.width,e.domElement.height)}inspect(e,t,i,s,r){this.frame(!1),this.light(r,!0);let o=this.cam;o.aspect=e.domElement.width/e.domElement.height,o.fov=60+s1(0,1.69-o.aspect)*22,s?(o.position.set(.025,1.08,-.32),o.rotation.set(-.265+i,Math.PI+t,0,"YXZ")):(o.position.set(.265,1.088,.433),o.rotation.set(-.421+i,.235+t,0,"YXZ")),o.updateProjectionMatrix(),e.render(this.scene,o)}race(e,t,i,s,r,o,a,l,c,u=0,f=0){this.hands||(this.hands=N2(this.id,this.look),this.body.add(this.hands)),a&&!this.side&&(this.side=U2(this.id,this.look,a.tex,r),this.body.add(this.side)),this.frame(!1,!0),this.side&&(this.side.visible=!!a);let p=this.cam;p.aspect=e.domElement.width/e.domElement.height;let m=i1((1.98-p.aspect)/.9,0,1),g=this.salon.userData.shell;g&&(g.scale.x=1.069-.133*m,g.position.z=.073-.059*m),this.side&&this.side.position.set(.012-.024*m,.002-.079*m,-.018-.286*m);let y=(t.s+s/2)%s-s/2,d=Math.exp(-.02*y*y),h=this.ride,b=Math.min(.066,l||0),_=B_(1,t.speed/146),x=i1(t.steer*.73+(t.lateral||0)*.13,-1,1),L=(t.speed-h.previous)/s1(.012,b),T=t.brake*.63+i1(-L/67,-.37,.47);h.previous=t.speed,h.gear!==t.gear&&(h.gear&&b>0&&(h.kick=.006),h.gear=t.gear),h.kick*=Math.exp(-b*10),h.sway+=(x*_-h.sway)*(1-Math.exp(-b*7)),h.dive+=(T-h.dive)*(1-Math.exp(-b*7.5));let M=h.sway,A=h.dive,w=h.kick,I=_*(.0011*Math.sin(.71*t.s)+83e-5*Math.sin(1.71*t.s+.7)+.0017*Math.sin(.28*t.s));p.position.set(.365-.028*M,1.079-.012*A+I,.26-.017*A+.012*_-w),p.rotation.set(-.082-.017*A+w,.058-.057*M,.015*M+.4*I,"YXZ"),p.fov=59+s1(0,1.75-p.aspect)*13,p.updateProjectionMatrix(),this.pulse.position.set(-1.92,3.45,y*.64),this.light(t,i,d);let E=u+.54,S=Math.cos(E),U=Math.sin(E),V=.55+.22*Math.sin(t.s*.23)+.14*Math.sin(t.s*.86+1.67)+.09*Math.cos(.568*t.s);if(this.fill.color.setHex(i?15331839:10997759),this.rim.color.setHex(i?14085119:10274815),i){let Y=Math.max(0,S*.74+.38)*(r?.13:.84+.29*V);this.key.position.set(-U*3.6,1.35,-S*3.6),this.key.color.setHex(16760194),this.fill.intensity=1.65,this.key.intensity=Y*(1.63+1.91*V),this.rim.intensity=.86+.19*V}else this.key.position.set(-1,1.8,-2),this.key.color.setRGB(.54+c*.86,.74-c*.56,1-c*.84),this.fill.intensity=.52+(r?.09:0)+.12*V,this.key.intensity=.61+c*.99,this.rim.position.set(1.8,2,1.6),this.rim.intensity=.73+d*.65+f*1.27,this.pulse.position.set(-2.4-t.x,3.62,y*.78),this.pulse.intensity=d*(r?2.84:3.26);this.hands.userData.drive(t,this.dash.userData.rotor.rotation.z),e.autoClear=!1,e.clearDepth(),e.render(this.scene,p),e.autoClear=!0}};var ps=Math.PI,Qa=(n,e,t)=>Math.min(t,Math.max(e,n)),Ka=(n,e,t)=>n+(e-n)*t,V2=[.185,.185,.114,.11,.216,.06,.193,.082,.202,.125],r1=new Map,H2=new Map,V_=new ec;function W2(n){if(!r1.has(n)){let e;H2.set(n,new Promise(i=>e=i));let t=V_.load(ART[n],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=fi,t.anisotropy=4,r1.set(n,t)}return r1.get(n)}function bc(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Vn(i);return s.colorSpace=ln,s.anisotropy=4,s}function G2(){let n=new cs,e=new Ts(16770501,2);return e.position.set(5,8,1),n.add(e,new So(14084863,5462388,1.45)),n}function si(n,e,t=0,i=0){let s=n.points,r=Qa(Math.floor(e/2),0,s.length-2),o=e*.5-r,a=s[r],l=s[r+1],c=Ka(a.dir,l.dir,o),u=Ka(a.x,l.x,o),f=Ka(a.y,l.y,o)+i,p=Ka(a.z,l.z,o);return{x:u+Math.cos(c)*t,y:f,z:p+Math.sin(c)*t,a:c,w:Ka(a.w,l.w,o),k:Ka(a.k,l.k,o),s:e}}function G_(n){let e=n.points,t=0;e.forEach((i,s)=>{let r=e[Math.min(s+1,e.length-1)],o=e[Math.max(s-1,0)],a=Math.atan2(r.x-o.x,o.z-r.z);for(;a-t>ps;)a-=2*ps;for(;a-t<-ps;)a+=2*ps;i.dir=t=a})}function H_(n){let e=new Set;n.removeFromParent(),n.traverse(t=>{t.geometry&&e.add(t.geometry);for(let i of[t.material].flat())if(i){e.add(i);for(let s of Object.values(i))s?.isTexture&&e.add(s);for(let s of Object.values(i.uniforms||{}))s.value?.isTexture&&s!==i.uniforms?.horizon&&e.add(s.value)}});for(let t of e)t.dispose()}var q2=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,W_=`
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
 float scale=.066+.029*max(along,0.);
 float miss=across/scale+ripple;
 float longMiss=(along-at)/(.73+at*.63);
 float lobe=1./(1.+miss*miss+longMiss*longMiss);
 return (lobe*.52+lobe*lobe*1.45)*smoothstep(.1,1.,along)
        *smoothstep(0.,4.0,len-along)*(1.-smoothstep(43.,79.,len));
}
// Filter a narrow strip with a pixel footprint so paired centre marks
// keep their area as the road approaches the vanishing point.
float lineCoverage(float dist,float radius,float width){
 return clamp((radius+width-dist)*(.5/width),0.,min(1.,radius/width));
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
 float lightPool=exp(-lampS*lampS*.0134-lampD*lampD*.037);
 // Warm sodium glow near the post, with cooler spill at the edge.
 vec3 gold=vec3(1.,.544,.204);
 vec3 blue=vec3(.417,.718,1.);
 float halo=lightPool*(.62+.67*lightPool);
 vec3 lux=mix(vec3(1.),vec3(.15,.24,.35),night);
 float beam=0.,sunlit=1.;
 const float finishS=FINISH;
 if(night>.5){
   // Two soft cutoffs follow the car's local pitch. A wider near lobe
   // sweeps the rail before the brighter centres pass over the apex.
   float ahead=max(0.,forward);
   float rise=dif.y-ahead*incline;
   float cutoff=1.-smoothstep(.77+ahead*.029,1.34+ahead*.058,rise);
   float off=abs(across);
   float side=off-.65-.047*ahead;
   float width=.88+.161*ahead;
   float ramp=smoothstep(.6,4.3,forward)*(1.-smoothstep(24.,67.,forward));
   float lobes=exp(-side*side/(width*width));
   float rim=1.-smoothstep(2.1+.17*ahead,4.+.52*ahead,off);
   beam=ramp*cutoff*(lobes*.85+rim*.31);
   float core=exp(-off*.55)*smoothstep(1.,5.,forward)*(1.-smoothstep(17.,44.,forward));
   lux+=gold*halo*1.11+vec3(.705,.862,1.)*(beam*.75+core*.27);
 }else{
    // Rotate two different crowns into the path of the sunrise. Wider
    // penumbrae on overcast mornings keep asphalt shadows soft.
    vec2 floorUV=vec2(d+s*.38,s-d*.46);
    vec2 c1=fract(floorUV*vec2(.093,.076));
    vec2 c2=fract(floorUV*vec2(.13,.19)+vec2(.34,.53));
    vec3 shade=texture2D(leaves,c1*.49+.005,1.15).rgb;
    vec3 shade2=texture2D(leaves,c2*.49+vec2(.505,.505),1.56).rgb;
    float lit=smoothstep(.17,.41,shade.r*.56+shade2.b*.81);
    float canopy=clamp(.81+.29*sin(s*.092+d*.67)+.19*sin(s*.57-d*.31),.08,1.);
    canopy*=.19+.81*smoothstep(38.,73.,min(s,finishS-s));
    sunlit=1.-(1.-lit)*canopy*(ty<.5?1.:.54);
    lux=mix(vec3(.396,.535,.764),vec3(1.381,1.139,.866),sunlit);
    lux=mix(lux,vec3(.64,.735,.856)*(.81+.27*sunlit),wet*.741);
 }
 float distFog=smoothstep(40.,256.,r);
 if(ty<.5){
    float edge=w-abs(d);
    vec2 uv=vec2(d,s)*.15;
    vec3 stone=texture2D(asphalt,uv).rgb;
    float g=texture2D(asphalt,uv*3.32).g;
    float grain=texture2D(cement,uv*.45).g;
    float base=texture2D(rock,vec2(.173*d+.008*s,.055*s),1.87).r;
    float grit=(g-.32)*1.69+(stone.r-.32)*1.21;
    col=(stone*.82+vec3(g*.25))*vec3(.865,.949,1.018);
    col*=.91+.47*(grain-.38);
    // Repaired tarmac, seams and broken-up grit at the shoulder.
    float repair=smoothstep(.446,.5,grain+g*.133+.037*sin(s*.52));
    col*=1.-repair*.127;
    float rim=1.-smoothstep(.01,.48,edge+g*.25-.1);
    col=mix(col,vec3(.242,.226,.161)*(grain*1.3+g),rim*.63);
    float mid=abs(d);
    float aa=clamp(fwidth(d)*.53,.006,.225);
    float white=max(lineCoverage(abs(edge-.28),.065,aa),
                    lineCoverage(abs(mid-.126),.054,aa));
    // Worn, faintly wandering tyre paths reflect less standing water.
    float lane=abs(mid-w*.5),track=lane-.76+.08*(base-.33)+.041*sin(.14*s);
    float roll=exp(-track*track*9.);
    float polish=exp(-track*track*41.);
    float wear=clamp(.693+.57*g+.47*(grain-.46)+.18*(base-.31),.47,1.);
    col*=.983-.155*roll-.082*polish+.04*grain;
    if(ty<-.25){
      vec2 st=vec2((mid-w*.5)/2.55+.5,fract(s/14.));
      if(d<0.)st.x=1.-st.x;
      white=max(white,texture2D(roadMark,st).r);
    }
    col=mix(col,vec3(.904,.923,.941)*wear,white);
    col*=1.-.42*(1.-smoothstep(.035,.8,edge));
    col*=lux*(1.-wet*(.457-.196*white));
    vec3 eye=vPos-cameraPosition;
    vec3 vx=dFdx(vPos),vy=dFdy(vPos);
    vec3 norm=normalize(cross(vx,vy));
    float height=clamp(abs(dot(eye,norm)),.84,5.2);
    float path=1.-.35*roll;
    float oblique=smoothstep(1.,16.,r);
    // Standing water collects in broad depressions in the stone. Its
    // edge catches the sky differently from the finer aggregate.
    float pit=.29*(grain-.46)+.83*(base-.315)+.161*grit;
    float pool=smoothstep(-.063,.093,pit-.021*roll);
    float film=path*(.429+.571*pool);
    if(wet>.5){
      vec2 down=vec2(projected.x,-projected.y)/projected.w*.5+.5;
      down.y=clamp(down.y+.074*grit-.13,.20,.98);
      vec3 skyRef=pow(texture2D(skyTex,skyOffset+down*skyScale,1.83).rgb,vec3(.4545));
      vec3 reflected=mix(vec3(.404,.539,.647),vec3(.135,.293,.389),night);
      reflected=mix(reflected,skyRef,.418);
      // Intersect the reflected ray with the verge in the road's
      // local frame. Lower rays hit the kerb or corrugated barrier,
      // higher rays see the soft silhouette of the banks and trees.
      vec2 lateral=normalize(vx.xz*dFdy(s)-vy.xz*dFdx(s));
      lateral*=sign(dFdx(d)*dFdy(s)-dFdy(d)*dFdx(s));
      float side=dot(eye.xz,lateral);
      float span=(w+.316-sign(side)*d)/max(abs(side),.053);
      float rise=span*height+grit*.428;
      float postUV=abs(fract((s+span*length(eye.xz))*.25+.5)-.5);
      float rail=(1.-smoothstep(.106,.246,abs(rise-.695)))*(.4+.49*pool);
      float flag=1.-smoothstep(.016,.047,postUV);
      float brush=texture2D(leaves,fract(vec2((s+min(2.,span)*length(eye.xz))*.067,clamp(rise*.127,.01,.93)))*.49+vec2(.505,.505),1.38).g;
      float cover=(1.-smoothstep(2.,8.,rise))*mix(.44,.03,smoothstep(.27,.745,brush));
      reflected*=1.-cover;
      reflected=mix(reflected,vec3(.042,.047,.059),1.-smoothstep(.061,.201,rise));
      if(side>0.||abs(ty+.1)<.025||abs(ty+.6)<.025)rail*=.12;
      reflected=mix(reflected,vec3(.63,.713,.83)*(.447+.37*beam+.16*lightPool),rail);
      reflected*=1.-.53*flag*(1.-smoothstep(.46,.65,rise));
      col+=reflected*film*(.52+.42*oblique)*(.91-.49*white);
    }
    if(night>.5){
      float rip=(texture2D(asphalt,vec2(d*.34,s*1.7)).r-.32)*7.3+grit;
      float spec=lampStreak(vT.yz,eye.xz,height,rip)
                +lampStreak(vUv,eye.xz,height,rip);
      float glint=spec*(.066+wet*(.41+.75*film))*(1.-.51*white)*clamp(.81+grit*2.1,.16,1.5);
      col+=(gold+vec3(0.,.21,.245)*smoothstep(.73,1.47,glint))*glint;
      col+=gold*lightPool*(.01+.098*wet)*(.83+grit);
      col+=blue*oblique*(.037+wet*.046)*(1.+grit);
    }else{
      col+=vec3(.101,.086,.074)*sunlit*oblique*(.36+polish*.31+base*.41)*(1.-.73*wet);
    }
    white*=1.-smoothstep(36.,92.,r);
    col+=vec3(.092,.115,.126)*white*night*(.44+.56*wet);
    float spacing=abs(mod(s+3.,6.)-3.);
    float shutter=clamp(fwidth(s)*.57,.021,.31);
    if(spacing<.13+shutter&&r<39.){
      float stud=min(mid,abs(edge-.102));
      float cap=1.-smoothstep(.049,.078+aa,stud);
      float hit=cap*lineCoverage(spacing,.099,shutter);
      vec3 hue=mix(d<0.?vec3(1.,.28,.11):vec3(1.,.78,.31),vec3(.9,.96,1.),1.-step(.11,mid));
      float raised=cap*lineCoverage(spacing,.13,shutter)*(1.-smoothstep(24.,39.,r));
      col=mix(col,vec3(.098,.104,.116),raised);
      col=mix(col,hue*(.81+night*beam*.82),hit*(1.-smoothstep(21.,39.,r)));
    }
    float line=min(abs(s-5.),abs(s-finishS));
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
      contact*=1.-(.105+.33*lightPool)*(1.-smoothstep(.26,.476,pattern))*(.5+.5*abs(d)/w);
    }
    col*=contact;
    // The hard morning sun falls across the leading car and the bonnet.
    // The material's contact patch remains underneath the vehicle.
    if(night<.5&&driver<.5&&abs(forward)<3.2){
      float body=1.-smoothstep(.46,1.1,abs(across-1.12));
      body*=1.-smoothstep(1.37,2.26,abs(forward+.77));
      col*=1.-vec3(.448,.358,.23)*body*sunlit*(1.-.73*wet);
    }
    if(rivalPose.w>.0){
     // Spill from the other car remains visible in the rear view and
     // grazes the ground ahead of the rival when it passes.
     vec2 diffR=vPos.xz-rivalPose.xy;
     vec2 axisR=vec2(sin(rivalPose.z),-cos(rivalPose.z));
     float fwd=dot(diffR,axisR);
     float crossR=dot(diffR,vec2(-axisR.y,axisR.x));
     if(night>.5&&fwd>1.8&&fwd<32.){
       float crossing=abs(crossR);
       float shoulder=1.-smoothstep(.71+fwd*.078,1.26+fwd*.25,crossing);
       float lobe=smoothstep(2.,4.1,fwd)*(1.-smoothstep(6.,32.,fwd));
       col+=vec3(.148,.192,.22)*lobe*shoulder*(.83+.37*white+grit*.71);
     }
     if(night<.5){
       float body=1.-smoothstep(.46,1.14,abs(crossR-1.17));
       body*=1.-smoothstep(1.41,2.29,abs(fwd+.79));
       col*=1.-vec3(.45,.37,.216)*body*sunlit*(1.-.73*wet);
     }
     if(driver>.5&&fwd<3.&&fwd>-14.){
       // Project the brake-light pair towards the eye, converging naturally
       // along their length. The dark reflection between the lamps anchors
       // the car to the road and also catches its cast shadow.
       vec2 right=vec2(-axisR.y,axisR.x);
       float z=fwd,x=crossR;
       float close=max(0.,-z-1.94);
       vec2 toEye=cameraPosition.xz-rivalPose.xy;
       float reach=max(.93,-dot(toEye,axisR)-1.94);
       float depth=clamp(close/reach,0.,1.);
       float lateral=abs(x-dot(toEye,right)*depth);
       float lineX=lateral-(1.-depth)*.626;
       float ao=exp(-x*x*.85-z*z*.144);
       float silhouette=(1.-smoothstep(.43,.99,lateral))*(1.-smoothstep(.0,.51,depth))*(1.-smoothstep(-1.,.3,z));
       col*=1.-.55*ao-wet*silhouette*.32;
       float tailGrain=clamp(.363+grit*3.56+.798*film,.06,1.61);
       lineX+=grit*.367;
       float smear=.083+.024*close+.118*(1.-film);
       float fade=smoothstep(.94,2.7,reach)*(1.-smoothstep(.36,.64,depth))*(1.-smoothstep(3.65,10.91,close));
       float ray=lineX/max(smear,.08);
       float tail=(1./(1.+ray*ray))*smoothstep(1.83,2.46,-z)*fade;
       col*=1.-vec3(.11,.368,.32)*tail*wet;
       col+=vec3(1.,.061,.018)*(tail*(.029+wet*.713)*tailGrain+ao*.2)*rivalPose.w;
     }
    }
 } else if(ty<1.5){
   vec2 leafUV=vUv;
   if(ty>1.1)leafUV.y+=max(0.,.66-vUv.y)*3.28;
   vec4 leaf=texture2D(leaves,leafUV);
   if(leaf.a<.58||min(leaf.r,leaf.b)>.57)discard;
   col=(leaf.rgb*max(.33,1.-min(leaf.r,leaf.b)*.88))*lux*vT.y*vec3(.86,1.,.91);
   col*=1.+.135*sin(vP.x*1.31+vP.y)*vec3(1.1,.51,-.52);
   col+=night*(leaf.g*.52+leaf.r*.45)*vec3(.042,.11,.187)*vT.y;
   col+=vec3(.006,.019,.038)*night;
   // A warm translucent fringe in the upper canopy, cooler dark fronds
   // near the forest floor, separated by fine back-lit leaf texture.
   float translucency=smoothstep(.22,.68,leaf.r+.52*(leaf.g-leaf.r));
   col*=mix(vec3(.748,.91,1.23),vec3(1.,1.,1.),translucency);
   col+=vec3(.19,.117,.022)*translucency*translucency*(night*lightPool+(1.-night)*sunlit*(1.-wet*.84))*vT.y;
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
   float luma=min(1.2,lux.g);
   col=vec3(.425,.472,.503)*min(lux,vec3(1.28))*vT.y;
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
      col+=gold*night*lightPool*bright*.23;
      col+=vec3(.086,.117,.183)*(1.-night)*vT.y;
      col+=vec3(.4,.185,.045)*(1.-night)*(1.-wet)*bright*sunlit;
      col*=1.-.18*wet*(1.-bright);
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
 float air=smoothstep(9.,90.,r)*(.116+.12*wet);
 vec3 mist=mix(mix(vec3(.767,.587,.472),vec3(.32,.451,.584),wet),vec3(.138,.224,.368),night);
 col=mix(col,mist,air);
 col=mix(col,fog,distFog*.85);
 if(r>110.){
   vec2 coord=skyOffset+(projected.xy/projected.w*.5+.5)*skyScale;
   vec3 horizon=pow(texture2D(skyTex,coord).rgb,vec3(.4545));
   col=mix(col,horizon,smoothstep(110.,206.,r));
 }
 gl_FragColor=vec4(col,1.);
}`;function X2(n){let e=[],t=[],i=[],s=[],r=[];return{quad(o,a,l,c,u,f=1,p=[0,0,1,0,1,1,0,1]){let m=e.length/3,g=u<=0&&f?.x!==void 0;for(let y of[o,a,l,c])e.push(y.x,y.y,y.z),i.push(y.s,y.d,y.w),g?s.push(u,f.x,f.z):s.push(u,Array.isArray(f)?f[s.length/3-m]:f,0);t.push(...p),r.push(m,m+1,m+2,m,m+2,m+3)},finish(){let o=new Ft;for(let[a,l,c]of[["position",e,3],["uv",t,2],["param",i,3],["tint",s,3]])o.setAttribute(a,new Mt(l,c));return o.setIndex(r),o.computeBoundingSphere(),new St(o,n)}}}function q_(n,e,t,i){let s=t.route===3,r=!t.day,o=s?7371:1711,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=bc(s?768:1,s?768:1,(h,b,_)=>{if(s)for(let x=0;x<4;x++){let L=x*192;h.fillStyle=(r?["#10192e","#142133","#152137","#242a37"]:["#879095","#939592","#8f918e","#968b80"])[x],h.fillRect(L,0,192,_);for(let T=0;T<32;T++){let M=T*24,A=!1;h.fillStyle=r?"#354157":"#d3c8b5",h.fillRect(L,M+21,192,2);for(let w=0;w<8;w++){let I=L+w*24;w%2===0&&(A=a()>.57),h.fillStyle=r?"#060d1a":"#4b6070",h.fillRect(I+2,M+2,20,17);let E=r?["#ffd693","#97d2ff","#edd4b3","#74a8d2","#ffad63"]:["#b7c2c5","#d7b892","#a7b3b7","#496377","#7893a7"];h.fillStyle=E[Math.floor(a()*5)],h.globalAlpha=A?.65+a()*.35:.045+a()*.1,h.fillRect(I+3,M+4,18,14),h.globalAlpha=1,h.fillStyle=r?"#19212e":"#564e46",h.fillRect(I+12,M+4,1,14),a()<.38&&(h.fillStyle=r?"#3c4a5d":"#c0bfbb",h.fillRect(I+14,M+15,8,6))}}h.fillStyle=r?"#32425d":"#ccc0b2";for(let T=0;T<192;T+=48)h.fillRect(L+T,0,3,_)}});l.colorSpace=Yi,l.wrapT=fi;let c=new jt({side:un,uniforms:{...i,facades:{value:l}},vertexShader:q2,fragmentShader:`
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
   }`});c.map=l;let u=X2(c),f=(h,b,_)=>({x:h,y:b,z:_,s:0,d:0,w:0});function p(h,b,_,x,L,T=1){let{x:M,y:A,z:w}=h,I=f(M-b/2,A,w-x/2),E=f(M+b/2,A,w-x/2),S=f(M+b/2,A,w+x/2),U=f(M-b/2,A,w+x/2),V=Y=>({...Y,y:Y.y+_});for(let[Y,F,G]of[[I,E,.85],[E,S,.69],[S,U,1],[U,I,.77]]){let D=Math.floor(a()*4)*.25+.002,H=D+.246,K=_/84;u.quad(Y,F,V(F),V(Y),L,G*T,[D,0,H,0,H,K,D,K])}u.quad(V(I),V(E),V(S),V(U),1,T)}let m=Math.min(...e.points.map(h=>h.y))-5;s||u.quad(f(-2100,m,480),f(2100,m,480),f(2100,m,-4250),f(-2100,m,-4250),2);let g=[];function y(h,b,_){if(g.some(x=>Math.hypot(h-x.x,b-x.z)<_))return!1;for(let x=0;x<e.points.length;x+=3){let L=e.points[x];if(Math.abs(b-L.z)<_+4&&Math.abs(h-L.x)<_+4)return!1}return g.push({x:h,z:b}),!0}let d=(t.reverse?-1:1)*(s?-1:1);if(s)for(let h=14;h<e.length+85;h+=36){if(a()<.24)continue;let b=si(e,h,d*(49+a()*68));for(let _=0;_<4;_++){let x=b.x+a()*40-20,L=b.z+a()*73-36;if(!y(x,L,19))continue;let T=10+a()*6,M=T*(.61+a()*.38),A=b.y-11+a()*31;p(f(x,A-70,L),T,70,M,0,.78+a()*.42),p(f(x,A,L),T+.35,.68,M+.35,1,1.21),p(f(x,A+.64,L),T*.48,2.34,M*.62,1,1.48),a()>.54&&(p(f(x,A+2.95,L),.26,3.8,.26,1,1.86),p(f(x,A+6.73,L),.37,.47,.37,3,0))}}else for(let h=0;h<e.length+140;h+=80){let b=si(e,h,d*(75+a()*65)),{x:_,z:x}=b;if(y(_,x,30))if(a()<.48){let L=null,T;for(let M=0;M<=24;M++){let A=M*ps/12,w=Math.cos(A)*29,I=Math.sin(A)*24,E=[f(_+w,m-.7,x+I),f(_+w*.74,m+4+a()*3,x+I*.67),f(_+w*.33+3,m+8+a()*3,x+I*.38),f(_+4,m+14,x-3)];if(M||(T=E),M===24&&(E=T),L)for(let S=0;S<3;S++)u.quad(L[S],E[S],E[S+1],L[S+1],4,.68+a()*.43);L=E}}else p(f(_,m-.3,x),9,1.42,3,1,1.11),p(f(_-1.31,m+1.1,x),4.2,1.52,2.75,1,2.72),p(f(_-1.31,m+1.78,x),4.34,.52,2.84,3,1),p(f(_-1.31,m+2.54,x),.11,6.6,.11,1,2.8),p(f(_-1.31,m+9.12,x),.27,.29,.27,3,0)}n.add(u.finish())}function X_(n,e,t){let i=1801+t.route*87,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=t.day?0:1,o=t.route===1?46:40,a={driver:{value:0},incline:{value:0},rivalPose:{value:new qt(0,0,0,0)},carLoc:{value:new Me},dir:{value:new Me},night:{value:r},wet:{value:t.rain?1:0},period:{value:o},fog:{value:r?new Me(.078,.16,.25):new Me(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((M,A)=>a[M]={value:W2(A===4?"trees":"terrain"+A)}),a.skyTex={value:n.background},a.skyScale={value:n.background.repeat},a.skyOffset={value:n.background.offset};let l=t.route===3,c=t.route===4;c&&q_(n,e,t,a),R2(n,e,t,a);let u=bc(256,512,(M,A,w)=>{M.fillStyle="#000",M.fillRect(0,0,A,w),M.fillStyle="#fff",M.textAlign="center",M.textBaseline="middle",M.save(),M.translate(A/2,w*.35),M.scale(1,1.34),M.font="900 72px sans-serif",M.fillText("SLOW",0,0,A*.91),M.restore(),M.save(),M.translate(A/2,w*.642),M.scale(1,1.27),M.font="900 99px sans-serif",M.fillText("\u6162\u99DB",0,0,A*.92),M.restore()});u.colorSpace=Yi,a.roadMark={value:u};let f=new jt({uniforms:a,vertexShader:q2,fragmentShader:W_.replace("FINISH",e.length.toFixed(1)),side:un});f.map=u;let p=bc(128,128,M=>{let A=M.createRadialGradient(64,64,0,64,64,64);for(let[w,I]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])A.addColorStop(w,"rgba(255,187,94,"+I+")");M.fillStyle=A,M.fillRect(0,0,128,128)}),m=new Aa({map:p,blending:hi,transparent:!0,depthWrite:!1}),g={},y=(M,A,w)=>{let I=M+A+w;if(g[I])return g[I];let E=bc(w===3?256:w===1?128:768,w===3?256:w===1?128:192,(S,U,V)=>{if(S.fillStyle=w===1?"#0d1115":w===2?"#121a24":"#09518d",S.fillRect(0,0,U,V),S.fillStyle="#fffefa",S.textAlign="center",w===3){S.clearRect(0,0,U,V),S.beginPath(),S.moveTo(128,25),S.lineTo(240,222),S.lineTo(16,222),S.closePath(),S.strokeStyle="#ed3024",S.lineWidth=25,S.lineJoin="round",S.fill(),S.stroke(),M==="L"&&(S.translate(256,0),S.scale(-1,1)),S.strokeStyle="#121720",S.lineWidth=23,S.beginPath(),S.moveTo(98,193),S.lineTo(98,162),S.quadraticCurveTo(98,126,132,126),S.lineTo(157,126),S.stroke();return}if(w===1){S.fillRect(0,0,U,4),S.fillRect(0,124,U,4),M==="L"&&(S.translate(128,0),S.scale(-1,1)),S.beginPath(),S.moveTo(7,6),S.lineTo(62,6),S.lineTo(122,64),S.lineTo(62,122),S.lineTo(7,122),S.lineTo(67,64),S.fill();return}if(w===2){S.fillStyle="#ee2925",S.fillRect(0,0,U,13),S.fillRect(0,V-13,U,13),S.fillStyle="#fff",S.font="italic bold 88px sans-serif",S.fillText(M,U*.5,125);for(let Y=0;Y<4;Y++)for(let F=0;F<4;F++)(Y+F)%2===0&&(S.fillRect(24+Y*30,36+F*30,30,30),S.fillRect(624+Y*30,36+F*30,30,30));return}S.strokeStyle="white",S.lineWidth=6,S.strokeRect(6,6,U-12,V-12),S.fillStyle="#075286",S.fillRect(22,18,111,150),S.fillStyle="#ffffff",S.beginPath(),S.moveTo(27,82),S.lineTo(83,26),S.lineTo(139,82),S.lineTo(128,94),S.lineTo(93,59),S.lineTo(93,164),S.lineTo(73,164),S.lineTo(73,59),S.lineTo(38,94),S.fill(),S.font="bold 65px sans-serif",S.fillText(M,446,88,558),S.font="bold 42px sans-serif",S.fillText(A,446,151,558)});return g[I]=new En({map:E,alphaTest:w===3?.45:0})},d=[],h=new Map,b=-130,_=0;for(let M=0;M<e.length;M+=2){let A=si(e,M).k;if(Math.abs(A)>.0125&&Math.abs(_)<=.0125&&M-b>138&&M>77){let w=Math.floor((M-25)/14)*14;h.set(w,A>0?"R":"L"),b=M}_=A}let x=M=>si(e,M,1.37-si(e,M).w),L=new Map,T=M=>(L.has(M)||L.set(M,x(M)),L.get(M));for(let M=-96;M<e.length+62;M+=96){let S=function(D,H,K,te,fe,Ae){let oe=si(e,D-.105,H,K),B=new St(new cn(te,fe),Ae);B.position.set(oe.x,oe.y,oe.z),B.rotation.y=-oe.a,A.add(B)},U=function(D,H,K,te,fe,Ae=1,oe=5){let B=I(D-te,H-te,K),se=I(D+te,H+te,K),ne=I(D-te,H+te,K),ie=re=>({...re,y:re.y+fe});w.quad(B,ne,ie(ne),ie(B),oe,Ae),w.quad(ne,se,ie(se),ie(ne),oe,Ae*.72);let _e=I(D+te,H-te,K);w.quad(_e,B,ie(B),ie(_e),oe,Ae*.58),w.quad(se,_e,ie(_e),ie(se),oe,Ae*.87)},V=function(D,H,K,te,fe,Ae,oe=0,B=1){if(Math.sign(H)!==G(D)&&(D>3&&D<21||D>e.length-25&&D<e.length-3))return;let se=si(e,D),ne=Math.abs(Math.sin(oe))*te*.5,ie=.73+Math.abs(Math.cos(oe))*te*.5+.55*ne*ne*Math.abs(se.k);H=Math.sign(H)*Math.max(Math.abs(H),se.w+ie);let _e=I(D,H,K),re=_e.a+oe,le=Math.cos(re)*te*.5,de=Math.sin(re)*te*.5,ce={..._e,x:_e.x-le,z:_e.z-de},W={..._e,x:_e.x+le,z:_e.z+de},Te=Ae%2*.5+.005,Ee=Te+.49,Ne=Ae<2?.505:.005,Le=Ne+.49;Math.sin(D*12.05+H*3.45)<0&&([Te,Ee]=[Ee,Te]),w.quad(ce,W,{...W,y:W.y+fe},{...ce,y:ce.y+fe},1,[B*.52,B*.52,B,B],[Te,Ne,Ee,Ne,Ee,Le,Te,Le])},Y=function(D,H,K,te,fe,Ae,oe,B,se,ne=2.3){let ie=I(D,H,K),_e=I(te,fe,Ae),re=[],le=[];for(let de=0;de<4;de++){let ce=Math.cos(de*Math.PI*.5+.27),W=Math.sin(de*Math.PI*.5+.27);re.push({...ie,x:ie.x+ce*oe,z:ie.z+W*oe}),le.push({..._e,x:_e.x+ce*B,z:_e.z+W*B})}for(let de=0;de<4;de++){let ce=(de+1)%4,W=[1.24,.85,.48,.78][de]*se;w.quad(re[de],re[ce],le[ce],le[de],ne,[W*.68,W*.68,W,W],[0,0,.38,0,.38,1,0,1])}},F=function(D,H,K,te){let fe=Math.sin(D*19.573+H),Ae=Math.sin(D*11.31+H),oe=D-Math.round(D/o)*o;H<0&&Math.abs(oe)<6&&(D+=(oe<0?-6:6)-oe);let B=H*(K+1.51+.36*fe),se=D+fe,ne=B-H*(.31+Ae*.26),ie=5.48+1.13*Ae,_e=H*(K-1.42-1.29*fe),re=se+Ae*2,le=ne-H*(.67+.39*fe),de=se+.71*Ae;Y(D,B,te?.18:-1.2,se,ne,ie-1.72,.31+.078*fe,.188,.83),Y(se,ne,ie-1.76,se-.28,ne+H*.15,ie+1.11,.191,.125,.92),Y(se-.28,ne+H*.15,ie+1.06,se+.75,B+H*.47,ie+3.3,.13,.045,.86),Y(se,ne,ie-1.72,de,le,ie-.21,.153,.112,.91),Y(de,le,ie-.22,re,_e,ie+1.47,.119,.041,.9),Y(de,le,ie-.22,re-.8,_e+H*.62,ie+2.23,.091,.026,.8),Y(se-.18,ne,ie+.21,se-2.58,_e+1.08*H,ie+1.87,.128,.044,.8);let ce=(W,Te,Ee,Ne,Le,je)=>{let $e=I(W-.91,Te-Ne*H,Ee+1.31),N=I(W+1.4,Te+Ne*H,Ee-.34),k=I(W+1.73,Te+(Ne+.49)*H,Ee+Le),ve=I(W-.62,Te-(Ne+.24)*H,Ee+Le+.71),Se=.007+.5*je,Ce=Se+.486;w.quad($e,N,k,ve,1.2,[.63,.61,.88,.85],[Se,.994,Se,.518,Ce,.518,Ce,.994])};ce(re,_e+H*.88,Math.max(4.25,ie-1.32),3.89+fe*.54,5.49,1),ce(se-2.36,_e+1.72*H,Math.max(4.53,ie-1.07),3.61,5.84,1)},A=new rn,w=X2(f),I=(D,H,K)=>({...si(e,D,H,K),d:H}),E=(D,H,K=0,te=0)=>I(D,(si(e,D).w+K)*H,te),G=D=>(t.route===1||c?-1:1)*(t.reverse?-1:1);for(let D=M;D<M+96;D+=2){let H=D+2,K=si(e,D),te=K.w,fe=h.get(Math.floor(D/14)*14),Ae=G(D)>0||Math.abs(K.k)>.012,oe=(Math.floor(D/o)+1)*o,B=T(oe),se=T(oe+o);if(w.quad(E(D,-1),E(D,1),E(H,1),E(H,-1),(fe?-.5:0)-(Ae?0:.1),B,[se.x,se.z,se.x,se.z,se.x,se.z,se.x,se.z]),fe&&D%14===0){let ne=-te-.49;U(D,ne,.1,.05,1.86,.86),S(D,ne,2.03,1.23,1.23,y(fe,"",3))}for(let ne of[-1,1]){let re=function(de,ce,W,Te,Ee,Ne,Le=4,je=1){w.quad(E(D,ne,de,typeof ce=="function"?ce(D):ce),E(H,ne,de,typeof ce=="function"?ce(H):ce),E(H,ne,W,typeof Te=="function"?Te(H):Te),E(D,ne,W,typeof Te=="function"?Te(D):Te),Ee,Ne,[D/Le,0,H/Le,0,H/Le,je,D/Le,je])},ie=ne===G(D),_e=de=>3.7+Math.sin(de*.024)*1.43+Math.sin(de*.075)*.5;re(0,0,.042,.114,4,.91,3,.08),re(.042,.114,.68,.117,4.08,[.97,.97,.43,.43],4,1),ie?(re(.68,.115,.88,.77,4.24,[.56,.56,1,1],3,1),re(.88,.77,3.9,_e,2,[.57,.57,1,1],6),re(3.9,_e,16,de=>_e(de)+6,3,.74,7,1.7)):(re(.68,.115,2,-.42,3,.8),re(2,-.42,17,-9,3,.64,7,2.5),re(17,-9,17,-42,2,.51,11,3)),(!ie||Math.abs(K.k)>.012)&&(re(.35,.52,.29,.615,5.12,.36),re(.29,.615,.36,.7,5.12,.87),re(.36,.7,.29,.79,5.12,.48),re(.29,.79,.36,.87,5.12,1.17),D%4===0&&(U(D,ne*(te+.478),.1,.061,.765,.61),U(D,ne*(te+.478),.115,.104,.065,.36),U(D,ne*(te+.457),.55,.078,.28,.28)),D%8===0&&(U(D,ne*(te+.352),.852,.066,.119,.4),U(D,ne*(te+.35),.869,.072,.075,ne<0?1:0,6)));let le=ie||(l||c?Math.sin(D*.019+(l?-.95:2.784))>.77:Math.sin((D-136)*.014+t.route*.8)>.12||Math.cos((D-98)*.041)>.82);if(ie&&D%4===0){let de=Math.sin(D*1.863),ce=ne*(te+1.59+.32*de);de>-.62&&V(D+.83,ce,.66,2.9+.97*de,1.6+.86*de,3,ne*1.39,.91),de<.85&&V(D+.31,ne*(te+3.96),_e(D)-1.26,4.72,3.36+.76*de,3,ne*1.35,.96)}if(D%4===0&&(le||s()<(l||c?.12:.45))&&V(D+s(),ne*(te+(ie?1.65:1.32)),ie?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,ne*(.54+s()*.83),.88+s()*.2),le&&D%6===0){let de=ne*(te+3+s()*2.9),ce=6+s()*5.3;(l||c)&&(de=ne*Math.max(Math.abs(de),te+.57+ce*.5)),V(D,de,ie?1.1:-1.9,ce,ce*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),V(D+s()*4,ne*(te+7.8),ie?1.84:-6.25,10+s()*5.2,11+s()*4.69,1,ne*.91,.79)}le&&D>68&&(D+(ne<0?8:0))%16===0&&D<e.length-42&&F(D,ne,te,ie),D%12===0&&K.k*ne<-.012&&(U(D,ne*(te+.49),.1,.058,1.35,.95),S(D,ne*(te+.44),1.53,.98,.98,y(K.k>0?"R":"L","",1)))}if(D%o===0){let ne=-te-.569;Y(D,ne,.08,D,ne,6.76,.117,.063,.94,5),U(D,ne,.04,.148,.172,.37),U(D,ne,.14,.1,.84,.56),U(D,ne,.93,.107,.068,.89),U(D,ne,6.53,.074,.26,.58),Y(D,ne,6.66,D,ne+.61,6.96,.094,.079,.82,5),Y(D,ne+.61,6.96,D,ne+2.03,7.1,.086,.058,1.11,5),Y(D,ne,6.43,D,ne+.84,6.98,.041,.029,.84,5);let ie=(_e,re,le)=>I(D+_e,ne+re,le);for(let _e of[-1,1]){let re=_e*.161;w.quad(ie(re,1.47,7.02),ie(re,2.53,7.02),ie(re*.72,2.42,7.16),ie(re*.72,1.62,7.21),5,.58),w.quad(ie(re,1.47,7.02),ie(re,2.53,7.02),ie(re*.86,2.45,6.93),ie(re*.86,1.6,6.93),6,0)}if(w.quad(ie(-.142,1.6,6.93),ie(-.142,2.45,6.93),ie(.142,2.45,6.93),ie(.142,1.6,6.93),6,0),w.quad(ie(-.161,2.53,7.02),ie(.161,2.53,7.02),ie(.116,2.42,7.16),ie(-.116,2.42,7.16),5,.74),r){let _e=new Fl(m),re=I(D-.22,ne+2,6.91);_e.position.set(re.x,re.y,re.z),_e.scale.set(7.85,7.85,1),A.add(_e)}}if(D>0&&(D===56||D%500===0)&&D<e.length-80){let ne=-te-1.79;for(let ie of[-1,1])U(D,ne+ie*.85,0,.062,2.74,.86);S(D,ne,2.81,3.9,1,y(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053","\u5C71\u9802\u9053","\u6E05\u6C34\u7063\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road","Peak Road","Clear Water Bay Rd"][t.route]+"   "+((e.length-D)/1e3).toFixed(1)+" km",0))}if((D>=14&&D<=54||D>e.length-60&&D<e.length+24)&&D%8===0)for(let ne of[-1,1]){if(D===16&&ne===G(D)||D===e.length-12)continue;let ie=ne*(te+.75),_e=ie-ne*.64;U(D,ie,0,.038,3.42,.86);let re=D%16===0?1:0;w.quad(I(D,ie,3.38),I(D-.17,_e,3.17),I(D-.17,_e,1.36),I(D,ie,1.53),6.4,re)}if(D===6||D===e.length){for(let ne of[-1,1]){let ie=ne*(te+.21),_e=ie-.161,re=ie+.161;for(let le of[_e,re])U(D,le,.12,.049,5.69,.67),U(D+.29,le,.12,.043,5.69,.4);U(D+.14,ie,.113,.213,.41,.39);for(let le=0;le<10;le++){let de=.44+le*.488;Y(D,le%2?_e:re,de,D,le%2?re:_e,de+.488,.039,.039,.92,5),Y(D,le%2?re:_e,de,D+.29,le%2?re:_e,de+.488,.032,.032,.55,5),le%3===0&&(U(D-.051,_e,de,.056,.12,1,6),U(D-.051,re,de,.056,.12,1,6))}}S(D-.035,0,5.22,2*te+.88,1.31,y(D===6?"START":"FINISH","",2))}}A.add(w.finish()),n.add(A),d.push({group:A,start:M})}return T2(n,e,t,si),{u:a,chunks:d}}var Y2=Math.tan(16*ps/180),_c=.14;function Y_(n){let e=new Me,t=.37*2*Y2,i=0,s=6.55;return n.updateMatrixWorld(!0),n.traverseVisible(r=>{if(!r.isMesh||r.material.transparent)return;let o=r.geometry.attributes.position;for(let a=0;a<o.count;a++){e.fromBufferAttribute(o,a).applyMatrix4(r.matrixWorld);let l=Math.sqrt(e.x*e.x+e.z*e.z);i=Math.max(i,l),s=Math.max(s,(l+_c*e.y+(e.y-_c*l)/t)/(1+_c*_c))}}),{radius:i,distance:s}}function Z_(){let n=new xi(8,8,{minFilter:Nn,magFilter:Nn}),e=new cs,t=new ws(-1,1,1,-1,0,1),i=new jt({uniforms:{mirror:{value:n.texture},stepSize:{value:new nt(.001,.002)},baseY:{value:.35}},depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   }`}),s=new St(new cn(2,2),i);return s.frustumCulled=!1,e.add(s),{mirror:n,scene:e,screen:t,mat:i}}function J_(n){let e=n.children.filter(s=>s.rotation.order==="YXZ"&&s.isMesh&&s.position.y>.3&&s.position.y<.39),t=bc(256,384,(s,r,o)=>{function a(l,c,u,f,p){s.save(),s.translate(r*(.5+l/3.65),o*(.5+c/5.92)),s.scale(r*u/3.65,o*f/5.92);let m=s.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,"rgba(0,0,0,"+p+")"),m.addColorStop(.43,"rgba(0,0,0,"+p*.77+")"),m.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=m,s.fillRect(-1,-1,2,2),s.restore()}a(0,0,1.64,2.86,.6);for(let l of e){let c=l.position;a(c.x,c.z,.48,.52,.8),a(c.x,c.z,.25,.19,1)}}),i=new St(new cn(3.65,5.92),new En({map:t,transparent:!0,depthWrite:!1}));return i.position.y=.011,i.rotation.x=-ps*.5,i.renderOrder=-3,i}function o1(n,e){for(let t of n.children){if(t.material?.uniforms?.showroom){let i=t.material.uniforms;i.outdoors.value=0,i.horizon.value=null,i.trailing.value=0,i.showroom.value=e,i.cabinTex.value=null,i.paneSize.value.set(0,0)}t.rotation.order==="YXZ"&&t.rotation.set(0,0,0,"YXZ")}}var mu=class{async texturesReady(){await Promise.all(H2.values())}constructor(e){this.canvas=e,this.r=new Hh({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new Xn(50,1,.08,375),this.m=new Xn(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e,t={},i=0){let{paint:s,rims:r,wing:o,wrap:a,kit:l,plate:c}=t||{},u=JSON.stringify([i,e,s,r||0,o||0,a||0,l||0,c||""]),f=this.cars.get(u),p=f||eu(e,t||{});if(f&&this.cars.delete(u),this.cars.set(u,p),this.cars.size>4){let m=this.cars.keys().next().value;H_(this.cars.get(m)),this.cars.delete(m)}return o1(p,0),p}resize(e,t,i=1){this.w=e,this.h=t,this.quality=i,this.c.aspect=e/t,this.sizeFor(!!this.fit)}sizeFor(e){let{w:t,h:i,quality:s}=this,r=e?Math.min(Math.max(devicePixelRatio||1,[1.08,1.85,2.3][s]),3,Math.sqrt([95e4,225e4,36e5][s]/t/i)):Math.min(devicePixelRatio||1,2.5,Math.sqrt([58e4,128e4,234e4][s]/t/i));this.canvas.width===Math.floor(t*r)&&this.canvas.height===Math.floor(i*r)||(this.r.setSize(Math.floor(t*r),Math.floor(i*r),!1),this.c.updateProjectionMatrix())}interior(){let{car:e,look:t}=this.fit?{car:this.garageId,look:this.garageLook}:this.opt;return this.room||(this.room=new pu(e,t)),this.room}clear(){this.glass?.dispose(),this.glass=null,this.rear?.dispose(),this.rear=null,this.nose&&(this.nose.removeFromParent(),this.nose.geometry.dispose(),this.nose=null),this.mist=null,this.room?.dispose(),this.room=null,this.player&&o1(this.player,0);for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(i){i&&!e.has(i)&&(i.dispose(),e.add(i))},e=new Set;this.scene.traverse(i=>{(i.isMesh||i.isSprite)&&(i.isMesh&&t(i.geometry),t(i.material.map),t(i.material))})}this.fit=null,this.floor=null,this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null,this.player=null,this.rival=null}garage(e,t={}){this.clear(),this.canvas.style.display="block",this.scene=G2(),this.player=this.car(e,t),this.scene.add(this.player),this.player.visible=!0;let i=new Ts(16737088,2.2);i.position.set(-1,2,-6),this.scene.add(i),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015}),o1(this.player,1),this.garageId=e,this.garageLook=t,this.fit=Y_(this.player),this.floor=J_(this.player),this.scene.add(this.floor),this.sizeFor(!0)}showroom(e,t=0,i=0,s=!1,r=900){if(t===5){this.interior().inspect(this.r,e,i,s,{rpm:r,gear:0,steer:0,speed:0});return}let o=this.c,a=this.r,l=Math.pow(Math.cos(e),10),c=Math.max(this.fit.distance,this.fit.radius*Math.hypot(1,1/(.565*Y2*Math.min(2.42,o.aspect)))*(1-.15*l));if(t===0)o.fov=32,o.position.set(c*Math.sin(e),c*_c,c*Math.cos(e)),o.lookAt(0,0,0),o.setViewOffset(this.w,this.h,-this.w*.14,-this.h*.15,this.w,this.h);else{let f=this.garageId,p=[2.215,2.215,2.215,1.98,2.215,2.079,2.14,2.215,2.015,2.045][f],m=[2.23,2.23,2.23,1.895,2.23,2.23,2.17,2.23,2.02,1.9][f],g=t===1,y=t===3,d=t===2,h=this.player.children.find(T=>T.rotation.order==="YXZ"&&T.position.x<0&&T.position.z<0),b=g?[0,o.aspect>1.75?.574:.631,0]:y?[-.82,.39,h?.position.z??-1.285]:d?[-.32,[.455,.455,.56,.55,.4,.605,.475,.57,.5,.47][f],-p+.17]:[-.29,.555,m-.15],_=g?Math.max(2.94,5.69/o.aspect):y?Math.max(1.14,1.62/o.aspect):Math.max(1.63,2.44/o.aspect),x=g?8.5:y?2.85:3.65,L=g?.164:y?.095:d?.19:.155;o.fov=Math.atan(_*.5/x)*360/ps,o.position.set(b[0]+x*Math.sin(e),b[1]+x*L,b[2]+x*Math.cos(e)),o.lookAt(...b),o.updateProjectionMatrix()}let u=this.player.children.find(f=>f.material?.uniforms?.paneSize)?.material.uniforms;if(u&&(u.paneSize.value.set(0,0),u.cabinTex.value=null,t!==3&&this.quality!==0)){let f=this.roomTarget||(this.roomTarget=new xi(8,8)),p=Math.min(1,(t?1152:760)/a.domElement.width);f.setSize(Math.max(32,Math.round(a.domElement.width*p)),Math.max(32,Math.round(a.domElement.height*p))),this.interior().glass(a,o,f,u)}if(this.quality!==0&&t<2){let f=this.reflection||(this.reflection=Z_()),p=f.mirror,m=Math.min(1,820/this.w),g=Math.max(64,Math.round(this.w*m)),y=Math.max(40,Math.round(this.h*m));p.setSize(g,y),f.mat.uniforms.stepSize.value.set(1/g,1/y),f.mat.uniforms.baseY.value=t===1?.305:.35,this.floor.visible=!1,this.player.scale.y=-1,a.setRenderTarget(p),a.render(this.scene,o),this.player.scale.y=1,this.floor.visible=!0,a.setRenderTarget(null),a.render(f.scene,f.screen),a.autoClear=!1,a.clearDepth()}a.render(this.scene,o),a.autoClear=!0,o.clearViewOffset()}setup(e,t,i){this.clear(),this.sizeFor(!1),this.canvas.style.display="block",G_(e),this.track=e,this.opt=t,this.scene=G2(),this.player=this.car(t.car,t.look),this.scene.add(this.player);let s=Number.isInteger(t.rival)&&t.rival>=0&&t.rival<10?t.rival:t.car===1?0:1;this.rival=i.bot?this.car(s,t.rivalLook,1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let r=W2("sky"+(t.day?t.rain?3:2:t.route===1||t.route===4?1:0));r.wrapT=bs,r.wrapS=ba,r.colorSpace=ln,r.image&&(r.needsUpdate=!0),this.scene.background=r,this.set=X_(this.scene,e,t),i.bot&&t.rain&&(this.mist=I2(),this.scene.add(this.mist))}race(e,t,i,s=!1,r=0,o=null){let a=this.c,{p:l,bot:c}=e,u=this.track,{day:f,rain:p}=this.opt,{u:m,chunks:g}=this.set;this.scene.userData.pit?.(r,e.time,l.s);let y=(K,te)=>{let fe=si(u,te.s,te.x,.024),Ae=Math.atan2(si(u,te.s+1,te.x).y-si(u,te.s-1,te.x).y,2);return K.position.set(fe.x,fe.y,fe.z),K.rotation.set(Ae,-fe.a-te.yaw,te.steer*te.speed*32e-5,"YXZ"),K.userData.update({s:te.s,period:this.opt.route===1?46:40,speed:te.speed,brake:te.brake,steer:te.steer,rain:p,night:!f,dt:t,sky:this.scene.background,beam:!f&&K===this.rival&&te.s>l.s?Math.max(0,1-(te.s-l.s)/40):0}),fe},d=y(this.player,l),h=d.a,b=i===3,_=i===1||b,x=i===2;if(m.driver.value=_?1:0,m.incline.value=this.player.rotation.x,m.rivalPose.value.w=0,c){let K=c;if(c.finishTime!=null){let fe=e.time-c.finishTime;K={...c,s:u.length+Math.min(41,fe*c.speed/3.6),brake:1,speed:Math.max(0,c.speed-fe*16)}}let te=y(this.rival,K);Math.abs(l.s-K.s)<48&&m.rivalPose.value.set(te.x,te.z,te.a+K.yaw,(.45+.8*(K.brake||0))*(f?.37:1)),this.rival.visible=K.s>l.s-130&&K.s<l.s+195}if(this.mist){let K=this.mist;K.visible=!!this.rival?.visible&&c.speed>18&&Math.abs(c.s-l.s)<62&&this.quality>0,K.visible&&(K.position.copy(this.rival.position),K.rotation.copy(this.rival.rotation),K.material.uniforms.water.value.set(e.time,Qa((c.speed-15)/87,0,1.17),+!f,.43+c.brake*.61))}for(let K of g)K.group.visible=K.start-238<l.s&&K.start+(s?208:116)>l.s;m.carLoc.value.set(d.x,d.y,d.z),m.dir.value.set(Math.sin(h+l.yaw),0,-Math.cos(h+l.yaw));let L=l.speed/155,T=_?0:Qa((r-1)*.5,0,1),M=c&&!_&&!o?Qa(1-l.s/16,0,1):0,A=M*M*(3-2*M),w=Qa(2-a.aspect,0,1),I=A*(.75+1.2*w),E=(b?-.115:_?-.415:x?8.85:6.55+L*.3)+T*1.8+A*(.97+1.7*w*w),S=h+l.yaw*(_?.82:.42)-T*(.33-.16*w),U=_?1.31:x?3.73:2.16+.16*L,V=si(u,l.s-E,0,U+T*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),a.position.set(d.x+Math.cos(h)*I-Math.sin(S)*E,V.y+(Math.random()-.5)*this.shake,d.z+Math.sin(h)*I+Math.cos(S)*E);let Y=si(u,l.s+(_?14:12)-T*5,l.x*(_?.95:.85)+I,_?.54:x?-.78:-.15);if(b){a.position.x+=Math.cos(h)*.35,a.position.z+=Math.sin(h)*.35,a.position.y-=V2[this.opt.car],Y.x+=Math.cos(h)*.35,Y.z+=Math.sin(h)*.35,Y.y-=.86;let K=Math.sin(l.yaw)*5.83;Y.x+=Math.cos(h)*K,Y.z+=Math.sin(h)*K}a.lookAt(Y.x+Math.cos(h)*l.yaw*4,Y.y,Y.z+Math.sin(h)*l.yaw*4),a.rotateZ(.016*l.steer*L),a.fov=(b?53:_?62:x?49:48)+(b?4:5)*L+Math.max(0,1.65-a.aspect)*13,a.updateProjectionMatrix();let F=this.scene.background,G=(K,te,fe,Ae)=>{let oe=2*Math.atan(Math.tan(fe*ps/360)*te)/2.05,B=fe/72;F.repeat.set(oe,B),F.offset.set(.5-oe/2+K/2.05,.5-B/2+Ae)};G(h,a.aspect,a.fov,(Y.y-a.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),this.player.visible=!_;let D=this.r,H=null;if(this.nose&&(this.nose.visible=!1,this.nose.material.uniforms.onboard.value=0),b&&s){H=this.rear||(this.rear=new cu);let K=this.m,te=si(u,l.s-23,l.x,.86);K.position.set(d.x+.28*Math.cos(h),d.y+1.29,d.z+.28*Math.sin(h)),K.lookAt(te.x,te.y,te.z),G(h+ps,4.68,33,0),H.capture(D,this.scene,K,this.quality)}if(G(h,a.aspect,a.fov,(Y.y-a.position.y)*.044+.053-(this.opt.route===3?.074:this.opt.route===4?.043:0)),_&&(this.nose||(this.nose=P2(this.player),this.nose&&this.scene.add(this.nose)),this.nose)){let K=this.nose;if(b){let Ae=1.286-V2[this.opt.car];K.quaternion.copy(a.quaternion),K.rotateX(Math.atan((Ae+.344)/14)),K.rotateY(-.032+(this.room?.ride?.sway||0)*.014),K.position.set(-.35,-Ae,.115).applyQuaternion(K.quaternion).add(a.position)}else K.position.copy(this.player.position),K.rotation.copy(this.player.rotation);K.visible=!0;let fe=(.51-.112*Qa((1.98-a.aspect)/.9,0,1)-.024*(this.room?.ride?.sway||0))*a.projectionMatrix.elements[0];K.material.uniforms.onboard.value=b?2+fe:1}if(o&&o(a,G),D.render(this.scene,a),b){let K=this.opt.route===1?46:40;(this.glass||(this.glass=new vc)).draw(D,l,f,p,e.time-r,K,this.quality,!0);let fe=c&&c.s>l.s?(c.brake||0)*Math.max(0,1-(c.s-l.s)/16):0,Ae=c&&l.s>c.s?Math.max(0,1-(l.s-c.s)/25):0;this.interior().race(D,l,f,K,p,e.time-r,H,t,fe,h,Ae),H&&H.draw(D)}if(this.nose&&(this.nose.visible=!1,this.nose.material.uniforms.onboard.value=0),i===1&&this.quality>0&&(this.glass||(this.glass=new vc)).draw(D,l,f,!1,e.time-r,this.opt.route===1?46:40,this.quality),s&&!b){let K=D.domElement.width,te=D.domElement.height,fe=Math.floor(Math.min(.234*K,.475*te)),Ae=Math.floor(fe/4.18),oe=Math.round((K-fe)*.5),B=Math.floor(te*.966-Ae),se=this.m;se.aspect=fe/Ae,se.updateProjectionMatrix();let ne=si(u,l.s-22,l.x,.8);se.position.set(d.x,d.y+1.46,d.z),se.lookAt(ne.x,ne.y,ne.z),se.projectionMatrix.elements[0]*=-1,this.player.visible=!1,G(h+ps,se.aspect,31,0),D.setViewport(oe,B,fe,Ae),D.setScissor(oe,B,fe,Ae),D.setScissorTest(!0),D.render(this.scene,se),D.setScissorTest(!1),D.setViewport(0,0,K,te),this.player.visible=!_}}};var mn="\u963F\u7FD4",tn="\u963F\u5A77",Qi="\u5FB7\u53D4",gu="\u5609\u96EF",rt=(n,e="",t="",i="",s={})=>({image:n,who:e,words:t,fx:i,...s}),Yt=(n,e,t,i={})=>rt(n,"","",t,{sec:e,...i}),Wn=(n,e,t,i={})=>Yt(n,e,t,i),vu=(n,e,t,i,s={})=>rt(n,"","","",{id:i,prompt:e,options:t,...s}),a1=(n,e,t,i={})=>rt(n,"","","",{label:e,action:t,...i}),ms=(n,e,t)=>({k:n,a:e,b:t}),Yr=(n,e,t)=>[n,e,t],j_=(n,e,t=1.85)=>Yt("slate",t,"impact",{label:n,at:e}),Vo=(n,e,t,i,s,r,o,a,l,c,u,f)=>({title:n,spot:e,at:t,cover:i,route:s,reverse:r,day:o,rain:a,ai:l,pre:c,post:u,tag:f}),el=[Vo("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[Wn("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),Yt(24,.68,"click",{flash:!0}),Yt(23,.56,"ignition"),Wn("pass",2.23,"pass"),j_("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),Yt(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),rt(15,Qi,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),Yt(13,1.1,"keys"),rt(14,mn,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),rt(0,Qi,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),a1(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),Yt(25,1.45,"ignition"),rt(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),rt(2,tn,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),vu(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),rt(2,tn,ms("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),rt(1,mn,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),rt(2,tn,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),Yt(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[Yt(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),rt(17,tn,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),rt(18,mn,"\u6574\u597D\u5497\u5587\u3002"),rt(3,tn,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),Yt(18,1.38,""),rt(19,mn,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),rt(17,tn,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),rt(4,tn,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),Vo("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[Wn("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),rt(5,gu,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),rt(4,tn,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),vu(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),rt(17,tn,ms("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),rt(1,mn,ms("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),Yt(24,1.4,"radio"),Wn("launch",2.8,"ignition")],[rt(17,tn,Yr(ms("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),rt(18,mn,Yr(ms("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),rt(17,tn,Yr(ms("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),Yt(19,1.8,"rain",{weather:!0}),rt(3,tn,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),rt(1,mn,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),rt(2,tn,"\u2026\u2026\u5187\u558E\u3002"),Yt(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),Vo("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[rt(5,gu,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),rt(3,mn,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),rt(5,gu,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),Yt(14,1.75,"rain"),rt(15,Qi,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),rt(1,mn,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),rt(15,Qi,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),Yt(25,1.3,"ignition")],[Yt(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),rt(7,Qi,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),a1(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),rt(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),rt(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),rt(7,Qi,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),rt(14,mn,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),rt(7,mn,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),Yt(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),Vo("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[Wn("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),rt(6,mn,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),rt(26,tn,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),rt(27,mn,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),rt(4,tn,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),Yt(24,1.12,"click"),Wn("pass",2.6,"pass")],[rt(6,tn,Yr("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),rt(27,mn,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),rt(26,tn,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),rt(6,tn,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),vu(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),rt(6,tn,ms("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),rt(27,mn,"\u5C0D\u5514\u4F4F\u3002"),Yt(26,2.5,"rain",{weather:!0}),rt(6,tn,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),Vo("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[rt(18,mn,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),rt(17,tn,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),rt(18,mn,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),rt(3,mn,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),rt(4,tn,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),Yt(23,.83,"click"),rt(5,gu,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),Wn("duel",2.87,"duel")],[rt(17,tn,Yr("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),rt(18,mn,Yr("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),Yt(19,1.44,""),rt(17,tn,"\u597D\u5440\u3002"),rt(18,mn,"\u2026\u2026\u5413\uFF1F"),rt(3,tn,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),Yt(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),Vo("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[Yt(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),rt(8,Qi,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),rt(29,tn,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),rt(28,mn,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),rt(8,Qi,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),Wn("sweep",3.15,"pass")],[a1(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),Yt(21,1.2,"click"),rt(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),rt(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),rt(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),Yt(28,2.5,""),rt(8,Qi,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),rt(28,mn,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),Yt(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),Vo("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[Yt(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),rt(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),rt(29,tn,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),rt(28,mn,"\u9EDE\u89E3\u5440\uFF1F"),rt(29,tn,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),vu(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),rt(29,tn,ms("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),Wn("launch",2.6,"ignition")],[rt(10,tn,Yr("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),rt(28,mn,Yr("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),rt(29,tn,ms("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),Yt(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),rt(30,Qi,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),rt(11,mn,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),rt(30,Qi,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),Yt(12,1.4,"garage"),rt(11,mn,ms("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),Yt(13,1.12,"keys"),rt(11,tn,ms("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),rt(31,Qi,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),rt(12,mn,"\u7559\u591A\u9663\u5566\u3002","garage"),Yt(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],$_=[[Wn("sweep",3.35,"pass")],[Wn("duel",2.8,"duel"),Yt(24,.62,"click"),Wn("home",3.05,"pass")],[Wn("sweep",3.2,"pass",{weather:!0})],[Yt(23,.65,"ignition"),Wn("duel",2.7,"duel",{weather:!0}),Wn("home",2.9,"pass",{weather:!0})],[Wn("pass",2.55,"pass"),Yt(24,.8,"click"),Wn("home",2.65,"duel")],[Yt(28,1.56,"crowd")],[Wn("duel",3.15,"duel"),Yt(23,.56,"click"),Wn("pass",2.27,"pass"),Wn("home",3.47,"duel")]];el.forEach((n,e)=>n.raceShots=$_[e]);var Ht=n=>document.getElementById(n),Uu=Ht("app"),zs=Ht("over"),yu=Ht("cover"),f1=Ht("fx"),Zr=f1.getContext("2d"),vs=(n,e,t)=>Math.max(e,Math.min(t,n)),jr=n=>("0"+n).slice(-2),K2=n=>jr(Math.floor(n/6e4))+":"+jr(Math.floor(n/1e3)%60)+"."+("000"+n%1e3).slice(-3),Ri=n=>n==null?"\u2014":K2(Math.floor(n*1e3)),Q2=new FontFace("Race","url("+ART.race+")");document.fonts.add(Q2);Q2.load();var K_={inspect:"M21 21l-6-6m2.5-5A7.5 7.5 0 1 1 2.5 10a7.5 7.5 0 0 1 15 0ZM10 6.5v7M6.5 10h7",league:"M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v5M6 21h12M9 19h6",car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},Kt=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+K_[n]+'"/></svg>',Nt=(n,e,t="",i="")=>'<button data-a="'+n+'" class="'+t+'" '+(i?'aria-label="'+i+'"':"")+">"+e+"</button>",xs=(n,e,t)=>Nt(n,Kt(e),"round",t),mr=Kt("go"),Xo=n=>'<div class="eyebrow">'+n+"</div>",ku=(n,e,t="")=>'<header class="top"><div class="row">'+Nt("back",Kt("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+n+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",sl=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"],["\u5C71\u9802","THE PEAK",3.2,"\u5C71\u9802\u5EE3\u5834","\u8584\u6276\u6797\u9053"],["\u6E05\u6C34\u7063","CLEAR WATER BAY",3.8,"\u9F8D\u8766\u7063","\u5927\u5773\u9580"]],eg=n=>n.route===1||n.route===4?n.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":n.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",yr=n=>sl[n.route][0]+" \xB7 "+eg(n),rl=n=>(n.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(n.rain?"\u96E8\u5929":"\u4E7E\u5730"),Q_=n=>yr(n)+"\u3000"+sl[n.route][2].toFixed(2)+" km\u3000"+rl(n),Tc=null,tg={},eb={badges:{},choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},st={...eb};try{Object.assign(st,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function qo(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(st))}catch{}}Ku(st,Gc(st));(!st.badges||typeof st.badges!="object")&&(st.badges={});Sound.mute(st.muted);var ai=0,_1="story",wu=!1,Z2="",fl=null,xu=0,h1=new Map;function ng(n,e){return[n.route,+n.reverse,+n.day,+n.rain,+n.assist,n.car,e,Vc(Rn.bank[n.car][e].tune)].join(".")}function ig(n){return["A","B"].map((e,t)=>e+"\u3000"+Ri(h1.get(ng(n,t)))).join("\u3000\uFF0F\u3000")}var Tu={route:0,reverse:!1,day:!1,rain:!1,ai:0},Ut="home",ns="",Tt="story",Cn=st.ch,tb="pre";var Au=2,Ei=!1,ts,zi,Ac,u1,kn,ri,Dt,gt,Ho=0,gr=0,Yo=1,d1=0,_u,Eu=0,Go=0,p1=0,Cu={route:0,reverse:!1,day:!1,rain:!1,ai:2},Ru="home",Rn={car:0,tune:0},_n=-.87,es=null,Zo=new Map,pr=new Set,Ec={throttle:0,brake:0},nl=null,Cc=null,vr=null,Fs=()=>Ut==="ride"?ks:Tt==="duel"&&vr!==null?vr:Tt==="test"&&Cc!==null?Cc:st.cam,Nu=()=>st.mirror&&(Fs()===1||Fs()===3);function b1(){let n=innerWidth,e=innerHeight;Ac=n<e,ts=Math.max(n,e),zi=Math.min(n,e),u1=Math.min(ts/100,zi/51),document.documentElement.style.fontSize=u1+"px",Ht("game").classList.toggle("turn",Ac),Ht("game").style.width=ts+"px",Ht("game").style.height=zi+"px",f1.width=ts,f1.height=zi,kn?.resize(ts,zi,st.quality),fl=null,Ut==="ride"&&Lc(),(Ut==="pause"||Ut==="finish")&&Dt&&kn.race(Dt,0,Fs(),Nu())}addEventListener("resize",b1);b1();function Kr(){Zo.clear(),pr.clear(),nl=null,Ec={throttle:0,brake:0},es=null}function _r(n,e,t="",i="center",s=""){Tc?.dispose(),Tc=null,Kr(),zs.innerHTML="",ns="",Zr.clearRect(0,0,ts,zi),kn?.scene&&n!=="race"&&n!=="ride"&&n!=="garage"&&kn.clear(),Ut=n,yu.className=s,yu.style.backgroundImage=t?"url("+ART[t]+")":"",yu.style.backgroundPosition=i,Uu.innerHTML=e}function Wo(){vr=null,Sound.scene("menu"),Tt="story",Ei=!1,_r("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+xs("audio",st.muted?"muted":"sound","\u97F3\u6548")+xs("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?xs("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["league","\u8ECA\u624B\u6311\u6230","RIVALS"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([n,e,t])=>Nt(n,"<b>"+Kt(n)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner"><div class="garageLinks">'+Nt("classic","\u5C71\u8DEF\u7D93\u5178","hotGarage classicLink")+Nt("cabin","<small>NEW</small> \u99D5\u99DB\u5E2D","hotGarage")+Nt("garage",Kt("car")+"\u6211\u7684\u8ECA\u623F"+Kt("right"),"smallBtn openShop")+'</div><div class="en" style="margin-top:.7rem">'+sn[st.car][0]+" \xB7 "+(st.slots[st.car]?"B":"A")+"\u3000"+F1(st.tune,st.car)+"</div></div></section>","hero","77% 50%")}function Rc(){Tt="story",Ei=!1,Sound.scene("story");let n=el[Cn],e=Cn===6?"TEAM":n.ai?"DUEL":"SOLO";_r("selector",'<div class="veil darkside storyVeil"></div>'+ku("\u56DE\u7A0B\u7559\u71C8","STORY",Nt("watch",Kt("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+Xo("CHAPTER "+jr(Cn)+"\u3000/\u3000"+e)+"<h1>"+n.title+"</h1><p>"+n.tag+'</p><div class="sub">'+Kt("pin")+n.spot+'\u3000<span class="num">'+n.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(st.clears).length+" / 7\u3000"+(st.clears[Cn]?Ri(st.clears[Cn].time):"")+'</div><div class="chIdx">'+el.map((t,i)=>Nt("ch"+i,i>st.ch?Kt("lock"):jr(i),(i===Cn?"on ":"")+(st.clears[i]?"done":""),"\u7AE0\u7BC0 "+i)).join("")+'</div></div><div class="chBtns">'+(st.clears[Cn]?Nt("brief","\u91CD\u8DD1","flat"):"")+Nt("chapter",(st.clears[Cn]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+mr,"primary")+"</div></div>","frame"+n.cover,"center 40%"),t1(n)}function Mc(n="pre"){tb=n,Sound.scene("story"),_r("dialogue","");let e=el[Cn];Tc=w2({ch:e,chapter:Cn,part:n,watch:Ei,choices:Ei?tg:st.choices,outcome:Ei?2:Au,getView:()=>Fu(!0)?kn:null,exit:()=>{Ei=!1,Cn=Math.min(st.ch,Cn),Rc()},done:()=>{Ei||qo(),n==="pre"?Ei?(Au=2,Mc("post")):Ci():Cn===6?(Ei||(st.end=!0,qo()),nb()):(Cn++,Ei?Mc():Rc())}})}function nb(){Sound.scene("story"),_r("end",'<div class="veil darkside"></div><div class="chS enter">'+Xo("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+Nt("home","\u56DE\u4E3B\u9078\u55AE","flat")+Nt("story","\u7AE0\u7BC0\u9078\u64C7"+mr,"primary")+"</div>","frame31")}function sg(n,e,t){return'<div class="buttons">'+e.map((i,s)=>Nt(n+s,i,s===Number(t)?"on":"")).join("")+"</div>"}var gs=(n,e,t,i)=>'<div class="buttonrow"><span>'+n+"</span>"+sg(e,t,i)+"</div>";function ib(n){let e=wr(n.route,n.reverse).points.filter((c,u)=>u%6===0),t=e.map(c=>-c.z),i=e.map(c=>c.x),s=Math.min(...t),r=Math.min(...i),o=Math.min(385/(Math.max(...t)-s),120/(Math.max(...i)-r)),a=e.map(c=>[13+(-c.z-s)*o,14+(c.x-r)*o].map(Math.round)),l=a.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+a.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+a[0][0]+'" cy="'+a[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var rg=n=>n===1?0:1,Pc=n=>[Tt,n.route,+n.reverse,+n.day,+n.rain,n.ai,n.car,Vc(n.tune),+n.assist].join(".")+(Tt==="duel"&&n.rival!=null&&n.rival!==rg(n.car)?".vs"+n.rival:""),ol=null;function sb(){ns="duelCar";let n=sn.map((e,t)=>Nt("opp"+t,'<img src="'+ART["model"+t]+'" alt=""><b>'+e[0]+"<i>"+ta[t][0]+"</i></b><span>"+e[2]+"</span>",t===ol?"on":"",e[0]+" "+e[2])).join("");zs.innerHTML='<div class="panelShade"><section class="panel rivalPicker"><h2>\u5C0D\u624B\u5EA7\u99D5 <span class="en">VERSUS</span>'+Nt("oppAuto","\u9810\u8A2D\u5C0D\u624B","smallBtn"+(ol===null?" on":""))+xs("close","close","\u95DC\u9589")+'</h2><div class="rivalGrid">'+n+"</div></section></div>"}var og=["\u91D1","\u9280","\u9285"];function ag(n){let e=[123,112,134,137,132][n.route]*(n.reverse?1.028:1)*(n.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function lg(n,e){return'<div class="medals">'+ag(n).map((t,i)=>'<span class="m'+i+(e&&e<=t?" earned":"")+'"><i>'+og[i]+'</i><b class="num">'+Ri(t).slice(0,5)+"</b></span>").join("")+"</div>"}var cg=n=>"sky"+(n.day?n.rain?3:2:[1,4].includes(n.route)?1:0),m1=["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B","\u738B\u724C"];function il(){Tt="league",Sound.scene("menu");let n=gi[ai],e=Bs(st,ai),t=gi.reduce((a,l,c)=>a+e0(Bs(st,c)),0),i=Math.floor(ai/5),s=gi.map((a,l)=>Math.floor(l/5)!==i?"":Nt("event"+l,'<b class="en">'+jr(l+1)+'</b><img src="'+ART["rival"+l]+'" alt=""><span><strong>'+a.name+"</strong><em>"+sl[a.route][0]+"\u3000"+sn[a.rival][0]+'</em></span><span class="starLine">'+Qu(Bs(st,l))+"</span>",l===ai?"focus":"")).join(""),r=["\u7387\u5148\u885D\u7DDA","\u9650\u6642 "+Ri(n.limit).slice(0,5),"\u5168\u7A0B\u96F6\u78B0\u649E"].map((a,l)=>'<span class="'+(e&1<<l?"won":"")+'"><i>\u2605</i>'+a+"</span>").join(""),o='<article class="fighter enter" style="--rival:'+eo(n.rivalLook.paint)+'">'+Xo("RIVAL\u3000"+jr(ai+1)+"\u3000 /\u3000"+sn[n.rival][0])+'<div class="fighterName"><img class="rivalShow" src="'+ART["rival"+ai]+'" alt="'+n.alias+" "+sn[n.rival][0]+'"><strong>'+n.name+"</strong><em>"+n.alias+"</em></div><p>"+n.quote+'</p><div class="fighterCourse">'+yr(n)+"\u3000\uFF0F\u3000"+rl(n)+"\u3000\uFF0F\u3000"+m1[n.ai-1]+'</div><div class="goals">'+r+'</div><div class="leagueFoot"><span class="bonus">'+Kt("car")+(e&1?"\u5DF2\u89E3\u9396\u8ECA\u968A\u6B3E\u5F0F":"\u8D0F\u53D6 "+sn[n.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F")+"</span>"+Nt("challenge","\u6311\u6230"+n.name+mr,"primary")+"</div></article>";_r("league",'<div class="veil leagueShade"></div>'+ku("\u8ECA\u624B\u6311\u6230","RIVALS",'<span class="tally"><b>\u2605</b> '+t+" / 30</span>"+Nt("garage",Kt("car")+to(st),"smallBtn"))+'<div class="lineup">'+t0(i,"cup")+s+"</div>"+o,cg(n),"center 43%")}function Ci(){let n=Tt==="story",e=Tt==="test",t=Tt==="league",i=n?el[Cn]:t?gi[ai]:e?Tu:Cu,s=sl[i.route],r=n&&!wu,o=e?ss(Rn):st;if(gt={...i,car:r?0:e?Rn.car:st.car,tune:r?0:o.tune,look:r?{}:vl(o.look),ai:Tt==="clock"||e?0:i.ai,assist:st.assist},Sound.scene(n?"story":"menu"),n&&i.ai&&(gt.rival=1),Tt==="duel"&&(gt.rival=ol??rg(gt.car),gt.rival===gt.car)){let d=gi.find(h=>h.rival===gt.car);gt.rivalLook={...d.rivalLook},gt.look.paint===gt.rivalLook.paint&&(gt.rivalLook.paint=13821420)}let a=n?"\u51FA\u767C\u524D":e?"\u8A66\u8ECA":t?"\u8ECA\u624B\u6311\u6230":Tt==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",l=n?"CH. "+jr(Cn)+" \u30FB "+i.title:e?"TEST DRIVE":t?"RIVALS\u3000\uFF0F\u3000"+i.name:Tt==="clock"?"TIME ATTACK":"VERSUS",c=st.times[Pc(gt)],u=Xo("ROUTE\u3000"+jr(i.route+1)+"\u3000/\u3000"+s[1])+"<h2>"+yr(i)+'</h2><div class="sub">'+s[i.reverse?4:3]+"\u3000\u2192\u3000"+s[i.reverse?3:4]+"\u3000 /\u3000 "+s[2].toFixed(2)+" km</div>"+ib(i)+'<div class="tiny">'+(e?"\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000"+ig(gt):'\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+Ri(c)+"</b>")+"</div>",f=n?'<div class="sub">'+rl(i)+"\u3000\uFF0F\u3000"+(r?"\u539F\u88DD T24":to(st))+'</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(Cn===6?"\u62CD\u6A94\u3000\u963F\u5A77":i.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA"+eg(i))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(Cn===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":i.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':t?Xo("VS\u3000"+sn[i.rival][0])+"<h2>"+i.name+"\u3000\uFF0F\u3000"+m1[i.ai-1]+"</h2><p>"+rl(i)+"\u3000\u30FB\u3000"+to(st)+'</p><div class="goalrows">\u7387\u5148\u885D\u7DDA\u53EF\u7372\u5F97\u5C0D\u624B\u7684\u8ECA\u968A\u6B3E\u5F0F\u3002<br>\u9650\u6642 '+Ri(i.limit).slice(0,5)+" \u53CA\u96F6\u78B0\u649E\u5404\u6709\u4E00\u661F\u3002<br>\u6BCF\u9805\u76EE\u6A19\u53EF\u5206\u958B\u5B8C\u6210\u3002</div>":'<div class="routeOptions">'+sg("route",sl.map(d=>d[0]),i.route)+"</div>"+gs("\u65B9\u5411","rev",[1,4].includes(i.route)?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],i.reverse)+gs("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],i.day)+gs("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],i.rain)+(Tt==="duel"?gs("\u96E3\u5EA6","level",m1,i.ai-1):e?'<div class="tryNote">'+to(Rn)+"\u3000\u30FB\u3000\u8A66\u8ECA\u4E0D\u8A08\u5165\u500B\u4EBA\u7D00\u9304</div>":lg(gt,c)),p=Tt==="duel"?Nt("duelCar",'<img alt="" src="'+ART["model"+gt.rival]+'">\u5C0D\u624B\u3000'+sn[gt.rival][0]+Kt("right"),"smallBtn oppCard","\u9078\u64C7\u5C0D\u624B\u5EA7\u99D5"):"",m=Nt("start",(e?"\u958B\u59CB\u8A66\u8ECA":Tt==="duel"&&vr===3?"\u7B2C\u4E00\u8EAB\u51FA\u8CFD":"\u958B\u59CB\u6BD4\u8CFD")+mr,"primary"),g=Tt==="duel"?'<div class="entryRow">'+Nt("ride",Kt("play")+"\u8A66\u4E58","smallBtn rideBtn","\u7B2C\u4E00\u8EAB\u81EA\u52D5\u8A66\u4E58")+m+"</div>":m,y=n?Nt("own",Kt("car")+(wu?"\u7528\u5287\u60C5\u539F\u8ECA":"\u7528\u6211\u7684 "+sn[st.car][0]),"smallBtn"):e?"":Nt("garage",Kt("car")+to(st)+"\u3000\u6539\u8ECA","smallBtn");_r("brief",'<div class="veil menuBg"></div>'+ku(a,l,p+y+xs("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+u+'</div><div class="optionList">'+f+g+"</div></section>",n?"frame"+(i.day?9:i.ai?4:1):cg(i))}function Fu(n=!1){if(kn)return!0;try{let e=Ht("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?kn=new mu(e):kn=new ru(e),kn.resize(ts,zi,st.quality),!0}catch(e){return n||(console.error(e),ll("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}var Jt=0,J2=0,l1=0,$r=0,Jo=!1,fg=0;function hg(){fl=_n;let n=Jt===5?Sound.previewRpm():0;fg=n,kn.showroom(_n,Jt,$r,Jo,n||940),Jt===5&&!kn.lite&&(yu.style.backgroundPosition=50+22*Math.sin(_n)+ +Jo*19+"% "+(50-$r*38)+"%")}var ug=[0,0,-2.72,-1.51,-.43],rb=[0,0,.62,.65,.65];function Pu(n){if(Jt===5)return Jo?vs(n,-1.08,1.08):vs(n,-1.23,1.18);if(Jt<2)return n;let e=ug[Jt],t=rb[Jt];return vs(n,e-t,e+t)}function ob(){let n=ss(Rn).look.trim||0,e=Ko[n],t=Ko.map((i,s)=>'<button class="swatch" data-a="trim'+s+'" aria-pressed="'+(n===s)+'"><i style="--chip:'+eo(i.accent)+'"></i>'+i.name+"</button>").join("");return'<div class="trimMenu"><button class="smallBtn" data-a="chooseTrim" aria-expanded="false" aria-controls="swatches"><i style="--chip:'+eo(e.accent)+'"></i>\u5167\u98FE\u30FB'+e.name+Kt("down")+'</button><div id="swatches" hidden>'+t+"</div></div>"}function Iu(n){let e=Ht("swatches");e&&(e.hidden=!n,e.previousElementSibling.setAttribute("aria-expanded",String(n)))}function ab(){let n=sn[Rn.car],e=ta[Rn.car],t=Nt("rotateL",Kt("left"),"round","\u5411\u5DE6\u8F49")+Nt("rotateR",Kt("right"),"round","\u5411\u53F3\u8F49");return'<div class="viewer'+(Jt===5?" inCabin":"")+'"><div id="spin" aria-label="\u62D6\u52D5\u4EE5\u8F49\u52D5\u8996\u89D2"></div><header>'+Nt("back",Kt("left")+" \u8ECA\u623F","back")+'<span class="en">'+n[0]+"</span>"+(Jt===5?ob():"<span>"+n[2]+"\u3000"+e[0]+"</span>")+"<div>"+(Jt===5?Nt("seatTest",Kt("play")+" \u8A66\u8ECA","smallBtn takeDrive")+(kn.lite?"":Nt("turnSeat",Jo?"\u770B\u5100\u9336":"\u770B\u5EA7\u6905","smallBtn")):"")+Nt("revSound",Kt(st.muted?"muted":"sound")+" \u8A66\u807D","smallBtn listenFull")+(Jt===5&&kn.lite?"":t)+"</div></header><nav>"+Nt("previousCar",Kt("left")+" \u4E0A\u4E00\u6B3E","browse")+["\u5168\u8ECA","\u8ECA\u982D","\u8F2A\u5708","\u8ECA\u5C3E","\u8ECA\u5EC2"].map((i,s)=>Nt("detail"+(s+1),i,Jt===s+1?"active":"")).join("")+Nt("nextCar","\u4E0B\u4E00\u6B3E "+Kt("right"),"browse")+"</nav></div>"}function al(n){n===5&&($r=0,Jo=!1),!Jt&&n&&(J2=_n,l1=_n),Jt===1&&(l1=_n),Jt=n,_n=Jt===1?l1:Jt===0?J2:Jt===5?0:ug[Jt],Ns()}function Ns(){if(!Fu())return;Sound.scene("garage");let n=ss(Rn),e=JSON.stringify([Rn.car,n.look]),t=Ut==="garage"&&e===Z2,i=Object.fromEntries(["left","right","check","replay","duel","sound","muted","inspect"].map(s=>[s,Kt(s)]));_r("garage",Jt?ab():V1(Rn,st,i),"workshop","center 52%",Jt===5?"shopRoom viewRoom inGarage":Jt?"shopRoom viewRoom":"shopRoom"),t||(kn.garage(Rn.car,n.look),Z2=e),hg()}function lb(n){let e=Rn,t=ss(e),i=t.look;if(n==="chooseTrim")return Iu(Ht("swatches").hidden),!0;if(Iu(!1),n==="turnSeat")return Jo=!Jo,_n=$r=0,Ns(),!0;if(n==="inspect")return al(1),!0;if(n==="revSound"){if(st.muted)return ll("\u904A\u6232\u5DF2\u975C\u97F3","\u8ACB\u5148\u5728\u4E3B\u9078\u55AE\u6216\u8A2D\u5B9A\u958B\u555F\u97F3\u6548\uFF0C\u5373\u53EF\u8A66\u807D\u5F15\u64CE\u8072\u3002"),!0;if(!Sound.rev(e.car,t.tune))return ll("\u97F3\u6548\u672A\u5C31\u7DD2","\u8ACB\u5148\u958B\u555F\u700F\u89BD\u5668\u97F3\u6548\uFF0C\u518D\u8A66\u4E00\u6B21\u3002"),!0;let r=Uu.querySelector(".listen,.listenFull");return Jt===5&&(fl=null),r.classList.remove("roar"),r.offsetWidth,r.classList.add("roar"),!0}if(n.startsWith("rotate")||Sound.stopRev(),Jt&&(n==="previousCar"||n==="nextCar"))return e.car=(e.car+sn.length+(n==="nextCar"?1:-1))%sn.length,Ns(),!0;let s=/^([a-z]+)(\d+)$/.exec(n);if(s&&!n.startsWith("letter")){let r=s[1],o=+s[2];if(r==="trim")return o?i.trim=o:delete i.trim,Ns(),!0;if(r==="detail")return al(o),!0;if(r==="car"||r==="fleet")r==="car"?e.car=o:Math.floor(e.car/5)!==o&&(e.car=5*o),_n=e.car===5?-2.24:-.97;else if(r==="tab")e.tab=o,o===3?_n=0:Math.abs(_n)<.05&&(_n=-.97);else if(r==="slot")e.slots[e.car]=o;else if(r==="surface")e.rain=!!o;else if(r==="preset")t.tune={...B1[o]},e.focus="tyres",e.rain=o===1;else if(["engine","tyres","gears","brakes"].includes(r))t.tune={...na(t.tune),[r]:o},e.focus=r;else if(r==="paint")O1(i,o);else if(["wrap","rims","wing","kit"].includes(r))i[r]=o,r==="rims"||r==="wrap"&&o===3?_n=-1.32:r==="wing"?_n=-.86:(r==="kit"||r==="wrap")&&(_n=-2.25);else return!1}else if(/^letter[A-Z0-9]$/.test(n))i.plate=Oc(i.plate+n.slice(-1));else if(n==="plateSpace")i.plate=Oc(i.plate+" ");else if(n==="eraseplate")i.plate="";else if(n==="eraseOne")i.plate=i.plate.slice(0,-1);else if(n==="team"){let r=gi.findIndex(o=>o.rival===e.car);Bs(st,r)&1&&(t.look=vl({...gi[r].rivalLook,trim:t.look.trim,plate:t.look.plate})),_n=-1.01}else if(n==="factory")t.look=vl(),t.tune=0;else return n==="rotateL"||n==="rotateR"?(_n=Pu(_n+(n==="rotateR"?1:-1)*(Jt===5?-1:1)*(Jt>1?.23:Math.PI/4)),!0):n==="test"||n==="seatTest"?(Cc=n==="seatTest"?3:null,_1=Tt,Tu.rain=e.rain,Tt="test",Ci(),!0):!1;return Ns(),!0}document.addEventListener("change",n=>{if(Ut==="garage"&&n.target.id==="mixPaint"){let e=parseInt(n.target.value.slice(1),16);Number.isFinite(e)&&(ss(Rn).look.paint=e,Ns())}});function j2(){ns="settings",zs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+xs("close","close","\u95DC\u9589")+"</h2>"+gs("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],st.quality)+gs("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],st.assist)+gs("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F","\u8ECA\u5EC2"],st.cam)+gs("\u8ECA\u5167\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],st.mirror)+gs("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],st.auto)+gs("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],st.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function ll(n,e){ns="notice",zs.innerHTML='<div class="panelShade"><section class="panel"><h2>'+n+"</h2><p>"+e+'</p><div class="op">'+Nt("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function bu(){ns="",zs.innerHTML="",Ut==="brief"&&Ci(),Ut==="home"&&Wo()}var dg=()=>'<div class="race"><div class="hudL">'+(Dt.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+yr(gt)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+xs("camera","cam","\u66F4\u63DB\u93E1\u982D")+xs("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+Kt("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+Kt("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+Kt("up")+(st.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+Kt("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',M1=[],Mu=0,Su=0,g1="",jo=0,S1=0,Lu=5,w1=0,c1=!1,Sc=()=>new Promise(n=>requestAnimationFrame(n)),ks=3,Jr=!1,pg=0,zu=[[0,574,1230,1910,2620],[0,520,1170,1660,2360],[0,534,1190,1740,2650],[0,676,1140,1828,2275],[0,740,1490,2020,2910]],cb=()=>zu[gt.route].filter(n=>n<=Dt.p.s).length-1;function fb(){return'<div class="race touring driversEye" id="tour"><div id="mirror"></div><button class="showTransport" data-a="rideReveal" aria-label="\u986F\u793A\u6216\u96B1\u85CF\u8A66\u4E58\u9078\u55AE"></button><div class="transport"><div class="rideHeader">'+Nt("rideExit",Kt("left")+"\u8FD4\u56DE","smallBtn")+'<div class="row">'+xs("rideCam","cam","\u66F4\u63DB\u93E1\u982D")+xs("ridePlay","pause","\u66AB\u505C\u8A66\u4E58")+'</div></div><div class="rideFooter"><div class="rideMeta"><div class="eyebrow">ON BOARD\u3000/\u3000'+sn[gt.car][0]+"</div><strong>"+yr(gt)+"</strong><span>"+rl(gt)+'</span></div><div class="rideSteps">'+Nt("rideNext","\u4E0B\u4E00\u6BB5"+Kt("skip"),"smallBtn")+Nt("rideStart","\u7531\u8D77\u9EDE\u51FA\u8CFD"+mr,"primary")+'</div><div class="rideScrub"><i id="rideProgress"></i>'+zu[gt.route].map((n,e)=>'<button data-a="jump'+e+'" style="left:'+n/ri.length*100+'%" aria-label="\u8A66\u4E58\u7B2C'+(e+1)+'\u6BB5"></button>').join("")+"</div></div></div></div>"}function cl(n=!1){let e=Ht("tour");if(!e)return;pg=n?0:Dt.time+4.4,e.classList.toggle("clean",n&&!Jr),e.classList.toggle("still",Jr);let t=e.querySelector("[data-a=ridePlay]");t.innerHTML=Kt(Jr?"play":"pause"),t.setAttribute("aria-label",Jr?"\u7E7C\u7E8C\u8A66\u4E58":"\u66AB\u505C\u8A66\u4E58")}function T1(n=!Jr){Ut==="ride"&&(Jr=n,jo=performance.now(),Sound.scene(n?"menu":"race"),cl())}function Lc(n=0){kn.race(Dt,n,ks,st.mirror&&(ks===3||ks===1),0),Ht("tour").classList.toggle("driversEye",ks===3),Ht("mirror").className=st.mirror&&(ks===3||ks===1)?"mirror":"",Ht("rideProgress").style.width=100*Dt.p.s/ri.length+"%",v1(performance.now(),!0)}function $2(n){let e=zu[gt.route];Dt=Ju(ri,gt,e[n%e.length]),Yo=Dt.p.gear,cl(),Lc()}async function mg(n=0){if(!Fu())return;let e=++gr;if(Ut="loading",Kr(),ns="",zs.innerHTML='<div class="splash">'+Xo("ON BOARD")+"<h2>"+yr(gt)+'</h2><div class="sub">\u7B2C\u4E00\u8EAB\u8A66\u4E58\u3000\xB7\u3000\u8F15\u89F8\u756B\u9762\u53EF\u986F\u793A\u9078\u55AE</div></div>',await Sc(),await Sc(),e===gr)try{if(ri=wr(gt.route,gt.reverse),Dt=Ju(ri,gt,zu[gt.route][n]),kn.setup(ri,gt,Dt),await kn.texturesReady(),e!==gr)return;ks=3,Jr=!1,Yo=Dt.p.gear,Sound.scene("race"),_r("ride",fb()),cl(),Lc(),jo=performance.now(),document.hidden&&T1(!0)}catch(t){console.error(t),Ic(),ll("\u8A66\u4E58\u8F09\u5165\u5931\u6557","\u8ACB\u8ABF\u4F4E\u756B\u8CEA\u518D\u8A66\u3002")}}function Ic(){gr++,Dt=null,ri=null,Sound.scene("menu"),Ci()}function hb(n){if(Jr)return;if(Dt.time>=pg&&!Ht("tour").classList.contains("clean")&&cl(!0),Dt.step(n),Dt.done){Ic();return}let{p:e,bot:t}=Dt;Yo!==e.gear&&(Yo=e.gear,Sound.fx("shift")),Sound.drive({car:gt.car,tune:gt.tune,rivalId:gt.rival,speed:e.speed,rpm:e.rpm,throttle:e.throttle,brake:e.brake,slip:e.slip,rain:gt.rain,rival:t.s-e.s}),Lc(n)}function gg(n){n==="ridePlay"?T1():n==="rideReveal"?cl(!Ht("tour").classList.contains("clean")):n==="rideExit"?Ic():n==="rideCam"?(ks=ks===3?0:3,cl(),Lc()):n==="rideStart"?(Ic(),vr=3,vg()):n==="rideNext"?$2(cb()+1):/^jump[0-4]$/.test(n)&&$2(+n.at(-1))}async function vg(){if(!Fu())return;Sound.scene("race"),Sound.fx("go");let n=++gr;if(Ut="loading",Kr(),ns="",zs.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+yr(gt)+'</h2><div class="sub">'+rl(gt)+"\u3000 /\u3000"+sl[gt.route][2].toFixed(2)+" km</div></div>",await Sc(),await Sc(),gr===n)try{if(ri=wr(gt.route,gt.reverse),Dt=zc(ri,gt),kn.setup(ri,gt,Dt),await kn.texturesReady(),gr!==n||(kn.race(Dt,0,Fs(),Nu(),3),await Sc(),gr!==n))return;M1=[],Mu=Su=0,g1="",_u=st.times[Pc(gt)],Yo=1,d1=Eu=Go=p1=0,Lu=5,w1=0,S1=performance.now()+3210,jo=performance.now(),Ho=-3.21,_r("race",dg()),Bu(),document.hidden&&xr()}catch(e){console.error(e),Ci(),ll("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function xr(){if(Ut==="ride"){T1(!0);return}Ut==="race"&&(Ut="pause",Kr(),Sound.scene("pause"),zs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+Ri(Dt.time)+"</span></h2><p>"+Q_(gt)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+gs("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],st.auto)+'<div class="op">'+Nt("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+Nt("retry","\u91CD\u65B0\u958B\u59CB","flat")+Nt("resume","\u7E7C\u7E8C"+Kt("play"),"primary")+"</div></section></div>")}function A1(){Ut==="pause"&&(zs.innerHTML="",Ut="race",Kr(),Sound.scene("race"),jo=performance.now(),S1=jo+Math.max(0,-Ho)*1e3,Uu.innerHTML=dg(),Lu=6,Bu())}function xg(){if(gr++,Dt=null,ri=null,Sound.scene(Tt==="story"?"story":"menu"),Tt==="test"){Tt=_1,Ns();return}if(Tt==="league"){il();return}Ci()}function yg(){let n=[3,2,0,1][Fs()]??0;Tt==="duel"&&vr!==null?vr=n:Tt==="test"&&Cc!==null?Cc=n:(st.cam=n,qo()),w1=Dt.time+1.45,Bu()}function _g(){let n=Array.from(Zo.values()),e=(a,l,c)=>!!(n.includes(a)||pr.has(l)||pr.has(c)),t=e("left","ArrowLeft","KeyA"),i=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=pr.has("ArrowDown")||pr.has("KeyS")?1:Ec.brake,o=r?0:st.auto||pr.has("ArrowUp")||pr.has("KeyW")?1:Ec.throttle;for(let[a,l]of[["left",t],["right",i],["hand",s]])Ht(a).classList.toggle("on",l);return Ht("pedal").className=r?"brake":o?"gas":"",{steer:Number(i)-Number(t),throttle:o,brake:r,hand:s}}function ub(){if(Fs()===3)return I1(Ht("map"),ri,Dt);let n=Ht("map").getContext("2d"),e=ri.points,t=Dt.p,i=e[Math.floor(t.s/2)],s=i.dir;n.clearRect(0,0,240,280),n.save(),n.translate(120,221),n.rotate(-s);let r=n.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),n.beginPath();for(let o=Math.max(0,Math.floor(t.s/2)-18);o<Math.min(e.length,t.s/2+125);o+=2)n.lineTo((e[o].x-i.x)*1.22,(e[o].z-i.z)*1.22);if(n.lineCap="round",n.lineJoin="round",n.lineWidth=13,n.strokeStyle="#0005",n.stroke(),n.lineWidth=6,n.strokeStyle=r,n.stroke(),Dt.bot&&Math.abs(Dt.bot.s-t.s)<180){let o=e[Math.floor(Dt.bot.s/2)];n.beginPath(),n.arc((o.x-i.x)*1.22+Dt.bot.x,(o.z-i.z)*1.22,8,0,7),n.fillStyle="#ffc160",n.fill()}n.restore(),n.translate(120+t.x,221),n.rotate(t.yaw),n.beginPath(),n.moveTo(0,-19),n.lineTo(12,13),n.lineTo(0,8),n.lineTo(-12,13),n.closePath(),n.fillStyle="#fe2924",n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke(),n.setTransform(1,0,0,1,0,0)}function db(){let n=Dt.p,e=Math.floor(n.s/2),t=ri.points,i=0,s=0;for(let c=e;c<Math.min(e+57,t.length);c++){let u=t[c].k;if(i&&u*i<=0)break;Math.abs(u)>.0048&&(i||(s=(c-e)*2),Math.abs(u)>Math.abs(i)&&(i=u))}let r=U1(i,gt.rain,gt.car,gt.tune),o=i&&n.speed>r+2&&s<Math.max(14,(n.speed*n.speed-r*r)/(25.92*n.spec.brakes*.83)+19),a=Ht("turnHint");a.className=o?"warn":"";let l=i?Kt(i>0?"bendR":"bendL")+(o?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";a._markup!==l&&(a.innerHTML=l,a._markup=l)}function Bu(){let{p:n,bot:e,time:t}=Dt;if(Ht("timer").textContent=Ri(t),Ht("speed").textContent=Math.round(n.speed),Ht("gear").textContent="D"+n.gear,Ht("rpm").style.width=vs(n.rpm/80,0,100)+"%",Ht("loc").textContent=yr(gt)+"\u3000"+((ri.length-n.s)/1e3).toFixed(2)+" km",Ht("progress").style.width=100*n.s/ri.length+"%",Ht("hit").style.opacity=vs(n.impact*3,0,1),Ht("mirror").className=Nu()?"mirror":"",Ht("mirror").parentElement.classList.toggle("driversEye",Fs()===3),e){let s=n.s-e.s;Math.abs(s)<.5&&(s=0),Ht("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let i=Math.ceil(-Ho);for(i!==Lu&&(Lu=i,Ht("count").innerHTML=i>3||i<0?"":"<span>"+(i||"GO")+"</span>",i>=0&&i<=3&&Sound.fx(i?"tick":"start"));n.s>=ri.length*(Go+1)/3&&Go<2;){let s=ri.length*(Go+1)/3,r=Su+(t-Su)*vs((s-Mu)/Math.max(1e-5,n.s-Mu),0,1),o=st.sectors[Pc(gt)]?.[Go],a=o==null?null:r-o;M1.push(r),Go++,p1=t+2.5,g1="\u7B2C "+Go+" \u6BB5\u3000"+Ri(r)+(a==null?"":"\u3000"+(a>0?"+":"")+a.toFixed(2)+" s"),Ht("split").style.color=a==null?"white":a<=0?"#7effd6":"#ffd491"}Su=t,Mu=n.s,p1>t?Ht("split").textContent=g1:Ht("split").textContent=w1>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2","\u53F3\u8EDA\u99D5\u99DB\u5E2D"][Fs()]:t>1.15&&t<7.4&&n.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",ub(),db()}function pb(){let n=Dt.p,e=Dt.bot,t=Dt.time;if(Au=Dt.won?0:1,c1=_u==null||t<_u,Tt==="test"){let l=ng(gt,Rn.slots[gt.car]);h1.set(l,Math.min(t,h1.get(l)??1/0))}if(c1&&Tt!=="test"&&(st.times[Pc(gt)]=t,st.sectors[Pc(gt)]=M1.slice()),Tt!=="test"&&(st.plays++,e&&Dt.won&&st.wins++),Tt==="league"){let l=(Dt.won?1:0)|(t<=gt.limit?2:0)|(n.hit===0?4:0),c=Bs(st,ai);xu=l&~c,st.badges[ai]=c|l}if(Tt==="story"){let l=st.clears[Cn];st.clears[Cn]={time:Math.min(t,l?.time??1/0),won:Dt.won},st.ch=vs(Math.max(st.ch,Cn+1),0,6)}qo(),Kr(),Ut="finish",Sound.scene("finish"),Sound.fx(Dt.won?"win":"loss");let i=(l,c)=>"<span>"+l+"<b>"+c+"</b></span>",s=ag(gt).findIndex(l=>t<=l),r=Tt==="story"&&Cn===6,o=Tt==="test"?"\u8A66\u8ECA\u5B8C\u6210":Tt==="league"?Dt.won?"\u64CA\u6557"+gt.name:"\u6311\u6230\u672A\u6210":r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?Dt.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":Tt==="clock"&&s>=0?og[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",a=Tt==="test"?Nt("exit","\u8FD4\u56DE\u8ECA\u623F"+mr,"primary"):Tt==="league"?Nt("exit","\u8ECA\u624B\u6311\u6230"+mr,"primary"):Tt==="story"?Nt("post","\u7E7C\u7E8C\u5287\u60C5"+mr,"primary"):Nt("exit","\u9078\u64C7\u8CFD\u9053"+mr,"primary");Uu.innerHTML='<div class="veil menuBg"></div>'+ku("\u8CFD\u4E8B\u7D50\u679C","RESULTS",Tt==="test"?"":xs("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+Xo(Tt==="test"?"TEST DRIVE":Tt==="league"?"RIVALS\u3000/\u3000"+(ai+1):c1?"PERSONAL BEST":"FINISH")+"<h1>"+o+'</h1><div class="num">'+Ri(t)+"</div>"+(Tt==="clock"?lg(gt,t):Tt==="league"?'<div class="resultsStars">'+Qu(Bs(st,ai))+" <span>"+(xu&1?"\u5DF2\u89E3\u9396 "+sn[gt.rival][0]+" \u8ECA\u968A\u6B3E\u5F0F":xu?"\u65B0\u589E "+e0(xu)+" \u661F":"\u7D2F\u7A4D\u9032\u5EA6")+"</span></div>":Tt==="test"?'<div class="practiceNote">\u4ECA\u6B21\u8A66\u8ECA\u6700\u4F73\u3000'+ig(gt)+"</div>":"")+'<div class="op">'+(Tt==="test"?Nt("retry","\u91CD\u8A66","flat")+Nt("swapTrial","\u8A66\u8DD1 "+(Rn.slots[gt.car]?"A":"B"),"flat"):Nt("retry","\u518D\u8DD1\u4E00\u6B21","flat"))+a+'</div></div><div class="stats"><h3>'+yr(gt)+"</h3>"+(r?i("\u963F\u7FD4",Ri(t))+i("\u963F\u5A77",Ri(Dt.otherTime()))+i("\u5FB7\u8A18\u5408\u8A08",K2(Math.floor(t*1e3)+Math.floor(Dt.otherTime()*1e3))):i("\u5EA7\u99D5",sn[gt.car][0])+(Tt==="test"?i("\u65B9\u6848",to(Rn)):i("\u5148\u524D\u6700\u4F73",Ri(_u)))+(e?i("\u5C0D\u624B\u6642\u9593",Ri(Dt.otherTime())):""))+i("\u6700\u9AD8\u8ECA\u901F",Math.round(Eu)+" km/h")+i("\u78B0\u649E\u6B21\u6578",n.hit)+"</div></section>"}function v1(n,e){if(Zr.clearRect(0,0,ts,zi),!e&&Ut!=="home")return;let t=e?Dt.p.speed:0;if(!(e&&!gt.rain)&&!(e&&Fs()===3)){Zr.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",Zr.lineWidth=Math.max(.65,u1*.075),Zr.beginPath();for(let i=0;i<(e?156:90);i++){let s=i*.48747%1,r=i*.614087%1,o=(r+n*(45e-5+s*45e-5))%1,a=(i*.72743+(1-o)*.077)%1,l=zi*(.006+s*.022);Zr.moveTo(a*ts,o*zi),Zr.lineTo(a*ts-l*.15+(a-.5)*t*.11,o*zi+l+(o-.43)*t*.094)}Zr.stroke()}}function bg(n){requestAnimationFrame(bg);let e=Math.max(1e-4,Math.min(.095,(n-jo)*.001));if(jo=n,Ut==="ride"){hb(e);return}if(Ut==="home"){ns||v1(n,!1);return}if(Ut==="dialogue"){Tc?.tick(e,n);return}if(Ut==="garage"){(fl!==_n||Jt===5&&(fg||Sound.previewRpm()))&&hg();return}if(Ut!=="race")return;let t=_g();Ho<0?Ho=Math.min(0,(n-S1)*.001):(Ho+=e,Dt.step(e,t));let{p:i,bot:s}=Dt;Eu=Math.max(Eu,i.speed),Yo!==i.gear&&(Yo=i.gear,Sound.fx("shift")),i.hit!==d1&&(d1=i.hit,Sound.fx("hit")),Sound.drive({car:gt.car,tune:gt.tune,rivalId:gt.rival,speed:i.speed,rpm:i.rpm,throttle:t.throttle,brake:i.brake,slip:i.slip,rain:gt.rain,rival:s&&!s.finishTime?s.s-i.s:null}),kn.race(Dt,e,Fs(),Nu(),Math.max(0,-Ho)),Bu(),v1(n,!0),Dt.done&&pb()}function Du(){if(ns)return bu(),!0;switch(Ut){case"home":return!1;case"garage":if(Ht("swatches")&&!Ht("swatches").hidden){Iu(!1);break}if(Jt){al(0);break}Ru==="brief"?Ci():Ru==="league"?il():Wo();break;case"league":Wo();break;case"selector":case"end":Wo();break;case"dialogue":Tc?.back();break;case"brief":Tt==="story"?Rc():Tt==="test"?(Tt=_1,Ns()):Tt==="league"?il():Wo();break;case"loading":case"finish":xg();break;case"ride":Ic();break;case"race":xr();break;case"pause":A1();break}return!0}window.nightPassBack=Du;window.nightPassPause=xr;function Mg(n){if(Sound.unlock(),["chapter","post","watch"].includes(n)&&lu(!st.muted),n!=="audio"&&Sound.fx("tap"),Ut==="ride"){gg(n);return}if(Ut==="garage"&&lb(n))return;let e=/^([a-z]+)(\d+)$/.exec(n);if(e){let t=e[1],i=+e[2];if(t==="ch"){i>st.ch?ll("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(Cn=i,Rc());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(st.muted=!!i,Sound.mute(st.muted),lu(!st.muted)):t==="quality"||t==="cam"?(t==="cam"&&(vr=null),st[t]=i,b1()):st[t]=!!i,qo(),Ut==="pause"?(Ut="race",xr()):j2();return}if(t==="event"){ai=i,il();return}if(t==="cup"){Math.floor(ai/5)!==i&&(ai=i*5),il();return}if(t==="opp"){ol=i,bu();return}let s=Tt==="test"?Tu:Cu;Tt==="test"&&t==="rain"&&(Rn.rain=!!i),t==="level"?s.ai=i+1:t==="route"?s.route=i:s[t==="rev"?"reverse":t]=!!i,Ci();return}switch(n){case"home":Wo();break;case"back":Du();break;case"story":Cn=st.ch,Rc();break;case"chapter":Ei=!1,Mc();break;case"watch":Ei=!0,tg={...st.choices},Au=2,Mc();break;case"post":Ei=!1,Mc("post");break;case"league":ai=Math.max(0,gi.findIndex((t,i)=>!(Bs(st,i)&1))),il();break;case"challenge":Tt="league",Ci();break;case"own":wu=!wu,Ci();break;case"duel":case"clock":Tt=n,Ci();break;case"brief":Ei=!1,Ci();break;case"swapTrial":Ut==="finish"&&Tt==="test"&&(Rn.slots[gt.car]^=1,Ci());break;case"duelCar":sb();break;case"oppAuto":ol=null,bu();break;case"classic":x1(5);break;case"cabin":x1(st.car),al(5);break;case"garage":if(Ut==="brief"||Ut==="league"){let t=Ut==="brief"?gt:gi[ai];for(let i of["route","day","reverse","rain"])Tu[i]=t[i]}Ru=Ut,_n=-.97,Rn=Gc(st),Rn.rain=Ut==="brief"?gt.rain:Ut==="league"?gi[ai].rain:!1,Ns();break;case"equip":Ku(st,Rn),qo(),Du();break;case"settings":j2();break;case"close":bu();break;case"audio":st.muted=!st.muted,qo(),Sound.mute(st.muted),lu(!st.muted),document.querySelector("[data-a=audio]").innerHTML=Kt(st.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"ride":Ut==="brief"&&Tt==="duel"&&mg();break;case"start":case"retry":vg();break;case"pause":xr();break;case"resume":A1();break;case"exit":xg();break;case"camera":yg();break}}document.addEventListener("click",n=>{let e=n.target.closest("button[data-a]");e&&(!ns||zs.contains(e))&&Ut!=="loading"&&Mg(e.dataset.a)});var wc=n=>Ac?[n.clientY,zi-n.clientX]:[n.clientX,n.clientY];function Sg(n){let e=Ht("pedal").getBoundingClientRect(),t=Ac?(e.right-n.clientX)/e.width:(n.clientY-e.top)/e.height;Ec={throttle:t<.47?vs((.49-t)*4.8,.52,1):0,brake:t>.53?vs((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",n=>{Sound.unlock();let e=n.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||ns)){if(e.id==="spin"&&Ut==="garage"){Iu(!1),es={id:n.pointerId,x:wc(n)[0],y:wc(n)[1],angle:_n,tilt:$r},e.setPointerCapture(n.pointerId);return}Ut==="race"&&(n.preventDefault(),e.setPointerCapture(n.pointerId),e.id==="pedal"?(nl=n.pointerId,Sg(n)):Zo.set(n.pointerId,e.id))}});document.addEventListener("pointermove",n=>{if(es&&n.pointerId===es.id){if(Jt===5){kn.lite||(_n=Pu(es.angle+(wc(n)[0]-es.x)*3.1/ts),$r=vs(es.tilt+(wc(n)[1]-es.y)*1.53/zi,-.72,.65),fl=null);return}_n=Pu(es.angle+(wc(n)[0]-es.x)*(Jt>1?1.6:6)/ts);return}if(Ut==="race"&&(n.pointerId===nl&&Sg(n),["left","right"].includes(Zo.get(n.pointerId)))){let e=Ht("left").parentElement.getBoundingClientRect();Zo.set(n.pointerId,(Ac?n.clientY<(e.top+e.bottom)/2:n.clientX<(e.left+e.right)/2)?"left":"right")}});function mb(n){let e=Zo.has(n.pointerId)||nl===n.pointerId;Zo.delete(n.pointerId),nl===n.pointerId&&(Ec={throttle:0,brake:0},nl=null),es?.id===n.pointerId&&(es=null),e&&Ut==="race"&&_g()}for(let n of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(n,mb);document.addEventListener("contextmenu",n=>n.preventDefault());document.addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="Escape"){n.preventDefault(),Du();return}if(Ut==="garage"&&!ns&&!n.metaKey&&!n.ctrlKey&&!n.altKey){if(Jt===5&&["ArrowUp","ArrowDown"].includes(n.code)){n.preventDefault(),$r=vs($r+(n.code==="ArrowUp"?.118:-.118),-.72,.65),fl=null;return}if(["ArrowLeft","ArrowRight"].includes(n.code)){n.preventDefault(),_n=Pu(_n+(n.code==="ArrowRight"?1:-1)*(Jt===5?-1:1)*(Jt>1?.14:Math.PI/12));return}if(Jt&&/^Digit[1-5]$/.test(n.code)){al(Number(n.code.at(-1)));return}if(!Jt&&Rn.tab===3&&document.activeElement?.tagName!=="INPUT"){let e=n.key.toUpperCase();if(/^[A-Z0-9]$/.test(e)||e==="BACKSPACE"||e===" "){n.preventDefault(),Mg(e==="BACKSPACE"?"eraseOne":e===" "?"plateSpace":"letter"+e);return}}}if(Sound.unlock(),Ut==="ride"){let e={KeyP:"ridePlay",Space:"ridePlay",KeyC:"rideCam",ArrowRight:"rideNext",KeyH:"rideReveal"}[n.code];e&&(n.preventDefault(),gg(e));return}if(n.code==="KeyP"&&["race","pause"].includes(Ut)){Ut==="pause"?A1():xr();return}Ut==="race"&&(n.code==="KeyC"&&yg(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(n.code)&&(n.preventDefault(),pr.add(n.code)))}});document.addEventListener("keyup",n=>pr.delete(n.code));addEventListener("blur",()=>{Kr(),xr()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Kr(),xr())});Ht("view").addEventListener("webglcontextlost",n=>{n.preventDefault(),xr()});function x1(n){Ru="home",Rn=Gc(st),Rn.car=n,_n=n===5?-2.24:-.97,Ns()}Wo();requestAnimationFrame(bg);var y1=sn.findIndex(([n])=>n===new URLSearchParams(location.search).get("car"));if(y1>=0){x1(y1);let n=Number(new URLSearchParams(location.search).get("view"));Number.isInteger(n)&&n>=1&&n<=5&&al(n);try{let e=new URL(location.href);e.searchParams.delete("car"),e.searchParams.delete("view"),history.replaceState(null,"",e)}catch{}}var tl=new URLSearchParams(location.search).get("drive");if(y1<0&&["rain","dawn","peak","harbour"].includes(tl)){Tt="duel",Cu={...Cu,route:tl==="peak"||tl==="harbour"?3:0,reverse:!1,rain:tl==="rain"||tl==="peak",day:tl==="dawn"},vr=3,ol=st.car===5?6:5,Ci();let n=new URLSearchParams(location.search).get("ride");/^[1-5]$/.test(n??"")&&mg(+n-1)}})();
