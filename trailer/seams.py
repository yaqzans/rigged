# finds broken frames in the finished video: a dead straight seam that is there for one frame only. python seams.py trailer.mp4
import sys,subprocess,numpy as np
W,H=1280,532; p=subprocess.Popen(['ffmpeg','-v','error','-i',sys.argv[1],'-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE); M=[]
while len(b:=p.stdout.read(W*H))==W*H:
    a=np.frombuffer(b,np.uint8).reshape(H,W).astype(np.int16); M.append((np.median(np.abs(np.diff(a[::3],axis=1)),0).max(),np.median(np.abs(np.diff(a[:,::3],axis=0)),1).max()))
M=np.array(M); bad=[(i,round(i/24,2),M[i].tolist()) for i in range(1,len(M)-1) if ((M[i]>M[i-1]+12)&(M[i]>M[i+1]+12)).any()]
print(len(M),'frames, one frame seams:',bad)
