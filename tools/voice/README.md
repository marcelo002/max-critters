# Recording more lines

The game speaks through `say(text)` (English, Bella) and `sayPT(text)` (Portuguese, Dora). Each line is matched to the fewest clips in `voice/` that cover it. If any part has no clip, the iPad's own voice reads the whole line.

1. `sh tools/voice/setup.sh` once, to get the free Kokoro model. It needs node, npm, python3 and ffmpeg, about 100 MB.
2. Put the new lines in a text file, one per line, exactly as the game says them.
3. `node tools/voice/add.js en lines.txt` (or `pt`) adds the phrases that have no clip yet.
4. `tools/voice/.work/venv/bin/python tools/voice/record.py` records them. For long lists run several at once: `record.py 0 4`, `record.py 1 4`, and so on.
5. Commit `voice/`.

- Lines are split into sentences, and each sentence is one clip.
- For a line with a changing part, add the pieces: `The capital of,` and `France,` and `is Paris.` A piece that ends in a comma is said as the middle of a sentence. Whole sentences sound smoother, so list them in full when there are not too many.
- Numbers 0 to 1,100, clock times and coin amounts used in the game already have clips.
- Clip names come from the phrase itself (`voHash` in `index.html`), so two branches can add clips without clashing. If `voice/en.json` conflicts in a merge, keep the lines from both sides.
- `__game.voPlan(text, 'en')` in the browser console shows which clips a line uses, or null if it is not covered.
