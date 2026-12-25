// makes trailer.mp4 from trailer.html and score.py. node trailer/make.mjs   (needs Edge, Python with numpy and scipy, and ffmpeg)
import {spawn} from 'child_process';import {fileURLToPath} from 'url';import fs from 'fs';
const here=fileURLToPath(new URL('.',import.meta.url)),W=process.env.TEMP.replaceAll('\\','/')+'/rigged-trailer';fs.rmSync(W+'/frames',{recursive:true,force:true});fs.mkdirSync(W,{recursive:true});
const run=(c,...a)=>new Promise((r,no)=>spawn(c,a,{stdio:'inherit'}).on('close',x=>x?no(Error(c+' stopped with '+x)):r()));
await Promise.all([run('python',here+'score.py',W+'/score.wav'),...[0,1,2,3].map(k=>run(process.execPath,here+'render.mjs',W,'frames',String(k),'4'))]);
await run('ffmpeg','-v','error','-y','-framerate','24','-i',W+'/frames/%04d.jpg','-i',W+'/score.wav','-vf','scale=1280:532:in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p',...'-c:v libx264 -crf 23 -preset medium -g 48 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 128k -shortest -movflags +faststart'.split(' '),process.argv[2]||here+'trailer.mp4');
await run('python',here+'seams.py',process.argv[2]||here+'trailer.mp4');
