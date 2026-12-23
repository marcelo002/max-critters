#!/bin/sh
# Gets the free Kokoro voice model (no key needed) into ./.work next to this script. Needs node, npm, python3 and ffmpeg.
set -e
cd "$(dirname "$0")"; mkdir -p .work/dl; cd .work/dl
npm pack --silent kokoro-q8-shards@1.0.0 kokoro-js@1.2.1
mkdir -p model voices
tar xzf kokoro-q8-shards-1.0.0.tgz -C model; tar xzf kokoro-js-1.2.1.tgz -C voices
cd ..; python3 -m venv venv; venv/bin/pip install -q kokoro-onnx==0.6.1 numpy onnx
venv/bin/python -I - <<'P'
import hashlib,numpy as np,onnx
b=b''.join(open(f'dl/model/package/kokoro-q8.part{i}.bin','rb').read() for i in range(6))
assert hashlib.sha256(b).hexdigest()=='fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478','model file is not the expected one'
m=onnx.load_from_string(b)
# also return how long each sound lasts, so a clip can be cut exactly where its first word starts
m.graph.output.append(onnx.ValueInfoProto(name='/encoder/Clip_output_0'));onnx.save(m,'kokoro.onnx')
np.savez('voices.npz',**{n:np.fromfile(f'dl/voices/package/voices/{n}.bin','<f4').reshape(-1,1,256) for n in('af_bella','pf_dora')})
P
echo ready
