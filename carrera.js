// EL DERBI · carrera. Para tocar el humor o el equilibrio, edita ESTADOS y SABOTAJES
const META=4400,VEL=150;
// efecto: [multiplicador de velocidad, segundos, bueno?]
const EF={turbo:[1.85,2.2,1],pedo:[2.1,1.7,1],para:[0,2],pota:[0,2.2],pis:[0,1.9],ligue:[0,2.1],siesta:[0,2.8],tropiezo:[.15,1.1],calzon:[.3,2.2],atras:[-.7,1.6],resbala:[.75,1.3],lento:[.5,2.5],baile:[0,1.8],ovni:[0,1.8]};
// [nombre, velocidad %, [[probabilidad % por carrera, efecto, lo que pasa]...]]
const ESTADOS=[
['Resacón de tres días',-2,[[35,'pota','echa hasta la primera papilla'],[30,'turbo','ve un kebab abierto']]],
['Cachondo perdido',1,[[35,'ligue','se frota con una valla'],[25,'turbo','ha olido algo']]],
['Pedo como Alfredo',-1,[[30,'atras','se va para el otro lado'],[30,'turbo','«estoy de puta madre»']]],
['Recién follado',2,[[25,'siesta','cigarrito y a dormir'],[15,'turbo','quiere repetir']]],
['A dos velas',-1,[[45,'turbo','tres años de rabia']]],
['Con diarrea',3,[[40,'para','no llega, no llega...'],[30,'pedo','propulsión líquida']]],
['Empalmado',-1,[[35,'tropiezo','se tropieza con ella'],[30,'turbo','apunta a meta']]],
['Sin calzoncillos',1,[[30,'pedo','todo al viento'],[25,'para','rozaduras']]],
['Cocido de garrafón',-2,[[30,'pota','garrafón de vuelta'],[25,'atras','no sabe ni quién es'],[25,'turbo','«aguántame el cubata»']]],
['Le ha escrito su ex',-1,[[40,'para','«hola, ¿duermes?»'],[35,'turbo','huye de su pasado']]],
['Match en Tinder',0,[[40,'ligue','manda foto sin que se la pidan'],[35,'turbo','le han dicho «ven»']]],
['Dejado en visto',-2,[[50,'turbo','corre de despecho']]],
['Meón',0,[[50,'pis','marca territorio'],[30,'turbo','descargado y ligero']]],
['Fabada para comer',-2,[[60,'pedo','pedo de campeonato'],[15,'para','no era un pedo']]],
['Twerk obligatorio',0,[[50,'baile','perrea hasta el suelo'],[40,'turbo','suena su canción']]],
['Se ha sentado mal',-2,[[30,'lento','le tira el huevo izquierdo'],[45,'turbo','se los recoloca']]],
['After de martes',-1,[[40,'siesta','se queda frito de pie'],[35,'turbo','segundo aire']]],
['Despedida de soltero',0,[[35,'baile','boys, boys, boys'],[25,'pota','la novia no puede saberlo'],[30,'turbo','«¡la última y nos vamos!»']]],
['Tanga del revés',-1,[[35,'calzon','se lo saca de dentro'],[30,'turbo','le da un tirón motivador']]],
['Depilación reciente',1,[[30,'lento','le escuece todo'],[20,'turbo','aerodinámico perdido']]],
['Mirón de vestuario',-1,[[35,'para','se queda mirando'],[40,'turbo','lo han pillado']]],
['Suegra en la grada',2,[[35,'tropiezo','«con lo que valía mi hija»']]],
['Virgen a los 40',-1,[[25,'ligue','le han guiñado un ojo'],[35,'turbo','hoy es el día']]],
['Dopado con café',4,[[45,'para','el café hace efecto']]],
['Fogoso',2,[[35,'ligue','besa a un juez']]],
['OnlyFans abierto',0,[[40,'baile','contenido exclusivo'],[35,'turbo','nuevo suscriptor']]],
['Con ladillas',1,[[35,'calzon','se rasca sin vergüenza'],[25,'turbo','le pican en el turbo']]],
['Cuernos recientes',-1,[[30,'para','llora en el barro'],[40,'turbo','modo venganza']]],
['Flojo de esfínter',1,[[35,'para','cagada histórica'],[30,'pedo','por poco']]],
['Abstemio',2,[]],
['Lleva juguete dentro',0,[[35,'lento','alguien tiene el mando'],[35,'turbo','potencia máxima']]],
['Vacilón de discoteca',1,[[30,'tropiezo','se come el escalón'],[20,'turbo','«¿tú sabes quién soy?»']]],
['Gatillazo',-3,[[25,'para','«es la primera vez que me pasa»'],[45,'turbo','pastillita azul']]],
['Pastillita azul',3,[[35,'tropiezo','no ve por dónde pisa']]],
['Calentón de gimnasio',2,[[30,'baile','posa ante el espejo'],[15,'turbo','batido de proteínas']]],
['Resaca moral',-1,[[35,'para','recuerda lo de anoche'],[35,'turbo','borra los audios']]],
['Exhibicionista',0,[[35,'baile','abre la gabardina'],[40,'turbo','lo persigue la policía']]],
['Gafado del copón',-2,[[45,'tropiezo','tropieza con su sombra'],[35,'turbo','se alinean los astros']]],
['Lengua larga',0,[[35,'ligue','le come la oreja a un poste'],[35,'turbo','ha visto un helado']]],
['Sexto cubata',0,[[25,'atras','«la meta es por ahí»'],[20,'pota','sexto cubata fuera'],[35,'turbo','inmortal']]],
['Hemorroides',2,[[35,'lento','la silla es el enemigo']]],
['Amante bandido',2,[[30,'para','ha llegado el marido'],[15,'turbo','salta por la ventana']]],
['Comando sin ducha',1,[[25,'resbala','resbala en su sudor'],[15,'turbo','todos se apartan']]],
['Tapado del año',-3,[[60,'turbo','sorpresón de la hostia']]],
['Sumiso',-1,[[50,'turbo','le han dado un azote'],[15,'para','espera órdenes']]],
['Dominatrix',3,[[35,'baile','exige que le aplaudan']]],
['Trío cancelado',-1,[[25,'para','«no era lo que parecía»'],[40,'turbo','aún queda uno']]],
['Aceitado entero',2,[[50,'resbala','patinazo lubricado']]],
['Lunes por la mañana',-3,[[30,'siesta','cinco minutitos'],[55,'turbo','¡es festivo!']]],
['Dios del botellón',3,[[25,'pota','ofrenda al bordillo'],[10,'turbo','bendición divina']]]];
// sabotajes: [nombre, precio en tragos, efecto, texto, explicación]
const SABOTAJES=[
['Lubricante',1,'resbala','¡patina en lubricante!','Patinazo de 1 segundo'],
['Siesta',1,'siesta','se echa la siesta','Dormido casi 3 segundos'],
['Peste a pies',1,'lento','no puede ni respirar','A mitad de velocidad'],
['Llamada de la ex',1,'para','«tenemos que hablar»','Parado 2 segundos'],
['Bajarle el tanga',2,'calzon','¡con el culo al aire!','Casi parado 2 segundos'],
['Garrafón',2,'atras','corre al revés','Vuelve hacia atrás'],
['Cambiazo',2,'cambio','¡cambiazo!','Se cambia con el último'],
['Sonda anal',2,'ovni','abducido y devuelto','Pierde 300 metros']];
class Carrera{
 constructor(corr,seed,sab=[]){this.r=rng(seed);this.t=0;this.fin=[];this.c=corr.map((k,i)=>{const e=ESTADOS[k.est],ev=e[2].filter(v=>this.r()*100<v[0]).map(v=>({x:META*(.08+.76*this.r()),k:v[1],txt:v[2]}));
   for(const s of sab)if(s.a==i)ev.push({x:META*(.12+.7*this.r()),k:SABOTAJES[s.k][2],txt:SABOTAJES[s.k][3],by:s.n,sab:s.k});ev.sort((a,b)=>a.x-b.x);
   return{i,x:0,v:0,b:VEL*(1+e[1]/100)*(1+(this.r()-.5)*.05),n:0,ev,ef:null,t:0,ph:this.r(),end:0}})}
 efecto(c,e){if(e.k=='cambio'){const o=[...this.c].filter(q=>!q.end).sort((a,b)=>a.x-b.x);let q=o[0]==c?o[1]:o[0];if(q){[c.x,q.x]=[q.x,c.x];c.lt=q.lt=1.5;c.txt=q.txt=e.txt;this.otro=q}}else{c.ef=e.k;c.dur=EF[e.k][1];c.t=c.dur;c.txt=e.txt;c.x0=c.x}this.onEf&&this.onEf(c,e)}
 paso(dt){this.t+=dt;for(const c of this.c){c.n+=(-c.n*.7*dt)+(this.r()-.5)*.55*Math.sqrt(dt);let m=1+Math.max(-.16,Math.min(.16,c.n));
  if(c.ef){m*=EF[c.ef][0];c.t-=dt;if(c.ef=='ovni'){const u=1-c.t/c.dur;if(u>.35&&u<.65)c.x=Math.max(0,c.x-300*dt/(c.dur*.3))}if(c.t<=0)c.ef=null}else if(!c.end)for(const e of c.ev)if(!e.u&&c.x>=e.x){e.u=1;this.efecto(c,e);break}
  c.v+=(c.b*m-c.v)*Math.min(1,dt*(this.t<1.2?2:6));c.x=Math.max(0,c.x+c.v*dt);c.ph+=Math.abs(c.v)*dt/88;
  if(!c.end&&c.x>=META){c.end=this.t-(c.x-META)/Math.max(1,c.v);this.fin.push(c)}}}
 orden(){return[...this.c].sort((a,b)=>(a.end||1e9)-(b.end||1e9)||b.x-a.x)}}
function cuotas(corr,N=220){const w=corr.map(()=>0);for(let s=0;s<N;s++){const c=new Carrera(corr,s*7919+13);while(!c.fin.length)c.paso(.07);c.fin.sort((a,b)=>a.end-b.end);w[c.fin[0].i]++}return w.map(v=>{const p=v/N;return p>.24?1:p>.12?2:p>.055?3:5})}
