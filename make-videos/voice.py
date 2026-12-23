"""Turns script.json into one narration track per video, plus the time each line starts and ends."""
import json, re, subprocess, sys, wave, array
from pathlib import Path
HERE = Path(__file__).parent
SAY = [  # how the voice should say things that are written short
    (r'14-2', 'fourteen two'), (r'12-2', 'twelve two'), (r'\b14 gauge', 'fourteen gauge'), (r'\b12 gauge', 'twelve gauge'), (r'\b10 gauge', 'ten gauge'),
    (r'1-1/4 inches', 'one and a quarter inches'), (r'4-1/2 feet', 'four and a half feet'), (r'3-3/8', 'three and three eighths'),
    (r'9/16', 'nine sixteenths'), (r'1/2 inch', 'half inch'), (r'1/4 inch', 'a quarter inch'),
    (r'5/16', 'five sixteenths'), (r'5/8', 'five eighths'), (r'\b0\.5\b', 'zero point five'), (r'\b1000 V\b', 'one thousand volts'), (r'\b911\b', 'nine one one'), (r'\b811\b', 'eight one one'),
    (r'\bNM\b', 'N M'), (r'\bMC\b', 'M C'), (r'\bUF\b', 'U F'), (r'\bPVC\b', 'P V C'), (r'\b208\b', 'two oh eight'), (r'raintight', 'rain tight'),
    (r'\b120\b', 'one twenty'), (r'\b240\b', 'two forty'), (r'\b277\b', 'two seventy-seven'), (r'\b480\b', 'four eighty'), (r'\b360\b', 'three sixty'),
    (r'\bGFCI', 'G F C I'), (r'\bAFCI', 'A F C I'), (r'\bEMT\b', 'E M T'), (r'\bOL\b', 'O L'), (r'\bCOM\b', 'com'),
    (r'\bAC\b', 'A C'), (r'\bDC\b', 'D C'), (r'\bLINE\b', 'line'), (r'\bLOAD\b', 'load'), (r'\bTEST\b', 'test'), (r'\b1,500\b', 'fifteen hundred'),
    (r'for a quarter inch of', 'a quarter inch of'), (r'At a quarter inch', 'At a quarter inch'), (r'by a quarter inch', 'by a quarter inch')]
def spoken(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
LEAD, GAP, TAIL = .7, .62, 1.6
def main(work, only=()):  # only: record just these videos and keep the rest
    work = Path(work); work.mkdir(parents=True, exist_ok=True)
    d = json.loads((HERE / 'script.json').read_text(encoding='utf-8'))
    d = {k: v for k, v in d.items() if not only or k in only}
    items = [{'file': f'{k}-{i}.wav', 'text': spoken(l)} for k, v in d.items() for i, l in enumerate(v['lines'])]
    (work / 'spoken.json').write_text(json.dumps(items), encoding='utf-8')
    subprocess.run(['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', str(HERE / 'speak.ps1'), '-Work', str(work)], check=True)
    old = work / 'times.json'
    times = json.loads(old.read_text(encoding='utf-8')) if only and old.exists() else {}
    for k, v in d.items():
        out, at, rate = array.array('h'), [], None
        def quiet(s): out.extend([0] * int(rate * s))
        for i in range(len(v['lines'])):
            with wave.open(str(work / f'{k}-{i}.wav')) as w:
                assert w.getnchannels() == 1 and w.getsampwidth() == 2, k
                if rate is None: rate = w.getframerate(); quiet(LEAD)
                a = array.array('h', w.readframes(w.getnframes()))
            lo = next((j for j, x in enumerate(a) if abs(x) > 250), 0); hi = len(a) - next((j for j, x in enumerate(reversed(a)) if abs(x) > 250), 0)
            a = a[max(0, lo - rate // 50):min(len(a), hi + rate // 12)]
            s = len(out) / rate; out.extend(a); at.append([round(s, 3), round(len(out) / rate, 3)]); quiet(GAP)
        quiet(TAIL)
        with wave.open(str(work / f'{k}.wav'), 'wb') as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(out.tobytes())
        times[k] = {'at': at, 'len': round(len(out) / rate, 3)}
    (work / 'times.json').write_text(json.dumps(times), encoding='utf-8')
    print({k: round(t['len']) for k, t in times.items()}, 'total', round(sum(t['len'] for t in times.values()) / 60, 1), 'min')
if __name__ == '__main__': main(sys.argv[1])
