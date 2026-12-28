// EL DERBI · piezas comunes de interfaz
const $=i=>document.getElementById(i),COL=['#e2363f','#2f6fe0','#e8a512','#2e9e52','#8d46d1','#1597a5'];
const el=(t,c,...h)=>{const e=document.createElement(t);if(c)e.className=c;for(const x of h)if(x!=null&&x!==false)e.append(x);return e};
const bot=(t,c,f)=>{const b=el('button','b '+(c||''),t);b.type='button';b.onclick=e=>{Son.abre();Son.n(520,.06,{a:780});f(e)};return b};
const cache={};const sprite=(id,i)=>cache[id+'_'+i]||(cache[id+'_'+i]=makeSprites(ANIMALES[id],COL[i],i+1));
const anim=new Set();// lienzos vivos {c,s,pose}
const vivo=(id,i,pose='idle')=>{const c=el('canvas','px vivo');c.width=c.height=64;const o={c,s:sprite(id,i),pose};anim.add(o);o.k=-1;return c};
const cara=(id,i)=>{const c=el('canvas','px');c.width=c.height=36;const s=sprite(id,i).idle[0],[x,y]=s.cab||[44,22];c.getContext('2d').drawImage(s,-Math.max(0,Math.min(28,Math.round(x)-19)),-Math.max(0,Math.min(28,Math.round(y)-20)));return c};
function animar(t){const f=(t/170|0)%4;for(const o of anim){if(!o.c.isConnected){if(o.v)anim.delete(o);continue}o.v=1;if(o.k===f)continue;o.k=f;const g=o.c.getContext('2d');g.clearRect(0,0,64,64);g.drawImage(o.s[o.pose][f],0,0)}}
const pct=e=>{const v=el('p','',el(e[1]<0?'s':'u','',(e[1]>0?'+':'')+e[1]+'%'),' de velocidad');return[v,...e[2].map(x=>el('p','',el(EF[x[1]][2]?'u':'s','',x[0]+'% '),x[2]))]};
const vaso=(j,V)=>{const q=j.tr%V,i=el('i',q?'':'z');i.style.setProperty('--h',q/V*100+'%');return el('div','vaso',i,`${q}/${V}`,el('strong','',`· ${j.ch} ${j.ch==1?'chupito':'chupitos'}`))};
const mem={get(k){try{return JSON.parse(localStorage.getItem('derbi-'+k))}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem('derbi-'+k):localStorage.setItem('derbi-'+k,JSON.stringify(v))}catch(e){}}};
const plural=(n,t='trago')=>n+' '+t+(n==1?'':'s');
function ranking(s){const J=[...s.jug].sort((a,b)=>b.tr-a.tr),top=(k)=>{const m=Math.max(...J.map(j=>j[k]));return m>0?J.filter(j=>j[k]==m):[]},tit=j=>[J[0]==j&&j.tr&&'El más perjudicado',top('ac').includes(j)&&'Ojo clínico: '+plural(j.ac,'acierto'),top('reg').includes(j)&&'Hijo de puta: ha mandado '+plural(j.reg),top('sb').includes(j)&&'Rata inmunda: '+plural(j.sb,'sabotaje'),J.length>1&&J[J.length-1]==j&&'El más sobrio, de momento'].filter(Boolean).slice(0,2).join(' · ');
 return el('div','tab rank',...J.map((j,i)=>el('div','t',cara(j.av,i%6),el('div','',el('strong','',(i+1)+'. '+j.n),el('small','',tit(j)||'Ha venido a mirar')),el('div','',vaso(j,s.vaso),el('small','',plural(j.tr)+' en total')))))}
