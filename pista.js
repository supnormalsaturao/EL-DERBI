// EL DERBI · escenario: cielo, gradas, pista y partículas (todo en píxeles reales)
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const LET={A:'.#.#.####.##.#',B:'##.#.###.#.###.',C:'.###..#..#...##',D:'##.#.##.##.###.',E:'####..##.#..###',F:'####..##.#..#..',G:'.###..#.##.#.##',H:'#.##.#####.##.#',I:'###.#..#..#.###',J:'..#..#..##.#.#.',L:'#..#..#..#..###',M:'#.######.##.##.#',N:'##.#.##.##.##.#',O:'.#.#.##.##.#.#.',P:'##.#.###.#..#..',Q:'.#.#.##.#.#..##',R:'##.#.###.#.##.#',S:'.###...#...###.',T:'###.#..#..#..#.',U:'#.##.##.##.####',V:'#.##.##.##.#.#.',X:'#.##.#.#.#.##.#',Y:'#.##.#.#..#..#.',Z:'###..#.#.#..###','!':'.#..#..#.....#.','0':'####.##.##.####','5':'####..##...###.','%':'#.#..#.#.#..#.#',' ':''};
LET.A='.#.#.#####.##.#';LET.M='#.#####.##.##.#';
function txt(g,s,x,y,c,k=1){g.fillStyle=c;for(const ch of s){const p=LET[ch]||'';for(let i=0;i<p.length;i++)if(p[i]=='#')g.fillRect(x+(i%3)*k,y+(i/3|0)*k,k,k);x+=4*k}return x}
const R=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)};
class Pista{
 constructor(W,H){this.W=W;this.H=H;this.laneH=Math.max(21,Math.min(36,(H*.6)/6|0));this.fore=Math.max(12,H*.05|0);this.trH=this.laneH*6+10;this.top=H-this.fore-this.trH;this.hor=this.top-14;this.build()}
 laneY(i){return this.top+6+this.laneH*(i+1)-6}
 build(){const{W,H,top,trH}=this;let r=rng(7);
  {const[c,g]=mkc(W,top+4);const st=['#24406e','#2f5f90','#4486a6','#6fb0ac','#b8d1a0','#ffd98a','#ffb869'];const n=st.length-1;
   for(let y=0;y<top+4;y++)for(let x=0;x<W;x+=1){const v=Math.min(n-.001,y/(top*.86)*n),i=v|0,q=v-i>(B4[(y&3)*4+(x&3)]+.5)/16*0.7+.15;g.fillStyle=st[i+(q?1:0)];g.fillRect(x,y,1,1)}
   const sx=W*.74|0,sy=top*.5|0,q=Math.min(24,top*.2)|0;for(let y=-q;y<=q;y++){const w=Math.sqrt(q*q-y*y)|0;R(g,y<-q*.3?'#fff8d8':y<q*.35?'#ffefb0':'#ffdc84',sx-w,sy+y,w*2,(y>q*.3&&y%4==0)?0:1)}this.sky=c}
  const layer=(L,h,f)=>{const[c,g]=mkc(L,h);f(g,L,h);return c};
  this.clouds=layer(700,top,(g,L)=>{for(let i=0;i<11;i++){const x=r()*L,y=6+r()*top*.42,w=22+r()*46;for(const o of[0,-L]){let r2=rng(i+3);for(let k=0;k<6;k++){const a=x+o+w*(k/6),b=5+r2()*7*(1-Math.abs(k-2.5)/4);R(g,'#ffe9c4',a,y-b,w/4,b);R(g,'#fffbec',a+1,y-b,w/4-3,2)}R(g,'#f2b98d',x+o-3,y,w+12,2);R(g,'#ffd9a6',x+o,y-2,w+6,2)}}});
  this.mont=layer(640,80,(g,L,h)=>{for(const[c,c2,a,o,s]of[['#5b8ba0','#83aeb0',22,30,1],['#3b6a78','#5a8a86',16,12,4]])for(let x=0;x<L;x++){const t=x/L*TAU,y=h-o-(Math.sin(t*3+s)*.5+Math.sin(t*7+s*2)*.3+Math.sin(t*17+s)*.12+.6)*a;R(g,c,x,y,1,h);for(let k=0;k<5;k++)if((x*7+k*5)%(3+k)==0)R(g,c2,x,y+k*2,1,2)}});
  this.pueblo=layer(520,60,(g,L,h)=>{for(let x=-4;x<L;){const w=14+r()*20|0,a=12+r()*20|0,y=h-a,c=['#e3a877','#f0c491','#d68a6b','#c9b08c'][r()*4|0];R(g,c,x,y,w,a);R(g,'#8c5a5c',x+w-3,y,3,a);for(let k=0;k<5;k++)R(g,k%2?'#b34d3f':'#cf6248',x-1+k,y-k-1,w+2-k*2,1);for(let b=y+4;b<h-4;b+=7)for(let q=x+3;q<x+w-5;q+=6)R(g,r()<.4?'#ffe27a':'#5c4a63',q,b,3,4);x+=w+(r()*6|0)}
   R(g,'#e9c79a',250,2,14,58);R(g,'#a8785f',260,2,4,58);for(let k=0;k<9;k++)R(g,'#7a3f45',249+k,2-k+6-6,16-k*2,1);R(g,'#4b3a55',254,14,5,8);
   for(let i=0;i<46;i++){const x=r()*L,q=5+r()*6;for(const o of[0,L,-L])for(let y=-q;y<=q;y++){const w=Math.sqrt(q*q-y*y)|0;R(g,y<-q*.2?'#6fa354':'#3f7550',x+o-w,h-3+y,w*2,1)}}});
  // gradas con público en 2 fotogramas
  const gh=Math.min(92,top-26);this.gh=gh;const GL=640,piel=['#f4c29a','#d89a6c','#a86b48','#ffd9b8'],ropa=['#e2474b','#3f7fd6','#f2bd38','#48a868','#f07fae','#8a5cc9','#f6f0e0','#ef8636'];
  const crowd=f=>layer(GL,gh,(g,L,h)=>{const q=rng(99);
   for(let s=0;s<2;s++){const x0=s*320+12,w=250;R(g,'#4a3a4c',x0,14,w,h-14);const rows=Math.floor((h-34)/11);
    for(let k=0;k<rows;k++){const y=22+k*11;R(g,'#6b5566',x0+2,y+8,w-4,3);R(g,'#8a7078',x0+2,y+8,w-4,1);for(let x=x0+5;x<x0+w-7;x+=8){if(q()<.1){q();q();q();continue}const a=ropa[q()*8|0],p=piel[q()*4|0],e=q(),j=((x>>3)+k+f)%2?1:0,up=e<.35&&j;R(g,a,x,y+3-j,6,6+j);R(g,'#0003',x+4,y+3-j,2,6);R(g,p,x+1,y-2-j,4,5);R(g,['#3a2a2c','#7a4a2c','#e0b450','#2c2c3c'][(e*40|0)%4],x+1,y-3-j,4,2);if(up){R(g,p,x-1,y-3,1,5);R(g,p,x+6,y-3,1,5)}if(e>.93)R(g,a,x,y-5-j,7,2)}}
    for(let i=0;i<w+12;i+=12)for(let y=0;y<12;y++)R(g,(i/12)%2?(y<3?'#fffaf0':'#f3dfc4'):(y<3?'#f26a5c':'#d8413f'),x0-6+i,y+(y>9?0:0),y>9?10:12,1);R(g,'#7a2736',x0-6,12,w+8,1);
    for(const px of[x0+4,x0+w/2,x0+w-8]){R(g,'#f3dfc4',px,13,3,h);R(g,'#b8927e',px+2,13,1,h)}
    const by=h-13;R(g,'#2c2738',x0-6,by,w+12,13);const ad=[['RAYO!','#ff9a26','#fff3c4'],['EL DERBI','#d8413f','#fff6e4'],['BEBE O CORRE','#2e8a6d','#fff6e4']];let x=x0-4;for(const[t,c,d]of s?ad.slice().reverse():ad){const W2=t.length*8+10;if(x+W2>x0+w+6)break;R(g,c,x,by+1,W2,11);txt(g,t,x+5,by+2,d,2);x+=W2+2}}
   for(const x of[276,300,596,620]){R(g,'#6b4636',x,h-30,4,30);for(const[a,b,q]of[[0,-34,11],[-6,-26,9],[7,-25,9]])for(let y=-q;y<=q;y++){const w=Math.sqrt(q*q-y*y)|0;R(g,y<-q*.3?'#8cc25a':y<q*.4?'#5a9c4c':'#397548',x+2+a-w,h+b+y,w*2,1)}}});
  this.crowd=[crowd(0),crowd(1)];
  this.valla=layer(320,16,(g,L)=>{R(g,'#fff8ea',0,3,L,3);R(g,'#c9b3a4',0,6,L,1);for(let x=0;x<L;x+=32){R(g,'#fff8ea',x,2,3,14);R(g,'#c9b3a4',x+2,3,1,13)}});
  const TL=512;this.TL=TL;this.track=layer(TL,trH,(g)=>{const q=rng(5);R(g,'#6aa84c',0,0,TL,6);for(let x=0;x<TL;x+=2)R(g,q()<.5?'#8cc85c':'#4d8a44',x,q()*4,1,2+q()*2);
   for(let i=0;i<6;i++){const y=6+i*this.laneH;R(g,i%2?'#c98352':'#d28e5a',0,y,TL,this.laneH);for(let k=0;k<150;k++){const x=q()*TL,b=y+2+q()*(this.laneH-4);R(g,q()<.5?'#b36f45':'#e2a56e',x,b,2+q()*5,1)}for(let k=0;k<9;k++){const x=q()*TL,b=y+4+q()*(this.laneH-8);R(g,'#9b5c3e',x,b,3,2);R(g,'#efbd86',x,b-1,2,1)}
    if(i)for(let x=0;x<TL;x+=16){R(g,'#ffeccb',x,y,10,1);R(g,'#a8643f',x,y+1,10,1)}}
   R(g,'#8f5239',0,6,TL,2);R(g,'#5f9c46',0,trH-4,TL,4)});
  this.pre=layer(400,this.fore+8,(g,L,h)=>{const q=rng(21);R(g,'#3f7d44',0,8,L,h);R(g,'#5f9f4b',0,8,L,2);for(let x=0;x<L;x+=2){const b=2+q()*7;R(g,['#4c8c46','#7cbc55','#356e42'][q()*3|0],x,10-b,2,b+3)}for(let i=0;i<34;i++){const x=q()*L,y=6+q()*8;R(g,['#fff','#ffd84a','#ff7f9c'][q()*3|0],x,y,2,2)}});
  this.sh=layer(44,7,(g)=>{for(let y=0;y<7;y++){const w=22*Math.sqrt(1-((y-3)/3.6)**2)|0;R(g,'#5a2a2e',22-w,y,w*2,1)}})}
 tile(g,c,x,y){const L=c.width;let o=-(((Math.round(x)%L)+L)%L);for(;o<this.W;o+=L)g.drawImage(c,o,Math.round(y))}
 back(g,cam,t,meta,hype){const{top}=this;g.drawImage(this.sky,0,0);this.tile(g,this.clouds,cam*.03+t*3,0);this.tile(g,this.mont,cam*.08,top-16-72);this.tile(g,this.pueblo,cam*.2,top-12-54);
  R(g,'#4d8a44',0,top-14,this.W,18);this.tile(g,this.crowd[(t*(hype?6:2.4)|0)%2],cam*.55,top-this.gh-10);this.tile(g,this.valla,cam*.9,top-9);this.tile(g,this.track,cam,top);
  for(let m=0;m<0;m+=600){const x=m-cam;if(x>-40&&x<this.W+40&&m&&m<meta){R(g,'#fff8ea',x,top-22,2,26);R(g,'#d8413f',x-14,top-34,30,13);for(let i=0;i<9;i++)R(g,'#fff6e4',x-4+(i%3)*4,top-32+(i/3|0)*3,(i%2)?0:4,3)}}
  for(const m of[0,meta]){const x=Math.round(m-cam);if(x>-40&&x<this.W+40){for(let y=0;y<this.trH-10;y+=4)for(let k=0;k<4;k++)R(g,((y>>2)+k)%2?'#fffaf0':m?'#2a2233':'#d8413f',x+k*4,top+6+y,4,4)}}}
 arco(g,cam,meta){const x=Math.round(meta-cam),{top,H}=this;if(x<-60||x>this.W+60)return;for(const[y0,h]of[[top-46,50]]){R(g,'#2a2233',x-1,y0,8,h+2);R(g,'#ffc53d',x,y0,6,h);R(g,'#fff0a8',x,y0,2,h)}R(g,'#2a2233',x-21,top-59,50,16);R(g,'#d8413f',x-20,top-58,48,14);R(g,'#f26a5c',x-20,top-58,48,2);txt(g,'META',x-12,top-56,'#fff6e4',2)}
 front(g,cam){this.tile(g,this.pre,cam*1.35,this.H-this.fore-6)}}
const ICO={z:[['####','..#.','.#..','####'],'#fff6e4'],ex:[['##','##','##','..','##'],'#ffdf4a'],st:[['..#..','..#..','#####','.###.','.#.#.'],'#ffdf4a'],co:[['.#.#.','#####','#####','.###.','..#..'],'#ff5f8a'],no:[['..##','..#.','..#.','###.','###.'],'#8df0e2']};
function ico(g,k,x,y){const[r,c]=ICO[k];x|=0;y|=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])r.forEach((l,j)=>[...l].forEach((q,i)=>q=='#'&&R(g,'#2a2233',x+i+dx,y+j+dy,1,1)));r.forEach((l,j)=>[...l].forEach((q,i)=>q=='#'&&R(g,c,x+i,y+j,1,1)))}
