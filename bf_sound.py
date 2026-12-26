"""Sound effects and music. Everything is made by the program; there are no recordings.
The music is "Amazing Grace" (tune "New Britain", 1829), which is in the public domain.
Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU AGPL version 3 or later.
"""
import array
import sys
import math
import os
import random
import threading
import wave

import gi

gi.require_version("Gtk", "3.0")
from gi.repository import GLib  # noqa: E402

try:
    gi.require_version("Gst", "1.0")
    from gi.repository import Gst
    Gst.init(None)
except (ValueError, ImportError):
    Gst = None

RATE = 48000      # 1.4.2: every sound is 24-bit, 48000 Hz, stereo (was 16-bit, 22050 Hz)
NOTES = {"D": 293.66, "E": 329.63, "G": 392.0, "A": 440.0, "B": 493.88, "d": 587.33}
GRACE = ("D1 G2 B.5 G.5 B2 A1 G2 E1 D2 D1 G2 B.5 G.5 B2 A.5 B.5 d5 B1 "
         "d1.5 B.5 d.5 B.5 G2 D1 E1.5 G.5 G.5 E.5 D2 D1 G2 B.5 G.5 B2 A1 G5")


def tone(freq, dur, vol=0.3, decay=5.0, end=None, attack=0.01):
    n = int(RATE * dur)
    out, ph = [0.0] * n, 0.0
    for i in range(n):
        t = i / RATE
        ph += 2 * math.pi * (freq + ((end or freq) - freq) * i / n) / RATE
        out[i] = ((math.sin(ph) + 0.3 * math.sin(2 * ph) + 0.1 * math.sin(3 * ph)) * vol
                  * min(1, t / attack) * math.exp(-t * decay) * min(1, (dur - t) * 30))
    return out


def noise(dur, vol=0.3, decay=0.0, smooth=1, seed=1):
    """decay 0 swells up and down, like wind."""
    r = random.Random(seed)
    n = int(RATE * dur)
    v, out = 0.0, [0.0] * n
    for i in range(n):
        v += (r.uniform(-1, 1) - v) / smooth
        t = i / RATE
        out[i] = v * vol * math.sqrt(smooth) * (math.exp(-t * decay) * min(1, t * 400) if decay else math.sin(math.pi * t / dur))
    return out


def mix(*parts):
    buf = [0.0] * max(int(o * RATE) + len(s) for o, s in parts)
    for o, s in parts:
        o = int(o * RATE)
        for i, v in enumerate(s):
            buf[o + i] += v
    return buf


def chime(*freqs, gap=0.12, dur=0.7, vol=0.25, decay=4):
    return mix(*((i * gap, tone(f, dur, vol, decay)) for i, f in enumerate(freqs)))


def repeat(sample, times):
    return mix(*((t, sample) for t in times))


def thump(f=120, vol=0.5):
    return mix((0, tone(f, 0.14, vol, 25, f * 0.5)), (0, noise(0.05, vol * 0.4, 60, 3)))


def bell():
    return mix(*((0, tone(f, 2.2, v, d)) for f, v, d in ((392, .25, 1.6), (784, .12, 2), (941, .1, 2.6), (1176, .06, 3))))


def water(seed=3):
    r = random.Random(seed)
    drops = [(r.uniform(0, 1.5), tone(f, 0.09, 0.14, 25, f * 1.5)) for f in (r.uniform(500, 1300) for _ in range(38))]
    return mix((0, noise(1.7, 0.10, 0, 4)), *drops)


def hymn(beat, bars=None):
    parts, t = [], 0.0
    for tok in GRACE.split()[:bars]:
        d = float(tok[1:]) * beat
        f = NOTES[tok[0]]
        parts.append((t, tone(f, d + 0.25, 0.22, 1.0, attack=0.04)))
        if d >= 2 * beat:
            parts.append((t, tone(NOTES["G"] / 2 if tok[0] in "GBdD" else NOTES["D"] / 2, d + 0.2, 0.10, 1.0, attack=0.06)))
        t += d
    return mix(*parts)


RECIPES = {
    "click": lambda: tone(520, 0.06, 0.2, 20),
    "wind": lambda: noise(2.5, 0.25, 0, 14),
    "hooves": lambda: repeat(thump(150, 0.4), [k * 0.42 + o for k in range(5) for o in (0, .11, .22)]),
    "door": lambda: mix((0, tone(180, 0.5, 0.12, 2, 320)), (0.5, thump(90))),
    "cane": lambda: mix((0, tone(900, 0.08, 0.35, 35)), (0.1, tone(1200, 0.08, 0.3, 35))),
    "steps": lambda: repeat(thump(95, 0.4), (0, .4, .8)),
    "town": lambda: mix((0, repeat(tone(1900, 0.1, 0.15, 25), (0.2, 0.55))), (0.9, thump(150, .25)), (1.1, thump(140, .25))),
    "bell": bell,
    "wedding": lambda: repeat(bell(), (0, 0.45, 0.9, 1.35)),
    "crickets": lambda: repeat(tone(4200, 0.04, 0.07, 10), [k * 0.7 + j * 0.06 for k in range(3) for j in range(4)]),
    "fiddle": lambda: chime(587, 659, 740, 880, 740, 880, 988, 880, gap=0.14, dur=0.2, vol=0.18, decay=3),
    "fire": lambda: mix((0, noise(1.8, 0.14, 0, 8)), *((random.Random(i).uniform(0, 1.6), noise(0.03, 0.4, 90, 1, i)) for i in range(16))),
    "page": lambda: noise(0.4, 0.15, 0, 2),
    "drip": lambda: repeat(tone(900, 0.15, 0.3, 18, 1500), (0, .7, 1.3)),
    "water": water,
    "tick": lambda: repeat(tone(2400, 0.03, 0.3, 80), [k * 0.4 for k in range(5)]),
    "baby": lambda: chime(784, 988, 1175, 1568, gap=0.18, vol=0.18),
    "thunder": lambda: mix((0, noise(2.4, 0.9, 1.5, 40)), (0.1, tone(50, 1.6, 0.3, 2))),
    "birds": lambda: mix(*((t, tone(f, 0.12, 0.14, 8, f * 1.3)) for t, f in ((0, 2400), (.18, 2700), (.36, 2400), (.9, 3000), (1.1, 2800)))),
    "hit": lambda: mix((0, thump(200, 0.6)), (0, noise(0.1, 0.4, 35, 1))),
    "hurt": lambda: tone(300, 0.3, 0.3, 6, 160),
    "listen": lambda: chime(880, 1320, gap=0.1, dur=0.4, vol=0.18),
    "peace": lambda: chime(523, 659, 784, gap=0.14, vol=0.2),
    "guard": lambda: mix((0, thump(130, 0.4)), (0, tone(260, 0.3, 0.2, 8))),
    "pray": lambda: chime(392, 494, 587, gap=0.1, dur=1.0, vol=0.16, decay=3),
    "hymn": lambda: hymn(0.28, 6),
    "miracle": lambda: chime(392, 494, 587, 784, 988, 1175, gap=0.11, dur=1.4, vol=0.18, decay=2),
    "rope": lambda: noise(0.5, 0.35, 0, 3),
    "victory": lambda: chime(523, 659, 784, 1047, gap=0.15, dur=0.9, vol=0.22, decay=3),
    "wrong": lambda: chime(294, 220, gap=0.18, dur=0.4, vol=0.25),
    "right": lambda: chime(587, 784, gap=0.1, dur=0.4, vol=0.2),
    "grace": lambda: hymn(0.62),
    # 2.0: the mini games
    "note-low": lambda: ring(262),
    "note-mid": lambda: ring(392),
    "note-high": lambda: ring(587),
    "peck": lambda: repeat(thump(420, 0.35), [k * 0.075 + o for o in (0, .9) for k in range(8)]),
    "fiddle-high": lambda: slide((440, 554, 659, 880, 1109, 1319)),
    "fiddle-low": lambda: slide((659, 554, 440, 330, 247, 196)),
    "splash": lambda: mix((0, noise(0.5, 0.45, 7, 3)), (0.12, tone(500, 0.12, 0.2, 18, 1100)), (0.3, tone(700, 0.1, 0.14, 20, 1300))),
    "cry-short": lambda: repeat(cry(0.28, 520, 640), (0, .42, .84)),
    "cry-long": lambda: mix((0, cry(1.7, 600, 330))),
}


def ring(f):
    return mix((0, tone(f, 1.1, .3, 3)), (0, tone(f * 2.4, .7, .08, 5)))


def slide(notes):
    return mix(*((i * .15, tone(f, .24, .2, 2, attack=.03)) for i, f in enumerate(notes)))


def cry(dur, lo, hi):
    """A baby's wail: a wavering, buzzing voice."""
    n, out, ph = int(RATE * dur), [], 0.0
    for i in range(n):
        t = i / n
        ph += 2 * math.pi * (lo + (hi - lo) * t + 22 * math.sin(2 * math.pi * 7 * i / RATE)) / RATE
        out.append((math.sin(ph) + .6 * math.sin(2 * ph) + .4 * math.sin(3 * ph) + .2 * math.sin(4 * ph)) * .16 * math.sin(math.pi * min(1, t * 1.02)) ** .5)
    return out


def little_bell():
    return repeat(mix((0, tone(2093, .3, .3, 10)), (0, tone(3300, .2, .08, 14))), (0, .17, .34, .9, 1.07))


def giggle():
    return mix(*((t, tone(f, .1, .42, 9, f * 1.25, attack=.02)) for t, f in
                 ((0, 700), (.13, 820), (.26, 760), (.39, 900), (.85, 980), (.97, 1100), (1.09, 1020), (1.21, 1200))))


# sounds that come from a side: (recipe, has a far away version too)
PLACED = {"water": (water, False), "lamb": (little_bell, True), "giggle": (giggle, True)}
SIDES = {"left": (1, 0.06), "ahead": (.7, .7), "right": (0.06, 1)}
NAMES = set(RECIPES) | {f"{n}-{side}{far}" for n, (_r, two) in PLACED.items() for side in SIDES for far in (("", "-far") if two else ("",))}


class Sounds:
    def __init__(self):
        self.on, self.music_on = True, True
        self.volume = 0.7
        self.playing = set()
        self.music = None
        self.dir = os.path.join(GLib.get_user_cache_dir(), "by-faith-not-by-sight", "sounds-2")   # 1.4.2: new folder, so the old 22050 Hz files are made again
        self.ok = Gst is not None and Gst.ElementFactory.find("playbin") is not None
        if self.ok:
            threading.Thread(target=self.make, daemon=True).start()

    def path(self, name):
        return os.path.join(self.dir, name + ".wav")

    def make(self):
        try:
            os.makedirs(self.dir, exist_ok=True)
            for name, recipe in RECIPES.items():
                if not os.path.exists(self.path(name)):
                    self.write(name, recipe(), 1, 1)
            for name, (recipe, two) in PLACED.items():
                for side, (l, r) in SIDES.items():
                    for far, loud in (("", 1), ("-far", .45)) if two else (("", 1),):
                        if not os.path.exists(self.path(f"{name}-{side}{far}")):
                            self.write(f"{name}-{side}{far}", recipe(), l * loud, r * loud)
        except OSError:
            self.ok = False

    def write(self, name, samples, left, right):
        data = array.array("i")
        for v in samples:
            v = max(-1.0, min(1.0, v)) * 7680234          # 24-bit, exactly the loudness of the old 30000 of 32767
            data.append(int(v * left))
            data.append(int(v * right))
        if sys.byteorder != "little":
            data.byteswap()
        b = data.tobytes()
        pcm = bytearray(len(b) // 4 * 3)                  # keep the low three bytes of each sample
        pcm[0::3], pcm[1::3], pcm[2::3] = b[0::4], b[1::4], b[2::4]
        with wave.open(self.path(name) + ".tmp", "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(3)
            w.setframerate(RATE)
            w.writeframes(bytes(pcm))
        os.replace(self.path(name) + ".tmp", self.path(name))

    def start(self, name, volume):
        if not self.ok or not os.path.exists(self.path(name)):
            return None
        p = Gst.ElementFactory.make("playbin")
        p.set_property("uri", GLib.filename_to_uri(self.path(name)))
        p.set_property("volume", volume)
        bus = p.get_bus()
        bus.add_signal_watch()
        bus.connect("message::eos", lambda *a: self.end(p))
        bus.connect("message::error", lambda *a: self.end(p))
        self.playing.add(p)
        p.set_state(Gst.State.PLAYING)
        return p

    def end(self, p):
        if p in self.playing:
            self.playing.discard(p)
            p.get_bus().remove_signal_watch()
            p.set_state(Gst.State.NULL)
        if p is self.music:
            self.music = None

    def play(self, name):
        if name and self.on:
            self.start(name, self.volume)

    def play_music(self):
        self.stop_music()
        if self.music_on:
            self.music = self.start("grace", self.volume * 0.35)

    def stop_music(self):
        if self.music:
            self.end(self.music)

    def stop_all(self):
        for p in list(self.playing):
            self.end(p)
