// plays the game in a hidden Edge window and checks it. node check/browser/all.mjs
import {spawn} from 'child_process';import {fileURLToPath} from 'url';
const here=fileURLToPath(new URL('.',import.meta.url)),W=process.env.TEMP;
const jobs=[['fixed',[]],['direction',[]],['keyboard',[]],['text',[]],['attack',['9751','taps']],['attack',['9752','reload']],['attack',['9753','saves']],['attack',['9754','links']],['random',['1300','9755','20']],['random',['390','9756','20']]];
const run=([f,a])=>new Promise(r=>{let o='';const p=spawn(process.execPath,[here+f+'.mjs',W,...a]);p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);const t=setTimeout(()=>{o+='TOOK TOO LONG';p.kill()},90000);p.on('close',c=>{clearTimeout(t);console.log(`== ${f} ${a.slice(f==='random'?0:1).join(' ')}\n${o.trim()}\n`);r()})});
const todo=[...jobs];await Promise.all([1,2,3].map(async()=>{while(todo.length)await run(todo.shift())}));
