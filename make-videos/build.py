"""Makes the lesson videos. They're silent: the words are on the screen, so each line stays up long enough to read.

  python make-videos/build.py WORK_FOLDER                  every video, into the videos folder
  python make-videos/build.py WORK_FOLDER IDS              only the videos you name
  python make-videos/build.py WORK_FOLDER --sheet 2 IDS    one picture per video showing each line, to check by eye

The words are in script.json. Each video's pictures are drawn by the function with its name in a scenes file.
Needs Python, ffmpeg and Chrome. Apart from loading the font, nothing leaves this computer."""
import argparse, functools, http.server, json, os, shutil, subprocess, threading
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'videos'
ap = argparse.ArgumentParser()
ap.add_argument('work'); ap.add_argument('ids', nargs='*'); ap.add_argument('--sheet', type=int, default=0); ap.add_argument('--tabs', type=int, default=4)
a = ap.parse_args()
work = Path(a.work).resolve(); work.mkdir(parents=True, exist_ok=True); OUT.mkdir(exist_ok=True)
script = json.loads((HERE / 'script.json').read_text(encoding='utf-8'))
ids = a.ids or list(script)

LEAD, TAIL = .4, 1.2
def timing(lines):  # when each line starts and ends, in seconds
    at, t = [], LEAD
    for l in lines:
        d = max(3.8, 1.6 + .34 * len(l.split())); at.append([round(t, 3), round(t + d - .3, 3)]); t += d
    return {'at': at, 'len': round(t + TAIL, 3)}
times = {k: timing(v['lines']) for k, v in script.items()}
(work / 'times.json').write_text(json.dumps(times), encoding='utf-8')
enc = {}; finished = threading.Semaphore(0)

def encoder(i):
    if i not in enc:
        enc[i] = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '24', '-i', '-', '-an',
            '-vf', 'scale=in_range=full:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-tune', 'animation', '-crf', '27', '-g', '120',
            '-movflags', '+faststart', '-map_metadata', '-1', '-fflags', '+bitexact', str(OUT / f'{i}.mp4')], stdin=subprocess.PIPE)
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

http.server.ThreadingHTTPServer.request_queue_size = 64
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Handler, directory=str(HERE)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
places = (shutil.which('chrome'), r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe', '/usr/bin/google-chrome')
chrome = next(c for c in places if c and os.path.exists(c))
runs, n = [], min(a.tabs, len(ids))
for k in range(n):
    q = ','.join(ids[k::n]) + (f'&sheet={a.sheet}' if a.sheet else '')
    runs.append(subprocess.Popen([chrome, '--headless=new', '--disable-gpu', '--no-first-run', '--disable-extensions', '--disable-sync', '--disable-background-timer-throttling',
        f'--user-data-dir={work / f"chrome-{os.getpid()}-{k}"}', f'http://127.0.0.1:{srv.server_port}/index.html?ids={q}'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
for _ in runs: finished.acquire()
for r in runs:  # stop each Chrome this started, with its helpers
    if os.name == 'nt': subprocess.run(['taskkill', '/T', '/F', '/PID', str(r.pid)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    else: r.terminate()
for k in range(n): shutil.rmtree(work / f'chrome-{os.getpid()}-{k}', ignore_errors=True)
srv.shutdown()
if not a.sheet:  # tell the app which videos exist, how long they are and when each line starts
    have = [k for k in script if (OUT / f'{k}.mp4').exists()]
    js = HERE.parent / 'lessons.js'; s = js.read_text(encoding='utf-8'); i = s.index('const VIDEOS=')
    js.write_text(s[:i] + 'const VIDEOS=' + json.dumps({k: int(times[k]['len']) for k in have}, separators=(',', ':')).replace('"', '') + ';\n', encoding='utf-8', newline='\n')
    (HERE.parent / 'captions.js').write_text('/* The words in each video, with the second each line starts. build.py writes this file. */\nconst LINES={\n' + ',\n'.join(
        k + ':' + json.dumps([[round(x[0], 1), l] for x, l in zip(times[k]['at'], script[k]['lines'])], ensure_ascii=False, separators=(',', ':')) for k in have) + '};\n', encoding='utf-8', newline='\n')
