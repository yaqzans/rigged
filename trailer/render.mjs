// node render.mjs <work dir> sheet | node render.mjs <work dir> frames <part> <parts>
import http from 'http';import fs from 'fs';import path from 'path';import {spawn} from 'child_process';
const [,, S, mode, part='0', parts='1', only='']=process.argv, sl=m=>new Promise(r=>setTimeout(r,m)), P=9860+ +part, here=path.dirname(new URL(import.meta.url).pathname.slice(1));
const T={'.html':'text/html','.js':'text/javascript','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0],f=u.startsWith('/r/')?decodeURI(here)+'/../'+u.slice(3):decodeURI(here)+'/trailer.html';if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))}).listen(P+100);
const e=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--disable-extensions','--disable-gpu','--hide-scrollbars','--remote-debugging-port='+P,'--user-data-dir='+S+'/p_tr'+P,'about:blank']);
let t;for(let i=0;i<60&&!t;i++){await sl(250);try{t=(await(await fetch(`http://127.0.0.1:${P}/json`)).json()).find(x=>x.type==='page')}catch{}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const p={},err=[];ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)p[d.id](d.result||d);else if(d.method==='Runtime.exceptionThrown')err.push(d.params.exceptionDetails.exception?.description?.slice(0,300))};
const c=(m,a={})=>new Promise(r=>{p[++id]=r;ws.send(JSON.stringify({id,method:m,params:a}))}),ev=async x=>{const r=await c('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)err.push(r.exceptionDetails.exception?.description?.slice(0,300));return r.result?.value};
await c('Page.enable');await c('Runtime.enable');await c('Emulation.setDeviceMetricsOverride',{width:1280,height:532,deviceScaleFactor:1,mobile:false});await c('Page.navigate',{url:`http://localhost:${P+100}/`});
for(let i=0;i<60&&await ev('typeof TR')!=='object';i++)await sl(200);await ev('document.fonts.ready.then(()=>Promise.all(["40px \\"Alfa Slab One\\"","20px \\"Special Elite\\"","600 20px Barlow","700 20px Barlow","500 20px Barlow"].map(f=>document.fonts.load(f)))).then(()=>1)');
let again=0;const pic=async q=>(await c('Page.captureScreenshot',{format:'jpeg',quality:q})).data;
const shot=async(f,q)=>{await ev('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))');let a=await pic(q),b=await pic(q);for(let k=0;a!==b&&k<8;k++){again++;a=b;b=await pic(q)}fs.writeFileSync(f,Buffer.from(b,'base64'))};
const L=await ev('TR.LENGTH');let n=0;
if(mode==='sheet'){const ts=only?only.split(',').map(Number):(await ev('TR.SHOTS.map(x=>[x[0],x[1]])')).map(([a,b])=>a+(b-a)*.8);fs.mkdirSync(S+'/sheet',{recursive:true});for(const f of fs.readdirSync(S+'/sheet'))fs.unlinkSync(S+'/sheet/'+f);for(const x of ts){await ev(`TR.draw(${x})`);await shot(`${S}/sheet/${String(n++).padStart(2,'0')}.jpg`,85)}}
else{fs.mkdirSync(S+'/frames',{recursive:true});const N=Math.round(L*24),a=Math.floor(N*part/parts),b=Math.floor(N*(+part+1)/parts);for(let i=a;i<b;i++){await ev(`TR.draw(${i/24})`);await shot(`${S}/frames/${String(i).padStart(4,'0')}.jpg`,94);n++}}
console.log(mode,part,n,'frames, length',L,'taken again',again,'errors',err.slice(0,4));e.kill();srv.close();process.exit()
