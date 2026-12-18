#!/usr/bin/env python3
"""Import an MP3 for the jukebox without transcoding it or changing story cues.

Run from a source checkout with FFmpeg on PATH. Keep the original outside
the site directory. The ID is permanent in saves and the offline cache.

    python3 tools/add-song.py ../track.mp3 --id night-drive --title "Night Drive" --tag 夜行 --bpm 160 --cue 48.5
"""
import argparse
from array import array
import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile


def decode(source, *options):
    return subprocess.check_output([
        'ffmpeg', '-nostdin', '-v', 'error', '-xerror', '-protocol_whitelist', 'file,pipe',
        '-f', 'mp3', '-i', str(source), '-map', '0:a:0', *options
    ])


def pcm_hash(path):
    return decode(path, '-f', 'hash', '-hash', 'sha256', '-')


def waveform(path):
    samples = array('f')
    samples.frombytes(decode(path, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'))
    if sys.byteorder != 'little':
        samples.byteswap()
    # Match the catalog's 94 equal-duration RMS bars, distributing the remainder first.
    width, extra = divmod(len(samples), 94)
    if not width:
        raise ValueError('No usable audio')
    levels, start = [], 0
    for i in range(94):
        stop = start + width + (i < extra)
        levels.append(math.sqrt(sum(x*x for x in samples[start:stop]) / (stop-start)))
        start = stop
    low, high = min(levels), max(levels)
    if high == low:
        bars = [48 if high else 6] * 94
    else:
        bars = [int(6 + 92 * (v-low) / (high-low)) for v in levels]
    return round(len(samples)/8000, 3), bars


def append_track(args):
    root = args.root.resolve()
    catalog = root / 'songs.js'
    music = root / 'assets' / 'music'
    if catalog.is_symlink() or root not in music.resolve().parents:
        raise ValueError('The catalog and music folder must be inside the source checkout')
    source = args.source.resolve()
    if not source.is_file() or source.suffix.lower() != '.mp3':
        raise ValueError('Supply an existing MP3 file')
    if (not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', args.id)
            or args.id in {'off', 'mix', 'single', 'constructor', 'prototype'}
            or re.fullmatch(r'con|prn|aux|nul|com[0-9]|lpt[0-9]', args.id)):
        raise ValueError('Use a non-reserved ID with lowercase letters, digits and single hyphens')
    if not re.fullmatch(r'#[0-9a-fA-F]{6}', args.color):
        raise ValueError('Use a #RRGGBB color')
    for text in (args.title, args.tag):
        if not text or not text.replace('　', ' ').isprintable():
            raise ValueError('Title and tag must be nonempty single-line text')
    if not (0 < args.bpm < 1000 and 0 < args.gain <= 2 and math.isfinite(args.cue)):
        raise ValueError('BPM must be 1–999, gain above 0 and at most 2, cue finite')

    original = catalog.read_bytes()
    js = original.decode('utf-8')
    markers = list(re.finditer(r'(?m)^[ \t]*const tracks\s*=\s*(?=\[)', js))
    if len(markers) != 1:
        raise ValueError('Expected one const tracks array in songs.js')
    tracks, end = json.JSONDecoder().raw_decode(js, markers[0].end())
    if not js[end:].lstrip().startswith(';') or not all(
            isinstance(t, dict) and isinstance(t.get('id'), str) for t in tracks):
        raise ValueError('Unexpected songs.js catalog format')
    dest = music / (args.id + '.mp3')
    if any(t['id'].lower() == args.id for t in tracks) or (music.exists() and any(
            f.name.lower() == dest.name for f in music.iterdir())):
        raise ValueError('This ID or MP3 filename is already in use')

    with tempfile.TemporaryDirectory(dir=root, prefix='.import-') as tmp:
        staged = Path(tmp) / dest.name
        decode(source, '-map_metadata', '-1', '-map_chapters', '-1', '-vn', '-c:a', 'copy',
               '-write_id3v1', '0', '-id3v2_version', '0', str(staged))
        if pcm_hash(source) != pcm_hash(staged):
            raise ValueError('Decoded audio changed during import')
        seconds, wave = waveform(staged)
        if not 0 <= args.cue < seconds:
            raise ValueError(f'Cue must be within the track, from 0 to under {seconds} seconds')
        entry = dict(id=args.id, title=args.title, tag=args.tag, bpm=args.bpm, seconds=seconds,
                     gain=args.gain, cue=args.cue, color=args.color, wave=wave)
        line = json.dumps(entry, ensure_ascii=False, allow_nan=False, separators=(',', ':'))
        line = line.replace('<', '\\u003c')  # Safe in a bundled HTML script as well.
        before = js[:end-1].rstrip()
        newline = '\r\n' if '\r\n' in js else '\n'
        updated = before + (',' if tracks else '') + newline + '  ' + line + js[len(before):]
        pending = Path(tmp) / 'songs.js'
        pending.write_bytes(updated.encode('utf-8'))
        shutil.copymode(catalog, pending)

        # Never overwrite another track. Publish the catalog only after copying the MP3.
        music.mkdir(parents=True, exist_ok=True)
        with staged.open('rb') as audio:
            output = dest.open('xb')
            try:
                with output:
                    shutil.copyfileobj(audio, output)
                if catalog.read_bytes() != original:
                    raise ValueError('songs.js changed during import, please retry')
                pending.replace(catalog)
            except BaseException:
                dest.unlink()
                raise
    print(f'Added {dest.name} ({seconds:.3f} s) to songs.js. Decoded PCM verified.')


def main():
    parser = argparse.ArgumentParser(description=__doc__,
                                     formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('source', type=Path)
    parser.add_argument('--id', required=True, help='permanent lowercase slug')
    parser.add_argument('--title', type=str.strip, required=True)
    parser.add_argument('--tag', type=str.strip, required=True)
    parser.add_argument('--bpm', type=int, required=True)
    parser.add_argument('--cue', type=float, default=0, help='preview start in seconds, default 0')
    parser.add_argument('--gain', type=float, default=1, help='linear playback gain, default 1')
    parser.add_argument('--color', default='#67e9da', help='quoted #RRGGBB accent')
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1],
                        help='source directory containing songs.js, defaults to parent of tools')
    try:
        append_track(parser.parse_args())
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        parser.error(str(error))


if __name__ == '__main__':
    main()
