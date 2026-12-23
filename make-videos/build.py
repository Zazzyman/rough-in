"""Makes the lesson videos.

  python make-videos/build.py WORK_FOLDER                  every video, into the videos folder
  python make-videos/build.py WORK_FOLDER --sheet 2 IDS    one picture per video showing each line, to check by eye
  add --voice to record the narration again after changing script.json (only for the IDS you name, if you name any)

Needs Windows (for its built-in voice), Python, ffmpeg and Chrome. Apart from loading two fonts, nothing leaves this computer."""
import argparse, functools, http.server, json, os, shutil, subprocess, threading
from pathlib import Path
import voice

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'videos'
ap = argparse.ArgumentParser()
ap.add_argument('work'); ap.add_argument('ids', nargs='*'); ap.add_argument('--sheet', type=int, default=0)
ap.add_argument('--voice', action='store_true'); ap.add_argument('--tabs', type=int, default=4)
a = ap.parse_args()
work = Path(a.work).resolve(); work.mkdir(parents=True, exist_ok=True); OUT.mkdir(exist_ok=True)
if a.voice or not (work / 'times.json').exists(): voice.main(work, a.ids)
script = json.loads((HERE / 'script.json').read_text(encoding='utf-8'))
times = json.loads((work / 'times.json').read_text())
ids = a.ids or list(script)
enc = {}; finished = threading.Semaphore(0)

def encoder(i):
    if i not in enc:
        enc[i] = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '24', '-i', '-', '-i', str(work / f'{i}.wav'),
            '-map', '0:v', '-map', '1:a', '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '25', '-g', '120',
            '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '64k', '-ac', '1', '-ar', '44100', '-movflags', '+faststart', '-map_metadata', '-1', '-fflags', '+bitexact', '-shortest', str(OUT / f'{i}.mp4')], stdin=subprocess.PIPE)
    return enc[i]

class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
    def translate_path(self, p):
        return str(work / 'times.json') if p.split('?')[0] == '/work/times.json' else super().translate_path(p)
    def do_POST(self):
        body = self.rfile.read(int(self.headers['Content-Length'] or 0))
        _, kind, *rest = self.path.split('/'); i = rest[0] if rest else ''
        if kind != 'log' and i not in script: self.send_error(404); return
        if kind == 'frames': encoder(i).stdin.write(body)
        elif kind == 'poster': (OUT / f'{i}.jpg').write_bytes(body)
        elif kind == 'sheet': (work / f'sheet-{i}.jpg').write_bytes(body)
        elif kind == 'done': p = enc[i]; p.stdin.close(); p.wait(); print(i, 'encoded' if p.returncode == 0 else f'FAILED {p.returncode}', flush=True)
        elif kind == 'log':
            t = body.decode(); print(t, flush=True)
            if t == 'ALL DONE': finished.release()
        self.send_response(200); self.send_header('Content-Length', '0'); self.end_headers()

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=str(HERE)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
places = (shutil.which('chrome'), r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe', '/usr/bin/google-chrome')
chrome = next(c for c in places if c and os.path.exists(c))
runs = []
for k in range(1 if a.sheet else min(a.tabs, len(ids))):
    n = 1 if a.sheet else min(a.tabs, len(ids))
    q = ','.join(ids[k::n]) + (f'&sheet={a.sheet}' if a.sheet else '')
    runs.append(subprocess.Popen([chrome, '--headless=new', '--disable-gpu', '--no-first-run', '--disable-extensions', '--disable-sync', '--disable-background-timer-throttling',
        f'--user-data-dir={work / f"chrome{k}"}', f'http://127.0.0.1:{srv.server_port}/index.html?ids={q}'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
for _ in runs: finished.acquire()
for r in runs: r.terminate()
srv.shutdown()
if not a.sheet:  # tell the app which videos exist and how long they are
    js = HERE.parent / 'lessons.js'; s = js.read_text(encoding='utf-8'); i = s.index('const VIDEOS=')
    have = {k: int(times[k]['len']) for k in script if (OUT / f'{k}.mp4').exists()}
    js.write_text(s[:i] + 'const VIDEOS=' + json.dumps(have, separators=(',', ':')).replace('"', '') + ';\n', encoding='utf-8', newline='\n')
