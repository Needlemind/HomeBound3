# Makes samples/<instrument>.js from VS Chamber Orchestra: Community Edition (CC0, Versilian Studios;
# github.com/sgossner/VSCO-2-CE) for engine/music.js. Run it in a folder holding that library as repo/, with the two lists beside it:
#   samples-pick.txt   <instrument>\t<path to a WAV in the library>, one line a note
#   samples-pitch.txt  for the glockenspiel and timpani (whose files aren't named by note): "... det=<midi> <file name>"
# Usage: python3 tools/samples.py <out dir>     Needs numpy, scipy and ffmpeg (for the MP3s).
import numpy as np, scipy.io.wavfile as wf, scipy.signal as ss, re, os, subprocess, base64, json, warnings, sys
warnings.filterwarnings('ignore')
import tempfile
HERE=os.path.dirname(os.path.abspath(__file__))
SR=44100; OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True); TMP=tempfile.mkdtemp()
NOTE={'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11}
OFF={'strings':12,'cello':12,'horn':12,'flute':12,'harp':0,'bells':12}
det={l.split()[-1]:float(l.split('det=')[1].split()[0]) for l in open(os.path.join(HERE,'samples-pitch.txt'))}
# per instrument: seconds kept, whether it loops (sustain), bitrate
CFG={'piano':(3.6,0,64),'harp':(3.0,0,64),'glock':(2.4,0,80),'bells':(5.0,0,96),'timpani':(3.0,0,64),'timpaniroll':(3.0,1,64),
     'strings':(0,1,64),'cello':(0,1,64),'horn':(0,1,64),'flute':(0,1,64)}
def load(p):
    sr,x=wf.read(p); x=x.astype(np.float64)
    if x.ndim>1: x=x.mean(1)
    if sr!=SR: from math import gcd; g=gcd(SR,sr); x=ss.resample_poly(x,SR//g,sr//g)
    return x/np.abs(x).max()
def midi(inst,p):
    f=p.split('/')[-1]
    if inst=='piano': return 21+2*int(re.search(r'_(\d{3})\.wav',f).group(1))
    if inst in ('glock','timpani','timpaniroll'): return int(round(det[f]))
    m=re.search(r'_([A-G]#?)(\d)_',f); return NOTE[m.group(1)]+12*(int(m.group(2))+1)+OFF[inst]
lib={}
for line in open(os.path.join(HERE,'samples-pick.txt')):
    inst,p=line.rstrip('\n').split('\t'); x=load('repo/'+p); keep,loop,br=CFG[inst]
    on=int(np.argmax(np.abs(x)>0.05)); a=max(0,on-int(0.005*SR)); x=x[a:]          # onset 5ms in
    rec={'m':midi(inst,p)}
    if loop:   # a seamless loop in the steady part: [ls, le), its end crossfaded into what comes before its start
        n=len(x); ls=int(min(1.2,n/SR*0.4)*SR); le=int(min(3.0,n/SR-0.4)*SR); xf=int(0.25*SR)
        if le-ls<int(0.8*SR): ls=max(int(0.3*SR),le-int(0.8*SR))
        t=np.linspace(0,1,xf); fo=np.cos(t*np.pi/2); fi=np.sin(t*np.pi/2)
        y=x[:le].copy(); y[le-xf:le]=x[le-xf:le]*fo+x[ls-xf:ls]*fi
        x=np.concatenate([y,y[ls:ls+int(0.3*SR)]])   # (a little past the end, the loop's start again, for decoders' edges)
        rec['ls']=round(ls/SR,5); rec['le']=round(le/SR,5)
    else:
        n=min(len(x),int(keep*SR)); x=x[:n].copy(); f=int(0.4*SR); x[-f:]*=np.linspace(1,0,f)**2
    x=x/np.abs(x).max()*0.9
    w=f'{TMP}/{inst}_{rec["m"]}.wav'; wf.write(w,SR,(x*32767).astype(np.int16))
    mp=w[:-4]+'.mp3'; subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-ar',str(SR),'-c:a','libmp3lame','-b:a',f'{br}k',mp],check=True)
    rec['d']=base64.b64encode(open(mp,'rb').read()).decode(); rec['len']=round(len(x)/SR,3)
    lib.setdefault(inst,[]).append(rec)
tot=0
for inst,recs in lib.items():
    recs.sort(key=lambda r:r['m'])
    body=json.dumps({'notes':recs},separators=(',',':'))
    js=f"// {inst}: from VS Chamber Orchestra: Community Edition (CC0; Versilian Studios). Made by tools/samples.py\nMUSIC_SAMPLES[{json.dumps(inst)}]={body};\n"
    open(f'{OUT}/{inst}.js','w').write(js); tot+=len(js)
    print(f"{inst:12s} {len(recs):3d} notes {[r['m'] for r in recs]} {len(js)//1024}KB", ' loops' if 'ls' in recs[0] else '')
print('TOTAL',tot//1024,'KB')
