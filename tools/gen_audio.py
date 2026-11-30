"""Generate cached neural audio. Run collect_texts.js first; safely resumable.
Voices via https://github.com/rany2/edge-tts (online generation, local playback).
"""
import asyncio
import argparse
import json
import os
from pathlib import Path
import edge_tts

BASE = Path(__file__).resolve().parent.parent
OUT = BASE / 'audio'
OUT.mkdir(exist_ok=True)
VOICES = {'enF': 'en-US-JennyNeural', 'enM': 'en-US-AndrewNeural',
          'gbF': 'en-GB-SoniaNeural', 'gbM': 'en-GB-RyanNeural',
          'viF': 'vi-VN-HoaiMyNeural', 'viM': 'vi-VN-NamMinhNeural'}

def h(text):
    x = 5381
    raw = text.encode('utf-16-le')
    for i in range(0, len(raw), 2):
        x = ((x * 33) ^ int.from_bytes(raw[i:i+2], 'little')) & 0xFFFFFFFF
    return format(x, 'x')

def manifest():
    names = sorted(p.stem for p in OUT.glob('*.mp3') if p.stat().st_size > 0)
    tmp = BASE / 'audio_manifest.js.tmp'
    tmp.write_text('var AUDIO_FILES = new Set(' + json.dumps(names) + ');\n')
    tmp.replace(BASE / 'audio_manifest.js')
    return len(names)

async def one(sem, key, text):
    target = OUT / f'{key}_{h(text)}.mp3'
    if target.exists() and target.stat().st_size:
        return True
    async with sem:
        tmp = target.with_suffix('.part')
        for attempt in range(3):
            try:
                await asyncio.wait_for(edge_tts.Communicate(text, VOICES[key]).save(str(tmp)), 180)
                if not tmp.stat().st_size:
                    raise ValueError('Empty audio')
                tmp.replace(target)
                manifest()
                return True
            except Exception as error:
                tmp.unlink(missing_ok=True)
                if attempt == 2:
                    print(f'Failed {target.name}: {error}', flush=True)
                else:
                    await asyncio.sleep(2 * (attempt + 1))
    return False

async def main(english_only=False):
    data = json.loads((BASE / 'tools/texts.json').read_text())
    sample = "Hello! Let's practise English together. Listen carefully, then repeat after me."
    sem = asyncio.Semaphore(int(os.environ.get("TTS_CONCURRENCY", "16")))
    manifest()
    jobs = [one(sem, key, text) for text in [sample] + data['en']
            for key in ('enF', 'enM', 'gbF', 'gbM')]
    if not english_only:
        jobs += [one(sem, key, text) for text in data['vi'] for key in ('viF', 'viM')]
    results = await asyncio.gather(*jobs)
    print(f'Audio ready: {manifest()}; failed: {results.count(False)}', flush=True)
    if not all(results):
        raise SystemExit(1)

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument("--english-only", action="store_true")
    args = parser.parse_args()
    asyncio.run(main(args.english_only))
