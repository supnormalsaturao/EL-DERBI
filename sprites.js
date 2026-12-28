// EL DERBI · motor de sprites pixel art 64x64 (sin imágenes: todo se dibuja aquí)
const S=64,TAU=Math.PI*2;
function hex2hsl(h){let r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255,M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m,s=d?d/(1-Math.abs(2*l-1)):0,H=0;if(d)H=M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4;return[H*60,s,l]}
function hsl(h,s,l){h=(h%360+360)%360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))))};return[f(0),f(8),f(4)]}
const toward=(h,t,a)=>{let d=((t-h+540)%360)-180;return h+Math.max(-a,Math.min(a,d))};
const rampCache={};
// 5 tonos + contorno: las sombras tiran a violeta y las luces a amarillo
function ramp(hex,far){const k=hex+(far?1:0);if(rampCache[k])return rampCache[k];let[h,s,l]=hex2hsl(hex);if(far){l*=.62;h=toward(h,260,12)}
 if(l>.84)s*=.42;else if(s>.75)s*=.86;const w=s<.08?.16:0;return rampCache[k]=[hsl(toward(w?250:h,260,26),s+w,l*.46),hsl(toward(w?250:h,260,14),s+w*.8,l*.72),hsl(h,s,l),hsl(toward(h,52,9),s*.95,l+(1-l)*.24),hsl(toward(h,52,16),s*.9,l+(1-l)*.52),hsl(toward(w?250:h,260,34),Math.min(.6,s+.1),Math.min(.13,l*.24))]}
class Grid{
 constructor(){this.px=new Array(S*S).fill(null);this.tone=new Int8Array(S*S);this.grp=new Int16Array(S*S).fill(-1);this.n=0}
 // grupo de formas que se funden entre sí; mat = ramp o función(x,y,forma,u)->ramp
 group(mat,shapes,o={}){const id=++this.n,mask=[];
  for(let y=1;y<S-1;y++)for(let x=1;x<S-1;x++){let best=-1e9,B=null,U=0,NX=0,NY=0,NZ=0;
   for(let i=0;i<shapes.length;i++){const[x1,y1,r1,x2=x1,y2=y1,r2=r1]=shapes[i],dx=x2-x1,dy=y2-y1,q=dx*dx+dy*dy;let u=q?((x+.5-x1)*dx+(y+.5-y1)*dy)/q:0;u=Math.max(0,Math.min(1,u));const r=r1+(r2-r1)*u,ex=x+.5-x1-dx*u,ey=y+.5-y1-dy*u,d2=ex*ex+ey*ey;if(d2>r*r)continue;const z=Math.sqrt(r*r-d2);if(z>best){best=z;B=i;U=u;NX=ex/r;NY=ey/r;NZ=z/r}}
   if(B===null)continue;const L=-.32*NX-.74*NY+.56*NZ;let t=L>.88?4:L>.6?3:L>.12?2:L>-.3?1:0;if(o.flat)t=Math.min(3,Math.max(1,t));
   const m=typeof mat=='function'?mat(x,y,B,U):mat;const i=y*S+x;mask.push([i,m,t])}
  const set=new Set(mask.map(a=>a[0]));
  for(const[i,m,t]of mask){let T=t;if(!o.noedge)for(const j of[i-1,i+1,i-S,i+S])if(!set.has(j)&&this.px[j]){T=0;break}this.put(i,m,T,id)}return id}
 put(i,m,t,id){this.px[i]=m;this.tone[i]=t;if(id)this.grp[i]=id}
 dot(x,y,m,t=2){x=Math.round(x);y=Math.round(y);if(x>0&&y>0&&x<S-1&&y<S-1)this.put(y*S+x,m,t,this.grp[y*S+x]>0?0:999)}
 poly(m,pts,t=2){let ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++)for(let x=1;x<S-1;x++){let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const[a,b]=pts[i],[e,f]=pts[j];if((b>y+.5)!=(f>y+.5)&&x+.5<(e-a)*(y+.5-b)/(f-b)+a)c=!c}if(c&&y>0&&y<S-1)this.put(y*S+x,m,t,998)}}
 rows(x,y,rows,map){rows.forEach((r,j)=>[...r].forEach((c,i)=>{const m=map[c];if(m)this.dot(Math.round(x)+i,Math.round(y)+j,m[0],m[1])}))}
 canvas(){const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),im=g.createImageData(S,S);
  for(let i=0;i<S*S;i++){let p=this.px[i],col=null;if(p)col=p[this.tone[i]];else{const x=i%S;for(const j of[i+S,x<S-1?i+1:-1,x?i-1:-1,i-S])if(j>=0&&j<S*S&&this.px[j]){col=this.px[j][5];break}}if(col){im.data.set(col,i*4);im.data[i*4+3]=255}}
  g.putImageData(im,0,0);c.cab=this.cab;return c}}
const DIG={1:['..#..','.##..','..#..','..#..','..#..','..#..','.###.'],2:['.###.','#...#','....#','..##.','.#...','#....','#####'],3:['####.','....#','....#','.###.','....#','....#','####.'],4:['#..#.','#..#.','#..#.','#####','...#.','...#.','...#.'],5:['#####','#....','####.','....#','....#','#...#','.###.'],6:['.###.','#....','#....','####.','#...#','#...#','.###.']};
const WHITE=ramp('#fff6e4'),INK=ramp('#2a2233'),GOLD=ramp('#ffc53d'),RED=ramp('#e2363f');
const CUERO=ramp('#8a4a2b'),CUERO2=ramp('#5d3024');
function num(g,cx,cy,n,m){const oscuro=m[2][0]>200&&m[2][1]>140,C=oscuro?INK:WHITE,D=oscuro?1:3;// número cosido: sombra + blanco
 DIG[n].forEach((r,j)=>[...r].forEach((c,i)=>{if(c=='#')g.dot(cx-1+i,cy-2+j,m,oscuro?3:0)}));DIG[n].forEach((r,j)=>[...r].forEach((c,i)=>{if(c=='#')g.dot(cx-2+i,cy-3+j,C,D)}))}
// tela que sigue el volumen del cuerpo: conserva el sombreado y se curva con la panza
function tela(g,id,cx,cy,o){const m=ramp(o.col);let lo=99,hi=-99;const set=[];
 for(let y=Math.round(cy-o.up);y<=Math.round(cy+o.dn);y++){const q=(y-cy)/11,sh=q*q*(o.comba||0)+(y-cy)*(o.incl||0),w=o.w+(o.vuelo||0)*(y-cy);for(let x=Math.round(cx+sh-w);x<=Math.round(cx+sh+w);x++){const i=y*S+x;if(g.grp[i]!=id)continue;const e=Math.min(x-Math.round(cx+sh-w),Math.round(cx+sh+w)-x);set.push([i,x,y,e])}}
 const has=new Set(set.map(a=>a[0]));for(const[i,x,y,e]of set){const t=g.tone[i],fin=!has.has(i+S)||!has.has(i+2*S);let M=m,T=Math.max(1,Math.min(3,t));if(e==0){M=m;T=0}else if(e==1){M=WHITE;T=Math.max(1,t)}else if(o.fleco&&fin){M=GOLD;T=x%2?3:1}else if(o.raya&&(x+y*0)%o.raya==0)T=Math.max(0,T-1);g.put(i,M,T,0)}
 for(const[i]of set)if(!has.has(i+S)&&g.grp[i+S]==id)g.tone[i+S]=Math.max(0,g.tone[i+S]-1)}
function silla(g,id,cx,top,cy,col,n){cx=Math.round(cx);
 for(let y=Math.round(cy);y<cy+14;y++)for(const x of[cx+1,cx+2,cx+3]){const i=y*S+x;if(g.grp[i]==id)g.put(i,CUERO2,x==cx+2?2:1,0)}
 tela(g,id,cx,cy,{col,up:11,dn:6.4,w:7,vuelo:.09,comba:-.6,fleco:1});
 g.group(CUERO,[[cx-5,top-.5,2.3,cx+4,top,2.1],[cx-6,top-2,1.7],[cx+5,top-1.6,1.5,cx+6,top-3,1]]);
 num(g,cx,cy+1,n,ramp(col))}
function foot(ph,cx,gy,st,lift){ph=(ph%1+1)%1;const d=.38;if(ph<d)return[cx+st*(.5-ph/d),gy];const q=(ph-d)/(1-d),e=q*q*(3-2*q);return[cx-st*.5+st*e,gy-lift*Math.sin(Math.PI*q)]}
function knee(hx,hy,fx,fy,a,b,s){let dx=fx-hx,dy=fy-hy,d=Math.hypot(dx,dy)||.01,m=a+b-.05;if(d>m){fx=hx+dx/d*m;fy=hy+dy/d*m;dx=fx-hx;dy=fy-hy;d=m}const c=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-c*c));return[hx+dx/d*c-dy/d*h*s,hy+dy/d*c+dx/d*h*s,fx,fy]}
function eye(g,x,y,mode,iris=INK){x=Math.round(x);y=Math.round(y);if(mode=='shut'){g.dot(x-1,y+1,INK,0);g.dot(x,y+2,INK,0);g.dot(x+1,y+2,INK,0);g.dot(x+2,y+1,INK,0);return}
 if(mode=='x'){for(const[a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])g.dot(x+a-1,y+b,INK,0);return}
 if(mode=='happy'){g.dot(x-1,y+1,INK,0);g.dot(x,y,INK,0);g.dot(x+1,y,INK,0);g.dot(x+2,y+1,INK,0);return}
 for(let b=0;b<4;b++)for(let a=0;a<3;a++)g.dot(x+a-1,y+b-1,a?iris:WHITE,a?0:3);g.dot(x+1,y-1,WHITE,4)}
function acc(g,k,x,y,c,t){// accesorios sobre la cabeza (x,y = coronilla)
 const m=ramp(c||'#e2363f');x=Math.round(x);y=Math.round(y);if(k=='copa')y=Math.max(y,11);
 if(k=='gorra')g.rows(x-8,y-5,['....aaaaaa.....','..abbbbbbbb....','.abbccbbbbbb...','.bbbccbbbbbbd..','.bbbbbbbbbbbddd','.ddddddddddddddd'],{a:[m,4],b:[m,2],c:[WHITE,3],d:[m,1]});
 if(k=='corona')g.rows(x-5,y-7,['a....a....a','aa..aaa..aa','abaabrbaaba','abbbbbbbbba','cccrcccrccc','ccccccccccc'],{a:[GOLD,4],b:[GOLD,2],c:[GOLD,1],r:[RED,3]});
 if(k=='gafas')g.rows(x-5,y,['kkkkkkkkkkkk','.kbwkk.kbwkk','.kbbkk.kbbkk','..kkk...kkk.'],{k:[INK,0],b:[m,2],w:[m,4]});
 if(k=='cinta')g.rows(x-6,y,['.aaaaaaaaa','bbwwbbbbbb','cccccccccc'],{a:[m,3],b:[m,2],w:[WHITE,3],c:[m,1]});
 if(k=='cresta'){for(let i=0;i<5;i++){const h=[7,10,11,9,6][i]+(t%2?0:1);g.group((X,Y,b,u)=>u>.6?ramp('#fff27a'):m,[[x-6+i*3,y+2,2.1,x-10+i*3.2,y-h,.7]])}}
 if(k=='cono')g.rows(x-7,y-13,['......aa.......','.....abbc......','.....abbc......','....wwwwwc.....','....wwwwww.....','...abbbbbbc....','...abbbbbbc....','..wwwwwwwwww...','..wwwwwwwwww...','.abbbbbbbbbbc..','.abbbbbbbbbbc..','ccccccccccccccc'],{a:[ramp('#ff7a1c'),4],b:[ramp('#ff7a1c'),2],c:[ramp('#ff7a1c'),1],w:[WHITE,3]});
 if(k=='uni')g.group((X,Y)=>(X+Y*2)%5<2?GOLD:WHITE,[[x+2,y+2,2.3,x+8,y-8,.6]]);
 if(k=='cuernos')for(const d of[-1,1])g.group(m,[[x+d*4,y+1,2,x+d*7,y-3,1.7],[x+d*7,y-3,1.6,x+d*6,y-8,.7]]);
 if(k=='aureola')g.rows(x-6,y-7,['...aaaaaa...','.aabbbbbbaa.','ab........ba','.bbbbbbbbbb.','...cccccc...'],{a:[GOLD,4],b:[GOLD,3],c:[GOLD,2]});
 if(k=='sombrero')g.rows(x-11,y-8,['.........aaaa..........','........abbbbc.........','.......abbbbbbc........','.......rrrrrrrr........','a.....bgbgbgbgbg.....c.','ab...bbbbbbbbbbbbb..cc.','.bbbbbbbbbbbbbbbbbbbc..','..cccccccccccccccccc...'],{a:[m,4],b:[m,3],c:[m,1],r:[RED,2],g:[ramp('#2e9e52'),3]});
 if(k=='birra'){g.group(m,[[x-2,y+2,6,x+2,y+2,6]]);for(const d of[-8,6])g.rows(x+d,y-5,['wwww','yyyy','yyyo','yyyo','oooo'],{w:[WHITE,4],y:[GOLD,3],o:[GOLD,1]});for(let q=0;q<6;q++)g.dot(x+8+(q>2?1:0),y+q,WHITE,q%2?3:1)}
 if(k=='tanga')g.rows(x-7,y-3,['..aaaaaaaaaaa..','.abbbabbbabbba.','aabbbbbbbbbbbaa','.a.bbbbbbbbb.a.','a....bbbbb....a'],{a:[m,4],b:[m,2]});
 if(k=='copa')g.rows(x-7,y-10,['...aaaaaaa....','...abbbbbc....','...abbbbbc....','...abbbbbc....','...abbbbbc....','...rrrrrrr....','...rrrrrrr....','aaaabbbbbbcccc','.cccccccccccc.'],{a:[INK,4],b:[INK,2],c:[INK,1],r:[m,3]});
 if(k=='naranja'){const o=ramp('#ff9a26');g.group(o,[[x,y-3,4.6]]);g.dot(x+1,y-8,ramp('#3f9b4a'),2);g.dot(x+2,y-9,ramp('#3f9b4a'),3);g.dot(x+3,y-9,ramp('#3f9b4a'),3)}
 if(k=='panuelo'){g.group((X,Y)=>(X*3+Y*5)%9==0?WHITE:m,[[x-3,y+2,4.6,x+2,y+.5,3.8],[x-5,y+5,3.2,x-7,y+9,2]]);g.dot(x-9,y+9,m,1);g.dot(x-10,y+11,m,2);g.dot(x-8,y+11,m,2)}}

const DRAW={
caballo(g,v,p){const run=p.pose=='run',lie=p.pose=='sleep',a=p.t*TAU,b=run?-2.4*Math.sin(a+.7):lie?17+Math.sin(a)*.5:Math.sin(a)*.6,k=run?2.2*Math.sin(a):0;
 const c=ramp(v.c),cf=ramp(v.c,1),mn=ramp(v.crin),sock=ramp(v.calcetin||v.c),sf=ramp(v.calcetin||v.c,1),hoof=ramp('#4b3a3a');
 const R=[19,32+b+k],C=[37,31+b-k];
 const leg=(hx,hy,ph,front,far)=>{if(lie){g.group(far?cf:c,[[hx,hy+4,4,hx+(front?9:-2),58,2.6],[hx+(front?9:-2),58,2.4,hx+(front?3:8),59,2]]);return}
  const f=run?foot(p.t+ph,hx+(front?3:-2),58.5,27,13):[hx+(far?3:-1),58.5],q=run?0:Math.hypot(f[0]-hx,f[1]-hy)/2+.35,n=knee(hx,hy,f[0],f[1],q||14,q||14.5,front?-1:1);const A=far?cf:c,K=far?sf:sock;
  g.group((x,y,B,u)=>B==2?hoof:B==1&&u>.45?K:A,[[hx,hy,front?4.6:6,n[0],n[1],2.5],[n[0],n[1],2.4,n[2],n[3]-1,1.7],[n[2]+.4,n[3],2,n[2]+1.6,n[3]+.3,1.9]])};
 leg(R[0]+4,R[1]+3,.12,0,1);leg(C[0]+1,C[1]+3,.6,1,1);
 // cola
 const w=i=>Math.sin(a*(run?1:1)-i*.9)*(run?2.6:1.2);const T=[];let px=R[0]-7,py=R[1]-5;for(let i=1;i<=5;i++){const nx=R[0]-7-i*(run?2.3:1.3),ny=R[1]-5+(run?i*1.3+w(i):i*4+w(i)*.4);T.push([px,py,1.8+i*.45-(i==5?1.6:0),nx,ny,2+i*.4-(i>3?1.5:0)]);px=nx;py=ny}g.group(mn,T);
 const hd=lie?[50,C[1]-8]:run?[50,C[1]-15+Math.sin(a+1)*1.3]:[48,C[1]-19+Math.sin(a)*.5],ns=lie?[58,C[1]-1]:run?[58,hd[1]+7]:[56,hd[1]+8];
 const spots=v.manchas?ramp(v.manchas):null;
 g.group(cf,[[hd[0]-1,hd[1]-3,2.2,hd[0]+1,hd[1]-9,.8]]);
 const id=g.group((x,y,B)=>spots&&B<2&&(Math.sin(x*.42+1)+Math.cos((y-b)*.5+x*.13))>.75?spots:c,[[R[0],R[1],9,C[0],C[1],8.4],[C[0],C[1],8.4,C[0]+3,C[1]-2,7],[C[0]+3,C[1]-4,7,hd[0]-1,hd[1]+1,4.6]]);
 silla(g,id,(R[0]+C[0])/2+1,(R[1]+C[1])/2-9,(R[1]+C[1])/2,p.col,p.n);
 leg(R[0]+1,R[1]+2,0,0,0);leg(C[0]+3,C[1]+2,.48,1,0);
 const bl=v.lucero?ramp(v.lucero):null;g.group((x,y,B,u)=>B==1&&u>.72?ramp(v.morro||'#5a4048'):bl&&(x-hd[0])*.7-(y-hd[1])>1.4?bl:c,[[hd[0],hd[1],5,hd[0]+2,hd[1]+1,4.6],[hd[0]+1,hd[1]+1,4.6,ns[0],ns[1],3]]);
 g.group(c,[[hd[0]-3,hd[1]-3,2.2,hd[0]-2.5,hd[1]-10,.8]]);
 for(let i=0;i<6;i++){const u=i/5,x=hd[0]-3+(C[0]-3-hd[0]+3)*u,y=hd[1]-4+(C[1]-9-hd[1]+4)*u;g.group(mn,[[x,y,2.9,x-(run?6:3)-Math.sin(a-i)*1.4,y+(run?1:4)+Math.sin(a-i*.8)*1.5,1]])}
 g.group(mn,[[hd[0]-2,hd[1]-5,2.2,hd[0]+3,hd[1]-2,1.1]]);
 g.dot(ns[0]+1,ns[1]-1,INK,0);g.dot(ns[0]-1,ns[1]+2,INK,0);g.dot(ns[0],ns[1]+2,INK,0);
 g.cab=hd;if(v.acc!='gafas'||p.eye)eye(g,hd[0]+2,hd[1]-1,p.eye);if(v.acc&&!(p.eye&&v.acc=='gafas'))acc(g,v.acc,hd[0]+1,v.acc=='gafas'?hd[1]-2:hd[1]-5,v.accC,p.f)},
gallina(g,v,p){let leg,lf;const run=p.pose=='run',lie=p.pose=='sleep',a=p.t*TAU,b=run?-Math.abs(Math.sin(a))*3+1:lie?9+Math.sin(a)*.5:Math.sin(a)*.7,k=run?Math.sin(a*2)*1.2:0;
 const c=ramp(v.c),cf=ramp(v.c,1),t2=ramp(v.cola),cr=ramp(v.cresta||'#e2363f');
 const pal=v.tipo=='paloma',pat=v.tipo=='pato',PI=pat?'#ff9a1f':pal?'#ef6b62':'#f29a2e';leg=ramp(PI);lf=ramp(PI,1);const L=(hx,ph,far)=>{if(lie)return;const m=far?lf:leg,f=run?foot(p.t+ph,hx+1,59,24,13):[hx,59],q=run?0:Math.hypot(f[0]-hx,59-46-b)/2+.3,n=knee(hx,46+b,f[0],f[1],q||9,q||9.5,1);g.group(far?cf:c,[[hx,45+b,5,(hx+n[0])/2,(46+b+n[1])/2,2.6]]);g.group(m,[[n[0],n[1],1.6,n[2],n[3]-1,1.2],[n[2]-2,n[3],1,n[2]+5,n[3]+.4,1]],{flat:1});g.dot(n[2]+1,n[3]-2,m,3);if(pat)g.group(m,[[n[2]-1,n[3],1.4,n[2]+6,n[3]+.3,1.5]],{flat:1})};
 L(32,.5,1);
 if(pat)g.group(t2,[[18,38+b,6,9,32+b+k,4],[9,32+b+k,3,6,26+b+k,1.4]]);else for(let i=pal?2:0;i<5;i++){const an=(pal?2.6:2.55)+i*.24+(run?Math.sin(a+i*.5)*.1:0),l=17+(i%2)*3;g.group(i%2?t2:ramp(v.cola2||v.cola),[[18,37+b,4,18+Math.cos(an)*l*.95,37+b-Math.sin(an)*l-4+i*.6,2.6]])}
 const hx=(run?46+k:44)+(pal&&run?Math.sin(a*2)*2.4:0)-(pal?1:0),hy=(lie?26:pal?23:20)+b*(run?.5:1)-(run?0:1);g.cab=[hx,hy];
 const pint=v.pintas?ramp(v.pintas):null;
 const id=g.group((x,y,B,u)=>pint&&((x*2+Math.round(y-b)*3)%11==0||(x*5+Math.round(y-b))%13==0)?pint:v.cuello&&y<33+b&&x>32?ramp(y<29+b?v.cuello:v.cuello2||v.cuello):c,[[23,40+b,10.5,34,41+b,11.5],[35,38+b,10,hx-1,hy+5,6],[21,38+b,9,17,34+b,5]]);
 tela(g,id,34,41+b,{col:p.col,up:7.5,dn:13,w:7,comba:-1.6,incl:-.1});for(let q=0;q<=9;q++){const X=Math.round(39+q*.35),Y=Math.round(33+b-q),X2=Math.round(29-q*1.1),Y2=Math.round(34+b-q*.35);for(const[a,c2]of[[X,Y],[X+1,Y],[X2,Y2],[X2,Y2+1]])if(g.grp[c2*S+a]==id)g.put(c2*S+a,ramp(p.col),1,0)}num(g,35,41+b,p.n,ramp(p.col));L(27,0,0);
 const fl=run?Math.sin(a*2)*7:0;g.group((x,y,B)=>B==2?t2:c,[[23,37+b,5.5,15,40+b-fl,4],[20,38+b,4.5,11,43+b-fl*1.2,2.6],[16,41+b-fl*.8,3.4,8,44+b-fl*1.3,1.6]]);
 if(!pal&&!pat&&(!v.acc||v.acc=='gafas'))g.group(cr,[[hx-4,hy-6,2.6],[hx,hy-8,3],[hx+4,hy-6,2.4]]);
 g.group(v.cab?ramp(v.cab):c,[[hx,hy,pal?5.8:6.6,hx-1,hy+4,pal?5.4:6]]);
 if(pat){g.group(leg,[[hx+6,hy+3,2.8,hx+14,hy+4,2.2]]);g.dot(hx+9,hy+2,INK,0);for(let q=7;q<15;q++)g.dot(hx+q,hy+4.4,leg,0)}else if(pal){g.group(ramp('#5b5364'),[[hx+5,hy+2,2.3,hx+10,hy+3.6,1]]);g.dot(hx+6,hy,WHITE,4);g.dot(hx+7,hy,WHITE,3)}else{g.poly(leg,[[hx+5,hy-2],[hx+13,hy+1.4],[hx+5,hy+2]],3);g.poly(leg,[[hx+5,hy+2],[hx+11,hy+2.6],[hx+5,hy+5]],1)}
 if(!pal&&!pat)g.group(cr,[[hx+5,hy+6,2,hx+4.5,hy+9+(run?Math.sin(a*2):0),2]]);
 g.dot(hx-1,hy+3,ramp('#ff8f8f'),3);g.dot(hx,hy+3,ramp('#ff8f8f'),3);
 if(v.acc)acc(g,v.acc,hx,hy-6,v.accC,p.f);eye(g,hx+2,hy-1,p.eye)},
mapache(g,v,p){const run=p.pose=='run',lie=p.pose=='sleep',a=p.t*TAU,b=run?-2.6*Math.sin(a+.6):lie?9+Math.sin(a)*.5:Math.sin(a)*.6,k=run?2.4*Math.sin(a):0;
 const c=ramp(v.c),cf=ramp(v.c,1),d=ramp(v.o),df=ramp(v.o,1),w=ramp(v.cl);
 const R=[20,42+b+k],C=[37,41+b-k];
 const L=(hx,hy,ph,fr,far)=>{if(lie){g.group(far?df:d,[[hx+3,58,2.6,hx+8,59,2.3]]);return}const f=run?foot(p.t+ph,hx+(fr?2:-1),58.5,22,9):[hx,58.5],q=run?0:Math.hypot(f[0]-hx,f[1]-hy)/2+.3,n=knee(hx,hy,f[0],f[1],q||9,q||9.5,fr?-1:1);g.group((x,y,B,u)=>B?(far?df:d):far?cf:c,[[hx,hy,4.8,n[0],n[1],3],[n[0],n[1],2.8,n[2],n[3]-1,2.1],[n[2],n[3],2.1,n[2]+2.6,n[3]+.2,1.8]])};
 L(R[0]+4,R[1]+4,.12,0,1);L(C[0]+1,C[1]+4,.58,1,1);
 let px=R[0]-6,py=R[1]-2;const T=[];for(let i=1;i<=6;i++){const an=(run?2.62:2.5)-i*.09+Math.sin(a-i*.7)*(run?.16:.08),nx=px+Math.cos(an)*3.4,ny=py-Math.sin(an)*(run?3.9:4.6);T.push([px,py,[4,5,5.8,6,5.4,4][i-1],nx,ny,[5,5.8,6,5.4,4,2.2][i-1]]);px=nx;py=ny}g.group((x,y,B)=>B%2?d:c,T.map(s=>s.map((n,i)=>i%3==0?Math.max(7,n):n)));
 const id=g.group((x,y,B)=>y-b>47?w:c,[[R[0],R[1],9.5,C[0],C[1],9]]);
 tela(g,id,31.5,R[1]-k,{col:p.col,up:13,dn:13,w:8.5,comba:-1.2});num(g,31,R[1]-k-1.5,p.n,ramp(p.col));L(R[0]-1,R[1]+4,0,0,0);L(C[0]+3,C[1]+4,.46,1,0);
 const hx=46,hy=(lie?29:run?31:29)+b*.9-k*.4;g.cab=[hx,hy];
 g.group((x,y,B,u)=>B?d:c,[[hx-6,hy-7,3.8],[hx-6,hy-7,2]]);g.group((x,y,B)=>B?ramp('#ffb1b8'):c,[[hx+6,hy-7,3.6],[hx+6,hy-6.6,1.7]]);
 g.group((x,y,B)=>{const X=x+.5-hx,Y=y+.5-hy;if(B==2)return w;if(Y>-1.6+Math.abs(X-2)*.12&&Y<3.6+Math.abs(X-2)*.16&&Math.abs(X-2)>.9)return d;if(Y>-4.4&&Y<4&&Math.abs(X-2)>1.5)return w;if(Y>3)return w;return c},[[hx,hy,9.6,hx+1,hy+1,9],[hx-5,hy+3,6,hx-8,hy+5,3],[hx+7,hy+4,4.2,hx+9,hy+4.6,3.2]]);
 g.group(INK,[[hx+11.5,hy+2.6,1.9]]);g.dot(hx+11,hy+1,WHITE,3);g.dot(hx+8,hy+7,INK,0);g.dot(hx+7,hy+7,INK,0);
 if(p.eye){const W2=p.eye;for(const X of[-2,5]){eye(g,hx+X,hy,'');for(let y=-1;y<3;y++)for(let x=-1;x<2;x++)g.dot(hx+X+x,hy+y,d,1);const m=w;if(W2=='shut')for(let i=-1;i<2;i++)g.dot(hx+X+i,hy+1,m,3);else if(W2=='happy'){g.dot(hx+X-1,hy+1,m,3);g.dot(hx+X,hy,m,3);g.dot(hx+X+1,hy+1,m,3)}else for(const[i,j]of[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]])g.dot(hx+X+i,hy+j,m,4)}}
 else{eye(g,hx-2,hy,'');eye(g,hx+5,hy,'')}
 if(v.acc)acc(g,v.acc,hx,hy-8,v.accC,p.f)},
cabra(g,v,p){CUA(g,v,p,{R:[19,39,7.6],C:[37,38,7.4],seg:9.6,st:25,lift:12,w:[4.4,2.2,1.7],pata:'#4b3a3a',hd:[48,23],crouch:13})},
cerdo(g,v,p){CUA(g,v,p,{R:[20,42,10.6],C:[35,42,10.4],seg:7,st:21,lift:8,w:[4.8,2.9,2.3],pata:'#8a4a55',hd:[46,37],crouch:7})},
carpincho(g,v,p){CUA(g,v,p,{R:[18,41,10.6],C:[34,41,10],seg:7.4,st:21,lift:8,w:[4.8,2.8,2.2],pata:'#4a3630',hd:[46,32],crouch:8})},
rana(g,v,p){const run=p.pose=='run',lie=p.pose=='sleep',a=p.t*TAU,air=run?Math.max(0,Math.sin(a)):0,sq=run?Math.max(0,-Math.sin(a)):0,y0=-air*15+sq*3+(lie?4:run?0:Math.sin(a)*.6),c=ramp(v.c),cf=ramp(v.c,1),w=ramp(v.cl),sp=v.manchas&&ramp(v.manchas);
 const L=(dx,far)=>{const A=far?cf:c,hx=20+dx,hy=48+y0,fx=air>.1?hx-14*air:hx+2,fy=air>.1?55+y0+air*7:58.6,n=air>.1?[hx-4*air+2,hy+7]:[hx-9,51+y0*.5];g.group(A,[[hx,hy,6.4,n[0],n[1],4],[n[0],n[1],3.4,fx,fy-1,2.2],[fx-1,fy,1.6,fx+(air>.1?-6:8),fy+(air>.1?3:0),1.3]]);const q=39+dx,z=48+y0,ex=q+(air>.1?9*air:1),ey=air>.1?z+7-air*4:58.6;g.group(A,[[q,z,3.8,ex,ey-1,2.1],[ex-1,ey,1.5,ex+5,ey,1.3]])};
 L(5,1);const id=g.group((x,y,B)=>y-y0>50?w:sp&&((x*3+Math.round(y-y0)*7)%23<4&&(x+Math.round(y-y0)*2)%9<5)?sp:c,[[19,47+y0,9,34,42+y0,11.5]]);tela(g,id,28,44+y0,{col:p.col,up:14,dn:14,w:7,comba:-1.4});num(g,28,43+y0,p.n,ramp(p.col));L(0,0);
 const hx=43,hy=35+y0;g.cab=[hx,hy-3];g.group((x,y)=>y>hy+4?w:c,[[hx-3,hy+2,9.6,hx+5,hy+2,8.6],[hx+7,hy-7,4.8],[hx-3,hy-7,4.8]]);
 for(let x=-2;x<15;x++)g.dot(hx+x,hy+4+(x<1||x>12?-1:0),INK,0);g.dot(hx+11,hy,INK,0);g.dot(hx+1,hy+2,ramp('#ff8f8f'),3);g.dot(hx+2,hy+2,ramp('#ff8f8f'),3);
 for(const X of[-3,7]){if(!p.eye)g.group(WHITE,[[hx+X,hy-7.2,3.2]],{noedge:1,flat:1});eye(g,hx+X,hy-7,p.eye)}if(run&&air>.6){const R2=ramp('#ff6f91');g.group(R2,[[hx+9,hy+5,1.8,hx+13,hy+9,2]])}
 if(v.acc)acc(g,v.acc,hx+(v.acc=='gafas'?2:2),v.acc=='gafas'?hy-9:hy-10,v.accC,p.f)},
caracol(g,v,p){const run=p.pose=='run',lie=p.pose=='sleep',a=p.t*TAU,q=run?Math.sin(a):0,b=run?-Math.abs(Math.sin(a))*2:0,c=ramp(v.c),sh=ramp(v.concha),s2=ramp(v.concha2);
 const hx=52+q*2,hy=(lie?48:40)+Math.sin(a)*(run?1.5:.6);g.cab=[hx-1,hy-9];
 g.group((x,y)=>y>57?ramp(v.cl||v.c):c,[[7-q*2,58,1.6,20,55,4.6],[20,55,4.6,44+q*2,54.5,5],[44+q*2,54,5,hx,hy+2,5],[hx,hy+2,5.4,hx+2,hy+1,5.4]]);
 if(run)for(let i=0;i<4;i++){const X=12+i*10+Math.sin(a+i*1.6)*3;g.group(ramp(v.zapa||'#e2363f'),[[X,58.4-Math.max(0,Math.sin(a+i*1.6))*3,2,X+4,59-Math.max(0,Math.sin(a+i*1.6))*3,1.6]])}else if(!lie)for(let i=0;i<4;i++)g.group(ramp(v.zapa||'#e2363f'),[[12+i*10,58.4,2,16+i*10,59,1.6]]);
 const X=25-q,Y=37+b;const id=g.group((x,y)=>{const dx=x+.5-X,dy=y+.5-Y,d=Math.hypot(dx,dy),t=(Math.atan2(dy,dx)/TAU+d/7.4)%1;return(t+1)%1<.24?s2:sh},[[X,Y,16.4]]);
 const cl=[[X-5,Y+4],[X+3,Y+2]];tela(g,id,X+1,Y+2,{col:p.col,up:20,dn:20,w:6.6,comba:-1});num(g,X+1,Y+1,p.n,ramp(p.col));
 if(!lie){for(const d of[-3,4]){const ex=hx+d+q,ey=hy-13+Math.sin(a+d)*1;g.group(c,[[hx+d*.6,hy-2,1.7,ex,ey,1.4]]);g.group(WHITE,[[ex,ey-1,3.2]],{flat:1});if(p.eye)eye(g,ex,ey-2,p.eye);else{g.dot(ex+1,ey-1,INK,0);g.dot(ex+2,ey-1,INK,0);g.dot(ex+1,ey-2,INK,0);g.dot(ex+2,ey-2,INK,0)}}}else{g.dot(hx+1,hy,INK,0);g.dot(hx+2,hy+1,INK,0);g.dot(hx+3,hy+1,INK,0);g.dot(hx+4,hy,INK,0)}
 g.dot(hx+4,hy+4,INK,0);g.dot(hx+5,hy+4,INK,0);g.dot(hx+6,hy+3,INK,0);if(v.acc)acc(g,v.acc,X,Y-15,v.accC,p.f)}};
DRAW.paloma=DRAW.pato=DRAW.gallina;
// cuadrúpedos: cabra, cerdo y carpincho comparten esqueleto
function CUA(g,v,p,o){const T=v.tipo,run=p.pose=='run',lie=p.pose=='sleep',a=p.t*TAU,b=run?-2.2*Math.sin(a+.7):lie?o.crouch+Math.sin(a)*.5:Math.sin(a)*.6,k=run?2*Math.sin(a):0,c=ramp(v.c),cf=ramp(v.c,1),pt=ramp(o.pata),sp=v.manchas&&ramp(v.manchas),pf=v.pata&&ramp(v.pata);
 const R=[o.R[0],o.R[1]+b+k],C=[o.C[0],o.C[1]+b-k],[w0,w1,w2]=o.w;
 const L=(hx,hy,ph,fr,far)=>{const A=far?cf:c;if(lie){g.group(A,[[hx,hy+3,w0-.6,hx+7,58,2.4]]);return}const f=run?foot(p.t+ph,hx+(fr?2:-1),58.5,o.st,o.lift):[hx+(far?2:0),58.5],q=run?0:Math.hypot(f[0]-hx,f[1]-hy)/2+.3,n=knee(hx,hy,f[0],f[1],q||o.seg,q||o.seg+.4,fr?-1:1);g.group((x,y,B,u)=>B==2?pt:B&&u>.4&&pf?pf:A,[[hx,hy,w0,n[0],n[1],w1],[n[0],n[1],w1,n[2],n[3]-1,w2],[n[2]+.3,n[3],w2+.1,n[2]+1.5,n[3]+.2,w2]])};
 L(R[0]+4,R[1]+4,.12,0,1);L(C[0]+1,C[1]+4,.6,1,1);
 if(T=='cabra')g.group(c,[[R[0]-6,R[1]-4,2.6,R[0]-11,R[1]-9+Math.sin(a*2)*1.5,1.4]]);
 if(T=='cerdo')for(let i=0;i<9;i++){const q=i*.8+Math.sin(a)*.3;g.group(c,[[R[0]-11-i*.35+Math.cos(q)*2.4,R[1]-5+Math.sin(q)*2.6,1.1]],{noedge:1})}
 const hd=[o.hd[0]+(run?1:0),o.hd[1]+b*(T=='cabra'?.9:1)-k*.6+(run&&T=='cabra'?2:0)];g.cab=hd;
 const mat=(x,y,B)=>sp&&(Math.sin(x*.5+2)+Math.cos((y-b)*.55+x*.17))>.8?sp:v.panza&&y-b>o.R[1]+5?ramp(v.panza):c;
 const nk=T=='cabra'?[[C[0],C[1],o.C[2],C[0]+3,C[1]-2,6],[C[0]+3,C[1]-3,6,hd[0]-1,hd[1]+3,4]]:[[C[0],C[1],o.C[2],hd[0]-2,hd[1]+2,7]];
 const id=g.group(mat,[[R[0],R[1],o.R[2],C[0],C[1],o.C[2]],...nk]);const mx=(R[0]+C[0])/2+(T=='cabra'?0:1),my=(R[1]+C[1])/2;
 if(T=='toro');else if(T=='cabra')silla(g,id,mx,my-7.6,my,p.col,p.n);else{tela(g,id,mx,my,{col:p.col,up:14,dn:14,w:7.6,comba:-1.1});num(g,mx,my-1,p.n,ramp(p.col))}
 L(R[0]+(T=='cabra'?1:-1),R[1]+4,0,0,0);L(C[0]+(T=='cabra'?2:4),C[1]+4,.47,1,0);
 const[hx,hy]=hd;
 if(T=='toro'){const cu=ramp('#f0e2c0');g.group(cu,[[hx-2,hy-7,2.6,hx-1,hy-14,2],[hx-1,hy-14,1.9,hx+5,hy-18,.8]]);g.group(c,[[hx-2,hy,8.4,hx+3,hy+2,7.4],[hx+3,hy+3,6.4,hx+7,hy+7,4.6]]);g.group(cu,[[hx+3,hy-7,2.4,hx+7,hy-12,1.8],[hx+7,hy-12,1.7,hx+11,hy-15,.8]]);g.group(ramp('#6a4a50'),[[hx+7,hy+8,3.6]]);g.dot(hx+9,hy+7,INK,0);g.dot(hx+6,hy+8,INK,0);g.group(GOLD,[[hx+9,hy+11,1.8]]);eye(g,hx+4,hy-1,'',RED);g.group(c,[[R[0]-9,R[1]-7,1.6,R[0]-14,R[1]+4+Math.sin(a*2)*3,1.2]]);return}
 if(T=='cabra'){const cu=ramp(v.cuerno||'#d9c39a');g.group(cu,[[hx-1,hy-4,2.3,hx-5,hy-10,2],[hx-5,hy-10,1.9,hx-10,hy-11,1.4],[hx-10,hy-11,1.3,hx-13,hy-8,.7]]);g.group((x,y,B,u)=>B==1&&u>.75?ramp(v.morro||'#5a4048'):c,[[hx,hy,5.2,hx+2,hy+1,4.8],[hx+2,hy+2,4.4,hx+9,hy+6,3]]);g.group(ramp(v.barba||v.c),[[hx+6,hy+8,2,hx+4,hy+15+Math.sin(a*2),.8]]);g.group(cf,[[hx-3,hy-1,2.2,hx-8,hy+4+Math.sin(a*2)*1.5,1.6]]);g.dot(hx+10,hy+4,INK,0);g.dot(hx+8,hy+8,INK,0);g.dot(hx+7,hy+8,INK,0);eye(g,hx+2,hy-1,p.eye,ramp('#6a4a10'))}
 if(T=='cerdo'){const m2=ramp(v.morro||'#ff9fb0');g.group(cf,[[hx+3,hy-7,3.2,hx+5,hy-10,1.6]]);g.group(sp?mat:c,[[hx,hy,8.8,hx+2,hy+1,8.4]]);g.group(c,[[hx-5,hy-6,3.4,hx-8,hy-2+Math.sin(a*2),1.8]]);g.group(m2,[[hx+9,hy+2,4.2,hx+11,hy+2,4]]);for(const d of[0,3]){g.dot(hx+10+d,hy+1,INK,0);g.dot(hx+10+d,hy+2,INK,0)}g.dot(hx+7,hy+7,INK,0);g.dot(hx+6,hy+7,INK,0);g.dot(hx+5,hy+6,INK,0);eye(g,hx+3,hy-3,p.eye)}
 if(T=='carpincho'){const m2=ramp(v.morro||'#5b3d30');g.group(cf,[[hx-3,hy-7,2.4]]);g.group((x,y,B,u)=>B&&u>.62?m2:c,[[hx-2,hy,8,hx+3,hy+1,7.4],[hx+3,hy+1,7.4,hx+10,hy+3,5.4]]);g.group(c,[[hx-5,hy-6,2.6]]);g.dot(hx+14,hy,INK,0);g.dot(hx+13,hy,INK,0);for(let i=0;i<5;i++)g.dot(hx+9+i,hy+6,INK,0);for(let i=0;i<9;i++)g.dot(R[0]-6+i*3,R[1]-5+(i*5)%9,c,1);eye(g,hx+1,hy-2,p.eye)}
 if(v.acc)acc(g,v.acc,hx+1,v.acc=='gafas'?hy-3:hy-(T=='cabra'?5:T=='cerdo'?8:7),v.accC,p.f)}
const POSES={run:[8],idle:[4],sleep:[4,'shut'],dizzy:[4,'x'],win:[4,'happy'],hurt:[8,'x']};
function makeSprites(v,col,n){const s={};for(const k in POSES){let c;Object.defineProperty(s,k,{get(){if(c)return c;const[N,e]=POSES[k],po=k=='hurt'?'run':k=='sleep'?'sleep':k=='run'?'run':'idle';c=new Array(N);for(let f=0;f<N;f++){let q;Object.defineProperty(c,f,{get(){if(q)return q;const g=new Grid();DRAW[v.tipo](g,v,{pose:po,t:f/N,f,eye:e,col,n});return q=g.canvas()}})}return c}})}return s}
// 10 especies x 6. Cada fila: nombre + colores + accesorio
const E=(tipo,l)=>l.map(([n,o])=>({tipo,n,...o}));
const ANIMALES=[
...E('caballo',[['Trueno',{c:'#b5602c',crin:'#f4dca0',calcetin:'#fff3dc',lucero:'#fff3dc',acc:'cinta',accC:'#e2363f'}],['Medianoche',{c:'#3d4570',crin:'#35d6c8',calcetin:'#35d6c8',morro:'#23263f',acc:'gafas',accC:'#ff5fa2'}],['Rocco Sifredo',{c:'#f3ead8',crin:'#c9a25a',morro:'#d8a0a0',acc:'copa',accC:'#e2363f'}],['El Empotrador',{c:'#6b3a2a',crin:'#2a2028',calcetin:'#2a2028',acc:'cuernos',accC:'#e2363f'}],['Pintao',{c:'#fbf1de',manchas:'#8a5030',crin:'#5a3524',acc:'sombrero',accC:'#e0b04a'}],['Unicornudo',{c:'#e3a6e8',crin:'#7ee0ff',calcetin:'#ffffff',lucero:'#ffffff',acc:'uni'}]]),
...E('gallina',[['La Paca',{c:'#fbf1de',cola:'#e9cfa4',cola2:'#fbf1de',acc:'panuelo',accC:'#3a78d8'}],['Punki',{c:'#4a3f5c',cola:'#2fa37c',cola2:'#6a4fb0',pintas:'#8d7bb0',acc:'cresta',accC:'#ff3f8e'}],['Pechugona',{c:'#e88a3c',cola:'#7a2f2a',cola2:'#c4582c',acc:'tanga',accC:'#ff4f9a'}],['Sor Clueca',{c:'#5a4a44',cola:'#3a2f36',cola2:'#5a4a44',acc:'aureola'}],['La Desplumá',{c:'#f5b0a4',cola:'#e58c80',cola2:'#f5b0a4',cresta:'#c42f3a'}],['Huevos Largos',{c:'#e8c14a',cola:'#3c78c8',cola2:'#e2363f',pintas:'#fff0b0',acc:'birra',accC:'#2e9e52'}]]),
...E('mapache',[['Rosita',{c:'#f58bb4',o:'#7c2f5e',cl:'#ffe6ee',acc:'corona'}],['El Chispas',{c:'#8b93a3',o:'#30303f',cl:'#eef0ea',acc:'gorra',accC:'#3aa655'}],['Rebuscón',{c:'#a8794a',o:'#4a2f28',cl:'#f6e3c0',acc:'cono'}],['Ojeras',{c:'#6d6a92',o:'#25213c',cl:'#d8d4f0',acc:'cinta',accC:'#ffc53d'}],['Mapachulo',{c:'#d8a02a',o:'#5a2f18',cl:'#fff2cc',acc:'copa',accC:'#8d46d1'}],['Bragueta',{c:'#5fb0a0',o:'#1f4a4a',cl:'#e6fff4',acc:'tanga',accC:'#e2363f'}]]),
...E('cabra',[['La Cabrona',{c:'#efe6d6',barba:'#c9b89a',acc:'cresta',accC:'#8d46d1'}],['Satanás',{c:'#33293a',cuerno:'#c42f3a',barba:'#c42f3a',pata:'#c42f3a',acc:'aureola'}],['Chotacabras',{c:'#a8683c',manchas:'#f3e2c0',barba:'#f3e2c0',acc:'gorra',accC:'#e2363f'}],['Leche Agria',{c:'#9fc7d8',barba:'#ffffff',cuerno:'#5f7f98',acc:'birra',accC:'#e8a512'}],['Barbas',{c:'#7d7468',barba:'#f5efe2',cuerno:'#4a4038',acc:'gafas',accC:'#35d6c8'}],['Tu Suegra',{c:'#d88ab8',barba:'#8a3f70',cuerno:'#fff0d8',acc:'panuelo',accC:'#2e8a6d'}]]),
...E('cerdo',[['Jamón York',{c:'#f7a6b4'}],['El Guarro',{c:'#c98a74',manchas:'#5f3d34',morro:'#d99a90',acc:'cono'}],['Pata Negra',{c:'#3f3640',pata:'#1f1a22',morro:'#6a5560',acc:'copa',accC:'#ffc53d'}],['Panceta',{c:'#e8776f',panza:'#ffe0d0',morro:'#ffc0b4',acc:'birra',accC:'#3a78d8'}],['Cochinota',{c:'#f58bd0',morro:'#ffc0e6',acc:'tanga',accC:'#5b2f9a'}],['Don Chorizo',{c:'#b83a34',morro:'#e8776f',acc:'sombrero',accC:'#e8c14a'}]]),
...E('paloma',[['Rata Voladora',{c:'#8e97a8',cola:'#5d6678',cola2:'#8e97a8',cuello:'#4aa88a',cuello2:'#8a5fb0'}],['Cagona',{c:'#f3f0ea',cola:'#d3cfd0',cola2:'#f3f0ea',acc:'panuelo',accC:'#c98a4a'}],['Zuritona',{c:'#6a7fb8',cola:'#33406e',cola2:'#6a7fb8',cuello:'#e06aa0',acc:'gafas',accC:'#ffc53d'}],['La Coja',{c:'#a87c68',cola:'#6a4438',cola2:'#a87c68',cuello:'#d8a040',acc:'cinta',accC:'#2f6fe0'}],['Espíritu Santo',{c:'#fff8e6',cola:'#ffd978',cola2:'#fff8e6',acc:'aureola'}],['Colillas',{c:'#4a4754',cola:'#2c2a36',cola2:'#4a4754',cuello:'#7ac040',acc:'gorra',accC:'#8d46d1'}]]),
...E('pato',[['Patoso',{c:'#ffd23c',cola:'#e8a512'}],['Cuatro Pajas',{c:'#e9e2d2',cola:'#c9bfa8',cab:'#2e7a56',cuello:'#ffffff',acc:'sombrero',accC:'#d8a24a'}],['Confitado',{c:'#c0703a',cola:'#7a3f24',cab:'#8a3a2c',acc:'copa',accC:'#2e9e52'}],['Patético',{c:'#7f9fc8',cola:'#4a6898',acc:'cono'}],['El Pajarraco',{c:'#40384c',cola:'#241f2e',cab:'#5f4f78',acc:'cuernos',accC:'#ff7a1c'}],['Culo Inquieto',{c:'#ff9fc0',cola:'#e8609a',acc:'corona'}]]),
...E('rana',[['Croqueta',{c:'#5fb548',cl:'#e9f5b0'}],['Lenguaraz',{c:'#e8503c',cl:'#ffd9a0',manchas:'#7a1f2a',acc:'gafas',accC:'#35d6c8'}],['Bésame',{c:'#3f9f8a',cl:'#d8ffe4',acc:'corona'}],['Charco',{c:'#8a7a3c',cl:'#e8dca0',manchas:'#5a4a24',acc:'birra',accC:'#e2363f'}],['Venenosa',{c:'#3f6fe8',cl:'#cfe4ff',manchas:'#1f2a5a',acc:'cresta',accC:'#ffc53d'}],['Verdulera',{c:'#a8d83c',cl:'#fffbd0',acc:'panuelo',accC:'#d8413f'}]]),
...E('carpincho',[['Okapa',{c:'#a8703e',acc:'naranja'}],['Tranquilito',{c:'#c08a58',acc:'gafas',accC:'#2e9e52'}],['Don Relax',{c:'#7a5038',acc:'sombrero',accC:'#e8d08a'}],['Spa y Final',{c:'#d8a878',morro:'#8a5a40',acc:'panuelo',accC:'#f58bb4'}],['El Pasota',{c:'#6f6a60',morro:'#3a3632',acc:'gorra',accC:'#2f6fe0'}],['Porretas',{c:'#8f9a52',morro:'#4f5a2c',acc:'cinta',accC:'#2e9e52'}]]),
...E('caracol',[['Babosón',{c:'#d8c08a',concha:'#b8643c',concha2:'#7a3424'}],['Turbo Diésel',{c:'#9aa8b8',concha:'#e2363f',concha2:'#fff3dc',zapa:'#ffc53d',acc:'cinta',accC:'#e2363f'}],['Cornudo',{c:'#c89a78',concha:'#4a7a5a',concha2:'#24483a',zapa:'#8d46d1',acc:'cuernos',accC:'#c42f3a'}],['Baba Yaga',{c:'#b0d068',concha:'#7a4fa8',concha2:'#3f2468',zapa:'#ff7a1c',acc:'copa',accC:'#b0d068'}],['Okupa',{c:'#e8b0a0',concha:'#e8c14a',concha2:'#b07a1c',zapa:'#2f6fe0',acc:'gorra',accC:'#ff5fa2'}],['Viscoso',{c:'#7fc8c0',concha:'#f58bb4',concha2:'#b03f78',zapa:'#24406e',acc:'corona'}]])];
ANIMALES.forEach((a,i)=>a.id=i);

