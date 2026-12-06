"""Makes the phone app's story, pictures, sounds and icons from the desktop game, so they always match.
Run: nix-shell -p ffmpeg 'python3.withPackages (p: [ p.pygobject3 p.pycairo ])' gtk3 gobject-introspection gst_all_1.gstreamer --run "python3 make_mobile.py"
"""
import json
import os
import subprocess
import tempfile

import cairo

import bf_art
import bf_rules
import bf_sound
import bf_story

HERE = os.path.dirname(os.path.abspath(__file__))
WWW = os.path.join(HERE, "mobile", "www")

story = dict(SCENES=bf_story.SCENES, FOES=bf_story.FOES, ITEMS=bf_story.ITEMS, ENDINGS=bf_story.ENDINGS,
             DIFFICULTY=bf_rules.DIFFICULTY, PICTURES={k: v[3] for k, v in bf_art.ART.items()},
             SOUNDS=sorted(bf_sound.RECIPES) + ["water-left", "water-ahead", "water-right"])
with open(os.path.join(WWW, "story.js"), "w", encoding="utf-8") as f:
    f.write("// Made by make_mobile.py from bf_story.py. Copyright (C) 2026 carol. GNU AGPL v3 or later.\n\"use strict\";\nconst STORY = "
            + json.dumps(story, indent=1, ensure_ascii=False) + ";\n")


def picture(path, w, h, kind, crop=None):
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, w, h)
    bf_art.draw(cairo.Context(s), w, h, kind)
    s.write_to_png(path)


for kind in bf_art.ART:
    picture(os.path.join(WWW, "pictures", kind + ".png"), 900, 300, kind)

for size, n in (("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, n, n)
    cr = cairo.Context(s)
    cr.arc(n / 2, n / 2, n / 2, 0, 7)
    cr.clip()
    g = cairo.LinearGradient(0, 0, 0, n)
    g.add_color_stop_rgb(0, .95, .50, .48)
    g.add_color_stop_rgb(.75, 1, .90, .55)
    cr.set_source(g)
    cr.paint()
    bf_art.disc(cr, n / 2, n * .72, n * .3, 1, .95, .65)
    bf_art.rect(cr, 0, n * .72, n, n, .35, .52, .30)
    bf_art.person(cr, n * .37, n * .88, n / 96, True, (.36, .30, .72), -1)
    bf_art.person(cr, n * .63, n * .88, n / 96, False, (.55, .30, .18), 1)
    s.write_to_png(os.path.join(HERE, "mobile", "android", "res", "mipmap-" + size, "ic_launcher.png"))

with tempfile.TemporaryDirectory() as tmp:
    snd = bf_sound.Sounds.__new__(bf_sound.Sounds)
    snd.dir = tmp
    snd.make()
    for name in story["SOUNDS"]:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", snd.path(name), "-c:a", "libvorbis", "-q:a", "2",
                        "-map_metadata", "-1", "-fflags", "+bitexact", "-flags:a", "+bitexact",
                        os.path.join(WWW, "sounds", name + ".ogg")], check=True)
print("Phone files made.")
