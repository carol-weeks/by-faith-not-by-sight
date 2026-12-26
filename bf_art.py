"""The pictures, drawn with Cairo. Each has a description for people who can't see it.
Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU AGPL version 3 or later.
"""
import math
import random

# sky top, sky bottom, ground, description
ART = {
    "prairie": ((.35, .62, .90), (.98, .88, .65), (.72, .60, .30), "A pale dirt road runs across a golden prairie, with sandy brown mountains behind it and a yellow sun in a blue sky. On the road stand Sara, in a long purple dress, and James, in a brown coat and a tall dark hat. Each holds a white cane."),
    "town": ((.45, .68, .92), (.95, .90, .80), (.66, .50, .34), "Four wooden buildings with peaked roofs stand in a row, in shades of brown, under a sunny sky with mountains behind. In the street are Sara, in her purple dress, and James, in his brown coat and tall hat, each with a white cane."),
    "chapel": ((.40, .55, .85), (.98, .82, .70), (.42, .58, .32), "A white chapel with a brown roof stands in a green field, with a golden cross on top of its steeple. Sara, in purple, and James, in his brown coat and tall hat, stand in front of the door with their white canes."),
    "night": ((.03, .04, .16), (.14, .16, .36), (.10, .12, .14), "The town at night. A pale moon and many small stars fill a dark blue sky. The wooden buildings are only dark shapes, with yellow light glowing in their windows. Sara and James stand together in the dark street with their white canes."),
    "fire": ((.15, .05, .08), (.85, .35, .12), (.20, .12, .10), "The schoolhouse is burning. Tall orange and yellow flames leap from its roof into a dark red sky. In front of the fire stand Sara and James, side by side, holding their white canes."),
    "camp": ((.02, .03, .14), (.12, .14, .34), (.10, .16, .12), "A small orange campfire burns beneath a deep blue sky filled with stars, with dark mountains far behind. Sara and James stand by the fire, close together, with their white canes."),
    "mine": ((.02, .02, .03), (.10, .09, .10), (.05, .05, .06), "The inside of the mine is almost black. Heavy wooden beams frame the tunnel, one behind another, going deeper into the hill. Sara and James are dim shapes in the middle, and their white canes are the brightest things there."),
    "wedding": ((.50, .72, .95), (1, .88, .90), (.45, .66, .36), "Sara and James on their wedding day. Sara wears a white dress, and James wears his brown coat and tall hat. They stand in front of the white chapel with its golden cross. The green grass all around them is dotted with pink, white, yellow and lavender flowers, and the sun is shining."),
    "home": ((.95, .62, .45), (1, .88, .68), (.45, .55, .30), "A little brown house stands beside a blue stream, with warm yellow light in its windows. The sky glows peach and orange with sunset. Sara, in her purple dress, and James, in his brown coat and tall hat, stand together in the yard with their white canes."),
    "storm": ((.06, .07, .12), (.24, .26, .34), (.10, .13, .10), "A thunderstorm at night. Rain slants across a dark gray sky, and a jagged yellow bolt of lightning strikes down on the right. The little house is dark, except for its glowing yellow windows. Sara and James stand outside in the rain, side by side, with their white canes."),
    "sunrise": ((.95, .55, .50), (1, .90, .55), (.35, .52, .30), "The sun rises between green hills, and the sky is pink and gold. There is a little brown house on the left, and a blue stream winds through the grass on the right. In the middle, Sara, in a purple dress, and James, in a brown coat and a tall hat, stand together with their white canes."),
    "stream": ((.55, .60, .85), (1, .80, .60), (.34, .50, .30), "Evening beside a mountain stream. A wide blue stream runs across the green grass in front, and a silver fish leaps out of it. Dark pine trees stand on both sides, with mountains behind them under a pink and lavender sky. Sara and James stand side by side at the water, with their white canes."),
    "dance": ((.06, .06, .20), (.30, .20, .40), (.45, .34, .24), "A dance at night. A string of glowing yellow, red and blue lanterns hangs across a deep purple sky full of stars. Behind are four dark houses with glowing yellow windows. In the middle, on the brown ground, stand Sara in her purple dress and James in his brown coat and tall hat, ready to dance."),
    "kitchen": ((.80, .62, .42), (.90, .74, .54), (.50, .33, .20), "A warm kitchen with wooden walls. On the left a black iron stove glows orange, with a pot on top. On the right is a table with two round loaves of bread, and above it a window that shows a blue sky. Sara and James stand in the middle, side by side."),
    "school": ((.86, .80, .66), (.94, .88, .74), (.55, .38, .24), "Inside the schoolhouse. A big dark green board on the wall has A B C written on it in white chalk. Rows of small wooden desks stand on both sides, with children's heads showing above them. Sara and James stand in the middle, between the desks."),
}


def rect(cr, x, y, w, h, *c):
    cr.set_source_rgb(*c)
    cr.rectangle(x, y, w, h)
    cr.fill()


def poly(cr, pts, *c):
    cr.set_source_rgb(*c)
    cr.move_to(*pts[0])
    for p in pts[1:]:
        cr.line_to(*p)
    cr.close_path()
    cr.fill()


def disc(cr, x, y, r, *c):
    cr.set_source_rgb(*c)
    cr.arc(x, y, r, 0, 2 * math.pi)
    cr.fill()


def house(cr, x, y, w, h, wall, roof, lit=False):
    rect(cr, x, y - h, w, h, *wall)
    poly(cr, [(x - w * .1, y - h), (x + w / 2, y - h * 1.55), (x + w * 1.1, y - h)], *roof)
    rect(cr, x + w * .4, y - h * .5, w * .2, h * .5, .25, .15, .10)
    for k in (.12, .70):
        rect(cr, x + w * k, y - h * .7, w * .18, h * .25, *((1, .85, .4) if lit else (.6, .75, .85)))


def chapel(cr, x, y, s):
    rect(cr, x, y - 70 * s, 100 * s, 70 * s, .96, .95, .92)
    poly(cr, [(x - 6 * s, y - 70 * s), (x + 50 * s, y - 112 * s), (x + 106 * s, y - 70 * s)], .45, .28, .22)
    rect(cr, x + 38 * s, y - 135 * s, 24 * s, 40 * s, .96, .95, .92)
    poly(cr, [(x + 34 * s, y - 135 * s), (x + 50 * s, y - 165 * s), (x + 66 * s, y - 135 * s)], .45, .28, .22)
    rect(cr, x + 48.5 * s, y - 186 * s, 3 * s, 23 * s, .9, .75, .3)
    rect(cr, x + 43 * s, y - 180 * s, 14 * s, 3 * s, .9, .75, .3)
    rect(cr, x + 40 * s, y - 34 * s, 20 * s, 34 * s, .4, .22, .15)


def person(cr, x, y, s, dress, coat, cane, white=False):
    cr.set_line_width(3 * s)
    cr.set_source_rgb(.95, .93, .85)
    cr.move_to(x + cane * 8 * s, y - 32 * s)
    cr.line_to(x + cane * 24 * s, y)
    cr.stroke()
    if dress:
        poly(cr, [(x - 5 * s, y - 42 * s), (x + 5 * s, y - 42 * s), (x + 16 * s, y), (x - 16 * s, y)], *((1, 1, 1) if white else coat))
    else:
        rect(cr, x - 7 * s, y - 42 * s, 14 * s, 26 * s, *coat)
        rect(cr, x - 6 * s, y - 16 * s, 5 * s, 16 * s, .2, .18, .2)
        rect(cr, x + 1 * s, y - 16 * s, 5 * s, 16 * s, .2, .18, .2)
    disc(cr, x, y - 50 * s, 8 * s, .87, .68, .54)
    if dress:
        disc(cr, x, y - 54 * s, 8 * s, .45, .25, .12)
        disc(cr, x, y - 48 * s, 6.5 * s, .87, .68, .54)
    else:
        rect(cr, x - 12 * s, y - 57 * s, 24 * s, 3 * s, .3, .2, .12)
        rect(cr, x - 7 * s, y - 65 * s, 14 * s, 9 * s, .3, .2, .12)


def draw(cr, w, h, kind):
    import cairo
    top, bottom, ground, _ = ART[kind]
    g = h * .72
    grad = cairo.LinearGradient(0, 0, 0, g)
    grad.add_color_stop_rgb(0, *top)
    grad.add_color_stop_rgb(1, *bottom)
    cr.set_source(grad)
    cr.paint()
    s = h / 200
    r = random.Random(kind)
    if kind in ("night", "camp", "mine", "dance"):
        for _ in range(0 if kind == "mine" else 90):
            disc(cr, r.uniform(0, w), r.uniform(0, g * .8), r.uniform(.6, 1.6) * s, 1, 1, .9)
    if kind == "night":
        disc(cr, w * .8, h * .2, 20 * s, .95, .95, .8)
    if kind in ("sunrise", "home", "prairie", "wedding", "town"):
        disc(cr, w * .5 if kind == "sunrise" else w * .85, g if kind == "sunrise" else h * .22, (55 if kind == "sunrise" else 18) * s, 1, .93, .6)
    if kind not in ("mine", "fire", "kitchen", "school"):
        shade = [(a + b) / 2 * .8 for a, b in zip(bottom, ground)]
        for k in range(6):
            x = w * (k / 5)
            poly(cr, [(x - 130 * s, g), (x, g - (45 + 25 * (k % 3)) * s), (x + 130 * s, g)], *shade)
    rect(cr, 0, g, w, h - g, *ground)
    base = g + 10 * s
    if kind == "prairie":
        poly(cr, [(w * .47, g), (w * .5, g), (w * .62, h), (w * .3, h)], .84, .73, .5)
    elif kind in ("town", "night"):
        for k, c in enumerate(((.60, .40, .25), (.72, .55, .38), (.50, .35, .28), (.66, .48, .30))):
            dim = .3 if kind == "night" else 1
            house(cr, w * (.04 + .25 * k), base, 85 * s, 55 * s, [v * dim for v in c], (.3 * dim, .2 * dim, .16 * dim), kind == "night")
    elif kind in ("chapel", "wedding"):
        chapel(cr, w * .5 - 50 * s, base, .85 * s)
    elif kind == "fire":
        house(cr, w * .5 - 60 * s, base, 120 * s, 65 * s, (.35, .18, .1), (.2, .1, .08), True)
        for k in range(14):
            x = w * .5 + (k - 7) * 10 * s
            t = r.uniform(30, 80) * s
            poly(cr, [(x - 8 * s, base - 60 * s), (x + r.uniform(-6, 6) * s, base - 60 * s - t), (x + 8 * s, base - 60 * s)], 1, r.uniform(.35, .8), .1)
    elif kind == "stream":
        for k in (.04, .13, .22, .78, .87, .96):
            rect(cr, w * k - 3 * s, base - 14 * s, 6 * s, 16 * s, .30, .20, .14)
            for j in range(3):
                poly(cr, [(w * k - (24 - 6 * j) * s, base - (12 + 22 * j) * s), (w * k, base - (52 + 22 * j) * s), (w * k + (24 - 6 * j) * s, base - (12 + 22 * j) * s)], .10, .28 + .03 * j, .20)
        cr.set_source_rgb(.38, .60, .85)
        cr.move_to(0, h * .84)
        cr.curve_to(w * .3, h * .78, w * .6, h * .92, w, h * .82)
        cr.line_to(w, h)
        cr.line_to(0, h)
        cr.close_path()
        cr.fill()
        x, y = w * .70, h * .76
        poly(cr, [(x - 16 * s, y), (x, y - 8 * s), (x + 14 * s, y), (x, y + 7 * s)], .88, .92, .96)
        poly(cr, [(x - 14 * s, y), (x - 26 * s, y - 8 * s), (x - 24 * s, y + 8 * s)], .75, .82, .90)
        disc(cr, x + 7 * s, y - 1.5 * s, 1.5 * s, 0, 0, 0)
    elif kind == "dance":
        for k in range(4):
            house(cr, w * (.04 + .25 * k), base, 85 * s, 50 * s, (.14, .10, .16), (.09, .07, .12), True)
        cr.set_source_rgb(.8, .7, .5)
        cr.set_line_width(1.5 * s)
        cr.move_to(0, h * .10)
        cr.curve_to(w * .3, h * .30, w * .7, h * .30, w, h * .10)
        cr.stroke()
        for k in range(1, 12):
            u = k / 12
            yy = h * (.10 * ((1 - u) ** 3 + u ** 3) + .30 * 3 * u * (1 - u)) + 9 * s
            c = ((1, .85, .35), (1, .45, .35), (.45, .70, 1))[k % 3]
            disc(cr, w * (.9 * u * (1 - u) * (1 - u) + 2.1 * u * u * (1 - u) + u ** 3), yy, 8 * s, *c)
    elif kind == "kitchen":
        rect(cr, w * .08, base - 62 * s, 80 * s, 62 * s, .12, .12, .14)
        rect(cr, w * .08 + 18 * s, base - 40 * s, 44 * s, 26 * s, 1, .55, .15)
        rect(cr, w * .08 + 8 * s, 0, 14 * s, base - 62 * s, .15, .15, .17)
        rect(cr, w * .08 + 36 * s, base - 80 * s, 32 * s, 18 * s, .35, .38, .45)
        rect(cr, w * .72, h * .14, 74 * s, 52 * s, .40, .26, .15)
        rect(cr, w * .72 + 5 * s, h * .14 + 5 * s, 64 * s, 42 * s, .55, .78, .95)
        rect(cr, w * .72 + 35 * s, h * .14, 4 * s, 52 * s, .40, .26, .15)
        rect(cr, w * .68, base - 30 * s, 120 * s, 8 * s, .42, .26, .14)
        for x in (0, 112):
            rect(cr, w * .68 + x * s, base - 24 * s, 8 * s, 34 * s, .36, .22, .12)
        for x in (35, 80):
            cr.set_source_rgb(.80, .52, .22)
            cr.arc(w * .68 + x * s, base - 30 * s, 17 * s, math.pi, 0)
            cr.fill()
    elif kind == "school":
        rect(cr, w * .5 - 130 * s, h * .10, 260 * s, 84 * s, .45, .30, .16)
        rect(cr, w * .5 - 124 * s, h * .10 + 6 * s, 248 * s, 72 * s, .10, .22, .16)
        cr.set_source_rgb(.95, .95, .92)
        cr.set_font_size(46 * s)
        cr.move_to(w * .5 - 62 * s, h * .10 + 58 * s)
        cr.show_text("A B C")
        for k in (.05, .15, .25, .69, .79, .89):
            disc(cr, w * k + 22 * s, base - 26 * s, 9 * s, .87, .68, .54)
            cr.set_source_rgb(*((.35, .20, .10) if int(k * 100) % 2 else (.80, .60, .25)))
            cr.arc(w * k + 22 * s, base - 28 * s, 9.5 * s, math.pi, 0)
            cr.fill()
            rect(cr, w * k, base - 17 * s, 44 * s, 24 * s, .62, .42, .24)
    elif kind == "camp":
        for t, c in ((34, (.95, .4, .1)), (22, (1, .75, .2))):
            poly(cr, [(w * .5 - 13 * s, h * .86), (w * .5, h * .86 - t * s), (w * .5 + 13 * s, h * .86)], *c)
    elif kind == "mine":
        cr.set_source_rgb(.22, .17, .12)
        cr.set_line_width(12 * s)
        for k in (.10, .25, .38):
            cr.move_to(w * k, h)
            cr.line_to(w * k, h * k * .6)
            cr.line_to(w * (1 - k), h * k * .6)
            cr.line_to(w * (1 - k), h)
            cr.stroke()
    elif kind in ("home", "storm", "sunrise"):
        house(cr, w * .16, base, 100 * s, 58 * s, (.62, .46, .32) if kind != "storm" else (.25, .2, .18), (.35, .2, .15), True)
        cr.set_source_rgb(.45, .68, .88)
        cr.set_line_width(14 * s)
        cr.move_to(w * .9, g)
        cr.curve_to(w * .75, h * .85, w * .95, h * .9, w * .8, h)
        cr.stroke()
    if kind == "storm":
        cr.set_source_rgba(.7, .8, .95, .5)
        cr.set_line_width(1.2 * s)
        for _ in range(160):
            x, y = r.uniform(0, w), r.uniform(0, h)
            cr.move_to(x, y)
            cr.line_to(x - 4 * s, y + 14 * s)
        cr.stroke()
        poly(cr, [(w * .7, 0), (w * .65, g * .5), (w * .68, g * .5), (w * .63, g), (w * .73, g * .42), (w * .69, g * .42), (w * .75, 0)], 1, 1, .7)
    if kind == "wedding":
        for _ in range(70):
            disc(cr, r.uniform(0, w), r.uniform(g + 8 * s, h), 2.5 * s, *r.choice([(1, .5, .6), (1, 1, 1), (1, .85, .3), (.7, .5, .9)]))
    dim = kind == "mine"
    y = h * .97
    person(cr, w * .5 - 22 * s, y, s, True, (.30, .28, .40) if dim else (.36, .30, .72), -1, kind == "wedding")
    person(cr, w * .5 + 22 * s, y, s, False, (.28, .24, .22) if dim else (.55, .30, .18), 1)
