# Makes samples/perc.js, the recorded percussion, from VS Chamber Orchestra: Community Edition (CC0, Versilian
# Studios; github.com/sgossner/VSCO-2-CE, its "VSCO 1 Percussion" folder) for engine/music.js.
# A kit, not an instrument: each drum is a note number (DRUMS below), played as recorded, never repitched. A drum has
# several recordings: at different strengths (lv, 0..1: the engine plays the one nearest the note's velocity) and
# takes of the same strength (the engine goes round them, so no two hits in a row are the same).
# Levels stay as recorded, relative to the drum's loudest, so soft takes stay soft.
# The hand drums (60-64) are from the same library's congas and bongos.
# Usage: python3 tools/drums.py <folder of the WAVs below> <out dir>     Needs numpy, scipy and ffmpeg.
import numpy as np, scipy.io.wavfile as wf, subprocess, base64, json, os, sys, tempfile, warnings
warnings.filterwarnings('ignore')
SR = 44100
LV = {'pp': 0.25, 'p': 0.4, 'mp': 0.5, 'mf': 0.6, 'f': 0.75, 'ff': 0.85, 'fff': 1.0}
# note: (name, seconds kept, [(file, strength), ...])
DRUMS = {
  35: ('bass drum', 3.0, [('bdrum_mp_1', 'mp'), ('bdrum_mp_2', 'mp'), ('bdrum_f_1', 'f'), ('bdrum_f_2', 'f'), ('bdrum_fff_1', 'fff')]),
  37: ('rimshot', 0.4, [('snare3_rimshot_f_1', 'f')]),
  38: ('marching snare', 0.5, [('snare3_pp_1', 'pp'), ('snare3_pp_2', 'pp'), ('snare3_p_1', 'p'), ('snare3_p_2', 'p'), ('snare3_p_3', 'p'),
        ('snare3_f_1', 'f'), ('snare3_f_2', 'f'), ('snare3_fff_1', 'fff')]),
  41: ('tenor drum, low', 1.2, [('tenor_mf_1', 'mf'), ('tenor_mf_2', 'mf'), ('tenor_mf_3', 'mf'), ('tenor_ff_1', 'ff'), ('tenor_ff_2', 'ff')]),
  43: ('tenor drum, high', 1.2, [('tenorH_mf_1', 'mf'), ('tenorH_mf_2', 'mf'), ('tenorH_mf_3', 'mf'), ('tenorH_ff_1', 'ff'), ('tenorH_ff_2', 'ff')]),
  47: ('giant drum', 0.8, [('EthnicLargeMallet_hit_mf_1', 'mf'), ('EthnicLargeMallet_hit_ff_1', 'ff'), ('EthnicLargeMallet_hit_ff_2', 'ff')]),
  49: ('crash cymbals', 3.5, [('crash_hit_mp_loose', 'mp'), ('crash_hit_ff_loose', 'ff')]),
  52: ('cymbal swell', 0, [('susp_hit_softmall_roll2_cresc', 'f')]),   # (0: cut at its loudest, so it can be timed to land on a beat)
  54: ('shaker', 0, [('shake1', 'p'), ('shake2', 'p'), ('shake3', 'p'), ('shake4', 'p')]),     # (0: all of it)
  60: ('bongo, high', 0.8, [('HighBongo1', 'f'), ('HighBongo2', 'f')]),
  61: ('bongo, low', 0.8, [('LowBongo1', 'f'), ('LowBongo2', 'f')]),
  62: ('conga, high', 0.8, [('ethnicHighOpen_hit_f_1', 'f'), ('ethnicHighOpen_hit_f_2', 'f')]),
  63: ('conga, low', 0.9, [('ethnicLowOpen_hit_mp_1', 'mp'), ('ethnicLowOpen_hit_mp_2', 'mp'), ('ethnicLowOpen_hit_f_1', 'f'), ('ethnicLowOpen_hit_f_2', 'f')]),
  64: ('conga, high, muted', 0.6, [('ethnicHigh_hit_mp_1', 'mp'), ('ethnicHigh_hit_f_1', 'f')]),
}

def load(p):
    sr, x = wf.read(p); x = x.astype(np.float64) / {np.dtype('int16'): 32768, np.dtype('int32'): 2 ** 31}.get(x.dtype, 1)
    if x.ndim > 1: x = x.mean(1)
    assert sr == SR, p
    return x

src, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); TMP = tempfile.mkdtemp()
notes, info = [], {}
for m, (name, keep, files) in DRUMS.items():
    xs = [load(os.path.join(src, f + '.wav')) for f, _ in files]
    top = max(np.abs(x).max() for x in xs)                       # (the drum's loudest take sets its level)
    for (f, lv), x in zip(files, xs):
        x = x / top; pk = np.abs(x).max()
        on = int(np.argmax(np.abs(x) > pk * 0.05)); x = x[max(0, on - int(0.003 * SR)):]   # onset 3ms in
        if m == 52:                                               # the swell: up to its loudest
            env = np.convolve(x ** 2, np.ones(2205) / 2205, 'same'); x = x[:int(np.argmax(env)) + int(0.02 * SR)]
            info['swell'] = round(len(x) / SR - 0.003, 3)
        elif keep: x = x[:int(keep * SR)]
        n = min(len(x), int(0.05 * SR)) if m != 52 else int(0.005 * SR)
        x[-n:] *= np.linspace(1, 0, n)                              # (a short fade at the end)
        wf.write(os.path.join(TMP, 'a.wav'), SR, (x * 32767).astype(np.int16))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(TMP, 'a.wav'), '-ac', '1', '-b:a', '80k', os.path.join(TMP, 'a.mp3')], check=True)
        notes.append({'m': m, 'lv': LV[lv], 'd': base64.b64encode(open(os.path.join(TMP, 'a.mp3'), 'rb').read()).decode()})
open(os.path.join(OUT, 'perc.js'), 'w').write(
    '// perc: from VS Chamber Orchestra: Community Edition (CC0; Versilian Studios). Made by tools/drums.py\n'
    '// ' + ', '.join(f'{m} {d[0]}' for m, d in DRUMS.items()) + '\n'
    'MUSIC_SAMPLES["perc"]=' + json.dumps({'kit': True, 'notes': notes}, separators=(',', ':')) + ';\n')
print(len(notes), 'recordings;', info, os.path.getsize(os.path.join(OUT, 'perc.js')) // 1024, 'KB')
