const ART={"frame0":"./assets/frame0.webp","frame1":"./assets/frame1.webp","frame10":"./assets/frame10.webp","frame11":"./assets/frame11.webp","frame12":"./assets/frame12.webp","frame13":"./assets/frame13.webp","frame14":"./assets/frame14.webp","frame15":"./assets/frame15.webp","frame16":"./assets/frame16.webp","frame17":"./assets/frame17.webp","frame18":"./assets/frame18.webp","frame19":"./assets/frame19.webp","frame2":"./assets/frame2.webp","frame20":"./assets/frame20.webp","frame21":"./assets/frame21.webp","frame22":"./assets/frame22.webp","frame23":"./assets/frame23.webp","frame24":"./assets/frame24.webp","frame25":"./assets/frame25.webp","frame26":"./assets/frame26.webp","frame27":"./assets/frame27.webp","frame28":"./assets/frame28.webp","frame29":"./assets/frame29.webp","frame3":"./assets/frame3.webp","frame30":"./assets/frame30.webp","frame31":"./assets/frame31.webp","frame4":"./assets/frame4.webp","frame5":"./assets/frame5.webp","frame6":"./assets/frame6.webp","frame7":"./assets/frame7.webp","frame8":"./assets/frame8.webp","frame9":"./assets/frame9.webp","hero":"./assets/hero.webp","logo":"./assets/logo.webp","race":"./assets/race.ttf","roadcar0":"./assets/roadcar0.webp","roadcar1":"./assets/roadcar1.webp","roadcar2":"./assets/roadcar2.webp","sky0":"./assets/sky0.webp","sky1":"./assets/sky1.webp","sky2":"./assets/sky2.webp","sky3":"./assets/sky3.webp","terrain0":"./assets/terrain0.webp","terrain1":"./assets/terrain1.webp","terrain2":"./assets/terrain2.webp","terrain3":"./assets/terrain3.webp","trees":"./assets/trees.webp"};
(()=>{var jt=(i,e,t)=>Math.max(e,Math.min(t,i)),Mn=i=>jt(i,0,1),Gs=(i,e,t)=>i+(e-i)*t,ac=i=>(1-Math.cos(Math.PI*Mn(i)))*.5,Hs=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),{abs:Tt,min:Gt,max:Ct,sign:Or,sin:cc,cos:du,sqrt:Br,PI:Wf}=Math,En=2,ou=[{length:3400,bends:[[22,124,16],[158,294,-41],[324,474,40],[510,608,78],[664,826,-73],[854,982,-11],[1042,1158,-64],[1184,1322,24],[1350,1454,58],[1528,1658,-37],[1678,1784,13],[1808,1932,-49],[1972,2054,-79],[2116,2262,78],[2314,2448,-66],[2504,2686,46],[2738,2884,-38],[2898,2998,10],[3040,3144,62],[3168,3290,0]],profile:[[0,-3.5,5.15],[360,-6,4.7],[690,-8.2,4.45],[980,-6.5,4.5],[1390,-4.2,4.9],[1560,-7.7,4.5],[1840,-5,4.75],[2180,-8.6,4.45],[2490,-6.3,4.55],[2760,-6.9,4.8],[2930,-3.2,5.05],[3130,-5.1,4.7],[3400,-2.5,5.3]]},{length:3e3,bends:[[14,130,-19],[170,330,51],[362,474,8],[492,638,-59],[714,842,73],[884,1042,-19],[1080,1206,-66],[1242,1346,23],[1362,1488,-32],[1524,1732,69],[1814,1926,-62],[1964,2070,36],[2088,2208,77],[2248,2406,-45],[2442,2586,16],[2610,2700,-39],[2716,2814,33],[2834,2914,0]],profile:[[0,-1,5.3],[260,-3.6,4.9],[590,2.6,4.65],[810,-3.2,4.4],[1040,-1,5],[1260,4.2,4.35],[1530,1.1,4.55],[1700,-3.5,4.8],[1990,-5.1,4.4],[2290,2.6,4.9],[2570,1.7,4.65],[2760,-4.6,4.6],[3e3,-1,5.25]]},{length:3300,bends:[[20,116,14],[128,240,68],[288,416,-64],[458,584,31],[612,704,-36],[724,824,22],[860,978,79],[1016,1142,-78],[1198,1320,63],[1356,1452,-14],[1470,1572,34],[1590,1686,-57],[1724,1830,25],[1880,1990,-23],[2038,2126,-79],[2170,2292,77],[2350,2502,-51],[2520,2628,32],[2660,2760,-56],[2774,2866,18],[2890,2990,-30],[3004,3110,54],[3130,3210,0]],profile:[[0,-3,5.25],[200,-6.9,4.8],[480,-5,4.5],[700,-7.5,4.6],[975,-5.4,4.7],[1210,-8.4,4.3],[1430,-4.8,4.45],[1640,-5.2,4.55],[1820,-1.3,5.2],[2110,-8.7,4.5],[2320,-6.4,4.35],[2580,-4.1,4.7],[2790,-7.8,4.4],[2940,-6,4.7],[3090,-3,4.55],[3300,-2,5.25]]}];function os(i=0,e=!1){let{length:t,bends:n,profile:s}=ou[i]||ou[0],r=0,a=new Float64Array(t/En+1);for(let[g,_,f]of n){let d=En*Math.round((_-g)*.205/En),w=(f-r)*Wf/(180*(_-g-d));for(let S=g;S<_;S+=En)a[S/En]=w*ac(Gt(S-g,_-S)/d);r=f}let o=0,l=0,c=0,h=0,u=0,p=0,m=[];for(let g=0;g<a.length;g++){let _=e?a.length-1-g:g,f=_*En,d=e?-a[_]:a[_],w=1;for(;s[w][0]<f;)w++;let S=s[w-1],b=s[w],B=ac((f-S[0])/(b[0]-S[0])),N=Gs(S[1],b[1],B)*(e?-.01:.01),R=Gs(S[2],b[2],B);if(g){let k=(d+u)*En*.5,T=(N+p)*.5,v=En/Br(1+T*T);o+=cc(h+k*.5)*v,c-=du(h+k*.5)*v,l+=T*v,h+=k}m.push({x:o,y:l,z:c,w:R,k:d}),u=d,p=N}return{length:t,points:m}}var lu=[{top:155,power:5.32,grip:10.68,agility:1},{top:148,power:5.43,grip:11.24,agility:1.1},{top:167,power:5.22,grip:10.29,agility:.95}];function oc(i,e,t){let n=lu[i]||lu[0];return{top:n.top/3.6*(t?.975:1),power:n.power*(e===2?1.115:1)*(t?.965:1),grip:n.grip*(e===1?1.095:1)*(t?.79:1),agility:n.agility*(e===1?1.045:1)*(t?.944:1)}}function fu(i,e=!1,t=0,n=0){let s=oc(t,n,e);return Math.round(3.6*Gt(s.top,Br(s.grip*.91/Ct(1e-5,Tt(i)))))}function ic(i,e){let t=jt(e/En,0,i.points.length-1),n=Gt(t|0,i.points.length-2),s=i.points[n],r=i.points[n+1];return{k:Gs(s.k,r.k,t-n),w:Gs(s.w,r.w,t-n),grade:(r.y-s.y)/En}}function cu(i,e){return{x:i,s:0,speed:0,yaw:0,steer:0,gear:1,rpm:950,slip:0,brake:0,hit:0,finishTime:null,spec:e,v:0,lateral:0,throttle:0,hand:0,rail:0,impact:0,shift:0,distance:0}}var Xf=[null,{limit:100,grip:.56,power:.72,brake:5.8,delay:.37,apex:.65},{limit:133,grip:.755,power:.925,brake:7.7,delay:.22,apex:1},{limit:151,grip:.851,power:.98,brake:8.85,delay:.115,apex:1.16}];function qf(i,e,t,n){let s=Xf[t],r=e.spec,a=i.points,o=a.length,l=new Float32Array(o),c=new Float32Array(o),h=s.brake*(n?.82:1),u=Gt(s.limit/3.6,r.top);for(let p=o-1;p>=0;p--){let m=a[p],g=Tt(m.k),_=Br(r.grip*s.grip/Ct(1e-5,g)),f=p===o-1?u:Br(l[p+1]**2+2*En*h);l[p]=Gt(u,_,f);let d=jt(m.k*82,-1,1),w=jt(a[Gt(o-1,p+26)].k*82,-1,1);c[p]=(d*1.12-w*.82)*s.apex}return{pace:s,speeds:l,lines:c,side:1}}function hu(i,e){let t=jt(e/En,0,i.length-1),n=Gt(t|0,i.length-2);return Gs(i[n],i[n+1],t-n)}function uu(i,e,t,n,s){let{pace:r,speeds:a,lines:o}=i,{v:l,s:c,x:h}=e,u=t?t.s-c:1/0,p=hu(a,c+1.8+l*.11),m=hu(o,c+l*.32+1)+cc(c*.023)*.12,g=t?Ct(17,(l-t.v)*2+10):0;if(u>g||u<-12)i.side=0;else{(!i.side||u>6&&t.x*i.side>1.2)&&(i.side=Tt(t.x)>.6?-Or(t.x):Or(h-t.x)||1),Tt(u)<4.6&&Tt(h-t.x)>1.65&&(i.side=Or(h-t.x));let B=1-ac((Tt(u)-6)/((u>0?g:12)-6)),N=i.side*Ct(1.93,t.x*i.side+2.38);m=Gs(m,N,B)}m=jt(m,1.57-n.w,n.w-1.57);let _=m-h,f=n.k*l*l/e.spec.grip,d=jt(f+_*.51-e.lateral*.055,-1,1),w=p-l,S=jt(.64+w*.7,0,1)*r.power,b=jt(-w*.57,0,1);return u>0&&u<9&&Tt(h-t.x)<2.1&&l>t.v+.5&&(S=0,b=Ct(b,Mn((l-t.v)*.3-(u-4.5)*.1))),{steer:d,throttle:s<r.delay?0:S,brake:b,hand:!1}}function za(i,e,t,n,s,r,a){let o=i.spec,l=jt(+e.steer||0,-1,1),c=Mn(+e.brake||0),h=Mn(+e.throttle||0)*(1-c);i.throttle=h,i.steer=Hs(i.steer,l,o.agility*(a?13:l===0?12:9.4),n),i.hand=Hs(i.hand,e.hand?Mn((i.v-3)*.18):0,e.hand?9:5,n),i.brake=Ct(c,i.hand*.95),i.shift=Ct(0,i.shift-n),i.impact=Ct(0,i.impact-n);let u=i.v/o.top,m=o.power*h*(i.shift>0?.56:1)*(1-.47*u-.36*u**2),g=.26+.69*u**2+(1-h)*.74,_=(s?9.5:11.5)*c+i.hand*4.4,f=-t.grade*8.25,d=t.k*i.v*i.v/o.grip,w=Gt(Tt(d)**2,4)*.5,S=Tt(i.steer)*.27+Ct(0,Tt(d)-1)*2.4,b=m-g-_+f-w-S;i.v=jt(i.v+b*n,0,o.top*1.016);let B=Mn(i.v/8),N=1+i.hand*.12*Tt(i.steer),R=d/N,k=Tt(R),T=Or(R),v=i.steer*T,x=i.steer-R;if(r){let V=Gt(.46,k*.51)*T;x+=V*(1-Ct(0,v));let G=Mn(Tt(t.k)*126)*Mn((i.v-7)/9);if(v>0&&x*T>0){let ce=Mn((i.x*T+2.7)/5.25);x*=1-G*(.39+.54*ce)}let ee=Mn((Tt(i.x)-(t.w-2.25))/1.15);x*i.x>0&&k<1&&(x*=1-ee*.62)}k>1&&(x-=T*(k-1)*.68);let M=o.agility*(a?7.8:6.35)*(1-i.hand*.39),C=Gt(i.v*.31,4.25+i.v*.041)*o.agility,P=jt(x,-1.48,1.48)*C;i.lateral=Hs(i.lateral,P,M,n),i.lateral=jt(i.lateral,-i.v*.36,i.v*.36),i.x+=i.lateral*n,i.slip=Hs(i.slip,Mn((k-.86)*1.4+i.hand*.8+c*.08)*B,9,n);let z=i.hand*.3*i.steer,D=Math.atan2(i.lateral,Ct(6,i.v))*(1-.71*i.slip)+B*i.steer*(.048+.09*i.slip)+z;i.yaw=Hs(i.yaw,jt(D,-.53,.53),11,n);let U=Br(Ct(0,i.v*i.v-i.lateral*i.lateral));i.distance=n*U/(1-i.x*t.k),i.s+=i.distance,Yf(i,t,n)}function Fr(i){i.impact<=0&&(i.hit++,i.impact=.72)}function lc(i,e){return e.w-(.96*du(i.yaw)+2.19*Tt(cc(i.yaw)))}function Yf(i,e,t){let n=lc(i,e),s=Or(i.x);if(Tt(i.x)<=n){Tt(i.x)<Gt(n-.25,e.w-1.65)&&(i.rail=0);return}if(i.rail!==s&&i.v>3){let r=Mn(Tt(i.lateral)*.2);Fr(i),i.v*=1-(.24+.34*r),i.lateral=-s*Gt(1.5,i.v*.18)}else i.lateral=s*Gt(0,i.lateral*s);i.rail=s,i.x=s*n,i.v=Ct(0,i.v-t*Ct(0,i.v-7)*1.12)}function Zf(i,e,t,n){let s=Tt(i.s-e.s),r=Tt(i.x-e.x),a=4.52;if(s>=a||r>3.45)return;let o=Tt(i.yaw-e.yaw)*1.95+Tt(i.yaw+e.yaw)*.4*s,l=1.94+Gt(1.5,o);if(r>=l)return;if(a-s<l-r&&s>3.7){let _=i.s<e.s?i:e,f=i===_?e:i,d=Ct(0,_.v-f.v);d>1.65&&(Fr(_),Fr(f)),_.v=Ct(0,Gt(_.v,f.v+d*.24-.15)),f.v=Gt(f.spec.top*1.016,f.v+d*.26),_.s=Ct(0,f.s-a);return}let c=i.x>e.x?i:e,h=c===i?e:i,u=lc(c,c===i?t:n),p=lc(h,h===i?t:n),m=jt((h.x+c.x)*.5,-p+l*.5,u-l*.5);h.x=m-l*.5,c.x=m+l*.5;let g=Ct(0,h.lateral-c.lateral);g>1.85&&(h.impact<=0&&(h.v*=.965),c.impact<=0&&(c.v*=.965),Fr(h),Fr(c)),h.lateral=Gt(h.lateral-g*.58,0),c.lateral=Ct(c.lateral+g*.58,0)}var sc=[0,52,84,114,143,178];function rc(i,e){i.speed=i.v*3.6;let t=i.gear;i.shift<=0&&(t<5&&i.speed>sc[t]&&t++,t>1&&i.speed<sc[t-1]*.83&&t--,t!==i.gear&&(i.shift=.115,i.gear=t));let n=925+i.throttle*1250,s=Ct(n,i.speed/sc[t]*7310+i.throttle*310+i.hand*360);i.rpm=Hs(i.rpm,Gt(8250,s),16,e)}function Va(i,{car:e=0,tune:t=0,ai:n=0,rain:s=!1,assist:r=!0}={}){let a=jt(n|0,0,3),o=cu(a?-1.95:0,oc(e,t,s)),l=a?cu(1.95,oc(e===1?0:1,a===3?1:0,s)):null,c=l?qf(i,l,a,s):null,h={p:o,bot:l,time:0,done:!1,won:!1,step:_,otherTime:g},u=0,p=null;function m(f,d,w,S){return f+d*Mn((i.length-w)/Ct(1e-6,S-w))}function g(){if(!l||!h.done)return null;if(l.finishTime!==null)return l.finishTime;if(p!==null)return p;let f={...l,spec:{...l.spec}},d={...c},w=1/120,S=u;for(;f.s<i.length;){let b=f.s,B=ic(i,b),N=uu(d,f,null,B,S);if(za(f,N,B,w,s,!1,!0),rc(f,w),f.s>=i.length)return p=m(S,w,b,f.s),p;S+=w}return null}function _(f,d={}){if(!(f>0)||!Number.isFinite(f)||h.done)return;let w=Math.ceil(f*120),S=f/w;for(let b=0;b<w&&!h.done;b++){let B=ic(i,o.s),N=o.s;if(l&&l.finishTime===null){let R=ic(i,l.s),k=l.s,T=uu(c,l,o,R,h.time);za(l,T,R,S,s,!1,!0),za(o,d,B,S,s,r,!1),Zf(o,l,B,R),rc(l,S),l.s>=i.length&&(l.finishTime=m(h.time,S,k,l.s),l.s=i.length)}else za(o,d,B,S,s,r,!1);rc(o,S),o.s>=i.length?(o.finishTime=m(h.time,S,N,o.s),o.s=i.length,h.done=!0,h.won=!l||l.finishTime===null||o.finishTime<=l.finishTime,u=h.time+S,l&&l.finishTime>o.finishTime&&(p=l.finishTime,l.finishTime=null),h.time=o.finishTime):h.time+=S}}return h}var{floor:pc,round:kr,PI:dc,cos:zr,sin:pn,abs:Ha,atan2:Wa,exp:pu,min:Bi,max:ui}=Math,ls=(i,e,t)=>i+(e-i)*t,Vr=(i,e,t)=>Bi(t,ui(e,i)),Jf=dc*2;function $f(i){let e=i.points,t=0;for(let n=0;n<e.length;n++){let s=e[ui(0,n-1)],r=e[Bi(n+1,e.length-1)],a=Wa(r.x-s.x,s.z-r.z);t+=Wa(pn(a-t),zr(a-t)),e[n].dir=t}}function hi(i,e,t=0,n=0){let s=Vr(pc(e*.5),0,i.points.length-2),r=e*.5-s,a=i.points[s],o=i.points[s+1],l=ls(a.dir,o.dir,r);return{s:e,x:ls(a.x,o.x,r)+zr(l)*t,y:ls(a.y,o.y,r)+n,z:ls(a.z,o.z,r)+pn(l)*t,d:l,w:ls(a.w,o.w,r),k:a.k}}var hc={};function Ws(i){if(!hc[i]){let e=new Image;e.src=ART[i],hc[i]=e}return hc[i]}var Kf=(...i)=>Promise.all(i.map(e=>Ws(e).decode().catch(()=>null))),mu=i=>"sky"+(i.day?i.rain?3:2:i.route===1?1:0);function jf(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}var uc=[];function Qf(i){if(uc[+i])return uc[+i];let e=Ws("trees"),t=jf(720,720),n=t.getContext("2d");if(!e.naturalWidth)return null;n.drawImage(e,0,0,720,720);let s=n.getImageData(0,0,720,720),r=s.data;for(let a=0;a<r.length;a+=4){let o=Vr((r[a+3]-116)/60,0,1)*Vr((154-Bi(r[a],r[a+2]))/28,0,1);r[a+3]=kr(255*o)}return n.putImageData(s,0,0),n.globalCompositeOperation="source-atop",n.fillStyle=i?"#34314d33":"#051525c8",n.fillRect(0,0,720,720),uc[+i]=t}function Ga(i,e,t,n,s,r,a=!1){let o=Ws("roadcar"+e);if(!o.naturalWidth)return;let l=(kr(r/Jf*24)%24+24)%24,c=o.naturalWidth/6,h=o.naturalHeight/4,u=s*5.5/c;i.drawImage(o,c*(l%6),h*pc(l/6),c,h,t-c*.5*u,n-h*.75*u,c*u,h*u),a&&l===0&&(fc(i,t-s*.61,n-s*.56,s*.55,"255,18,2"),fc(i,t+s*.61,n-s*.56,s*.55,"255,18,2"))}function fc(i,e,t,n,s){if(n<=0||e+n<0||e-n>i.canvas.width||t+n<0||t-n>i.canvas.height)return;let r=i.createRadialGradient(e,t,0,e,t,n);for(let[a,o]of[[0,1],[.09,.45],[.3,.13],[1,0]])r.addColorStop(a,"rgba("+s+","+o+")");i.fillStyle=r,i.fillRect(e-n,t-n,2*n,2*n)}var Xa=class{constructor(e){this.canvas=e,this.lite=!0,this.ctx=e.getContext("2d"),this.scene=null}resize(e,t,n){let s=Bi(devicePixelRatio||1,2,Math.sqrt([42e4,82e4,148e4][n]/e/t));this.canvas.width=kr(e*s),this.canvas.height=kr(t*s),this.w=e,this.h=t}clear(){this.canvas.style.display="none",this.scene=null,this.track=null,this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height)}garage(e){this.clear(),this.scene="garage",this.canvas.style.display="block",this.cart=e,Ws("roadcar"+e)}showroom(e){let t=this.ctx,n=t.canvas.width,s=t.canvas.height;t.clearRect(0,0,n,s);let r=.659*n,a=.66*s,o=Bi(.136*n,.269*s),l=e+dc;t.save(),t.translate(0,a*2),t.scale(1,-1),t.globalAlpha=.125,Ga(t,this.cart,r,a,o,l),t.restore(),Ga(t,this.cart,r,a,o,l)}setup(e,t){this.clear(),this.canvas.style.display="block",this.scene="road",this.track=e,this.op=t,$f(e),this.files=Kf("trees",mu(t),"roadcar"+t.car,"roadcar"+(t.car===1?0:1),"terrain0")}async texturesReady(){await this.files,this.trees=Qf(this.op.day),this.road=this.ctx.createPattern(Ws("terrain0"),"repeat")}race(e,t,n,s,r=0){let{p:a,bot:o}=e,l=n===1,c=n===2,h=ui(0,r-1)*.5,u=a.s-(l?-.78:c?10:7.05)-h*1.7,p=hi(this.track,u,a.x*(l?1:.92)-h*2.67,l?1.34:(c?3.32:2.42)+h),m=hi(this.track,a.s+10,a.x*.86+a.yaw*4,l?.54:c?-.7:-.14),g=[{...a,id:this.op.car,hide:l}];o&&g.push({...o,id:this.op.car===1?0:1});let _=this.canvas.width,f=this.canvas.height;if(this.render(p,m,g,_,f,1,l?.87:1.09-a.speed*75e-5),s){let d=this.ctx,w=Bi(.234*_,.475*f),S=w/4.18;d.save(),d.translate((_+w)*.5,.034*f),d.scale(-1,1),d.beginPath(),d.rect(0,0,w,S),d.clip(),this.render(hi(this.track,a.s,a.x,1.49),hi(this.track,a.s-18,a.x,.92),g.slice(1),w,S,-1,1.55),d.restore()}}film(e){let t={...e,car:0};return this.setup(os(t.route,t.reverse),t),{dispose:()=>this.clear(),draw:(n,s,r)=>{let a=r*r*(3-2*r),o=138+79*r,l=-1.51,c=o-2.1+3.3*a,h=1.57,u=[o+8,-3.5+6.9*a,1.15],p=[o,0,.72],m=1.31,g=-1;n==="launch"?(o=ui(0,r-.25)**2*31,c=o*.78,u=[-6.5,-3+1.45*a,.84+a],p=[o,-.4,.76],g=1,m=1.08):n==="sweep"?(c=null,l=-1+2*pn(r*dc),u=[o-15+6*a,3-3*a,6.8-4*a],p=[o,l,.47],g=1):n==="park"?(o=97,c=98,g=1,u=[o-7,-4+5*a,1.26+a],p=[o,0,.72],m=1.17):n==="pass"?(o=110+76*r,c=o-2,u=[o-9.2,-4+5*a,1.1+.7*a],p=[o,0,.72],g=1,m=1.39):n==="home"&&(o=this.track.length-53+68*r,c=o-1.2,u=[o-8-a*14,.18,1.6+4*a],p=[o+2,0,.61],g=1);let _=[{s:o,x:l,id:0}];c!==null&&_.push({s:c,x:h,id:1}),this.render(hi(this.track,...u),hi(this.track,...p),_,this.canvas.width,this.canvas.height,g,m)}}}render(e,t,n,s,r,a,o){let l=this.ctx,c=this.track,h=this.op,u=!h.day,p=Ws(mu(h)),m=this.trees,g=t.x-e.x,_=e.z-t.z,f=Wa(g,_),d=pn(f),w=zr(f),S=Bi(r*o,s*.684),b=r*.5+(t.y-e.y)*S/Math.hypot(g,_);function B(U){let V=U.x-e.x,G=e.z-U.z,ee=V*d+G*w,ce=S/ui(.2,ee);return{x:s*.5+(V*w-G*d)*ce,y:b+(e.y-U.y)*ce,k:ce,z:ee}}function N(U,V,G,ee,ce){l.fillStyle=ce,l.fillRect(U,V,G,ee)}function R(U,V,G,ee,ce,re){l.lineWidth=ui(.65,ce),l.strokeStyle=re,l.beginPath(),l.moveTo(U,V),l.lineTo(G,ee),l.stroke()}function k(U,V,G,ee,ce,re,J,Q,A){l.fillStyle=A,l.beginPath(),l.moveTo(U,V),l.lineTo(G,ee),l.lineTo(ce,re),l.lineTo(J,Q),l.fill()}let T=ui(s*1.52,r*2.06),v=T*.56,x=Vr(b-v*.48,r-v,0);N(0,0,s,r,u?"#071420":"#ad9e98"),p.naturalWidth&&l.drawImage(p,(s-T)*(.5+.43*pn(f)),x,T,v);let M=u?"#0d1924":"#364238",C=u?"#183553":"#c5c2b8";N(0,ui(b+r*.12,r*.46),s,r,M);let P=null,z=[],F=pc(e.s/2)*2+a*180;for(let U=F;a*(U-e.s)>.96;U-=2*a){let V=hi(c,U),G=B(V);if(G.z<.63){P=null;continue}let ee=(A,O=0)=>{let X=hi(c,U,A,O);return B(X)},ce=ee(-V.w*a),re=ee(V.w*a),J=G.k;if((ce.z<.1||re.z<.1)&&G.z>7){P=null;continue}let Q={s:U,q:G,l:ce,b:re,a:V,k:J};if(P){let A=P,O=Ha((U+16020)%40-20),X=pu(-(O**2)*.011),q=u?pu(-((G.z-21)**2)*.0019):0,W=kr((u?39:77)+X*(u?19:5)+q*21+pn(U*245.3)*1.35),j="rgb("+W+","+(W+(u?3:0))+","+(W+(h.rain?17:u?12:4))+")";k(ce.x,ce.y-1,ce.x-7*J,ce.y+3.6*J,A.l.x-7*A.k,A.l.y+3.6*A.k,A.l.x,A.l.y-1,M),k(re.x,re.y-1,re.x+7*J,re.y+3.6*J,A.b.x+7*A.k,A.b.y+3.6*A.k,A.b.x,A.b.y-1,M),k(ce.x,ce.y+.65,re.x,re.y+.65,A.b.x,A.b.y-.7,A.l.x,A.l.y-.7,j),this.road&&G.z<48&&(l.globalAlpha=h.rain?.13:.14,k(ce.x,ce.y,re.x,re.y,A.b.x,A.b.y,A.l.x,A.l.y,this.road),l.globalAlpha=1);let H=u?"#c5d2dc":"#e4e1d9";for(let se of["l","b"]){let I=Q[se],oe=A[se],fe=se==="l"?1:-1;R(I.x+fe*J*.19,I.y,oe.x+fe*A.k*.19,oe.y,.13*J,H)}if(Ha(V.k)>.006)for(let se of[-.11,.11])k(G.x+J*(se-.057),G.y,G.x+J*(se+.057),G.y,A.q.x+A.k*(se+.057),A.q.y,A.q.x+A.k*(se-.057),A.q.y,H);else U%6===0&&R(G.x,G.y,A.q.x,A.q.y,.14*J,H);if(U===0||U===c.length)for(let se=0;se<24;se++){let I=se/24,oe=(se+1)/24,fe=(ue,Pe)=>ls(ue.l.x,ue.b.x,Pe),me=(ue,Pe)=>ls(ue.l.y,ue.b.y,Pe);k(fe(Q,I),me(Q,I),fe(Q,oe),me(Q,oe),fe(A,oe),me(A,oe),fe(A,I),me(A,I),se%2?"#17191e":"#ddd")}G.z>65&&(l.globalAlpha=Bi(.75,(G.z-65)*.006),k(ce.x,ce.y+.5,re.x,re.y+.5,A.b.x,A.b.y-.5,A.l.x,A.l.y-.5,C),l.globalAlpha=1),z.push({...Q,j:A})}P=Q}for(let U of n){if(U.hide)continue;let V=hi(c,U.s,U.x),G=B(V);if(G.z<1.15||G.z>170||a*(U.s-e.s)<0||Ha(U.s-e.s)>170)continue;let ee=Wa((e.x-V.x)*zr(V.d)+(e.z-V.z)*pn(V.d),-(e.x-V.x)*pn(V.d)+(e.z-V.z)*zr(V.d))+(U.yaw||0);z.push({actor:U,q:G,yaw:ee})}z.sort((U,V)=>V.q.z-U.q.z);for(let U of z){let{actor:V,q:G,l:ee,b:ce,s:re,k:J,a:Q,j:A}=U;if(V){h.rain&&(l.save(),l.translate(0,2*G.y),l.scale(1,-1),l.globalAlpha=.18,Ga(l,V.id,G.x,G.y,G.k,U.yaw),l.restore()),Ga(l,V.id,G.x,G.y,G.k,U.yaw,V.brake>.28);continue}l.globalAlpha=Vr((180-G.z)*.018,.02,1);for(let O of[-1,1]){let X=O===-1?ee:ce,q=O===-1?A.l:A.b;if(X.z<.45||q.z<.45)continue;let{x:W,y:j}=X,H=X.k,se=(h.reverse?-1:1)*(h.route===1?-1:1)*a===O||pn((re+90)*.026)>.25;if(W<-11*H||W>s+11*H)continue;if(se&&k(W,j,W+O*H*8,j-H*(4+pn(re*.4)),q.x+O*q.k*8,q.y-q.k*(4+pn(A.s*.4)),q.x,q.y,u?"#0b1720":"#223530"),m&&re%4===0&&(se||pn(re*.079)>.49)){let me=pn(re*6.2+O*31),ue=(8.9+2.1*me)*H,Pe=j-ue*.92,_e=pn(re*27.5)>.15?1:0;l.drawImage(m,360*_e+2,2,356,356,W+O*(.47*ue+H*.46)-ue*.5,Pe,ue,ue),G.z<74&&l.drawImage(m,362,362,356,356,W+O*2.22*H-2.15*H,j-H*2.12,4.3*H,2.4*H)}re%4===0&&N(W-.08*H,j-.84*H,.16*H,.84*H,u?"#47515d":"#838581");let I=q.x,oe=q.y*1,fe=q.k;if(k(W,j-.53*H,I,oe-.53*fe,I,oe-.82*fe,W,j-.82*H,u?"#526579":"#9ca5af"),R(W,j-.8*H,I,oe-.8*fe,.065*H,u?"#a6b1bc":"#e3e8ef"),R(W,j-.62*H,I,oe-.62*fe,.052*H,"#2a3340"),re%8===0&&N(W-.055*H,j-.91*H,.115*H,.13*H,O<0?"#ffa095":"#ffdf90"),re%12===0&&Q.k*a*O<-.007){N(W-H*.055,j-H*1.47,H*.11,H*.7,"#82909d"),N(W-.49*H,j-H*2.03,H*.98,H,"#10151e");let me=W+O*.22*H,ue=W-O*.22*H;R(me,j-H*1.91,ue,j-H*1.54,H*.18,"#fff8db"),R(ue,j-H*1.54,me,j-1.16*H,H*.18,"#fff8db")}if(re%40===0&&O*a===-1){let me=j-6*H,ue=W-O*1.67*H;R(W+O*H*.22,j,W+O*H*.22,me,.108*H,"#677687"),R(W+O*H*.22,me,ue,me-.44*H,.105*H,"#868e92"),u&&(fc(l,ue,me-.42*H,H*2.9,"255,197,99"),N(ue-.33*H,me-.45*H,H*.65,H*.12,"#fff3c9"))}}if(re===c.length||re===0){let O=Ha(ce.x-ee.x),X=G.y-4.95*J;R(ee.x,ee.y,ee.x,X,.18*J,"#bec6cf"),R(ce.x,ce.y,ce.x,X,.18*J,"#bec6cf"),N(ee.x,X,O,1.1*J,"#161c23"),N(ee.x,X,O,.12*J,"#f32b21"),N(ee.x,X+J,O,.1*J,"#f32b21"),l.textAlign="center",l.fillStyle="white",l.font="italic bold "+ui(2,J*.93)+"px sans-serif",l.fillText(re?"FINISH":"START",(ce.x+ee.x)/2,X+J*.9)}}l.globalAlpha=1;let D=l.createLinearGradient(0,0,0,r);D.addColorStop(0,"#0407173f"),D.addColorStop(.55,"#07092100"),D.addColorStop(1,"#05091d38"),N(0,0,s,r,D)}};(function(){"use strict";let i=Math.PI*2,e=Math.sin,t=Math.exp,n=(w,S=0,b=1)=>Math.max(S,Math.min(b,w)),s,r=!1,a="menu",o,l=!1,c=()=>typeof document<"u"&&document.hidden,h=12801,u=()=>(h=Math.imul(h,1664525)+1013904223|0)/2147483648;function*p(){function S(D,U,V=1){let G=Math.round(D*16e3),ee=s?s.createBuffer(V,G,16e3):new AudioBuffer({length:G,numberOfChannels:V,sampleRate:16e3});for(let ce=0;ce<V;ce++)U(ee.getChannelData(ce),ce);return ee}function b(D,U){return S(D,V=>{for(let G=0;G<V.length;G++)V[G]=U(G/16e3,G)*Math.min(1,(V.length-G-1)/80)})}let B=S(3.2,D=>{let U=0,V=0,G=0;for(let ee=0;ee<D.length;ee++){let ce=u();U+=.029*(ce-U),V+=.35*(ce-V),G+=.69*(ce-G),D[ee]=(U*1.84+V*.44+G*.13)*(.9+.1*e(i*ee/D.length))}for(let ee=0;ee<132;ee++){let ce=Math.floor((u()*.5+.5)*D.length),re=i*(2400+1670*u())/16e3,J=.21*(1+u()),Q=0;for(let A=0;A<490;A++)Q+=.4*(u()-Q),D[(ce+A)%D.length]+=J*(Q+.39*e(re*A-.003*A*A)),J*=.99}},2);yield;let N=S(1.8,D=>{for(let U=0;U<D.length;U++)D[U]=u()},2);yield;let R=S(2,D=>{let U=[1,.86,.95,.89,.98,.84],V=D.length/360;for(let G=0;G<360;G++){let ee=Math.round(V*(G+.09+.057*u())),ce=U[G%6]*(.91+.15*u());for(let re=0;re<172;re++){let J=re/V;D[(ee+re)%D.length]+=ce*(1.62*e(5.6*J)*t(-3.54*J)+.53*e(14*J)*t(-3*J)+.18*e(30*J)*t(-5*J)-.48*e(3*J)*t(-1.67*J)+.325*u()*t(-3.05*J))}}for(let G=0;G<D.length;G++){let ee=i*G/V;D[G]=Math.tanh((D[G]-.11)*1.7+.32*e(ee/2)+.15*e(ee/3)+.063*e(ee*4+.14*e(ee/6))+.034*e(ee*7+.31*e(ee/3)))}});yield;let k=b(2.4,D=>{let U=i*261.6256*D+.035*e(32*D);return(.63*e(U+.75*t(-5*D)*e(2.01*U))+.26*e(U*1.004)+.1*e(2.002*U))*t(-1.81*D)*(1-t(-350*D))});yield;let T=S(3.4,(D,U)=>{let V=U?.997:1.003;for(let G=0;G<D.length;G++){let ee=G/16e3,ce=ee*i*261.6256,re=ce*V+.22*e(4.2*ee+U);D[G]=(.39*e(ce)+.34*e(re)+.14*e(2*re)+.083*e(3*ce)+.048*e(4*re)+.031*e(5*ce))*(1-t(-12*ee))*t(-.23*ee)}},2);yield;let v=b(1.6,D=>{let U=i*65.4064*D+.13*(1-t(-210*D));return(.71*e(U)+.26*e(2*U)+(.21*e(3*U)+.14*e(4*U)+.08*e(6*U))*t(-8*D))*t(-1.5*D)}),x=b(.47,D=>.95*e(i*(53*D+1.16*(1-t(-64*D))))*t(-10*D)+.2*u()*t(-240*D)),M=b(.36,D=>{let U=t(-19*(D<.031?D%.011:D-.025));return .45*e(i*(178*D+.42*(1-t(-90*D))))*t(-23*D)+u()*(.41*U+.17*t(-9*D))}),C=0,P=b(.34,D=>{let U=u(),V=U-C;return C=U,(V*.51+.11*e(28700*D)+.09*e(36100*D))*t(-16*D)});yield;let z=b(.091,D=>(.28*u()+.62*e(8e3*D)+.43*e(4200*D))*t(-91*D)),F=b(.68,D=>{let U=e(911*D)+.41*e(2431*D)+.18*e(5170*D);return .47*u()*t(-9*D)+.58*e(296*D+2*e(74*D))*t(-8*D)+.21*U*t(-12*D)+u()*.32*t(-34*(D%.036))*t(-6*D)});return{rain:B,hiss:N,motor:R,key:k,pad:T,bass:v,kick:x,snap:M,hat:P,tap:z,impact:F}}let m=p(),g;function _(){if(!(g||c()))try{g=m.next().value,g||window.requestIdleCallback(_)}catch{m=p()}}window.requestIdleCallback&&window.AudioBuffer&&window.requestIdleCallback(_);function f(){let w=s;for(;!g;){let Fe=m.next();if(Fe.done&&!Fe.value)throw Error("Audio initialization failed");g=Fe.value}let{rain:S,hiss:b,motor:B,key:N,pad:R,bass:k,kick:T,snap:v,hat:x,tap:M,impact:C}=g;function P(Fe,De){return Fe.connect(De),Fe}function z(Fe,De=1){let Ie=P(w.createGain(),Fe);return Ie.gain.value=De,Ie}function F(Fe,De){if(!w.createStereoPanner)return Fe;let Ie=P(w.createStereoPanner(),Fe);return Ie.pan.value=De,Ie}function D(Fe,De,Ie,Ze=.7){let dt=P(w.createBiquadFilter(),Fe);return dt.type=De,dt.frequency.value=Ie,dt.Q.value=Ze,dt}function U(Fe,De,Ie,Ze=w.currentTime){Fe.setTargetAtTime(De,Ze,Ie)}function V(Fe,De,Ie=.1){U(Fe.gain,De,Ie)}let G=z(w.destination,0),ee=P(w.createDynamicsCompressor(),G);ee.threshold.value=-9,ee.ratio.value=5,ee.knee.value=8,ee.attack.value=.004,ee.release.value=.17;let ce=D(ee,"highpass",29),re=z(ce),J=z(ce,0),Q=z(ce,0),A=z(Q),O=z(Q),X=z(Q),q=z(ce,0);function W(Fe,De,Ie=0){let Ze=z(De,Ie),dt=P(w.createBufferSource(),Ze);return dt.buffer=Fe,dt.loop=!0,dt.start(0,Math.random()*Fe.duration),{amp:Ze,speed:dt.playbackRate}}function j(Fe,De,Ie,Ze,dt=1,Rt=0,an=.002,Ht=.07){let Jn=z(De,0),It=P(w.createBufferSource(),Jn);It.buffer=Fe,It.playbackRate.value=dt;let xn=Jn.gain,vn=Fe.duration/dt;return xn.setValueAtTime(0,Ie),xn.linearRampToValueAtTime(Ze,Ie+an),It.start(Ie),Rt&&Rt+Ht<vn&&(xn.setValueAtTime(Ze,Ie+Rt),xn.linearRampToValueAtTime(0,Ie+Rt+Ht),It.stop(Ie+Rt+Ht+.01)),It}W(S,J,1);let H=D(q,"peaking",155,1.5);H.gain.value=3;let se=D(H,"peaking",790,1.1);se.gain.value=4;let I=D(se,"lowpass",400,.92),oe=W(B,I),fe=D(F(q,.23),"bandpass",540,1.25),me=W(b,fe),ue=D(q,"lowpass",170),Pe=W(b,ue),_e=D(F(q,-.24),"bandpass",1800,8),L=W(b,_e),y=D(q,"bandpass",950,11),te=W(b,y),ne=D(q,"bandpass",720,1.9),ie=W(b,ne),he=D(re,"bandpass",1040,1.12),ye=F(q,-.55),Me=D(ye,"lowpass",680),Ae=W(B,Me),Xe=-1,ge=1/0,Ee=!1,Be=0,Ve=-1;function Le(Fe){let De=w.currentTime,Ie=De-Xe;if(Ie<.023||a!=="race"||r||c())return;Xe=De;let Ze=n((+Fe.speed||0)/185),dt=n(+Fe.rpm||0,850,8500),Rt=n(+Fe.throttle||0),an=n(+Fe.brake||0),Ht=dt/8500,Jn=n(+Fe.slip||0)*n(Ze*5);Ee!==!!Fe.rain&&(Ee=!!Fe.rain,V(J,Ee?.143:0,.3)),Be>.68&&Rt<.26&&Ht>.54&&De-Ve>.45&&(j(b,he,De,.16*Ht,.84,.053,.018,.19),Ve=De),Be=Rt;let It=.004*e(De*31)+.002*e(De*47)+.013*(1-Ze)*e(De*12);if(U(oe.speed,dt/3600*(1+It),.037),V(oe.amp,.097+Rt*.067+Ht*.039,.048),U(I.frequency,295+Ht*710+Rt*(470+Ht*1660),.065),U(fe.frequency,260+Ht*760,.09),V(me.amp,.039+Rt*.177+Ze*.068,.068),U(_e.frequency,860+Ht*1870,.17),V(L.amp,Ht*Rt*.21,.1),U(ue.frequency,90+280*Ze+(Ee?130:0),.145),V(Pe.amp,Ze*(Ee?.65:.56),.15),U(y.frequency,750+370*Ze+160*Jn+55*e(De*17)+20*e(De*31),.045),V(te.amp,Jn*(Ee?.54:.99),.052),V(ie.amp,(.32*Jn+.13*Ze*an)*(Ee?1.25:1),.058),Fe.rival==null||!Number.isFinite(Fe.rival))V(Ae.amp,0,.14),ge=1/0;else{let xn=Fe.rival,vn=Math.abs(xn),E=Ie<.3&&isFinite(ge)?n((xn-ge)/Ie,-27,27):0,Z=n(Ze+E*.0195),ae=n(1050+Z*13300,950,5e3)+Z*4%1*1920;U(Ae.speed,ae/3600*(1-Math.sign(xn)*E/320),.115),V(Ae.amp,.133/(1+(vn/14)**1.5),.075),ye.pan&&U(ye.pan,-.64/(1+vn/14),.09),U(Me.frequency,520+1450/(1+vn/10),.14),ge=xn}}let qe=15/94,ke=(Fe,De=60)=>2**((Fe-De)/12),ut=[[34,53,57,60,62],[36,55,60,62,64],[38,53,57,60,64],[33,55,57,60,64],[31,53,57,58,62],[33,55,57,60,64],[34,53,57,60,65],[33,55,58,61,64],[29,53,57,60,67],[36,52,55,60,62],[34,53,57,60,64],[38,53,57,60,62]],Y=[[0,1,2,3,4,5,6,7],[2,9,0,3,4,5,0,1],[8,9,11,3,0,1,2,2],[0,1,2,3,4,5,6,7]],be=[[[0,69,5],[6,72,2],[8,74,7]],[[2,76,3],[6,74,2],[8,72,4],[14,67,2]],[[0,69,8],[10,65,3],[14,69,2]],[[0,67,7],[10,64,3]],[[0,65,5],[6,69,2],[8,70,6]],[[0,72,3],[4,69,3],[8,67,4],[14,64,2]],[[0,65,5],[6,69,2],[8,72,7]],[[0,70,2],[3,69,4],[8,64,4],[14,67,2]],[[0,74,6],[8,77,3],[12,76,3]],[[0,72,6],[8,67,5]],[[0,69,6],[8,72,2],[11,69,2],[14,65,2]],[[0,64,8]],[[0,62,4],[6,65,2],[8,69,6]],[[2,67,4],[8,64,5]],[[0,65,6],[8,70,3],[12,69,3]],[[0,67,7],[10,72,4]]],de=F(O,.1),pe=F(Q,.62),Re=F(Q,-.62),we=P(w.createDelay(1),z(Re,.3));we.delayTime.value=qe*3;let Ge=P(w.createDelay(1),z(pe,.17));Ge.delayTime.value=qe*3,O.connect(we),we.connect(Ge);let vt=F(A,.29),Vt=F(X,-.25),at=F(A,-.08);function _n(Fe,De){let Ie=Fe%16,Ze=Math.floor(Fe/16)%32,dt=Ze>>3,Rt=ut[Y[dt][Ze%8]],an=dt===2,Ht=Ze<2||Ze===31;if(Ie===0)for(let It=1;It<5;It++)j(R,X,De+.02*It,.063,ke(Rt[It]),qe*14,.13,.62);if(Ie===0||!Ht&&!an&&(Ie===6||Ie===10||Ie===14)||an&&Ie===10){let It=Ie===14?12:Ie===6&&Ze%2?7:0;j(k,A,De,.162,ke(Rt[0]+It,36),qe*(Ie===0?4.5:Ie===14?1:2.6),.007,.095)}let Jn=be[dt===1?8+Ze%8:dt===2?8+(Ze+2)%8:Ze%8];for(let[It,xn,vn]of Jn)if(Ie===It&&(!an||vn>=5)){let E=an?Rt[3]+12:xn;j(N,de,De,.137+(vn>4?.043:0),ke(E),qe*vn,.008,.22),dt===3&&vn>4&&j(N,O,De+.017,.064,ke(E-12),qe*vn,.022,.22)}if(!Ht&&(Ie%4===2||Ze%4===3&&Ie===13)){let It=Rt[[2,3,1,4][Ie>>2]]+(Ie===6||Ie===14?12:0);j(N,Vt,De,.049,ke(It),.19,.009,.15)}Ht||((Ie===0||Ie===8||!an&&((Ze%2?Ie===7:Ie===10)||Ze%4===3&&Ie===14))&&j(T,A,De,an?.16:.26),(Ie===4||Ie===12)&&(!an||Ie===12)&&j(v,at,De,.19),(Ie%2===0||!an&&Ie===15&&Ze%2)&&(!an||Ie%4===2)&&j(x,vt,De+.013*(Ie%4===2),Ie%4===2?.062:.036,1+u()*.04,Ie===14?.18:.041,.001,.025))}let Fn=0,Fi=0,Oi;function Zn(){if(w.state!=="running"||r||c())return;let Fe=w.currentTime;for(Fi<Fe&&(Fi=Fe+.025);Fi<Fe+.24;)_n(Fn++,Fi),Fi+=qe}function Ur(Fe){if(r||c())return;let De=w.currentTime+.002;switch(Fe){case"tap":j(M,re,De,.138,1+.04*u());break;case"go":j(b,he,De,.32,.74,.16,.134,.29),j(T,re,De+.095,.29,.8),j(N,re,De+.113,.12,ke(62));break;case"tick":j(M,re,De,.17,.72),j(N,re,De,.255,ke(69),.085,.004,.082);break;case"start":j(N,re,De,.21,ke(81),.24,.004,.27),j(N,re,De,.154,ke(74),.2,.004,.27),j(T,re,De,.32);break;case"shift":j(C,re,De,.119,1.82,.05,.001,.07),j(b,he,De,.23,.91,.046,.016,.14);break;case"hit":j(C,re,De,.58,.87+.09*u()),j(C,re,De+.094,.2,1.21),j(T,re,De,.36,.7);break;case"win":case"loss":{let Ie=Fe==="win";j(T,re,De,.29,.8),j(b,he,De,.12,.72,.37,.21,.63),(Ie?[62,65,69,72,74,81]:[69,65,64,57]).forEach((Ze,dt)=>{j(N,re,De+dt*(Ie?.096:.155),.253,ke(Ze))});break}}}function ka(){let Fe=!r&&!c(),De=a==="story",Ie=a==="race",Ze=a==="pause";if(V(G,Fe?.9:0,.018),V(Q,Ze?.22:Ie?.31:De?.55:.97,.23),V(A,De?.26:Ie?1.4:.92,.19),V(O,De?.68:Ie?.48:1,.22),V(q,Ie?1:0,.065),V(J,Ie?Ee?.143:0:Ze?.039:De?.088:.066,.33),!Ie&&Xe>=0){ge=1/0,Xe=-1,Be=0,Ee=!1,U(oe.speed,.27,.07),V(oe.amp,.099);for(let dt of[Ae,me,L,Pe,te,ie])V(dt.amp,0,.06)}Fe&&!Oi&&(Zn(),Oi=setInterval(Zn,75)),!Fe&&Oi&&(clearInterval(Oi),Oi=0)}return{drive:Le,fx:Ur,update:ka}}function d(){if(!(l||c()))try{if(!s){let w=window.AudioContext||window.webkitAudioContext;if(!w){l=!0;return}s=new w({latencyHint:"interactive"})}s.state!=="running"&&s.resume().catch(()=>{}),o||(o=f(),o.update())}catch{l=!0}}window.Sound={unlock:d,mute(w){r=!!w,o&&o.update()},scene(w){a!==w&&(a=w,o&&o.update())},fx(w){o&&o.fx(w)},drive(w){o&&o.drive(w)}},document.addEventListener("visibilitychange",()=>{o&&(!c()&&!r&&d(),o.update())})})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Vo="174";var ku=0,Zc=1,zu=2;var Jc=1,Vu=2,ni=3,vi=0,hn=1,mn=2,bi=0,ms=1,ii=2,$c=3,Kc=4,Hu=5,qi=100,Gu=101,Wu=102,Xu=103,qu=104,Yu=200,Zu=201,Ju=202,$u=203,_o=204,xo=205,Ku=206,ju=207,Qu=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Ho=0,Go=1,Wo=2,gs=3,Xo=4,qo=5,Yo=6,Zo=7,jc=0,ad=1,od=2,wi=0,ld=1,cd=2,hd=3,ud=4,dd=5,fd=6,pd=7;var Qc=300,Ss=301,bs=302,Jo=303,$o=304,ma=306,Yi=1e3,jn=1001,lr=1002,Cn=1003,md=1004;var ga=1005;var Hn=1006,Ko=1007;var Ki=1008;var si=1009,eh=1010,th=1011,_r=1012,jo=1013,ji=1014,ri=1015,xr=1016,Qo=1017,el=1018,ws=1020,nh=35902,ih=1021,sh=1022,Pn=1023,rh=1024,ah=1025,ps=1026,_s=1027,oh=1028,tl=1029,lh=1030,nl=1031;var il=1033,_a=33776,xa=33777,va=33778,ya=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,_l=37814,xl=37815,vl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,wl=37821,Ma=36492,Tl=36494,El=36495,ch=36283,Al=36284,Cl=36285,Rl=36286;var Jr=2300,vo=2301,go=2302,kc=2400,zc=2401,Vc=2402;var gd=3200,_d=3201;var xd=0,vd=1,Ti="",Ft="srgb",xs="srgb-linear",$r="linear",ht="srgb";var fs=7680;var Hc=519,yd=512,Md=513,Sd=514,hh=515,bd=516,wd=517,Td=518,Ed=519,yo=35044;var uh="300 es",Qn=2e3,Kr=2001;var yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Mo=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ep(i,e){return(i%e+e)%e}function gc(i,e,t){return(1-t)*i+t*e}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],g=n[8],_=s[0],f=s[3],d=s[6],w=s[1],S=s[4],b=s[7],B=s[2],N=s[5],R=s[8];return r[0]=a*_+o*w+l*B,r[3]=a*f+o*S+l*N,r[6]=a*d+o*b+l*R,r[1]=c*_+h*w+u*B,r[4]=c*f+h*S+u*N,r[7]=c*d+h*b+u*R,r[2]=p*_+m*w+g*B,r[5]=p*f+m*S+g*N,r[8]=p*d+m*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*r,m=c*r-a*l,g=t*u+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_c.makeScale(e,t)),this}rotate(e){return this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_c=new Ye;function dh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=cr("canvas");return i.style.display="block",i}var gu={};function Qi(i){i in gu||(gu[i]=!0,console.warn(i))}function Cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Rd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Id(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _u=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?$r:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:_u,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:_u,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var nt=tp();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,So=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xs===void 0&&(Xs=cr("canvas")),Xs.width=e.width,Xs.height=e.height;let n=Xs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ip=0,cn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=Hn,a=Ki,o=Pn,l=si,c=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Xi(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yi:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yi:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Qc;cn.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],g=l[9],_=l[2],f=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(m+1)/2,B=(d+1)/2,N=(h+p)/4,R=(u+_)/4,k=(g+f)/4;return S>b&&S>B?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=N/n,r=R/n):b>B?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=N/s,r=k/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=R/r,s=k/r),this.set(n,s,r,t),this}let w=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(f-g)/w,this.y=(u-_)/w,this.z=(p-h)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends bo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==p||c!==m||h!==g){let f=1-o,d=l*p+c*m+h*g+u*_,w=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let B=Math.sqrt(S),N=Math.atan2(B,d*w);f=Math.sin(f*N)/B,o=Math.sin(o*N)/B}let b=o*w;if(l=l*f+p*b,c=c*f+m*b,h=h*f+g*b,u=u*f+_*b,f===1-o){let B=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=B,c*=B,h*=B,u*=B}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*p,e[t+1]=l*g+h*p+c*u-o*m,e[t+2]=c*g+h*m+o*p-l*u,e[t+3]=h*g-o*u-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"YXZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"ZXY":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"ZYX":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"YZX":this._x=p*h*u+c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u-p*m*g;break;case"XZY":this._x=p*h*u-c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new K,vu=new Mi,Zi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Ya.subVectors(this.max,Hr),qs.subVectors(e.a,Hr),Ys.subVectors(e.b,Hr),Zs.subVectors(e.c,Hr),ki.subVectors(Ys,qs),zi.subVectors(Zs,Ys),cs.subVectors(qs,Zs);let t=[0,-ki.z,ki.y,0,-zi.z,zi.y,0,-cs.z,cs.y,ki.z,0,-ki.x,zi.z,0,-zi.x,cs.z,0,-cs.x,-ki.y,ki.x,0,-zi.y,zi.x,0,-cs.y,cs.x,0];return!yc(t,qs,Ys,Zs,Ya)||(t=[1,0,0,0,1,0,0,0,1],!yc(t,qs,Ys,Zs,Ya))?!1:(Za.crossVectors(ki,zi),t=[Za.x,Za.y,Za.z],yc(t,qs,Ys,Zs,Ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new K,new K,new K,new K,new K,new K,new K,new K],Bn=new K,qa=new Zi,qs=new K,Ys=new K,Zs=new K,ki=new K,zi=new K,cs=new K,Hr=new K,Ya=new K,Za=new K,hs=new K;function yc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sp=new Zi,Gr=new K,Mc=new K,vs=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Mc)),this.expandByPoint(Gr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new K,Sc=new K,Ja=new K,Vi=new K,bc=new K,$a=new K,wc=new K,Qr=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=Vi.dot(this.direction),l=-Vi.dot(Ja),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,p,m,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,m=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sc).addScaledVector(Ja,p),m}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){bc.subVectors(t,e),$a.subVectors(n,e),wc.crossVectors(bc,$a);let a=this.direction.dot(wc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,e);let l=o*this.direction.dot($a.crossVectors(Vi,$a));if(l<0)return null;let c=o*this.direction.dot(bc.cross(Vi));if(c<0||l+c>a)return null;let h=-o*Vi.dot(wc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,p,m,g,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,p,m,g,_,f)}set(e,t,n,s,r,a,o,l,c,h,u,p,m,g,_,f){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=m,d[7]=g,d[11]=_,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,m=l*u,g=c*h,_=c*u;t[0]=p+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,m=l*u,g=c*h,_=c*u;t[0]=p-_*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=p*c+_,t[1]=l*u,t[5]=_*c+p,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-p*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=p-_*u}else if(e.order==="XZY"){let p=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+_,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=_*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rp,e,ap)}lookAt(e,t,n){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Hi.crossVectors(n,Sn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Hi.crossVectors(n,Sn)),Hi.normalize(),Ka.crossVectors(Sn,Hi),s[0]=Hi.x,s[4]=Ka.x,s[8]=Sn.x,s[1]=Hi.y,s[5]=Ka.y,s[9]=Sn.y,s[2]=Hi.z,s[6]=Ka.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],g=n[2],_=n[6],f=n[10],d=n[14],w=n[3],S=n[7],b=n[11],B=n[15],N=s[0],R=s[4],k=s[8],T=s[12],v=s[1],x=s[5],M=s[9],C=s[13],P=s[2],z=s[6],F=s[10],D=s[14],U=s[3],V=s[7],G=s[11],ee=s[15];return r[0]=a*N+o*v+l*P+c*U,r[4]=a*R+o*x+l*z+c*V,r[8]=a*k+o*M+l*F+c*G,r[12]=a*T+o*C+l*D+c*ee,r[1]=h*N+u*v+p*P+m*U,r[5]=h*R+u*x+p*z+m*V,r[9]=h*k+u*M+p*F+m*G,r[13]=h*T+u*C+p*D+m*ee,r[2]=g*N+_*v+f*P+d*U,r[6]=g*R+_*x+f*z+d*V,r[10]=g*k+_*M+f*F+d*G,r[14]=g*T+_*C+f*D+d*ee,r[3]=w*N+S*v+b*P+B*U,r[7]=w*R+S*x+b*z+B*V,r[11]=w*k+S*M+b*F+B*G,r[15]=w*T+S*C+b*D+B*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],m=e[14],g=e[3],_=e[7],f=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*m-n*l*m)+_*(+t*l*m-t*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+f*(+t*c*u-t*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],m=e[11],g=e[12],_=e[13],f=e[14],d=e[15],w=u*f*c-_*p*c+_*l*m-o*f*m-u*l*d+o*p*d,S=g*p*c-h*f*c-g*l*m+a*f*m+h*l*d-a*p*d,b=h*_*c-g*u*c+g*o*m-a*_*m-h*o*d+a*u*d,B=g*u*l-h*_*l-g*o*p+a*_*p+h*o*f-a*u*f,N=t*w+n*S+s*b+r*B;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/N;return e[0]=w*R,e[1]=(_*p*r-u*f*r-_*s*m+n*f*m+u*s*d-n*p*d)*R,e[2]=(o*f*r-_*l*r+_*s*c-n*f*c-o*s*d+n*l*d)*R,e[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*m-n*l*m)*R,e[4]=S*R,e[5]=(h*f*r-g*p*r+g*s*m-t*f*m-h*s*d+t*p*d)*R,e[6]=(g*l*r-a*f*r-g*s*c+t*f*c+a*s*d-t*l*d)*R,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*m+t*l*m)*R,e[8]=b*R,e[9]=(g*u*r-h*_*r-g*n*m+t*_*m+h*n*d-t*u*d)*R,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*m-t*o*m)*R,e[12]=B*R,e[13]=(h*_*s-g*u*s+g*n*p-t*_*p-h*n*f+t*u*f)*R,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*f-t*o*f)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*p+t*o*p)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,p=r*c,m=r*h,g=r*u,_=a*h,f=a*u,d=o*u,w=l*c,S=l*h,b=l*u,B=n.x,N=n.y,R=n.z;return s[0]=(1-(_+d))*B,s[1]=(m+b)*B,s[2]=(g-S)*B,s[3]=0,s[4]=(m-b)*N,s[5]=(1-(p+d))*N,s[6]=(f+w)*N,s[7]=0,s[8]=(g+S)*R,s[9]=(f-w)*R,s[10]=(1-(p+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),o=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],kn.copy(this);let c=1/r,h=1/a,u=1/o;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Qn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,g;if(o===Qn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Kr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),p=(t+e)*c,m=(n+s)*h,g,_;if(o===Qn)g=(a+r)*u,_=-2*u;else if(o===Kr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new K,kn=new Mt,rp=new K(0,0,0),ap=new K(1,1,1),Hi=new K,Ka=new K,Sn=new K,yu=new Mt,Mu=new Mi,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,Su=new K,$s=new Mi,pi=new Mt,ja=new K,Wr=new K,lp=new K,cp=new Mi,bu=new K(1,0,0),wu=new K(0,1,0),Tu=new K(0,0,1),Eu={type:"added"},hp={type:"removed"},Ks={type:"childadded",child:null},Tc={type:"childremoved",child:null},Xt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new ti,n=new Mi,s=new K(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ye}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Tu,e)}translateOnAxis(e,t){return Su.copy(e).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Tu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ja.copy(e):ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Wr,ja,this.up):pi.lookAt(ja,Wr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(pi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new K(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new K,mi=new K,Ec=new K,gi=new K,js=new K,Qs=new K,Au=new K,Ac=new K,Cc=new K,Rc=new K,Ic=new bt,Pc=new bt,Lc=new bt,_i=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),mi.subVectors(n,t),Ec.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(mi),l=zn.dot(Ec),c=mi.dot(mi),h=mi.dot(Ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),mi.subVectors(e,t),zn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),zn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;js.subVectors(s,n),Qs.subVectors(r,n),Ac.subVectors(e,n);let l=js.dot(Ac),c=Qs.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Cc.subVectors(e,s);let h=js.dot(Cc),u=Qs.dot(Cc);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(js,a);Rc.subVectors(e,r);let m=js.dot(Rc),g=Qs.dot(Rc);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qs,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Au.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Au,o);let d=1/(f+_+p);return a=_*d,o=p*d,t.copy(n).addScaledVector(js,a).addScaledVector(Qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ep(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dc(a,r,e+1/3),this.g=Dc(a,r,e),this.b=Dc(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return nt.fromWorkingColorSpace(en.copy(this),e),Math.round(je(en.r*255,0,255))*65536+Math.round(je(en.g*255,0,255))*256+Math.round(je(en.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ft){nt.fromWorkingColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Qa);let n=gc(Gi.h,Qa.h,t),s=gc(Gi.s,Qa.s,t),r=gc(Gi.l,Qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Qe;Qe.NAMES=Pd;var up=0,Si=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=ms,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=xo,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new K,eo=new $e,dp=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yo,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yo&&(e.usage=this.usage),e}};var ta=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var na=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=0,An=new Mt,Uc=new Xt,er=new K,bn=new Zi,Xr=new Zi,Wt=new K,Jt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dh(e)?na:ta)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(bn.min,Xr.min),bn.expandByPoint(Wt),Wt.addVectors(bn.max,Xr.max),bn.expandByPoint(Wt)):(bn.expandByPoint(Xr.min),bn.expandByPoint(Xr.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),Wt.add(er)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new K,l[k]=new K;let c=new K,h=new K,u=new K,p=new $e,m=new $e,g=new $e,_=new K,f=new K;function d(k,T,v){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,v),p.fromBufferAttribute(r,k),m.fromBufferAttribute(r,T),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),m.sub(p),g.sub(p);let x=1/(m.x*g.y-g.x*m.y);isFinite(x)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(x),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(x),o[k].add(_),o[T].add(_),o[v].add(_),l[k].add(f),l[T].add(f),l[v].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,T=w.length;k<T;++k){let v=w[k],x=v.start,M=v.count;for(let C=x,P=x+M;C<P;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new K,b=new K,B=new K,N=new K;function R(k){B.fromBufferAttribute(s,k),N.copy(B);let T=o[k];S.copy(T),S.sub(B.multiplyScalar(B.dot(T))).normalize(),b.crossVectors(N,T);let x=b.dot(l[k])<0?-1:1;a.setXYZW(k,S.x,S.y,S.z,x)}for(let k=0,T=w.length;k<T;++k){let v=w[k],x=v.start,M=v.count;for(let C=x,P=x+M;C<P;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,u=new K;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),_=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let d=0;d<h;d++)p[g++]=c[m++]}return new Ot(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],m=e(p,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Mt,us=new Qr,to=new vs,Ru=new K,no=new K,io=new K,so=new K,Nc=new K,ro=new K,Iu=new K,ao=new K,Et=class extends Xt{constructor(e=new Jt,t=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Nc.fromBufferAttribute(u,e),a?ro.addScaledVector(Nc,h):ro.addScaledVector(Nc.sub(t),h))}t.add(ro)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(to.containsPoint(us.origin)===!1&&(us.intersectSphere(to,Ru)===null||us.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Cu.copy(r).invert(),us.copy(e.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let f=p[g],d=a[f.materialIndex],w=Math.max(f.start,m.start),S=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=w,B=S;b<B;b+=3){let N=o.getX(b),R=o.getX(b+1),k=o.getX(b+2);s=oo(this,d,e,n,c,h,u,N,R,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,d=_;f<d;f+=3){let w=o.getX(f),S=o.getX(f+1),b=o.getX(f+2);s=oo(this,a,e,n,c,h,u,w,S,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let f=p[g],d=a[f.materialIndex],w=Math.max(f.start,m.start),S=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let b=w,B=S;b<B;b+=3){let N=b,R=b+1,k=b+2;s=oo(this,d,e,n,c,h,u,N,R,k),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,d=_;f<d;f+=3){let w=f,S=f+1,b=f+2;s=oo(this,a,e,n,c,h,u,w,S,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function pp(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);let h=pp(i,e,t,n,no,io,so,Iu);if(h){let u=new K;_i.getBarycoord(Iu,no,io,so,u),s&&(h.uv=_i.getInterpolatedAttribute(s,o,l,c,u,new $e)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,l,c,u,new $e)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,l,c,u,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new K,materialIndex:0};_i.getNormal(no,io,so,p.normal),h.face=p,h.barycoord=u}return h}var ur=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(u,2));function g(_,f,d,w,S,b,B,N,R,k,T){let v=b/R,x=B/k,M=b/2,C=B/2,P=N/2,z=R+1,F=k+1,D=0,U=0,V=new K;for(let G=0;G<F;G++){let ee=G*x-C;for(let ce=0;ce<z;ce++){let re=ce*v-M;V[_]=re*w,V[f]=ee*S,V[d]=P,c.push(V.x,V.y,V.z),V[_]=0,V[f]=0,V[d]=N>0?1:-1,h.push(V.x,V.y,V.z),u.push(ce/R),u.push(1-G/k),D+=1}}for(let G=0;G<k;G++)for(let ee=0;ee<R;ee++){let ce=p+ee+z*G,re=p+ee+z*(G+1),J=p+(ee+1)+z*(G+1),Q=p+(ee+1)+z*G;l.push(ce,re,Q),l.push(re,J,Q),U+=6}o.addGroup(m,U,T),m+=U,p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Ts(i[t]);for(let s in n)e[s]=n[s]}return e}function mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Il={clone:Ts,merge:nn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ia=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new K,Pu=new $e,Lu=new $e,Zt=class extends ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Lu),t.subVectors(Lu,Pu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tr=-90,nr=1,To=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new Zt(tr,nr,e,t);r.layers=this.layers,this.add(r);let a=new Zt(tr,nr,e,t);a.layers=this.layers,this.add(a);let o=new Zt(tr,nr,e,t);o.layers=this.layers,this.add(o);let l=new Zt(tr,nr,e,t);l.layers=this.layers,this.add(l);let c=new Zt(tr,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sa=class extends cn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ss,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eo=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ur(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:bi});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Hn),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),d=this._getHandJoint(c,_);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ra=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yo,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new K,aa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fr=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,qr=new K,sr=new K,rr=new K,ar=new $e,Yr=new $e,Ld=new Mt,lo=new K,Zr=new K,co=new K,Du=new $e,Fc=new $e,Uu=new $e,oa=class extends Xt{constructor(e=new fr){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new Jt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ao(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new aa(n,3,0,!1)),ir.setAttribute("uv",new aa(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new $e(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ho(lo.set(-.5,-.5,0),rr,a,sr,s,r),ho(Zr.set(.5,-.5,0),rr,a,sr,s,r),ho(co.set(.5,.5,0),rr,a,sr,s,r),Du.set(0,0),Fc.set(1,0),Uu.set(1,1);let o=e.ray.intersectTriangle(lo,Zr,co,!1,qr);if(o===null&&(ho(Zr.set(-.5,.5,0),rr,a,sr,s,r),Fc.set(0,1),o=e.ray.intersectTriangle(lo,co,Zr,!1,qr),o===null))return;let l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:_i.getInterpolation(qr,lo,Zr,co,Du,Fc,Uu,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ho(i,e,t,n,s,r){ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*ar.x-s*ar.y,Yr.y=s*ar.x+r*ar.y):Yr.copy(ar),i.copy(e),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Ld)}var Oc=new K,vp=new K,yp=new Ye,$n=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oc.subVectors(n,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Oc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yp.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new vs,uo=new K,pr=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],m=s[8],g=s[9],_=s[10],f=s[11],d=s[12],w=s[13],S=s[14],b=s[15];if(n[0].setComponents(l-r,p-c,f-m,b-d).normalize(),n[1].setComponents(l+r,p+c,f+m,b+d).normalize(),n[2].setComponents(l+a,p+h,f+g,b+w).normalize(),n[3].setComponents(l-a,p-h,f-g,b-w).normalize(),n[4].setComponents(l-o,p-u,f-_,b-S).normalize(),t===Qn)n[5].setComponents(l+o,p+u,f+_,b+S).normalize();else if(t===Kr)n[5].setComponents(o,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(uo.x=s.normal.x>0?e.max.x:e.min.x,uo.y=s.normal.y>0?e.max.y:e.min.y,uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Co=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new Mt,Gc=new Qr,fo=new vs,po=new K,la=class extends Xt{constructor(e=new Jt,t=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;Nu.copy(s).invert(),Gc.copy(e.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=p,_=m;g<_;g++){let f=c.getX(g);po.fromBufferAttribute(u,f),Fu(po,f,l,s,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=p,_=m;g<_;g++)po.fromBufferAttribute(u,g),Fu(po,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fu(i,e,t,n,s,r,a){let o=Gc.distanceSqToPoint(i);if(o<t){let l=new K;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ys=class extends cn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ca=class extends cn{constructor(e,t,n,s,r,a,o,l,c,h=ps){if(h!==ps&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ps&&(n=ji),n===void 0&&h===_s&&(n=ws),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Cn,this.minFilter=l!==void 0?l:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Rn=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,p=t/l,m=[],g=[],_=[],f=[];for(let d=0;d<h;d++){let w=d*p-a;for(let S=0;S<c;S++){let b=S*u-r;g.push(b,-w,0),_.push(0,0,1),f.push(S/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let S=w+c*d,b=w+c*(d+1),B=w+1+c*(d+1),N=w+1+c*d;m.push(S,b,N),m.push(b,B,N)}this.setIndex(m),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ro=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Io=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Po=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:r=e,o=2*t-n;break;case Vc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:a=e,l=2*n-t;break;case Vc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),_=g*g,f=_*g,d=-p*f+2*p*_-p*g,w=(1+p)*f+(-1.5-2*p)*_+(-.5+p)*g+1,S=(-1-m)*f+(1.5+m)*_+.5*g,b=m*f-m*_;for(let B=0;B!==o;++B)r[B]=d*a[h+B]+w*a[c+B]+S*a[l+B]+b*a[u+B];return r}},Lo=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Do=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Jr:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return go}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,p=u-n,m=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[p+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=vo;var Ji=class extends In{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Jr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends In{};Uo.prototype.ValueTypeName="color";var No=class extends In{};No.prototype.ValueTypeName="number";var Fo=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends In{InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends In{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Jr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends In{};Oo.prototype.ValueTypeName="vector";var Wc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Dd=new Bo,mr=class{constructor(e){this.manager=e!==void 0?e:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ko=class extends mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=cr("img");function l(){h(),Wc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ua=class extends mr{constructor(e){super(e)}load(e,t,n,s){let r=new cn,a=new ko(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},da=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fa=class extends da{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bc=new Mt,Ou=new K,Bu=new K,Xc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),Bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bu),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pa=class extends ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends Xc{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zo=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var ph="\\[\\]\\.:\\/",Sp=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",bp="[^"+ph.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",mh),Tp=/(WCOD+)?/.source.replace("WCOD",bp),Ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Cp=new RegExp("^"+wp+Tp+Ep+Ap+"$"),Rp=["material","materials","bones","map"],Yc=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Yc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gx=new Float32Array(1);function gh(i,e,t,n){let s=Ip(n);switch(t){case ih:return i*e;case rh:return i*e;case ah:return i*e*2;case oh:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case lh:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case sh:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case ol:return Math.max(i,16)*Math.max(e,8)/4;case sl:case al:return Math.max(i,8)*Math.max(e,8)/2;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Tl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ch:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(i){switch(i){case si:case eh:return{byteLength:1,components:1};case _r:case th:case xr:return{byteLength:2,components:1};case Qo:case el:return{byteLength:2,components:4};case ji:case jo:case ri:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<u.length;m++){let g=u[p],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let m=0,g=u.length;m<g;m++){let _=u[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,tg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Up,alphamap_pars_fragment:Np,alphatest_fragment:Fp,alphatest_pars_fragment:Op,aomap_fragment:Bp,aomap_pars_fragment:kp,batching_pars_vertex:zp,batching_vertex:Vp,begin_vertex:Hp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:$p,color_fragment:Kp,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:wm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:_m,fog_pars_fragment:xm,gradientmap_pars_fragment:vm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Cm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Im,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Om,map_fragment:Bm,map_pars_fragment:km,map_particle_fragment:zm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:$m,normal_pars_fragment:Km,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:_0,skinning_pars_vertex:x0,skinning_vertex:v0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:k0,distanceRGBA_frag:z0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:j0,meshphong_vert:Q0,meshphong_frag:eg,meshphysical_vert:tg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Se={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ai={basic:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:nn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:nn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:nn([Se.points,Se.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:nn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:nn([Se.common,Se.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:nn([Se.sprite,Se.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:nn([Se.common,Se.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:nn([Se.lights,Se.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ai.physical={uniforms:nn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Pl={r:0,b:0,g:0},Es=new ti,ug=new Mt;function dg(i,e,t,n,s,r,a){let o=new Qe(0),l=r===!0?0:1,c,h,u=null,p=0,m=null;function g(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?t:e).get(b)),b}function _(S){let b=!1,B=g(S);B===null?d(o,l):B&&B.isColor&&(d(B,1),b=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(S,b){let B=g(b);B&&(B.isCubeTexture||B.mapping===ma)?(h===void 0&&(h=new Et(new ur(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ts(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,R,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(b.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=B,h.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(Es)),h.material.toneMapped=nt.getTransfer(B.colorSpace)!==ht,(u!==B||p!==B.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=B,p=B.version,m=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new Et(new Rn(2,2),new qt({name:"BackgroundMaterial",uniforms:Ts(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(B.colorSpace)!==ht,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||p!==B.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=B,p=B.version,m=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,b){S.getRGB(Pl,fh(i)),n.buffers.color.setClear(Pl.r,Pl.g,Pl.b,b,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:_,addToRenderList:f,dispose:w}}function fg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(v,x,M,C,P){let z=!1,F=u(C,M,x);r!==F&&(r=F,c(r.object)),z=m(v,C,M,P),z&&g(v,C,M,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,b(v,x,M,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,x,M){let C=M.wireframe===!0,P=n[v.id];P===void 0&&(P={},n[v.id]=P);let z=P[x.id];z===void 0&&(z={},P[x.id]=z);let F=z[C];return F===void 0&&(F=p(l()),z[C]=F),F}function p(v){let x=[],M=[],C=[];for(let P=0;P<t;P++)x[P]=0,M[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:M,attributeDivisors:C,object:v,attributes:{},index:null}}function m(v,x,M,C){let P=r.attributes,z=x.attributes,F=0,D=M.getAttributes();for(let U in D)if(D[U].location>=0){let G=P[U],ee=z[U];if(ee===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),G===void 0||G.attribute!==ee||ee&&G.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function g(v,x,M,C){let P={},z=x.attributes,F=0,D=M.getAttributes();for(let U in D)if(D[U].location>=0){let G=z[U];G===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(G=v.instanceColor));let ee={};ee.attribute=G,G&&G.data&&(ee.data=G.data),P[U]=ee,F++}r.attributes=P,r.attributesNum=F,r.index=C}function _(){let v=r.newAttributes;for(let x=0,M=v.length;x<M;x++)v[x]=0}function f(v){d(v,0)}function d(v,x){let M=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;M[v]=1,C[v]===0&&(i.enableVertexAttribArray(v),C[v]=1),P[v]!==x&&(i.vertexAttribDivisor(v,x),P[v]=x)}function w(){let v=r.newAttributes,x=r.enabledAttributes;for(let M=0,C=x.length;M<C;M++)x[M]!==v[M]&&(i.disableVertexAttribArray(M),x[M]=0)}function S(v,x,M,C,P,z,F){F===!0?i.vertexAttribIPointer(v,x,M,P,z):i.vertexAttribPointer(v,x,M,C,P,z)}function b(v,x,M,C){_();let P=C.attributes,z=M.getAttributes(),F=x.defaultAttributeValues;for(let D in z){let U=z[D];if(U.location>=0){let V=P[D];if(V===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),V!==void 0){let G=V.normalized,ee=V.itemSize,ce=e.get(V);if(ce===void 0)continue;let re=ce.buffer,J=ce.type,Q=ce.bytesPerElement,A=J===i.INT||J===i.UNSIGNED_INT||V.gpuType===jo;if(V.isInterleavedBufferAttribute){let O=V.data,X=O.stride,q=V.offset;if(O.isInstancedInterleavedBuffer){for(let W=0;W<U.locationSize;W++)d(U.location+W,O.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let W=0;W<U.locationSize;W++)f(U.location+W);i.bindBuffer(i.ARRAY_BUFFER,re);for(let W=0;W<U.locationSize;W++)S(U.location+W,ee/U.locationSize,J,G,X*Q,(q+ee/U.locationSize*W)*Q,A)}else{if(V.isInstancedBufferAttribute){for(let O=0;O<U.locationSize;O++)d(U.location+O,V.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let O=0;O<U.locationSize;O++)f(U.location+O);i.bindBuffer(i.ARRAY_BUFFER,re);for(let O=0;O<U.locationSize;O++)S(U.location+O,ee/U.locationSize,J,G,ee*Q,ee/U.locationSize*O*Q,A)}}else if(F!==void 0){let G=F[D];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}w()}function B(){k();for(let v in n){let x=n[v];for(let M in x){let C=x[M];for(let P in C)h(C[P].object),delete C[P];delete x[M]}delete n[v]}}function N(v){if(n[v.id]===void 0)return;let x=n[v.id];for(let M in x){let C=x[M];for(let P in C)h(C[P].object),delete C[P];delete x[M]}delete n[v.id]}function R(v){for(let x in n){let M=n[x];if(M[v.id]===void 0)continue;let C=M[v.id];for(let P in C)h(C[P].object),delete C[P];delete M[v.id]}}function k(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:N,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:f,disableUnusedAttributes:w}}function pg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function l(c,h,u,p){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let k=R===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ri&&!k)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=g>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:B,maxSamples:N}}function gg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new $n,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!f)r?h(null):c();else{let w=r?0:n,S=w*4,b=d.clippingState||null;l.value=b,b=h(g,p,S,m);for(let B=0;B!==S;++B)b[B]=t[B];d.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,m,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let d=m+_*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<d)&&(f=new Float32Array(d));for(let S=0,b=m;S!==_;++S,b+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function _g(i){let e=new WeakMap;function t(a,o){return o===Jo?a.mapping=Ss:o===$o&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Jo||o===$o)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Eo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var yr=4,Ud=[.125,.215,.35,.446,.526,.582],Rs=20,_h=new pa,Nd=new Qe,xh=null,vh=0,yh=0,Mh=!1,Cs=(1+Math.sqrt(5))/2,vr=1/Cs,Fd=[new K(-Cs,vr,0),new K(Cs,vr,0),new K(-vr,0,Cs),new K(vr,0,Cs),new K(0,Cs,-vr),new K(0,Cs,vr),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],xg=new K,Ul=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=xg}=r;xh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xh,vh,yh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,Ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:xr,format:Pn,colorSpace:xs,depthBuffer:!1},s=Od(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=yg(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,s,r){let l=new Zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(Nd),u.toneMapping=wi,u.autoClear=!1;let g=new Gn({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),_=new Et(new ur,g),f=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,f=!0):(g.color.copy(Nd),f=!0);for(let w=0;w<6;w++){let S=w%3;S===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):S===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let b=this._cubeSize;Ll(s,S*b,w>2?b:0,b,b),u.setRenderTarget(s),f&&u.render(_,l),u.render(e,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=m,u.autoClear=p,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ll(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,_h)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fd[(s-r-1)%Fd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Rs-1),_=r/g,f=isFinite(r)?1+Math.floor(h*_):Rs;f>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Rs}`);let d=[],w=0;for(let R=0;R<Rs;++R){let k=R/_,T=Math.exp(-k*k/2);d.push(T),R===0?w+=T:R<f&&(w+=2*T)}for(let R=0;R<d.length;R++)d[R]=d[R]/w;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;let b=this._sizeLods[s],B=3*b*(s>S-yr?s-S+yr:0),N=4*(this._cubeSize-b);Ll(t,B,N,3*b,2*b),l.setRenderTarget(t),l.render(u,_h)}};function vg(i){let e=[],t=[],n=[],s=i,r=i-yr+1+Ud.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-yr?l=Ud[a-i+yr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,f=2,d=1,w=new Float32Array(_*g*m),S=new Float32Array(f*g*m),b=new Float32Array(d*g*m);for(let N=0;N<m;N++){let R=N%3*2/3-1,k=N>2?0:-1,T=[R,k,0,R+2/3,k,0,R+2/3,k+1,0,R,k,0,R+2/3,k+1,0,R,k+1,0];w.set(T,_*g*N),S.set(p,f*g*N);let v=[N,N,N,N,N,N];b.set(v,d*g*N)}let B=new Jt;B.setAttribute("position",new Ot(w,_)),B.setAttribute("uv",new Ot(S,f)),B.setAttribute("faceIndex",new Ot(b,d)),e.push(B),s>yr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Od(i,e,t){let n=new ei(i,e,t);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ll(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yg(i,e,t){let n=new Float32Array(Rs),s=new K(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Bd(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function kd(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Mg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Jo||l===$o,h=l===Ss||l===bs;if(c||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Ul(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Ul(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Sg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,e,t,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER)}function c(u){let p=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let w=m.array;_=m.version;for(let S=0,b=w.length;S<b;S+=3){let B=w[S+0],N=w[S+1],R=w[S+2];p.push(B,N,N,R,R,B)}}else if(g!==void 0){let w=g.array;_=g.version;for(let S=0,b=w.length/3-1;S<b;S+=3){let B=S+0,N=S+1,R=S+2;p.push(B,N,N,R,R,B)}}else return;let f=new(dh(p)?na:ta)(p,1);f.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,f)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wg(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),t.update(m,n,1)}function c(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*a,g),t.update(m,n,g))}function h(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let f=0;for(let d=0;d<g;d++)f+=m[d];t.update(f,n,1)}function u(p,m,g,_){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p.length;d++)c(p[d]/a,m[d],_[d]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=m[w]*_[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Eg(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let b=o.attributes.position.count*S,B=1;b>e.maxTextureSize&&(B=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let N=new Float32Array(b*B*4*u),R=new jr(N,b,B,u);R.type=ri,R.needsUpdate=!0;let k=S*4;for(let v=0;v<u;v++){let x=f[v],M=d[v],C=w[v],P=b*B*4*v;for(let z=0;z<x.count;z++){let F=z*k;m===!0&&(s.fromBufferAttribute(x,z),N[P+F+0]=s.x,N[P+F+1]=s.y,N[P+F+2]=s.z,N[P+F+3]=0),g===!0&&(s.fromBufferAttribute(M,z),N[P+F+4]=s.x,N[P+F+5]=s.y,N[P+F+6]=s.z,N[P+F+7]=0),_===!0&&(s.fromBufferAttribute(C,z),N[P+F+8]=s.x,N[P+F+9]=s.y,N[P+F+10]=s.z,N[P+F+11]=C.itemSize===4?s.w:1)}}p={count:u,texture:R,size:new $e(b,B)},n.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Ag(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var rf=new cn,zd=new ca(1,1),af=new jr,of=new wo,lf=new sa,Vd=[],Hd=[],Gd=new Float32Array(16),Wd=new Float32Array(9),Xd=new Float32Array(4);function Sr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),kt(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),kt(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Gd.set(n),i.uniformMatrix4fv(this.addr,!1,Gd),kt(t,n)}}function Ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(zd.compareFunction=hh,r=zd):r=rf,t.setTexture2D(e||r,s)}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||of,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||lf,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||af,s)}function Yg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Ig;case 35666:return Pg;case 35674:return Lg;case 35675:return Dg;case 35676:return Ug;case 5124:case 35670:return Ng;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return zg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Zg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){let t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){let t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kg(i,e){let t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function jg(i,e){let t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Qg(i,e){let t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e_(i,e){let t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t_(i,e){i.uniform1iv(this.addr,e)}function n_(i,e){i.uniform2iv(this.addr,e)}function i_(i,e){i.uniform3iv(this.addr,e)}function s_(i,e){i.uniform4iv(this.addr,e)}function r_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function o_(i,e){i.uniform3uiv(this.addr,e)}function l_(i,e){i.uniform4uiv(this.addr,e)}function c_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||rf,r[a])}function h_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||of,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||lf,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=Fl(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||af,r[a])}function f_(i){switch(i){case 5126:return Zg;case 35664:return Jg;case 35665:return $g;case 35666:return Kg;case 35674:return jg;case 35675:return Qg;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yg(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function qd(i,e){i.seq.push(e),i.map[e.id]=e}function p_(i,e,t){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qd(t,c===void 0?new bh(o,i,e):new wh(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Th(o),qd(t,u)),t=u}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);p_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m_=37297,g_=0;function __(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zd=new Ye;function x_(i){nt._getMatrix(Zd,nt.workingColorSpace,i);let e=`mat3( ${Zd.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+__(i.getShaderSource(e),a)}else return s}function v_(i,e){let t=x_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y_(i,e){let t;switch(e){case ld:t="Linear";break;case cd:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case fd:t="AgX";break;case pd:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new K;function M_(){nt.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function b_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sa(i){return i!==""}function $d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(T_,A_)}var E_=new Map;function A_(i,e){let t=Je[e];if(t===void 0){let n=E_.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(C_,R_)}function R_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function I_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function P_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case bs:e="ENVMAP_TYPE_CUBE";break;case ma:e="ENVMAP_TYPE_CUBE_UV";break}return e}function L_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:e="ENVMAP_MODE_REFRACTION";break}return e}function D_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case ad:e="ENVMAP_BLENDING_MIX";break;case od:e="ENVMAP_BLENDING_ADD";break}return e}function U_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function N_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=I_(t),c=P_(t),h=L_(t),u=D_(t),p=U_(t),m=S_(t),g=b_(r),_=s.createProgram(),f,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sa).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sa).join(`
`),d.length>0&&(d+=`
`)):(f=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),d=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Je.tonemapping_pars_fragment:"",t.toneMapping!==wi?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Eh(a),a=$d(a,t),a=Kd(a,t),o=Eh(o),o=$d(o,t),o=Kd(o,t),a=jd(a),o=jd(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=w+f+a,b=w+d+o,B=Yd(s,s.VERTEX_SHADER,S),N=Yd(s,s.FRAGMENT_SHADER,b);s.attachShader(_,B),s.attachShader(_,N),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(x){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(_).trim(),C=s.getShaderInfoLog(B).trim(),P=s.getShaderInfoLog(N).trim(),z=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,B,N);else{let D=Jd(s,B,"vertex"),U=Jd(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+M+`
`+D+`
`+U)}else M!==""?console.warn("THREE.WebGLProgram: Program Info Log:",M):(C===""||P==="")&&(F=!1);F&&(x.diagnostics={runnable:z,programLog:M,vertexShader:{log:C,prefix:f},fragmentShader:{log:P,prefix:d}})}s.deleteShader(B),s.deleteShader(N),k=new Mr(s,_),T=w_(s,_)}let k;this.getUniforms=function(){return k===void 0&&R(this),k};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,m_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=N,this}var F_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}};function O_(i,e,t,n,s,r,a){let o=new ea,l=new Ah,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function f(T,v,x,M,C){let P=M.fog,z=C.geometry,F=T.isMeshStandardMaterial?M.environment:null,D=(T.isMeshStandardMaterial?t:e).get(T.envMap||F),U=D&&D.mapping===ma?D.image.height:null,V=g[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let G=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=G!==void 0?G.length:0,ce=0;z.morphAttributes.position!==void 0&&(ce=1),z.morphAttributes.normal!==void 0&&(ce=2),z.morphAttributes.color!==void 0&&(ce=3);let re,J,Q,A;if(V){let at=ai[V];re=at.vertexShader,J=at.fragmentShader}else re=T.vertexShader,J=T.fragmentShader,l.update(T),Q=l.getVertexShaderID(T),A=l.getFragmentShaderID(T);let O=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),q=C.isInstancedMesh===!0,W=C.isBatchedMesh===!0,j=!!T.map,H=!!T.matcap,se=!!D,I=!!T.aoMap,oe=!!T.lightMap,fe=!!T.bumpMap,me=!!T.normalMap,ue=!!T.displacementMap,Pe=!!T.emissiveMap,_e=!!T.metalnessMap,L=!!T.roughnessMap,y=T.anisotropy>0,te=T.clearcoat>0,ne=T.dispersion>0,ie=T.iridescence>0,he=T.sheen>0,ye=T.transmission>0,Me=y&&!!T.anisotropyMap,Ae=te&&!!T.clearcoatMap,Xe=te&&!!T.clearcoatNormalMap,ge=te&&!!T.clearcoatRoughnessMap,Ee=ie&&!!T.iridescenceMap,Be=ie&&!!T.iridescenceThicknessMap,Ve=he&&!!T.sheenColorMap,Le=he&&!!T.sheenRoughnessMap,qe=!!T.specularMap,ke=!!T.specularColorMap,ut=!!T.specularIntensityMap,Y=ye&&!!T.transmissionMap,be=ye&&!!T.thicknessMap,de=!!T.gradientMap,pe=!!T.alphaMap,Re=T.alphaTest>0,we=!!T.alphaHash,Ge=!!T.extensions,vt=wi;T.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Vt={shaderID:V,shaderType:T.type,shaderName:T.name,vertexShader:re,fragmentShader:J,defines:T.defines,customVertexShaderID:Q,customFragmentShaderID:A,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:W,batchingColor:W&&C._colorsTexture!==null,instancing:q,instancingColor:q&&C.instanceColor!==null,instancingMorph:q&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xs,alphaToCoverage:!!T.alphaToCoverage,map:j,matcap:H,envMap:se,envMapMode:se&&D.mapping,envMapCubeUVHeight:U,aoMap:I,lightMap:oe,bumpMap:fe,normalMap:me,displacementMap:p&&ue,emissiveMap:Pe,normalMapObjectSpace:me&&T.normalMapType===vd,normalMapTangentSpace:me&&T.normalMapType===xd,metalnessMap:_e,roughnessMap:L,anisotropy:y,anisotropyMap:Me,clearcoat:te,clearcoatMap:Ae,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ge,dispersion:ne,iridescence:ie,iridescenceMap:Ee,iridescenceThicknessMap:Be,sheen:he,sheenColorMap:Ve,sheenRoughnessMap:Le,specularMap:qe,specularColorMap:ke,specularIntensityMap:ut,transmission:ye,transmissionMap:Y,thicknessMap:be,gradientMap:de,opaque:T.transparent===!1&&T.blending===ms&&T.alphaToCoverage===!1,alphaMap:pe,alphaTest:Re,alphaHash:we,combine:T.combine,mapUv:j&&_(T.map.channel),aoMapUv:I&&_(T.aoMap.channel),lightMapUv:oe&&_(T.lightMap.channel),bumpMapUv:fe&&_(T.bumpMap.channel),normalMapUv:me&&_(T.normalMap.channel),displacementMapUv:ue&&_(T.displacementMap.channel),emissiveMapUv:Pe&&_(T.emissiveMap.channel),metalnessMapUv:_e&&_(T.metalnessMap.channel),roughnessMapUv:L&&_(T.roughnessMap.channel),anisotropyMapUv:Me&&_(T.anisotropyMap.channel),clearcoatMapUv:Ae&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(T.sheenRoughnessMap.channel),specularMapUv:qe&&_(T.specularMap.channel),specularColorMapUv:ke&&_(T.specularColorMap.channel),specularIntensityMapUv:ut&&_(T.specularIntensityMap.channel),transmissionMapUv:Y&&_(T.transmissionMap.channel),thicknessMapUv:be&&_(T.thicknessMap.channel),alphaMapUv:pe&&_(T.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(me||y),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(j||pe),fog:!!P,useFog:T.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:X,skinning:C.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:j&&T.map.isVideoTexture===!0&&nt.getTransfer(T.map.colorSpace)===ht,decodeVideoTextureEmissive:Pe&&T.emissiveMap.isVideoTexture===!0&&nt.getTransfer(T.emissiveMap.colorSpace)===ht,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===mn,flipSided:T.side===hn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ge&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&T.extensions.multiDraw===!0||W)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function d(T){let v=[];if(T.shaderID?v.push(T.shaderID):(v.push(T.customVertexShaderID),v.push(T.customFragmentShaderID)),T.defines!==void 0)for(let x in T.defines)v.push(x),v.push(T.defines[x]);return T.isRawShaderMaterial===!1&&(w(v,T),S(v,T),v.push(i.outputColorSpace)),v.push(T.customProgramCacheKey),v.join()}function w(T,v){T.push(v.precision),T.push(v.outputColorSpace),T.push(v.envMapMode),T.push(v.envMapCubeUVHeight),T.push(v.mapUv),T.push(v.alphaMapUv),T.push(v.lightMapUv),T.push(v.aoMapUv),T.push(v.bumpMapUv),T.push(v.normalMapUv),T.push(v.displacementMapUv),T.push(v.emissiveMapUv),T.push(v.metalnessMapUv),T.push(v.roughnessMapUv),T.push(v.anisotropyMapUv),T.push(v.clearcoatMapUv),T.push(v.clearcoatNormalMapUv),T.push(v.clearcoatRoughnessMapUv),T.push(v.iridescenceMapUv),T.push(v.iridescenceThicknessMapUv),T.push(v.sheenColorMapUv),T.push(v.sheenRoughnessMapUv),T.push(v.specularMapUv),T.push(v.specularColorMapUv),T.push(v.specularIntensityMapUv),T.push(v.transmissionMapUv),T.push(v.thicknessMapUv),T.push(v.combine),T.push(v.fogExp2),T.push(v.sizeAttenuation),T.push(v.morphTargetsCount),T.push(v.morphAttributeCount),T.push(v.numDirLights),T.push(v.numPointLights),T.push(v.numSpotLights),T.push(v.numSpotLightMaps),T.push(v.numHemiLights),T.push(v.numRectAreaLights),T.push(v.numDirLightShadows),T.push(v.numPointLightShadows),T.push(v.numSpotLightShadows),T.push(v.numSpotLightShadowsWithMaps),T.push(v.numLightProbes),T.push(v.shadowMapType),T.push(v.toneMapping),T.push(v.numClippingPlanes),T.push(v.numClipIntersection),T.push(v.depthPacking)}function S(T,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),T.push(o.mask)}function b(T){let v=g[T.type],x;if(v){let M=ai[v];x=Il.clone(M.uniforms)}else x=T.uniforms;return x}function B(T,v){let x;for(let M=0,C=h.length;M<C;M++){let P=h[M];if(P.cacheKey===v){x=P,++x.usedTimes;break}}return x===void 0&&(x=new N_(i,v,T,r),h.push(x)),x}function N(T){if(--T.usedTimes===0){let v=h.indexOf(T);h[v]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function k(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:b,acquireProgram:B,releaseProgram:N,releaseShaderCache:R,programs:h,dispose:k}}function B_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,m,g,_,f){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:p,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},i[e]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=f),e++,d}function o(u,p,m,g,_,f){let d=a(u,p,m,g,_,f);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(u,p,m,g,_,f){let d=a(u,p,m,g,_,f);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,p){t.length>1&&t.sort(u||k_),n.length>1&&n.sort(p||ef),s.length>1&&s.sort(p||ef)}function h(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function z_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new tf,i.set(n,[a])):s>=r.length?(a=new tf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Qe};break;case"SpotLight":t={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function H_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var G_=0;function W_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function X_(i){let e=new V_,t=H_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new Mt,a=new Mt;function o(c){let h=0,u=0,p=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,g=0,_=0,f=0,d=0,w=0,S=0,b=0,B=0,N=0,R=0;c.sort(W_);for(let T=0,v=c.length;T<v;T++){let x=c[T],M=x.color,C=x.intensity,P=x.distance,z=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=M.r*C,u+=M.g*C,p+=M.b*C;else if(x.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(x.sh.coefficients[F],C);R++}else if(x.isDirectionalLight){let F=e.get(x);if(F.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let D=x.shadow,U=t.get(x);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=x.shadow.matrix,w++}n.directional[m]=F,m++}else if(x.isSpotLight){let F=e.get(x);F.position.setFromMatrixPosition(x.matrixWorld),F.color.copy(M).multiplyScalar(C),F.distance=P,F.coneCos=Math.cos(x.angle),F.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),F.decay=x.decay,n.spot[_]=F;let D=x.shadow;if(x.map&&(n.spotLightMap[B]=x.map,B++,D.updateMatrices(x),x.castShadow&&N++),n.spotLightMatrix[_]=D.matrix,x.castShadow){let U=t.get(x);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,n.spotShadow[_]=U,n.spotShadowMap[_]=z,b++}_++}else if(x.isRectAreaLight){let F=e.get(x);F.color.copy(M).multiplyScalar(C),F.halfWidth.set(x.width*.5,0,0),F.halfHeight.set(0,x.height*.5,0),n.rectArea[f]=F,f++}else if(x.isPointLight){let F=e.get(x);if(F.color.copy(x.color).multiplyScalar(x.intensity),F.distance=x.distance,F.decay=x.decay,x.castShadow){let D=x.shadow,U=t.get(x);U.shadowIntensity=D.intensity,U.shadowBias=D.bias,U.shadowNormalBias=D.normalBias,U.shadowRadius=D.radius,U.shadowMapSize=D.mapSize,U.shadowCameraNear=D.camera.near,U.shadowCameraFar=D.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=x.shadow.matrix,S++}n.point[g]=F,g++}else if(x.isHemisphereLight){let F=e.get(x);F.skyColor.copy(x.color).multiplyScalar(C),F.groundColor.copy(x.groundColor).multiplyScalar(C),n.hemi[d]=F,d++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let k=n.hash;(k.directionalLength!==m||k.pointLength!==g||k.spotLength!==_||k.rectAreaLength!==f||k.hemiLength!==d||k.numDirectionalShadows!==w||k.numPointShadows!==S||k.numSpotShadows!==b||k.numSpotMaps!==B||k.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+B-N,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=R,k.directionalLength=m,k.pointLength=g,k.spotLength=_,k.rectAreaLength=f,k.hemiLength=d,k.numDirectionalShadows=w,k.numPointShadows=S,k.numSpotShadows=b,k.numSpotMaps=B,k.numLightProbes=R,n.version=G_++)}function l(c,h){let u=0,p=0,m=0,g=0,_=0,f=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let S=c[d];if(S.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),u++}else if(S.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),m++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function nf(i){let e=new X_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function q_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nf(i),e.set(s,[o])):r>=a.length?(o=new nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(i,e,t){let n=new pr,s=new $e,r=new $e,a=new bt,o=new Ro({depthPacking:_d}),l=new Io,c={},h=t.maxTextureSize,u={[vi]:hn,[hn]:vi,[mn]:mn},p=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let d=this.type;this.render=function(N,R,k){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||N.length===0)return;let T=i.getRenderTarget(),v=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),M=i.state;M.setBlending(bi),M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);let C=d!==ni&&this.type===ni,P=d===ni&&this.type!==ni;for(let z=0,F=N.length;z<F;z++){let D=N[z],U=D.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();if(s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y)),U.map===null||C===!0||P===!0){let ee=this.type!==ni?{minFilter:Cn,magFilter:Cn}:{};U.map!==null&&U.map.dispose(),U.map=new ei(s.x,s.y,ee),U.map.texture.name=D.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let G=U.getViewportCount();for(let ee=0;ee<G;ee++){let ce=U.getViewport(ee);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),M.viewport(a),U.updateMatrices(D,ee),n=U.getFrustum(),b(R,k,U.camera,D,this.type)}U.isPointLightShadow!==!0&&this.type===ni&&w(U,k),U.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(T,v,x)};function w(N,R){let k=e.update(_);p.defines.VSM_SAMPLES!==N.blurSamples&&(p.defines.VSM_SAMPLES=N.blurSamples,m.defines.VSM_SAMPLES=N.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new ei(s.x,s.y)),p.uniforms.shadow_pass.value=N.map.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(R,null,k,p,_,null),m.uniforms.shadow_pass.value=N.mapPass.texture,m.uniforms.resolution.value=N.mapSize,m.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(R,null,k,m,_,null)}function S(N,R,k,T){let v=null,x=k.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(x!==void 0)v=x;else if(v=k.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let M=v.uuid,C=R.uuid,P=c[M];P===void 0&&(P={},c[M]=P);let z=P[C];z===void 0&&(z=v.clone(),P[C]=z,R.addEventListener("dispose",B)),v=z}if(v.visible=R.visible,v.wireframe=R.wireframe,T===ni?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,k.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let M=i.properties.get(v);M.light=k}return v}function b(N,R,k,T,v){if(N.visible===!1)return;if(N.layers.test(R.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&v===ni)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,N.matrixWorld);let C=e.update(N),P=N.material;if(Array.isArray(P)){let z=C.groups;for(let F=0,D=z.length;F<D;F++){let U=z[F],V=P[U.materialIndex];if(V&&V.visible){let G=S(N,V,T,v);N.onBeforeShadow(i,N,R,k,C,G,U),i.renderBufferDirect(k,null,C,G,N,U),N.onAfterShadow(i,N,R,k,C,G,U)}}}else if(P.visible){let z=S(N,P,T,v);N.onBeforeShadow(i,N,R,k,C,z,null),i.renderBufferDirect(k,null,C,z,N,null),N.onAfterShadow(i,N,R,k,C,z,null)}}let M=N.children;for(let C=0,P=M.length;C<P;C++)b(M[C],R,k,T,v)}function B(N){N.target.removeEventListener("dispose",B);for(let k in c){let T=c[k],v=N.target.uuid;v in T&&(T[v].dispose(),delete T[v])}}}var $_={[Ho]:Go,[Wo]:Yo,[Xo]:Zo,[gs]:qo,[Go]:Ho,[Yo]:Wo,[Zo]:Xo,[qo]:gs};function K_(i,e){function t(){let Y=!1,be=new bt,de=null,pe=new bt(0,0,0,0);return{setMask:function(Re){de!==Re&&!Y&&(i.colorMask(Re,Re,Re,Re),de=Re)},setLocked:function(Re){Y=Re},setClear:function(Re,we,Ge,vt,Vt){Vt===!0&&(Re*=vt,we*=vt,Ge*=vt),be.set(Re,we,Ge,vt),pe.equals(be)===!1&&(i.clearColor(Re,we,Ge,vt),pe.copy(be))},reset:function(){Y=!1,de=null,pe.set(-1,0,0,0)}}}function n(){let Y=!1,be=!1,de=null,pe=null,Re=null;return{setReversed:function(we){if(be!==we){let Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let vt=Re;Re=null,this.setClear(vt)}be=we},getReversed:function(){return be},setTest:function(we){we?O(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(we){de!==we&&!Y&&(i.depthMask(we),de=we)},setFunc:function(we){if(be&&(we=$_[we]),pe!==we){switch(we){case Ho:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=we}},setLocked:function(we){Y=we},setClear:function(we){Re!==we&&(be&&(we=1-we),i.clearDepth(we),Re=we)},reset:function(){Y=!1,de=null,pe=null,Re=null,be=!1}}}function s(){let Y=!1,be=null,de=null,pe=null,Re=null,we=null,Ge=null,vt=null,Vt=null;return{setTest:function(at){Y||(at?O(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(at){be!==at&&!Y&&(i.stencilMask(at),be=at)},setFunc:function(at,_n,Fn){(de!==at||pe!==_n||Re!==Fn)&&(i.stencilFunc(at,_n,Fn),de=at,pe=_n,Re=Fn)},setOp:function(at,_n,Fn){(we!==at||Ge!==_n||vt!==Fn)&&(i.stencilOp(at,_n,Fn),we=at,Ge=_n,vt=Fn)},setLocked:function(at){Y=at},setClear:function(at){Vt!==at&&(i.clearStencil(at),Vt=at)},reset:function(){Y=!1,be=null,de=null,pe=null,Re=null,we=null,Ge=null,vt=null,Vt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,m=[],g=null,_=!1,f=null,d=null,w=null,S=null,b=null,B=null,N=null,R=new Qe(0,0,0),k=0,T=!1,v=null,x=null,M=null,C=null,P=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,D=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=D>=1):U.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=D>=2);let V=null,G={},ee=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),re=new bt().fromArray(ee),J=new bt().fromArray(ce);function Q(Y,be,de,pe){let Re=new Uint8Array(4),we=i.createTexture();i.bindTexture(Y,we),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<de;Ge++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(be,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(be+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return we}let A={};A[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(gs),fe(!1),me(Zc),O(i.CULL_FACE),I(bi);function O(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function X(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function q(Y,be){return u[Y]!==be?(i.bindFramebuffer(Y,be),u[Y]=be,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=be),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=be),!0):!1}function W(Y,be){let de=m,pe=!1;if(Y){de=p.get(be),de===void 0&&(de=[],p.set(be,de));let Re=Y.textures;if(de.length!==Re.length||de[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Ge=Re.length;we<Ge;we++)de[we]=i.COLOR_ATTACHMENT0+we;de.length=Re.length,pe=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,pe=!0);pe&&i.drawBuffers(de)}function j(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}let H={[qi]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};H[Xu]=i.MIN,H[qu]=i.MAX;let se={[Yu]:i.ZERO,[Zu]:i.ONE,[Ju]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function I(Y,be,de,pe,Re,we,Ge,vt,Vt,at){if(Y===bi){_===!0&&(X(i.BLEND),_=!1);return}if(_===!1&&(O(i.BLEND),_=!0),Y!==Hu){if(Y!==f||at!==T){if((d!==qi||b!==qi)&&(i.blendEquation(i.FUNC_ADD),d=qi,b=qi),at)switch(Y){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ii:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}w=null,S=null,B=null,N=null,R.set(0,0,0),k=0,f=Y,T=at}return}Re=Re||be,we=we||de,Ge=Ge||pe,(be!==d||Re!==b)&&(i.blendEquationSeparate(H[be],H[Re]),d=be,b=Re),(de!==w||pe!==S||we!==B||Ge!==N)&&(i.blendFuncSeparate(se[de],se[pe],se[we],se[Ge]),w=de,S=pe,B=we,N=Ge),(vt.equals(R)===!1||Vt!==k)&&(i.blendColor(vt.r,vt.g,vt.b,Vt),R.copy(vt),k=Vt),f=Y,T=!1}function oe(Y,be){Y.side===mn?X(i.CULL_FACE):O(i.CULL_FACE);let de=Y.side===hn;be&&(de=!de),fe(de),Y.blending===ms&&Y.transparent===!1?I(bi):I(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let pe=Y.stencilWrite;o.setTest(pe),pe&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Pe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(Y){v!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),v=Y)}function me(Y){Y!==ku?(O(i.CULL_FACE),Y!==x&&(Y===Zc?i.cullFace(i.BACK):Y===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),x=Y}function ue(Y){Y!==M&&(F&&i.lineWidth(Y),M=Y)}function Pe(Y,be,de){Y?(O(i.POLYGON_OFFSET_FILL),(C!==be||P!==de)&&(i.polygonOffset(be,de),C=be,P=de)):X(i.POLYGON_OFFSET_FILL)}function _e(Y){Y?O(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=i.TEXTURE0+z-1),V!==Y&&(i.activeTexture(Y),V=Y)}function y(Y,be,de){de===void 0&&(V===null?de=i.TEXTURE0+z-1:de=V);let pe=G[de];pe===void 0&&(pe={type:void 0,texture:void 0},G[de]=pe),(pe.type!==Y||pe.texture!==be)&&(V!==de&&(i.activeTexture(de),V=de),i.bindTexture(Y,be||A[Y]),pe.type=Y,pe.texture=be)}function te(){let Y=G[V];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ye(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xe(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ee(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ve(Y){re.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),re.copy(Y))}function Le(Y){J.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),J.copy(Y))}function qe(Y,be){let de=c.get(be);de===void 0&&(de=new WeakMap,c.set(be,de));let pe=de.get(Y);pe===void 0&&(pe=i.getUniformBlockIndex(be,Y.name),de.set(Y,pe))}function ke(Y,be){let pe=c.get(be).get(Y);l.get(be)!==pe&&(i.uniformBlockBinding(be,pe,Y.__bindingPointIndex),l.set(be,pe))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,G={},u={},p=new WeakMap,m=[],g=null,_=!1,f=null,d=null,w=null,S=null,b=null,B=null,N=null,R=new Qe(0,0,0),k=0,T=!1,v=null,x=null,M=null,C=null,P=null,re.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:X,bindFramebuffer:q,drawBuffers:W,useProgram:j,setBlending:I,setMaterial:oe,setFlipSided:fe,setCullFace:me,setLineWidth:ue,setPolygonOffset:Pe,setScissorTest:_e,activeTexture:L,bindTexture:y,unbindTexture:te,compressedTexImage2D:ne,compressedTexImage3D:ie,texImage2D:Ee,texImage3D:Be,updateUBOMapping:qe,uniformBlockBinding:ke,texStorage2D:Xe,texStorage3D:ge,texSubImage2D:he,texSubImage3D:ye,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ae,scissor:Ve,viewport:Le,reset:ut}}function j_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,y){return m?new OffscreenCanvas(L,y):cr("canvas")}function _(L,y,te){let ne=1,ie=_e(L);if((ie.width>te||ie.height>te)&&(ne=te/Math.max(ie.width,ie.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let he=Math.floor(ne*ie.width),ye=Math.floor(ne*ie.height);u===void 0&&(u=g(he,ye));let Me=y?g(he,ye):u;return Me.width=he,Me.height=ye,Me.getContext("2d").drawImage(L,0,0,he,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ye+")."),Me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function f(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,y,te,ne,ie=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let he=y;if(y===i.RED&&(te===i.FLOAT&&(he=i.R32F),te===i.HALF_FLOAT&&(he=i.R16F),te===i.UNSIGNED_BYTE&&(he=i.R8)),y===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.R8UI),te===i.UNSIGNED_SHORT&&(he=i.R16UI),te===i.UNSIGNED_INT&&(he=i.R32UI),te===i.BYTE&&(he=i.R8I),te===i.SHORT&&(he=i.R16I),te===i.INT&&(he=i.R32I)),y===i.RG&&(te===i.FLOAT&&(he=i.RG32F),te===i.HALF_FLOAT&&(he=i.RG16F),te===i.UNSIGNED_BYTE&&(he=i.RG8)),y===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RG8UI),te===i.UNSIGNED_SHORT&&(he=i.RG16UI),te===i.UNSIGNED_INT&&(he=i.RG32UI),te===i.BYTE&&(he=i.RG8I),te===i.SHORT&&(he=i.RG16I),te===i.INT&&(he=i.RG32I)),y===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGB8UI),te===i.UNSIGNED_SHORT&&(he=i.RGB16UI),te===i.UNSIGNED_INT&&(he=i.RGB32UI),te===i.BYTE&&(he=i.RGB8I),te===i.SHORT&&(he=i.RGB16I),te===i.INT&&(he=i.RGB32I)),y===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),te===i.UNSIGNED_INT&&(he=i.RGBA32UI),te===i.BYTE&&(he=i.RGBA8I),te===i.SHORT&&(he=i.RGBA16I),te===i.INT&&(he=i.RGBA32I)),y===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),y===i.RGBA){let ye=ie?$r:nt.getTransfer(ne);te===i.FLOAT&&(he=i.RGBA32F),te===i.HALF_FLOAT&&(he=i.RGBA16F),te===i.UNSIGNED_BYTE&&(he=ye===ht?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function b(L,y){let te;return L?y===null||y===ji||y===ws?te=i.DEPTH24_STENCIL8:y===ri?te=i.DEPTH32F_STENCIL8:y===_r&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ji||y===ws?te=i.DEPTH_COMPONENT24:y===ri?te=i.DEPTH_COMPONENT32F:y===_r&&(te=i.DEPTH_COMPONENT16),te}function B(L,y){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Cn&&L.minFilter!==Hn?Math.log2(Math.max(y.width,y.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?y.mipmaps.length:1}function N(L){let y=L.target;y.removeEventListener("dispose",N),k(y),y.isVideoTexture&&h.delete(y)}function R(L){let y=L.target;y.removeEventListener("dispose",R),v(y)}function k(L){let y=n.get(L);if(y.__webglInit===void 0)return;let te=L.source,ne=p.get(te);if(ne){let ie=ne[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&T(L),Object.keys(ne).length===0&&p.delete(te)}n.remove(L)}function T(L){let y=n.get(L);i.deleteTexture(y.__webglTexture);let te=L.source,ne=p.get(te);delete ne[y.__cacheKey],a.memory.textures--}function v(L){let y=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let ie=0;ie<y.__webglFramebuffer[ne].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[ne][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[ne]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let te=L.textures;for(let ne=0,ie=te.length;ne<ie;ne++){let he=n.get(te[ne]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(te[ne])}n.remove(L)}let x=0;function M(){x=0}function C(){let L=x;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),x+=1,L}function P(L){let y=[];return y.push(L.wrapS),y.push(L.wrapT),y.push(L.wrapR||0),y.push(L.magFilter),y.push(L.minFilter),y.push(L.anisotropy),y.push(L.internalFormat),y.push(L.format),y.push(L.type),y.push(L.generateMipmaps),y.push(L.premultiplyAlpha),y.push(L.flipY),y.push(L.unpackAlignment),y.push(L.colorSpace),y.join()}function z(L,y){let te=n.get(L);if(L.isVideoTexture&&ue(L),L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){let ne=L.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(te,L,y);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+y)}function F(L,y){let te=n.get(L);if(L.version>0&&te.__version!==L.version){J(te,L,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+y)}function D(L,y){let te=n.get(L);if(L.version>0&&te.__version!==L.version){J(te,L,y);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+y)}function U(L,y){let te=n.get(L);if(L.version>0&&te.__version!==L.version){Q(te,L,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+y)}let V={[Yi]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[lr]:i.MIRRORED_REPEAT},G={[Cn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},ee={[yd]:i.NEVER,[Ed]:i.ALWAYS,[Md]:i.LESS,[hh]:i.LEQUAL,[Sd]:i.EQUAL,[Td]:i.GEQUAL,[bd]:i.GREATER,[wd]:i.NOTEQUAL};function ce(L,y){if(y.type===ri&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Hn||y.magFilter===Ko||y.magFilter===ga||y.magFilter===Ki||y.minFilter===Hn||y.minFilter===Ko||y.minFilter===ga||y.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,V[y.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,V[y.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,V[y.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,G[y.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,G[y.minFilter]),y.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Cn||y.minFilter!==ga&&y.minFilter!==Ki||y.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function re(L,y){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,y.addEventListener("dispose",N));let ne=y.source,ie=p.get(ne);ie===void 0&&(ie={},p.set(ne,ie));let he=P(y);if(he!==L.__cacheKey){ie[he]===void 0&&(ie[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,te=!0),ie[he].usedTimes++;let ye=ie[L.__cacheKey];ye!==void 0&&(ie[L.__cacheKey].usedTimes--,ye.usedTimes===0&&T(y)),L.__cacheKey=he,L.__webglTexture=ie[he].texture}return te}function J(L,y,te){let ne=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=i.TEXTURE_3D);let ie=re(L,y),he=y.source;t.bindTexture(ne,L.__webglTexture,i.TEXTURE0+te);let ye=n.get(he);if(he.version!==ye.__version||ie===!0){t.activeTexture(i.TEXTURE0+te);let Me=nt.getPrimaries(nt.workingColorSpace),Ae=y.colorSpace===Ti?null:nt.getPrimaries(y.colorSpace),Xe=y.colorSpace===Ti||Me===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ge=_(y.image,!1,s.maxTextureSize);ge=Pe(y,ge);let Ee=r.convert(y.format,y.colorSpace),Be=r.convert(y.type),Ve=S(y.internalFormat,Ee,Be,y.colorSpace,y.isVideoTexture);ce(ne,y);let Le,qe=y.mipmaps,ke=y.isVideoTexture!==!0,ut=ye.__version===void 0||ie===!0,Y=he.dataReady,be=B(y,ge);if(y.isDepthTexture)Ve=b(y.format===_s,y.type),ut&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Ve,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ge.width,ge.height,0,Ee,Be,null));else if(y.isDataTexture)if(qe.length>0){ke&&ut&&t.texStorage2D(i.TEXTURE_2D,be,Ve,qe[0].width,qe[0].height);for(let de=0,pe=qe.length;de<pe;de++)Le=qe[de],ke?Y&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Le.width,Le.height,Ee,Be,Le.data):t.texImage2D(i.TEXTURE_2D,de,Ve,Le.width,Le.height,0,Ee,Be,Le.data);y.generateMipmaps=!1}else ke?(ut&&t.texStorage2D(i.TEXTURE_2D,be,Ve,ge.width,ge.height),Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,Ee,Be,ge.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ge.width,ge.height,0,Ee,Be,ge.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ve,qe[0].width,qe[0].height,ge.depth);for(let de=0,pe=qe.length;de<pe;de++)if(Le=qe[de],y.format!==Pn)if(Ee!==null)if(ke){if(Y)if(y.layerUpdates.size>0){let Re=gh(Le.width,Le.height,y.format,y.type);for(let we of y.layerUpdates){let Ge=Le.data.subarray(we*Re/Le.data.BYTES_PER_ELEMENT,(we+1)*Re/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,we,Le.width,Le.height,1,Ee,Ge)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Le.width,Le.height,ge.depth,Ee,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ve,Le.width,Le.height,ge.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Le.width,Le.height,ge.depth,Ee,Be,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ve,Le.width,Le.height,ge.depth,0,Ee,Be,Le.data)}else{ke&&ut&&t.texStorage2D(i.TEXTURE_2D,be,Ve,qe[0].width,qe[0].height);for(let de=0,pe=qe.length;de<pe;de++)Le=qe[de],y.format!==Pn?Ee!==null?ke?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Le.width,Le.height,Ee,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ve,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Y&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Le.width,Le.height,Ee,Be,Le.data):t.texImage2D(i.TEXTURE_2D,de,Ve,Le.width,Le.height,0,Ee,Be,Le.data)}else if(y.isDataArrayTexture)if(ke){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,Ve,ge.width,ge.height,ge.depth),Y)if(y.layerUpdates.size>0){let de=gh(ge.width,ge.height,y.format,y.type);for(let pe of y.layerUpdates){let Re=ge.data.subarray(pe*de/ge.data.BYTES_PER_ELEMENT,(pe+1)*de/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,ge.width,ge.height,1,Ee,Be,Re)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ee,Be,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ge.width,ge.height,ge.depth,0,Ee,Be,ge.data);else if(y.isData3DTexture)ke?(ut&&t.texStorage3D(i.TEXTURE_3D,be,Ve,ge.width,ge.height,ge.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ee,Be,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ge.width,ge.height,ge.depth,0,Ee,Be,ge.data);else if(y.isFramebufferTexture){if(ut)if(ke)t.texStorage2D(i.TEXTURE_2D,be,Ve,ge.width,ge.height);else{let de=ge.width,pe=ge.height;for(let Re=0;Re<be;Re++)t.texImage2D(i.TEXTURE_2D,Re,Ve,de,pe,0,Ee,Be,null),de>>=1,pe>>=1}}else if(qe.length>0){if(ke&&ut){let de=_e(qe[0]);t.texStorage2D(i.TEXTURE_2D,be,Ve,de.width,de.height)}for(let de=0,pe=qe.length;de<pe;de++)Le=qe[de],ke?Y&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee,Be,Le):t.texImage2D(i.TEXTURE_2D,de,Ve,Ee,Be,Le);y.generateMipmaps=!1}else if(ke){if(ut){let de=_e(ge);t.texStorage2D(i.TEXTURE_2D,be,Ve,de.width,de.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Be,ge)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ee,Be,ge);f(y)&&d(ne),ye.__version=he.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function Q(L,y,te){if(y.image.length!==6)return;let ne=re(L,y),ie=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+te);let he=n.get(ie);if(ie.version!==he.__version||ne===!0){t.activeTexture(i.TEXTURE0+te);let ye=nt.getPrimaries(nt.workingColorSpace),Me=y.colorSpace===Ti?null:nt.getPrimaries(y.colorSpace),Ae=y.colorSpace===Ti||ye===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Xe=y.isCompressedTexture||y.image[0].isCompressedTexture,ge=y.image[0]&&y.image[0].isDataTexture,Ee=[];for(let pe=0;pe<6;pe++)!Xe&&!ge?Ee[pe]=_(y.image[pe],!0,s.maxCubemapSize):Ee[pe]=ge?y.image[pe].image:y.image[pe],Ee[pe]=Pe(y,Ee[pe]);let Be=Ee[0],Ve=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),qe=S(y.internalFormat,Ve,Le,y.colorSpace),ke=y.isVideoTexture!==!0,ut=he.__version===void 0||ne===!0,Y=ie.dataReady,be=B(y,Be);ce(i.TEXTURE_CUBE_MAP,y);let de;if(Xe){ke&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,qe,Be.width,Be.height);for(let pe=0;pe<6;pe++){de=Ee[pe].mipmaps;for(let Re=0;Re<de.length;Re++){let we=de[Re];y.format!==Pn?Ve!==null?ke?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,we.width,we.height,Ve,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,qe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,we.width,we.height,Ve,Le,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,qe,we.width,we.height,0,Ve,Le,we.data)}}}else{if(de=y.mipmaps,ke&&ut){de.length>0&&be++;let pe=_e(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,qe,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ge){ke?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ee[pe].width,Ee[pe].height,Ve,Le,Ee[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,qe,Ee[pe].width,Ee[pe].height,0,Ve,Le,Ee[pe].data);for(let Re=0;Re<de.length;Re++){let Ge=de[Re].image[pe].image;ke?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,Ge.width,Ge.height,Ve,Le,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,qe,Ge.width,Ge.height,0,Ve,Le,Ge.data)}}else{ke?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ve,Le,Ee[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,qe,Ve,Le,Ee[pe]);for(let Re=0;Re<de.length;Re++){let we=de[Re];ke?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,Ve,Le,we.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,qe,Ve,Le,we.image[pe])}}}f(y)&&d(i.TEXTURE_CUBE_MAP),he.__version=ie.version,y.onUpdate&&y.onUpdate(y)}L.__version=y.version}function A(L,y,te,ne,ie,he){let ye=r.convert(te.format,te.colorSpace),Me=r.convert(te.type),Ae=S(te.internalFormat,ye,Me,te.colorSpace),Xe=n.get(y),ge=n.get(te);if(ge.__renderTarget=y,!Xe.__hasExternalTextures){let Ee=Math.max(1,y.width>>he),Be=Math.max(1,y.height>>he);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,Ae,Ee,Be,y.depth,0,ye,Me,null):t.texImage2D(ie,he,Ae,Ee,Be,0,ye,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),me(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ie,ge.__webglTexture,0,fe(y)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ie,ge.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(L,y,te){if(i.bindRenderbuffer(i.RENDERBUFFER,L),y.depthBuffer){let ne=y.depthTexture,ie=ne&&ne.isDepthTexture?ne.type:null,he=b(y.stencilBuffer,ie),ye=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=fe(y);me(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,he,y.width,y.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,L)}else{let ne=y.textures;for(let ie=0;ie<ne.length;ie++){let he=ne[ie],ye=r.convert(he.format,he.colorSpace),Me=r.convert(he.type),Ae=S(he.internalFormat,ye,Me,he.colorSpace),Xe=fe(y);te&&me(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ae,y.width,y.height):me(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function X(L,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(y.depthTexture);ne.__renderTarget=y,(!ne.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);let ie=ne.__webglTexture,he=fe(y);if(y.depthTexture.format===ps)me(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(y.depthTexture.format===_s)me(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function q(L){let y=n.get(L),te=L.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",ie)};ne.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=ne}if(L.depthTexture&&!y.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");X(y.__webglFramebuffer,L)}else if(te){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=i.createRenderbuffer(),O(y.__webglDepthbuffer[ne],L,!1);else{let ie=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),O(y.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(L,y,te){let ne=n.get(L);y!==void 0&&A(ne.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&q(L)}function j(L){let y=L.texture,te=n.get(L),ne=n.get(y);L.addEventListener("dispose",R);let ie=L.textures,he=L.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=y.version,a.memory.textures++),he){te.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(y.mipmaps&&y.mipmaps.length>0){te.__webglFramebuffer[Me]=[];for(let Ae=0;Ae<y.mipmaps.length;Ae++)te.__webglFramebuffer[Me][Ae]=i.createFramebuffer()}else te.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){te.__webglFramebuffer=[];for(let Me=0;Me<y.mipmaps.length;Me++)te.__webglFramebuffer[Me]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(ye)for(let Me=0,Ae=ie.length;Me<Ae;Me++){let Xe=n.get(ie[Me]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&me(L)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Me=0;Me<ie.length;Me++){let Ae=ie[Me];te.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[Me]);let Xe=r.convert(Ae.format,Ae.colorSpace),ge=r.convert(Ae.type),Ee=S(Ae.internalFormat,Xe,ge,Ae.colorSpace,L.isXRRenderTarget===!0),Be=fe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ee,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,te.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),O(te.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ce(i.TEXTURE_CUBE_MAP,y);for(let Me=0;Me<6;Me++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)A(te.__webglFramebuffer[Me][Ae],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae);else A(te.__webglFramebuffer[Me],L,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);f(y)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let Me=0,Ae=ie.length;Me<Ae;Me++){let Xe=ie[Me],ge=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),ce(i.TEXTURE_2D,Xe),A(te.__webglFramebuffer,L,Xe,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,0),f(Xe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ne.__webglTexture),ce(Me,y),y.mipmaps&&y.mipmaps.length>0)for(let Ae=0;Ae<y.mipmaps.length;Ae++)A(te.__webglFramebuffer[Ae],L,y,i.COLOR_ATTACHMENT0,Me,Ae);else A(te.__webglFramebuffer,L,y,i.COLOR_ATTACHMENT0,Me,0);f(y)&&d(Me),t.unbindTexture()}L.depthBuffer&&q(L)}function H(L){let y=L.textures;for(let te=0,ne=y.length;te<ne;te++){let ie=y[te];if(f(ie)){let he=w(L),ye=n.get(ie).__webglTexture;t.bindTexture(he,ye),d(he),t.unbindTexture()}}}let se=[],I=[];function oe(L){if(L.samples>0){if(me(L)===!1){let y=L.textures,te=L.width,ne=L.height,ie=i.COLOR_BUFFER_BIT,he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(L),Me=y.length>1;if(Me)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let Xe=n.get(y[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,te,ne,0,0,te,ne,ie,i.NEAREST),l===!0&&(se.length=0,I.length=0,se.push(i.COLOR_ATTACHMENT0+Ae),L.depthBuffer&&L.resolveDepthBuffer===!1&&(se.push(he),I.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let Xe=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function fe(L){return Math.min(s.maxSamples,L.samples)}function me(L){let y=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ue(L){let y=a.render.frame;h.get(L)!==y&&(h.set(L,y),L.update())}function Pe(L,y){let te=L.colorSpace,ne=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==xs&&te!==Ti&&(nt.getTransfer(te)===ht?(ne!==Pn||ie!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),y}function _e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=M,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=D,this.setTextureCube=U,this.rebindTextures=W,this.setupRenderTarget=j,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=A,this.useMultisampledRTT=me}function Q_(i,e){function t(n,s=Ti){let r,a=nt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===Pn)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===ps)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===oh)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===lh)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===_a||n===xa||n===va||n===ya)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===Tl||n===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===Al||n===Cl||n===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new cn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,g=null,_=new Rh,f=t.getContextAttributes(),d=null,w=null,S=[],b=[],B=new $e,N=null,R=new Zt;R.viewport=new bt;let k=new Zt;k.viewport=new bt;let T=[R,k],v=new zo,x=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=S[J];return Q===void 0&&(Q=new dr,S[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=S[J];return Q===void 0&&(Q=new dr,S[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=S[J];return Q===void 0&&(Q=new dr,S[J]=Q),Q.getHandSpace()};function C(J){let Q=b.indexOf(J.inputSource);if(Q===-1)return;let A=S[Q];A!==void 0&&(A.update(J.inputSource,J.frame,c||a),A.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",z);for(let J=0;J<S.length;J++){let Q=b[J];Q!==null&&(b[J]=null,S[J].disconnect(Q))}x=null,M=null,_.reset(),e.setRenderTarget(d),m=null,p=null,u=null,s=null,w=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",z),f.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let A=null,O=null,X=null;f.depth&&(X=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,A=f.stencil?_s:ps,O=f.stencil?ws:ji);let q={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(q),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new ei(p.textureWidth,p.textureHeight,{format:Pn,type:si,depthTexture:new ca(p.textureWidth,p.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,A),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let A={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,A),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new ei(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(J){for(let Q=0;Q<J.removed.length;Q++){let A=J.removed[Q],O=b.indexOf(A);O>=0&&(b[O]=null,S[O].disconnect(A))}for(let Q=0;Q<J.added.length;Q++){let A=J.added[Q],O=b.indexOf(A);if(O===-1){for(let q=0;q<S.length;q++)if(q>=b.length){b.push(A),O=q;break}else if(b[q]===null){b[q]=A,O=q;break}if(O===-1)break}let X=S[O];X&&X.connect(A)}}let F=new K,D=new K;function U(J,Q,A){F.setFromMatrixPosition(Q.matrixWorld),D.setFromMatrixPosition(A.matrixWorld);let O=F.distanceTo(D),X=Q.projectionMatrix.elements,q=A.projectionMatrix.elements,W=X[14]/(X[10]-1),j=X[14]/(X[10]+1),H=(X[9]+1)/X[5],se=(X[9]-1)/X[5],I=(X[8]-1)/X[0],oe=(q[8]+1)/q[0],fe=W*I,me=W*oe,ue=O/(-I+oe),Pe=ue*-I;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Pe),J.translateZ(ue),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),X[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let _e=W+ue,L=j+ue,y=fe-Pe,te=me+(O-Pe),ne=H*j/L*_e,ie=se*j/L*_e;J.projectionMatrix.makePerspective(y,te,ne,ie,_e,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function V(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,A=J.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(A=_.depthFar)),v.near=k.near=R.near=Q,v.far=k.far=R.far=A,(x!==v.near||M!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,M=v.far),R.layers.mask=J.layers.mask|2,k.layers.mask=J.layers.mask|4,v.layers.mask=R.layers.mask|k.layers.mask;let O=J.parent,X=v.cameras;V(v,O);for(let q=0;q<X.length;q++)V(X[q],O);X.length===2?U(v,R,k):v.projectionMatrix.copy(R.projectionMatrix),G(J,v,O)};function G(J,Q,A){A===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(A.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ee=null;function ce(J,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let A=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let O=!1;A.length!==v.cameras.length&&(v.cameras.length=0,O=!0);for(let W=0;W<A.length;W++){let j=A[W],H=null;if(m!==null)H=m.getViewport(j);else{let I=u.getViewSubImage(p,j);H=I.viewport,W===0&&(e.setRenderTargetTextures(w,I.colorTexture,p.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(w))}let se=T[W];se===void 0&&(se=new Zt,se.layers.enable(W),se.viewport=new bt,T[W]=se),se.matrix.fromArray(j.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(j.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(H.x,H.y,H.width,H.height),W===0&&(v.matrix.copy(se.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),O===!0&&v.cameras.push(se)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let W=u.getDepthInformation(A[0]);W&&W.isValid&&W.texture&&_.init(e,W,s.renderState)}}for(let A=0;A<S.length;A++){let O=b[A],X=S[A];O!==null&&X!==void 0&&X.update(O,Q,c||a)}ee&&ee(J,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let re=new sf;re.setAnimationLoop(ce),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}},As=new ti,nx=new Mt;function ix(i,e){function t(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,fh(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,w,S,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),u(f,d)):d.isMeshPhongMaterial?(r(f,d),h(f,d)):d.isMeshStandardMaterial?(r(f,d),p(f,d),d.isMeshPhysicalMaterial&&m(f,d,b)):d.isMeshMatcapMaterial?(r(f,d),g(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),_(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,w,S):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,t(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===hn&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,t(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===hn&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,t(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,t(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let w=e.get(d),S=w.envMap,b=w.envMapRotation;S&&(f.envMap.value=S,As.copy(b),As.x*=-1,As.y*=-1,As.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),f.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(As)),f.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,w,S){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*w,f.scale.value=S*.5,d.map&&(f.map.value=d.map,t(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,t(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,t(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function h(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function u(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function p(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,w){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===hn&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function _(f,d){let w=e.get(d).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let b=S.program;n.uniformBlockBinding(w,b)}function c(w,S){let b=s[w.id];b===void 0&&(g(w),b=h(w),s[w.id]=b,w.addEventListener("dispose",f));let B=S.program;n.updateUBOMapping(w,B);let N=e.render.frame;r[w.id]!==N&&(p(w),r[w.id]=N)}function h(w){let S=u();w.__bindingPointIndex=S;let b=i.createBuffer(),B=w.__size,N=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,B,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let S=s[w.id],b=w.uniforms,B=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let N=0,R=b.length;N<R;N++){let k=Array.isArray(b[N])?b[N]:[b[N]];for(let T=0,v=k.length;T<v;T++){let x=k[T];if(m(x,N,T,B)===!0){let M=x.__offset,C=Array.isArray(x.value)?x.value:[x.value],P=0;for(let z=0;z<C.length;z++){let F=C[z],D=_(F);typeof F=="number"||typeof F=="boolean"?(x.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,M+P,x.__data)):F.isMatrix3?(x.__data[0]=F.elements[0],x.__data[1]=F.elements[1],x.__data[2]=F.elements[2],x.__data[3]=0,x.__data[4]=F.elements[3],x.__data[5]=F.elements[4],x.__data[6]=F.elements[5],x.__data[7]=0,x.__data[8]=F.elements[6],x.__data[9]=F.elements[7],x.__data[10]=F.elements[8],x.__data[11]=0):(F.toArray(x.__data,P),P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,S,b,B){let N=w.value,R=S+"_"+b;if(B[R]===void 0)return typeof N=="number"||typeof N=="boolean"?B[R]=N:B[R]=N.clone(),!0;{let k=B[R];if(typeof N=="number"||typeof N=="boolean"){if(k!==N)return B[R]=N,!0}else if(k.equals(N)===!1)return k.copy(N),!0}return!1}function g(w){let S=w.uniforms,b=0,B=16;for(let R=0,k=S.length;R<k;R++){let T=Array.isArray(S[R])?S[R]:[S[R]];for(let v=0,x=T.length;v<x;v++){let M=T[v],C=Array.isArray(M.value)?M.value:[M.value];for(let P=0,z=C.length;P<z;P++){let F=C[P],D=_(F),U=b%B,V=U%D.boundary,G=U+V;b+=V,G!==0&&B-G<D.storage&&(b+=B-G),M.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=b,b+=D.storage}}}let N=b%B;return N>0&&(b+=B-N),w.__size=b,w.__cache={},this}function _(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function f(w){let S=w.target;S.removeEventListener("dispose",f);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Nl=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),_=new Int32Array(4),f=null,d=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=wi,this.toneMappingExposure=1;let b=this,B=!1,N=0,R=0,k=null,T=-1,v=null,x=new bt,M=new bt,C=null,P=new Qe(0),z=0,F=t.width,D=t.height,U=1,V=null,G=null,ee=new bt(0,0,F,D),ce=new bt(0,0,F,D),re=!1,J=new pr,Q=!1,A=!1;this.transmissionResolutionScale=1;let O=new Mt,X=new Mt,q=new K,W=new bt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function se(){return k===null?U:1}let I=n;function oe(E,Z){return t.getContext(E,Z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vo}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",we,!1),I===null){let Z="webgl2";if(I=oe(Z,E),I===null)throw oe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let fe,me,ue,Pe,_e,L,y,te,ne,ie,he,ye,Me,Ae,Xe,ge,Ee,Be,Ve,Le,qe,ke,ut,Y;function be(){fe=new Sg(I),fe.init(),ke=new Q_(I,fe),me=new mg(I,fe,e,ke),ue=new K_(I,fe),me.reverseDepthBuffer&&p&&ue.buffers.depth.setReversed(!0),Pe=new Tg(I),_e=new B_,L=new j_(I,fe,ue,_e,me,ke,Pe),y=new _g(b),te=new Mg(b),ne=new Pp(I),ut=new fg(I,ne),ie=new bg(I,ne,Pe,ut),he=new Ag(I,ie,ne,Pe),Ve=new Eg(I,me,L),ge=new gg(_e),ye=new O_(b,y,te,fe,me,ut,ge),Me=new ix(b,_e),Ae=new z_,Xe=new q_(fe),Be=new dg(b,y,te,ue,he,m,l),Ee=new J_(b,he,me),Y=new sx(I,Pe,me,ue),Le=new pg(I,fe,Pe),qe=new wg(I,fe,Pe),Pe.programs=ye.programs,b.capabilities=me,b.extensions=fe,b.properties=_e,b.renderLists=Ae,b.shadowMap=Ee,b.state=ue,b.info=Pe}be();let de=new Ih(b,I);this.xr=de,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E!==void 0&&(U=E,this.setSize(F,D,!1))},this.getSize=function(E){return E.set(F,D)},this.setSize=function(E,Z,ae=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,D=Z,t.width=Math.floor(E*U),t.height=Math.floor(Z*U),ae===!0&&(t.style.width=E+"px",t.style.height=Z+"px"),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(F*U,D*U).floor()},this.setDrawingBufferSize=function(E,Z,ae){F=E,D=Z,U=ae,t.width=Math.floor(E*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,E,Z)},this.getCurrentViewport=function(E){return E.copy(x)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,Z,ae,le){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,Z,ae,le),ue.viewport(x.copy(ee).multiplyScalar(U).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,Z,ae,le){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,Z,ae,le),ue.scissor(M.copy(ce).multiplyScalar(U).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){ue.setScissorTest(re=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){G=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,ae=!0){let le=0;if(E){let $=!1;if(k!==null){let xe=k.texture.format;$=xe===il||xe===nl||xe===tl}if($){let xe=k.texture.type,Ce=xe===si||xe===ji||xe===_r||xe===ws||xe===Qo||xe===el,Ue=Be.getClearColor(),Ne=Be.getClearAlpha(),He=Ue.r,We=Ue.g,Oe=Ue.b;Ce?(g[0]=He,g[1]=We,g[2]=Oe,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=He,_[1]=We,_[2]=Oe,_[3]=Ne,I.clearBufferiv(I.COLOR,0,_))}else le|=I.COLOR_BUFFER_BIT}Z&&(le|=I.DEPTH_BUFFER_BIT),ae&&(le|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Be.dispose(),Ae.dispose(),Xe.dispose(),_e.dispose(),y.dispose(),te.dispose(),he.dispose(),ut.dispose(),Y.dispose(),ye.dispose(),de.dispose(),de.removeEventListener("sessionstart",Fi),de.removeEventListener("sessionend",Oi),Zn.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let E=Pe.autoReset,Z=Ee.enabled,ae=Ee.autoUpdate,le=Ee.needsUpdate,$=Ee.type;be(),Pe.autoReset=E,Ee.enabled=Z,Ee.autoUpdate=ae,Ee.needsUpdate=le,Ee.type=$}function we(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ge(E){let Z=E.target;Z.removeEventListener("dispose",Ge),vt(Z)}function vt(E){Vt(E),_e.remove(E)}function Vt(E){let Z=_e.get(E).programs;Z!==void 0&&(Z.forEach(function(ae){ye.releaseProgram(ae)}),E.isShaderMaterial&&ye.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ae,le,$,xe){Z===null&&(Z=j);let Ce=$.isMesh&&$.matrixWorld.determinant()<0,Ue=an(E,Z,ae,le,$);ue.setMaterial(le,Ce);let Ne=ae.index,He=1;if(le.wireframe===!0){if(Ne=ie.getWireframeAttribute(ae),Ne===void 0)return;He=2}let We=ae.drawRange,Oe=ae.attributes.position,tt=We.start*He,lt=(We.start+We.count)*He;xe!==null&&(tt=Math.max(tt,xe.start*He),lt=Math.min(lt,(xe.start+xe.count)*He)),Ne!==null?(tt=Math.max(tt,0),lt=Math.min(lt,Ne.count)):Oe!=null&&(tt=Math.max(tt,0),lt=Math.min(lt,Oe.count));let Pt=lt-tt;if(Pt<0||Pt===1/0)return;ut.setup($,le,Ue,ae,Ne);let wt,it=Le;if(Ne!==null&&(wt=ne.get(Ne),it=qe,it.setIndex(wt)),$.isMesh)le.wireframe===!0?(ue.setLineWidth(le.wireframeLinewidth*se()),it.setMode(I.LINES)):it.setMode(I.TRIANGLES);else if($.isLine){let ze=le.linewidth;ze===void 0&&(ze=1),ue.setLineWidth(ze*se()),$.isLineSegments?it.setMode(I.LINES):$.isLineLoop?it.setMode(I.LINE_LOOP):it.setMode(I.LINE_STRIP)}else $.isPoints?it.setMode(I.POINTS):$.isSprite&&it.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))it.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ze=$._multiDrawStarts,Yt=$._multiDrawCounts,ct=$._multiDrawCount,On=Ne?ne.get(Ne).bytesPerElement:1,Vs=_e.get(le).currentProgram.getUniforms();for(let yn=0;yn<ct;yn++)Vs.setValue(I,"_gl_DrawID",yn),it.render(ze[yn]/On,Yt[yn])}else if($.isInstancedMesh)it.renderInstances(tt,Pt,$.count);else if(ae.isInstancedBufferGeometry){let ze=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Yt=Math.min(ae.instanceCount,ze);it.renderInstances(tt,Pt,Yt)}else it.render(tt,Pt)};function at(E,Z,ae){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,Ze(E,Z,ae),E.side=vi,E.needsUpdate=!0,Ze(E,Z,ae),E.side=mn):Ze(E,Z,ae)}this.compile=function(E,Z,ae=null){ae===null&&(ae=E),d=Xe.get(ae),d.init(Z),S.push(d),ae.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),E!==ae&&E.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(d.pushLight($),$.castShadow&&d.pushShadow($))}),d.setupLights();let le=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let xe=$.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let Ue=xe[Ce];at(Ue,ae,$),le.add(Ue)}else at(xe,ae,$),le.add(xe)}),d=S.pop(),le},this.compileAsync=function(E,Z,ae=null){let le=this.compile(E,Z,ae);return new Promise($=>{function xe(){if(le.forEach(function(Ce){_e.get(Ce).currentProgram.isReady()&&le.delete(Ce)}),le.size===0){$(E);return}setTimeout(xe,10)}fe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let _n=null;function Fn(E){_n&&_n(E)}function Fi(){Zn.stop()}function Oi(){Zn.start()}let Zn=new sf;Zn.setAnimationLoop(Fn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(E){_n=E,de.setAnimationLoop(E),E===null?Zn.stop():Zn.start()},de.addEventListener("sessionstart",Fi),de.addEventListener("sessionend",Oi),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Z),Z=de.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,Z,k),d=Xe.get(E,S.length),d.init(Z),S.push(d),X.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(X),A=this.localClippingEnabled,Q=ge.init(this.clippingPlanes,A),f=Ae.get(E,w.length),f.init(),w.push(f),de.enabled===!0&&de.isPresenting===!0){let xe=b.xr.getDepthSensingMesh();xe!==null&&Ur(xe,Z,-1/0,b.sortObjects)}Ur(E,Z,0,b.sortObjects),f.finish(),b.sortObjects===!0&&f.sort(V,G),H=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,H&&Be.addToRenderList(f,E),this.info.render.frame++,Q===!0&&ge.beginShadows();let ae=d.state.shadowsArray;Ee.render(ae,E,Z),Q===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=f.opaque,$=f.transmissive;if(d.setupLights(),Z.isArrayCamera){let xe=Z.cameras;if($.length>0)for(let Ce=0,Ue=xe.length;Ce<Ue;Ce++){let Ne=xe[Ce];Fe(le,$,E,Ne)}H&&Be.render(E);for(let Ce=0,Ue=xe.length;Ce<Ue;Ce++){let Ne=xe[Ce];ka(f,E,Ne,Ne.viewport)}}else $.length>0&&Fe(le,$,E,Z),H&&Be.render(E),ka(f,E,Z);k!==null&&R===0&&(L.updateMultisampleRenderTarget(k),L.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(b,E,Z),ut.resetDefaultState(),T=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],Q===!0&&ge.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?f=w[w.length-1]:f=null};function Ur(E,Z,ae,le){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){le&&W.setFromMatrixPosition(E.matrixWorld).applyMatrix4(X);let Ce=he.update(E),Ue=E.material;Ue.visible&&f.push(E,Ce,Ue,ae,W.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let Ce=he.update(E),Ue=E.material;if(le&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),W.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),W.copy(Ce.boundingSphere.center)),W.applyMatrix4(E.matrixWorld).applyMatrix4(X)),Array.isArray(Ue)){let Ne=Ce.groups;for(let He=0,We=Ne.length;He<We;He++){let Oe=Ne[He],tt=Ue[Oe.materialIndex];tt&&tt.visible&&f.push(E,Ce,tt,ae,W.z,Oe)}}else Ue.visible&&f.push(E,Ce,Ue,ae,W.z,null)}}let xe=E.children;for(let Ce=0,Ue=xe.length;Ce<Ue;Ce++)Ur(xe[Ce],Z,ae,le)}function ka(E,Z,ae,le){let $=E.opaque,xe=E.transmissive,Ce=E.transparent;d.setupLightsView(ae),Q===!0&&ge.setGlobalState(b.clippingPlanes,ae),le&&ue.viewport(x.copy(le)),$.length>0&&De($,Z,ae),xe.length>0&&De(xe,Z,ae),Ce.length>0&&De(Ce,Z,ae),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Fe(E,Z,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[le.id]===void 0&&(d.state.transmissionRenderTarget[le.id]=new ei(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?xr:si,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let xe=d.state.transmissionRenderTarget[le.id],Ce=le.viewport||x;xe.setSize(Ce.z*b.transmissionResolutionScale,Ce.w*b.transmissionResolutionScale);let Ue=b.getRenderTarget();b.setRenderTarget(xe),b.getClearColor(P),z=b.getClearAlpha(),z<1&&b.setClearColor(16777215,.5),b.clear(),H&&Be.render(ae);let Ne=b.toneMapping;b.toneMapping=wi;let He=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),d.setupLightsView(le),Q===!0&&ge.setGlobalState(b.clippingPlanes,le),De(E,ae,le),L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Oe=0,tt=Z.length;Oe<tt;Oe++){let lt=Z[Oe],Pt=lt.object,wt=lt.geometry,it=lt.material,ze=lt.group;if(it.side===mn&&Pt.layers.test(le.layers)){let Yt=it.side;it.side=hn,it.needsUpdate=!0,Ie(Pt,ae,le,wt,it,ze),it.side=Yt,it.needsUpdate=!0,We=!0}}We===!0&&(L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe))}b.setRenderTarget(Ue),b.setClearColor(P,z),He!==void 0&&(le.viewport=He),b.toneMapping=Ne}function De(E,Z,ae){let le=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,xe=E.length;$<xe;$++){let Ce=E[$],Ue=Ce.object,Ne=Ce.geometry,He=le===null?Ce.material:le,We=Ce.group;Ue.layers.test(ae.layers)&&Ie(Ue,Z,ae,Ne,He,We)}}function Ie(E,Z,ae,le,$,xe){E.onBeforeRender(b,Z,ae,le,$,xe),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(b,Z,ae,le,E,xe),$.transparent===!0&&$.side===mn&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,b.renderBufferDirect(ae,Z,le,$,E,xe),$.side=vi,$.needsUpdate=!0,b.renderBufferDirect(ae,Z,le,$,E,xe),$.side=mn):b.renderBufferDirect(ae,Z,le,$,E,xe),E.onAfterRender(b,Z,ae,le,$,xe)}function Ze(E,Z,ae){Z.isScene!==!0&&(Z=j);let le=_e.get(E),$=d.state.lights,xe=d.state.shadowsArray,Ce=$.state.version,Ue=ye.getParameters(E,$.state,xe,Z,ae),Ne=ye.getProgramCacheKey(Ue),He=le.programs;le.environment=E.isMeshStandardMaterial?Z.environment:null,le.fog=Z.fog,le.envMap=(E.isMeshStandardMaterial?te:y).get(E.envMap||le.environment),le.envMapRotation=le.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Ge),He=new Map,le.programs=He);let We=He.get(Ne);if(We!==void 0){if(le.currentProgram===We&&le.lightsStateVersion===Ce)return Rt(E,Ue),We}else Ue.uniforms=ye.getUniforms(E),E.onBeforeCompile(Ue,b),We=ye.acquireProgram(Ue,Ne),He.set(Ne,We),le.uniforms=Ue.uniforms;let Oe=le.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=ge.uniform),Rt(E,Ue),le.needsLights=Jn(E),le.lightsStateVersion=Ce,le.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.lightProbe.value=$.state.probe,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.directionalShadowMap.value=$.state.directionalShadowMap,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotShadowMap.value=$.state.spotShadowMap,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMap.value=$.state.pointShadowMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=We,le.uniformsList=null,We}function dt(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=Mr.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Rt(E,Z){let ae=_e.get(E);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function an(E,Z,ae,le,$){Z.isScene!==!0&&(Z=j),L.resetTextureUnits();let xe=Z.fog,Ce=le.isMeshStandardMaterial?Z.environment:null,Ue=k===null?b.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xs,Ne=(le.isMeshStandardMaterial?te:y).get(le.envMap||Ce),He=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,We=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Oe=!!ae.morphAttributes.position,tt=!!ae.morphAttributes.normal,lt=!!ae.morphAttributes.color,Pt=wi;le.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pt=b.toneMapping);let wt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,it=wt!==void 0?wt.length:0,ze=_e.get(le),Yt=d.state.lights;if(Q===!0&&(A===!0||E!==v)){let on=E===v&&le.id===T;ge.setState(le,E,on)}let ct=!1;le.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Yt.state.version||ze.outputColorSpace!==Ue||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==Ne||le.fog===!0&&ze.fog!==xe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ge.numPlanes||ze.numIntersection!==ge.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==We||ze.morphTargets!==Oe||ze.morphNormals!==tt||ze.morphColors!==lt||ze.toneMapping!==Pt||ze.morphTargetsCount!==it)&&(ct=!0):(ct=!0,ze.__version=le.version);let On=ze.currentProgram;ct===!0&&(On=Ze(le,Z,$));let Vs=!1,yn=!1,Nr=!1,yt=On.getUniforms(),wn=ze.uniforms;if(ue.useProgram(On.program)&&(Vs=!0,yn=!0,Nr=!0),le.id!==T&&(T=le.id,yn=!0),Vs||v!==E){ue.buffers.depth.getReversed()?(O.copy(E.projectionMatrix),Rd(O),Id(O),yt.setValue(I,"projectionMatrix",O)):yt.setValue(I,"projectionMatrix",E.projectionMatrix),yt.setValue(I,"viewMatrix",E.matrixWorldInverse);let fn=yt.map.cameraPosition;fn!==void 0&&fn.setValue(I,q.setFromMatrixPosition(E.matrixWorld)),me.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&yt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,yn=!0,Nr=!0)}if($.isSkinnedMesh){yt.setOptional(I,$,"bindMatrix"),yt.setOptional(I,$,"bindMatrixInverse");let on=$.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),yt.setValue(I,"boneTexture",on.boneTexture,L))}$.isBatchedMesh&&(yt.setOptional(I,$,"batchingTexture"),yt.setValue(I,"batchingTexture",$._matricesTexture,L),yt.setOptional(I,$,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",$._indirectTexture,L),yt.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",$._colorsTexture,L));let Tn=ae.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Ve.update($,ae,On),(yn||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,yt.setValue(I,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(wn.envMap.value=Ne,wn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Z.environment!==null&&(wn.envMapIntensity.value=Z.environmentIntensity),yn&&(yt.setValue(I,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&Ht(wn,Nr),xe&&le.fog===!0&&Me.refreshFogUniforms(wn,xe),Me.refreshMaterialUniforms(wn,le,U,D,d.state.transmissionRenderTarget[E.id]),Mr.upload(I,dt(ze),wn,L)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Mr.upload(I,dt(ze),wn,L),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&yt.setValue(I,"center",$.center),yt.setValue(I,"modelViewMatrix",$.modelViewMatrix),yt.setValue(I,"normalMatrix",$.normalMatrix),yt.setValue(I,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let on=le.uniformsGroups;for(let fn=0,nc=on.length;fn<nc;fn++){let as=on[fn];Y.update(as,On),Y.bind(as,On)}}return On}function Ht(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function Jn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,Z,ae){_e.get(E.texture).__webglTexture=Z,_e.get(E.depthTexture).__webglTexture=ae;let le=_e.get(E);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=ae===void 0,le.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Z){let ae=_e.get(E);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0};let It=I.createFramebuffer();this.setRenderTarget=function(E,Z=0,ae=0){k=E,N=Z,R=ae;let le=!0,$=null,xe=!1,Ce=!1;if(E){let Ne=_e.get(E);if(Ne.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(I.FRAMEBUFFER,null),le=!1;else if(Ne.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Ne.__hasExternalTextures)L.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(Ne.__boundDepthTexture!==Oe){if(Oe!==null&&_e.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}let He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ce=!0);let We=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[Z])?$=We[Z][ae]:$=We[Z],xe=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?$=_e.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[ae]:$=We,x.copy(E.viewport),M.copy(E.scissor),C=E.scissorTest}else x.copy(ee).multiplyScalar(U).floor(),M.copy(ce).multiplyScalar(U).floor(),C=re;if(ae!==0&&($=It),ue.bindFramebuffer(I.FRAMEBUFFER,$)&&le&&ue.drawBuffers(E,$),ue.viewport(x),ue.scissor(M),ue.setScissorTest(C),xe){let Ne=_e.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ne.__webglTexture,ae)}else if(Ce){let Ne=_e.get(E.texture),He=Z;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,ae,He)}else if(E!==null&&ae!==0){let Ne=_e.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,ae)}T=-1},this.readRenderTargetPixels=function(E,Z,ae,le,$,xe,Ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){ue.bindFramebuffer(I.FRAMEBUFFER,Ue);try{let Ne=E.texture,He=Ne.format,We=Ne.type;if(!me.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-le&&ae>=0&&ae<=E.height-$&&I.readPixels(Z,ae,le,$,ke.convert(He),ke.convert(We),xe)}finally{let Ne=k!==null?_e.get(k).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ae,le,$,xe,Ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){let Ne=E.texture,He=Ne.format,We=Ne.type;if(!me.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=E.width-le&&ae>=0&&ae<=E.height-$){ue.bindFramebuffer(I.FRAMEBUFFER,Ue);let Oe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.bufferData(I.PIXEL_PACK_BUFFER,xe.byteLength,I.STREAM_READ),I.readPixels(Z,ae,le,$,ke.convert(He),ke.convert(We),0);let tt=k!==null?_e.get(k).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,tt);let lt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Cd(I,lt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Oe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xe),I.deleteBuffer(Oe),I.deleteSync(lt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Z=null,ae=0){E.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1]);let le=Math.pow(2,-ae),$=Math.floor(E.image.width*le),xe=Math.floor(E.image.height*le),Ce=Z!==null?Z.x:0,Ue=Z!==null?Z.y:0;L.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,ae,0,0,Ce,Ue,$,xe),ue.unbindTexture()};let xn=I.createFramebuffer(),vn=I.createFramebuffer();this.copyTextureToTexture=function(E,Z,ae=null,le=null,$=0,xe=null){E.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,E=arguments[1],Z=arguments[2],xe=arguments[3]||0,ae=null),xe===null&&($!==0?(Qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=$,$=0):xe=0);let Ce,Ue,Ne,He,We,Oe,tt,lt,Pt,wt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(ae!==null)Ce=ae.max.x-ae.min.x,Ue=ae.max.y-ae.min.y,Ne=ae.isBox3?ae.max.z-ae.min.z:1,He=ae.min.x,We=ae.min.y,Oe=ae.isBox3?ae.min.z:0;else{let Tn=Math.pow(2,-$);Ce=Math.floor(wt.width*Tn),Ue=Math.floor(wt.height*Tn),E.isDataArrayTexture?Ne=wt.depth:E.isData3DTexture?Ne=Math.floor(wt.depth*Tn):Ne=1,He=0,We=0,Oe=0}le!==null?(tt=le.x,lt=le.y,Pt=le.z):(tt=0,lt=0,Pt=0);let it=ke.convert(Z.format),ze=ke.convert(Z.type),Yt;Z.isData3DTexture?(L.setTexture3D(Z,0),Yt=I.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(L.setTexture2DArray(Z,0),Yt=I.TEXTURE_2D_ARRAY):(L.setTexture2D(Z,0),Yt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);let ct=I.getParameter(I.UNPACK_ROW_LENGTH),On=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vs=I.getParameter(I.UNPACK_SKIP_PIXELS),yn=I.getParameter(I.UNPACK_SKIP_ROWS),Nr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,wt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,He),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);let yt=E.isDataArrayTexture||E.isData3DTexture,wn=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let Tn=_e.get(E),on=_e.get(Z),fn=_e.get(Tn.__renderTarget),nc=_e.get(on.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let as=0;as<Ne;as++)yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,$,Oe+as),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(Z).__webglTexture,xe,Pt+as)),I.blitFramebuffer(He,We,Ce,Ue,tt,lt,Ce,Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||_e.has(E)){let Tn=_e.get(E),on=_e.get(Z);ue.bindFramebuffer(I.READ_FRAMEBUFFER,xn),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,vn);for(let fn=0;fn<Ne;fn++)yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tn.__webglTexture,$,Oe+fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tn.__webglTexture,$),wn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,xe,Pt+fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,xe),$!==0?I.blitFramebuffer(He,We,Ce,Ue,tt,lt,Ce,Ue,I.COLOR_BUFFER_BIT,I.NEAREST):wn?I.copyTexSubImage3D(Yt,xe,tt,lt,Pt+fn,He,We,Ce,Ue):I.copyTexSubImage2D(Yt,xe,tt,lt,He,We,Ce,Ue);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else wn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Yt,xe,tt,lt,Pt,Ce,Ue,Ne,it,ze,wt.data):Z.isCompressedArrayTexture?I.compressedTexSubImage3D(Yt,xe,tt,lt,Pt,Ce,Ue,Ne,it,wt.data):I.texSubImage3D(Yt,xe,tt,lt,Pt,Ce,Ue,Ne,it,ze,wt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,xe,tt,lt,Ce,Ue,it,ze,wt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,xe,tt,lt,wt.width,wt.height,it,wt.data):I.texSubImage2D(I.TEXTURE_2D,xe,tt,lt,Ce,Ue,it,ze,wt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,On),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vs),I.pixelStorei(I.UNPACK_SKIP_ROWS,yn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Nr),xe===0&&Z.generateMipmaps&&I.generateMipmap(Yt),ue.unbindTexture()},this.copyTextureToTexture3D=function(E,Z,ae=null,le=null,$=0){return E.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,le=arguments[1]||null,E=arguments[2],Z=arguments[3],$=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Z,ae,le,$)},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),ue.unbindTexture()},this.resetState=function(){N=0,R=0,k=null,ue.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var{sin:un,cos:ba,atan2:wa,hypot:rx,abs:Dh,PI:oi,min:br,max:Ai}=Math,cf=i=>Ai(0,br(1,i)),Ol=(i,e,t)=>i+(e-i)*t,hf=i=>i*i*(3-2*i),Ei=(i,e,t)=>hf(cf((t-i)/(e-i)));function ax(i){let e=os(i.route,i.reverse),t=e.points,n=204,s=t.length-1,r=s-150,a=t[n],o=t[r],l=m=>wa(t[m+1].x-t[m-1].x,t[m-1].z-t[m+1].z),c=l(n)-l(r),h=ba(c),u=un(c),p=t.slice(r+1).map(m=>({...m,x:a.x+h*(m.x-o.x)-u*(m.z-o.z),z:a.z+u*(m.x-o.x)+h*(m.z-o.z),y:a.y+m.y-o.y}));return{length:(n+p.length)*2,points:t.slice(0,n+1).concat(p)}}function ox(i){let e=new Rn(1,1),t=()=>new qt({transparent:!0,blending:ii,depthWrite:!1,uniforms:{tint:{value:new K}},vertexShader:`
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
    }`}),n=Array.from({length:2},()=>{let r=t();return[-1,1].map(()=>{let a=new Et(e,r);return a.renderOrder=4,i.add(a),a})}),s=new K;return(r,a,o,l,c,h)=>{let u=n[a];s.copy(o.position),r.updateWorldMatrix(!0,!1),r.worldToLocal(s);let p=s.z<0,m=Dh(s.z)/Ai(.01,s.length()),g=Ei(.18,.94,m),_=(l?.34:1)*(p?.71:.36+.44*c)*g*(.78+.26*h),f=u[0].material.uniforms.tint.value;p?f.set(.57,.8,1):f.set(1,.075,.023),f.multiplyScalar(_);for(let d=0;d<2;d++){let w=u[d];w.visible=r.visible&&_>.008,w.visible&&(w.position.set((d?1:-1)*(p?.58:.56),p?.485:.663,p?-2.242:2.284),w.position.applyMatrix4(r.matrixWorld),w.quaternion.copy(o.quaternion),w.scale.set(p?4.8:4.1,p?1.02:.95,1))}}}function lx(i){let e=new Jt,t=160,n=new Float32Array(t*3),s=new Float32Array(t*2),r=32894,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<t;h++)n.set([a(),a(),a()],h*3),s.set([a(),h&1?1:-1],h*2);e.setAttribute("position",new Ot(n,3)),e.setAttribute("trail",new Ot(s,2));let o=()=>{let h=new qt({transparent:!0,depthWrite:!1,blending:ii,uniforms:{clock:{value:0},amount:{value:0},distance:{value:0},H:{value:480}},vertexShader:`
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
     `}),u=new la(e,h);return u.frustumCulled=!1,u.renderOrder=1,i.add(u),u},l=[o(),o()],c=(h,u,p,m,g,_,f)=>{let d=l[u],w=d.material.uniforms;w.amount.value=g*br(_/68,1)*.39+f*.54,d.visible=h.visible&&w.amount.value>.005,d.visible&&(d.position.copy(h.position),d.quaternion.copy(h.quaternion),w.clock.value=p,w.distance.value=1.7+_*.045,w.H.value=m)};return c.dispose=()=>{e.dispose();for(let h of l)h.removeFromParent(),h.material.dispose()},c}function uf(i,e){let t={...e,car:0,tune:0,ai:1},n=ax(t),s=Va(n,t),{p:r,bot:a}=s;i.setup(n,t,s);let{scene:o,player:l,rival:c}=i,h=ox(o),u=lx(o),p=new K,m=new K,g=(T,v,x,M)=>{let C=Ai(0,br(n.points.length-2,Math.floor(v*.5))),P=n.points[C],z=n.points[C+1],F=v*.5-C,D=Ol(P.dir,z.dir,F);T.set(Ol(P.x,z.x,F)+ba(D)*x,Ol(P.y,z.y,F)+M,Ol(P.z,z.z,F)+un(D)*x)},_="",f=0,d=0,w=!1,S=T=>n.points[Ai(0,br(n.points.length-1,Math.round(T/2)))],b=160,B=0;for(let T=160;T<=294;T+=2){let v=Dh(S(T).k)*(1-Dh(T-215)*.001);v>B&&(b=T,B=v)}let N=Math.sign(S(b).k)||1,R=(T,v)=>{for(let x of T.children)x.position.y===.338&&(x.rotation.x=-v/.338)};function k(T,v,x){if(w||i.scene!==o)return;let M=cf(x??v/3),C=hf(M),P=v||0,z=_!==T||P<f,F=0,D=-1.58,U=0,V=1.58,G=0,ee=0,ce=44,re=0,J=0,Q=0,A=0,O=!0,X,q,W,j,H,se;switch(T){case"duel":{F=b-64+M*82,U=F-3.4+5.15*C,D=-1.5+.23*un(oi*M),V=1.48+.22*ba(oi*M),G=97,ee=G+9.2*un(oi*M),X=F+5.8+1.29*C,q=-3.35+6.47*C,W=.54+.5*un(oi*M)+.26*C,j=F+.45,H=-.66+1.26*C,se=.632,ce=33.3+8.9*un(oi*M),re=.067-.1*C;break}case"launch":{let oe=Ai(0,M-.29),fe=Ei(.26,.31,M);D=-1.78,V=1.76,F=27*oe*oe,U=23*Ai(0,oe-.027)**2,G=64.8*oe,ee=55.2*Ai(0,oe-.027),J=1-fe,Q=1-Ei(.305,.36,M),A=fe*(1-Ei(.48,.78,M));let me=Ei(.16,.81,M),ue=(1-me)*(.003+.008*Ei(.06,.3,M));X=-1.97-1.22*me+F*.32,q=-3.82+.96*me,W=.32+.58*C+ue*un(70*P),j=F-1.24+1.89*me,H=D+.06+1.34*me,se=.41+.29*me,ce=36+6*C,re=-.046+.06*C;break}case"sweep":{F=b-46+84*M,U=F-58,G=95,O=!1,D=N*(-1.81+3.48*un(oi*M)),J=Ei(0,.13,M)*(1-Ei(.3,.49,M));let oe=1-C;X=F-7.19-7.62*oe,q=D*.36-N*2.7*oe,W=1.44+9.72*oe,j=F+1.4+3.13*oe,H=D*.86,se=.53,ce=32+7*C,re=-N*.072*un(oi*M);break}case"pass":{let fe=b-27,me=M-.48;F=fe+72*me,U=F-4.8+2.2*M,G=86,ee=89,D=-1.39+.36*C,V=1.27+.42*C,X=fe+.72*me,q=-3.94,W=.4+.43*M,j=F-.65,H=-.36,se=.64;let ue=Math.exp(-me*me*36);ce=14.5+45*ue+3*M,re=-.073*ue;break}case"home":{F=n.length-59+77*M,U=F-.68-1.35*un(oi*M),D=-1.73,V=1.68,G=ee=91,X=F-7.65-19.32*C,q=-2.4+4.65*C,W=1.34+4.65*C,j=F+1.2,H=0,se=.9,ce=34-8*C,re=.015*(1-C);break}case"park":default:{F=t.route===1?92:80,U=F+1.3,D=-1.61,V=1.63,J=.14+.34*Ei(.61,.75,M),Q=.16;let oe=-.73+.89*(.48*M+.52*C);X=F-6.6*ba(oe),q=6.6*un(oe),W=.6+1.04*C,j=F+.16,H=-.68+.57*C,se=.65,ce=31.3,re=-.025*(1-C)}}let I=(oe,fe,me,ue,Pe)=>{oe.s=fe,oe.x=me,oe.brake=Pe,oe.speed=ue,oe.steer=S(fe).k*12,oe.yaw=-oe.steer*.044};I(r,F,D,G,J),I(a,U,V,ee,Q),g(p,X,q,W),g(m,j,H,se),i.race(s,0,0,!1,0,(oe,fe)=>{c.visible=O;for(let y of i.set.chunks)y.group.visible=y.start-216<X&&y.start+312>X;let me=wa(m.x-p.x,p.z-m.z);d=z?me:d+wa(un(me-d),ba(me-d)),oe.position.copy(p),oe.lookAt(m);let ue=G/110*.0027;oe.rotateZ(re+ue*un(29*P)),oe.rotateX(ue*.37*un(23*P)),oe.fov=2*wa(Math.tan(ce*oi/360)*Ai(1,1.9/oe.aspect),1)*180/oi,oe.updateProjectionMatrix();let Pe=wa(m.y-p.y,rx(m.x-p.x,m.z-p.z));fe(d,oe.aspect,oe.fov,Pe*.79);let _e=o.background;_e.repeat.y=br(1,_e.repeat.y),_e.offset.y=Ai(0,br(1-_e.repeat.y,.5-_e.repeat.y*.5+Pe*.79)),R(l,F),R(c,U);let L=1+.15*un(P*18);h(l,0,oe,t.day,J,L),h(c,1,oe,t.day,Q,L),u(l,0,P,i.r.domElement.height,+!!t.rain,G,A),u(c,1,P,i.r.domElement.height,+!!t.rain,ee,A)}),_=T,f=P}return{draw:k,dispose(){w||(u.dispose(),i.scene===o&&i.clear(),w=!0)}}}function df(){let e=2*Math.PI,{sin:t,exp:n,min:s,max:r,abs:a}=Math,o=new Map,l,c,h,u=!1,p=705041,m=()=>(p=Math.imul(1664525,p)+1013904223>>>0)/4294967296,g=()=>2*m()-1;function _(x,M,C=!1){let P=l.createBuffer(C?2:1,Math.round(x*24e3),24e3);for(let z=0;z<P.numberOfChannels;z++){let F=P.getChannelData(z);M(F,z);let D=0,U=0,V=.01;for(let G=0;G<F.length;G++)U=F[G]-D+.992*U,D=F[G],F[G]=U*s(1,G/14,(F.length-G-1)/92),V=r(V,a(F[G]));for(let G=0;G<F.length;G++)F[G]/=V}return P}function f(x,M,C,P,z,F=0,D=0){let U=C*e/24e3,V=n(-1/(24e3*z)),G=Math.floor(M*24e3),ee=s(x.length,G+Math.ceil(z*24e3*6));if(F){let ce=0,re=F*e/24e3;for(let J=G;J<ee;J++)ce+=U+re,re*=.996,x[J]+=P*t(ce),P*=V}else{let ce=2*V*Math.cos(U),re=V*V,J=n(-1/(24e3*r(1e-4,D))),Q=P*t(U),A=0,O=D?1:0;for(let X=G;X<ee;X++){x[X]+=Q*(1-O);let q=ce*Q-re*A;A=Q,Q=q,O*=J}}}function d(x,M,C,P,z=.8,F=.001){let D=Math.floor(M*24e3),U=s(x.length,D+Math.ceil(P*24e3*6)),V=n(-1/(24e3*P)),G=1/(F*24e3),ee=0,ce=0;for(let re=D;re<U;re++)ee+=z*(g()-ee),ce+=z*.15*(ee-ce),x[re]+=(ee-ce)*C*s(1,(re-D)*G),C*=V}function w(x,M,C,P){d(x,M,.95*C,.012,.72),f(x,M,P,.38*C,.023,P*.28),f(x,M,P*2.48,.17*C,.012)}function S(x,M,C){d(x,M,C,.018,.59),d(x,M+.004,C*.53,.032,.23),f(x,M+.002,172,C*.18,.021,152)}let b={hum:()=>_(1.2,x=>{let M=0;for(let C=0;C<x.length;C++){let P=e*50*C/24e3;M+=.035*(g()-M),x[C]=.36*t(P)+.25*t(2*P)+.13*t(4*P)+M*.72+(.026*t(13*P)+.015*t(42*P)+g()*.036)*(.5+.44*t(2*P))}}),spanner:()=>_(1.3,x=>{for(let[M,C]of[[0,1],[.031,.7],[.156,.43],[.214,.27],[.284,.19],[.32,.15]]){w(x,M,C,347);for(let[P,z]of[[933,.19],[2151,.164],[3437,.12],[4806,.081],[6259,.057]])f(x,M,P,C*z,.086+.057*m())}d(x,.25,.25,.13,.41,.04)}),keys:()=>_(.94,x=>{for(let[M,C]of[[0,.68],[.042,.46],[.082,.35],[.18,.24],[.263,.97],[.321,.71],[.365,.39],[.462,.23]]){let P=.96+m()*.16;d(x,M,C*.5,.009),f(x,M,875*P,C*.17,.02);for(let z of[2130,3284,4705,6623,7551])f(x,M,z*P,.165*C,.032+m()*.055)}d(x,.09,.12,.16,.38,.04),w(x,.31,.31,310)}),shutter:()=>_(1.87,x=>{let M=0;for(let C=0;C<1.22;C+=.037+m()*.021+.02*n(-C*3)){let P=(.64+.2*g())*(1-.2*t(C*9));d(x,C,P*.66,.028,.46),f(x,C,158+11*g(),.24*P,.065),f(x,C+.01,812+103*g(),.12*P,.04),f(x,C+.009,393+18*g(),.115*P,.075),M++%3===0&&w(x,C,.5*P,410)}for(let[C,P]of[[1.226,1],[1.292,.36],[1.348,.18]])d(x,C,P*.81,.055),f(x,C,77,P*.84,.106,70),f(x,C,316,P*.38,.17),f(x,C,1047,P*.21,.09)}),starter:()=>_(.89,x=>{w(x,0,.83,285),w(x,.058,.37,987);let M=0;for(let C=1800;C<16400;C++){let P=(C-1800)/14600,z=t(e*(4*P+1.38*P*P));M+=(.046+.032*z+.043*P)*s(1,12*P),x[C]+=(.17*t(M)+.064*t(M*4)+.04*t(M*6.4)+g()*.091)*(.65+.34*z)*s(1,P*20,(1-P)*12)}for(let C of[.57,.65,.708])f(x,C,59,.42,.055,138);d(x,.64,.52,.066,.22)}),engine:()=>_(1,x=>{for(let M=0;M<180;M++){let C=Math.round((M+.04*g())*24e3/180),P=[1,.92,.87,1,.83,.93][M%6]*(1+.1*g());for(let z=0;z<236;z++){let F=z*180/24e3;x[(C+z+x.length)%x.length]+=P*(.72*t(F*5.57)+.47*t(F*12.31)+.31*t(F*21)+g()*.36)*n(-F*3.52)}}for(let M=0;M<x.length;M++){let C=e*180*M/24e3;x[M]=Math.tanh(2*x[M]+.63*t(C)+.24*t(C*.5)+.21*t(2*C)+.13*t(3*C+.3*t(C/6))+.081*t(4*C)+.052*t(9*C))}}),phone:()=>_(1.06,x=>{for(let M of[.025,.449]){let C=Math.floor(M*24e3),P=0;for(let z=0;z<8800;z++){let F=z/24e3,D=s(1,F*29,r(0,(.365-F)*10));P+=e/24e3*(116+29*D+4*t(46*F)),x[z+C]+=D*(.54*t(P)+.25*t(P*2)+.14*t(P*3.03)+r(0,t(P*2)-.46)*(.29+g()*.51))}w(x,M,.25,211)}}),tape:()=>_(1,x=>{d(x,0,.45,.117,.27,.036);for(let[M,C,P]of[[.01,.32,664],[.133,.61,388],[.181,.86,171],[.402,.86,765],[.431,.65,315],[.505,.2,1884]])w(x,M,C,P);f(x,.41,203,.25,.051,226);for(let M=0;M<12;M++)f(x,.482+.04*M,852+g()*23,.031,.02)}),radio:()=>_(.69,x=>{w(x,0,.86,510);let M=0,C=0;for(let P=0;P<x.length;P++){let z=P/24e3,F=s(1,z*170)*(n(-z*7)+.46*n(-a(z-.309)*27));M+=.73*(g()-M),C+=.27*(M-C),x[P]+=F*(M-C+.081*t(11231*z+.9*M))}w(x,.383,.47,673)}),gloves:()=>_(.74,x=>{d(x,.01,.43,.073,.29,.05),S(x,.123,.9),S(x,.162,.61),f(x,.119,88,.37,.057,80),f(x,.124,314,.17,.045),d(x,.195,.24,.108,.25,.069)}),click:()=>_(.23,x=>{w(x,0,1,1180),w(x,.044,.71,476),f(x,.001,235,.28,.036,73)}),camera:()=>_(.56,x=>{for(let[M,C,P]of[[0,.38,1114],[.03,.81,431],[.041,.87,1128],[.095,.91,282],[.111,.52,642]])w(x,M,C,P);d(x,.039,.55,.026,.66),d(x,.134,.22,.076,.32),f(x,.114,1159,.034,.066,-215)}),rain:()=>_(2.18,(x,M)=>{let C=0,P=0;for(let F=0;F<x.length;F++)C+=.088*(g()-C),P+=.29*(g()-P),x[F]=.31*C+.18*P+.056*g();let z=Array.from({length:7},(F,D)=>{let U=new Float32Array(2200);return d(U,0,1,.015,.6),f(U,0,1300+350*D,.42,.026,580),f(U,0,[393,502][M],.47,.041,40),U});for(let F=0;F<93;F++){let D=z[F%7],U=.23*m()**1.5,V=Math.floor(m()*(x.length-D.length));for(let G=0;G<D.length;G++)x[V+G]+=U*D[G]}},!0),crowd:()=>_(2.41,(x,M)=>{let C=0,P=0,z=0;for(let D=0;D<x.length;D++){let U=D/24e3;C+=.3*(g()-C),P+=.14*(C-P),z+=.07*(P-z),x[D]+=(.44*(P-z)+.13*C)*(.94+.21*t(U*5.1+M))}let F=Array.from({length:5},()=>{let D=new Float32Array(2520);return S(D,0,1),S(D,.008+.01*m(),.47),D});for(let D=0;D<51;D++){let U=F[D%5],V=.21+.37*m(),G=Math.floor(m()*(x.length-U.length));for(let ee=0;ee<U.length;ee++)x[G+ee]+=V*U[ee]}for(let D=0;D<8;D++){let U=0,V=Math.floor(m()*1.67*24e3),G=218+m()*178,ee=11800+Math.floor(m()*5e3);for(let ce=0;ce<ee;ce+=3){let re=ce/ee,J=4*re*(1-re);U+=3*e*G/24e3*(.86+.34*J+.022*t(31*re+D));let Q=t(U),A=Math.cos(U),O=.032*J*(Q+.76*Q*A+.24*(3*Q-4*Q*Q*Q)+.48*g());x[ce+V]+=O,x[ce+V+1]+=O,x[ce+V+2]+=O}}},!0),impact:()=>_(1.68,x=>{for(let C=0;C<3250;C++)x[C]=g()*.2*(C/3250)**3;let M=.136;f(x,M,51,.83,.302,149),f(x,M,104,.42,.161,52),f(x,M+.005,146,.19,.31,12),d(x,M,.84,.16,.36),d(x,M+.025,.45,.21,.054),d(x,M+.109,.16,.086,.27),f(x,M+.04,890,.046,.27,-110)}),end:()=>_(3.9,(x,M)=>{[38,57,62,65,69,76,74].forEach((P,z)=>{let F=[.03,.076,.11,.21,.37,.61,.99][z],D=440*2**((P-69)/12)*(M?.9992:1.0008),U=[.33,.16,.18,.12,.18,.095,.19][z];for(let[V,G]of[[1,1],[2.002,.43],[3.006,.16],[1.003,.24]])f(x,F,D*V,U*G,1/(z<2?1.34:1.03),0,.021)})},!0),noise:()=>_(1.18,x=>{for(let M=0;M<x.length;M++)x[M]=g()})};function B(x){return o.has(x)||o.set(x,b[x]()),o.get(x)}function N(){let x=["hum","spanner","keys","engine","noise","starter","phone","shutter","camera","click","tape","gloves","impact","radio","rain","crowd","end"];function M(){!l||!u||!x.length||(B(x.shift()),x.length&&window.requestIdleCallback(M,{timeout:1100}))}window.requestIdleCallback&&window.requestIdleCallback(M,{timeout:500})}function R(){let x=window.AudioContext||window.webkitAudioContext;x&&(l=new x({latencyHint:"interactive"}),c=l.createGain(),c.gain.value=.85,c.connect(l.destination),N())}function k(x){if(u=!!x,!u){T();return}try{l||R(),l&&l.state!=="running"&&l.resume()?.catch(()=>{})}catch{u=!1}}function T(){if(!h)return;let x=l.currentTime;h.cut.gain.setTargetAtTime(0,x,.012);for(let M of h.voices)try{M.stop(x+.072)}catch{}h=null}function v(x,M=2.5){if(!u||!l||document.hidden)return;T();let C=l,P=r(.1,s(20,Number(M)||2.5)),z={garage:["spanner","hum"],ignition:["starter","engine","noise"],duel:["engine","noise"],pass:["engine","noise"],tape:["tape","noise"],crowd:["camera","crowd"]};if(!Object.hasOwn(z,x)&&!Object.hasOwn(b,x))return;for(let Q of z[x]||[x])B(Q);let F=C.createGain(),D=C.createGain(),U=C.createGain(),V=new Set;h={cut:F,voices:V},F.connect(c),D.connect(F);let G=C.currentTime+.004;D.gain.setValueAtTime(1,G),D.gain.setValueAtTime(1,G+P-s(.115,P*.4)),D.gain.linearRampToValueAtTime(0,G+P);let ee=["garage","shutter","keys","gloves","click","tape","impact","end"].includes(x);if(ee)for(let[Q,A,O]of[[.034,.15,-.63],[.082,.094,.62],[.172,.047,-.36]]){let X=C.createDelay(.25),q=C.createGain();if(X.delayTime.value=Q,q.gain.value=A,U.connect(X),X.connect(q),C.createStereoPanner){let W=C.createStereoPanner();W.pan.value=O,q.connect(W),W.connect(D)}else q.connect(D)}function ce(Q,A,O=G){if(typeof A=="number"){Q.value=A;return}A.forEach(([X,q],W)=>W?Q.linearRampToValueAtTime(q,O+X):Q.setValueAtTime(q,O+X))}function re(Q,A,O=0,X=1,q=0,W=!1,j=null){if(O>=P)return;let H=C.createBufferSource(),se=C.createGain(),I=G+O;H.buffer=B(Q),H.loop=W,ce(H.playbackRate,X,I),ce(se.gain,A,I),H.connect(se);let oe=se;if(j){let fe=C.createBiquadFilter();fe.type=j[0],fe.Q.value=j[2]||.7,ce(fe.frequency,j[1],I),oe.connect(fe),oe=fe}if(q!==0&&C.createStereoPanner){let fe=C.createStereoPanner();ce(fe.pan,q,I),oe.connect(fe),oe=fe}oe.connect(D),ee&&oe.connect(U),V.add(H),H.onended=()=>V.delete(H),H.start(I,W?m()*H.buffer.duration:0),H.stop(G+P+.01)}let J=(Q,A=.2)=>[[0,0],[s(P*.18,A),Q],[P*.86,Q],[P,0]];switch(x){case"garage":re("hum",J(.042),0,1,0,!0),re("spanner",.31,s(.37,P*.22),.96,-.37);break;case"keys":re("keys",.308,.01,1,.14);break;case"shutter":re("shutter",.39,0,r(.94,1.52/P),.15);break;case"ignition":{let Q=s(1,P/1.96),A=.581*Q;re("starter",.29,0,1/Q,-.14),re("engine",[[0,0],[.09*Q,.22],[.51*Q,.21],[1.03*Q,.135],[1.39*Q,.11]],A,[[0,.22],[.15*Q,.59],[.44*Q,1.1],[.98*Q,.51],[1.42*Q,.31]],.08,!0,["lowpass",[[0,610],[.48*Q,2e3],[1.21*Q,634]]]),re("noise",[[0,0],[.33*Q,.121],[.69*Q,.06],[1.2*Q,0]],A,1,.22,!0,["bandpass",630,.9]);break}case"pass":{let Q=W=>W.map(([j,H])=>[j*P,H]),A=Q([[0,-.92],[.36,-.73],[.52,0],[.63,.84],[1,.95]]),O=Q([[0,1.33],[.32,1.63],[.46,1.69],[.53,1.43],[.59,1.26],[1,1.49]]),X=Q([[0,0],[.34,.041],[.48,.16],[.538,.37],[.65,.082],[1,0]]),q=Q([[0,.008],[.24,.055],[.44,.172],[.515,.26],[.59,.17],[.74,.061],[1,.013]]);re("engine",q,0,O,A,!0,["lowpass",Q([[0,450],[.5,3590],[.68,1260],[1,410]])]),re("noise",X,0,1,A,!0,["bandpass",1263,1.3]),re("noise",X,0,.7,A,!0,["lowpass",212]);break}case"duel":{for(let[Q,A,O]of[[-.55,.39,1],[.58,.64,.89]]){let X=A*P,q=[[0,1.19*O],[X,1.83*O],[X+P*.054,1.214*O],[P,1.74*O]],W=[[0,.035],[X*.61,.139],[X,.164],[X+.016*P,.046],[X+.085*P,.136],[P,.114]];re("engine",W,0,q,[[0,Q],[P*.55,.52*Q],[P,Q]],!0,["lowpass",[[0,885],[X,2006],[P,1737]]]),re("noise",[[0,0],[.012,.18],[.096,.063],[.19,0]],X,1,Q,!0,["bandpass",1270,1.23])}re("noise",J(.145),0,1,0,!0,["lowpass",320]);break}case"phone":re("phone",.211,.02,.96,-.1);break;case"tape":re("tape",.267,.01,1,.15),re("noise",[[0,0],[.05,.042],[.11,.02]],.42,1,0,!0,["lowpass",5400]);break;case"radio":re("radio",.262,.008,1,-.14);break;case"rain":re("rain",J(.161),0,1,0,!0);break;case"gloves":re("gloves",.348,.01,.934,.22);break;case"camera":re("camera",.31,.01,1,.04);break;case"click":re("click",.31,.01,.89,.13);break;case"crowd":re("crowd",J(.237),0,.97,0,!0),re("camera",.241,.09,.97,-.58),re("camera",.18,.55,1.14,.48),re("camera",.124,1.68,1.04,-.45);break;case"end":re("end",.242,.014);break;case"impact":re("impact",.48);break}}return document.addEventListener("visibilitychange",()=>{document.hidden&&T()}),{enable:k,cue:v,stop:T}}var Ln=i=>document.getElementById(i),Ri=df();function kl(i){Ri.enable(i)}var Uh=new Map;function Bl(i){if(!Uh.has(i)){let e=new Image;e.src=ART[i],Uh.set(i,e.decode().catch(()=>null))}return Uh.get(i)}var cx=["duel","pass","sweep","launch","park","home"],ff={duel:24,pass:23,sweep:1,launch:25,park:3,home:9},Nh=i=>("0"+i).slice(-2),Fh=(i,e)=>'<span class="persona"><i></i>'+i+"</span><strong>"+e+"</strong>",Ci=i=>'<svg viewBox="0 0 24 24"><path d="'+i+'"/></svg>',es={key:Ci("M14 13a6 6 0 1 0-3-3L3 18v3h4v-3h3zM17 7h.1"),play:Ci("M6 3l14 9-14 9z"),flip:Ci("M4 5v6h6M4 11a8 8 0 1 1 2 7"),back:Ci("M20 12H4m6-7-7 7 7 7"),pause:Ci("M8 5v14m8-14v14"),skip:Ci("M5 5l10 7-10 7zm14 0v14"),again:Ci("M11 6l-8 6 8 6zm10 0-8 6 8 6z"),next:Ci("M4 6l8 6-8 6zm10 0 8 6-8 6z"),tick:Ci("M3 12l6 6L21 5")},Is=(i,e,t,n="")=>'<button class="'+n+'" data-film="'+i+'" aria-label="'+t+'">'+e+"</button>";function hx(i){return[5,6,7,13,20,21,22,23,24,25,26,27].includes(i)?"amber":"cool"}function ux(i){return[2,4,17,24,29].includes(i)?"ting":[1,14,18,27,28].includes(i)?"cheung":"both"}function dx(i){return[2,4,17,18,1,14,24,27,28,29,15].includes(i)}function pf(i,e,t){return Array.isArray(i)?pf(i[e]||i[2]||"",e,t):typeof i=="object"?t[i.k]===1?i.b:i.a:i||""}var mf=i=>i.replace(/[，。！？、]/g,"").length,fx=(i,e)=>i.sec||Math.max(2.2,Math.min(5.8,1.02+mf(e)*.175)),px=Array.from({length:120},(i,e)=>[e*.61804%1,e*.353125%1,e*.2713%1]);function Oh(i){let e=i.pre.concat(i.post,i.raceShots).map(t=>"frame"+t.image).filter(t=>ART[t]);for(let t of new Set([...e,"terrain0","terrain1","terrain2","terrain3","trees","sky"+(i.day?2:i.route===1?1:0)]))Bl(t)}function gf({ch:i,chapter:e,part:t,watch:n,choices:s,outcome:r,done:a,exit:o,getView:l}){let c=n&&t==="pre"?[...i.pre,...i.raceShots]:i[t],h=Ln("app"),u=Ln("fx"),p=u.getContext("2d"),m=Nh(e);u.style.zIndex="2";let g=-1,_=-1,f=0,d=null,w=1,S=!1,b=!1,B=!1,N=null,R=0,k=!0,T=0,v=null,x=!1,M,C,P=null,z=0,F="",D=!1,U=Array.from({length:43},(ne,ie)=>'<b style="--k:'+ie+";--v:"+(16+Math.round(Math.abs(Math.cos(ie*9.21)+.82*Math.sin(ie*4.53))*38))+'%"></b>').join("");h.innerHTML='<div id="film" class="film"><div id="stock"></div><div class="filmShade"></div><div id="cutFx"></div><div id="cineNote"></div><div id="subtitle"></div><div id="handles"></div><div id="transport"><div class="filmTop"><div>'+Is("back",es.back,"\u8FD4\u56DE\u7AE0\u7BC0")+'<span class="reelNum">CH. '+m+'</span><span class="reelTitle">'+i.title+"</span></div><div>"+Is("skip","\u7565\u904E"+es.skip,"\u7565\u904E\u672C\u6BB5")+'</div></div><div class="filmFoot">'+Is("prev",es.again,"\u4E0A\u4E00\u93E1")+Is("pause",es.pause,"\u66AB\u505C")+'<div class="barLine"><i id="elapsed"></i></div><span class="reelTime">'+(n?"\u5287\u60C5\u6B23\u8CDE":"")+' <b id="shotId"></b></span>'+Is("next",es.next,"\u4E0B\u4E00\u93E1")+'</div></div><div id="onAir"><i class="slashes"></i><span>'+i.title+"</span></div></div>";let V=Ln("film"),G=Ln("stock"),ee=Ln("handles"),ce=Ln("subtitle"),re=Ln("onAir"),J=Ln("cineNote"),Q=Ln("cutFx"),A=Ln("elapsed"),O=V.querySelector("[data-film=pause]"),X=()=>{T=0,V.classList.remove("quiet")},q=()=>V.classList.add("quiet");function W(ne){b=ne,X(),V.classList.toggle("paused",b),O.innerHTML=es[b?"play":"pause"],O.setAttribute("aria-label",b?"\u7E7C\u7E8C":"\u66AB\u505C"),v&&(ne?v.pause():v.play().catch(()=>{})),ne?Ri.stop():d?.fx&&!S&&Ri.cue(d.fx,Math.max(.1,w-f))}function j(){B||(B=!0,v?.pause(),v=null,R++,Ri.stop(),u.style.zIndex="",p.clearRect(0,0,u.width,u.height),N?.dispose(),N=null,h.removeEventListener("click",_e),h.removeEventListener("pointermove",oe),window.removeEventListener("keydown",L,!0),document.removeEventListener("visibilitychange",I))}function H(){B||(j(),a())}function se(){j(),o()}function I(){document.hidden&&!B&&!b&&W(!0)}function oe(ne){ne.pointerType==="mouse"&&X()}function fe(ne){let ie=ux(ne);return'<div class="still '+hx(ne)+" "+ie+'" style="background-image:url('+ART["frame"+ne]+')"></div>'}function me(){let ne=M.image;if(G.innerHTML=D?"":ne==="slate"?'<div class="titleCut"><span class="en">NIGHT PASS\u3000 \uFF0F\u3000'+m+"</span><strong>"+M.label+"</strong><em>"+M.at+"</em></div>":fe(typeof ne=="number"?ne:ff[ne]),x){let ye=document.createElement("video");v=ye,ye.muted=!0,ye.playsInline=!0,ye.preload="auto",ye.style.cssText="width:100%;height:100%;object-fit:cover;display:block;visibility:hidden",ye.onplaying=()=>ye.style.visibility="visible",ye.src="./assets/duel.mp4",G.appendChild(ye),b||ye.play().catch(()=>{v===ye&&(ye.remove(),v=null)})}M.split&&(G.innerHTML='<div class="phonePair">'+fe(1)+fe(2)+"</div>"),Ln("view").style.display=D?"block":"none",V.classList.toggle("has3d",D),V.classList.toggle("withSignal",!!M.signal),V.classList.toggle("callShot",!!M.call),V.classList.toggle("interact",S),V.classList.toggle("exitShot",!!M.last),V.classList.toggle("wideshot",dx(ne));let ie="";M.stamp&&(ie+='<div class="stamp"><i></i>'+M.stamp+"</div>"),M.signal&&(ie+='<div class="tape"><div class="tapeTop"><i></i> PLAY\u3000 /\u3000'+(e===5?"SIDE B":"SIDE A")+'</div><div class="waves">'+U+"</div></div>"),M.split&&(ie+='<div class="linked"><i></i><span>\u901A\u8A71\u4E2D</span></div>'),M.call&&(ie+='<div class="calling"><i>\u260E</i><span>\u4F86\u96FB<b>'+M.call+"</b></span></div>"),M.slip&&(ie+='<div class="slip"><span>\u96D9\u4EBA\u7D44\u3000\uFF0F\u3000\u5DF2\u78BA\u8A8D</span><b>\u5FB7\u8A18\u8ECA\u623F</b><em>24\u3000\u963F\u7FD4\u3000\u3000 25\u3000\u963F\u5A77</em></div>'),M.last&&(ie+='<div class="closing">\u56DE\u7A0B\u7559\u71C8</div>'),J.innerHTML=ie,ce.innerHTML=C?Fh(M.who,C):"",ce.className=(M.who==="\u963F\u5A77"?"jade":M.who==="\u963F\u7FD4"?"fire":"warm")+(C.length>25?" long":""),ee.innerHTML="",M.options&&(ee.innerHTML='<div class="answerZone"><span class="chooseTitle">'+M.prompt+'</span><div class="answers">'+M.options.map((ye,Me)=>Is("pick"+Me,"<b>0"+(Me+1)+"</b>"+ye,ye,"answer")).join("")+"</div></div>"),M.action&&(ee.innerHTML='<div class="objectCue" style="left:'+M.at[0]+"%;top:"+M.at[1]+'%">'+Is("touch","<span>"+es[M.action]+"</span><b>"+M.label+"</b>",M.label,"useObj")+"</div>"),!S&&n&&M.options&&(ee.innerHTML="",ce.className="fire",ce.innerHTML=Fh("\u963F\u7FD4",M.options[s[M.id]||0])),!S&&n&&M.action&&(ee.innerHTML="");let he=M.flash?"blink":M.slip?"flash":ne==="slate"?"black":M.last?"low":"";Q.innerHTML=he?'<div class="'+he+'"></div>':"",!b&&M.fx?Ri.cue(M.fx,w):!b&&M.weather&&Ri.cue("rain",S?6:w),Ln("shotId").textContent=Nh(g+1)+" / "+Nh(c.length),A.style.width=g/c.length*100+"%",re.hidden=!0,!b&&n&&(M.options||M.action)&&Ri.cue(M.action==="play"?"tape":M.action==="key"?"keys":"click",w)}async function ue(ne){if(B)return;if(ne>=c.length){H();return}let ie=++R;if(v?.pause(),v=null,x=!1,ne=Math.max(0,ne),_=g,g=ne,d=c[ne],M=d,C=pf(M.words,r,s),f=0,k=!0,D=!1,z=0,P=null,S=!!(M.options||M.action)&&!n,n&&M.options&&s[M.id]===void 0&&(s[M.id]=0),w=fx(M,M.options?M.options[s[M.id]||0]:C),cx.includes(M.image)){if(!N){ne===0&&(re.hidden=!1);let he=l();if(he)try{if(N=he.lite?he.film(i):uf(he,i),he.canvas.style.display="none",he.texturesReady&&await he.texturesReady(),ie!==R||B)return}catch(ye){console.warn("3D scene fallback",ye),N?.dispose(),N=null}}if(ie!==R||B)return;if(x=!!N&&e===0&&g===0&&M.image==="duel"&&l()?.lite&&!!document.createElement("video").canPlayType("video/mp4"),N)try{N.draw(M.image,0,0)}catch{N.dispose(),N=null}D=!!N}M.split&&await Promise.all([Bl("frame1"),Bl("frame2")]),!D&&M.image!=="slate"&&await Bl("frame"+(typeof M.image=="number"?M.image:ff[M.image])),!(ie!==R||B)&&(!b&&g!==0&&!S&&T>2.45&&q(),S&&X(),p.clearRect(0,0,u.width,u.height),me(),k=!1)}function Pe(ne){if(!(!S||b||k)){if(X(),S=!1,V.classList.remove("interact"),M.options)s[M.id]=ne,P=ne,ce.innerHTML=Fh("\u963F\u7FD4",M.options[ne]),ce.className="fire",ee.innerHTML="",Ri.cue("click",.38),z=Math.max(1.14,mf(M.options[ne])*.152);else{let ie=M.action==="flip";F=M.action,Ri.cue(ie?"tape":M.action==="key"?"keys":"click",.9),ee.innerHTML='<div class="confirmed">'+es.tick+"</div>",Q.innerHTML='<div class="'+(ie?"splice":"blink")+'"></div>',z=ie?.74:.45}f=0,w=z}}function _e(ne){if(B)return;let ie=ne.target.closest("[data-film]")?.dataset.film;if(ie&&(ne.preventDefault(),ne.stopPropagation()),ie==="skip"){H();return}if(ie==="back"){se();return}if(ie==="pause"){W(!b);return}if(ie==="prev"&&!k){X(),ue(g-1);return}if(!k){if(S&&b&&ie&&W(!1),S&&ie?.startsWith("pick")){Pe(Number(ie.slice(-1)));return}if(S&&ie==="touch"){Pe(0);return}if(S){X(),b&&W(!1);return}if(ie==="next"){ue(g+1);return}if(b||V.classList.contains("quiet")){b?W(!1):X();return}!ie&&ne.target.closest("#transport")||ue(g+1)}}function L(ne){if(ne.repeat||B)return;let ie=ne.code;if(["Escape","KeyP","Space","ArrowLeft","ArrowRight","Enter","Digit1","Digit2"].includes(ie)){if(ne.stopImmediatePropagation(),ne.preventDefault(),ie==="Escape"){se();return}if(ie==="Space"||ie==="KeyP"){W(!b);return}if(!k){if(ie==="ArrowLeft"){ue(g-1);return}if(b){W(!1);return}if(S){(ie==="Digit1"||ie==="Digit2"||ie==="Enter")&&Pe(ie==="Digit2"||ie==="Enter"&&document.activeElement?.dataset.film==="pick1"?1:0);return}k||ue(g+1)}}}function y(ne){let ie=u.width,he=u.height;p.clearRect(0,0,ie,he),p.strokeStyle="rgba(245,229,201,.22)",p.lineWidth=.9,p.beginPath();for(let[ye,Me,Ae]of px){let Xe=(Me+ne*(8e-4+Ae*77e-5))%1*he,ge=(ye+.05*(1-Xe/he))%1*ie;p.moveTo(ge,Xe),p.lineTo(ge-ie*.002,Xe+(.014+Ae*.029)*he)}p.stroke()}function te(ne,ie){B||k||b||(T+=ne,T>2.45&&!S&&q(),D&&(!v||v.readyState<2)&&N.draw(M.image,f,Math.min(1,f/w)),M.weather&&y(ie),!S&&(f+=ne,v&&v.currentTime>0&&(f=Math.max(f,v.currentTime)),A.style.width=100*(g+Math.min(1,f/w))/c.length+"%",f>=w&&ue(g+1)))}return h.addEventListener("click",_e),h.addEventListener("pointermove",oe),window.addEventListener("keydown",L,!0),document.addEventListener("visibilitychange",I),Oh(i),ue(0),{tick:te,dispose:j,back:se,pause:()=>W(!0),skip:H}}var{sin:zt,cos:$t,PI:dn,pow:Ii,abs:Vl,max:wr,min:kh,sqrt:mx}=Math,Ut=dn*2,et=(i,e,t)=>i+(e-i)*t,Ea=i=>wr(0,kh(1,i));function zl(i,e,t){let n=Ea((t-i)/(e-i));return n*n*(3-2*n)}var Bh=i=>new K(...i),_f=(i,e)=>i.map((t,n)=>t+e[n]);function Ps(i,e,t){let n=0;for(;n<i.length-2&&t>i[n+1][0];)n++;let s=i[n],r=i[n+1],a=i[wr(0,n-1)],o=i[kh(n+2,i.length-1)],l=r[0]-s[0],c=Ea((t-s[0])/l),h=1-c,u=(_,f)=>(f[e]-_[e])/(f[0]-_[0]),p=(_,f,d)=>{let w=u(_,f),S=u(f,d);return w*S>0?2*w*S/(w+S):0},m=a===s?u(s,r):p(a,s,r),g=r===o?u(s,r):p(s,r,o);return et(s[e],r[e],c*c*(3-2*c))+c*h*l*(h*m-c*g)}function Hl(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ys(n);return s.anisotropy=2,s}function gx(){let i=Hl(1024,256,(e,t,n)=>{let s=99491,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=e.createLinearGradient(0,0,0,n);[["0","#101e37"],[".25","#45628a"],[".429","#c4e0f2"],[".46","#405178"],[".48","#121828"],[".51","#040811"],[".54","#21293a"],[".58","#070918"],[".75","#526171"],["1","#000307"]].forEach(([o,l])=>a.addColorStop(+o,l)),e.fillStyle=a,e.fillRect(0,0,t,n);for(let o=0;o<135;o++){let l=Math.floor(r()*t),c=Math.floor(72+r()*43),h=6+Math.floor(r()*18);e.fillStyle=["#091224","#1f2a42","#20304c","#162132"][o%4],e.fillRect(l,c,h,130-c);let u=r()>.5?"#ffc99e":"#89d6ff";for(let p=c+2;p<128;p+=4)for(let m=l+1;m<l+h-1;m+=3)r()>.59&&(e.fillStyle=u,e.globalAlpha=.25+r()*.74,e.fillRect(m,p,2,2));e.globalAlpha=1}for(let[o,l,c,h,u]of[[0,45,95,3,"#9cd9ff"],[120,90,133,3,"#fff0da"],[85,18,260,4,"#88cbff"],[315,51,76,4,"#ffc79d"],[365,73,46,43,"#79ceff"],[440,30,160,3,"#b3e2ff"],[570,59,107,5,"#f6d5ba"],[660,80,40,28,"#fee2ad"],[830,93,155,3,"#aecaff"],[722,29,258,3,"#81acdc"],[960,45,65,3,"#9cd9ff"],[0,132,1024,1,"#e6e8ff"]])e.fillStyle=u,e.shadowColor=u,e.shadowBlur=9,e.fillRect(o,l,c,h),e.shadowBlur=0});return i.wrapS=Yi,i}function _x(){let i=Il.clone(Se.fog);return Object.assign(i,{env:{value:gx()},dark:{value:1},stop:{value:0},wet:{value:1},lamp:{value:new K},power:{value:0},progress:{value:0}}),new qt({side:mn,fog:!0,uniforms:i,vertexShader:`
      #include <fog_pars_vertex>
      attribute vec3 tint;
      attribute vec2 shine;
      varying vec3 normalW, toEye, base;
      varying vec2 polish;
      varying float occlusion;
      void main(){
        vec4 mvPosition=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        normalW=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
        toEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        base=tint;polish=shine;
        // Baked-in sill occlusion and the wing's soft shadow across the deck.
        float foot=.72+.28*smoothstep(.10,.56,position.y);
        float wing=.37*smoothstep(1.52,1.83,position.z)*(1.-smoothstep(1.92,2.21,position.z))*(1.-smoothstep(.91,1.06,position.y));
        occlusion=mix(1.,foot-wing,step(4.,shine.y));
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform sampler2D env;
      uniform float dark,stop,wet,power,progress;
      uniform vec3 lamp;
      varying vec3 normalW, toEye,base;
      varying vec2 polish;
      varying float occlusion;
      void main(){
        vec3 v=normalize(toEye), n=normalize(normalW);
        if(dot(v,n)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float rim=pow(max(0.,1.-dot(v,n)),3.);
        float gloss=polish.x;
        float lit=dot(n,normalize(vec3(-.38,.83,.46)));
        vec3 light=vec3(.36,.36,.4)+vec3(.55,.53,.55)*max(lit,0.)+vec3(.15,.15,.18)*n.y;
        vec3 c=base*light*(1.08-.28*dark);
        vec3 natural=vec3(1.,.69,.40);
        float under=max(dot(n,lamp),0.);
        float metallic=step(4.,polish.y);
        float ruby=step(.4,base.r-base.g);
        c+=base*power*natural*under*.16;
        c*=1.-metallic*dark*.11;
        c*=1.-ruby*metallic*(.13-.02*dark);
        c+=base*.13*(1.-abs(n.y))*metallic;
        c*=occlusion;
        vec3 refl=texture2D(env,vec2(atan(r.z,r.x)*.15915494+.5+progress*.002,clamp(r.y*.45+.53,0.,1.))).rgb;
        refl*=refl;
        refl+=vec3(.114,.166,.28)*(1.-dark)*max(0.,r.y);
        float a=max(0.,dot(r,normalize(vec3(-.5,.35,.57))));
        float b=max(0.,dot(r,normalize(vec3(.7,.75,-.38))));
        vec3 spec=vec3(1.,.74,.50)*(pow(a,90.)*.60+pow(a,500.)*1.7)+vec3(.64,.87,1.)*(pow(b,75.)*.5+pow(b,880.)*2.);
        float spot=max(dot(r,lamp),0.);
        spec+=natural*power*(.34*pow(spot,21.)+2.8*pow(spot,420.));
        c+=gloss*((.21+.48*rim+.046*wet)*refl*(.68+.72*base)+(.102+.048*wet)*rim*vec3(.72,.84,1.)+spec);
        c+=metallic*pow(max(0.,1.-abs(n.y-.033)),12.)*(.035+.14*wet)*refl;
        c-=smoothstep(.76,1.52,c)*(c-.76)*.61;
        if(polish.y>0.&&polish.y<2.) c=base*polish.y*(.99+1.08*stop)+gloss*.08*refl;
        if(polish.y>1.99&&polish.y<3.) c=base*(.16+1.45*stop);
        if(polish.y<0.) c=base*(-polish.y)*(.72+.42*dark);
        gl_FragColor=vec4(c,1.);
        #include <fog_fragment>
      }`})}function xf(i){let e=[],t=[],n=[],s=[],r=(h,u,p,m)=>{let g=e.length/3;for(let _=0;_<=u;_++)for(let f=0;f<=h;f++){let d=f/h,w=_/u;e.push(...p(d,w));let[S,b=0,B=0]=typeof m=="function"?m(d,w):m;if(t.push((S>>16)/255,(S>>8&255)/255,(S&255)/255),n.push(b,B),f&&_){let N=g+f+_*(h+1),R=N-h-2;s.push(R,R+1,N,N,N-1,R)}}};function a(h,u){r(h[0].length-1,h.length-1,(p,m)=>h[Math.round(m*(h.length-1))][Math.round(p*(h[0].length-1))],u)}function o(h,u,p,m=5){let g,_=[];for(let f=0;f<h.length;f++){let d=Bh(h[f]),w=Bh(h[kh(f+1,h.length-1)]).sub(Bh(h[wr(f-1,0)])).normalize();g||(g=Vl(w.y)>.9?new K(1,0,0):new K(0,1,0));let S=new K().crossVectors(w,g).normalize();g=new K().crossVectors(S,w).normalize(),_.push(Array.from({length:m+1},(b,B)=>d.clone().addScaledVector(g,u*$t(B*Ut/m)).addScaledVector(S,u*zt(B*Ut/m)).toArray()))}a(_,p)}function l([h,u,p],m,g,_,f,d=12){r(d,6,(w,S)=>[h+m*$t(w*Ut)*zt(S*dn),u+g*$t(S*dn),p+_*zt(w*Ut)*zt(S*dn)],f)}function c(){let h=new Jt;for(let[u,p,m]of[["position",e,3],["tint",t,3],["shine",n,2]])h.setAttribute(u,new tn(p,m));return h.setIndex(s),h.computeVertexNormals(),new Et(h,i)}return{surface:r,strip:a,pipe:o,ellipse:l,mesh:c}}var Dt=[790295,.07],Pi=[66057,0],Dn=[1580329,.18],Ls=[11977427,1.12],xx=[1120552,1.28],vf=[659744,1.53],Ta=[5331306,.8],ot=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i,n));function yf(i=0){let e=new Vn,t=_x(),n=i===2,s=[[14942473,.98,5],[2568002,1.42,5],[15724524,.86,5]][i],{surface:r,pipe:a,strip:o,ellipse:l,mesh:c}=xf(t),h=-1.285,u=1.285,p=.338,m=.375,g=-2.215,_=2.23,f=n?[[g,.852,.68,.664],[-2.08,.898,.735,.73],[-1.38,.915,.78,.795],[-.91,.905,.828,.81],[.13,.894,.838,.838],[1.28,.932,.89,.89],[1.76,.921,.89,.895],[2.15,.899,.872,.865],[_,.883,.86,.844]]:[[g,.786,.565,.533],[-2.12,.864,.64,.626],[-1.89,.895,.686,.718],[-1.34,.928,.739,.793],[-1.04,.915,.775,.783],[-.81,.898,.807,.776],[0,.885,.821,.802],[.6,.903,.849,.838],[1.22,.947,.895,.885],[1.69,.944,.92,.885],[2.07,.914,.902,.858],[_,.873,.857,.803]],d=A=>Ps(f,1,A),w=A=>Ps(f,2,A),S=A=>Ps(f,3,A);function b(A,O,X){let q=Ii(Vl(A)/.932,n?6:4);return O+zl(-1.73,g,O)*(q*(n?.062:.188)+.024*Ii((X-.39)/.29,2))-zl(1.74,_,O)*(q*(n?.052:.126)+.018*Ii((X-.51)/.38,2))}function B(A,O,X){return[A,O,b(A,X,O)]}function N(A){let O=d(A),X=w(A),q=S(A),W=Vl(Vl(A)-u),j=1-zl(.38,.55,W),H=W<m?p+mx(wr(0,m*m-W*W)):.133,se=q-.05,I=wr(H,se-.22),oe=(1-j)*.043;return[[0,X],[O*.36,X-.004],[O*.6,X-.013],[O*.74,X-.021],[O*.85,et(q,X,.28)],[O*.92,q],[O*.966,q-.011],[O*.987,q-.027],[O*.996,se],[O,et(se,I,.33)],[O,et(se,I,.75)],[O-.002,I],[O-oe*.43,et(I,H,.33)],[O-oe,et(I,H,.73)],[O-oe*.7,et(I,H,.84)],[O-.012,et(I,H,.92)],[O-.024,H]]}let R=[...ot(8,A=>et(g,h-m-.002,A)),...ot(26,A=>h-m*$t(A*dn)),...ot(19,A=>et(h+m+.002,u-m-.002,A)),...ot(26,A=>u-m*$t(A*dn)),...ot(9,A=>et(u+m+.002,_,A))];for(let A of[-1,1]){let O=R.map(j=>N(j).map(([H,se])=>B(A*H,se,j)));o(O,s);for(let j of[h,u]){let H=ot(26,se=>{let I=j-m*$t(se*dn),oe=p+m*zt(se*dn);return[A*(d(I)-.024),oe,I]});o([H,H.map(([se,I,oe])=>[A*.69,I,oe])],Dt),o([H,H.map(([se,I,oe],fe)=>[A*(d(oe)-.003),I+.015*zt(fe*dn/26),oe-.015*$t(fe*dn/26)])],s),o([H.map(([se,I,oe])=>[A*.7,I,oe]),H.map(([se,I,oe])=>[A*.7,.136,oe])],Pi)}let X=ot(9,j=>{let H=et(-.906,.906,j),se=A*(d(H)-.015);return[[se-A*.03,.205,H],[se+.014*A,.167,H],[se+.033*A,.135,H],[se+.02*A,.108,H],[se-.02*A,.11,H]]});o(X,s),o([X.map(j=>j[3]),X.map(j=>[j[3][0],.098,j[3][2]])],Dn);let q=(j,H,se=0)=>{let I=N(j).slice(8),oe=0;for(;oe<I.length-2&&H<I[oe+1][1];)oe++;let fe=I[oe],me=I[oe+1];return B(A*(et(fe[0],me[0],Ea((fe[1]-H)/wr(1e-4,fe[1]-me[1])))+se),H,j)};if(a([q(-.804,.72,.004),q(-.802,.5,.005),q(-.764,.31,.006),q(-.65,.25,.007),...ot(9,j=>q(et(-.62,.42,j),.247,.006)),q(.505,.27,.007),q(.58,.34,.005),q(.645,.57,.004),q(.644,.767,.002),[A*.852,.819,.628],[A*.771,.848,.61]],.0045,Dt,4),!n){let j=(H,se)=>q(et(.624+.072*H,.79+.051*H,se),et(.248+.07*se,.453+.024*se,H),.007);r(4,5,(H,se)=>j(se,H),Dt),a(ot(6,H=>j(H,0)),.009,s),a(ot(6,H=>j(H,1)),.012,s)}let W=q(.428,.706,.006);l(W,.012,.028,.097,Dt),l(_f(W,[A*.013,.004,0]),.014,.018,.081,s);for(let j of[-1.823,1.849]){let H=q(j,.442,.004);l(H,.008,.02,.072,Dt),l(_f(H,[A*.005,0,0]),.007,.013,.063,[j<0?14912035:14292250,.63,-.61])}a(ot(12,j=>q(et(1.604,2.225,j),.555+.004*zt(dn*j),.002)),.0028,Dt,4),a(ot(12,j=>q(et(-2.195,-1.67,j),.38+.022*j,.002)),.0028,Dn,4),o(ot(10,j=>{let H=et(1.668,2.223,j),se=A*(d(H)-.025);return[B(se,.137,H),B(se-.017*A,.115,H),B(A*.671,.126,H)]}),Dn),a(ot(17,j=>{let H=et(-2.03,-.906,j);return B(A*d(H)*.59,w(H)-.011,H)}),.003,Dn,4)}for(let A of[g,_]){let O=N(A).slice(0,9);O.unshift(...O.slice(1).reverse().map(([q,W])=>[-q,W]));let X=ot(5,q=>O.map(([W,j])=>B(W*(1-q*.014),et(j,.133,q),A)));o(X,s),o([X[5],X[5].map(([q,W,j])=>[q,.103,j])],Dt);for(let q of[-1,1]){let W=N(A).slice(8),j=W[0][0],H=W[0][1];o(W.map(([oe,fe])=>[B(q*oe,fe,A),B(q*j*(1-.014*(H-fe)/(H-.133)),fe,A)]),s);let se=q*(d(A)-.018),I=A>0?.16:.186;o([[[se,.14,A-Math.sign(A)*I],[se,.103,A-Math.sign(A)*I]],[B(se,.14,A),B(se,.103,A)]],s)}}r(1,1,(A,O)=>[et(-.754,.754,A),.142,et(g+.14,_-.14,O)],Pi);let k=n?[[0,-1.095,.785,.729],[.09,-.883,.893,.715],[.34,-.255,1.285,.622],[.51,.212,1.32,.621],[.62,.602,1.294,.629],[.74,.924,1.201,.65],[1,1.465,.872,.741]]:[[0,-1.016,.747,.707],[.092,-.804,.907,.674],[.278,-.33,1.194,.593],[.37,-.073,1.268,.578],[.472,.21,1.292,.575],[.61,.592,1.262,.6],[.714,.932,1.196,.627],[.9,1.438,1.015,.677],[1,1.773,.874,.714]];function T(A,O,X,q=0){let W=Ps(k,1,A),j=Ps(k,2,A),H=Ps(k,3,A),se=Ea(O/.76),I=Ea((O-.76)/.24),oe=W+Ii(O,2.5)*(.234-.532*A),fe=et(w(oe),S(oe),.62)-.016,me=H*se,ue=j-.048*se*se;if(O>.76){let Pe=d(oe)*.908;me=H+(Pe-H)*Ii(I,.74),ue=et(ue,fe,I*I*.57+I*.43)}return[X*(me+q*O),ue+q*(1-.58*I),oe]}for(let A of[-1,1]){let O=function(q,W,j,H){for(let se of[!0,!1])r(10,8,(I,oe)=>{let fe=I*(se?.75:.728),me=I**11,ue=se?0:.012;return T(et(q+j*I*I+ue+.019*me,W+H*I*I-ue-.022*me,oe),fe,A,se?.004:.007)},se?Dt:vf)},X=function(q,W,j){let H=j?0:.01,se=j?0:.008;r(15,7,(I,oe)=>{let fe=.8+se,me=.985-se,ue=q+H+(q<.33?.073*Ii(1-oe,3):.007*(1-oe)),Pe=W-H-(W>.65?.087*Ii(1-oe,2):.005*oe),_e=et(ue,Pe,I),L=et(fe,me,oe);return L+=Ii(1-I,11)*.015*(.58-oe)+Ii(I,11)*.023*(.46-oe),T(_e,L,A,j?.004:.008)},j?Pi:xx)};r(32,20,(q,W)=>T(q,W,A),s),O(.022,n?.331:.33,.02,-.005),O(n?.647:.55,.948,.033,-.05),X(.084,.795,!0),X(.084,.56,!1),X(.56,.795,!1);for(let q of[.62,.653,.686,.719,.752,.785,.818,.851])a(ot(7,W=>T(q+.023*W*W,W*.666,A,.009)),95e-5,[1382426,.2],3);a(ot(23,q=>T(et(.085,.792,q),.99,A,.005)),.008,Dn),a(ot(15,q=>T(et(.075,.324,q),.764,A,.004)),.008,s),a([[A*.776,.844,-.614],[A*.921,.872,-.59],[A*.958,.902,-.594]],.028,Dt),l([A*.964,.921,-.596],.123,.064,.079,s,14),l([A*.966,.92,-.554],.112,.054,.044,Dn),l([A*.966,.921,-.548],.105,.047,.044,[6254984,1.24])}a(ot(10,A=>T(.866,A*.61,1,.018)),.007,Dt,4);let v=n?Dn:s;if(n){for(let A of[-1,1])o(ot(4,O=>{let X=A*et(.63,.69,O),q=.86+O*.222,W=1.96+.13*O;return[[X-.035,q,W-.156],[X-.024,q,W+.103],[X+.024,q,W+.103],[X+.035,q,W-.156],[X-.035,q,W-.156]]}),v);o(ot(14,A=>{let O=et(-.86,.86,A),X=1.06+.025*(O*O);return[[O,X,1.939],[O,X+.034,1.96],[O,X+.046,2.2],[O,X+.019,2.2],[O,X,1.939]]}),v)}else{let A=[[0,.68,.843,1.807,.302,.091],[.15,.709,.955,1.892,.213,.047],[.28,.714,1.125,1.995,.137,.031],[.35,.693,1.187,2.02,.115,.031],[.42,.643,1.216,2.037,.112,.03],[.55,.537,1.227,2.04,.119,.027],[1,0,1.239,2.066,.125,.025]];for(let O of[-1,1]){let X=ot(23,q=>{let[W,j,H,se,I]=[1,2,3,4,5].map(fe=>Ps(A,fe,q)),oe=zl(.25,.45,q)*dn*.5;return ot(12,fe=>{let me=$t(Ut*fe)*I*(1-.28*zt(Ut*fe));return[O*(W+me*$t(oe)),j+me*zt(oe)+.015*zt(Ut*fe),H+se*zt(Ut*fe)]})});o(X,v)}}let x=(A,O,X,q)=>b(A,X?_:g,O)+(X?1:-1)*q;function M(A,O,X,q,W,j,H,se=!0,I=0,oe=0){let fe=[];for(let ue=0;ue<4;ue++)for(let Pe=0;Pe<=3;Pe++){let _e=(ue+Pe/3)*dn*.5,L=(ue===0||ue===3?1:-1)*(X-W)+W*$t(_e),y=(ue<2?1:-1)*(q-W)+W*zt(_e);fe.push([L,y])}fe.push(fe[0]);let me=ot(2,ue=>fe.map(([Pe,_e])=>{let L=A+Pe*ue*(1+_e*I),y=O+ue*(_e+Pe*oe);return[L,y,x(L,y,se,j)]}));o(me,H)}function C(A,O,X){o(A.map(([q,W,j])=>ot(28,H=>{let se=et(-j,j,H);return[se,q,x(se,q,O,W)]})),X)}C([[.59,.002,.828],[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]],!0,s);for(let A of[-1,1])o([[.56,.018,.85],[.53,.042,.854],[.479,.049,.857],[.31,.047,.856],[.27,.045,.853],[.242,.042,.85],[.233,.058,.855],[.201,.061,.842],[.17,.022,.826],[.157,-.004,.819]].map(([O,X,q])=>[[A*q,O,x(q,O,!0,X)],[A*(q+.01),O,x(q+.01,O,!0,-.005)]]),s),M(A*.661,.27,.108,.015,.013,.053,Dt),M(A*.661,.27,.094,.009,.008,.057,[11275283,.32,-.62]);C([[.191,.058,.793],[.183,.064,.78],[.16,.066,.762],[.145,.065,.751],[.122,.045,.738],[.119,-.02,.737]],!0,Dn),C([[.173,.068,.769],[.156,.07,.759]],!0,Dt);for(let A=-2;A<=2;A++){let O=A*.156;o([[[O-.008,.184,2.289],[O-.008,.115,2.311],[O-.008,.113,2.203]],[[O+.008,.184,2.289],[O+.008,.115,2.311],[O+.008,.113,2.203]]],Dn)}C([[.323,.003,.772],[.177,.06,.793],[.14,.083,.789],[.111,.081,.771],[.112,-.132,.771]],!1,s),C([[.121,.09,.796],[.096,.092,.788],[.097,-.21,.762]],!1,Dn),M(0,.26,.464,.116,.053,.072,Pi,!1,-.65);for(let A=0;A<5;A++)M(0,.195+.031*A,.412,.004,.003,.077,Ta,!1);M(0,.361,.374,.153,.044,.059,[i===0?6883599:3487811,.44],!0,.29),M(0,.361,.347,.137,.042,.066,Dn,!0,.24),M(0,.363,.276,.084,.008,.076,Pi),M(0,.811,.153,.019,.015,.009,Dt),M(0,.811,.137,.009,.008,.014,[16721430,.1,2.5]);for(let A of[-1,1])a(ot(10,O=>{let X=A*et(.496,.858,O),q=.553-.006*O;return[X,q,x(X,q,!0,.029)]}),.0028,Dt,4);a(ot(25,A=>{let O=et(-.42,.42,A);return[O,.568+.022*O*O,x(O,.568,!0,.021)]}),.006,Dt,4),a([[-.048,.45,g-.004],[.048,.45,g-.004],[0,.413,g-.004],[-.048,.45,g-.004]],.005,Ls,5),a([[-.048,.714,_+.002],[.047,.714,_+.002],[0,.673,_+.002],[-.048,.714,_+.002]],.006,Ls,5),a([[-.026,.714,_+.002],[0,.694,_+.009],[.023,.714,_+.002]],.004,Ta,4);for(let A of[-1,1]){M(A*.615,.265,.112,.079,.031,.064,Pi,!1,-.36),M(A*.613,.31,.083,.013,.012,.069,[16756819,.25,-1],!1);let O=n?.56:.455;M(A*.539,O,.218,.072,n?.021:.07,.01,Dt,!1,.26,A*.086),M(A*.539,O,.208,.063,n?.015:.062,.017,vf,!1,.26,A*.086);for(let W=0;W<3;W++){let j=A*(.427+.112*W),H=O+.008*(W-1);M(j,H,.053,.049,.049,.023,Ls,!1),M(j,H,.042,.041,.04,.026,Ta,!1),M(j,H,.033,.033,.033,.03,[12182783,.51,-1.1],!1)}let X=A*.59,q=.665;if(n){M(X,q,.241,.109,.021,.015,Pi),M(X,q,.228,.098,.016,.022,[6623774,.41]);for(let W=0;W<3;W++)M(A*(.494+.12*W),q,.051,.079,.014,.033,[15931167,.34,.91]),M(A*(.494+.12*W),q,.025,.066,.013,.039,[16538679,.12,.94]);M(A*.401,q,.027,.079,.015,.035,Ls)}else{M(X,q,.266,.108,.102,.013,Pi,!0,.015,-A*.031),M(X,q,.258,.099,.095,.022,[3215642,.64],!0,.015,-A*.031);for(let W=0;W<4;W++){let j=W===1||W===2,H=A*[.389,.514,.67,.791][W],se=q+.006*(1-W),I=j?.079:.051,oe=(fe,me)=>o(fe.map(([ue,Pe])=>ot(20,_e=>{let L=H+I*ue*$t(Ut*_e),y=se+I*ue*zt(Ut*_e);return[L,y,x(L,y,!0,.026+Pe)]})),me);oe([[1.045,0],[1,.006],[.952,.011]],Dt),j?(oe([[.977,.009],[.944,.019],[.86,.023]],[9373456,.12,.52]),oe([[.87,.023],[.811,.025],[.755,.026]],[16727072,.12,1.08]),oe([[.767,.026],[.65,.028],[.56,.029]],[12257287,.12,.67]),oe([[.57,.029],[.37,.03],[.22,.031]],[16069665,.12,.92]),oe([[.23,.031],[0,.032]],[16745057,.1,1])):(oe([[.962,.01],[.74,.021],[.59,.024]],[W?7418161:6580344,.78]),oe([[.61,.023],[0,.025]],[W?10105632:2962503,.55]))}}}for(let A=0;A<2;A++){let O=-.63+A*.126,X=(q,W,j)=>o([q,W].map(([H,se])=>ot(18,I=>[O+H*$t(I*Ut),.149+H*zt(I*Ut),se])),j);X([.063,2.121],[.063,2.337],Ta),X([.063,2.337],[.052,2.341],Ls),X([.052,2.341],[.05,2.261],Dt),X([.05,2.261],[0,2.259],Pi)}let P=[];function z(A){let O=xf(t),X=(H,se,I=28)=>O.strip(H.map(([oe,fe])=>ot(I,me=>[A*fe,$t(Ut*me)*oe,zt(Ut*me)*oe])),se);X([[0,-.116],[.297,-.116],[.324,-.103],[.338,-.078],[.338,.068],[.328,.101],[.314,.121],[.295,.127],[.263,.123],[.243,.12],[.244,.071]],[1513761,.21]),X([[.304,.126],[.302,.128],[.298,.128]],[2369594,.2]),X([[.263,.123],[.257,.125],[.254,.126]],Dt),X([[.25,.113],[.246,.129],[.233,.129],[.225,.121]],Ls),X([[.225,.121],[.221,.107],[.221,.065],[0,.065]],Dn),X([[.186,.073],[.163,.076],[.108,.076],[.077,.071]],[4277844,.19]),X([[.078,.075],[.062,.118],[.048,.122]],Ta,18),X([[.048,.122],[.037,.131],[0,.132]],Dt,18);let q=[5,10,6][i],W=[[6581633,.96],[10660022,1.08],[5529207,.96]][i];for(let H=0;H<q;H++){let se=H*Ut/q,I=(me,ue,Pe)=>[A*Pe,me*$t(se)+ue*zt(se),me*zt(se)-ue*$t(se)],fe=[[.042,.035,.012,.111],[.072,.037,.011,.124],[.192,.022,.026,.132],[.228,.03,.024,.116]].map(([me,ue,Pe,_e])=>(i===1&&(ue*=.53),[[-ue,.081],[-ue,_e-.016],[-ue+.007,_e],[ue-.007,_e],[ue,_e-.016],[ue,.081]].map(([L,y])=>I(me,L+Pe*.3,y))));O.strip(fe,W)}for(let H=0;H<5;H++)j(H*Ut/5);function j(H){let se=[[.008,.122],[.007,.128],[0,.128]].map(([I,oe])=>ot(6,fe=>[A*oe,.052*$t(H)+I*$t(Ut*fe),.052*zt(H)+I*zt(Ut*fe)]));O.strip(se,Ls)}return O.mesh()}for(let A of[-1,1]){let O=z(A);for(let X of[h,u]){let q=X===h?O:O.clone();q.position.set(A*(X===h?.796:.81),p,X),q.rotation.order="YXZ",e.add(q),P.push(q),l([q.position.x+A*.084,p+.018,X+.139],.014,.087,.035,[11605772,.4],9)}}e.add(c());let F=Hl(512,142,(A,O,X)=>{A.fillStyle="#f9ae19",A.fillRect(0,0,O,X),A.fillStyle="#121317",A.font="bold 122px Arial, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText(["NP 0024","NP 0025","NP 0032"][i],256,79,469);for(let q of[11,501])for(let W of[12,130])A.beginPath(),A.arc(q,W,4,0,Ut),A.fill()});F.colorSpace=Ft;let D=new Et(new Rn(.516,.143),new Gn({map:F}));D.position.set(0,.363,_+.081),e.add(D);let U=Hl(128,256,(A,O,X)=>{A.filter="blur(7px)",A.fillStyle="#000",A.fillRect(19,22,O-38,X-44)}),V=new Et(new Rn(2.98,5.68),new Gn({transparent:!0,map:U,color:132375,opacity:.82,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));V.position.y=.013,V.rotation.x=-dn*.5,V.renderOrder=-2,e.add(V);let G=Hl(128,256,(A,O,X)=>{for(let q of[!1,!0]){let W=A.createRadialGradient(64,64,0,64,64,64);for(let[j,H]of[[0,1],[.18,.59],[.36,.24],[.6,.08],[1,0]])W.addColorStop(j,(q?"rgba(180,218,255,":"rgba(252,18,8,")+H+")");A.fillStyle=W,A.fillRect(0,0,O,X/2),A.translate(0,X/2)}});G.colorSpace=Ft;let ee=new Gn({transparent:!0,blending:ii,map:G,depthWrite:!1,vertexColors:!0}),ce=ee.clone();function re(A,O,X,q,W,j,H){let se=new Jt,I=[],oe=[],fe=[];for(let Pe of[-1,1])for(let _e of[!1,!0]){let L=I.length/3;for(let y=0;y<4;y++){let te=y%2,ne=y>>1,ie=Pe*(_e?.539:.584)+A*(te-.5)*(_e&&!j?-1:1),he=O*(ne-.5),ye=0;_e&&j?he+=2*W+.32:_e&&(he=he*.78+(n?.56:.455)-q,ye=g-.042-W),I.push(ie,he,ye),oe.push(te,(_e?0:.5)+ne*.5)}fe.push(L,L+1,L+2,L+2,L+1,L+3)}se.setIndex(fe),se.setAttribute("position",new tn(I,3)),se.setAttribute("uv",new tn(oe,2));let me=new Ot(new Float32Array(16*4).fill(1),4);se.setAttribute("color",me);let ue=new Et(se,X);return ue.position.set(0,q,W),ue.rotation.x=j,ue.renderOrder=H,e.add(ue),(Pe,_e)=>{if(!(me.getW(0)===Math.fround(Pe)&&me.getW(4)===Math.fround(_e))){for(let L=0;L<16;L++)me.setW(L,L&4?_e:Pe);me.needsUpdate=!0}}}let J=re(.86,.55,ee,.665,_+.079,0,2),Q=re(.9,3.7,ce,.017,2.68,-dn/2,1);return e.userData.update=({speed:A=0,brake:O=0,steer:X=0,rain:q=!1,night:W=!0,dt:j=.016,s:H,period:se=40})=>{t.uniforms.stop.value=O,t.uniforms.dark.value=W?1:0,t.uniforms.wet.value=q?1:0;let I=(H??0)%se,oe=I>se*.5?I-se:I;t.uniforms.lamp.value.set(-2.15,5.7,oe).normalize().applyQuaternion(e.quaternion),t.uniforms.power.value=W?H===void 0?.55:Math.exp(-oe*oe*.007):0,t.uniforms.progress.value=H??0,J((W?.57:.16)+O*.65,W?.65:.11),Q(q?(W?.6:.22)+O*.35:(W?.18:.04)+O*.22,q?W?.46:.12:W?.09:.015);for(let fe of P)fe.rotation.x=(fe.rotation.x-j*A/(3.6*p))%Ut,fe.position.z<0&&(fe.rotation.y=-.35*X)},e.userData.update({}),e}var Er=Math.PI,vx=(i,e,t)=>Math.min(t,Math.max(e,i)),Tr=(i,e,t)=>i+(e-i)*t,zh=new Map,bf=new Map,yx=new ua;function wf(i){if(!zh.has(i)){let e;bf.set(i,new Promise(n=>e=n));let t=yx.load(ART[i],()=>e(),void 0,()=>e());t.wrapS=t.wrapT=Yi,t.anisotropy=4,zh.set(i,t)}return zh.get(i)}function Mf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ys(n);return s.colorSpace=Ft,s.anisotropy=4,s}function Sf(){let i=new ra,e=new gr(16770501,2);return e.position.set(5,8,1),i.add(e,new fa(14084863,5462388,1.45)),i}function li(i,e,t=0,n=0){let s=i.points,r=vx(Math.floor(e/2),0,s.length-2),a=e*.5-r,o=s[r],l=s[r+1],c=Tr(o.dir,l.dir,a),h=Tr(o.x,l.x,a),u=Tr(o.y,l.y,a)+n,p=Tr(o.z,l.z,a);return{x:h+Math.cos(c)*t,y:u,z:p+Math.sin(c)*t,a:c,w:Tr(o.w,l.w,a),k:Tr(o.k,l.k,a),s:e}}function Mx(i){let e=i.points,t=0;e.forEach((n,s)=>{let r=e[Math.min(s+1,e.length-1)],a=e[Math.max(s-1,0)],o=Math.atan2(r.x-a.x,a.z-r.z);for(;o-t>Er;)o-=2*Er;for(;o-t<-Er;)o+=2*Er;n.dir=t=o})}var Sx=`
attribute vec3 param;
attribute vec3 tint;
varying vec3 vP,vT,vPos;
varying vec4 projected;
varying vec2 vUv;
void main(){
 vP=param;vT=tint;vUv=uv;vPos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);projected=gl_Position;
}`,bx=`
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
}`;function wx(i){let e=[],t=[],n=[],s=[],r=[];return{quad(a,o,l,c,h,u=1,p=[0,0,1,0,1,1,0,1]){let m=e.length/3;for(let g of[a,o,l,c])e.push(g.x,g.y,g.z),n.push(g.s,g.d,g.w),s.push(h,Array.isArray(u)?u[s.length/3-m]:u,0);t.push(...p),r.push(m,m+1,m+2,m,m+2,m+3)},finish(){let a=new Jt;for(let[o,l,c]of[["position",e,3],["uv",t,2],["param",n,3],["tint",s,3]])a.setAttribute(o,new tn(l,c));return a.setIndex(r),a.computeBoundingSphere(),new Et(a,i)}}}function Tx(i,e,t){let n=1801+t.route*87,s=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=t.day?0:1,a=t.route===1?46:40,o={carLoc:{value:new K},dir:{value:new K},night:{value:r},wet:{value:t.rain?1:0},period:{value:a},fog:{value:r?new K(.078,.16,.25):new K(.68,.69,.75)}};["asphalt","rock","grass","cement","leaves"].forEach((g,_)=>o[g]={value:wf(_===4?"trees":"terrain"+_)}),o.skyTex={value:i.background},o.skyScale={value:i.background.repeat},o.skyOffset={value:i.background.offset};let l=new qt({uniforms:o,vertexShader:Sx,fragmentShader:bx.replace("FINISH",e.length.toFixed(1)),side:mn}),c=Mf(128,128,g=>{let _=g.createRadialGradient(64,64,0,64,64,64);for(let[f,d]of[[0,1],[.042,.96],[.13,.43],[.38,.11],[.71,.042],[1,0]])_.addColorStop(f,"rgba(255,187,94,"+d+")");g.fillStyle=_,g.fillRect(0,0,128,128)}),h=new fr({map:c,blending:ii,transparent:!0,depthWrite:!1}),u={},p=(g,_,f)=>{let d=g+_+f;if(u[d])return u[d];let w=Mf(f===1?128:768,f===1?128:192,(S,b,B)=>{if(S.fillStyle=f===1?"#0d1115":f===2?"#121a24":"#09518d",S.fillRect(0,0,b,B),S.fillStyle="#fffefa",S.textAlign="center",f===1){S.fillRect(0,0,b,4),S.fillRect(0,124,b,4),g==="L"&&(S.translate(128,0),S.scale(-1,1)),S.beginPath(),S.moveTo(7,6),S.lineTo(62,6),S.lineTo(122,64),S.lineTo(62,122),S.lineTo(7,122),S.lineTo(67,64),S.fill();return}if(f===2){S.fillStyle="#ee2925",S.fillRect(0,0,b,13),S.fillRect(0,B-13,b,13),S.fillStyle="#fff",S.font="italic bold 88px sans-serif",S.fillText(g,b*.5,125);for(let N=0;N<4;N++)for(let R=0;R<4;R++)(N+R)%2===0&&(S.fillRect(24+N*30,36+R*30,30,30),S.fillRect(624+N*30,36+R*30,30,30));return}S.strokeStyle="white",S.lineWidth=6,S.strokeRect(6,6,b-12,B-12),S.font="bold 72px sans-serif",S.fillText(g,380,88),S.font="bold 46px sans-serif",S.fillText(_,380,156)});return u[d]=new Gn({map:w})},m=[];for(let g=-96;g<e.length+62;g+=96){let S=function(R,k,T,v,x,M){let C=li(e,R,k,T),P=new Et(new Rn(v,x),M);P.position.set(C.x,C.y,C.z),P.rotation.y=-C.a,_.add(P)},b=function(R,k,T,v,x,M=1,C=5){let P=d(R-v,k-v,T),z=d(R+v,k+v,T),F=d(R-v,k+v,T),D=V=>({...V,y:V.y+x});f.quad(P,F,D(F),D(P),C,M),f.quad(F,z,D(z),D(F),C,M*.72);let U=d(R+v,k-v,T);f.quad(U,P,D(P),D(U),C,M*.58),f.quad(z,U,D(U),D(z),C,M*.87)},B=function(R,k,T,v,x,M,C=0,P=1){let z=d(R,k,T),F=z.a+C,D=Math.cos(F)*v*.5,U=Math.sin(F)*v*.5,V={...z,x:z.x-D,z:z.z-U},G={...z,x:z.x+D,z:z.z+U},ee=M%2*.5+.005,ce=ee+.49,re=M<2?.505:.005,J=re+.49;s()<.5&&([ee,ce]=[ce,ee]),f.quad(V,G,{...G,y:G.y+x},{...V,y:V.y+x},1,[P*.52,P*.52,P,P],[ee,re,ce,re,ce,J,ee,J])},_=new Vn,f=wx(l),d=(R,k,T)=>({...li(e,R,k,T),d:k}),w=(R,k,T=0,v=0)=>d(R,(li(e,R).w+T)*k,v),N=R=>(t.route===1?-1:1)*(t.reverse?-1:1);for(let R=g;R<g+96;R+=2){let k=R+2,T=li(e,R),v=T.w;f.quad(w(R,-1),w(R,1),w(k,1),w(k,-1),0);for(let x of[-1,1]){let P=function(F,D,U,V,G,ee,ce=4,re=1){f.quad(w(R,x,F,typeof D=="function"?D(R):D),w(k,x,F,typeof D=="function"?D(k):D),w(k,x,U,typeof V=="function"?V(k):V),w(R,x,U,typeof V=="function"?V(R):V),G,ee,[R/ce,0,k/ce,0,k/ce,re,R/ce,re])},M=x===N(R),C=F=>3.7+Math.sin(F*.024)*1.43+Math.sin(F*.075)*.5;P(0,0,.09,.105,4,1.24,3,.08),P(.09,.105,.68,.115,4,.92,4,.22),M?(P(.68,.115,.88,.77,4,.8,3,.28),P(.88,.77,3.9,C,2,[.57,.57,1,1],6),P(3.9,C,16,F=>C(F)+6,3,.74,7,1.7)):(P(.68,.115,2,-.42,3,.8),P(2,-.42,17,-9,3,.64,7,2.5)),(!M||Math.abs(T.k)>.012)&&(P(.35,.52,.29,.615,5,.42),P(.29,.615,.36,.7,5,.92),P(.36,.7,.29,.79,5,.52),P(.29,.79,.36,.87,5,1.25),R%4===0&&b(R,x*(v+.5),.06,.07,.79,.65),R%8===0&&b(R,x*(v+.37),.85,.058,.09,x<0?1:0,6));let z=M||Math.sin((R-136)*.014+t.route*.8)>.12||Math.cos((R-98)*.041)>.82;if(R%4===0&&(z||s()<.45)&&B(R+s(),x*(v+(M?1.65:1.32)),M?.46:-.48,2.1+s()*2.9,1.25+s()*1.34,3,x*(.54+s()*.83),.88+s()*.2),z&&R%6===0){let F=x*(v+3+s()*2.9),D=6+s()*5.3;B(R,F,M?1.1:-1.9,D,D*(.86+s()*.43),s()>.41?0:1,s()*.9-.45,.78+s()*.4),B(R+s()*4,x*(v+7.8),M?1.9:-3.7,11+s()*6,7+s()*5,2,x*1.14,.81)}R%12===0&&T.k*x<-.012&&(b(R,x*(v+.49),.1,.058,1.35,.95),S(R,x*(v+.44),1.53,.98,.98,p(T.k>0?"R":"L","",1)))}if(R%a===0){let x=-v-.63;if(b(R,x,0,.082,6.75,.7),f.quad(d(R,x,6.68),d(R,x+1.84,7.04),d(R,x+1.84,7.13),d(R,x,6.79),5,.91),f.quad(d(R,x+1.55,6.94),d(R,x+2.48,6.94),d(R,x+2.48,7.12),d(R,x+1.55,7.12),6,0),r){let M=new oa(h),C=d(R-.22,x+2,6.91);M.position.set(C.x,C.y,C.z),M.scale.set(6.6,6.6,1),_.add(M)}}if(R>0&&(R===56||R%500===0)&&R<e.length-80){let x=-v-1.52;b(R,x,0,.072,2.67),S(R,x,2.81,3.9,1,p(["\u5927\u5E3D\u5C71\u9053","\u77F3\u6FB3\u9053","\u98DB\u9D5D\u5C71\u9053"][t.route],["Tai Mo Shan Road","Shek O Road","Fei Ngo Shan Road"][t.route]+"   "+((e.length-R)/1e3).toFixed(1)+" km",0))}if((R>=14&&R<=54||R>e.length-60&&R<e.length+24)&&R%8===0)for(let x of[-1,1]){let M=x*(v+.72),C=M-x*.78;b(R,M,0,.038,3.42,.86);let P=R%16===0?1:0;f.quad(d(R,M,3.38),d(R-.15,C,3.28),d(R-.15,C,2.9),d(R,M,2.65),6,P)}if(R===6||R===e.length){for(let x of[-1,1]){b(R,x*(v+.14),0,.132,5.4,.5);for(let M=0;M<4;M++)b(R-.17,x*(v+.14),M+1,.134,.23,1,6)}S(R,0,5.22,2*v+.55,1.31,p(R===6?"START":"FINISH","",2))}}_.add(f.finish()),i.add(_),m.push({group:_,start:g})}return{u:o,chunks:m}}var Gl=class{async texturesReady(){await Promise.all(bf.values())}constructor(e){this.canvas=e,this.r=new Nl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.setClearColor(0,0),this.c=new Zt(50,1,.08,375),this.m=new Zt(32,3,.18,155),this.cars=new Map,this.ratio=1,this.lastHit=0,this.shake=0}car(e){return this.cars.has(e)||this.cars.set(e,yf(e)),this.cars.get(e)}resize(e,t,n=1){this.w=e,this.h=t,this.quality=n,this.c.aspect=e/t;let s=Math.min(devicePixelRatio||1,2.5,Math.sqrt([55e4,105e4,22e5][n]/e/t));this.r.setSize(Math.floor(e*s),Math.floor(t*s),!1),this.c.updateProjectionMatrix()}clear(){for(let e of this.cars.values())e.removeFromParent();if(this.scene){let t=function(n){n&&!e.has(n)&&(n.dispose(),e.add(n))},e=new Set;this.scene.traverse(n=>{(n.isMesh||n.isSprite)&&(n.isMesh&&t(n.geometry),t(n.material.map),t(n.material))})}this.scene=null,this.canvas.style.display="none",this.track=null,this.set=null}garage(e){this.clear(),this.canvas.style.display="block",this.scene=Sf(),this.player=this.car(e),this.scene.add(this.player),this.player.visible=!0;let t=new gr(16737088,2.2);t.position.set(-1,2,-6),this.scene.add(t),this.player.position.set(0,0,0),this.player.rotation.set(0,0,0),this.player.userData.update({speed:0,brake:0,steer:0,rain:!1,night:!0,dt:.015})}showroom(e){let t=this.c;t.fov=33,t.updateProjectionMatrix();let n=Math.max(7.31,12.42/this.c.aspect);t.position.set(n*Math.sin(e),1.75,n*Math.cos(e)),t.lookAt(0,.61,0),t.setViewOffset(this.w,this.h,-this.w*.153,-this.h*.012,this.w,this.h),this.r.render(this.scene,t),t.clearViewOffset()}setup(e,t,n){this.clear(),this.canvas.style.display="block",Mx(e),this.track=e,this.opt=t,this.scene=Sf(),this.player=this.car(t.car),this.scene.add(this.player),this.rival=n.bot?this.car(t.car===1?0:1):null,this.rival&&(this.rival.visible=!0,this.scene.add(this.rival)),this.lastHit=0,this.shake=0;let s=wf("sky"+(t.day?t.rain?3:2:t.route===1?1:0));s.wrapT=jn,s.wrapS=lr,s.colorSpace=Ft,s.image&&(s.needsUpdate=!0),this.scene.background=s,this.set=Tx(this.scene,e,t)}race(e,t,n,s=!1,r=0,a=null){let o=this.c,{p:l,bot:c}=e,h=this.track,{day:u,rain:p}=this.opt,{u:m,chunks:g}=this.set,_=(P,z)=>{let F=li(h,z.s,z.x,.024),D=Math.atan2(li(h,z.s+1,z.x).y-li(h,z.s-1,z.x).y,2);return P.position.set(F.x,F.y,F.z),P.rotation.set(D,-F.a-z.yaw,z.steer*z.speed*32e-5,"YXZ"),P.userData.update({s:z.s,period:this.opt.route===1?46:40,speed:z.speed,brake:z.brake,steer:z.steer,rain:p,night:!u,dt:t}),F},f=_(this.player,l),d=f.a,w=n===1,S=n===2;if(c){let P=c;if(c.finishTime!=null){let z=e.time-c.finishTime;P={...c,s:h.length+Math.min(41,z*c.speed/3.6),brake:1,speed:Math.max(0,c.speed-z*16)}}_(this.rival,P),this.rival.visible=P.s>l.s-130&&P.s<l.s+195}for(let P of g)P.group.visible=P.start-238<l.s&&P.start+(s?208:116)>l.s;m.carLoc.value.set(f.x,f.y,f.z),m.dir.value.set(Math.sin(d+l.yaw),0,-Math.cos(d+l.yaw));let b=l.speed/155,B=Math.max(0,r-1)*.5,N=w?-.72:S?8.85:6.55+b*.3,R=d+l.yaw*(w?.82:.42)-B*.54,k=w?1.31:S?3.73:2.16+.16*b,T=li(h,l.s-N,0,k+B*1.15);this.lastHit!==l.hit&&(this.shake=.115,this.lastHit=l.hit),this.shake=Math.max(0,this.shake-t*.52),o.position.set(f.x-Math.sin(R)*N,T.y+(Math.random()-.5)*this.shake,f.z+Math.cos(R)*N);let v=li(h,l.s+(w?14:12),l.x*(w?.95:.85),w?.54:S?-.78:-.15);o.lookAt(v.x+Math.cos(d)*l.yaw*4,v.y,v.z+Math.sin(d)*l.yaw*4),o.rotateZ(.016*l.steer*b),o.fov=(w?62:S?49:48)+5*b+Math.max(0,1.65-o.aspect)*13,o.updateProjectionMatrix();let x=this.scene.background,M=(P,z,F,D)=>{let U=2*Math.atan(Math.tan(F*Er/360)*z)/2.05,V=F/72;x.repeat.set(U,V),x.offset.set(.5-U/2+P/2.05,.5-V/2+D)};M(d,o.aspect,o.fov,(v.y-o.position.y)*.044+.053),this.player.visible=!w,a&&a(o,M);let C=this.r;if(C.render(this.scene,o),s){let P=C.domElement.width,z=C.domElement.height,F=Math.floor(Math.min(.234*P,.475*z)),D=Math.floor(F/4.18),U=Math.round((P-F)*.5),V=Math.floor(z*.966-D),G=this.m;G.aspect=F/D,G.updateProjectionMatrix();let ee=li(h,l.s-22,l.x,.8);G.position.set(f.x,f.y+1.46,f.z),G.lookAt(ee.x,ee.y,ee.z),G.projectionMatrix.elements[0]*=-1,this.player.visible=!1,M(d+Er,G.aspect,31,0),C.setViewport(U,V,F,D),C.setScissor(U,V,F,D),C.setScissorTest(!0),C.render(this.scene,G),C.setScissorTest(!1),C.setViewport(0,0,P,z),this.player.visible=!w}}};var gt="\u963F\u7FD4",st="\u963F\u5A77",Un="\u5FB7\u53D4",Wl="\u5609\u96EF",ve=(i,e="",t="",n="",s={})=>({image:i,who:e,words:t,fx:n,...s}),Ke=(i,e,t,n={})=>ve(i,"","",t,{sec:e,...n}),Nt=(i,e,t,n={})=>Ke(i,e,t,n),Xl=(i,e,t,n,s={})=>ve(i,"","","",{id:n,prompt:e,options:t,...s}),Vh=(i,e,t,n={})=>ve(i,"","","",{label:e,action:t,...n}),Wn=(i,e,t)=>({k:i,a:e,b:t}),ts=(i,e,t)=>[i,e,t],Ex=(i,e,t=1.85)=>Ke("slate",t,"impact",{label:i,at:e}),Ds=(i,e,t,n,s,r,a,o,l,c,h,u)=>({title:i,spot:e,at:t,cover:n,route:s,reverse:r,day:a,rain:o,ai:l,pre:c,post:h,tag:u}),Ar=[Ds("\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u8343\u7063\u30FB\u5FB7\u8A18\u8ECA\u623F","20:46",12,0,!1,!1,!1,0,[Nt("duel",3.05,"duel",{stamp:"\u5927\u5E3D\u5C71\u300022:46"}),Ke(24,.68,"click",{flash:!0}),Ke(23,.56,"ignition"),Nt("pass",2.23,"pass"),Ex("\u5169\u500B\u9418\u524D","\u8343\u7063\u3000\uFF0F\u3000\u5FB7\u8A18\u8ECA\u623F"),Ke(12,2.2,"garage",{stamp:"\u4EA4\u8216\u524D\u4E00\u665A"}),ve(15,Un,"\u963F\u7FD4\uFF0C\u55F0\u7BB1\u54AA\u5C01\u4F4F\u3002\u7747\u5413\u6F0F\u5497\u5572\u54A9\u3002"),Ke(13,1.1,"keys"),ve(14,gt,"\u6211\u4EE5\u70BA\u4F60\u8CE3\u5497\u4F62\u3002"),ve(0,Un,"\u8CE3\u5497\u4F62\uFF0C\u4F60\u807D\u671D\u63F8\u4E5C\u53BB\u6BD4\u8CFD\u5440\uFF1F"),Vh(13,"\u62CE\u8D77\u8ECA\u5319","key",{at:[37,59]}),Ke(25,1.45,"ignition"),ve(1,"","","phone",{sec:1.7,call:"\u963F\u5A77"}),ve(2,st,"\u5582\uFF0C\u963F\u7FD4\uFF1F"),Xl(1,"\u4E09\u5E74\u5187\u806F\u7D61\uFF0C\u4F60\u9EDE\u61C9\u4F62\uFF1F",["\u4F60\u4EF2\u6709\u6211\u96FB\u8A71\uFF1F","\u5582\uFF0C\u908A\u4F4D\uFF1F"],"hello",{split:!0}),ve(2,st,Wn("hello","\u4F60\u5F35\u5361\u7247\u4EF2\u651D\u55BA\u6211\u584A\u906E\u5149\u677F\u5EA6\u3002","\u626E\u5622\u3002\u4F60\u5514\u4FC2\u9023\u6211\u500B\u96FB\u8A71\u90FD\u522A\u5497\u5440\uFF1F")),ve(1,gt,"\u4F60\u5E7E\u6642\u8FD4\u5497\u569F\u35CE\uFF1F","",{split:!0}),ve(2,st,"\u4ECA\u65E5\u3002\u4F60\u7DF4\u5B8C\u8ECA\u843D\u569F\u6435\u6211\u5416\uFF0C\u6211\u55BA\u5C71\u8173\u3002"),Ke(23,1.45,"ignition",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u591C\u9593\u7DF4\u7FD2"})],[Ke(16,1.3,"click",{stamp:"\u5C71\u8173\u3000\uFF0F\u3000\u505C\u8ECA\u5834"}),ve(17,st,"\u4F60\u67B6\u8ECA\u4EF2\u6EF2\u5514\u6EF2\u6C34\u5440\uFF1F"),ve(18,gt,"\u6574\u597D\u5497\u5587\u3002"),ve(3,st,"\u5481\u9EDE\u89E3\u5F35\u6AC8\u8981\u92EA\u689D\u6BDB\u5DFE\u5605\uFF1F"),Ke(18,1.38,""),ve(19,gt,"\u2026\u2026\u4F60\u8FD4\u569F\u57F7\u5622\uFF1F"),ve(17,st,"\u8FD4\u569F\u540C\u4F60\u9B25\u8ECA\u5440\u3002\u807D\u671D\u98DB\u9D5D\u5C71\uFF0C\u6211\u90FD\u5831\u5497\u3002"),ve(4,st,"\u4E0D\u5982\u4ECA\u665A\u8A66\u5413\u5148\uFF1F\u4EF2\u6709\u4E00\u7BC0\u7DF4\u7FD2\u3002")],"\u6536\u8216\u524D\u4E00\u665A\uFF0C\u4E00\u500B\u4E09\u5E74\u5187\u6253\u904E\u569F\u5605\u96FB\u8A71\u3002"),Ds("\u843D\u96E8\u5148\u77E5","\u5927\u5E3D\u5C71\u30FB\u8D77\u6B65\u5340","22:43",17,0,!1,!1,!1,1,[Nt("park",2.3,"garage",{stamp:"\u5927\u5E3D\u5C71\u3000\uFF0F\u3000\u6700\u5F8C\u4E00\u7BC0\u7DF4\u7FD2"}),ve(5,Wl,"\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\uFF0C\u5169\u5206\u9418\u5F8C\u8D77\u6B65\u3002"),ve(4,st,"\u9EDE\u5440\uFF0C\u4EF2\u8B58\u5514\u8B58\u63F8\u5440\uFF1F"),Xl(18,"\u9EDE\u7B54\u4F62\u597D\uFF1F",["\u9663\u9593\u8A8D\u4F4F\u6211\u5C0D\u5C3E\u71C8\u5440\u3002","\u6211\u800C\u5BB6\u6DE8\u4FC2\u8B58\u6574\u8ECA\u548B\u3002"],"bet"),ve(17,st,Wn("bet","\u4F60\u53F3\u908A\u71D2\u5497\u4E00\u7C92\u558E\u3002","\u5481\u8F38\u5497\u5E6B\u6211\u6574\u57CB\u500B\u51B7\u6C23\u3002")),ve(1,gt,Wn("bet","\u5413\uFF1F\u908A\u7C92\uFF1F","\u4F60\u67B6\u8ECA\u6709\u51B7\u6C23\u35CE\u54A9\uFF1F")),Ke(24,1.4,"radio"),Nt("launch",2.8,"ignition")],[ve(17,st,ts(Wn("bet","\u4F60\u4E00\u843D\u8ECA\u5C31\u8D70\u53BB\u8ECA\u5C3E\u505A\u4E5C\u5440\uFF1F","\u5481\u6211\u500B\u51B7\u6C23\u4EF2\u6709\u5187\u5F97\u6574\u35CE\uFF1F"),"\u4FC2\u54AA\u8B93\u6211\u5440\uFF1F","\u5571\u5571\u55F0\u96BB\u9AEE\u593E\u5F4E\uFF0C\u4F60\u4EF2\u4FC2\u884C\u6700\u5165\u55F0\u689D\u7DDA\u3002")),ve(18,gt,ts(Wn("bet","\u4F60\u8A71\u71D2\u5497\u4E00\u7C92\u5416\u561B\uFF01","\u6211\u53C8\u5187\u8A71\u8D0F\u5497\u5514\u5E6B\u4F60\u6574\u3002"),"\u4FC2\u5440\u3002\u4F60\u63DB\u5497\u526F\u5048\u90FD\u5514\u8B1B\u8072\u3002","\u4F60\u53C8\u77E5\uFF1F")),ve(17,st,ts(Wn("bet","\u6211\u8B1B\u4E5C\u4F60\u90FD\u4FE1\u3002","\u807D\u65E5\u8A18\u4F4F\u5440\u3002"),"\u5187\u63DB\u904E\u3002\u4F60\u81EA\u5DF1\u4E09\u5E74\u5187\u63F8\u548B\u3002","\u4EE5\u524D\u5750\u55BA\u4F60\u9694\u7C6C\uFF0C\u5341\u6B21\u90FD\u4FC2\u5481\u3002")),Ke(19,1.8,"rain",{weather:!0}),ve(3,st,"\u5FB7\u53D4\u60F3\u6211\u54CB\u807D\u671D\u7528\u8FD4\u300C\u5FB7\u8A18\u300D\u500B\u540D\u558E\u3002"),ve(1,gt,"\u4F62\u6709\u5187\u540C\u4F60\u8B1B\uFF0C\u6211\u5831\u5497\u500B\u4EBA\u7D44\uFF1F"),ve(2,st,"\u2026\u2026\u5187\u558E\u3002"),Ke(16,1.4,"impact")],"\u540C\u4E00\u500B\u5F4E\uFF0C\u5C0D\u65B9\u4EF2\u8A18\u5F97\u4F60\u6703\u9EDE\u884C\u3002"),Ds("\u55F0\u76DE\u71C8","\u8343\u9326\u516C\u8DEF\u30FB\u5019\u8ECA\u5340","23:18",14,0,!0,!1,!0,0,[ve(5,Wl,"\u500B\u4EBA\u7D44\u8F49\u96D9\u4EBA\u7D44\uFF0C\u4EF2\u6539\u5F97\u3002\u807D\u671D\u516D\u9EDE\u622A\u3002","radio",{stamp:"\u8343\u9326\u516C\u8DEF\u300023:18"}),ve(3,gt,"\u963F\u5A77\u5514\u4FC2\u8DDF\u958B\u7B2C\u4E8C\u968A\u54A9\uFF1F"),ve(5,Wl,"\u55F1\uFF0C\u4F60\u81EA\u5DF1\u7747\u3002\u4F62\u586B\u5497\u300C\u5FB7\u8A18\u300D\u3002"),Ke(14,1.75,"rain"),ve(15,Un,"\u963F\u7FD4\uFF0C\u5E6B\u6211\u4E0A\u5C71\u9802\u554F\u8ECA\u6703\u651E\u8FD4\u90E8\u9304\u97F3\u6A5F\u3002","phone",{call:"\u5FB7\u53D4"}),ve(1,gt,"\u4F60\u7559\u90E8\u5481\u820A\u5605\u5622\u569F\u505A\u4E5C\u5440\uFF1F"),ve(15,Un,"\u6435\u5230\u76D2\u5E36\uFF0C\u4FC2\u4F60\u8001\u7AC7\u9304\u35CE\u3002"),Ke(25,1.3,"ignition")],[Ke(12,2.05,"rain",{stamp:"\u5FB7\u8A18\u8ECA\u623F\u300000:12",weather:!0}),ve(7,Un,"\u500B\u63A3\u5BE6\u5572\u35CE\u3002\u5927\u529B\u64B3\u843D\u53BB\u3002"),Vh(21,"\u64B3\u4F4E\u64AD\u653E\u63A3","play",{at:[43,52]}),ve(20,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u963F\u7238\uFF0C\u4EF2\u5514\u7184\u71C8\uFF1F","tape",{signal:!0}),ve(22,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u4F60\u653E\u5B78\u884C\u5230\u8857\u53E3\uFF0C\u898B\u5230\u76DE\u71C8\u5C31\u77E5\u6211\u4EF2\u7B49\u7DCA\u4F60\u56C9\u3002","radio",{signal:!0}),ve(7,Un,"\u55F0\u76DE\u71C8\u6709\u6B21\u71D2\u5497\uFF0C\u4F62\u6328\u5BB6\u6328\u6236\u554F\u4EBA\u501F\u71C8\u81BD\u3002"),ve(14,gt,"\u8001\u7AC7\u8D70\u5497\u4E09\u5E74\uFF0C\u6211\u5DEE\u5572\u8A8D\u5514\u51FA\u4F62\u628A\u8072\u3002"),ve(7,gt,"\u2026\u2026\u53EF\u5514\u53EF\u4EE5\u518D\u64AD\u4E00\u6B21\uFF1F"),Ke(20,1.9,"tape",{signal:!0})],"\u8ECA\u624B\u540D\u55AE\u4E0A\uFF0C\u6709\u4EBA\u4E00\u76F4\u7559\u5497\u500B\u4F4D\u3002"),Ds("\u4F60\u554F\u904E\u6211\u672A","\u77F3\u6FB3\u30FB\u5927\u6F6D\u5CFD","01:06",26,1,!1,!1,!0,2,[Nt("park",2.45,"rain",{weather:!0,stamp:"\u77F3\u6FB3\u3000\uFF0F\u3000\u96D9\u5411\u8A66\u8DD1"}),ve(6,gt,"\u5609\u96EF\u8A71\uFF0C\u4F60\u586B\u5497\u6211\u54CB\u9593\u8ECA\u623F\u500B\u540D\u3002"),ve(26,st,"\u4FC2\u5440\u3002\u4F60\u5514\u60F3\u54AA\u5283\u5497\u4F62\u56C9\u3002","rain",{weather:!0}),ve(27,gt,"\u6211\u5E7E\u6642\u8A71\u5514\u60F3\u5440\uFF1F"),ve(4,st,"\u5481\u4F60\u8AD7\u6E05\u695A\u5148\u3002\u5927\u98A8\u5773\u7B49\u4F60\u3002"),Ke(24,1.12,"click"),Nt("pass",2.6,"pass")],[ve(6,st,ts("\u4F60\u8D0F\u5497\u3002\u5F35\u8868\u55BA\u5EA6\uFF0C\u7B46\u90FD\u7540\u57CB\u4F60\u3002","\u8D0F\u4F60\u4E00\u6B21\u556B\uFF0C\u4F60\u5514\u4F7F\u7117\u4F4F\u540C\u6211\u62CD\u35CE\u3002","\u5F35\u8868\u7540\u8FD4\u4F60\u3002\u4F60\u81EA\u5DF1\u586B\u3002"),"gloves",{weather:!0}),ve(27,gt,"\u6211\u4FC2\u9A5A\u597D\u4F3C\u4E0A\u6B21\u5481\uFF0C\u7D2F\u4F60\u5187\u5F97\u8DD1\u3002"),ve(26,st,"\u55F0\u665A\u4F60\u963F\u7238\u5165\u9662\uFF0C\u4F60\u6897\u4FC2\u53BB\u91AB\u9662\u5566\u3002","rain",{weather:!0}),ve(6,st,"\u4F46\u4FC2\u4F60\u9023\u6211\u55F0\u4EFD\u90FD\u9000\u57CB\uFF0C\u554F\u904E\u6211\u672A\u5440\uFF1F"),Xl(27,"\u96E8\u8072\u84CB\u904E\u5497\u5EE3\u64AD",["\u6211\u4EE5\u70BA\u4F60\u60F3\u966A\u6211\u3002","\u55F0\u9663\u6211\u597D\u9A5A\uFF0C\u5514\u60F3\u81EA\u5DF1\u4E00\u500B\u3002"],"rain",{weather:!0}),ve(6,st,Wn("rain","\u6211\u4FC2\u60F3\u966A\u4F60\u5440\u3002\u4F60\u7540\u6211\u81EA\u5DF1\u63C0\u5416\u561B\u3002","\u5481\u4F60\u53EB\u6211\u7559\u4F4E\u5416\u561B\u3002")),ve(27,gt,"\u5C0D\u5514\u4F4F\u3002"),Ke(26,2.5,"rain",{weather:!0}),ve(6,st,"\u501F\u4F60\u689D\u6BDB\u5DFE\u569F\u62B9\u5413\u982D\u5416\u3002\u51CD\u6B7B\u5587\u3002")],"\u5927\u98A8\u5773\u843D\u5927\u96E8\u3002\u7D42\u65BC\u6709\u6642\u9593\u8B1B\u6E05\u695A\u3002"),Ds("\u526F\u99D5\u55F0\u689D\u6BDB\u5DFE","\u77F3\u6FB3\u30FB\u5927\u98A8\u5773","02:20",4,1,!0,!1,!1,2,[ve(18,gt,"\u5582\uFF0C\u689D\u6BDB\u5DFE\u5514\u4F7F\u9084\u5587\u3002","keys",{stamp:"\u5927\u98A8\u5773\u3000\uFF0F\u3000\u96E8\u505C"}),ve(17,st,"\u4F60\u67B6\u8ECA\u5514\u4FC2\u6F0F\u6C34\u54A9\uFF1F"),ve(18,gt,"\u6DE8\u4FC2\u4F60\u5750\u55F0\u908A\u6F0F\u556B\u3002"),ve(3,gt,"\u963F\u5A77\uFF0C\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F"),ve(4,st,"\u4F60\u53EF\u5514\u53EF\u4EE5\u63C0\u500B\u597D\u5572\u5605\u6642\u5019\u554F\uFF1F"),Ke(23,.83,"click"),ve(5,Wl,"\u5169\u67B6\u8ECA\u6E96\u5099\uFF0C\u56DE\u7A0B\u958B\u5587\uFF01","radio"),Nt("duel",2.87,"duel")],[ve(17,st,ts("\u4F60\u4E00\u904E\u7DDA\u5C31\u6253\u6B7B\u706B\u71C8\uFF0C\u505A\u4E5C\u5440\uFF1F","\u4F60\u982D\u5148\u55BA\u6211\u5F8C\u9762\u9583\u4E5C\u9B3C\u71C8\u5440\uFF1F","\u5582\uFF0C\u4F60\u982D\u5148\u554F\u6211\u55F0\u53E5\uFF0C\u518D\u554F\u591A\u6B21\u3002")),ve(18,gt,ts("\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u4F60\u4EF2\u672A\u7B54\u6211\u558E\u3002","\u807D\u671D\u540C\u6211\u4E00\u968A\uFF0C\u597D\u5514\u597D\uFF1F")),Ke(19,1.44,""),ve(17,st,"\u597D\u5440\u3002"),ve(18,gt,"\u2026\u2026\u5413\uFF1F"),ve(3,st,"\u6211\u8A71\u597D\u5440\uFF01\u4EF2\u5514\u5FEB\u5572\u53BB\u4EA4\u8868\uFF1F"),Ke(5,1.25,"camera",{slip:!0})],"\u8981\u4F62\u8FD4\u569F\uFF0C\u4ECA\u6B21\u81EA\u5DF1\u958B\u53E3\u3002"),Ds("\u807D\u57CB\u55F0\u9762","\u98DB\u9D5D\u5C71\u30FB\u5317\u6BB5","06:14",22,2,!1,!0,!1,0,[Ke(9,1.95,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u6E05\u6668\u8A66\u8DEF"}),ve(8,Un,"\u5582\uFF0C\u5169\u500B\u4E00\u9F4A\u8FD4\u569F\u98DF\u98EF\u5440\uFF01"),ve(29,st,"\u5F97\u5587\uFF0C\u6210\u500B\u5C71\u982D\u90FD\u807D\u5230\u5587\uFF01"),ve(28,gt,"\u4F60\u651E\u4F4F\u8ECA\u6703\u652F\u54AA\u505A\u4E5C\u5440\uFF1F"),ve(8,Un,"\u8A66\u54AA\u5440\u3002\u843D\u5230\u5C71\u8173\u8A18\u4F4F\u6435\u6211\uFF0C\u76D2\u5E36\u4EF2\u6709\u53E6\u4E00\u9762\u3002"),Nt("sweep",3.15,"pass")],[Vh(20,"\u53CD\u8F49\u9304\u97F3\u5E36","flip",{at:[53,53]}),Ke(21,1.2,"click"),ve(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u7B2C\u6642\u6211\u5927\u500B\uFF0C\u591C\u665A\u7B49\u6211\u63F8\u8ECA\u9001\u4F60\u8FD4\u5C4B\u4F01\u3002","tape",{signal:!0}),ve(20,"\u9304\u97F3\u5E36\u30FB\u8001\u7AC7","\u5481\u6211\u5750\u908A\u5440\uFF1F","radio",{signal:!0}),ve(22,"\u9304\u97F3\u5E36\u30FB\u7D30\u500B\u5605\u963F\u7FD4","\u4F60\u5750\u9694\u7C6C\u7793\u5416\u3002\u4F60\u6210\u65E5\u90FD\u8A71\u773C\u7793\u3002","tape",{signal:!0}),Ke(28,2.5,""),ve(8,Un,"\u6709\u5E7E\u5E74\u4F62\u6536\u5DE5\uFF0C\u665A\u665A\u55BA\u8ECA\u5EA6\u64AD\u5462\u6BB5\u3002"),ve(28,gt,"\u602A\u5514\u5F97\u4F62\u5514\u7540\u6211\u9304\u6B4C\u843D\u53BB\u3002"),Ke(9,1.9,"crowd")],"\u76D2\u5E36\u5605\u53E6\u4E00\u9762\uFF0C\u4EF2\u6709\u5EFF\u5E7E\u79D2\u3002"),Ds("\u7559\u76DE\u71C8","\u98DB\u9D5D\u5C71\u30FB\u8336\u5BEE\u5773","07:32",9,2,!0,!0,!1,3,[Ke(9,2.2,"crowd",{stamp:"\u98DB\u9D5D\u5C71\u3000\uFF0F\u3000\u96D9\u4EBA\u7D44\u6C7A\u8CFD"}),ve(8,"\u5927\u6703\u5EE3\u64AD","\u96D9\u4EBA\u7D44\uFF0C\u5169\u8ECA\u6642\u9593\u76F8\u52A0\u3002\u5FB7\u8A18\u8ECA\u623F\uFF0C\u4E8C\u5341\u56DB\u3001\u4E8C\u5341\u4E94\u865F\u3002","radio"),ve(29,st,"\u963F\u7FD4\uFF0C\u9663\u9593\u904E\u5497\u7DDA\u5514\u597D\u8D70\u5481\u5FEB\u3002"),ve(28,gt,"\u9EDE\u89E3\u5440\uFF1F"),ve(29,st,"\u6211\u60F3\u7747\u6E05\u695A\u4F60\u8F38\u55F0\u9663\u500B\u6A23\u3002"),Xl(28,"\u6700\u5F8C\u4E00\u8F49",["\u8F38\u55F0\u500B\u8CB7\u98EF\u3002","\u4F60\u904E\u5230\u6211\u5148\u8B1B\u3002"],"meal"),ve(29,st,Wn("meal","\u52A0\u5E95\u5440\uFF0C\u5514\u8A72\u3002","\u597D\uFF0C\u4F60\u8A18\u4F4F\u5440\u3002")),Nt("launch",2.6,"ignition")],[ve(10,st,ts("\u5F97\uFF0C\u7B97\u4F60\u5FEB\u3002\u4F60\u4FC2\u54AA\u6210\u665A\u5187\u7793\uFF0C\u6DE8\u4FC2\u7DF4\u55F0\u96BB\u5F4E\uFF1F","\u963F\u7FD4\uFF0C\u64F0\u904E\u569F\u5440\u3002\u6211\u60F3\u7747\u6E05\u695A\u5572\u3002","\u5F71\u5F35\u76F8\u5148\uFF0C\u4F01\u57CB\u5572\u5566\u3002"),"camera"),ve(28,gt,ts("\u6211\u4E00\u904E\u5B8C\u55F0\u96BB\u5F4E\u5C31\u671B\u93E1\uFF0C\u9A5A\u6B7B\u7540\u4F60\u8FFD\u5230\u3002","\u7747\u5920\u672A\u5440\uFF1F","\u4F60\u7747\u5413\u5F8C\u9762\u3002\u5FB7\u53D4\u53C8\u651E\u4F4F\u652F\u54AA\u3002")),ve(29,st,Wn("meal","\u884C\u5566\uFF0C\u8CB7\u98EF\u3002\u5FB7\u53D4\u55F0\u76D2\u8A18\u4F4F\u8D70\u8525\u3002","\u5FEB\u5572\u8FD4\u53BB\u5566\uFF0C\u5FB7\u53D4\u5BE6\u9913\u6B7B\u5587\u3002")),Ke(12,1.95,"shutter",{stamp:"\u8343\u7063\u3000\uFF0F\u3000\u4EA4\u8216\u524D\u4E00\u500B\u9418"}),ve(30,Un,"\u908A\u500B\u53EB\u5497\u4E09\u76D2\u4E7E\u7092\u725B\u6CB3\u5440\uFF1F"),ve(11,gt,"\u4F60\u8A71\u7167\u820A\u5416\u561B\u3002"),ve(30,Un,"\u6211\u98DF\u5497\u4E09\u5E74\u661F\u6D32\u7092\u7C73\u5587\u558E\uFF01"),Ke(12,1.4,"garage"),ve(11,gt,Wn("hello","\u807D\u65E5\u9593\u8216\u90FD\u5187\u57CB\uFF0C\u5F35\u5361\u7247\u53EF\u4EE5\u4E1F\u5497\u4F62\u5587\u3002","\u5582\uFF0C\u4F60\u500B\u96FB\u8A71\u2026\u2026\u6211\u5187\u522A\u5230\u35CE\u3002"),"end"),Ke(13,1.12,"keys"),ve(11,st,Wn("hello","\u6211\u7559\u4F4E\u55F0\u500B\uFF0C\u53C8\u5514\u4FC2\u8ECA\u623F\u96FB\u8A71\u3002","\u77E5\u5566\u3002\u5C0B\u665A\u97FF\u5497\u4E00\u8072\u4F60\u5C31\u807D\u5587\u3002")),ve(31,Un,"\u963F\u7FD4\uFF0C\u9580\u53E3\u76DE\u71C8\u672A\u7184\u558E\u3002","shutter"),ve(12,gt,"\u7559\u591A\u9663\u5566\u3002","garage"),Ke(31,3.7,"end",{last:!0})],"\u5169\u67B6\u8ECA\uFF0C\u6700\u5F8C\u4E00\u6B21\u7528\u540C\u4E00\u500B\u540D\u51FA\u8CFD\u3002")],Ax=[[Nt("sweep",3.35,"pass")],[Nt("duel",2.8,"duel"),Ke(24,.62,"click"),Nt("home",3.05,"pass")],[Nt("sweep",3.2,"pass",{weather:!0})],[Ke(23,.65,"ignition"),Nt("duel",2.7,"duel",{weather:!0}),Nt("home",2.9,"pass",{weather:!0})],[Nt("pass",2.55,"pass"),Ke(24,.8,"click"),Nt("home",2.65,"duel")],[Ke(28,1.56,"crowd")],[Nt("duel",3.15,"duel"),Ke(23,.56,"click"),Nt("pass",2.27,"pass"),Nt("home",3.47,"duel")]];Ar.forEach((i,e)=>i.raceShots=Ax[e]);var pt=i=>document.getElementById(i),Kh=pt("app"),rs=pt("over"),Hh=pt("cover"),Xh=pt("fx"),ns=Xh.getContext("2d"),Rr=(i,e,t)=>Math.max(e,Math.min(t,i)),Os=i=>("0"+i).slice(-2),Cf=i=>Os(Math.floor(i/6e4))+":"+Os(Math.floor(i/1e3)%60)+"."+("000"+i%1e3).slice(-3),qn=i=>i==null?"\u2014":Cf(Math.floor(i*1e3)),Rf=new FontFace("Race","url("+ART.race+")");document.fonts.add(Rf);Rf.load();var Cx={car:"M3 11l2-6h14l2 6v8h-3v-2H6v2H3zM3 11h18M6 14h2m8 0h2M2 9h2m16 0h2",gear:"M10 2h4l.7 2.6 2 .8L19 4l2 3-1.2 2.3.7 1.7 2 .8v3l-2.6.7-1 2 1 2-3 2-2-1.4-2 .6L12 23H9l-.6-2.8-1.6-.8-2.2.8-2-2.7 1.2-2L3 14l-2-.7v-3l2.7-.8.9-2-1-2 2.9-2.1 2.1 1.4 1-.4z M15.8 12a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 0 1 7.6 0",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",muted:"M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6",sound:"M2 9h5l5-4v14l-5-4H2zM16 8q4 4 0 8m3-11q6 7 0 14",story:"M2 5h20v15H2zM2 9h20M6 5L4 9m8-4-2 4m8-4-2 4M10 12l5 2.5L10 17z",duel:"M5 3v18M5 4q4-2 8 0t8 0v10q-4 2-8 0t-8 0M10 4v9m6-8v9M5 9q4-2 8 0t8 0",clock:"M10 2h4M12 2v3M19 5l2 2M12 13l4-4M20 13a8 8 0 1 1-16 0 8 8 0 0 1 16 0",right:"M8 4l8 8-8 8",left:"M16 4l-8 8 8 8",up:"M4 16l8-8 8 8",down:"M4 8l8 8 8-8",go:"M3 12h17m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",skip:"M4 5l9 7-9 7zM14 5l8 7-8 7M22 5v14",pause:"M8 5h2v14H8zM15 5h2v14h-2z",check:"M3 13l6 6L21 5",lock:"M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",pin:"M12 22S4.5 15 4.5 9A7.5 7.5 0 0 1 19.5 9C19.5 15 12 22 12 22M14.5 9a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",cam:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",bendL:"M18 21v-8q0-6-6-6H4m5-5L4 7l5 5",bendR:"M6 21v-8q0-6 6-6h8m-5-5 5 5-5 5",replay:"M5 4v6h6M5 10a8 8 0 1 1 0 6",play:"M6 4l13 8-13 8z",home:"M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7",hill:"M2 19L10 5l4 7 2-4 6 11zM8 10l3 2 2-2"},Kt=i=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Cx[i]+'"/></svg>',At=(i,e,t="",n="")=>'<button data-a="'+i+'" class="'+t+'" '+(n?'aria-label="'+n+'"':"")+">"+e+"</button>",is=(i,e,t)=>At(i,Kt(e),"round",t),Ra=Kt("go"),Ba=i=>'<div class="eyebrow">'+i+"</div>",ec=(i,e,t="")=>'<header class="top"><div class="row">'+At("back",Kt("left")+"\u8FD4\u56DE","back")+'<span class="topName">'+i+'<span class="en">'+e+'</span></span></div><div class="row">'+t+"</div></header>",Ia=[["T24","\u7DCB\u7D05","\u5747\u8861\u578B",155,5.78,10.68,"#dc1724"],["T24 S","\u66DC\u9ED1","\u9748\u6D3B\u578B",148,5.86,11.24,"#242937"],["R32","\u6708\u767D","\u9AD8\u901F\u578B",167,5.59,10.29,"#dfebef"]],Pa=[["\u5927\u5E3D\u5C71","TAI MO SHAN",3.4,"\u5C71\u9802\u505C\u8ECA\u5834","\u8343\u9326\u516C\u8DEF"],["\u77F3\u6FB3","SHEK O",3,"\u5927\u6F6D\u5CFD","\u5927\u98A8\u5773"],["\u98DB\u9D5D\u5C71","FEI NGO SHAN",3.3,"\u5317\u6BB5","\u8336\u5BEE\u5773"]],If=i=>i.route===1?i.reverse?"\u56DE\u7A0B":"\u53BB\u7A0B":i.reverse?"\u4E0A\u5C71":"\u4E0B\u5C71",Dr=i=>Pa[i.route][0]+" \xB7 "+If(i),jh=i=>(i.day?"\u6668\u5149":"\u591C\u9593")+" \xB7 "+(i.rain?"\u96E8\u5929":"\u4E7E\u5730"),Rx=i=>Dr(i)+"\u3000"+Pa[i.route][2].toFixed(2)+" km\u3000"+jh(i),La=null,Pf={},Ix={choices:{},ch:0,clears:{},end:!1,muted:!1,quality:1,assist:!0,cam:0,car:0,tune:0,times:{},auto:!1,mirror:!0,sectors:{},plays:0,wins:0},Te={...Ix};try{Object.assign(Te,JSON.parse(localStorage.getItem("np.night-pass.r2")||"{}"))}catch{}function Fs(){try{localStorage.setItem("np.night-pass.r2",JSON.stringify(Te))}catch{}}Sound.mute(Te.muted);var mt="home",Ni="",sn="story",St=Te.ch,Px="pre";var $l=2,gn=!1,Yn,Nn,Da,qh,rn,ci,rt,_t,Ns=0,Aa=0,Yh=1,Zh=0,ql,Kl=0,Us=0,Jh=0,Yl={route:0,reverse:!1,day:!1,rain:!1,ai:2},Lf="home",Cr={car:0,tune:0},Lr=-.87,Di=null,Bs=new Map,Li=new Set,Ua={throttle:0,brake:0},Ir=null;function Qh(){let i=innerWidth,e=innerHeight;Da=i<e,Yn=Math.max(i,e),Nn=Math.min(i,e),qh=Math.min(Yn/100,Nn/51),document.documentElement.style.fontSize=qh+"px",pt("game").classList.toggle("turn",Da),pt("game").style.width=Yn+"px",pt("game").style.height=Nn+"px",Xh.width=Yn,Xh.height=Nn,rn?.resize(Yn,Nn,Te.quality),(mt==="pause"||mt==="finish")&&rt&&rn.race(rt,0,Te.cam,Te.cam===1&&Te.mirror)}addEventListener("resize",Qh);Qh();function ks(){Bs.clear(),Li.clear(),Ir=null,Ua={throttle:0,brake:0},Di=null}function zs(i,e,t="",n="center",s=""){La?.dispose(),La=null,ks(),rs.innerHTML="",Ni="",ns.clearRect(0,0,Yn,Nn),rn?.scene&&i!=="race"&&i!=="garage"&&rn.clear(),mt=i,Hh.className=s,Hh.style.backgroundImage=t?"url("+ART[t]+")":"",Hh.style.backgroundPosition=n,Kh.innerHTML=e}function Pr(){Sound.scene("menu"),sn="story",gn=!1,zs("home",'<div class="homebg veil"></div><section class="screen enter"><div class="top homeTop">'+is("audio",Te.muted?"muted":"sound","\u97F3\u6548")+is("settings","gear","\u8A2D\u5B9A")+(!location.hostname.includes("androidplatform")&&document.fullscreenEnabled?is("full","full","\u5168\u87A2\u5E55"):"")+'</div><div class="mark"><img src="'+ART.logo+'" alt="\u6E2F\u5C71\u591C\u884C"><div class="en"><i class="slashes"></i>NIGHT PASS</div></div><nav class="nav">'+[["story","\u6545\u4E8B\u6A21\u5F0F","STORY"],["duel","\u5C71\u8DEF\u5C0D\u6C7A","VERSUS"],["clock","\u8A08\u6642\u6311\u6230","TIME ATTACK"]].map(([i,e,t])=>At(i,"<b>"+Kt(i)+e+'</b><span class="en">'+t+"</span>")).join("")+'</nav><div class="corner">'+At("garage",Kt("car")+"\u6211\u7684\u8ECA\u623F","smallBtn")+'<div class="en" style="margin-top:.7rem">'+Ia[Te.car][0]+" \xB7 "+["STOCK","GRIP","POWER"][Te.tune]+"</div></div></section>","hero","77% 50%")}function Na(){sn="story",gn=!1,Sound.scene("story");let i=Ar[St],e=St===6?"TEAM":i.ai?"DUEL":"SOLO";zs("selector",'<div class="veil darkside storyVeil"></div>'+ec("\u56DE\u7A0B\u7559\u71C8","STORY",At("watch",Kt("play")+"\u53EA\u770B\u5287\u60C5","smallBtn"))+'<div class="chS enter reelIntro">'+Ba("CHAPTER "+Os(St)+"\u3000/\u3000"+e)+"<h1>"+i.title+"</h1><p>"+i.tag+'</p><div class="sub">'+Kt("pin")+i.spot+'\u3000<span class="num">'+i.at+'</span></div></div><div class="chTail"><div><div class="tiny">\u5DF2\u5B8C\u6210 '+Object.keys(Te.clears).length+" / 7\u3000"+(Te.clears[St]?qn(Te.clears[St].time):"")+'</div><div class="chIdx">'+Ar.map((t,n)=>At("ch"+n,n>Te.ch?Kt("lock"):Os(n),(n===St?"on ":"")+(Te.clears[n]?"done":""),"\u7AE0\u7BC0 "+n)).join("")+'</div></div><div class="chBtns">'+(Te.clears[St]?At("brief","\u91CD\u8DD1","flat"):"")+At("chapter",(Te.clears[St]?"\u91CD\u6EAB\u7AE0\u7BC0":"\u958B\u59CB\u6545\u4E8B")+Ra,"primary")+"</div></div>","frame"+i.cover,"center 40%"),Oh(i)}function Ca(i="pre"){Px=i,Sound.scene("story"),zs("dialogue","");let e=Ar[St];La=gf({ch:e,chapter:St,part:i,watch:gn,choices:gn?Pf:Te.choices,outcome:gn?2:$l,getView:()=>tu(!0)?rn:null,exit:()=>{gn=!1,St=Math.min(Te.ch,St),Na()},done:()=>{gn||Fs(),i==="pre"?gn?($l=2,Ca("post")):ss():St===6?(gn||(Te.end=!0,Fs()),Lx()):(St++,gn?Ca():Na())}})}function Lx(){Sound.scene("story"),zs("end",'<div class="veil darkside"></div><div class="chS enter">'+Ba("NIGHT PASS\u3000 /\u3000 END")+'<h1>\u56DE\u7A0B\u7559\u71C8</h1><div class="sub">\u5168\u5287\u7D42</div></div><div class="chTail">'+At("home","\u56DE\u4E3B\u9078\u55AE","flat")+At("story","\u7AE0\u7BC0\u9078\u64C7"+Ra,"primary")+"</div>","frame31")}function eu(i,e,t){return'<div class="buttons">'+e.map((n,s)=>At(i+s,n,s===Number(t)?"on":"")).join("")+"</div>"}var Xn=(i,e,t,n)=>'<div class="buttonrow"><span>'+i+"</span>"+eu(e,t,n)+"</div>";function Dx(i){let e=os(i.route,i.reverse).points.filter((c,h)=>h%6===0),t=e.map(c=>-c.z),n=e.map(c=>c.x),s=Math.min(...t),r=Math.min(...n),a=Math.min(385/(Math.max(...t)-s),120/(Math.max(...n)-r)),o=e.map(c=>[13+(-c.z-s)*a,14+(c.x-r)*a].map(Math.round)),l=o.at(-1);return'<svg class="routeMap" viewBox="0 0 416 150" preserveAspectRatio="xMinYMid meet"><path d="M'+o.join(" L")+'" stroke="#ffffff" stroke-width="4.5"/><circle cx="'+o[0][0]+'" cy="'+o[0][1]+'" r="7" stroke="white" stroke-width="3" fill="#ef2621"/><rect x="'+(l[0]-6)+'" y="'+(l[1]-6)+'" width="13" height="13" fill="white" stroke="#141821"/></svg>'}var Fa=i=>[sn,i.route,+i.reverse,+i.day,+i.rain,i.ai,i.car,i.tune,+i.assist].join("."),Df=["\u91D1","\u9280","\u9285"];function Uf(i){let e=[123,112,134][i.route]*(i.reverse?1.028:1)*(i.rain?1.105:1);return[1,1.113,1.3].map(t=>Math.round(e*t))}function Nf(i,e){return'<div class="medals">'+Uf(i).map((t,n)=>'<span class="m'+n+(e&&e<=t?" earned":"")+'"><i>'+Df[n]+'</i><b class="num">'+qn(t).slice(0,5)+"</b></span>").join("")+"</div>"}function ss(){let i=sn==="story",e=i?Ar[St]:Yl,t=Pa[e.route];_t={...e,car:i?0:Te.car,tune:i?0:Te.tune,ai:sn==="clock"?0:e.ai,assist:Te.assist};let n=i?"\u51FA\u767C\u524D":sn==="clock"?"\u8A08\u6642\u6311\u6230":"\u5C71\u8DEF\u5C0D\u6C7A",s=i?"CH. "+Os(St)+" \u30FB "+e.title:sn==="clock"?"TIME ATTACK":"VERSUS",r=Te.times[Fa(_t)],a=Ba("ROUTE\u3000"+Os(e.route+1)+"\u3000/\u3000"+t[1])+"<h2>"+Dr(e)+'</h2><div class="sub">'+t[e.reverse?4:3]+"\u3000\u2192\u3000"+t[e.reverse?3:4]+"\u3000 /\u3000 "+t[2].toFixed(2)+" km</div>"+Dx(e)+'<div class="tiny">\u500B\u4EBA\u6700\u4F73\u3000 <b class="num" style="font-size:2.1rem">'+qn(r)+"</b></div>",o=i?'<div class="sub">'+jh(e)+'\u3000\uFF0F\u3000\u539F\u88DD T24</div><h2 style="font-size:3.15rem;margin:.4rem 0">'+(St===6?"\u62CD\u6A94\u3000\u963F\u5A77":e.ai?"\u5C0D\u624B\u3000\u963F\u5A77":"\u55AE\u4EBA\u4E0B\u5C71".replace("\u4E0B\u5C71",If(e)))+'</h2><p style="line-height:1.76;font-size:1.86rem;margin:0 0 .7rem">'+(St===6?"\u5169\u67B6\u8ECA\u7684\u6642\u9593\u76F8\u52A0\uFF0C\u5C31\u662F\u5FB7\u8A18\u7684\u6C7A\u8CFD\u6210\u7E3E\u3002":e.ai?"\u7387\u5148\u8D8A\u904E\u7D42\u9EDE\u7DDA\u5373\u53EF\u52DD\u51FA\uFF0C\u843D\u6557\u4EA6\u53EF\u7E7C\u7E8C\u5287\u60C5\u3002":"\u99DB\u5230\u7D42\u9EDE\u5C31\u80FD\u7E7C\u7E8C\u5287\u60C5\uFF0C\u6C92\u6709\u6642\u9650\u3002")+'</p><div class="tiny" style="line-height:1.66">\u5DE6\u624B\u6309\u65B9\u5411\uFF0C\u53F3\u624B\u6309\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002<br>\u5165\u5F4E\u524D\u6E1B\u901F\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002</div>':eu("route",Pa.map(l=>l[0]),e.route)+Xn("\u65B9\u5411","rev",e.route===1?["\u53BB\u7A0B","\u56DE\u7A0B"]:["\u4E0B\u5C71","\u4E0A\u5C71"],e.reverse)+Xn("\u6642\u6BB5","day",["\u591C\u9593","\u6E05\u6668"],e.day)+Xn("\u5929\u6C23","rain",["\u4E7E\u5730","\u96E8\u5929"],e.rain)+(sn==="duel"?Xn("\u5C0D\u624B","level",["\u65B0\u624B","\u9032\u968E","\u9AD8\u624B"],e.ai-1):Nf(_t,r));zs("brief",'<div class="veil menuBg"></div>'+ec(n,s,(i?"":At("garage",Kt("car")+Ia[_t.car][0]+"\u3000\u63DB\u8ECA","smallBtn"))+is("settings","gear","\u8A2D\u5B9A"))+'<section class="setup"><div class="route">'+a+'</div><div class="optionList">'+o+At("start","\u958B\u59CB\u6BD4\u8CFD"+Ra,"primary")+"</div></section>",i?"frame"+(e.day?9:e.ai?4:1):"sky"+(e.day?e.rain?3:2:e.route===1?1:0))}function tu(i=!1){if(rn)return!0;try{let e=pt("view"),t=null;try{t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{}return t?rn=new Gl(e):rn=new Xa(e),rn.resize(Yn,Nn,Te.quality),!0}catch(e){return i||(console.error(e),nu("\u7121\u6CD5\u958B\u555F 3D \u756B\u9762","\u8ACB\u958B\u555F\u700F\u89BD\u5668\u7684\u786C\u4EF6\u52A0\u901F\uFF0C\u6216\u8F49\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002")),!1}}function Tf(){if(!tu())return;let i=Cr.car,e=Ia[i],t=Cr.tune,n=(s,r,a)=>'<div class="stat"><span class="nameS">'+s+'</span><div class="bar"><i style="width:'+Math.round(r/a*100)+'%"></i></div><span class="num">'+Math.round(r)+"</span></div>";zs("garage",ec("\u6211\u7684\u8ECA\u623F","GARAGE",'<span class="tiny">\u62D6\u52D5\u8ECA\u8EAB\u65CB\u8F49\u8996\u89D2</span>')+'<div id="spin"></div><div class="garageInfo">'+Ba("NO. "+Os(i+1)+"\u3000/\u3000"+["BALANCE","AGILITY","SPEED"][i])+'<div class="garageName">'+e[0]+"</div><h3>"+e[1]+" \xB7 "+e[2]+"</h3>"+n("\u6975\u901F",e[3],180)+n("\u52A0\u901F",e[4]*13*(t===2?1.115:1),100)+n("\u6293\u5730",e[5]*7.5*(t===1?1.095:1),100)+eu("tune",["\u539F\u88DD","\u6293\u5730","\u52D5\u529B"],t)+'<div class="tiny">'+["\u539F\u88DD\u8A2D\u5B9A\uFF0C\u9069\u5408\u719F\u7FD2\u8DEF\u7DDA","\u6293\u5730\u529B\u63D0\u5347 9.5%","\u5F15\u64CE\u63A8\u529B\u63D0\u5347 11.5%"][t]+'</div></div><div class="carfoot"><div class="row">'+Ia.map((s,r)=>At("car"+r,'<span style="background:'+s[6]+'"></span><i class="en">'+s[0]+"</i>","swatch "+(i===r?"on":""))).join("")+"</div>"+At("equip","\u5957\u7528\u81F3\u81EA\u7531\u8CFD\u4E8B"+Kt("check"),"primary")+"</div>","","center","garageBg"),rn.garage(i),rn.showroom(Lr)}function Ef(){Ni="settings",rs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u99D5\u99DB\u8A2D\u5B9A'+is("close","close","\u95DC\u9589")+"</h2>"+Xn("\u756B\u8CEA","quality",["\u7701\u96FB","\u5E73\u8861","\u7D30\u7DFB"],Te.quality)+Xn("\u8F49\u5411\u8F14\u52A9","assist",["\u95DC\u9589","\u958B\u555F"],Te.assist)+Xn("\u9810\u8A2D\u8996\u89D2","cam",["\u8FFD\u8ECA","\u8ECA\u982D","\u9060\u666F"],Te.cam)+Xn("\u8ECA\u982D\u5F8C\u8996\u93E1","mirror",["\u95DC\u9589","\u958B\u555F"],Te.mirror)+Xn("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],Te.auto)+Xn("\u904A\u6232\u97F3\u6548","mute",["\u958B\u555F","\u975C\u97F3"],Te.muted)+'<div class="tiny">\u9375\u76E4\u3000\u65B9\u5411\u9375\u6216 WASD \u99D5\u99DB\u3000\u7A7A\u767D\u9375\u624B\u715E\u3000C \u5207\u63DB\u93E1\u982D<br>\u8CFD\u9053\u70BA\u539F\u5275\u5C01\u9589\u8CFD\u6BB5\u3002\u5287\u60C5\u89D2\u8272\u53CA\u8CFD\u4E8B\u7D14\u5C6C\u865B\u69CB\u3002</div></section></div>'}function nu(i,e){Ni="notice",rs.innerHTML='<div class="panelShade"><section class="panel"><h2>'+i+"</h2><p>"+e+'</p><div class="op">'+At("close","\u77E5\u9053\u4E86","primary")+"</div></section></div>"}function Ff(){Ni="",rs.innerHTML="",mt==="brief"&&ss(),mt==="home"&&Pr()}var Of=()=>'<div class="race"><div class="hudL">'+(rt.bot?'<div class="rank" id="rank"></div>':"")+'<div><span id="timer" class="clock">00:00.000</span><div id="loc" class="loc">'+Dr(_t)+'</div></div></div><div class="progress"><i id="progress"></i></div><div id="mirror"></div><div class="hudR">'+is("camera","cam","\u66F4\u63DB\u93E1\u982D")+is("pause","pause","\u66AB\u505C")+'</div><canvas id="map" width="240" height="280"></canvas><div id="turnHint"></div><div id="split" class="split"></div><div class="gauges"><div class="readout"><span id="speed">0</span><div><span id="gear" class="gear">1</span><span class="en units">km/h</span></div></div><div class="rpm"><i id="rpm"></i></div></div><div class="wheel"><button id="left" aria-label="\u5DE6\u8F49">'+Kt("left")+'</button><button id="right" aria-label="\u53F3\u8F49">'+Kt("right")+'</button></div><button class="hand" id="hand">\u624B\u715E</button><div id="pedal"><b>'+Kt("up")+(Te.auto?"\u81EA\u52D5":"\u6CB9\u9580")+"</b><b>\u715E\u8ECA"+Kt("down")+'</b></div><div id="count" class="big"></div><div id="hit"></div></div>',iu=[],Zl=0,Jl=0,$h="",Oa=0,su=0,jl=5,ru=0,Gh=!1,Wh=()=>new Promise(i=>requestAnimationFrame(i));async function Ux(){if(!tu())return;Sound.scene("race"),Sound.fx("go");let i=++Aa;if(mt="loading",ks(),Ni="",rs.innerHTML='<div class="splash"><div class="en">NIGHT PASS</div><h2>'+Dr(_t)+'</h2><div class="sub">'+jh(_t)+"\u3000 /\u3000"+Pa[_t.route][2].toFixed(2)+" km</div></div>",await Wh(),await Wh(),Aa===i)try{if(ci=os(_t.route,_t.reverse),rt=Va(ci,_t),rn.setup(ci,_t,rt),await rn.texturesReady(),Aa!==i||(rn.race(rt,0,Te.cam,Te.cam===1&&Te.mirror,3),await Wh(),Aa!==i))return;iu=[],Zl=Jl=0,$h="",ql=Te.times[Fa(_t)],Yh=1,Zh=Kl=Us=Jh=0,jl=5,ru=0,su=performance.now()+3210,Oa=performance.now(),Ns=-3.21,zs("race",Of()),tc(),document.hidden&&Ui()}catch(e){console.error(e),ss(),nu("\u8CFD\u4E8B\u8F09\u5165\u5931\u6557","\u8ACB\u5617\u8A66\u7701\u96FB\u756B\u8CEA\uFF0C\u7136\u5F8C\u91CD\u65B0\u958B\u8CFD\u3002")}}function Ui(){mt==="race"&&(mt="pause",ks(),Sound.scene("pause"),rs.innerHTML='<div class="panelShade"><section class="panel"><h2>\u6BD4\u8CFD\u66AB\u505C<span class="en">'+qn(rt.time)+"</span></h2><p>"+Rx(_t)+"</p><p>\u5165\u5F4E\u524D\u6536\u6CB9\u715E\u8ECA\uFF0C\u5F4E\u4E2D\u6309\u4F4F\u65B9\u5411\uFF0C\u51FA\u5F4E\u518D\u52A0\u901F\u3002<br>\u4E0A\u63A8\u6CB9\u9580\uFF0C\u4E0B\u62C9\u715E\u8ECA\u3002\u7A7A\u767D\u9375\u6216\u300C\u624B\u715E\u300D\u53EF\u8F14\u52A9\u6025\u8F49\u3002</p>"+Xn("\u81EA\u52D5\u6CB9\u9580","auto",["\u95DC\u9589","\u958B\u555F"],Te.auto)+'<div class="op">'+At("exit","\u96E2\u958B\u6BD4\u8CFD","flat")+At("retry","\u91CD\u65B0\u958B\u59CB","flat")+At("resume","\u7E7C\u7E8C"+Kt("play"),"primary")+"</div></section></div>")}function au(){mt==="pause"&&(rs.innerHTML="",mt="race",ks(),Sound.scene("race"),Oa=performance.now(),su=Oa+Math.max(0,-Ns)*1e3,Kh.innerHTML=Of(),jl=6,tc())}function Bf(){Aa++,rt=null,ci=null,Sound.scene(sn==="story"?"story":"menu"),ss()}function kf(){Te.cam=(Te.cam+1)%3,Fs(),ru=rt.time+1.45,tc()}function zf(){let i=Array.from(Bs.values()),e=(o,l,c)=>!!(i.includes(o)||Li.has(l)||Li.has(c)),t=e("left","ArrowLeft","KeyA"),n=e("right","ArrowRight","KeyD"),s=e("hand","Space","KeyX"),r=Li.has("ArrowDown")||Li.has("KeyS")?1:Ua.brake,a=r?0:Te.auto||Li.has("ArrowUp")||Li.has("KeyW")?1:Ua.throttle;for(let[o,l]of[["left",t],["right",n],["hand",s]])pt(o).classList.toggle("on",l);return pt("pedal").className=r?"brake":a?"gas":"",{steer:Number(n)-Number(t),throttle:a,brake:r,hand:s}}function Nx(){let i=pt("map").getContext("2d"),e=ci.points,t=rt.p,n=e[Math.floor(t.s/2)],s=n.dir;i.clearRect(0,0,240,280),i.save(),i.translate(120,221),i.rotate(-s);let r=i.createRadialGradient(0,0,10,0,0,222);r.addColorStop(0,"#fff"),r.addColorStop(.72,"#f8f4ee"),r.addColorStop(1,"#fbf7ee00"),i.beginPath();for(let a=Math.max(0,Math.floor(t.s/2)-18);a<Math.min(e.length,t.s/2+125);a+=2)i.lineTo((e[a].x-n.x)*1.22,(e[a].z-n.z)*1.22);if(i.lineCap="round",i.lineJoin="round",i.lineWidth=13,i.strokeStyle="#0005",i.stroke(),i.lineWidth=6,i.strokeStyle=r,i.stroke(),rt.bot&&Math.abs(rt.bot.s-t.s)<180){let a=e[Math.floor(rt.bot.s/2)];i.beginPath(),i.arc((a.x-n.x)*1.22+rt.bot.x,(a.z-n.z)*1.22,8,0,7),i.fillStyle="#ffc160",i.fill()}i.restore(),i.translate(120+t.x,221),i.rotate(t.yaw),i.beginPath(),i.moveTo(0,-19),i.lineTo(12,13),i.lineTo(0,8),i.lineTo(-12,13),i.closePath(),i.fillStyle="#fe2924",i.fill(),i.strokeStyle="#fff",i.lineWidth=2,i.stroke(),i.setTransform(1,0,0,1,0,0)}function Fx(){let i=rt.p,e=Math.floor(i.s/2),t=ci.points,n=0,s=0;for(let c=e;c<Math.min(e+57,t.length);c++){let h=t[c].k;if(n&&h*n<=0)break;Math.abs(h)>.0048&&(n||(s=(c-e)*2),Math.abs(h)>Math.abs(n)&&(n=h))}let r=fu(n,_t.rain,_t.car,_t.tune),a=n&&i.speed>r+2&&s<Math.max(14,(i.speed*i.speed-r*r)/248+19),o=pt("turnHint");o.className=a?"warn":"";let l=n?Kt(n>0?"bendR":"bendL")+(a?"\u715E\u8ECA":"")+"<b>"+r+"</b>":"";o._markup!==l&&(o.innerHTML=l,o._markup=l)}function tc(){let{p:i,bot:e,time:t}=rt;if(pt("timer").textContent=qn(t),pt("speed").textContent=Math.round(i.speed),pt("gear").textContent="D"+i.gear,pt("rpm").style.width=Rr(i.rpm/80,0,100)+"%",pt("loc").textContent=Dr(_t)+"\u3000"+((ci.length-i.s)/1e3).toFixed(2)+" km",pt("progress").style.width=100*i.s/ci.length+"%",pt("hit").style.opacity=Rr(i.impact*3,0,1),pt("mirror").className=Te.cam===1&&Te.mirror?"mirror":"",e){let s=i.s-e.s;pt("rank").innerHTML=(s>=0?1:2)+"<i> / 2</i><label>"+(s>0?"+":"")+s.toFixed(0)+" m</label>"}let n=Math.ceil(-Ns);for(n!==jl&&(jl=n,pt("count").innerHTML=n>3||n<0?"":"<span>"+(n||"GO")+"</span>",n>=0&&n<=3&&Sound.fx(n?"tick":"start"));i.s>=ci.length*(Us+1)/3&&Us<2;){let s=ci.length*(Us+1)/3,r=Jl+(t-Jl)*Rr((s-Zl)/Math.max(1e-5,i.s-Zl),0,1),a=Te.sectors[Fa(_t)]?.[Us],o=a==null?null:r-a;iu.push(r),Us++,Jh=t+2.5,$h="\u7B2C "+Us+" \u6BB5\u3000"+qn(r)+(o==null?"":"\u3000"+(o>0?"+":"")+o.toFixed(2)+" s"),pt("split").style.color=o==null?"white":o<=0?"#7effd6":"#ffd491"}Jl=t,Zl=i.s,Jh>t?pt("split").textContent=$h:pt("split").textContent=ru>t?["\u8FFD\u8ECA\u8996\u89D2","\u8ECA\u982D\u8996\u89D2","\u9060\u666F\u8996\u89D2"][Te.cam]:t>1.15&&t<7.4&&i.speed<4?"\u6309\u4F4F\u53F3\u4E0B\u65B9\u6CB9\u9580\u8D77\u6B65\u3000\uFF0F\u3000\u2191":"",Nx(),Fx()}function Ox(){let i=rt.p,e=rt.bot,t=rt.time;if($l=rt.won?0:1,Gh=ql==null||t<ql,Gh&&(Te.times[Fa(_t)]=t,Te.sectors[Fa(_t)]=iu.slice()),Te.plays++,e&&rt.won&&Te.wins++,sn==="story"){let l=Te.clears[St];Te.clears[St]={time:Math.min(t,l?.time??1/0),won:rt.won},Te.ch=Rr(Math.max(Te.ch,St+1),0,6)}Fs(),ks(),mt="finish",Sound.scene("finish"),Sound.fx(rt.won?"win":"loss");let n=(l,c)=>"<span>"+l+"<b>"+c+"</b></span>",s=Uf(_t).findIndex(l=>t<=l),r=sn==="story"&&St===6,a=r?"\u96D9\u4EBA\u7D44\u5B8C\u8CFD":e?rt.won?"\u7387\u5148\u885D\u7DDA":"\u7B2C\u4E8C\u540D":sn==="clock"&&s>=0?Df[s]+"\u724C\u9054\u6210":"\u5B8C\u6210\u8CFD\u6BB5",o=sn==="story"?At("post","\u7E7C\u7E8C\u5287\u60C5"+Ra,"primary"):At("exit","\u9078\u64C7\u8CFD\u9053"+Ra,"primary");Kh.innerHTML='<div class="veil menuBg"></div>'+ec("\u8CFD\u4E8B\u7D50\u679C","RESULTS",is("home","home","\u4E3B\u9078\u55AE"))+'<section class="summary enter"><div>'+Ba(Gh?"PERSONAL BEST":"FINISH")+"<h1>"+a+'</h1><div class="num">'+qn(t)+"</div>"+(sn==="clock"?Nf(_t,t):"")+'<div class="op">'+At("retry","\u518D\u8DD1\u4E00\u6B21","flat")+o+'</div></div><div class="stats"><h3>'+Dr(_t)+"</h3>"+(r?n("\u963F\u7FD4",qn(t))+n("\u963F\u5A77",qn(rt.otherTime()))+n("\u5FB7\u8A18\u5408\u8A08",Cf(Math.floor(t*1e3)+Math.floor(rt.otherTime()*1e3))):n("\u5EA7\u99D5",Ia[_t.car][0])+n("\u5148\u524D\u6700\u4F73",qn(ql))+(e?n("\u5C0D\u624B\u6642\u9593",qn(rt.otherTime())):""))+n("\u6700\u9AD8\u8ECA\u901F",Math.round(Kl)+" km/h")+n("\u78B0\u649E\u6B21\u6578",i.hit)+"</div></section>"}function Af(i,e){if(ns.clearRect(0,0,Yn,Nn),!e&&mt!=="home")return;let t=e?rt.p.speed:0;if(!(e&&!_t.rain)){ns.strokeStyle=e?"rgba(192,225,255,.28)":"rgba(175,211,255,.15)",ns.lineWidth=Math.max(.65,qh*.075),ns.beginPath();for(let n=0;n<(e?156:90);n++){let s=n*.48747%1,r=n*.614087%1,a=(r+i*(45e-5+s*45e-5))%1,o=(n*.72743+(1-a)*.077)%1,l=Nn*(.006+s*.022);ns.moveTo(o*Yn,a*Nn),ns.lineTo(o*Yn-l*.15+(o-.5)*t*.11,a*Nn+l+(a-.43)*t*.094)}ns.stroke()}}function Vf(i){requestAnimationFrame(Vf);let e=Math.max(1e-4,Math.min(.095,(i-Oa)*.001));if(Oa=i,mt==="home"){Ni||Af(i,!1);return}if(mt==="dialogue"){La?.tick(e,i);return}if(mt==="garage"){Di||(Lr+=e*.071),rn.showroom(Lr);return}if(mt!=="race")return;let t=zf();Ns<0?Ns=Math.min(0,(i-su)*.001):(Ns+=e,rt.step(e,t));let{p:n,bot:s}=rt;Kl=Math.max(Kl,n.speed),Yh!==n.gear&&(Yh=n.gear,Sound.fx("shift")),n.hit!==Zh&&(Zh=n.hit,Sound.fx("hit")),Sound.drive({speed:n.speed,rpm:n.rpm,throttle:t.throttle,brake:n.brake,slip:n.slip,rain:_t.rain,rival:s&&!s.finishTime?s.s-n.s:null}),rn.race(rt,e,Te.cam,Te.cam===1&&Te.mirror,Math.max(0,-Ns)),tc(),Af(i,!0),rt.done&&Ox()}function Ql(){if(Ni)return Ff(),!0;switch(mt){case"home":return!1;case"garage":Lf==="brief"?ss():Pr();break;case"selector":case"end":Pr();break;case"dialogue":La?.back();break;case"brief":sn==="story"?Na():Pr();break;case"loading":case"finish":Bf();break;case"race":Ui();break;case"pause":au();break}return!0}window.nightPassBack=Ql;window.nightPassPause=Ui;function Bx(i){Sound.unlock(),["chapter","post","watch"].includes(i)&&kl(!Te.muted),i!=="audio"&&Sound.fx("tap");let e=/^([a-z]+)(\d+)$/.exec(i);if(e){let t=e[1],n=+e[2];if(t==="ch"){n>Te.ch?nu("\u7AE0\u7BC0\u672A\u89E3\u9396","\u5B8C\u6210\u4E0A\u4E00\u500B\u8CFD\u6BB5\u5373\u53EF\u89E3\u9396\u3002\u9078\u300C\u53EA\u770B\u5287\u60C5\u300D\u53EF\u9023\u7E8C\u6B23\u8CDE\u6545\u4E8B\uFF0C\u4E0D\u6703\u8A18\u9304\u6210\u7E3E\u3002"):(St=n,Na());return}if(["quality","cam","assist","auto","mirror","mute"].includes(t)){t==="mute"?(Te.muted=!!n,Sound.mute(Te.muted),kl(!Te.muted)):t==="quality"||t==="cam"?(Te[t]=n,Qh()):Te[t]=!!n,Fs(),mt==="pause"?(mt="race",Ui()):Ef();return}if(t==="car"||t==="tune"){Cr[t]=n,Tf();return}t==="level"?Yl.ai=n+1:t==="route"?Yl.route=n:Yl[t==="rev"?"reverse":t]=!!n,ss();return}switch(i){case"home":Pr();break;case"back":Ql();break;case"story":St=Te.ch,Na();break;case"chapter":gn=!1,Ca();break;case"watch":gn=!0,Pf={...Te.choices},$l=2,Ca();break;case"post":gn=!1,Ca("post");break;case"duel":case"clock":sn=i,ss();break;case"brief":gn=!1,ss();break;case"garage":Lf=mt,Lr=-.93,Cr={car:Te.car,tune:Te.tune},Tf();break;case"equip":Te.car=Cr.car,Te.tune=Cr.tune,Fs(),Ql();break;case"settings":Ef();break;case"close":Ff();break;case"audio":Te.muted=!Te.muted,Fs(),Sound.mute(Te.muted),kl(!Te.muted),document.querySelector("[data-a=audio]").innerHTML=Kt(Te.muted?"muted":"sound");break;case"full":document.fullscreenElement?document.exitFullscreen()?.catch(()=>{}):document.documentElement.requestFullscreen()?.catch(()=>{});break;case"start":case"retry":Ux();break;case"pause":Ui();break;case"resume":au();break;case"exit":Bf();break;case"camera":kf();break}}document.addEventListener("click",i=>{let e=i.target.closest("button[data-a]");e&&(!Ni||rs.contains(e))&&mt!=="loading"&&Bx(e.dataset.a)});var Hf=i=>Da?[i.clientY,Nn-i.clientX]:[i.clientX,i.clientY];function Gf(i){let e=pt("pedal").getBoundingClientRect(),t=Da?(e.right-i.clientX)/e.width:(i.clientY-e.top)/e.height;Ua={throttle:t<.47?Rr((.49-t)*4.8,.52,1):0,brake:t>.53?Rr((t-.51)*4.8,.52,1):0}}document.addEventListener("pointerdown",i=>{Sound.unlock();let e=i.target.closest("#left,#right,#hand,#pedal,#spin");if(!(!e||Ni)){if(e.id==="spin"&&mt==="garage"){Di={id:i.pointerId,x:Hf(i)[0],angle:Lr},e.setPointerCapture(i.pointerId);return}mt==="race"&&(i.preventDefault(),e.setPointerCapture(i.pointerId),e.id==="pedal"?(Ir=i.pointerId,Gf(i)):Bs.set(i.pointerId,e.id))}});document.addEventListener("pointermove",i=>{if(Di&&i.pointerId===Di.id){Lr=Di.angle+(Hf(i)[0]-Di.x)*6/Yn;return}if(mt==="race"&&(i.pointerId===Ir&&Gf(i),["left","right"].includes(Bs.get(i.pointerId)))){let e=pt("left").parentElement.getBoundingClientRect();Bs.set(i.pointerId,(Da?i.clientY<(e.top+e.bottom)/2:i.clientX<(e.left+e.right)/2)?"left":"right")}});function kx(i){let e=Bs.has(i.pointerId)||Ir===i.pointerId;Bs.delete(i.pointerId),Ir===i.pointerId&&(Ua={throttle:0,brake:0},Ir=null),Di?.id===i.pointerId&&(Di=null),e&&mt==="race"&&zf()}for(let i of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(i,kx);document.addEventListener("contextmenu",i=>i.preventDefault());document.addEventListener("keydown",i=>{if(!i.repeat){if(i.code==="Escape"){i.preventDefault(),Ql();return}if(Sound.unlock(),i.code==="KeyP"&&["race","pause"].includes(mt)){mt==="pause"?au():Ui();return}mt==="race"&&(i.code==="KeyC"&&kf(),["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Space","KeyW","KeyA","KeyS","KeyD","KeyX"].includes(i.code)&&(i.preventDefault(),Li.add(i.code)))}});document.addEventListener("keyup",i=>Li.delete(i.code));addEventListener("blur",()=>{ks(),Ui()});document.addEventListener("visibilitychange",()=>{document.hidden&&(ks(),Ui())});pt("view").addEventListener("webglcontextlost",i=>{i.preventDefault(),Ui()});Pr();requestAnimationFrame(Vf);})();
