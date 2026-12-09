import json, re, os, subprocess, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
VOICE = sys.argv[1]; OUT = sys.argv[2]; words = json.load(open(sys.argv[3]))
os.makedirs(OUT, exist_ok=True); TMP = OUT.rstrip('/') + '.tmp.wav'
k = Kokoro('kokoro-v1.0.onnx', 'voices-v1.0.bin')
slug = lambda w: re.sub(r'[^a-z0-9]+', '-', w.lower()).strip('-')
for i, w in enumerate(words):
    dst = f'{OUT}/{slug(w)}.mp3'
    if os.path.exists(dst): continue
    s, sr = k.create(w, voice=VOICE, speed=float(os.environ.get('SPEED','0.85')), lang='en-us')
    # cắt khoảng lặng đầu/cuối, chừa 60ms
    a = np.abs(s); thr = a.max() * 0.02
    idx = np.where(a > thr)[0]
    pad = int(sr * 0.06)
    s = s[max(0, idx[0] - pad): idx[-1] + pad] if len(idx) else s
    s = s / max(1e-6, np.abs(s).max()) * 0.9
    sf.write(TMP, s, sr)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', TMP, '-ac', '1', '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '48k', dst], check=True)
    if i % 100 == 0: print(i, w, flush=True)
print('done', len(os.listdir(OUT)))
