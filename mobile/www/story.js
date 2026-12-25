// Made by make_mobile.py from bf_story.py. Copyright (C) 2026 carol. GNU AGPL v3 or later.
"use strict";
const STORY = {
 "SCENES": {
  "start": {
   "kind": "story",
   "title": "Chapter 1: The Road to Mercy Creek",
   "art": "prairie",
   "text": "The year is 1874. In the Colorado Territory, a little town called Mercy Creek sits beside the only good spring for thirty miles.\n\nTwo people are on the road to it this morning. They have never met. Both of them are blind, and neither has ever let that stop them.\n\nSara Whitfield is twenty-four, a teacher with a clear singing voice. She rides in the stagecoach.\n\nJames Michael the Second is thirty-five, a harness maker with strong, clever hands. He walks beside his mule, Gideon.\n\nWhose steps will you follow first?",
   "choices": [
    {
     "label": "Follow Sara in the stagecoach",
     "to": "s1",
     "say": "",
     "flag": "began_sara"
    },
    {
     "label": "Follow James on the road",
     "to": "j1",
     "say": "",
     "flag": "began_james"
    },
    {
     "label": "Follow Gideon the mule",
     "to": "j1",
     "say": "Gideon knows the way to Mercy Creek better than anybody. You fall in beside him, and beside James.",
     "flag": "began_james"
    }
   ],
   "sound": "wind",
   "extra": []
  },
  "s1": {
   "kind": "story",
   "title": "Sara in the Stagecoach",
   "art": "prairie",
   "text": "The coach rocks and creaks. Sara holds a heavy Bible on her lap, its raised letters worn smooth. She learned to read it at the school for the blind in St. Louis, and now she is going west to teach.\n\nAcross from her, a little girl named Molly is telling her about the mountains.\n\nThen Sara hears it. Hooves, coming fast. A shout. The driver hauls on the reins.\n\n\"Outlaws!\" he cries. \"It's the Crow gang!\"",
   "choices": [
    {
     "label": "Pray for everyone in the coach",
     "to": "s2",
     "say": "\"What time I am afraid, I will trust in thee,\" Sara whispers. Her hands stop shaking.",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "Listen, and count the horses",
     "to": "s2",
     "say": "Sara closes out the shouting and listens. Four horses far off, and only one close by. One rider. One, she can face.",
     "wisdom": 2
    },
    {
     "label": "Put your arms around Molly",
     "to": "s2",
     "say": "\"Hold my hand,\" Sara says. \"I know all about the dark, and it is not so bad with a friend.\" Molly's crying stops.",
     "love": 2
    }
   ],
   "sound": "hooves",
   "extra": []
  },
  "s2": {
   "kind": "story",
   "title": "The Coach Door Opens",
   "art": "prairie",
   "text": "The door bangs open. Spurs rattle on the step.\n\n\"Hand over your valuables!\" says a voice that cracks in the middle. He is only a boy. \"You, miss. I'll take that big book. Boss says look for a Bible.\"\n\nIt is an odd thing for an outlaw to want. Sara takes hold of her cane and steps down onto the road.",
   "choices": [
    {
     "label": "\"You may not have it. Stand back, please.\"",
     "to": "b_eli_s",
     "say": "The boy takes one step back before he remembers he is supposed to be frightening.",
     "courage": 2
    },
    {
     "label": "\"You sound tired. When did you last eat?\"",
     "to": "b_eli_s",
     "say": "There is a long silence. \"Yesterday,\" the boy says. Then, louder, \"Never mind that!\"",
     "love": 2
    },
    {
     "label": "\"That book is free to all. But you must hear it, not steal it.\"",
     "to": "b_eli_s",
     "say": "\"I can't read anyhow,\" the boy mutters.",
     "faith": 2
    }
   ],
   "sound": "door",
   "extra": []
  },
  "b_eli_s": {
   "kind": "battle",
   "title": "Battle: Eli the Young Outlaw",
   "art": "prairie",
   "text": "Eli blocks the road. Sara plants her cane.",
   "foe": "eli",
   "party": [
    "Sara"
   ],
   "win": "meet",
   "won": "Eli's pistol clatters to the ground. He scrambles onto his horse and gallops away.",
   "peace": "\"I never wanted to rob anybody,\" Eli says, and his voice breaks. \"They took me in when Pa died.\" He drops his pistol in the dust and rides off alone.",
   "sound": "hooves"
  },
  "j1": {
   "kind": "story",
   "title": "James on the Road",
   "art": "prairie",
   "text": "James walks with one hand on Gideon's harness, which he made himself. He can tell every strap in the dark, and it is always dark for James. A fever took his sight when he was nineteen.\n\nHis father, the first James Michael, built the chapel in Mercy Creek with his own hands. James repairs its roof by touch.\n\nSuddenly Gideon's ears brush his arm. Trouble. Ahead, a shout, the squeal of coach brakes, and a child crying.",
   "choices": [
    {
     "label": "Pray, and then run toward the sound",
     "to": "j2",
     "say": "\"Lord, go before me,\" says James, and runs.",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "Feel for the rope, and make a plan",
     "to": "j2",
     "say": "James ties a good loop as he goes. Forty feet of rope has surprised bigger men than these.",
     "wisdom": 2
    },
    {
     "label": "Shout, so they come to you instead",
     "to": "j2",
     "say": "\"Leave those people be!\" James roars. It echoes off the hills like an army.",
     "courage": 2
    }
   ],
   "sound": "hooves",
   "extra": []
  },
  "j2": {
   "kind": "story",
   "title": "The Stopped Coach",
   "art": "prairie",
   "text": "James reaches the coach. One rider wheels around to meet him, spurs rattling.\n\n\"Stay back, mister!\" The voice cracks. It is only a boy. \"I just came for a Bible. The boss wants every Bible on this road!\"\n\nBehind the boy, inside the coach, a woman has begun to sing to keep a little girl from crying. It is the loveliest sound James has ever heard.",
   "choices": [
    {
     "label": "\"Then you'll go through me, son.\"",
     "to": "b_eli_j",
     "say": "James stands as firm as a gatepost.",
     "courage": 2
    },
    {
     "label": "\"You don't sound like a robber to me.\"",
     "to": "b_eli_j",
     "say": "\"I'm a real bad one!\" says the boy, not very sure.",
     "love": 2
    },
    {
     "label": "\"Be strong and of a good courage,\" you tell yourself.",
     "to": "b_eli_j",
     "say": "The verse from Joshua steadies him.",
     "faith": 2
    }
   ],
   "sound": null,
   "extra": []
  },
  "b_eli_j": {
   "kind": "battle",
   "title": "Battle: Eli the Young Outlaw",
   "art": "prairie",
   "text": "Eli swings down from his horse. James raises his staff.",
   "foe": "eli",
   "party": [
    "James"
   ],
   "win": "meet",
   "won": "Eli's pistol clatters to the ground. He scrambles onto his horse and gallops away.",
   "peace": "\"I never wanted to rob anybody,\" Eli says, and his voice breaks. \"They took me in when Pa died.\" He drops his pistol in the dust and rides off alone.",
   "sound": "hooves"
  },
  "meet": {
   "kind": "story",
   "title": "Two Canes",
   "art": "prairie",
   "text": "The dust settles. Sara steps forward to find out who else is there. At the very same moment, James steps forward to see if the lady is all right.\n\nClack! Her cane hits his staff.\n\n\"I beg your pardon,\" says James. \"I didn't see you. I'm blind.\"\n\n\"That is no excuse,\" says Sara. \"I didn't see you either, and so am I!\"",
   "choices": [
    {
     "label": "Laugh together",
     "to": "c2",
     "say": "They laugh until the driver comes to find out what is wrong with them. Neither has laughed like that in years.",
     "love": 3
    },
    {
     "label": "\"We walk by faith, not by sight.\"",
     "to": "c2",
     "say": "They say it at the very same time, the same verse, the same words. Then both fall quiet, amazed.",
     "faith": 3
    },
    {
     "label": "\"Then which of us is going to lead?\"",
     "to": "c2",
     "say": "\"The mule,\" says James solemnly. And arm in arm, behind Gideon, they walk to Mercy Creek.",
     "wisdom": 2,
     "love": 1
    }
   ],
   "sound": "cane",
   "extra": []
  },
  "c2": {
   "kind": "story",
   "title": "Chapter 2: Mercy Creek",
   "art": "town",
   "text": "Mercy Creek smells of bread, pine boards and horses. Three weeks go by. Sara opens her school, and James finds a great many reasons to mend its door.\n\nIt is Saturday. You have time to visit the town. Choose a place, or walk to supper when you are ready.",
   "choices": [
    {
     "label": "Visit a place in town",
     "to": "c2_visit",
     "say": "",
     "skip_empty": true
    },
    {
     "label": "Go to the general store",
     "to": "store1",
     "say": ""
    },
    {
     "label": "Walk to supper together",
     "to": "supper",
     "say": ""
    }
   ],
   "sound": "town",
   "extra": []
  },
  "c2_visit": {
   "kind": "story",
   "title": "A Place in Town",
   "art": "town",
   "text": "Choose a place in Mercy Creek.",
   "choices": [
    {
     "label": "Visit the chapel",
     "to": "t_chapel",
     "say": "",
     "once": true
    },
    {
     "label": "Visit James's harness shop",
     "to": "t_shop",
     "say": "",
     "once": true
    },
    {
     "label": "Visit Sara's school",
     "to": "t_school",
     "say": "",
     "once": true
    },
    {
     "label": "Visit the widow Abigail, who is ill",
     "to": "t_widow",
     "say": "",
     "once": true
    },
    {
     "label": "Go back to the town square",
     "to": "c2",
     "say": "",
     "leave": true
    }
   ],
   "sound": "town",
   "extra": []
  },
  "t_chapel": {
   "kind": "story",
   "title": "The Chapel",
   "art": "chapel",
   "text": "The chapel is cool and quiet. James shows Sara the doorpost, where his father carved words deep enough for a blind son to read.\n\nSara's fingers find the letters. \"I will bring the blind by a way that they knew not,\" she reads. \"Isaiah forty-two, sixteen.\"\n\n\"He carved it the week I lost my sight,\" James says. \"I was angry at God then. It took me a year to touch it.\"",
   "choices": [
    {
     "label": "Kneel and pray together",
     "to": "c2",
     "say": "They kneel side by side. The silence is full, like a held breath.",
     "faith": 2,
     "grace": 3
    },
    {
     "label": "\"Tell me about your father.\"",
     "to": "c2",
     "say": "James talks for an hour. He has never told anyone so much.",
     "love": 2
    },
    {
     "label": "Trace the carving again, slowly",
     "to": "c2",
     "say": "Below the verse Sara feels three tiny dots, like braille. How curious. She will remember them.",
     "wisdom": 2,
     "flag": "dots"
    }
   ],
   "sound": "bell",
   "extra": []
  },
  "t_shop": {
   "kind": "story",
   "title": "The Harness Shop",
   "art": "town",
   "text": "Leather, beeswax and oil. Every tool hangs on its own nail, and James knows each one.\n\n\"Hold out your hand,\" he says. He gives Sara a new cane, hickory, with a leather grip. He has measured it to the sound of her step.",
   "choices": [
    {
     "label": "\"Teach me how to fight with it.\"",
     "to": "c2",
     "say": "They practice all afternoon. Sara knocks James's hat off twice.",
     "courage": 2,
     "xp": 6
    },
    {
     "label": "\"No one ever made me anything before.\"",
     "to": "c2",
     "say": "James is glad she cannot see how red his face is. Then he remembers that he can't either.",
     "love": 2
    },
    {
     "label": "Help him finish the day's orders",
     "to": "c2",
     "say": "Four quick hands make light work. The livery man pays three dollars.",
     "wisdom": 1,
     "money": 3
    }
   ],
   "sound": null,
   "extra": []
  },
  "t_school": {
   "kind": "story",
   "title": "Sara's School",
   "art": "town",
   "text": "Eleven children, one stove, and a great deal of noise. Sara teaches them all, and knows each child by their footsteps.\n\nToday a new boy says, \"How can you teach us if you can't see?\"",
   "choices": [
    {
     "label": "\"Come and find out. What is nine times seven?\"",
     "to": "c2",
     "say": "He says sixty-four. By Friday he says sixty-three, and is proud of it.",
     "wisdom": 2
    },
    {
     "label": "Teach them all to cross the room with eyes shut",
     "to": "c2",
     "say": "There are bumps and giggles. Then the boy says, \"You're very brave, Miss Sara.\"",
     "courage": 2
    },
    {
     "label": "Teach them a song",
     "to": "c2",
     "say": "She teaches them \"Blessed Assurance.\" Fanny Crosby wrote the words only last year, and Fanny Crosby is blind too.",
     "faith": 1,
     "love": 1,
     "item": "hymn"
    }
   ],
   "sound": "bell",
   "extra": []
  },
  "t_widow": {
   "kind": "story",
   "title": "Abigail's Cabin",
   "art": "town",
   "text": "Old Abigail has a fever. Her cabin is cold, and the wood box is empty.\n\n\"You two shouldn't trouble yourselves,\" she says.",
   "choices": [
    {
     "label": "Chop wood and build up the fire",
     "to": "c2",
     "say": "James splits the logs by feel. Soon the stove is roaring.",
     "courage": 1,
     "love": 1,
     "item": "cake"
    },
    {
     "label": "Sit and read the Psalms aloud",
     "to": "c2",
     "say": "Sara's fingers move over the page. \"God is our refuge and strength, a very present help in trouble.\" Abigail sleeps at last.",
     "faith": 2,
     "item": "bandage"
    },
    {
     "label": "Give her two dollars for medicine",
     "to": "c2",
     "say": "\"The Lord loveth a cheerful giver,\" says Abigail, and gives you a honey cake she was saving.",
     "cost": 2,
     "love": 2,
     "faith": 1,
     "item": "cake"
    }
   ],
   "sound": null,
   "extra": []
  },
  "store1": {
   "kind": "story",
   "title": "The General Store",
   "art": "town",
   "text": "\"Morning, Miss Sara. Morning, James,\" says Mister Ortega, the storekeeper. \"What will it be?\"",
   "choices": [
    {
     "label": "Buy a bandage for 2 dollars",
     "to": "store1",
     "say": "He puts a bandage in your hand.",
     "cost": 2,
     "item": "bandage"
    },
    {
     "label": "Buy a honey cake for 3 dollars",
     "to": "store1",
     "say": "The honey cake is still warm.",
     "cost": 3,
     "item": "cake"
    },
    {
     "label": "Go to the counter by the door, for hymn pages and the way out",
     "to": "store1b",
     "say": ""
    }
   ],
   "sound": "door",
   "extra": []
  },
  "store1b": {
   "kind": "story",
   "title": "The General Store",
   "art": "town",
   "text": "\"Morning, Miss Sara. Morning, James,\" says Mister Ortega, the storekeeper. \"What will it be?\"",
   "choices": [
    {
     "label": "Buy a hymn page for 2 dollars",
     "to": "store1b",
     "say": "He adds a fresh hymn page to your bag.",
     "cost": 2,
     "item": "hymn"
    },
    {
     "label": "Go back to the bandages and honey cakes",
     "to": "store1",
     "say": ""
    },
    {
     "label": "Leave the store",
     "to": "c2",
     "say": ""
    }
   ],
   "sound": null,
   "extra": []
  },
  "store2": {
   "kind": "story",
   "title": "The General Store",
   "art": "town",
   "text": "\"Morning, Miss Sara. Morning, James,\" says Mister Ortega, the storekeeper. \"What will it be?\"",
   "choices": [
    {
     "label": "Buy a bandage for 2 dollars",
     "to": "store2",
     "say": "He puts a bandage in your hand.",
     "cost": 2,
     "item": "bandage"
    },
    {
     "label": "Buy a honey cake for 3 dollars",
     "to": "store2",
     "say": "The honey cake is still warm.",
     "cost": 3,
     "item": "cake"
    },
    {
     "label": "Go to the counter by the door, for hymn pages and the way out",
     "to": "store2b",
     "say": ""
    }
   ],
   "sound": "door",
   "extra": []
  },
  "store2b": {
   "kind": "story",
   "title": "The General Store",
   "art": "town",
   "text": "\"Morning, Miss Sara. Morning, James,\" says Mister Ortega, the storekeeper. \"What will it be?\"",
   "choices": [
    {
     "label": "Buy a hymn page for 2 dollars",
     "to": "store2b",
     "say": "He adds a fresh hymn page to your bag.",
     "cost": 2,
     "item": "hymn"
    },
    {
     "label": "Go back to the bandages and honey cakes",
     "to": "store2",
     "say": ""
    },
    {
     "label": "Leave the store",
     "to": "c4",
     "say": ""
    }
   ],
   "sound": null,
   "extra": []
  },
  "supper": {
   "kind": "story",
   "title": "Eleven Years",
   "art": "home",
   "text": "Supper is stew and corn bread at the boarding house. Afterward they sit on the porch, and the crickets sing.\n\n\"Sara,\" says James, \"I ought to tell you something. I am thirty-five. You are twenty-four. That's eleven years between us. Folks will talk.\"\n\nShe can hear him turning his hat around and around in his hands.",
   "choices": [
    {
     "label": "\"Let them talk. I like the sound of your voice better.\"",
     "to": "livery",
     "say": "The hat stops turning. \"Well,\" says James. \"Well, then.\"",
     "love": 3
    },
    {
     "label": "\"God's time isn't our time. He brought us to the same road on the same day.\"",
     "to": "livery",
     "say": "\"So He did,\" James says softly.",
     "faith": 3
    },
    {
     "label": "\"I am a grown woman, and I know my own mind.\"",
     "to": "livery",
     "say": "James laughs. \"I do believe that is what I like best about you.\"",
     "courage": 2,
     "wisdom": 1
    }
   ],
   "sound": "crickets",
   "extra": []
  },
  "livery": {
   "kind": "story",
   "title": "Trouble at the Stable",
   "art": "night",
   "text": "A squeaking boot. A match being struck. Gideon brays in the stable across the street.\n\n\"Where is it, blind man?\" says a rough voice. \"Your pa's Bible. Silas Crow wants it. There's a paper hid in it that says who owns the spring.\"\n\nIt is Buck Tanner of the Crow gang, and he has put out every lantern. He thinks that will help him.",
   "choices": [
    {
     "label": "\"Thank you for the dark,\" says Sara. \"We are used to it.\"",
     "to": "b_buck",
     "say": "Buck hears two voices and cannot find either one.",
     "courage": 2
    },
    {
     "label": "Take each other's hands and pray",
     "to": "b_buck",
     "say": "\"Though I walk through the valley of the shadow of death, I will fear no evil.\"",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "Listen for that squeaking boot",
     "to": "b_buck",
     "say": "Squeak. Left. Squeak. Closer. He may as well be wearing a bell.",
     "wisdom": 2
    }
   ],
   "sound": "steps",
   "extra": []
  },
  "b_buck": {
   "kind": "battle",
   "title": "Battle: Buck Tanner",
   "art": "night",
   "text": "Buck Tanner stamps through the straw. Now Sara and James fight side by side.",
   "foe": "buck",
   "party": [
    "Sara",
    "James"
   ],
   "win": "c3",
   "won": "Buck trips over Gideon, lands in the water trough, and runs all the way out of town.",
   "peace": "Buck sits down hard on a hay bale. \"My ma used to talk like you do,\" he says. He leaves town, and takes nothing with him.",
   "sound": "hooves"
  },
  "c3": {
   "kind": "story",
   "title": "Chapter 3: The Box Social",
   "art": "chapel",
   "text": "On the Fourth of July, Mercy Creek holds a box social. Each lady packs a supper in a box, and the gentlemen bid on them without knowing whose is whose.\n\nJames cannot see the ribbons. But he knows that Sara's box will have rosemary bread, and he has a very good nose.\n\nHe wins it for every cent he has. The fiddles begin.",
   "choices": [
    {
     "label": "Dance together",
     "to": "dance",
     "say": "They count the steps aloud, and step on only a few toes. Round and round they go, and nobody leads.",
     "love": 3
    },
    {
     "label": "Sing together for the town",
     "to": "dance",
     "say": "They sing \"Amazing Grace.\" By the last verse, hard men are wiping their eyes.",
     "faith": 3,
     "grace": 2
    },
    {
     "label": "Share the supper under the cottonwood",
     "to": "dance",
     "say": "They eat rosemary bread and talk about what they are afraid of. It is easier in good company.",
     "wisdom": 1,
     "love": 2
    }
   ],
   "sound": "fiddle",
   "extra": []
  },
  "dance": {
   "kind": "story",
   "title": "Smoke",
   "art": "fire",
   "text": "Sara lifts her head. \"James. Do you smell that?\"\n\n\"Smoke,\" he says. \"It's the school.\"\n\nCopper bells jingle near the burning schoolhouse. It is Copper Kate of the Crow gang. And from inside, small and scared, comes Molly's voice.",
   "choices": [
    {
     "label": "Go in together for Molly",
     "to": "molly",
     "say": "Smoke blinds people who can see. Sara and James drop low, and count the desks by touch.",
     "courage": 3,
     "flag": "saved_molly"
    },
    {
     "label": "Ring the chapel bell for help",
     "to": "molly",
     "say": "James hauls on the rope. The whole town comes with buckets, and strong arms lift Molly out of the window.",
     "wisdom": 3
    },
    {
     "label": "Call to Molly, and guide her out by voice",
     "to": "molly",
     "say": "\"Follow my song, Molly!\" Sara sings, steady and clear, and Molly crawls to the sound.",
     "love": 2,
     "faith": 1
    }
   ],
   "sound": "fire",
   "extra": []
  },
  "molly": {
   "kind": "story",
   "title": "Copper Bells",
   "art": "fire",
   "text": "Molly is safe. But the copper bells jingle again, close now.\n\n\"Pretty brave,\" says Kate. \"It won't help you. I have the chapel Bible in my saddlebag. Out of my way.\"",
   "choices": [
    {
     "label": "\"You could have hurt a child!\"",
     "to": "b_kate",
     "say": "The bells go still. \"I didn't know there was anybody inside,\" says Kate.",
     "courage": 2
    },
    {
     "label": "\"Whatever they promised you, it isn't worth this.\"",
     "to": "b_kate",
     "say": "Kate's breath catches, only for a moment.",
     "love": 2
    },
    {
     "label": "Say a prayer for Kate, out loud",
     "to": "b_kate",
     "say": "No one has prayed for Kate in twenty years. It makes her furious, which is a kind of beginning.",
     "faith": 2
    }
   ],
   "sound": null,
   "extra": []
  },
  "b_kate": {
   "kind": "battle",
   "title": "Battle: Copper Kate",
   "art": "fire",
   "text": "Kate's bells circle you, quick as a bird.",
   "foe": "kate",
   "party": [
    "Sara",
    "James"
   ],
   "win": "bible",
   "won": "Sara hooks the saddlebag with her cane. Kate curses and rides off without it.",
   "peace": "Kate throws down the saddlebag. \"Take it,\" she says, crying. \"I'm through with Silas Crow.\" She rides away east, toward a sister she has not seen in years.",
   "sound": "hooves"
  },
  "bible": {
   "kind": "story",
   "title": "What Fingers Found",
   "art": "chapel",
   "text": "By lamplight that neither of them needs, they open the Bible of the first James Michael. Sheriffs and outlaws have both looked through it. No one ever found a thing.\n\nBut they looked with their eyes.\n\nSara runs a finger down the margin of Isaiah. \"James! There are dots here. Pinpricks. It's braille!\"\n\nTogether they read it. \"My son. The deed to the spring is in the old Bethel mine. Follow the living water. I gave the spring to the whole town, for ever. Love, Father.\"",
   "choices": [
    {
     "label": "Give thanks to God",
     "to": "c4",
     "say": "\"I will make darkness light before them, and crooked things straight,\" James reads, and his voice shakes.",
     "faith": 3,
     "grace": 3
    },
    {
     "label": "Hold James while he weeps",
     "to": "c4",
     "say": "He thought his father's last word to him was lost. She holds him until the lamp burns out.",
     "love": 3
    },
    {
     "label": "Make a careful plan",
     "to": "c4",
     "say": "Rope. Food. Two canes and a mule. They make a list, and make it again.",
     "wisdom": 3,
     "item": "bandage"
    }
   ],
   "sound": "page",
   "extra": [
    [
     "dots",
     "\"Dots like the ones on the doorpost!\" Sara says. \"He was telling you to look for braille.\""
    ]
   ]
  },
  "c4": {
   "kind": "story",
   "title": "Chapter 4: Into the Dark",
   "art": "town",
   "text": "Silas Crow sends word to the town. Give up the spring in three days, or he will take it.\n\nThe Bethel mine is a day's walk into the hills. The sheriff shakes his head. \"It's black as pitch in there. No man can find his way.\"\n\nSara smiles. \"Then send a woman, and a blind man to help her.\"",
   "choices": [
    {
     "label": "Go to the general store first",
     "to": "store2",
     "say": ""
    },
    {
     "label": "Set out on the trail",
     "to": "camp",
     "say": ""
    },
    {
     "label": "Pray at the chapel before you go",
     "to": "camp",
     "say": "James rests his hand on his father's carving. \"I will bring the blind by a way that they knew not.\" Then they set out.",
     "faith": 1,
     "grace": 2
    }
   ],
   "sound": "town",
   "extra": []
  },
  "camp": {
   "kind": "story",
   "title": "Under the Stars",
   "art": "camp",
   "text": "They camp by a stream, with old Abigail along as chaperone. She is feeling much better, and is soon snoring.\n\nThe fire pops. James says, \"Tell me what stars are like. I remember them, but I want to know what you think.\"\n\nSara has been blind since she was born. She considers it.",
   "choices": [
    {
     "label": "\"Like hymns sung far away. You can't touch them, but you know they're true.\"",
     "to": "camp2",
     "say": "James thinks that he will never hear the word star again without hearing her.",
     "faith": 2,
     "love": 1
    },
    {
     "label": "\"I think they are like hearing your step on the porch.\"",
     "to": "camp2",
     "say": "For once, James Michael the Second cannot say anything at all.",
     "love": 3
    },
    {
     "label": "\"I don't need to know. I have the crickets, and the fire, and you.\"",
     "to": "camp2",
     "say": "\"You are the most contented person I ever met,\" James says.",
     "wisdom": 2,
     "love": 1
    }
   ],
   "sound": "crickets",
   "extra": []
  },
  "camp2": {
   "kind": "story",
   "title": "A Hand in the Dark",
   "art": "camp",
   "text": "\"Sara, are you afraid of tomorrow?\" James asks.\n\n\"Yes,\" she says. \"Are you?\"\n\n\"Terribly.\"\n\nTheir hands find each other, as easily as if they could see.",
   "choices": [
    {
     "label": "Kiss her hand",
     "to": "mine",
     "say": "He kisses her hand, as light as a moth. Abigail snores very loudly. She is wide awake, and delighted.",
     "love": 3
    },
    {
     "label": "Pray together for courage",
     "to": "mine",
     "say": "\"Be strong and of a good courage,\" they pray, \"for the Lord thy God is with thee whithersoever thou goest.\"",
     "faith": 2,
     "courage": 1,
     "grace": 3
    },
    {
     "label": "Rest, and take the first watch",
     "to": "mine",
     "say": "He listens all night so that she can sleep.",
     "courage": 1,
     "heal": 20
    }
   ],
   "sound": "fire",
   "extra": []
  },
  "mine": {
   "kind": "story",
   "title": "The Bethel Mine",
   "art": "mine",
   "text": "Cold air breathes out of the hillside. Inside, every sound has an edge to it.\n\n\"Follow the living water,\" says Sara. \"Living water is water that runs. Not water that drips.\"\n\nThis is a maze to find your way through by listening. Good headphones help, but the words tell you everything too. At each turn, go toward the running water.",
   "choices": [
    {
     "label": "Go in",
     "to": "cave",
     "say": ""
    },
    {
     "label": "Pray, and then go in",
     "to": "cave",
     "say": "\"Thy word is a lamp unto my feet,\" Sara prays, \"and a light unto my path.\"",
     "faith": 1,
     "grace": 2
    },
    {
     "label": "Listen at the entrance, and then go in",
     "to": "cave",
     "say": "Far inside, water runs over stone. Sara smiles. \"There it is.\"",
     "wisdom": 1
    }
   ],
   "sound": "drip",
   "extra": []
  },
  "cave": {
   "kind": "cave",
   "title": "The Maze in the Dark",
   "art": "mine",
   "steps": 5,
   "win": "found",
   "text": "",
   "sound": null
  },
  "found": {
   "kind": "story",
   "title": "The Deed",
   "art": "mine",
   "text": "Sara's cane rings against iron. A box! Inside is a paper sealed with wax, dry as the day it was hidden.\n\nThen a voice, hardly more than a breath. \"Much obliged. I'd never have found it myself.\"\n\nIt is Whisper Pike. He followed the tap of your canes. His lantern hisses in his hand.",
   "choices": [
    {
     "label": "Knock the lantern out of his hand",
     "to": "b_pike",
     "say": "Crash! Now it is dark, and now it is fair.",
     "courage": 3
    },
    {
     "label": "\"Blow out your light, Lord, or his?\" James prays.",
     "to": "b_pike",
     "say": "A cold wind rushes through the mine, and the lantern goes out. James grins. \"Thank you.\"",
     "faith": 3
    },
    {
     "label": "Throw a pebble to fool him",
     "to": "b_pike",
     "say": "Clatter! Pike spins toward the sound, and drops his lantern in the water.",
     "wisdom": 3
    }
   ],
   "sound": "steps",
   "extra": []
  },
  "b_pike": {
   "kind": "battle",
   "title": "Battle: Whisper Pike",
   "art": "mine",
   "text": "In perfect darkness, Pike's breathing turns left, then right.",
   "foe": "pike",
   "party": [
    "Sara",
    "James"
   ],
   "win": "c5",
   "won": "Pike runs the wrong way and falls into a mud hole. You send the sheriff to fetch him.",
   "peace": "\"I'm scared of the dark,\" Pike whispers at last. \"Always have been.\" So Sara takes his hand, and leads him out to the daylight. He gives himself up.",
   "sound": "drip"
  },
  "c5": {
   "kind": "story",
   "title": "Chapter 5: Crow at the Chapel",
   "art": "chapel",
   "text": "You come home with the deed, and find the streets silent.\n\nSilas Crow has not waited three days. He has locked the whole town inside the chapel. He sits in the front pew, with his watch ticking, and he wants the deed to the spring.\n\n\"Seventy people in there,\" says James quietly. \"What do we do?\"",
   "choices": [
    {
     "label": "Put out every lamp, and go in by the dark",
     "to": "stand",
     "say": "James knows that chapel by heart. One by one, through the window, his long staff tips the lamps out.",
     "wisdom": 3,
     "flag": "dark"
    },
    {
     "label": "Ring the bell, to show that God's house is not afraid",
     "to": "stand",
     "say": "The bell rolls out over the valley. Inside, seventy people begin to pray.",
     "faith": 3,
     "grace": 4
    },
    {
     "label": "Walk in by the front door, arm in arm",
     "to": "stand",
     "say": "The doors swing wide. Two canes tap up the aisle, and nobody breathes.",
     "courage": 3
    }
   ],
   "sound": "bell",
   "extra": [
    [
     "peace_eli",
     "A spur rattles softly behind you. It is Eli, the boy from the stagecoach. \"You were kind to me,\" he whispers. \"I unlatched the back door, and I'm on your side.\" He gives you a bandage and a honey cake."
    ],
    [
     "peace_kate",
     "A letter is waiting on the step, with a copper bell tied to it. \"Silas leans to his left,\" Kate has written. \"And thank you for the prayer.\""
    ]
   ],
   "gifts": [
    [
     "peace_eli",
     [
      "bandage",
      "cake"
     ]
    ],
    [
     "peace_kate",
     [
      "hymn"
     ]
    ]
   ]
  },
  "stand": {
   "kind": "story",
   "title": "Face to Face",
   "art": "chapel",
   "text": "\"So,\" says Silas Crow. \"The blind leading the blind. Give me that deed.\"\n\nHis watch ticks. A pistol clicks. Somewhere in the pews Molly sobs once.\n\n\"Mister Crow,\" says Sara, \"you have eyes, and you have never seen a thing worth having.\"",
   "choices": [
    {
     "label": "\"Be not overcome of evil, but overcome evil with good.\"",
     "to": "b_silas",
     "say": "James's voice fills the house his father built.",
     "faith": 3
    },
    {
     "label": "\"These are our people, and you will not harm them.\"",
     "to": "b_silas",
     "say": "Boots scrape. All over the chapel, people are standing up.",
     "courage": 3
    },
    {
     "label": "\"It isn't too late for you, Silas.\"",
     "to": "b_silas",
     "say": "The ticking seems very loud. \"It was too late years ago,\" he says.",
     "love": 3
    }
   ],
   "sound": "tick",
   "extra": []
  },
  "b_silas": {
   "kind": "battle",
   "title": "Battle: Silas Crow",
   "art": "chapel",
   "text": "Silas Crow comes down the aisle. This is the fight for Mercy Creek.",
   "foe": "silas",
   "party": [
    "Sara",
    "James"
   ],
   "win": "justice",
   "won": "Sara's cane sweeps his feet, and James's rope drops around his shoulders. Silas Crow is down!",
   "peace": "The pistol lowers. The watch ticks, and ticks. \"I'm so tired,\" says Silas Crow, and sits down on the altar step like an old, old man.",
   "sound": "tick"
  },
  "justice": {
   "kind": "story",
   "title": "What Is Right",
   "art": "chapel",
   "text": "The marshal's horses are coming up the street. Silas Crow kneels on the chapel floor.\n\n\"Well?\" he growls. \"Say what you think of me.\"",
   "choices": [
    {
     "label": "\"I forgive you.\"",
     "to": "peace",
     "say": "Silas says nothing. But as they lead him out, he leaves his watch on the altar, for the poor.",
     "love": 3,
     "flag": "forgave"
    },
    {
     "label": "\"You must answer for what you did. And we will pray for you.\"",
     "to": "peace",
     "say": "\"Nobody ever has,\" says Silas. \"We will,\" says James. And they do, every night.",
     "faith": 2,
     "wisdom": 1
    },
    {
     "label": "\"You will never frighten this town again.\"",
     "to": "peace",
     "say": "A cheer goes up that shakes the roof James mended.",
     "courage": 3
    }
   ],
   "sound": "bell",
   "extra": []
  },
  "peace": {
   "kind": "story",
   "title": "Free Water",
   "art": "town",
   "text": "The deed is read aloud on the chapel steps. The spring belongs to everyone in Mercy Creek, for ever.\n\nThere is cheering, and pie. And in the middle of it, James Michael the Second has gone quiet, and is turning his hat around and around in his hands.\n\nSara knows that sound very well.",
   "choices": [
    {
     "label": "Go with him to the spring",
     "to": "propose",
     "say": ""
    },
    {
     "label": "Take his arm and lead the way",
     "to": "propose",
     "say": "\"Come along, James,\" Sara says, and takes his arm. The hat stops turning.",
     "courage": 1
    },
    {
     "label": "Wait, and let him find the words",
     "to": "propose",
     "say": "Sara waits. At last James says, \"Will you walk with me to the spring?\"",
     "wisdom": 1
    }
   ],
   "sound": "fiddle",
   "extra": []
  },
  "propose": {
   "kind": "story",
   "title": "Chapter 6: A Threefold Cord",
   "art": "sunrise",
   "text": "The spring laughs over its stones. The sun is warm on their faces, and the air smells of sage.\n\n\"Sara,\" James begins, and stops.\n\n\"James,\" Sara begins, and stops too.\n\nWho will ask?",
   "choices": [
    {
     "label": "James kneels and asks",
     "to": "wedding",
     "say": "\"Sara Whitfield, I have never seen your face, and I would know you anywhere. Will you marry me?\" \"Yes,\" she says. \"Oh, yes!\"",
     "love": 3,
     "flag": "james_asked"
    },
    {
     "label": "Sara takes his face in her hands and asks",
     "to": "wedding",
     "say": "\"James Michael, will you marry me, before you wear out that hat?\" He throws the hat in the spring. \"Yes!\"",
     "courage": 2,
     "love": 2,
     "flag": "sara_asked"
    },
    {
     "label": "They both ask at the same time",
     "to": "wedding",
     "say": "\"Will you marry me?\" they say, together, just like the day they met. And they laugh until they cry.",
     "love": 3,
     "faith": 1
    }
   ],
   "sound": "water",
   "extra": []
  },
  "wedding": {
   "kind": "story",
   "title": "The Wedding Day",
   "art": "wedding",
   "text": "It is September, and the chapel is full to the doors. Molly scatters flowers with bells on their ribbons, so that the bride can hear the way. Gideon the mule wears a hat.\n\nSara walks up the aisle, and James knows every step of it by heart.\n\n\"Two are better than one,\" the preacher reads, \"and a threefold cord is not quickly broken.\" He smiles. \"That is the two of you, and the Lord.\"\n\nWhat will they promise?",
   "choices": [
    {
     "label": "\"I will listen to you all my life.\"",
     "to": "married",
     "say": "\"To your voice, and your silence, and your step on the porch,\" they promise.",
     "wisdom": 2,
     "love": 2
    },
    {
     "label": "\"I will trust God with you, in every dark place.\"",
     "to": "married",
     "say": "\"For we have been in the dark before,\" they promise, \"and He was there.\"",
     "faith": 3
    },
    {
     "label": "\"I will stand beside you against anything.\"",
     "to": "married",
     "say": "\"Outlaws included,\" adds Sara, and the whole church laughs.",
     "courage": 3
    }
   ],
   "sound": "wedding",
   "extra": [],
   "music": true,
   "flag": "married"
  },
  "married": {
   "kind": "story",
   "title": "Mister and Missus Michael",
   "art": "wedding",
   "text": "\"I now pronounce you man and wife!\"\n\nThey kiss, the bells ring, and somebody lets go of the mule.\n\nSara Whitfield is now Sara Michael. She and James build a little house beside the spring, with a rope rail from the door to the school, and another to the harness shop. At the gate, where the two ropes meet, they hang a bell.",
   "choices": [
    {
     "label": "Begin your life together",
     "to": "c7",
     "say": "",
     "heal": 50,
     "grace": 5
    },
    {
     "label": "Ring the bell at the gate together",
     "to": "c7",
     "say": "The bell rings out over Mercy Creek. It is a sound they will love all their lives.",
     "love": 1,
     "heal": 50,
     "grace": 5
    },
    {
     "label": "Thank God for bringing you together",
     "to": "c7",
     "say": "\"I will bring the blind by a way that they knew not,\" James says softly. \"And He did.\"",
     "faith": 1,
     "heal": 50,
     "grace": 5
    }
   ],
   "sound": "wedding",
   "extra": []
  },
  "c7": {
   "kind": "story",
   "title": "Chapter 7: Tanya and James",
   "art": "home",
   "text": "In the spring of 1876, on a night of soft rain, a baby girl is born. James holds her, and touches her tiny face with one careful finger.\n\n\"Tanya,\" says Sara. \"Her name is Tanya.\"\n\nShe has a very loud voice. Everyone agrees she gets it from both sides.\n\nWhat is the first thing you give your daughter?",
   "choices": [
    {
     "label": "A song",
     "to": "baby2",
     "say": "Sara sings \"Amazing Grace\" until the crying stops. It is the first tune Tanya ever hums.",
     "love": 2
    },
    {
     "label": "A blessing",
     "to": "baby2",
     "say": "\"Lo, children are an heritage of the Lord,\" says James, with his hand on her head.",
     "faith": 2
    },
    {
     "label": "A tiny leather rattle, made by hand",
     "to": "baby2",
     "say": "James has been working on it for nine months. It jingles with one small copper bell.",
     "wisdom": 2
    }
   ],
   "sound": "baby",
   "extra": [],
   "music": true,
   "flag": "tanya"
  },
  "baby2": {
   "kind": "story",
   "title": "A Boy Named James",
   "art": "home",
   "text": "Three winters later, in 1879, the second baby comes in the middle of a snowstorm. It is a boy.\n\n\"There has to be a James,\" says Sara. \"There was a first, and there is a second.\"\n\n\"James Michael the Third,\" says his father, trying it out. Little James sneezes. Three-year-old Tanya pats him all over, to learn what he looks like, just as her parents do.\n\nBoth children can see. How will you raise them?",
   "choices": [
    {
     "label": "Teach them to listen",
     "to": "storm",
     "say": "They learn birds by their songs, and people by their hearts.",
     "wisdom": 3
    },
    {
     "label": "Teach them to be kind and brave",
     "to": "storm",
     "say": "When Tanya is seven she stops a bully with one look. Little James shares his lunch with him.",
     "courage": 2,
     "love": 2
    },
    {
     "label": "Teach them to pray",
     "to": "storm",
     "say": "Every night there are four voices, and the smallest one always blesses the mule.",
     "faith": 3
    }
   ],
   "sound": "baby",
   "extra": [],
   "flag": "james3"
  },
  "storm": {
   "kind": "story",
   "title": "The Last Outlaw",
   "art": "storm",
   "text": "It is 1884. Tanya is eight and little James is five. Thunder walks up and down the valley.\n\nThe gate bell rings. Nobody visits on a night like this.\n\n\"James Michael!\" a man roars above the rain. \"I'm Amos Crow! My brother Silas died in prison. Come out and answer for it!\"\n\nLittle James takes hold of his father's hand. \"Papa, I'm scared.\"",
   "choices": [
    {
     "label": "\"So am I. And God is bigger than both of us.\"",
     "to": "family",
     "say": "\"My grace is sufficient for thee,\" James tells his son, \"for my strength is made perfect in weakness.\"",
     "faith": 3,
     "grace": 4
    },
    {
     "label": "\"Tanya, be our eyes. Tell us what you see.\"",
     "to": "family",
     "say": "\"One man, Mama. By the gate. He's all alone,\" says Tanya. \"He looks so sad.\"",
     "wisdom": 3
    },
    {
     "label": "\"Stay behind Mama and me.\"",
     "to": "family",
     "say": "Sara takes down her hickory cane. James takes down his staff. They have not forgotten a thing.",
     "courage": 3
    }
   ],
   "sound": "thunder",
   "extra": []
  },
  "family": {
   "kind": "story",
   "title": "The Four of You",
   "art": "storm",
   "text": "Sara and James step out on the porch. Behind them, two small voices begin to pray, and they do not stop.\n\nRain is loud, but it draws the shape of everything it falls on. The roof. The gate. The hat of Amos Crow.",
   "choices": [
    {
     "label": "Stand together",
     "to": "b_amos",
     "say": ""
    },
    {
     "label": "Tell Amos you are sorry about his brother",
     "to": "b_amos",
     "say": "\"We prayed for Silas every night,\" Sara calls. The boots stop in the mud.",
     "love": 3
    },
    {
     "label": "Listen to the rain, and find where he stands",
     "to": "b_amos",
     "say": "The rain drums on a hat brim. \"By the gate,\" James whispers. \"Alone.\"",
     "wisdom": 2
    }
   ],
   "sound": "thunder",
   "extra": [
    [
     "forgave",
     "James remembers the watch that Silas left on the altar, on the day he was forgiven."
    ]
   ],
   "heal": 40
  },
  "b_amos": {
   "kind": "battle",
   "title": "Battle: Amos Crow",
   "art": "storm",
   "text": "Amos Crow comes through the gate. The bell swings wildly behind him.",
   "foe": "amos",
   "party": [
    "Sara",
    "James"
   ],
   "win": "morning",
   "won": "Amos slips in the mud, and cannot rise. James holds out a hand, and pulls him up. \"Come in out of the rain,\" he says.",
   "peace": "Amos Crow drops his pistol in the mud, and weeps. \"He was all the family I had.\" James holds out a hand. \"Come in out of the rain,\" he says.",
   "sound": "thunder"
  },
  "morning": {
   "kind": "story",
   "title": "Morning",
   "art": "sunrise",
   "text": "Amos Crow eats four bowls of soup. James reads to him until dawn. Nobody locks the door.\n\nIn the morning the storm is gone. Amos goes off to find the marshal, and an honest life. At the gate he stops, and gently rings the bell.\n\nTanya and little James race out to the spring. Sara leans on James's shoulder and listens to them laugh.\n\n\"What shall we call our story,\" she asks, \"if anyone ever tells it?\"",
   "choices": [
    {
     "label": "\"By Faith, Not by Sight.\"",
     "to": "end",
     "say": ""
    },
    {
     "label": "\"A Threefold Cord.\"",
     "to": "end",
     "say": "\"That is a good name,\" says James. \"But I know a better one. By Faith, Not by Sight.\""
    },
    {
     "label": "\"The Bell at the Gate.\"",
     "to": "end",
     "say": "\"I like that,\" says James. \"But let us call it what we have always walked by. By Faith, Not by Sight.\""
    }
   ],
   "sound": "birds",
   "extra": [],
   "music": true
  },
  "end": {
   "kind": "story",
   "title": "The End: 1899",
   "art": "sunrise",
   "text": "The century is almost over. The gate bell rings all day long now, because everyone in Mercy Creek is always coming by.\n\nTanya is twenty-three. She teaches in her mother's school, and she still has a very loud voice. James Michael the Third is twenty. He sings in the chapel his grandfather built, and makes the finest saddles in Colorado.\n\n{ending}\n\nAnd on the porch, every evening, Sara and James sit side by side with eleven years between them, and nothing between them at all.\n\n\"And now abideth faith, hope, charity, these three; but the greatest of these is charity.\"\n\nThank you for playing By Faith, Not by Sight.",
   "choices": [],
   "sound": "wedding",
   "extra": [],
   "music": true,
   "ending": true
  }
 },
 "FOES": {
  "eli": {
   "name": "Eli",
   "strength": 20,
   "anger": 12,
   "hit": 4,
   "xp": 10,
   "money": 2,
   "about": "a frightened outlaw, hardly seventeen. His spurs rattle because his knees do."
  },
  "buck": {
   "name": "Buck Tanner",
   "strength": 46,
   "anger": 36,
   "hit": 6,
   "xp": 15,
   "money": 4,
   "about": "a big outlaw with a heavy step and a squeaking left boot."
  },
  "kate": {
   "name": "Copper Kate",
   "strength": 62,
   "anger": 50,
   "hit": 7,
   "xp": 20,
   "money": 6,
   "about": "a quick outlaw. The copper bells on her hatband give her away."
  },
  "pike": {
   "name": "Whisper Pike",
   "strength": 76,
   "anger": 64,
   "hit": 8,
   "xp": 25,
   "money": 6,
   "about": "an outlaw who never raises his voice. But he cannot see in the dark, and you do not need to."
  },
  "silas": {
   "name": "Silas Crow",
   "strength": 104,
   "anger": 92,
   "hit": 9,
   "xp": 40,
   "money": 10,
   "about": "the leader of the Crow gang. His watch ticks loudly, and his heart is hard."
  },
  "amos": {
   "name": "Amos Crow",
   "strength": 118,
   "anger": 100,
   "hit": 10,
   "xp": 50,
   "money": 0,
   "about": "the brother of Silas Crow, who has carried his hatred for ten years."
  }
 },
 "ITEMS": {
  "bandage": [
   "Bandage",
   "heals one person by 12"
  ],
  "cake": [
   "Honey cake",
   "heals everyone by 8"
  ],
  "hymn": [
   "Hymn page",
   "gives 4 grace"
  ]
 },
 "ENDINGS": {
  "faith": [
   "The Light on the Hill",
   "Because your faith burned brightest, James became the preacher of Mercy Creek. People ride fifty miles to hear a blind man speak about the light."
  ],
  "courage": [
   "The Shield of the Valley",
   "Because your courage was greatest, the outlaws never came back. Children play a game called Sara and James, and everybody wants to be the ones with the canes."
  ],
  "wisdom": [
   "The House of Listening",
   "Because your wisdom ran deepest, Sara and James opened a school for blind children. Forty of them know the way to the spring by heart."
  ],
  "love": [
   "The Open Door",
   "Because your love was greatest of all, the little house grew and grew. Nine orphans, two old outlaws and one very old mule have called it home."
  ]
 },
 "DIFFICULTY": {
  "gentle": [
   "Gentle: easy battles, enjoy the story",
   0.5
  ],
  "normal": [
   "Normal: a fair fight",
   1.0
  ],
  "brave": [
   "Brave: hard battles",
   1.4
  ]
 },
 "PICTURES": {
  "prairie": "A pale dirt road runs across a golden prairie, with sandy brown mountains behind it and a yellow sun in a blue sky. On the road stand Sara, in a long purple dress, and James, in a brown coat and a tall dark hat. Each holds a white cane.",
  "town": "Four wooden buildings with peaked roofs stand in a row, in shades of brown, under a sunny sky with mountains behind. In the street are Sara, in her purple dress, and James, in his brown coat and tall hat, each with a white cane.",
  "chapel": "A white chapel with a brown roof stands in a green field, with a golden cross on top of its steeple. Sara, in purple, and James, in his brown coat and tall hat, stand in front of the door with their white canes.",
  "night": "The town at night. A pale moon and many small stars fill a dark blue sky. The wooden buildings are only dark shapes, with yellow light glowing in their windows. Sara and James stand together in the dark street with their white canes.",
  "fire": "The schoolhouse is burning. Tall orange and yellow flames leap from its roof into a dark red sky. In front of the fire stand Sara and James, side by side, holding their white canes.",
  "camp": "A small orange campfire burns beneath a deep blue sky filled with stars, with dark mountains far behind. Sara and James stand by the fire, close together, with their white canes.",
  "mine": "The inside of the mine is almost black. Heavy wooden beams frame the tunnel, one behind another, going deeper into the hill. Sara and James are dim shapes in the middle, and their white canes are the brightest things there.",
  "wedding": "Sara and James on their wedding day. Sara wears a white dress, and James wears his brown coat and tall hat. They stand in front of the white chapel with its golden cross. The green grass all around them is dotted with pink, white, yellow and lavender flowers, and the sun is shining.",
  "home": "A little brown house stands beside a blue stream, with warm yellow light in its windows. The sky glows peach and orange with sunset. Sara, in her purple dress, and James, in his brown coat and tall hat, stand together in the yard with their white canes.",
  "storm": "A thunderstorm at night. Rain slants across a dark gray sky, and a jagged yellow bolt of lightning strikes down on the right. The little house is dark, except for its glowing yellow windows. Sara and James stand outside in the rain, side by side, with their white canes.",
  "sunrise": "The sun rises between green hills, and the sky is pink and gold. There is a little brown house on the left, and a blue stream winds through the grass on the right. In the middle, Sara, in a purple dress, and James, in a brown coat and a tall hat, stand together with their white canes."
 },
 "SOUNDS": [
  "baby",
  "bell",
  "birds",
  "cane",
  "click",
  "crickets",
  "door",
  "drip",
  "fiddle",
  "fire",
  "grace",
  "guard",
  "hit",
  "hooves",
  "hurt",
  "hymn",
  "listen",
  "miracle",
  "page",
  "peace",
  "pray",
  "right",
  "rope",
  "steps",
  "thunder",
  "tick",
  "town",
  "victory",
  "water",
  "wedding",
  "wind",
  "wrong",
  "water-left",
  "water-ahead",
  "water-right"
 ]
};
