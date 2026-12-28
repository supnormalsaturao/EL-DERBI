// EL DERBI · partida: jugadores, apuestas, sabotajes, reparto y cuentas. No dibuja nada.
const TOPE=6,MAXJ=12;
class Partida{
 constructor(o){this.o=o;this.f='sala';this.n=0;this.jug=[];this.corr=[];this.ord=null;this.log=[];this.cb=()=>{}}
 j(id){return this.jug.find(j=>j.id===id)}
 entra(id,n,av){n=String(n||'').replace(/\s+/g,' ').trim().slice(0,12)||'Anónimo';let j=this.j(id);if(j){j.vivo=Date.now();j.on=true;return j}if(this.jug.length>=MAXJ)return null;const base=n;for(let k=2;this.jug.some(q=>q.n.toLowerCase()==n.toLowerCase());k++)n=base.slice(0,10)+k;
  j={id,n,av:Math.abs(av|0)%ANIMALES.length,tr:0,ch:0,ra:0,reg:0,ac:0,sb:0,on:true,vivo:Date.now(),ap:null,sab:[],listo:false,det:[],rep:0};this.jug.push(j);this.cb();return j}
 echa(id){this.jug=this.jug.filter(j=>j.id!==id);this.revisa();this.cb()}
 get final(){return this.o.tot>0&&this.n>=this.o.tot}
 nueva(){this.n++;this.f='apuestas';{const q=NTEMAS.filter(k=>k!==this.tema&&!(this.ult||[]).includes(k));this.tema=q[Math.random()*q.length|0];this.ult=[...(this.ult||[]),this.tema].slice(-3);const z=Math.random();this.clima=this.tema=='luna'?'':z<.14?'lluvia':z<.24?'niebla':''}this.su=Math.random()<PROB_SUCESO?Object.keys(SUCESOS)[Math.random()*6|0]:null;this.ord=null;this.log=[];const mz=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},es=mz(ESTADOS.map((_,i)=>i));
  this.corr=mz(ANIMALES).slice(0,6).map((a,i)=>({id:a.id,est:es[i]}));cuotas(this.corr).forEach((x,i)=>this.corr[i].x=x);for(const j of this.jug){j.ap=null;j.sab=[];j.listo=false;j.ra=0;j.det=[];j.rep=0;j.chn=0}this.cb()}
 // ap = {a:animal}; se apuesta siempre 1 trago; sab = [{a,k}] · máximo 2, en animales distintos
 apuesta(id,ap,sab){const j=this.j(id);if(!j||this.f!='apuestas'||j.listo)return false;if(!ap||!(ap.a>=0&&ap.a<6))return false;const v=[];for(const s of(Array.isArray(sab)?sab:[]))if(v.length<2&&s&&s.a>=0&&s.a<6&&SABOTAJES[s.k]&&!v.some(q=>q.a==s.a))v.push({a:s.a|0,k:s.k|0});j.ap={a:ap.a|0,c:1};j.sab=v;j.listo=true;this.cb();return true}
 get todos(){const v=this.jug.filter(j=>j.on);return v.length>0&&v.every(j=>j.listo)}
 suma(j,n,txt,quien){const antes=j.tr;n=Math.max(0,Math.min(n,TOPE-j.ra));if(!n)return 0;j.ra+=n;j.tr+=n;const c=Math.floor(j.tr/this.o.vaso)-Math.floor(antes/this.o.vaso);j.ch+=c;j.chn+=c;j.det.push([n,txt,quien||'']);return n}
 corre(){if(this.f!='apuestas')return null;this.f='carrera';const s=[],m=this.final?2:1;for(const j of this.jug){if(!j.ap)this.suma(j,1*m,'cobarde: no has apostado');for(const q of j.sab){this.suma(j,1,SABOTAJES[q.k][0]);j.sb++;s.push({...q,n:j.n})}}this.cb();return new Carrera(this.corr,Math.random()*1e9|0,s,this.su)}
 acaba(ord){this.ord=ord;this.f='reparto';const m=this.final?2:1,g=ord[0];let acierto=false;for(const j of this.jug){if(!j.ap)continue;const p=ord.indexOf(j.ap.a),c=j.ap.c;if(p==0){acierto=true;j.ac++;j.rep=c*this.corr[g].x*m}else if(p>1){this.suma(j,c*m,'apuesta perdida');if(p==5)this.suma(j,1*m,'encima, el último')}}
  if(!acierto)for(const j of this.jug)this.suma(j,1*m,'nadie acertó: gana la Casa');for(const j of this.jug)if(j.rep)this.revisaRep(j);this.revisa();this.cb()}
 hueco(j){return this.jug.filter(q=>q!==j).reduce((s,q)=>s+Math.max(0,TOPE-q.ra),0)}
 revisaRep(j){j.rep=Math.min(j.rep,this.hueco(j))}
 // m = {idJugador: tragos}. Hay que repartirlos todos
 reparte(id,m){const j=this.j(id);if(!j||this.f!='reparto'||!j.rep)return false;let q=j.rep;for(const k in m){const d=this.j(k);let n=Math.min(q,Math.max(0,m[k]|0));if(!d||d===j||!n)continue;n=this.suma(d,n,'te lo manda',j.n);if(n){q-=n;j.reg+=n;this.log.push([j.n,d.n,n])}}j.rep=q;for(const o of this.jug)if(o.rep)this.revisaRep(o);this.revisa();this.cb();return true}
 revisa(){if(this.f=='reparto'&&!this.jug.some(j=>j.rep&&j.on))this.f='resumen'}
 fin(){this.f='fin';this.cb()}
 otra(){this.f='sala';this.n=0;this.ord=null;this.corr=[];for(const j of this.jug)Object.assign(j,{tr:0,ch:0,ra:0,reg:0,ac:0,sb:0,ap:null,sab:[],listo:false,det:[],rep:0});this.cb()}
 // lo que ven los móviles: nunca lleva las apuestas ajenas mientras se apuesta
 pub(){const v=this.f!='apuestas'&&this.f!='sala';return{v:1,tema:this.tema,f:this.f,n:this.n,tot:this.o.tot,vaso:this.o.vaso,fi:this.final,corr:this.corr,ord:this.ord,log:this.log.slice(-12),jug:this.jug.map(j=>({id:j.id,n:j.n,av:j.av,tr:j.tr,ch:j.ch,ra:j.ra,rep:j.rep,l:j.listo,on:j.on,det:v?j.det:[],chn:v?j.chn||0:0,ap:v?j.ap:null,ac:j.ac,reg:j.reg,sb:j.sb}))}}}
