"""The story of By Faith, Not by Sight: every scene, choice and outlaw.

S() adds a scene, B() adds a battle. C() is one choice. Extra words on a choice:
  faith, courage, wisdom, love, grace, heal, money: numbers to add
  item: an item to receive      flag: something to remember
  need / without: only offered with / without that flag
  once: offered one time only   cost: price in dollars
  leave: a way back, shown as its own button under the answers. A page never
         shows more than 3 buttons: answers make up the rest.
  skip_empty: not offered when the scene it leads to has no answers left
Bible verses are from the King James Version.
Copyright (C) 2026 carol. GNU AGPL version 3 or later.
"""

SCENES = {}


def C(label, to, say="", **fx):
    return dict(label=label, to=to, say=say, **fx)


def S(id, title, art, text, *choices, sound=None, extra=(), **kw):
    """extra: (flag, paragraph) pairs, shown only when that flag is set."""
    assert id not in SCENES, id
    SCENES[id] = dict(kind="story", title=title, art=art, text=text.strip(), choices=choices,
                      sound=sound, extra=extra, **kw)


def B(id, title, art, text, foe, party, win, won="", peace="", sound="hooves"):
    assert id not in SCENES, id
    SCENES[id] = dict(kind="battle", title=title, art=art, text=text.strip(), foe=foe, party=party,
                      win=win, won=won, peace=peace, sound=sound)


ITEMS = {
    "bandage": ("Bandage", "heals one person by 12"),
    "cake": ("Honey cake", "heals everyone by 8"),
    "hymn": ("Hymn page", "gives 4 grace"),
}

# strength: beat it to win by fighting. anger: calm it to win by making peace.
FOES = {
    "eli": dict(name="Eli", strength=20, anger=12, hit=4, xp=10, money=2,
                about="a frightened outlaw, hardly seventeen. His spurs rattle because his knees do."),
    "buck": dict(name="Buck Tanner", strength=46, anger=36, hit=6, xp=15, money=4,
                 about="a big outlaw with a heavy step and a squeaking left boot."),
    "kate": dict(name="Copper Kate", strength=62, anger=50, hit=7, xp=20, money=6,
                 about="a quick outlaw. The copper bells on her hatband give her away."),
    "pike": dict(name="Whisper Pike", strength=76, anger=64, hit=8, xp=25, money=6,
                 about="an outlaw who never raises his voice. But he cannot see in the dark, and you do not need to."),
    "silas": dict(name="Silas Crow", strength=104, anger=92, hit=9, xp=40, money=10,
                  about="the leader of the Crow gang. His watch ticks loudly, and his heart is hard."),
    "amos": dict(name="Amos Crow", strength=118, anger=100, hit=10, xp=50, money=0,
                 about="the brother of Silas Crow, who has carried his hatred for ten years."),
}

# ---------------------------------------------------------------- Chapter 1
S("start", "Chapter 1: The Road to Mercy Creek", "prairie", """
The year is 1874. In the Colorado Territory, a little town called Mercy Creek sits beside the only good spring for thirty miles.

Two people are on the road to it this morning. They have never met. Both of them are blind, and neither has ever let that stop them.

Sara Whitfield is twenty-four, a teacher with a clear singing voice. She rides in the stagecoach.

James Michael the Second is thirty-five, a harness maker with strong, clever hands. He walks beside his mule, Gideon.

Whose steps will you follow first?
""",
  C("Follow Sara in the stagecoach", "s1", flag="began_sara"),
  C("Follow James on the road", "j1", flag="began_james"),
  C("Follow Gideon the mule", "j1", "Gideon knows the way to Mercy Creek better than anybody. You fall in beside him, and beside James.", flag="began_james"), sound="wind")

S("s1", "Sara in the Stagecoach", "prairie", """
The coach rocks and creaks. Sara holds a heavy Bible on her lap, its raised letters worn smooth. She learned to read it at the school for the blind in St. Louis, and now she is going west to teach.

Across from her, a little girl named Molly is telling her about the mountains.

Then Sara hears it. Hooves, coming fast. A shout. The driver hauls on the reins.

"Outlaws!" he cries. "It's the Crow gang!"
""",
  C("Pray for everyone in the coach", "s2", "\"What time I am afraid, I will trust in thee,\" Sara whispers. Her hands stop shaking.", faith=2, grace=2),
  C("Listen, and count the horses", "s2", "Sara closes out the shouting and listens. Four horses far off, and only one close by. One rider. One, she can face.", wisdom=2),
  C("Put your arms around Molly", "s2", "\"Hold my hand,\" Sara says. \"I know all about the dark, and it is not so bad with a friend.\" Molly's crying stops.", love=2), sound="hooves")

S("s2", "The Coach Door Opens", "prairie", """
The door bangs open. Spurs rattle on the step.

"Hand over your valuables!" says a voice that cracks in the middle. He is only a boy. "You, miss. I'll take that big book. Boss says look for a Bible."

It is an odd thing for an outlaw to want. Sara takes hold of her cane and steps down onto the road.
""",
  C("\"You may not have it. Stand back, please.\"", "b_eli_s", "The boy takes one step back before he remembers he is supposed to be frightening.", courage=2),
  C("\"You sound tired. When did you last eat?\"", "b_eli_s", "There is a long silence. \"Yesterday,\" the boy says. Then, louder, \"Never mind that!\"", love=2),
  C("\"That book is free to all. But you must hear it, not steal it.\"", "b_eli_s", "\"I can't read anyhow,\" the boy mutters.", faith=2), sound="door")

B("b_eli_s", "Battle: Eli the Young Outlaw", "prairie", "Eli blocks the road. Sara plants her cane.", "eli", ["Sara"], "meet",
  won="Eli's pistol clatters to the ground. He scrambles onto his horse and gallops away.",
  peace="\"I never wanted to rob anybody,\" Eli says, and his voice breaks. \"They took me in when Pa died.\" He drops his pistol in the dust and rides off alone.")

S("j1", "James on the Road", "prairie", """
James walks with one hand on Gideon's harness, which he made himself. He can tell every strap in the dark, and it is always dark for James. A fever took his sight when he was nineteen.

His father, the first James Michael, built the chapel in Mercy Creek with his own hands. James repairs its roof by touch.

Suddenly Gideon's ears brush his arm. Trouble. Ahead, a shout, the squeal of coach brakes, and a child crying.
""",
  C("Pray, and then run toward the sound", "j2", "\"Lord, go before me,\" says James, and runs.", faith=2, grace=2),
  C("Feel for the rope, and make a plan", "j2", "James ties a good loop as he goes. Forty feet of rope has surprised bigger men than these.", wisdom=2),
  C("Shout, so they come to you instead", "j2", "\"Leave those people be!\" James roars. It echoes off the hills like an army.", courage=2), sound="hooves")

S("j2", "The Stopped Coach", "prairie", """
James reaches the coach. One rider wheels around to meet him, spurs rattling.

"Stay back, mister!" The voice cracks. It is only a boy. "I just came for a Bible. The boss wants every Bible on this road!"

Behind the boy, inside the coach, a woman has begun to sing to keep a little girl from crying. It is the loveliest sound James has ever heard.
""",
  C("\"Then you'll go through me, son.\"", "b_eli_j", "James stands as firm as a gatepost.", courage=2),
  C("\"You don't sound like a robber to me.\"", "b_eli_j", "\"I'm a real bad one!\" says the boy, not very sure.", love=2),
  C("\"Be strong and of a good courage,\" you tell yourself.", "b_eli_j", "The verse from Joshua steadies him.", faith=2))

B("b_eli_j", "Battle: Eli the Young Outlaw", "prairie", "Eli swings down from his horse. James raises his staff.", "eli", ["James"], "meet",
  won="Eli's pistol clatters to the ground. He scrambles onto his horse and gallops away.",
  peace="\"I never wanted to rob anybody,\" Eli says, and his voice breaks. \"They took me in when Pa died.\" He drops his pistol in the dust and rides off alone.")

S("meet", "Two Canes", "prairie", """
The dust settles. Sara steps forward to find out who else is there. At the very same moment, James steps forward to see if the lady is all right.

Clack! Her cane hits his staff.

"I beg your pardon," says James. "I didn't see you. I'm blind."

"That is no excuse," says Sara. "I didn't see you either, and so am I!"
""",
  C("Laugh together", "c2", "They laugh until the driver comes to find out what is wrong with them. Neither has laughed like that in years.", love=3),
  C("\"We walk by faith, not by sight.\"", "c2", "They say it at the very same time, the same verse, the same words. Then both fall quiet, amazed.", faith=3),
  C("\"Then which of us is going to lead?\"", "c2", "\"The mule,\" says James solemnly. And arm in arm, behind Gideon, they walk to Mercy Creek.", wisdom=2, love=1), sound="cane")

# ---------------------------------------------------------------- Chapter 2
S("c2", "Chapter 2: Mercy Creek", "town", """
Mercy Creek smells of bread, pine boards and horses. Three weeks go by. Sara opens her school, and James finds a great many reasons to mend its door.

It is Saturday. You have time to visit the town. Choose a place, or walk to supper when you are ready.
""",
  C("Visit a place in town", "c2_visit", skip_empty=True),
  C("Go to the general store", "store1"),
  C("Walk to supper together", "supper"), sound="town")

# two places at a time, and the way back; places you have visited are not offered again
S("c2_visit", "A Place in Town", "town", """
Choose a place in Mercy Creek.
""",
  C("Visit the chapel", "t_chapel", once=True),
  C("Visit James's harness shop", "t_shop", once=True),
  C("Visit Sara's school", "t_school", once=True),
  C("Visit the widow Abigail, who is ill", "t_widow", once=True),
  C("Go back to the town square", "c2", leave=True), sound="town")

S("t_chapel", "The Chapel", "chapel", """
The chapel is cool and quiet. James shows Sara the doorpost, where his father carved words deep enough for a blind son to read.

Sara's fingers find the letters. "I will bring the blind by a way that they knew not," she reads. "Isaiah forty-two, sixteen."

"He carved it the week I lost my sight," James says. "I was angry at God then. It took me a year to touch it."
""",
  C("Kneel and pray together", "c2", "They kneel side by side. The silence is full, like a held breath.", faith=2, grace=3),
  C("\"Tell me about your father.\"", "c2", "James talks for an hour. He has never told anyone so much.", love=2),
  C("Trace the carving again, slowly", "c2", "Below the verse Sara feels three tiny dots, like braille. How curious. She will remember them.", wisdom=2, flag="dots"), sound="bell")

S("t_shop", "The Harness Shop", "town", """
Leather, beeswax and oil. Every tool hangs on its own nail, and James knows each one.

"Hold out your hand," he says. He gives Sara a new cane, hickory, with a leather grip. He has measured it to the sound of her step.
""",
  C("\"Teach me how to fight with it.\"", "c2", "They practice all afternoon. Sara knocks James's hat off twice.", courage=2, xp=6),
  C("\"No one ever made me anything before.\"", "c2", "James is glad she cannot see how red his face is. Then he remembers that he can't either.", love=2),
  C("Help him finish the day's orders", "c2", "Four quick hands make light work. The livery man pays three dollars.", wisdom=1, money=3))

S("t_school", "Sara's School", "town", """
Eleven children, one stove, and a great deal of noise. Sara teaches them all, and knows each child by their footsteps.

Today a new boy says, "How can you teach us if you can't see?"
""",
  C("\"Come and find out. What is nine times seven?\"", "c2", "He says sixty-four. By Friday he says sixty-three, and is proud of it.", wisdom=2),
  C("Teach them all to cross the room with eyes shut", "c2", "There are bumps and giggles. Then the boy says, \"You're very brave, Miss Sara.\"", courage=2),
  C("Teach them a song", "c2", "She teaches them \"Blessed Assurance.\" Fanny Crosby wrote the words only last year, and Fanny Crosby is blind too.", faith=1, love=1, item="hymn"), sound="bell")

S("t_widow", "Abigail's Cabin", "town", """
Old Abigail has a fever. Her cabin is cold, and the wood box is empty.

"You two shouldn't trouble yourselves," she says.
""",
  C("Chop wood and build up the fire", "c2", "James splits the logs by feel. Soon the stove is roaring.", courage=1, love=1, item="cake"),
  C("Sit and read the Psalms aloud", "c2", "Sara's fingers move over the page. \"God is our refuge and strength, a very present help in trouble.\" Abigail sleeps at last.", faith=2, item="bandage"),
  C("Give her two dollars for medicine", "c2", "\"The Lord loveth a cheerful giver,\" says Abigail, and gives you a honey cake she was saving.", cost=2, love=2, faith=1, item="cake"))

for _n, _back in (("1", "c2"), ("2", "c4")):
    S("store" + _n, "The General Store", "town", """
"Morning, Miss Sara. Morning, James," says Mister Ortega, the storekeeper. "What will it be?"
""",
      C("Buy a bandage for 2 dollars", "store" + _n, "He puts a bandage in your hand.", cost=2, item="bandage"),
      C("Buy a honey cake for 3 dollars", "store" + _n, "The honey cake is still warm.", cost=3, item="cake"),
      C("Go to the counter by the door, for hymn pages and the way out", "store" + _n + "b"), sound="door")
    S("store" + _n + "b", "The General Store", "town", """
"Morning, Miss Sara. Morning, James," says Mister Ortega, the storekeeper. "What will it be?"
""",
      C("Buy a hymn page for 2 dollars", "store" + _n + "b", "He adds a fresh hymn page to your bag.", cost=2, item="hymn"),
      C("Go back to the bandages and honey cakes", "store" + _n),
      C("Leave the store", _back))

S("supper", "Eleven Years", "home", """
Supper is stew and corn bread at the boarding house. Afterward they sit on the porch, and the crickets sing.

"Sara," says James, "I ought to tell you something. I am thirty-five. You are twenty-four. That's eleven years between us. Folks will talk."

She can hear him turning his hat around and around in his hands.
""",
  C("\"Let them talk. I like the sound of your voice better.\"", "livery", "The hat stops turning. \"Well,\" says James. \"Well, then.\"", love=3),
  C("\"God's time isn't our time. He brought us to the same road on the same day.\"", "livery", "\"So He did,\" James says softly.", faith=3),
  C("\"I am a grown woman, and I know my own mind.\"", "livery", "James laughs. \"I do believe that is what I like best about you.\"", courage=2, wisdom=1), sound="crickets")

S("livery", "Trouble at the Stable", "night", """
A squeaking boot. A match being struck. Gideon brays in the stable across the street.

"Where is it, blind man?" says a rough voice. "Your pa's Bible. Silas Crow wants it. There's a paper hid in it that says who owns the spring."

It is Buck Tanner of the Crow gang, and he has put out every lantern. He thinks that will help him.
""",
  C("\"Thank you for the dark,\" says Sara. \"We are used to it.\"", "b_buck", "Buck hears two voices and cannot find either one.", courage=2),
  C("Take each other's hands and pray", "b_buck", "\"Though I walk through the valley of the shadow of death, I will fear no evil.\"", faith=2, grace=2),
  C("Listen for that squeaking boot", "b_buck", "Squeak. Left. Squeak. Closer. He may as well be wearing a bell.", wisdom=2), sound="steps")

B("b_buck", "Battle: Buck Tanner", "night", "Buck Tanner stamps through the straw. Now Sara and James fight side by side.", "buck", ["Sara", "James"], "c3",
  won="Buck trips over Gideon, lands in the water trough, and runs all the way out of town.",
  peace="Buck sits down hard on a hay bale. \"My ma used to talk like you do,\" he says. He leaves town, and takes nothing with him.")

# ---------------------------------------------------------------- Chapter 3
S("c3", "Chapter 3: The Box Social", "chapel", """
On the Fourth of July, Mercy Creek holds a box social. Each lady packs a supper in a box, and the gentlemen bid on them without knowing whose is whose.

James cannot see the ribbons. But he knows that Sara's box will have rosemary bread, and he has a very good nose.

He wins it for every cent he has. The fiddles begin.
""",
  C("Dance together", "dance", "They count the steps aloud, and step on only a few toes. Round and round they go, and nobody leads.", love=3),
  C("Sing together for the town", "dance", "They sing \"Amazing Grace.\" By the last verse, hard men are wiping their eyes.", faith=3, grace=2),
  C("Share the supper under the cottonwood", "dance", "They eat rosemary bread and talk about what they are afraid of. It is easier in good company.", wisdom=1, love=2), sound="fiddle")

S("dance", "Smoke", "fire", """
Sara lifts her head. "James. Do you smell that?"

"Smoke," he says. "It's the school."

Copper bells jingle near the burning schoolhouse. It is Copper Kate of the Crow gang. And from inside, small and scared, comes Molly's voice.
""",
  C("Go in together for Molly", "molly", "Smoke blinds people who can see. Sara and James drop low, and count the desks by touch.", courage=3, flag="saved_molly"),
  C("Ring the chapel bell for help", "molly", "James hauls on the rope. The whole town comes with buckets, and strong arms lift Molly out of the window.", wisdom=3),
  C("Call to Molly, and guide her out by voice", "molly", "\"Follow my song, Molly!\" Sara sings, steady and clear, and Molly crawls to the sound.", love=2, faith=1), sound="fire")

S("molly", "Copper Bells", "fire", """
Molly is safe. But the copper bells jingle again, close now.

"Pretty brave," says Kate. "It won't help you. I have the chapel Bible in my saddlebag. Out of my way."
""",
  C("\"You could have hurt a child!\"", "b_kate", "The bells go still. \"I didn't know there was anybody inside,\" says Kate.", courage=2),
  C("\"Whatever they promised you, it isn't worth this.\"", "b_kate", "Kate's breath catches, only for a moment.", love=2),
  C("Say a prayer for Kate, out loud", "b_kate", "No one has prayed for Kate in twenty years. It makes her furious, which is a kind of beginning.", faith=2))

B("b_kate", "Battle: Copper Kate", "fire", "Kate's bells circle you, quick as a bird.", "kate", ["Sara", "James"], "bible",
  won="Sara hooks the saddlebag with her cane. Kate curses and rides off without it.",
  peace="Kate throws down the saddlebag. \"Take it,\" she says, crying. \"I'm through with Silas Crow.\" She rides away east, toward a sister she has not seen in years.")

S("bible", "What Fingers Found", "chapel", """
By lamplight that neither of them needs, they open the Bible of the first James Michael. Sheriffs and outlaws have both looked through it. No one ever found a thing.

But they looked with their eyes.

Sara runs a finger down the margin of Isaiah. "James! There are dots here. Pinpricks. It's braille!"

Together they read it. "My son. The deed to the spring is in the old Bethel mine. Follow the living water. I gave the spring to the whole town, for ever. Love, Father."
""",
  C("Give thanks to God", "c4", "\"I will make darkness light before them, and crooked things straight,\" James reads, and his voice shakes.", faith=3, grace=3),
  C("Hold James while he weeps", "c4", "He thought his father's last word to him was lost. She holds him until the lamp burns out.", love=3),
  C("Make a careful plan", "c4", "Rope. Food. Two canes and a mule. They make a list, and make it again.", wisdom=3, item="bandage"),
  extra=(("dots", "\"Dots like the ones on the doorpost!\" Sara says. \"He was telling you to look for braille.\""),), sound="page")

# ---------------------------------------------------------------- Chapter 4
S("c4", "Chapter 4: Into the Dark", "town", """
Silas Crow sends word to the town. Give up the spring in three days, or he will take it.

The Bethel mine is a day's walk into the hills. The sheriff shakes his head. "It's black as pitch in there. No man can find his way."

Sara smiles. "Then send a woman, and a blind man to help her."
""",
  C("Go to the general store first", "store2"),
  C("Set out on the trail", "camp"),
  C("Pray at the chapel before you go", "camp", "James rests his hand on his father's carving. \"I will bring the blind by a way that they knew not.\" Then they set out.", faith=1, grace=2), sound="town")

S("camp", "Under the Stars", "camp", """
They camp by a stream, with old Abigail along as chaperone. She is feeling much better, and is soon snoring.

The fire pops. James says, "Tell me what stars are like. I remember them, but I want to know what you think."

Sara has been blind since she was born. She considers it.
""",
  C("\"Like hymns sung far away. You can't touch them, but you know they're true.\"", "camp2", "James thinks that he will never hear the word star again without hearing her.", faith=2, love=1),
  C("\"I think they are like hearing your step on the porch.\"", "camp2", "For once, James Michael the Second cannot say anything at all.", love=3),
  C("\"I don't need to know. I have the crickets, and the fire, and you.\"", "camp2", "\"You are the most contented person I ever met,\" James says.", wisdom=2, love=1), sound="crickets")

S("camp2", "A Hand in the Dark", "camp", """
"Sara, are you afraid of tomorrow?" James asks.

"Yes," she says. "Are you?"

"Terribly."

Their hands find each other, as easily as if they could see.
""",
  C("Kiss her hand", "mine", "He kisses her hand, as light as a moth. Abigail snores very loudly. She is wide awake, and delighted.", love=3),
  C("Pray together for courage", "mine", "\"Be strong and of a good courage,\" they pray, \"for the Lord thy God is with thee whithersoever thou goest.\"", faith=2, courage=1, grace=3),
  C("Rest, and take the first watch", "mine", "He listens all night so that she can sleep.", courage=1, heal=20), sound="fire")

S("mine", "The Bethel Mine", "mine", """
Cold air breathes out of the hillside. Inside, every sound has an edge to it.

"Follow the living water," says Sara. "Living water is water that runs. Not water that drips."

This is a maze to find your way through by listening. Good headphones help, but the words tell you everything too. At each turn, go toward the running water.
""",
  C("Go in", "cave"),
  C("Pray, and then go in", "cave", "\"Thy word is a lamp unto my feet,\" Sara prays, \"and a light unto my path.\"", faith=1, grace=2),
  C("Listen at the entrance, and then go in", "cave", "Far inside, water runs over stone. Sara smiles. \"There it is.\"", wisdom=1), sound="drip")

SCENES["cave"] = dict(kind="cave", title="The Maze in the Dark", art="mine", steps=5, win="found", text="", sound=None)

S("found", "The Deed", "mine", """
Sara's cane rings against iron. A box! Inside is a paper sealed with wax, dry as the day it was hidden.

Then a voice, hardly more than a breath. "Much obliged. I'd never have found it myself."

It is Whisper Pike. He followed the tap of your canes. His lantern hisses in his hand.
""",
  C("Knock the lantern out of his hand", "b_pike", "Crash! Now it is dark, and now it is fair.", courage=3),
  C("\"Blow out your light, Lord, or his?\" James prays.", "b_pike", "A cold wind rushes through the mine, and the lantern goes out. James grins. \"Thank you.\"", faith=3),
  C("Throw a pebble to fool him", "b_pike", "Clatter! Pike spins toward the sound, and drops his lantern in the water.", wisdom=3), sound="steps")

B("b_pike", "Battle: Whisper Pike", "mine", "In perfect darkness, Pike's breathing turns left, then right.", "pike", ["Sara", "James"], "c5",
  won="Pike runs the wrong way and falls into a mud hole. You send the sheriff to fetch him.",
  peace="\"I'm scared of the dark,\" Pike whispers at last. \"Always have been.\" So Sara takes his hand, and leads him out to the daylight. He gives himself up.", sound="drip")

# ---------------------------------------------------------------- Chapter 5
S("c5", "Chapter 5: Crow at the Chapel", "chapel", """
You come home with the deed, and find the streets silent.

Silas Crow has not waited three days. He has locked the whole town inside the chapel. He sits in the front pew, with his watch ticking, and he wants the deed to the spring.

"Seventy people in there," says James quietly. "What do we do?"
""",
  C("Put out every lamp, and go in by the dark", "stand", "James knows that chapel by heart. One by one, through the window, his long staff tips the lamps out.", wisdom=3, flag="dark"),
  C("Ring the bell, to show that God's house is not afraid", "stand", "The bell rolls out over the valley. Inside, seventy people begin to pray.", faith=3, grace=4),
  C("Walk in by the front door, arm in arm", "stand", "The doors swing wide. Two canes tap up the aisle, and nobody breathes.", courage=3), sound="bell",
  extra=(("peace_eli", "A spur rattles softly behind you. It is Eli, the boy from the stagecoach. \"You were kind to me,\" he whispers. \"I unlatched the back door, and I'm on your side.\" He gives you a bandage and a honey cake."),
         ("peace_kate", "A letter is waiting on the step, with a copper bell tied to it. \"Silas leans to his left,\" Kate has written. \"And thank you for the prayer.\"")),
  gifts=(("peace_eli", ["bandage", "cake"]), ("peace_kate", ["hymn"])))

S("stand", "Face to Face", "chapel", """
"So," says Silas Crow. "The blind leading the blind. Give me that deed."

His watch ticks. A pistol clicks. Somewhere in the pews Molly sobs once.

"Mister Crow," says Sara, "you have eyes, and you have never seen a thing worth having."
""",
  C("\"Be not overcome of evil, but overcome evil with good.\"", "b_silas", "James's voice fills the house his father built.", faith=3),
  C("\"These are our people, and you will not harm them.\"", "b_silas", "Boots scrape. All over the chapel, people are standing up.", courage=3),
  C("\"It isn't too late for you, Silas.\"", "b_silas", "The ticking seems very loud. \"It was too late years ago,\" he says.", love=3), sound="tick")

B("b_silas", "Battle: Silas Crow", "chapel", "Silas Crow comes down the aisle. This is the fight for Mercy Creek.", "silas", ["Sara", "James"], "justice",
  won="Sara's cane sweeps his feet, and James's rope drops around his shoulders. Silas Crow is down!",
  peace="The pistol lowers. The watch ticks, and ticks. \"I'm so tired,\" says Silas Crow, and sits down on the altar step like an old, old man.", sound="tick")

S("justice", "What Is Right", "chapel", """
The marshal's horses are coming up the street. Silas Crow kneels on the chapel floor.

"Well?" he growls. "Say what you think of me."
""",
  C("\"I forgive you.\"", "peace", "Silas says nothing. But as they lead him out, he leaves his watch on the altar, for the poor.", love=3, flag="forgave"),
  C("\"You must answer for what you did. And we will pray for you.\"", "peace", "\"Nobody ever has,\" says Silas. \"We will,\" says James. And they do, every night.", faith=2, wisdom=1),
  C("\"You will never frighten this town again.\"", "peace", "A cheer goes up that shakes the roof James mended.", courage=3), sound="bell")

S("peace", "Free Water", "town", """
The deed is read aloud on the chapel steps. The spring belongs to everyone in Mercy Creek, for ever.

There is cheering, and pie. And in the middle of it, James Michael the Second has gone quiet, and is turning his hat around and around in his hands.

Sara knows that sound very well.
""",
  C("Go with him to the spring", "propose"),
  C("Take his arm and lead the way", "propose", "\"Come along, James,\" Sara says, and takes his arm. The hat stops turning.", courage=1),
  C("Wait, and let him find the words", "propose", "Sara waits. At last James says, \"Will you walk with me to the spring?\"", wisdom=1), sound="fiddle")

# ---------------------------------------------------------------- Chapter 6
S("propose", "Chapter 6: A Threefold Cord", "sunrise", """
The spring laughs over its stones. The sun is warm on their faces, and the air smells of sage.

"Sara," James begins, and stops.

"James," Sara begins, and stops too.

Who will ask?
""",
  C("James kneels and asks", "wedding", "\"Sara Whitfield, I have never seen your face, and I would know you anywhere. Will you marry me?\" \"Yes,\" she says. \"Oh, yes!\"", love=3, flag="james_asked"),
  C("Sara takes his face in her hands and asks", "wedding", "\"James Michael, will you marry me, before you wear out that hat?\" He throws the hat in the spring. \"Yes!\"", courage=2, love=2, flag="sara_asked"),
  C("They both ask at the same time", "wedding", "\"Will you marry me?\" they say, together, just like the day they met. And they laugh until they cry.", love=3, faith=1), sound="water")

S("wedding", "The Wedding Day", "wedding", """
It is September, and the chapel is full to the doors. Molly scatters flowers with bells on their ribbons, so that the bride can hear the way. Gideon the mule wears a hat.

Sara walks up the aisle, and James knows every step of it by heart.

"Two are better than one," the preacher reads, "and a threefold cord is not quickly broken." He smiles. "That is the two of you, and the Lord."

What will they promise?
""",
  C("\"I will listen to you all my life.\"", "married", "\"To your voice, and your silence, and your step on the porch,\" they promise.", wisdom=2, love=2),
  C("\"I will trust God with you, in every dark place.\"", "married", "\"For we have been in the dark before,\" they promise, \"and He was there.\"", faith=3),
  C("\"I will stand beside you against anything.\"", "married", "\"Outlaws included,\" adds Sara, and the whole church laughs.", courage=3), sound="wedding", music=True, flag="married")

S("married", "Mister and Missus Michael", "wedding", """
"I now pronounce you man and wife!"

They kiss, the bells ring, and somebody lets go of the mule.

Sara Whitfield is now Sara Michael. She and James build a little house beside the spring, with a rope rail from the door to the school, and another to the harness shop. At the gate, where the two ropes meet, they hang a bell.
""",
  C("Begin your life together", "c7", heal=50, grace=5),
  C("Ring the bell at the gate together", "c7", "The bell rings out over Mercy Creek. It is a sound they will love all their lives.", love=1, heal=50, grace=5),
  C("Thank God for bringing you together", "c7", "\"I will bring the blind by a way that they knew not,\" James says softly. \"And He did.\"", faith=1, heal=50, grace=5), sound="wedding")

# ---------------------------------------------------------------- Chapter 7
S("c7", "Chapter 7: Tanya and James", "home", """
In the spring of 1876, on a night of soft rain, a baby girl is born. James holds her, and touches her tiny face with one careful finger.

"Tanya," says Sara. "Her name is Tanya."

She has a very loud voice. Everyone agrees she gets it from both sides.

What is the first thing you give your daughter?
""",
  C("A song", "baby2", "Sara sings \"Amazing Grace\" until the crying stops. It is the first tune Tanya ever hums.", love=2),
  C("A blessing", "baby2", "\"Lo, children are an heritage of the Lord,\" says James, with his hand on her head.", faith=2),
  C("A tiny leather rattle, made by hand", "baby2", "James has been working on it for nine months. It jingles with one small copper bell.", wisdom=2), sound="baby", music=True, flag="tanya")

S("baby2", "A Boy Named James", "home", """
Three winters later, in 1879, the second baby comes in the middle of a snowstorm. It is a boy.

"There has to be a James," says Sara. "There was a first, and there is a second."

"James Michael the Third," says his father, trying it out. Little James sneezes. Three-year-old Tanya pats him all over, to learn what he looks like, just as her parents do.

Both children can see. How will you raise them?
""",
  C("Teach them to listen", "storm", "They learn birds by their songs, and people by their hearts.", wisdom=3),
  C("Teach them to be kind and brave", "storm", "When Tanya is seven she stops a bully with one look. Little James shares his lunch with him.", courage=2, love=2),
  C("Teach them to pray", "storm", "Every night there are four voices, and the smallest one always blesses the mule.", faith=3), sound="baby", flag="james3")

S("storm", "The Last Outlaw", "storm", """
It is 1884. Tanya is eight and little James is five. Thunder walks up and down the valley.

The gate bell rings. Nobody visits on a night like this.

"James Michael!" a man roars above the rain. "I'm Amos Crow! My brother Silas died in prison. Come out and answer for it!"

Little James takes hold of his father's hand. "Papa, I'm scared."
""",
  C("\"So am I. And God is bigger than both of us.\"", "family", "\"My grace is sufficient for thee,\" James tells his son, \"for my strength is made perfect in weakness.\"", faith=3, grace=4),
  C("\"Tanya, be our eyes. Tell us what you see.\"", "family", "\"One man, Mama. By the gate. He's all alone,\" says Tanya. \"He looks so sad.\"", wisdom=3),
  C("\"Stay behind Mama and me.\"", "family", "Sara takes down her hickory cane. James takes down his staff. They have not forgotten a thing.", courage=3), sound="thunder")

S("family", "The Four of You", "storm", """
Sara and James step out on the porch. Behind them, two small voices begin to pray, and they do not stop.

Rain is loud, but it draws the shape of everything it falls on. The roof. The gate. The hat of Amos Crow.
""",
  C("Stand together", "b_amos"),
  C("Tell Amos you are sorry about his brother", "b_amos", "\"We prayed for Silas every night,\" Sara calls. The boots stop in the mud.", love=3),
  C("Listen to the rain, and find where he stands", "b_amos", "The rain drums on a hat brim. \"By the gate,\" James whispers. \"Alone.\"", wisdom=2),
  extra=(("forgave", "James remembers the watch that Silas left on the altar, on the day he was forgiven."),), sound="thunder", heal=40)

B("b_amos", "Battle: Amos Crow", "storm", "Amos Crow comes through the gate. The bell swings wildly behind him.", "amos", ["Sara", "James"], "morning",
  won="Amos slips in the mud, and cannot rise. James holds out a hand, and pulls him up. \"Come in out of the rain,\" he says.",
  peace="Amos Crow drops his pistol in the mud, and weeps. \"He was all the family I had.\" James holds out a hand. \"Come in out of the rain,\" he says.", sound="thunder")

S("morning", "Morning", "sunrise", """
Amos Crow eats four bowls of soup. James reads to him until dawn. Nobody locks the door.

In the morning the storm is gone. Amos goes off to find the marshal, and an honest life. At the gate he stops, and gently rings the bell.

Tanya and little James race out to the spring. Sara leans on James's shoulder and listens to them laugh.

"What shall we call our story," she asks, "if anyone ever tells it?"
""",
  C("\"By Faith, Not by Sight.\"", "end"),
  C("\"A Threefold Cord.\"", "end", "\"That is a good name,\" says James. \"But I know a better one. By Faith, Not by Sight.\""),
  C("\"The Bell at the Gate.\"", "end", "\"I like that,\" says James. \"But let us call it what we have always walked by. By Faith, Not by Sight.\""), sound="birds", music=True)

S("end", "The End: 1899", "sunrise", """
The century is almost over. The gate bell rings all day long now, because everyone in Mercy Creek is always coming by.

Tanya is twenty-three. She teaches in her mother's school, and she still has a very loud voice. James Michael the Third is twenty. He sings in the chapel his grandfather built, and makes the finest saddles in Colorado.

{ending}

And on the porch, every evening, Sara and James sit side by side with eleven years between them, and nothing between them at all.

"And now abideth faith, hope, charity, these three; but the greatest of these is charity."

Thank you for playing By Faith, Not by Sight.
""", sound="wedding", music=True, ending=True)

ENDINGS = {
    "faith": ("The Light on the Hill", "Because your faith burned brightest, James became the preacher of Mercy Creek. People ride fifty miles to hear a blind man speak about the light."),
    "courage": ("The Shield of the Valley", "Because your courage was greatest, the outlaws never came back. Children play a game called Sara and James, and everybody wants to be the ones with the canes."),
    "wisdom": ("The House of Listening", "Because your wisdom ran deepest, Sara and James opened a school for blind children. Forty of them know the way to the spring by heart."),
    "love": ("The Open Door", "Because your love was greatest of all, the little house grew and grew. Nine orphans, two old outlaws and one very old mule have called it home."),
}
