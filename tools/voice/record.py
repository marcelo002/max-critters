"""tools/voice/.work/venv/bin/python tools/voice/record.py [worker workers]
Records every job in .work/jobs.json that has no clip yet: Bella for English, Dora for Portuguese."""
import json, os, subprocess, sys, numpy as np, onnxruntime as ort
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__)); W = HERE + '/.work/'; OUT = HERE + '/../../voice/'; R = 24000
VOICE = {'en': ('af_bella', .92), 'pt': ('pf_dora', .88)}
opt = ort.SessionOptions(); opt.intra_op_num_threads = 1
net = ort.InferenceSession(W + 'kokoro.onnx', opt); styles = np.load(W + 'voices.npz')
tok = Kokoro.from_session(net, W + 'voices.npz').tokenizer

def speak(text, lang, g2p, lead=''):
    """Audio of text, starting exactly at its first sound. lead is said first and cut off."""
    name, speed = VOICE[lang]
    pre = tok.phonemize(lead, g2p).strip() + ' ' if lead else ''
    ids = tok.tokenize(pre + tok.phonemize(text, g2p).strip())
    if len(ids) > 500: raise ValueError('too long, split it: ' + text[:60])
    wav, frames = net.run(None, {'input_ids': np.array([[0, *ids, 0]], 'int64'), 'style': styles[name][len(ids)], 'speed': np.array([speed], 'f4')})
    skip = 1 + (len(tok.tokenize(pre)) if pre else 0)
    return wav.ravel()[max(0, int(frames.ravel()[:skip].sum()) * 600 - 480):]

def clip(job):
    text = job['text']; lead = ''
    if job['l'] == 'pt' and job['g'] == 'pt-br':
        if text[-1] not in '.!?,': text += '.'
        # Dora puts a stray sound before a word that stands alone, so short ones are said after a lead-in
        if len(text.split()) <= 2: lead = 'Ela disse:'
    a = speak(text, job['l'], job['g'], lead)
    loud = np.flatnonzero(np.abs(a) > np.abs(a).max() * .012); a = a[max(0, loud[0] - 360):loud[-1] + 1200].astype('f4').copy()
    n = min(240, len(a) // 4); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
    v = a[np.abs(a) > np.abs(a).max() * .08]
    return a * min(.13 / np.sqrt((v ** 2).mean()), .93 / np.abs(a).max())

if __name__ == '__main__':
    w, n = (int(x) for x in sys.argv[1:3]) if len(sys.argv) > 2 else (0, 1); done = 0
    for i, j in enumerate(json.load(open(W + 'jobs.json'))):
        f = f"{OUT}{j['l']}/{j['id']}.mp3"
        if i % n != w or os.path.exists(f): continue
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k',
                        '-map_metadata', '-1', '-write_xing', '0', '-f', 'mp3', f + '.part'], input=clip(j).tobytes(), check=True)
        os.replace(f + '.part', f); done += 1
    print('recorded', done)
