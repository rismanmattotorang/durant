"""Performs the music for a book.

Usage: python music.py [--book 2] <soundfont.sf2> <work folder> <out folder> [piece ...]

Every piece is written below as two short themes. The code then plays them the way a small group would:
the tempo leans into each phrase and eases at its end, notes swell and fade, winds slide into long notes,
players land a few milliseconds apart, and chords are rolled. All sounds are recordings of real instruments
from MuseScore General (MIT; strings from VSCO 2 CE, CC0). Needs: fluidsynth, ffmpeg, fdkaac, mido, numpy, scipy.
"""
import importlib, subprocess, sys, warnings
from pathlib import Path
import mido, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, fftconvolve, sosfilt

SR = 44100
warnings.filterwarnings('ignore', category=wavfile.WavFileWarning)
PIANO, CELESTA, MARIMBA, BELLS, DULCIMER, NYLON, VIOLIN, CELLO, HARP, STRINGS, CHOIR, HORN, OBOE, CORANGLAIS, CLARINET, FLUTE, RECORDER, PANFLUTE, SHAKUHACHI, SITAR, KOTO, KALIMBA, TAIKO = \
    0, 8, 12, 14, 15, 24, 40, 42, 46, 49, 52, 60, 68, 69, 71, 73, 74, 75, 77, 104, 107, 108, 116
SUSTAINED = {VIOLIN, CELLO, STRINGS, CHOIR, HORN, OBOE, CORANGLAIS, CLARINET, FLUTE, RECORDER, PANFLUTE, SHAKUHACHI}
MAJOR, LYDIAN, MIXOLYDIAN = [0, 2, 4, 5, 7, 9, 11], [0, 2, 4, 6, 7, 9, 11], [0, 2, 4, 5, 7, 9, 10]
DORIAN, MINOR, PHRYGIAN = [0, 2, 3, 5, 7, 9, 10], [0, 2, 3, 5, 7, 8, 10], [0, 1, 3, 5, 7, 8, 10]
HIJAZ = [0, 1, 4, 5, 7, 8, 10]

# key: MIDI number of the home note near the lead's middle. Themes: degree:beats, r is a breath, bars split by |.
# slide: how often the lead leans into a note from below. The scales are moods, not reconstructions of ancient music.
PIECES = {
    'top': dict(key=62, scale=DORIAN, bpm=60, lead=FLUTE, answer=CELLO, pluck=HARP, bells=True, slide=.15,
        a='5:3 4:1|3:2 1:2|2:1.5 3:.5 4:1 2:1|1:3 r:1|5:3 6:1|8:2 7:1 5:1|4:1 3:1 2:1.5 1:.5|1:3 r:1',
        b='8:2.5 9:.5 10:1|9:2 7:2|8:1.5 7:.5 6:1 5:1|6:3 r:1|4:2 5:1 6:1|7:2 5:2|4:1.5 3:.5 2:2|1:3 r:1'),
    'foundations': dict(key=64, scale=MINOR, bpm=56, lead=PANFLUTE, answer=CELLO, pluck=KALIMBA, drum=True, slide=.3,
        a='1:1 3:3|4:1 3:1 1:2|5:3 4:1|3:3 r:1|1:1 3:2 4:1|5:2 7:2|5:1 4:1 3:1 4:1|1:3 r:1',
        b='8:3 7:1|5:2 7:2|4:1.5 5:.5 7:2|5:3 r:1|8:2 7:1 5:1|4:2 5:2|3:1 4:1 3:1 1:1|1:3 r:1'),
    'sumer': dict(key=62, scale=HIJAZ, bpm=63, lead=NYLON, answer=OBOE, pluck=HARP, drum=True, slide=0, grace=.35,
        a='1:1 2:.5 3:1.5 4:1|5:2 4:1 3:1|4:1 3:.5 2:.5 3:2|2:1 1:2 r:1|5:1 6:.5 5:1.5 4:1|3:2 4:1 5:1|4:.5 3:.5 2:1 3:1 2:1|1:3 r:1',
        b='8:2 7:1 6:1|5:2 6:1 5:1|4:1 5:.5 4:.5 3:2|3:3 r:1|5:1 6:1 7:1 8:1|7:1 6:1 5:2|4:1 3:1 2:1.5 3:.5|1:3 r:1'),
    'egypt': dict(key=64, scale=MINOR, bpm=54, lead=FLUTE, answer=CORANGLAIS, pluck=HARP, slide=.25,
        a='5:4|4:1 3:1 2:2|3:1.5 4:.5 5:2|5:3 r:1|8:3 7:1|5:2 4:1 3:1|2:2 3:1 2:1|1:3 r:1',
        b='3:2 4:1 5:1|6:3 5:1|4:2 5:1 4:1|2:3 r:1|3:1 4:1 5:2|7:2 8:2|7:1 5:1 4:1 2:1|1:3 r:1'),
    'babylon': dict(key=60, scale=HIJAZ, bpm=60, lead=CORANGLAIS, answer=FLUTE, pluck=DULCIMER, drum=True, slide=.25, grace=.25,
        a='5:2 4:.5 3:.5 4:1|3:3 2:1|1:1 2:1 3:1 4:1|3:3 r:1|5:1.5 6:.5 7:2|6:1 5:1 4:2|3:1 4:.5 3:.5 2:2|1:3 r:1',
        b='8:3 7:1|6:1 7:.5 6:.5 5:2|4:2 5:1 6:1|5:3 r:1|8:1 7:1 6:1 5:1|4:2 3:2|2:1.5 3:.5 4:1 2:1|1:3 r:1'),
    'alphabet': dict(key=62, scale=DORIAN, bpm=84, beats=3, lead=CLARINET, answer=VIOLIN, pluck=NYLON, slide=.1,
        a='1:2 2:1|3:2 4:1|5:3|4:1 3:1 2:1|3:2 1:1|2:2 4:1|3:1 2:1 1:1|1:2 r:1|5:2 6:1|7:2 5:1|6:3|5:1 4:1 3:1|4:2 6:1|5:2 3:1|2:1 3:1 2:1|1:2 r:1',
        b='8:2 7:1|6:2 5:1|6:1 7:1 6:1|5:2 r:1|4:2 5:1|6:2 8:1|7:1 6:1 5:1|5:2 r:1|8:2 9:1|10:2 9:1|8:1 7:1 6:1|5:3|4:2 3:1|2:2 4:1|3:1 2:1 1:1|1:2 r:1'),
    'judea': dict(key=52, scale=HIJAZ, bpm=54, lead=CELLO, answer=OBOE, pluck=HARP, slide=.35,
        a='1:2 5:2|4:1 3:.5 2:.5 3:2|4:1.5 5:.5 6:1 5:1|5:3 r:1|8:2 7:1 6:1|5:2 4:1 3:1|4:1 3:1 2:2|1:3 r:1',
        b='5:1 6:1 7:1 8:1|9:2 8:2|7:1.5 6:.5 5:1 6:1|5:3 r:1|4:2 5:1 6:1|5:1.5 4:.5 3:2|2:1 3:1 4:1 2:1|1:3 r:1'),
    'persia': dict(key=62, scale=HIJAZ, bpm=66, lead=DULCIMER, answer=CLARINET, pluck=NYLON, drum=True, slide=0, grace=.3,
        a='5:1 5:.5 6:.5 5:1 4:1|3:1 4:.5 3:.5 2:2|3:.5 4:.5 5:1 6:1 5:1|4:3 r:1|7:1 6:.5 5:.5 6:1 5:1|4:1 5:.5 4:.5 3:2|2:1 3:.5 4:.5 3:1 2:1|1:3 r:1',
        b='8:1 8:.5 9:.5 8:1 7:1|6:1 7:.5 6:.5 5:2|6:1 5:.5 4:.5 5:1 6:1|5:3 r:1|8:1 7:1 6:.5 7:.5 6:1|5:1 4:.5 5:.5 4:2|3:1 2:.5 3:.5 4:1 2:1|1:3 r:1'),
    'india': dict(key=61, scale=LYDIAN, bpm=58, lead=SITAR, answer=FLUTE, pluck=SITAR, still=True, slide=.45, grace=.3,
        a='l7:1 2:1 3:2|3:1 4:.5 3:.5 2:2|3:1 4:1 5:2|5:3 r:1|7:1 6:1 5:2|4:1 5:.5 4:.5 3:2|2:1 3:1 l7:1 2:1|1:3 r:1',
        b='5:1 6:.5 7:1.5 8:1|8:3 7:1|9:1 8:1 7:1 6:1|5:3 r:1|4:1 5:1 7:1 6:1|5:2 3:2|4:1 3:.5 2:.5 l7:1 2:1|1:3 r:1'),
    'china': dict(key=62, scale=MAJOR, bpm=58, lead=VIOLIN, answer=FLUTE, pluck=KOTO, slide=.55,
        a='3:1.5 5:.5 6:2|5:1 3:1 2:2|1:1 2:1 3:1 5:1|2:3 r:1|3:1.5 5:.5 6:1 8:1|6:1 5:1 3:2|2:1 3:.5 2:.5 1:1 l6:1|1:3 r:1',
        b='8:2 6:1 8:1|9:2 8:1 6:1|5:1.5 6:.5 5:1 3:1|5:3 r:1|6:2 5:1 3:1|2:1 3:1 5:2|3:1 2:1 l6:1 2:1|1:3 r:1'),
    'japan': dict(key=62, scale=PHRYGIAN, bpm=46, lead=SHAKUHACHI, answer=KOTO, pluck=KOTO, thin=True, slide=.5,
        a='5:4|6:1 5:3|4:1 2:1 1:2|1:2 r:2|1:1 2:1 4:2|5:3 6:1|5:1 4:1 2:2|1:3 r:1',
        b='8:3 6:1|5:4|6:1 8:1 9:2|8:3 r:1|6:1 5:1 4:2|5:2 2:2|4:1 2:1 1:2|1:3 r:1'),
    'web': dict(key=60, scale=MAJOR, bpm=62, lead=PIANO, answer=CLARINET, pluck=PIANO, slide=0,
        a='3:1.5 4:.5 5:2|6:1 5:1 3:2|4:1.5 3:.5 2:1 4:1|3:3 r:1|5:1.5 6:.5 8:2|7:1 6:1 5:2|4:1 5:.5 4:.5 3:1 2:1|1:3 r:1',
        b='6:2 7:1 8:1|7:1 5:1 3:2|4:1 5:1 6:1 8:1|7:3 r:1|9:2 8:1 7:1|6:1 8:1 5:2|4:1 3:1 2:1 l7:1|1:3 r:1'),
    'tools': dict(key=50, scale=DORIAN, bpm=66, lead=CELLO, answer=CLARINET, pluck=PIANO, drum=True, slide=.2,
        a='1:1 2:.5 3:.5 5:2|4:1 3:1 2:2|3:1 4:.5 5:.5 6:1 5:1|5:3 r:1|8:1.5 7:.5 6:1 5:1|6:1 5:1 4:2|3:1 2:1 4:1 2:1|1:3 r:1',
        b='5:1 6:.5 7:.5 8:2|9:1 8:1 7:2|6:1.5 7:.5 8:1 6:1|5:3 r:1|4:1 5:1 6:2|7:1 6:1 5:1 3:1|4:1 3:.5 2:.5 2:2|1:3 r:1'),
    'spirit': dict(key=62, scale=MAJOR, bpm=52, lead=RECORDER, answer=CHOIR, pluck=HARP, bells=True, slide=.15,
        a='5:3 3:1|4:1 3:1 2:2|3:2 5:1 6:1|5:3 r:1|8:2 7:1 6:1|5:2 3:2|4:1 3:1 2:1 3:1|1:3 r:1',
        b='6:2 5:1 6:1|8:3 7:1|6:1 5:1 4:2|5:3 r:1|3:2 4:1 5:1|6:2 8:2|5:1 4:1 3:1 2:1|1:3 r:1'),
    'ai': dict(key=60, scale=LYDIAN, bpm=64, lead=PIANO, answer=VIOLIN, pluck=PIANO, sparkle=CELESTA, slide=0,
        a='5:1 7:1 9:2|8:1 7:1 5:2|6:1 7:1 5:1 3:1|4:3 r:1|5:1 7:1 10:2|9:1 8:1 7:2|6:1 5:1 3:1 2:1|3:3 r:1',
        b='8:3 9:1|10:2 7:2|9:1.5 8:.5 6:2|7:3 r:1|5:2 6:1 7:1|8:1 7:1 6:1 4:1|5:1 3:1 2:2|1:3 r:1'),
    'contact': dict(key=57, scale=LYDIAN, bpm=48, lead=HORN, answer=VIOLIN, pluck=PIANO, sparkle=CELESTA, thin=True, slide=.05,
        a='1:2 5:2|4:3 3:1|2:2 5:2|3:3 r:1|1:2 5:2|7:3 6:1|5:2 4:1 2:1|3:3 r:1',
        b='5:2 8:2|7:3 5:1|6:2 4:2|5:3 r:1|3:2 5:2|6:3 5:1|4:1 3:1 2:2|1:3 r:1'),
}


def parse(theme):
    return [[(0 if d == 'r' else int(d[1:]) - 7 if d[0] == 'l' else int(d), float(b)) for d, b in (n.split(':') for n in bar.split())] for bar in theme.split('|')]


def harmonise(bars, scale, still):
    """Picks a chord for each bar from the notes the melody dwells on. The first and last bars rest at home."""
    pc = lambda d: (d - 1) % 7
    taste = {1: .6, 4: .5, 5: .4, 6: .45, 3: .1, 2: .2, 7: .15}
    out = []
    for i, bar in enumerate(bars):
        if i in (0, len(bars) - 1): out.append(1); continue
        best = None
        for c in range(1, 8):
            tri = [(c - 1 + k) % 7 for k in (0, 2, 4)]; st = [scale[t] + (12 if t < c - 1 else 0) for t in tri]
            s = sum(b * (1.2 if j == 0 else 1) * (1 if pc(d) in tri else -.8) for j, (d, b) in enumerate(bar) if d) + taste[c]
            if st[2] - st[0] != 7: s -= 3                    # keep to steady chords
            if out and out[-1] == c: s -= .7
            if still: s += {1: 5, 5: 1, 4: 1}.get(c, 0)
            if best is None or s > best[0]: best = (s, c)
        out.append(best[1])
    return out


class Player:
    """One musician: collects notes, bends and swells, then plays them through the recordings."""
    def __init__(self, program, gain, pan, wet, bank=0):
        self.program, self.gain, self.pan, self.wet, self.bank, self.ev = program, gain, pan, wet, bank, []

    def note(self, t, key, dur, vel):
        self.ev += [(t, 2, 'on', int(key), int(np.clip(vel, 12, 118))), (t + dur, 0, 'off', int(key), t)]

    def ctl(self, t, num, val): self.ev.append((t, 1, 'cc', num, int(np.clip(val, 0, 127))))
    def bend(self, t, semis): self.ev.append((t, 1, 'pb', 0, int(np.clip(semis / 2 * 8191, -8191, 8191))))

    def tidy(self):
        """Ends a note just before the same pitch is played again, or its ending would cut off the new one."""
        starts = {}
        for t, _, kind, a, _ in self.ev:
            if kind == 'on': starts.setdefault(a, []).append(t)
        def ends(e):
            if e[2] != 'off': return e
            return (min([e[0]] + [t - .004 for t in starts[e[3]] if e[4] < t]),) + e[1:4] + (0,)
        self.ev = [ends(e) for e in self.ev]

    def render(self, sf, path, length):
        self.tidy()
        mid = mido.MidiFile(ticks_per_beat=1000); tr = mido.MidiTrack(); mid.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=1000000))
        tr.append(mido.Message('control_change', control=0, value=self.bank)); tr.append(mido.Message('program_change', program=self.program))
        now = 0
        for t, _, kind, a, b in sorted(self.ev, key=lambda e: (e[0], e[1])):
            at = max(now, int(t * 1000)); d = at - now; now = at
            if kind == 'pb': tr.append(mido.Message('pitchwheel', pitch=b, time=d))
            elif kind == 'cc': tr.append(mido.Message('control_change', control=a, value=b, time=d))
            else: tr.append(mido.Message('note_on', note=a, velocity=b, time=d))
        mid.save(path + '.mid')
        subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '.6', '-r', str(SR), '-O', 'float', '-T', 'wav', '-F', path + '.wav', sf, path + '.mid'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        x = wavfile.read(path + '.wav')[1].astype(np.float32); out = np.zeros((length, 2), np.float32); n = min(length, len(x)); out[:n] = x[:n]
        return out


def hall(rng, seconds=3.4):
    """A warm wooden hall: a few early reflections, then a tail whose high notes fade first."""
    n = int(SR * seconds); t = np.arange(n) / SR; out = np.zeros((n, 2), np.float32)
    for c in range(2):
        noise = rng.standard_normal(n)
        for lo, hi, rt, g in ((80, 350, 3.0, 1), (350, 1400, 2.6, .9), (1400, 4000, 1.7, .55), (4000, 9000, .9, .25)):
            out[:, c] += g * sosfilt(butter(2, (lo, hi), 'band', fs=SR, output='sos'), noise) * 10 ** (-3 * t / rt)
        out[:, c] *= np.minimum(1, np.maximum(0, t - .018) / .05)
        for _ in range(9): out[int(SR * rng.uniform(.012, .075)), c] += rng.uniform(1.5, 4) * rng.choice((-1, 1))
    return out / np.sqrt((out ** 2).sum(0))


def perform(name, p, seed):
    rng = np.random.default_rng(seed); beats = p.get('beats', 4); scale = p['scale']; key = p['key']
    A, B = parse(p['a']), parse(p['b'])
    for th in (A, B):
        for i, bar in enumerate(th): assert abs(sum(b for _, b in bar) - beats) < 1e-6, (name, i + 1)
    n = len(A); four = n // 2 if n == 8 else 4
    HA, HB = harmonise(A, scale, p.get('still')), harmonise(B, scale, p.get('still'))
    intro, coda = (2, 3) if beats == 4 else (4, 6)
    plan = [('intro', [None] * intro, [1] * intro), ('A1', A, HA), ('A2', A, HA), ('B', B, HB), ('A3', A, HA), ('coda', [None] * coda, [4 if not p.get('still') and scale[3] == 5 else 1] + [1] * (coda - 1))]
    chords = [c for _, _, h in plan for c in h]; total = len(chords)

    # Time: each phrase gathers speed a little, then settles. A slow drift sits on top.
    drift = np.convolve(rng.standard_normal(total * beats + 8), np.ones(5) / 5, 'same') * .018
    at = [1.2]
    for k in range(total * beats * 4):
        beat = k / 4; bar = beat / beats; pos = ((bar - intro) % four) / four
        f = 1 + .045 * np.sin(np.pi * min(1, pos * 1.25)) - (.13 * ((pos - .8) / .2) if pos > .8 else 0) + drift[int(beat)]
        left = total - bar
        if left < 2.5: f *= 1 - .3 * (2.5 - left) / 2.5
        at.append(at[-1] + 60 / p['bpm'] / 4 / f)
    T = lambda beat: float(np.interp(beat * 4, np.arange(len(at)), at))
    pitch = lambda d, base=key: base + scale[(d - 1) % 7] + 12 * ((d - 1) // 7)

    lead = Player(p['lead'], 1, .1, .3); second = Player(p['answer'], .9, -.28, .36)
    pluck = Player(p['pluck'], .62, -.12, .3); pad = Player(STRINGS, .5, 0, .5); low = Player(CELLO if p['lead'] != CELLO else STRINGS, .42, .2, .35)
    bells = Player(BELLS, .16, .3, .8); spark = Player(p.get('sparkle', CELESTA), .3, .38, .6); drum = Player(TAIKO, .34, -.05, .5)

    def sing(who, theme, start, shift=0, soft=1., skip=lambda bar: False):
        """Plays a theme with breath, swell and slides."""
        prog = who.program; beat = start; notes = []
        for i, bar in enumerate(theme):
            for d, b in bar:
                if d and not skip(i): notes.append((i, beat, d, b))
                beat += b
        for j, (i, beat, d, b) in enumerate(notes):
            pos = (i % four) / four; k = pitch(d) + shift
            nxt = notes[j + 1][1] if j + 1 < len(notes) else beat + b + 1
            last = nxt > beat + b + 1e-6
            t = T(beat) + rng.normal(.014, .011); end = T(beat + b); dur = end - t
            v = (62 + 20 * np.sin(np.pi * min(1, pos + .2)) + .7 * (k - key) + (5 if beat % beats == 0 else 0) + rng.normal(0, 4)) * soft
            if prog in SUSTAINED:
                dur = dur * (.86 if last else 1.0) + (0 if last else .05)
                who.note(t, k, dur, v)
                # Each long note blooms after it starts and tapers before the breath.
                peak = 88 + 26 * np.sin(np.pi * min(1, pos + .2)); steps = max(3, int(dur / .09))
                for s in range(steps):
                    u = s / (steps - 1); shape = .72 + .28 * np.sin(np.pi * min(1, u * .9 + .12)) if dur > .9 else .9
                    if last and u > .6: shape *= 1 - .55 * (u - .6) / .4
                    who.ctl(t + u * dur * .98, 11, peak * shape)
                    who.ctl(t + u * dur * .98, 1, 0 if u * dur < .45 else min(34, 60 * (u * dur - .45)))
                if rng.random() < p['slide'] and dur > .5:
                    depth = rng.uniform(.5, 1.1) if prog in (SHAKUHACHI, VIOLIN) else rng.uniform(.25, .6)
                    for s in range(9): who.bend(t + s * .02, -depth * (1 - s / 8) ** 1.6)
                else: who.bend(t, rng.normal(0, .025))
            else:
                if dur > .8 and rng.random() < p.get('grace', 0):
                    who.note(t - .085, pitch(d + 1) + shift, .1, v * .62)
                if prog == SITAR and rng.random() < p['slide'] and dur > .5:
                    for s in range(12): who.bend(t + .05 + s * .025, -1.0 * (1 - s / 11) ** 1.4)
                else: who.bend(t, 0)
                # Damp the string when the next note is a close neighbour, as a player's hand would.
                close = j + 1 < len(notes) and abs(pitch(notes[j + 1][2]) - pitch(d)) <= 2
                who.note(t, k, dur + (.04 if close else 1.2 if prog in (DULCIMER, KOTO, NYLON, SITAR) else .25), v + 6)
                if prog == PIANO and beat % beats == 0: pedal(who, t, end)

    def pedal(who, t, end): who.ctl(t - .03, 64, 0); who.ctl(t + .06, 64, 100)

    base = key - 12 if key >= 57 else key
    def voicing(c, prev):
        """Three middle notes, moving as little as possible from the last chord."""
        tones = [pitch(c + k, base) for k in (0, 2, 4)]; best = None
        for inv in range(-2, 3):
            v = sorted(x + 12 * ((i + inv) // 3) for i, x in enumerate(tones))
            cost = (sum(abs(a - b) for a, b in zip(v, prev)) if prev else 0) + .4 * abs(np.mean(v) - 58)
            if best is None or cost < best[0]: best = (cost, v)
        return best[1]

    # Accompaniment, bar by bar.
    prev = None; bar = 0; thin = p.get('thin'); still = p.get('still')
    for sec, theme, h in plan:
        for i, c in enumerate(h):
            s0 = bar * beats; root = pitch(c, base - 12); root = root + 12 if root < 38 else root; v = voicing(c, prev); prev = v
            final = sec == 'coda' and i == len(h) - 1; lift = {'intro': .8, 'A1': .84, 'A2': .95, 'B': 1.06, 'A3': 1, 'coda': .74}[sec]
            if p['pluck'] == PIANO: pedal(pluck, T(s0), T(s0 + beats))
            fifth = root + (scale[(c + 3) % 7] - scale[c - 1]) % 12
            if final or thin:
                chord = [root, fifth, *v] if not thin else [root, v[0], v[1], v[2]][:3 + (i % 2)]
                if final: chord = [root, fifth, v[0] + 12, v[1] + 12, v[2] + 12]
                for j, k in enumerate(chord): pluck.note(T(s0) + j * rng.uniform(.06, .11) * (1.6 if final else 1.2), k, 4.5, (54 - 2 * j) * lift + rng.normal(0, 3))
                if thin and not final and rng.random() < .7:
                    pluck.note(T(s0 + 2.5) + rng.normal(0, .012), v[rng.integers(3)] + 12, 3, 44 * lift + rng.normal(0, 3))
            elif still:
                # A plucked drone: fifth, home, home, low home.
                for j, k in enumerate((key - 12 + 7, key, key, key - 12)): pluck.note(T(s0 + j) + rng.normal(0, .014), k - 12, 3.4, 40 * lift + rng.normal(0, 3))
            else:
                run = [root, fifth, v[0], v[1], v[2], v[1], v[0], fifth] if beats == 4 else [root, v[0], v[1], v[2], v[1], v[0]]
                if i % 4 == 1 and beats == 4: run = [root, fifth, v[1], v[0], v[2], v[0], v[1], v[2]]
                if i % 4 == 3 and beats == 4: run = [root, fifth, v[0], v[2], v[1] + 12, None, v[2], None]
                for j, k in enumerate(run):
                    if k is None or (j > 2 and rng.random() < (.3 if sec in ('intro', 'coda') else .12)): continue
                    accent = 8 if j == 0 else 3 if j == len(run) // 2 else 0
                    pluck.note(T(s0 + j / 2) + rng.normal(0, .009), k, T(s0 + j / 2 + 2) - T(s0 + j / 2), (45 + accent + 5 * np.sin(np.pi * j / len(run))) * lift + rng.normal(0, 3.2))
            if sec in ('A2', 'B', 'A3', 'coda') or (sec == 'A1' and i >= n - 4 and not thin):
                a, z = T(s0) - .06, T(s0 + beats) + (.12 if not final else 2.5)
                for k in v: pad.note(a + rng.uniform(0, .05), k, z - a, 50 * lift)
                for s in range(12):
                    u = s / 11; pad.ctl(a + u * (z - a) * .97, 11, (72 + 26 * np.sin(np.pi * u) - (45 * u if final else 0)) * lift)
            if sec in ('B', 'A3') or (sec == 'coda' and final):
                low.note(T(s0) + .01, root if root >= 36 else root + 12, T(s0 + beats) - T(s0), 52 * lift)
                for s in range(8): low.ctl(T(s0) + s / 7 * (T(s0 + beats) - T(s0)) * .95, 11, 78 + 22 * np.sin(np.pi * s / 7))
            if p.get('bells') and i % (4 if beats == 4 else 8) == 0 and sec != 'A1': bells.note(T(s0), key if key > 58 else key + 12, 6, 40 + rng.normal(0, 3))
            if p.get('sparkle') and sec in ('A2', 'A3', 'coda') and i % 2: [spark.note(T(s0 + 1 + j * .5) + rng.normal(0, .01), v[j % 3] + 24, 1.5, 44 - 3 * j + rng.normal(0, 3)) for j in range(3)]
            if p.get('drum') and sec in ('A2', 'B', 'A3') and not final:
                for b, w in ((0, 52), (2.5, 30), (3, 36)) if beats == 4 else ((0, 46), (2, 28)):
                    if rng.random() < .88: drum.note(T(s0 + b) + rng.normal(0, .008), 45 if b == 0 else 52, 1.5, w * lift + rng.normal(0, 4))
            bar += 1

    at_bar = {}; k = 0
    for sec, _, h in plan: at_bar[sec] = k * beats; k += len(h)
    near = lambda who: 12 * round((LOW.get(who.program, key) - key) / 12)
    up = near(second)
    sing(lead, A, at_bar['A1'], near(lead), .92)
    # The second voice takes the theme, with the lead joining for the last phrase.
    sing(second, A, at_bar['A2'], up, .94, lambda i: i >= n - four)
    sing(lead, A, at_bar['A2'], near(lead), 1, lambda i: i < n - four)
    # They answer each other through the middle, then play the ending together.
    sing(lead, B, at_bar['B'], near(lead), 1.04, lambda i: (i // four) % 2 == 1 and i < n - four)
    sing(second, B, at_bar['B'], up, 1, lambda i: (i // four) % 2 == 0)
    sing(lead, A, at_bar['A3'], near(lead), .98)
    # A quiet descant: long chord notes a sixth or a third from the tune.
    k = at_bar['A3']
    for i, c in enumerate(HA):
        if i % 2 == 0 and p['answer'] in SUSTAINED and i < n - 1:
            two = pitch(c + 2) + up; a, z = T(k + i * beats) + .03, T(k + (i + (1 if HA[i + 1] != c else 2)) * beats)
            second.bend(a - .02, 0); second.note(a, two, z - a - .08, 46)
            for s in range(10): second.ctl(a + s / 9 * (z - a) * .95, 11, 56 + 28 * np.sin(np.pi * s / 9))
    length = int(SR * (T(total * beats) + 5.5))
    return dict(lead=lead, second=second, pluck=pluck, pad=pad, low=low, bells=bells, spark=spark, drum=drum), length


# The pitch each instrument is happiest around, so a theme lands in its best octave.
LOW = {CELLO: 52, HORN: 55, CORANGLAIS: 62, CLARINET: 63, VIOLIN: 70, FLUTE: 74, RECORDER: 76, PANFLUTE: 72, SHAKUHACHI: 69, OBOE: 69, CHOIR: 62, PIANO: 69, NYLON: 60, DULCIMER: 66, SITAR: 60, KOTO: 67, HARP: 69, MARIMBA: 72}


def level(x):
    """Rough loudness of the parts that sound, so players can be balanced against each other."""
    m = np.sqrt((x ** 2).mean(1)); f = m[:len(m) // 4410 * 4410].reshape(-1, 4410); r = np.sqrt((f ** 2).mean(1)); r = r[r > 1e-4]
    return float(np.sqrt((np.sort(r)[len(r) // 3:] ** 2).mean())) if len(r) else 1


def even(x, ref):
    """Holds back single notes that jump out, the way a player listens to the room."""
    k = 2205; m = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(8820) / 8820, 'same')[::k]); g = np.clip(np.maximum(m, 1e-6) / (ref * 1.15), 1, None) ** -.6
    return x * np.interp(np.arange(len(x)), np.arange(len(g)) * k, g)[:, None].astype(np.float32)


def mix(name, p, sf, work, seed):
    players, length = perform(name, p, seed); room = hall(np.random.default_rng(7)); dry = np.zeros((length, 2), np.float32); send = dry.copy(); want = dict(lead=.062, second=.054, pluck=.034, pad=.026, low=.024, bells=.012, spark=.014, drum=.022)
    for who, pl in players.items():
        if not pl.ev: continue
        x = pl.render(sf, f'{work}/{name}-{who}', length); x *= want[who] / level(x)
        if who in ('lead', 'second'): x = even(x, want[who])
        cut = {'pad': 5200, 'low': 3200, 'lead': 9500, 'second': 8500}.get(who)
        if cut: x = sosfilt(butter(1, cut, 'low', fs=SR, output='sos'), x, axis=0).astype(np.float32)
        x = sosfilt(butter(2, 45 if who in ('low', 'drum') else 90, 'high', fs=SR, output='sos'), x, axis=0).astype(np.float32)
        a = (pl.pan + 1) * np.pi / 4; mid = x.mean(1, keepdims=True); x = .55 * x + .45 * mid; x = x * np.array([np.cos(a), np.sin(a)], np.float32) * 1.414
        dry += x; send += x * pl.wet
    wet = np.stack([fftconvolve(send[:, c], room[:, c])[:length] for c in range(2)], 1)
    y = dry + 1.15 * wet; fade = int(SR * 3); y[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
    return y / np.abs(y).max() * .8


def touches(p, sf, work, name):
    """Six soft notes in the chapter's key, each in its own 2.5 second slot, for when a reader touches a scene."""
    prog = p['pluck'] if p['pluck'] != SITAR else HARP; pl = Player(prog, 1, 0, .4); key = p['key'] + (12 if p['key'] < 60 else 0)
    for i, d in enumerate((1, 3, 5, 8, 10, 12)): pl.note(.1 + i * 2.5, key + p['scale'][(d - 1) % 7] + 12 * ((d - 1) // 7), 1.6, 58)
    x = pl.render(sf, f'{work}/{name}-touch', int(SR * 15)); room = hall(np.random.default_rng(7), 2.0)
    y = x + .4 * np.stack([fftconvolve(x[:, c], room[:, c])[:len(x)] for c in range(2)], 1)
    for i in range(6): a = int(SR * 2.5 * (i + 1)); y[a - 13230:a] *= np.linspace(1, 0, 13230)[:, None]
    return y / np.abs(y).max() * .6


def main():
    args = sys.argv[1:]; pieces = PIECES
    if args[0] == '--book':
        if args[1] != '1': pieces = importlib.import_module(f'themes_{args[1]}').PIECES
        args = args[2:]
    sf, work, out, *only = args
    for seed, (name, p) in enumerate(pieces.items(), 1934):
        if only and name not in only: continue
        for tag, kind, y in ((name, 'music', mix(name, p, sf, work, seed)), (name + '-touch', 'touch', touches(p, sf, work, name))):
            wavfile.write(f'{work}/{tag}.wav', SR, y.astype(np.float32))
            subprocess.run(['sh', str(Path(__file__).with_name('encode.sh')), kind, f'{work}/{tag}.wav', f'{out}/{tag}.m4a'], check=True)
        print(name, flush=True)


if __name__ == '__main__': main()
