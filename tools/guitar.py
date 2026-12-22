# Makes samples/acoustic.js, the recorded steel-string guitar, for engine/music.js, from the tonejs-instruments library's guitar-acoustic
# (npm: tonejs-instrument-guitar-acoustic-mp3; Nicholaus Brosowsky; samples CC BY 3.0: the game's credits must name it).
# Only the notes the score uses most (the engine repitches the rest from the nearest), 4.5 seconds of each, its start found, its end faded.
# Usage: python3 -I tools/guitar.py <folder of its MP3s> <out file>     Needs numpy and ffmpeg.
import sys, os, subprocess, base64, json, numpy as np
src, out = sys.argv[1], sys.argv[2]; SR = 44100; NAMES = ['C','Cs','D','Ds','E','F','Fs','G','Gs','A','As','B']; notes = []
for m in [40, 43, 45, 47, 50, 52, 54, 55, 57, 59, 61, 62, 64, 66, 67, 69, 71, 74]:
    f = os.path.join(src, f'{NAMES[m % 12]}{m // 12 - 1}.mp3')
    x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).copy()
    on = int(np.argmax(np.abs(x) > 0.05 * np.abs(x).max())); x = x[max(0, on - int(0.005 * SR)):][:int(4.5 * SR)]
    n = int(0.8 * SR); x[-n:] *= np.linspace(1, 0, n) ** 2
    x *= 0.16 / np.sqrt((x[:SR] ** 2).mean()); x *= min(1, 0.95 / np.abs(x).max())                 # as loud as each other over the first second
    s = np.abs(np.fft.rfft(x[2000:2000 + SR] * np.hanning(SR), SR * 4)); hz = 440 * 2 ** ((m - 69) / 12)   # is it the note its name says?
    lo, hi = int(hz * 4 * 0.94), int(hz * 4 * 1.06); got = (lo + int(np.argmax(s[lo:hi]))) / 4; print(m, 'cents off', round(1200 * np.log2(got / hz)), 'peak', round(float(np.abs(x).max()), 2), 'secs', round(len(x) / SR, 1))
    mp3 = subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-i', '-', '-c:a', 'libmp3lame', '-b:a', '80k', '-f', 'mp3', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
    notes.append({'m': m, 'd': base64.b64encode(mp3).decode()})
open(out, 'w').write('// a steel-string acoustic guitar: from tonejs-instruments (Nicholaus Brosowsky), samples CC BY 3.0, cut and levelled. Made by tools/guitar.py\nMUSIC_SAMPLES["acoustic"]=' + json.dumps({'notes': notes}, separators=(',', ':')) + ';\n')
