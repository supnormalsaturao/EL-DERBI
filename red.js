// EL DERBI · salas con código. Usa dos servidores públicos de mensajes a la vez (si cae uno, sigue el otro). Solo viajan motes y apuestas.
const SRV=(()=>{const q=new URLSearchParams(location.search).get('srv');return q&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?[q]:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt']})();
const ONLINE=/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname)&&!self.claude;
const nid=()=>Math.random().toString(36).slice(2,10);
const guion=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
class Red{
 constructor(cod,anfi,recibe,estado){this.cod=cod;this.anfi=anfi;this.recibe=recibe;this.estado=estado;this.vistos=new Set();this.c=[];this.t=k=>`rayo-derbi/v1/${cod}/${k}`}
 async abre(){if(!self.mqtt)await guion('mqtt.min.js');for(const u of SRV){const c=mqtt.connect(u,{reconnectPeriod:2500,connectTimeout:9000,clean:true,keepalive:20});this.c.push(c);const s=()=>this.estado(this.c.filter(x=>x.connected).length);c.on('connect',()=>{c.subscribe(this.t(this.anfi?'a':'s'),{qos:1});s()});c.on('close',s);c.on('error',()=>{});c.on('message',(_,b)=>{try{const m=JSON.parse(b.toString());if(!m||!m.i||this.vistos.has(m.i))return;this.vistos.add(m.i);if(this.vistos.size>400)this.vistos=new Set([...this.vistos].slice(-150));this.recibe(m.d)}catch(e){}})}}
 manda(d){const m=JSON.stringify({i:nid(),d});for(const c of this.c)if(c.connected)c.publish(this.t(this.anfi?'s':'a'),m,{qos:1})}
 cierra(){for(const c of this.c)c.end(true);this.c=[]}}
