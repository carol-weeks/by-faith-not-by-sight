// Made by make_mobile.py from bf_story.py. Copyright (C) 2026 Carol and Josh (jhdrummer3). GNU AGPL v3 or later.
"use strict";
const STORY = {
 "SCENES": {
  "start": {
   "kind": "story",
   "title": "Chapter 1: The Road to Mercy Creek",
   "art": "prairie",
   "text": "Close your eyes for a moment, and listen.\n\nWind in tall grass. A meadowlark. Far off, the creak of wheels. It is the spring of 1874, in the Colorado Territory, and two people are on the road to a little town called Mercy Creek.\n\nThey have never met. Both of them are blind, and neither has ever let that stop them.\n\nSara Whitfield is twenty-four, a teacher with a clear singing voice and a stubborn chin. She rides in the stagecoach.\n\nJames Michael the Second is thirty-five, a harness maker with strong, clever hands and a shy heart. He walks beside his mule, Gideon.\n\nThis is their story, and you will help to tell it. Whose steps will you follow first?",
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
     "to": "j0",
     "say": "",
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
   "text": "The coach rocks like a cradle with a broken rocker. Sara holds a heavy Bible in her lap, its raised letters worn smooth by her fingers. She learned to read it at the school for the blind in St. Louis. Now she is going west, to teach.\n\nAcross from her, somebody small is swinging her feet.\n\n\"I'm Molly,\" says the somebody. \"I'm six. Why are your eyes like that?\"\n\n\"They have never worked,\" says Sara cheerfully. \"So my ears do twice the chores.\"\n\nMolly thinks about that. \"Are you scared, going so far away all by yourself?\"",
   "choices": [
    {
     "label": "\"A little. That is what courage is for.\"",
     "to": "g_ears",
     "say": "\"I'm a little scared too,\" Molly whispers. She moves across to sit beside Sara. Now nobody is all by herself.",
     "courage": 2
    },
    {
     "label": "\"I am not by myself. God is a fine traveling companion.\"",
     "to": "g_ears",
     "say": "\"Does He get coach sick?\" asks Molly. \"I do.\" Sara laughs until her bonnet slips.",
     "faith": 2
    },
    {
     "label": "\"Not now that I have met you.\"",
     "to": "g_ears",
     "say": "A small, sticky hand slides into Sara's. They are friends, just like that.",
     "love": 2
    }
   ],
   "sound": "hooves",
   "extra": []
  },
  "g_ears": {
   "kind": "game",
   "title": "Molly's Guessing Game",
   "art": "prairie",
   "text": "\"Let's play my game,\" says Molly. \"I tell you what something sounds like, and you guess it. Pa never gets any.\"",
   "game": "ears",
   "win": "s2",
   "gain": "wisdom",
   "item": "cake",
   "skip": "\"Later, Molly.\" Go on with the story",
   "sound": null
  },
  "s2": {
   "kind": "story",
   "title": "The Coach Door Opens",
   "art": "prairie",
   "text": "Then Sara hears it. Hooves, coming fast. A shout. The driver hauls on the reins.\n\n\"Outlaws!\" he cries. \"It's the Crow gang!\"\n\nThe door bangs open. Spurs rattle on the step.\n\n\"Hand over your valuables!\" says a voice that cracks in the middle. He is only a boy. \"You, miss. I'll take that big book. The boss says look for a Bible.\"\n\nIt is an odd thing for an outlaw to want. Molly has hold of Sara's sleeve with both hands.",
   "choices": [
    {
     "label": "Step down with your cane. \"You may not have it.\"",
     "to": "b_eli_s",
     "say": "The boy takes one step back, before he remembers that he is supposed to be frightening.",
     "courage": 2
    },
    {
     "label": "Sing, so that Molly will not be afraid",
     "to": "b_eli_s",
     "say": "Sara sings, soft and steady. Molly's grip loosens. Even the horses stand still. \"Stop that,\" says the boy, but he does not sound as if he means it.",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "\"You sound hungry. Would you like my sandwich?\"",
     "to": "eli_talk",
     "say": "There is a very long silence. \"What kind?\" says the boy.",
     "love": 2
    }
   ],
   "sound": "door",
   "extra": []
  },
  "eli_talk": {
   "kind": "story",
   "title": "Half a Sandwich",
   "art": "prairie",
   "text": "His name is Eli. He is sixteen, nearly seventeen, and he has not eaten since yesterday. He sits down on the coach step and finishes the sandwich in four bites.\n\n\"They took me in when Pa died,\" he mumbles. \"Silas Crow says I have to earn my keep. I never robbed anybody before. I don't think I'm any good at it.\"\n\n\"You are terrible at it,\" says Sara gently. \"I am so glad.\"\n\nWhat will you tell him?",
   "choices": [
    {
     "label": "\"There is always a road back, Eli.\"",
     "to": "meet",
     "say": "He wipes his nose on his sleeve. \"Maybe,\" he says. He leaves his pistol lying in the dust, and he rides away slowly, like somebody who is thinking.",
     "faith": 2,
     "flag": "peace_eli"
    },
    {
     "label": "\"I am opening a school. There will be a seat for you.\"",
     "to": "meet",
     "say": "\"Me? In school?\" says Eli. He leaves his pistol lying in the dust. Long after he has ridden off, Sara can hear him practicing the alphabet.",
     "wisdom": 2,
     "flag": "peace_eli"
    },
    {
     "label": "Give him the other half too",
     "to": "meet",
     "say": "He holds it as if it were gold. \"Nobody ever...\" he begins, and cannot finish. He leaves his pistol lying in the dust.",
     "love": 2,
     "flag": "peace_eli"
    }
   ],
   "sound": "birds",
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
  "j0": {
   "kind": "story",
   "title": "Gideon Knows the Way",
   "art": "prairie",
   "text": "Gideon the mule has opinions.\n\nHe is of the opinion that it is too warm. He is of the opinion that there are oats in the left saddlebag. And he is quite sure that his friend James is lonely, though James has never said so to anybody but a mule.\n\nGideon's ears turn. Something small is crying in the long grass, and there is a bell on it.\n\nWhat does Gideon do about it?",
   "choices": [
    {
     "label": "Stop dead, and refuse to take one more step",
     "to": "g_lamb",
     "say": "\"What is it, old man?\" says James. He has learned to trust those ears. He stops, and then he hears it too.",
     "wisdom": 2
    },
    {
     "label": "Push James toward the sound with his nose",
     "to": "g_lamb",
     "say": "\"All right, all right!\" laughs James. \"I'm going!\"",
     "courage": 2
    },
    {
     "label": "Bray, so that the little one knows help is coming",
     "to": "g_lamb",
     "say": "It is the ugliest sound in Colorado, and the kindest. The crying stops, to listen.",
     "love": 2
    }
   ],
   "sound": "hooves",
   "extra": []
  },
  "j1": {
   "kind": "story",
   "title": "James on the Road",
   "art": "prairie",
   "text": "James walks with one hand on Gideon's harness, which he made himself. He can tell every strap of it in the dark, and it is always dark for James. A fever took his sight when he was nineteen.\n\nHis father, the first James Michael, built the chapel in Mercy Creek with his own two hands. He has been gone a year now. Folks say he left a secret behind him, but nobody knows what it was.\n\n\"Just you and me, old man,\" James says to the mule. He says that a good deal.\n\nThen, off in the long grass, a small bell jingles, and something cries.",
   "choices": [
    {
     "label": "\"Somebody has lost a lamb. Let's go and find it.\"",
     "to": "g_lamb",
     "say": "\"What man of you, having an hundred sheep,\" James murmurs, and wades into the grass.",
     "love": 2
    },
    {
     "label": "Stand still, and listen for where it is",
     "to": "g_lamb",
     "say": "James tilts his head. The wind says nothing. The bell says, over here, over here.",
     "wisdom": 2
    },
    {
     "label": "Say a prayer for small lost things, and big ones",
     "to": "g_lamb",
     "say": "James is not sure which kind he is. But he feels a little less lost for asking.",
     "faith": 2,
     "grace": 2
    }
   ],
   "sound": "wind",
   "extra": []
  },
  "g_lamb": {
   "kind": "game",
   "title": "The Lost Lamb",
   "art": "prairie",
   "text": "The grass is as high as your waist. Somewhere in it is a very small lamb with a very big voice.",
   "game": "lamb",
   "win": "j2",
   "gain": "love",
   "item": "cake",
   "skip": "Let Gideon find the lamb, and go on with the story",
   "sound": "lamb-ahead"
  },
  "j2": {
   "kind": "story",
   "title": "The Stopped Coach",
   "art": "prairie",
   "text": "James is still laughing, with the lamb under one arm, when he hears it. A shout. The squeal of coach brakes. A child crying.\n\nHe hands the lamb to Gideon, more or less, and runs.\n\nA rider wheels around to meet him, spurs rattling. \"Stay back, mister!\" The voice cracks. It is only a boy. \"I just came for a Bible. The boss wants every Bible on this road!\"\n\nAnd behind the boy, inside the coach, a woman has begun to sing, to keep a little girl from being afraid. It is the loveliest sound that James has ever heard. For a moment, he forgets what he was running for.",
   "choices": [
    {
     "label": "\"Then you'll go through me, son.\"",
     "to": "b_eli_j",
     "say": "James stands as firm as a gatepost.",
     "courage": 2
    },
    {
     "label": "\"Be strong and of a good courage,\" you tell yourself",
     "to": "b_eli_j",
     "say": "The verse from Joshua steadies him. So does the singing.",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "\"Son, would you hold this lamb for me?\"",
     "to": "eli_lamb",
     "say": "It is very hard to be a fierce outlaw with your arms full of lamb.",
     "love": 2
    }
   ],
   "sound": "hooves",
   "extra": []
  },
  "eli_lamb": {
   "kind": "story",
   "title": "An Armful of Lamb",
   "art": "prairie",
   "text": "\"Hey,\" says the boy. \"Hey! It's chewing my scarf!\"\n\n\"She likes you,\" says James. \"What's your name?\"\n\n\"Eli.\" There is a sniff. \"My pa kept sheep. Before he died. Then Silas Crow took me in, and now I have to rob folks.\" The lamb says maa. \"I don't want to, mister. I don't know how to stop.\"\n\nWhat will you say to him?",
   "choices": [
    {
     "label": "\"You just did, Eli. You stopped just now.\"",
     "to": "meet",
     "say": "There is a silence, while Eli finds out that this is true. His pistol drops in the dust. He rides away slowly, like somebody who is thinking.",
     "wisdom": 2,
     "flag": "peace_eli"
    },
    {
     "label": "\"My door is the harness shop. It has no lock.\"",
     "to": "meet",
     "say": "\"No lock,\" Eli repeats, as if it were a verse. He leaves his pistol in the dust, and hands back the lamb as if it were made of glass.",
     "love": 2,
     "flag": "peace_eli"
    },
    {
     "label": "Put a hand on his shoulder, and pray for him",
     "to": "meet",
     "say": "Nobody has prayed for Eli since he was nine. When James says amen, the boy says it too. He leaves his pistol lying in the dust.",
     "faith": 2,
     "flag": "peace_eli"
    }
   ],
   "sound": "lamb-ahead",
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
   "text": "The dust settles. Sara steps forward to find out who else is there. At the very same moment, James steps forward to see if the lady is all right.\n\nClack! Her cane hits his staff.\n\n\"I beg your pardon,\" says James. \"I didn't see you. I'm blind.\"\n\n\"That is no excuse,\" says Sara. \"I didn't see you either, and so am I!\"\n\nNobody says anything for one whole breath. The wind waits. The mule waits.",
   "choices": [
    {
     "label": "Laugh together",
     "to": "road",
     "say": "They laugh until the driver comes to find out what is wrong with them. Neither has laughed like that in years.",
     "love": 3
    },
    {
     "label": "\"We walk by faith, not by sight.\"",
     "to": "road",
     "say": "They say it at the very same time, the same verse, the same words. Then both fall quiet, amazed.",
     "faith": 3
    },
    {
     "label": "\"Then which of us is going to lead?\"",
     "to": "road",
     "say": "\"The mule,\" says James solemnly.",
     "wisdom": 2,
     "love": 1
    }
   ],
   "sound": "cane",
   "extra": []
  },
  "road": {
   "kind": "story",
   "title": "The Long Way Around",
   "art": "prairie",
   "text": "The coach has a cracked wheel, so they walk the last two miles. Gideon carries Molly, who is telling him her whole life story.\n\nSara's hand rests on James's arm. It is a strange thing. Each of them has walked beside a great many people who could see. This is easier.\n\n\"You smell of leather and beeswax,\" says Sara.\n\n\"You smell of books,\" says James, and turns very red.\n\nWhat do they talk about, all the way to town?",
   "choices": [
    {
     "label": "Birds, and which one sings the best",
     "to": "c2",
     "say": "He says the meadowlark. She says the wren, for it is the smallest and the loudest. James puts that away in his memory, very carefully.",
     "wisdom": 2,
     "word": [
      "carving",
      "a little wren"
     ]
    },
    {
     "label": "Flowers, and how they smell after rain",
     "to": "c2",
     "say": "She says that wild roses smell like Sunday morning. James puts that away in his memory, very carefully.",
     "love": 2,
     "word": [
      "carving",
      "a wild rose"
     ]
    },
    {
     "label": "Stars, and what they might be like",
     "to": "c2",
     "say": "\"I have never seen one,\" she says, \"but I am sure of them.\" James puts that away in his memory, very carefully.",
     "faith": 2,
     "word": [
      "carving",
      "a five-pointed star"
     ]
    }
   ],
   "sound": "birds",
   "extra": []
  },
  "c2": {
   "kind": "story",
   "title": "Chapter 2: Mercy Creek",
   "art": "town",
   "text": "Mercy Creek smells of bread, pine boards and horses. There is one street, one chapel, and one good spring, the only one for thirty miles.\n\nThree weeks have gone by. Sara has opened her school. And James has found a great many reasons to come and mend its door.\n\nIt is Saturday, and the whole day belongs to the two of them. There is time for three visits before supper. Where will they go?",
   "choices": [
    {
     "label": "The chapel that James's father built",
     "to": "t_chapel",
     "say": "",
     "without": "v_chapel"
    },
    {
     "label": "James's harness shop",
     "to": "t_shop",
     "say": "",
     "without": "v_shop"
    },
    {
     "label": "Sara's school",
     "to": "t_school",
     "say": "",
     "without": "v_school"
    },
    {
     "label": "Old Abigail's cabin, for she is ill",
     "to": "t_widow",
     "say": "",
     "without": "v_widow"
    },
    {
     "label": "Mister Ortega's general store",
     "to": "store1",
     "say": "",
     "without": "v_store1"
    }
   ],
   "sound": "town",
   "extra": [
    [
     "v_chapel",
     "The chapel bells still hum in your ears."
    ],
    [
     "v_shop",
     "Sara's new cane taps along the boards. Tap, tap, like a wren."
    ],
    [
     "v_school",
     "Somewhere behind you, eleven children are still telling each other the story."
    ],
    [
     "v_widow",
     "You can still smell Abigail's kitchen on your sleeves."
    ]
   ],
   "visits": 3,
   "then": "supper"
  },
  "t_chapel": {
   "kind": "story",
   "title": "The Chapel",
   "art": "chapel",
   "text": "The chapel is cool and quiet, and it smells of candles. James shows Sara the doorpost, where his father carved words deep enough for a blind son to read.\n\nSara's fingers find the letters. \"I will bring the blind by a way that they knew not,\" she reads. \"Isaiah forty-two, sixteen.\"\n\n\"He carved it the week I lost my sight,\" James says. \"I was angry at God then. It took me a year to touch it.\"\n\nHe has never told that to anyone.",
   "choices": [
    {
     "label": "Put your hand over his, on the carved words",
     "to": "g_bells",
     "say": "Two hands on one promise. Neither of them moves for a long while.",
     "love": 2
    },
    {
     "label": "Kneel and pray together",
     "to": "g_bells",
     "say": "They kneel side by side. The silence is full, like a held breath.",
     "faith": 2,
     "grace": 3
    },
    {
     "label": "Trace the carving again, slowly",
     "to": "g_bells",
     "say": "Below the verse, Sara feels three tiny dots, like braille. How curious. She will remember them.",
     "wisdom": 2,
     "flag": "dots"
    }
   ],
   "sound": "bell",
   "extra": [],
   "flag": "v_chapel"
  },
  "g_bells": {
   "kind": "game",
   "title": "The Chapel Bells",
   "art": "chapel",
   "text": "\"Would you like to ring the bells?\" asks James. \"I'm supposed to wait until Sunday. But I know the man who mends the roof, and he won't tell.\"\n\nHe puts three ropes into your hands.",
   "game": "bells",
   "win": "c2",
   "gain": "faith",
   "item": "hymn",
   "skip": "Leave the bells for Sunday, and go on",
   "sound": "bell"
  },
  "t_shop": {
   "kind": "story",
   "title": "The Harness Shop",
   "art": "town",
   "text": "Leather, beeswax and oil. Every tool hangs on its own nail, and James knows each one.\n\n\"Hold out your hand,\" he says. His voice is not quite steady.\n\nIt is a new cane, made of hickory, with a leather grip. He has measured it to the sound of her step. And near the top, where her thumb rests, something is carved, no bigger than a penny. Sara's thumb goes around it once, and again.\n\nIt is {carving}.",
   "choices": [
    {
     "label": "\"You remembered.\"",
     "to": "g_harness",
     "say": "\"I remember everything you say,\" says James, and then wishes that he could hide behind the mule.",
     "love": 3
    },
    {
     "label": "\"Teach me how to fight with it.\"",
     "to": "g_harness",
     "say": "They practice until noon. Sara knocks James's hat off twice, and the second time was on purpose.",
     "courage": 2,
     "xp": 6
    },
    {
     "label": "\"Then let me make something for you. Teach me how.\"",
     "to": "g_harness",
     "say": "She makes him a leather bookmark, a little crooked. He will carry it in his pocket all his life.",
     "wisdom": 2,
     "love": 1
    }
   ],
   "sound": "door",
   "extra": [],
   "flag": "v_shop"
  },
  "g_harness": {
   "kind": "game",
   "title": "Hands That See",
   "art": "town",
   "text": "\"Now,\" says James, \"let's see what those reading fingers can do in a harness shop.\"",
   "game": "harness",
   "win": "c2",
   "gain": "wisdom",
   "item": "bandage",
   "skip": "Admire the shop, and go on",
   "sound": null
  },
  "t_school": {
   "kind": "story",
   "title": "Sara's School",
   "art": "school",
   "text": "Eleven children, one stove, and a great deal of noise. It is Saturday, and they have come anyway. Sara knows each child by the sound of their feet.\n\nToday there is a new boy. \"How can you teach us,\" he says, \"if you can't even see?\"\n\nThe room goes very quiet.",
   "choices": [
    {
     "label": "\"Come and find out. What is nine times seven?\"",
     "to": "school2",
     "say": "He says sixty-four. By the end of the hour he says sixty-three, and he is proud of it.",
     "wisdom": 2
    },
    {
     "label": "Have everyone cross the room with their eyes shut",
     "to": "school2",
     "say": "There are bumps and giggles. Then the boy says, in quite another voice, \"You're very brave, Miss Sara.\"",
     "courage": 2
    },
    {
     "label": "\"I can hear that you are sad. Come and sit by me.\"",
     "to": "school2",
     "say": "He misses his old home. Nobody else had noticed. He sits by Sara for the rest of the day.",
     "love": 2
    }
   ],
   "sound": "steps",
   "extra": [],
   "flag": "v_school"
  },
  "school2": {
   "kind": "story",
   "title": "\"Please, Miss Sara!\"",
   "art": "school",
   "text": "\"Please, Miss Sara, may we have riddles?\"\n\n\"No, a story! A new one!\"\n\n\"Both!\" shouts Molly.\n\nJames is sitting in the back row, on a bench made for somebody aged seven. \"I vote with Molly,\" he says.",
   "choices": [
    {
     "label": "Riddles!",
     "to": "g_riddles",
     "say": "\"Me first! Me first!\" shout eleven voices, and one deep one."
    },
    {
     "label": "A story!",
     "to": "g_tale",
     "say": "They pull in close, all elbows and knees. James leans forward too."
    },
    {
     "label": "A story, but let James help to tell it",
     "to": "g_tale",
     "say": "\"Me?\" says James. The children drag him to the front by both hands.",
     "love": 1
    }
   ],
   "sound": "baby",
   "extra": []
  },
  "g_riddles": {
   "kind": "game",
   "title": "Riddles at School",
   "art": "school",
   "text": "\"You will never, ever guess mine,\" says Molly.",
   "game": "riddles",
   "win": "c2",
   "gain": "wisdom",
   "item": "hymn",
   "skip": "Ring the bell to go home, and go on",
   "sound": null
  },
  "g_tale": {
   "kind": "game",
   "title": "Tell the Children a Story",
   "art": "school",
   "text": "The stove ticks. The room goes still. This is the part that Sara loves the best.",
   "game": "tale",
   "win": "c2",
   "gain": "love",
   "item": null,
   "skip": "Tell them the one about the little lamp, and go on",
   "sound": "page"
  },
  "t_widow": {
   "kind": "story",
   "title": "Abigail's Cabin",
   "art": "kitchen",
   "text": "Old Abigail has a fever. Her cabin is cold, and the wood box is empty.\n\n\"You two shouldn't trouble yourselves,\" she says. And then, hopefully, \"Is it still raining? I do like company when it rains.\"\n\nIt is not raining at all. But nobody has come to see her for nine days.",
   "choices": [
    {
     "label": "Chop wood, and build up the fire",
     "to": "g_bread",
     "say": "James splits the logs by feel. Soon the stove is roaring, and so is Abigail, with laughter.",
     "courage": 2,
     "heal": 8
    },
    {
     "label": "Sit and read her the Psalms",
     "to": "g_bread",
     "say": "Sara's fingers move over the page. \"God is our refuge and strength, a very present help in trouble.\" Some color comes back into Abigail's voice.",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "Ask her to tell you about her husband",
     "to": "g_bread",
     "say": "She tells you about Walter, who danced like a bear and loved like an angel. \"When you find a good one, dears,\" she says, \"don't dawdle.\" There is an awkward and rather wonderful silence.",
     "love": 2
    }
   ],
   "sound": "fire",
   "extra": [],
   "flag": "v_widow"
  },
  "g_bread": {
   "kind": "game",
   "title": "Rosemary Bread",
   "art": "kitchen",
   "text": "\"If you want to thank an old woman for her company,\" says Abigail, \"let her teach you to bake. My rosemary bread has caused three weddings.\"",
   "game": "bread",
   "win": "c2",
   "gain": "wisdom",
   "item": "cake",
   "skip": "Let Abigail do the baking, and go on",
   "sound": null
  },
  "store1": {
   "kind": "story",
   "title": "The General Store",
   "art": "town",
   "text": "\"Morning, Miss Sara. Morning, James,\" says Mister Ortega. \"What will it be?\"\n\nHe puts the best things into your hands, one after another. Then he lowers his voice. \"Four strangers were asking about your father's Bible, James. One of them had a watch that ticked like a hammer. You two be careful.\"",
   "choices": [
    {
     "label": "Buy a bandage for 2 dollars",
     "to": "g_match",
     "say": "\"I hope you never need it,\" he says.",
     "cost": 2,
     "item": "bandage",
     "wisdom": 1
    },
    {
     "label": "Buy a honey cake for 3 dollars, to share",
     "to": "g_match",
     "say": "It is still warm.",
     "cost": 3,
     "item": "cake",
     "love": 1
    },
    {
     "label": "Ask him to pray for you",
     "to": "g_match",
     "say": "\"Every night already,\" says Mister Ortega. He tucks a hymn page into your bag, and he will not take a penny for it.",
     "item": "hymn",
     "faith": 1
    }
   ],
   "sound": "door",
   "extra": [],
   "flag": "v_store1"
  },
  "g_match": {
   "kind": "game",
   "title": "Memory Match",
   "art": "town",
   "text": "On the counter is a set of cards with raised pictures. \"I made them for my niece,\" says Mister Ortega. \"Every card has a twin. Would you try them?\"",
   "game": "match",
   "win": "c2",
   "gain": "wisdom",
   "item": "bandage",
   "skip": "Thank him, and go on",
   "sound": "page"
  },
  "supper": {
   "kind": "story",
   "title": "Eleven Years",
   "art": "home",
   "text": "Supper is stew and corn bread at the boarding house. Afterward they sit on the porch, and the crickets sing.\n\n\"Sara,\" says James, \"I ought to tell you something. I am thirty-five. You are twenty-four. That's eleven years between us. Folks will talk.\"\n\nShe can hear him turning his hat around and around in his hands.",
   "choices": [
    {
     "label": "\"Let them talk. I like the sound of your voice better.\"",
     "to": "supper2",
     "say": "The hat stops turning. \"Well,\" says James. \"Well, then.\"",
     "love": 3
    },
    {
     "label": "\"God brought us to the same road on the same day.\"",
     "to": "supper2",
     "say": "\"So He did,\" James says softly.",
     "faith": 3
    },
    {
     "label": "\"I am a grown woman, and I know my own mind.\"",
     "to": "supper2",
     "say": "James laughs. \"I do believe that is what I like best about you.\"",
     "courage": 2,
     "wisdom": 1
    }
   ],
   "sound": "crickets",
   "extra": []
  },
  "supper2": {
   "kind": "story",
   "title": "A Song on the Porch",
   "art": "home",
   "text": "Somebody down the street is playing a mouth organ, not very well.\n\n\"Sing with me,\" says Sara. \"Then we won't have to listen to him.\"\n\nJames has not sung since his father died. He clears his throat twice.\n\nWhich song will be theirs?",
   "choices": [
    {
     "label": "\"Amazing Grace\"",
     "to": "livery",
     "say": "\"I once was lost, but now am found,\" they sing. His voice is low, and hers is high, and there is a place in the middle where they meet.",
     "faith": 2,
     "word": [
      "song",
      "Amazing Grace"
     ]
    },
    {
     "label": "\"Blessed Assurance\"",
     "to": "livery",
     "say": "\"This is my story, this is my song.\" Fanny Crosby wrote those words only last year, and Fanny Crosby is blind too. \"Then it is our song,\" says Sara.",
     "wisdom": 2,
     "word": [
      "song",
      "Blessed Assurance"
     ]
    },
    {
     "label": "\"Abide with Me\"",
     "to": "livery",
     "say": "\"Fast falls the eventide,\" they sing, and the eventide falls. The mouth organ gives up, and listens.",
     "love": 2,
     "word": [
      "song",
      "Abide with Me"
     ]
    }
   ],
   "sound": "hymn",
   "extra": []
  },
  "livery": {
   "kind": "story",
   "title": "Trouble at the Stable",
   "art": "night",
   "text": "A squeaking boot. A match being struck. Gideon brays in the stable across the street.\n\n\"Where is it, blind man?\" says a rough voice. \"Your pa's Bible. Silas Crow wants it. There's a paper hid somewhere that says who owns the spring, and that book knows where.\"\n\nSo that was the secret.\n\nIt is Buck Tanner of the Crow gang, and he has put out every lantern. He thinks that will help him.",
   "choices": [
    {
     "label": "\"Thank you for the dark,\" says Sara. \"We are used to it.\"",
     "to": "b_buck",
     "say": "Buck hears two voices, and cannot find either one.",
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
   "win": "after_buck",
   "won": "Buck trips over Gideon, lands in the water trough, and runs all the way out of town.",
   "peace": "Buck sits down hard on a hay bale. \"My ma used to talk like you do,\" he says. He leaves town, and takes nothing with him.",
   "sound": "hooves"
  },
  "after_buck": {
   "kind": "story",
   "title": "Straw in Your Hair",
   "art": "night",
   "text": "It is quiet again. Gideon goes back to his oats, as if nothing had happened.\n\n\"You have straw in your hair,\" says James. \"I can smell it.\" He reaches out, and stops. \"May I?\"\n\n\"You may,\" says Sara.\n\nHe takes the straws out, one by one. It takes much longer than it needs to.",
   "choices": [
    {
     "label": "\"Were you frightened?\"",
     "to": "g_fill",
     "say": "\"Only when I couldn't hear your voice,\" he says.",
     "love": 2
    },
    {
     "label": "\"We make a good pair, you and I.\"",
     "to": "g_fill",
     "say": "\"Like boots,\" says James, and then groans at himself. She laughs all the way home.",
     "courage": 2
    },
    {
     "label": "Say good night, and take the long way home",
     "to": "g_fill",
     "say": "Neither of them mentions that the boarding house is just across the street. They walk around the whole town, twice.",
     "wisdom": 1,
     "love": 1
    }
   ],
   "sound": "crickets",
   "extra": [],
   "heal": 10
  },
  "g_fill": {
   "kind": "game",
   "title": "Fill in the Blank",
   "art": "chapel",
   "text": "On Sunday morning, it turns out that mice have been at the old hymn books and the chapel's reading cards. Every page has a hole in it, just where a word should be.",
   "game": "fill",
   "win": "c3",
   "gain": "faith",
   "item": "hymn",
   "skip": "Sing it from memory, and go on",
   "sound": "page"
  },
  "c3": {
   "kind": "story",
   "title": "Chapter 3: The Box Social",
   "art": "town",
   "text": "On the Fourth of July, Mercy Creek holds a box social. Each lady packs a supper in a box, and the gentlemen bid on them without knowing whose is whose.\n\nJames cannot see the ribbons. But he knows a certain smell of rosemary, and he has a very good nose.\n\n\"One dollar!\" calls the banker. \"Two!\" calls the blacksmith.\n\nJames has four dollars, eleven cents and a button.",
   "choices": [
    {
     "label": "Bid every cent he has, and the button",
     "to": "box",
     "say": "The whole square goes quiet, and then it cheers. \"Sold!\" cries the auctioneer. \"To the man with the button!\"",
     "love": 3
    },
    {
     "label": "Stand up and say why he wants it",
     "to": "box",
     "say": "\"Because I would sooner eat burnt toast with that lady than a banquet with anybody else,\" says James, bright red. The banker puts his money away.",
     "courage": 3
    },
    {
     "label": "Bid slowly, and let the others get hungry",
     "to": "box",
     "say": "The blacksmith gives up at three dollars. He never could wait for his supper.",
     "wisdom": 3
    }
   ],
   "sound": "fiddle",
   "extra": []
  },
  "box": {
   "kind": "story",
   "title": "Supper for Two",
   "art": "town",
   "text": "Inside the box are rosemary bread, cold chicken, and two peach pies, for Sara had been hoping.\n\nThey want somewhere quiet to eat it. Every couple in Mercy Creek has a place of their own.\n\nWhich place will be theirs?",
   "choices": [
    {
     "label": "Under the old cottonwood tree",
     "to": "g_dance",
     "say": "The leaves rustle like a hundred ladies in silk. \"This is ours, now,\" says James.",
     "love": 2,
     "word": [
      "place",
      "the old cottonwood tree"
     ]
    },
    {
     "label": "On the flat rock beside the spring",
     "to": "g_dance",
     "say": "They take off their shoes, and put their feet in the water, and tell nobody.",
     "courage": 2,
     "word": [
      "place",
      "the flat rock by the spring"
     ]
    },
    {
     "label": "On the chapel steps, in the last of the sun",
     "to": "g_dance",
     "say": "The stone is still warm. \"This is ours, now,\" says James.",
     "faith": 2,
     "word": [
      "place",
      "the chapel steps"
     ]
    }
   ],
   "sound": "birds",
   "extra": []
  },
  "g_dance": {
   "kind": "game",
   "title": "The Fourth of July Dance",
   "art": "dance",
   "text": "The fiddles tune up. Lanterns are lit, though two people do not need them.\n\n\"I haven't danced since I was nineteen,\" says James.\n\n\"Then listen to the fiddle,\" says Sara, \"and hold on to me.\"",
   "game": "dance",
   "win": "waltz",
   "gain": "love",
   "item": "cake",
   "skip": "Listen to the music together, and go on",
   "sound": "fiddle"
  },
  "waltz": {
   "kind": "story",
   "title": "The Last Waltz",
   "art": "dance",
   "text": "The last tune of the night is a slow one. It is \"{song},\" played as a waltz. The fiddler must have heard them on the porch.\n\nThere is no need to count now. The whole town has gone far away.\n\nJames bends his head. \"Sara,\" he begins.",
   "choices": [
    {
     "label": "Rest your head on his shoulder",
     "to": "dance",
     "say": "He forgets what he was going to say. It does not matter. She heard it anyway.",
     "love": 3
    },
    {
     "label": "\"Say it, James Michael.\"",
     "to": "dance",
     "say": "\"I am happy,\" he says, as if it surprised him. \"I am so happy.\"",
     "courage": 2,
     "love": 1
    },
    {
     "label": "Thank God, quietly, for this one minute",
     "to": "dance",
     "say": "Long afterward, in dark places, both of them will remember this minute, and be warm.",
     "faith": 2,
     "grace": 3
    }
   ],
   "sound": "hymn",
   "extra": []
  },
  "dance": {
   "kind": "story",
   "title": "Smoke",
   "art": "fire",
   "text": "Sara lifts her head. \"James. Do you smell that?\"\n\n\"Smoke,\" he says. \"It's the school.\"\n\nCopper bells jingle near the burning schoolhouse. It is Copper Kate of the Crow gang, and she has been searching for a Bible. A lamp must have fallen.\n\nAnd from inside, small and scared, comes Molly's voice. She had gone back to fetch her slate.",
   "choices": [
    {
     "label": "Go in together for Molly",
     "to": "g_fire",
     "say": "Smoke blinds people who can see. Sara and James drop low, and count the desks by touch. Three, four, five, and a small hand!",
     "courage": 3,
     "flag": "saved_molly"
    },
    {
     "label": "Ring the bell, and bring the whole town",
     "to": "g_fire",
     "say": "James hauls on the rope. The town comes running, and strong arms lift Molly out of the window.",
     "wisdom": 3
    },
    {
     "label": "Call to Molly, and guide her out by voice",
     "to": "g_fire",
     "say": "\"Follow my song, Molly!\" Sara sings, steady and clear, and Molly crawls to the sound.",
     "love": 2,
     "faith": 1
    }
   ],
   "sound": "fire",
   "extra": []
  },
  "g_fire": {
   "kind": "game",
   "title": "The Bucket Line",
   "art": "fire",
   "text": "Molly is safe, and coughing in Abigail's arms. But the school is still burning!\n\n\"Buckets!\" roars Mister Ortega. \"Make a line! James, Sara, we can't see a thing in this smoke. You tell us where!\"",
   "game": "fire",
   "win": "molly",
   "gain": "courage",
   "item": "bandage",
   "skip": "Let the town put out the fire, and go on",
   "sound": "fire"
  },
  "molly": {
   "kind": "story",
   "title": "Copper Bells",
   "art": "fire",
   "text": "The last flame hisses out. Half of the school is still standing.\n\nAnd the copper bells jingle again, close now.\n\n\"Pretty brave,\" says Kate. \"It won't help you. I have the chapel Bible in my saddlebag. Out of my way.\"",
   "choices": [
    {
     "label": "\"There was a child in there!\"",
     "to": "b_kate",
     "say": "The bells go still. \"I didn't know,\" says Kate. \"I swear I didn't know.\"",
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
   "sound": "steps",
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
   "won": "Sara hooks the saddlebag with her cane. Kate curses, and rides off without it.",
   "peace": "Kate throws down the saddlebag. \"Take it,\" she says, crying. \"I'm through with Silas Crow.\" She rides away east, toward a sister she has not seen in years.",
   "sound": "hooves"
  },
  "bible": {
   "kind": "story",
   "title": "Your Father's Bible",
   "art": "chapel",
   "text": "By lamplight that neither of them needs, they open the Bible of the first James Michael. It smells of him, of pipe smoke and pine.\n\nSheriffs and outlaws have both looked through it. No one ever found a thing.\n\n\"But they looked with their eyes,\" says Sara.",
   "choices": [
    {
     "label": "Turn to Isaiah forty-two, the verse on the doorpost",
     "to": "g_braille",
     "say": "Sara runs a finger down the margin, and stops. \"James! There are dots here. Pinpricks. It's braille!\"",
     "wisdom": 3
    },
    {
     "label": "Turn to the page that falls open by itself",
     "to": "g_braille",
     "say": "A book opens where it was loved the most. It is Isaiah. Sara runs a finger down the margin. \"James! It's braille!\"",
     "faith": 3
    },
    {
     "label": "Let James turn the pages. It was his father's",
     "to": "g_braille",
     "say": "His fingers go slowly, slowly. Then they stop. \"Sara,\" he says, in a voice that she has never heard before. \"There are dots.\"",
     "love": 3
    }
   ],
   "sound": "page",
   "extra": [
    [
     "dots",
     "\"Dots!\" Sara says suddenly. \"There were three dots on the doorpost. He was telling you to look for braille.\""
    ]
   ]
  },
  "g_braille": {
   "kind": "game",
   "title": "What Fingers Found",
   "art": "chapel",
   "text": "The first word is almost worn away. It has five letters. They lean close together over the page.",
   "game": "braille",
   "win": "letter",
   "gain": "wisdom",
   "item": "hymn",
   "skip": "Let Sara read it. The word is water",
   "sound": "page"
  },
  "letter": {
   "kind": "story",
   "title": "Love, Father",
   "art": "chapel",
   "text": "The word is WATER. And after it comes the rest, hundreds of tiny pinpricks, made by a man who learned braille in secret, for his son.\n\n\"My son. The deed to the spring is in the old Bethel mine. Follow the living water. I gave the spring to the whole town, for ever. You will need no lamp. You never did. Love, Father.\"\n\nJames cannot speak.",
   "choices": [
    {
     "label": "Give thanks to God",
     "to": "c4",
     "say": "\"I will make darkness light before them, and crooked things straight,\" James reads at last, and his voice shakes.",
     "faith": 3,
     "grace": 3
    },
    {
     "label": "Hold him while he weeps",
     "to": "c4",
     "say": "He thought that his father's last word to him was lost. She holds him until the lamp burns out.",
     "love": 3
    },
    {
     "label": "\"Then we are going to that mine.\"",
     "to": "c4",
     "say": "Rope. Food. Two canes and a mule. They make a list, and then they make it again.",
     "courage": 3,
     "item": "bandage"
    }
   ],
   "sound": "pray",
   "extra": []
  },
  "c4": {
   "kind": "story",
   "title": "Chapter 4: Into the Dark",
   "art": "town",
   "text": "Silas Crow sends word to the town. Give up the spring in three days, or he will take it.\n\nThe Bethel mine is a day's walk into the hills. The sheriff shakes his head. \"It's black as pitch in there. No man can find his way.\"\n\nSara smiles. \"Then send a woman, and a blind man to help her.\"\n\nThere is time for one stop before you go.",
   "choices": [
    {
     "label": "Stop at the general store",
     "to": "store2",
     "say": ""
    },
    {
     "label": "Stop at the chapel to pray",
     "to": "camp",
     "say": "James rests his hand on his father's carving. \"I will bring the blind by a way that they knew not.\" Then they set out.",
     "faith": 2,
     "grace": 3
    },
    {
     "label": "Stop at the school, to say goodbye to Molly",
     "to": "camp",
     "say": "Molly ties her hair ribbon around Sara's cane. \"For luck,\" she says. \"You have to bring it back.\"",
     "love": 2
    }
   ],
   "sound": "town",
   "extra": []
  },
  "store2": {
   "kind": "story",
   "title": "The General Store",
   "art": "town",
   "text": "\"I heard,\" says Mister Ortega. \"The whole town heard. Take what you need.\"",
   "choices": [
    {
     "label": "Pay 2 dollars for a bandage and a honey cake",
     "to": "camp",
     "say": "He puts in both, and then he puts in another cake when he thinks you cannot hear.",
     "cost": 2,
     "item": [
      "bandage",
      "cake",
      "cake"
     ]
    },
    {
     "label": "Take only a coil of good rope, and his blessing",
     "to": "camp",
     "say": "\"Vaya con Dios,\" he says. Go with God.",
     "faith": 1,
     "courage": 1
    },
    {
     "label": "Ask him for a hymn page",
     "to": "camp",
     "say": "He gives you the one from his own wall.",
     "item": "hymn",
     "wisdom": 1
    }
   ],
   "sound": "door",
   "extra": []
  },
  "camp": {
   "kind": "story",
   "title": "Under the Stars",
   "art": "stream",
   "text": "All day they climb. In the evening they camp beside a stream, with old Abigail along as chaperone. She is feeling much better, and says that she would not miss this for a hundred dollars.\n\n\"I brought the frying pan,\" she says. \"Who is going to bring the fish?\"",
   "choices": [
    {
     "label": "\"I will,\" says Sara, and rolls up her sleeves",
     "to": "g_fish",
     "say": "\"Oh, I like her,\" says Abigail to the frying pan.",
     "courage": 2
    },
    {
     "label": "\"Let's do it together,\" says James",
     "to": "g_fish",
     "say": "Two pairs of hands on one fishing rod. It is not the most sensible way to fish.",
     "love": 2
    },
    {
     "label": "Sit still first, and listen to where the fish jump",
     "to": "g_fish",
     "say": "Plip. There. Under the far bank, in the deep place.",
     "wisdom": 2
    }
   ],
   "sound": "water",
   "extra": []
  },
  "g_fish": {
   "kind": "game",
   "title": "Catch Our Supper",
   "art": "stream",
   "text": "The stream slides over your ankles, cold as a key. Something bumps the line.",
   "game": "fish",
   "win": "stars",
   "gain": "wisdom",
   "item": "cake",
   "skip": "Eat beans for supper, and go on",
   "sound": "splash"
  },
  "stars": {
   "kind": "story",
   "title": "What Stars Are Like",
   "art": "camp",
   "text": "The fire pops. Supper is over. Abigail is snoring, or pretending to.\n\nJames says, \"Tell me what stars are like. I remember them, but I want to know what you think.\"\n\nSara has been blind since she was born. She considers it.",
   "choices": [
    {
     "label": "\"Like hymns sung far away.\"",
     "to": "camp2",
     "say": "\"You can't touch them, but you know they're true,\" she says. James thinks that he will never hear the word star again without hearing her.",
     "faith": 2,
     "love": 1
    },
    {
     "label": "\"Like hearing your step on the porch.\"",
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
     "label": "\"Sleep. I will take the first watch.\"",
     "to": "mine",
     "say": "He listens all night, so that she can sleep. She only pretends to, so that he will not be alone.",
     "courage": 1,
     "love": 1,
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
   "text": "Cold air breathes out of the hillside. Inside, every sound has an edge to it.\n\n\"Follow the living water,\" says Sara. \"Living water is water that runs. Not water that drips.\"\n\nAbigail and Gideon will wait at the entrance. Neither one of them likes it.",
   "choices": [
    {
     "label": "\"Hold on to my arm, and don't let go.\"",
     "to": "cave",
     "say": "\"I wasn't planning to,\" says Sara.",
     "love": 2
    },
    {
     "label": "Pray, and then go in",
     "to": "cave",
     "say": "\"Thy word is a lamp unto my feet,\" Sara prays, \"and a light unto my path.\"",
     "faith": 2,
     "grace": 2
    },
    {
     "label": "Tap the wall, and listen to the echo",
     "to": "cave",
     "say": "Tap. The echo comes back in pieces. Three tunnels, then. And far inside, water runs over stone.",
     "wisdom": 2
    }
   ],
   "sound": "drip",
   "extra": []
  },
  "cave": {
   "kind": "game",
   "title": "The Maze in the Dark",
   "art": "mine",
   "text": "You step into the dark. For a man with a lantern, this place would be a nightmare. For you, it is only Tuesday.",
   "game": "maze",
   "win": "found",
   "gain": "courage",
   "item": "bandage",
   "skip": "Let James tie the rope and find the way, and go on",
   "sound": "drip"
  },
  "found": {
   "kind": "story",
   "title": "The Deed",
   "art": "mine",
   "text": "Sara's cane rings against iron. A box! Inside is a paper sealed with wax, dry as the day it was hidden. And under it is a small wooden horse.\n\n\"I lost that when I was four,\" says James. \"He kept it. All that time, he kept it.\"\n\nThen comes a voice, hardly more than a breath. \"Much obliged. I'd never have found it myself.\"\n\nIt is Whisper Pike. He followed the tap of your canes. His lantern hisses in his hand.",
   "choices": [
    {
     "label": "Knock the lantern out of his hand",
     "to": "b_pike",
     "say": "Crash! Now it is dark, and now it is fair.",
     "courage": 3
    },
    {
     "label": "\"Lord, would You see to that lantern?\" James prays",
     "to": "b_pike",
     "say": "A cold wind rushes through the mine, and the lantern goes out. James grins. \"Thank You.\"",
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
   "win": "way_out",
   "won": "Pike runs the wrong way, and falls into a mud hole. You send the sheriff to fetch him.",
   "peace": "\"I'm scared of the dark,\" Pike whispers at last. \"Always have been.\" So Sara takes his hand, and leads him out to the daylight. He gives himself up.",
   "sound": "drip"
  },
  "way_out": {
   "kind": "story",
   "title": "Sunlight on Your Face",
   "art": "sunrise",
   "text": "They come out of the hill hand in hand. The sun lies down on their faces like a warm cat.\n\n\"Well?\" cries Abigail. \"Well? Did you find it?\"\n\nJames holds the paper in one hand, and the little wooden horse in the other. He turns the horse over and over.\n\n\"Sara,\" he says. \"I want you to have something.\"",
   "choices": [
    {
     "label": "Let him give you the wooden horse",
     "to": "g_cross",
     "say": "\"He kept it because he loved me,\" says James. \"So I am giving it to you.\" It is the nearest he can get to saying it. It is quite near enough.",
     "love": 3
    },
    {
     "label": "\"Keep it, James. For your own little boy, some day.\"",
     "to": "g_cross",
     "say": "There is a silence. \"Some day,\" James agrees, and it sounds like a prayer.",
     "faith": 2,
     "love": 1,
     "flag": "horse"
    },
    {
     "label": "\"First we save the town. Then you may give me anything you like.\"",
     "to": "g_cross",
     "say": "\"Yes, ma'am,\" says James, and he begins to walk faster.",
     "courage": 3
    }
   ],
   "sound": "birds",
   "extra": [],
   "heal": 15
  },
  "g_cross": {
   "kind": "game",
   "title": "Crossword",
   "art": "sunrise",
   "text": "It is a long walk home. \"I know how to make the miles shorter,\" says Abigail. \"I have a word puzzle. Every answer hides a letter of a secret word.\"",
   "game": "cross",
   "win": "c5",
   "gain": "courage",
   "item": "bandage",
   "skip": "Walk along quietly, and go on",
   "sound": "steps"
  },
  "c5": {
   "kind": "story",
   "title": "Chapter 5: Crow at the Chapel",
   "art": "chapel",
   "text": "You come home with the deed, and find the streets silent. No hammer. No children. Not even a dog.\n\nSilas Crow has not waited three days. He has locked the whole town inside the chapel. He sits in the front pew, with his watch ticking, and he wants the deed to the spring.\n\nThrough the wall you can hear people crying.\n\n\"Seventy people in there,\" says James quietly. \"What do we do first?\"",
   "choices": [
    {
     "label": "Speak to them through the wall",
     "to": "g_verses",
     "say": "Sara puts her lips to a crack in the boards. \"We are here,\" she says. \"Pray with us.\"",
     "love": 2,
     "faith": 1
    },
    {
     "label": "Ring the bell, to show that God's house is not afraid",
     "to": "g_verses",
     "say": "The bell rolls out over the valley. Inside, somebody begins to pray.",
     "courage": 2,
     "grace": 4
    },
    {
     "label": "Walk around the chapel, and listen to where everyone is",
     "to": "g_verses",
     "say": "Silas in front. One man at the side door. Children at the back, near the stove. Now you know the room better than he does.",
     "wisdom": 3
    }
   ],
   "sound": "bell",
   "extra": [
    [
     "peace_eli",
     "A spur rattles softly behind you. It is Eli, the boy from the road. \"You were kind to me,\" he whispers. \"I unlatched the back door, and I'm on your side.\" He gives you a bandage and a honey cake."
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
  "g_verses": {
   "kind": "game",
   "title": "Finish the Verse",
   "art": "chapel",
   "text": "Inside, seventy frightened voices answer yours. They are shaking. Give them something strong to hold on to.",
   "game": "verses",
   "win": "plan",
   "gain": "faith",
   "item": "hymn",
   "skip": "Say a silent prayer, and go on",
   "sound": "pray"
  },
  "plan": {
   "kind": "story",
   "title": "How to Go In",
   "art": "chapel",
   "text": "The crying has stopped. Now it is Silas Crow who sounds nervous. \"Quiet in there!\" he shouts. Nobody is quiet.\n\nIt is time. How will you go in?",
   "choices": [
    {
     "label": "Put out every lamp, and go in by the dark",
     "to": "stand",
     "say": "James knows that chapel by heart. One by one, through the windows, his long staff tips the lamps out.",
     "wisdom": 3,
     "flag": "dark"
    },
    {
     "label": "Go in singing",
     "to": "stand",
     "say": "It is \"{song},\" the one from the porch. By the second line, the whole town is singing it with you, and Silas Crow has put his hands over his ears.",
     "faith": 3,
     "grace": 3
    },
    {
     "label": "Walk in by the front door, arm in arm",
     "to": "stand",
     "say": "The doors swing wide. Two canes tap up the aisle, and nobody breathes.",
     "courage": 3
    }
   ],
   "sound": "hymn",
   "extra": []
  },
  "stand": {
   "kind": "story",
   "title": "Face to Face",
   "art": "chapel",
   "text": "\"So,\" says Silas Crow. \"The blind leading the blind. Give me that deed.\"\n\nHis watch ticks. A pistol clicks. Somewhere in the pews Molly sobs, once.\n\n\"Mister Crow,\" says Sara, \"you have eyes, and you have never seen a thing worth having.\"",
   "choices": [
    {
     "label": "\"Be not overcome of evil, but overcome evil with good.\"",
     "to": "b_silas",
     "say": "James's voice fills the house that his father built.",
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
   "text": "The marshal's horses are coming up the street. Silas Crow kneels on the chapel floor.\n\n\"Well?\" he growls. \"Say what you think of me.\"\n\nEvery person in Mercy Creek is listening. So is somebody else, James thinks, looking up.",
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
   "text": "The deed is read aloud on the chapel steps. The spring belongs to everyone in Mercy Creek, for ever.\n\nThere is cheering, and pie. Molly gets a ride on every shoulder in town. And in the middle of it all, James Michael the Second has gone quiet, and he is turning his hat around and around in his hands.\n\nSara knows that sound very well.",
   "choices": [
    {
     "label": "Take his arm, and lead the way out of the crowd",
     "to": "propose",
     "say": "\"Come along, James,\" Sara says. The hat stops turning.",
     "courage": 2
    },
    {
     "label": "Wait, and let him find the words",
     "to": "propose",
     "say": "Sara waits. At last James says, \"Will you walk with me? To our place?\"",
     "wisdom": 2
    },
    {
     "label": "Ask Gideon what to do",
     "to": "propose",
     "say": "Gideon puts his nose in the middle of James's back, and pushes. He is of the opinion that this has gone on long enough.",
     "love": 2
    }
   ],
   "sound": "fiddle",
   "extra": []
  },
  "propose": {
   "kind": "story",
   "title": "Chapter 6: A Threefold Cord",
   "art": "sunrise",
   "text": "They go to the place that is theirs, {place}. The evening smells of sage. Somebody has left a peach pie there, with two forks. It was certainly Abigail.\n\n\"Sara,\" James begins, and stops.\n\n\"James,\" Sara begins, and stops too.\n\nWho will ask?",
   "choices": [
    {
     "label": "James kneels and asks",
     "to": "house",
     "say": "\"Sara Whitfield, I have never seen your face, and I would know you anywhere. Will you marry me?\" \"Yes,\" she says. \"Oh, yes!\"",
     "love": 3,
     "flag": "james_asked"
    },
    {
     "label": "Sara takes his face in her hands and asks",
     "to": "house",
     "say": "\"James Michael, will you marry me, before you wear out that hat?\" He throws the hat as far as he can. \"Yes!\"",
     "courage": 2,
     "love": 2,
     "flag": "sara_asked"
    },
    {
     "label": "They both ask at the same time",
     "to": "house",
     "say": "\"Will you marry me?\" they say, together, just like the day they met. And they laugh until they cry.",
     "love": 3,
     "faith": 1
    }
   ],
   "sound": "water",
   "extra": []
  },
  "house": {
   "kind": "story",
   "title": "A House by the Spring",
   "art": "home",
   "text": "The whole town helps to build it. Mister Ortega brings nails. The blacksmith brings hinges. Eli turns up one morning with a saw, and nobody asks him any questions, and he stays.\n\nIt is a small house, close beside the spring. There is money left over for just one lovely thing.\n\nWhat will it be?",
   "choices": [
    {
     "label": "A wide porch with a swing",
     "to": "g_trivia",
     "say": "\"For the evenings,\" says Sara. \"All of them.\"",
     "love": 2,
     "word": [
      "house",
      "a wide porch with a swing"
     ]
    },
    {
     "label": "A garden of mint and lavender",
     "to": "g_trivia",
     "say": "\"So that we can smell our way home,\" says James.",
     "wisdom": 2,
     "word": [
      "house",
      "a garden of mint and lavender"
     ]
    },
    {
     "label": "A long table with too many chairs",
     "to": "g_trivia",
     "say": "\"We won't fill them,\" says James. \"We will,\" says Sara.",
     "faith": 2,
     "word": [
      "house",
      "a long table with too many chairs"
     ]
    }
   ],
   "sound": "steps",
   "extra": []
  },
  "g_trivia": {
   "kind": "game",
   "title": "Trivia",
   "art": "home",
   "text": "All day long the hammers bang. To pass the time, the builders shout questions to each other across the roof.",
   "game": "trivia",
   "win": "g_vows",
   "gain": "courage",
   "item": "cake",
   "skip": "Just listen to the hammers, and go on",
   "sound": "steps"
  },
  "g_vows": {
   "kind": "game",
   "title": "Write Your Wedding Vows",
   "art": "home",
   "text": "It is the night before the wedding. Sara has a sheet of braille paper. James has a pie.\n\n\"We ought to write what we are going to promise,\" says Sara. \"And we ought to mean it.\"",
   "game": "vows",
   "win": "wedding",
   "gain": "love",
   "item": null,
   "skip": "Let Sara and James write it alone, and go on",
   "sound": "page"
  },
  "wedding": {
   "kind": "story",
   "title": "The Wedding Day",
   "art": "wedding",
   "text": "It is September, and the chapel is full to the doors. Molly scatters flowers, with bells on their ribbons, so that the bride can hear the way. Gideon the mule wears a hat.\n\nSara walks up the aisle, and James knows every step of it by heart.\n\n\"Two are better than one,\" the preacher reads, \"and a threefold cord is not quickly broken.\" He smiles. \"That is the two of you, and the Lord.\"\n\nThen Sara and James say their promise, together.\n\n\"{vow}\"\n\nThere is not a dry handkerchief in Mercy Creek. What happens next?",
   "choices": [
    {
     "label": "The kiss",
     "to": "married",
     "say": "The preacher has not quite got to that part yet. Nobody minds.",
     "love": 3
    },
    {
     "label": "The prayer",
     "to": "married",
     "say": "Seventy people lay their hands on one another's shoulders, all the way back to the door, and pray for the two of them.",
     "faith": 3,
     "grace": 3
    },
    {
     "label": "The mule",
     "to": "married",
     "say": "Gideon walks up the aisle, and eats the bridal bouquet. James laughs so hard that he has to hold on to the altar.",
     "courage": 1,
     "wisdom": 2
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
   "text": "\"I now pronounce you man and wife!\"\n\nThe bells ring, and ring, and Molly is hanging on to one of the ropes.\n\nSara Whitfield is now Sara Michael. They go home to the little house, with {house}. A rope rail runs from the door to the school, and another to the harness shop. At the gate, where the two ropes meet, they hang a bell.\n\n\"Anyone who needs us can ring it,\" says Sara. \"Day or night.\"\n\nIt is their first evening at home. What do they do?",
   "choices": [
    {
     "label": "Dance in the kitchen, with no music at all",
     "to": "c7",
     "say": "They step on each other's toes from one end of the kitchen to the other.",
     "love": 2,
     "heal": 50,
     "grace": 5
    },
    {
     "label": "Ring the bell at the gate together",
     "to": "c7",
     "say": "It rings out over Mercy Creek. It is a sound that they will love all their lives.",
     "courage": 2,
     "heal": 50,
     "grace": 5
    },
    {
     "label": "Thank God for the road that brought them here",
     "to": "c7",
     "say": "\"I will bring the blind by a way that they knew not,\" James says softly. \"And He did.\"",
     "faith": 2,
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
   "text": "In the spring of 1876, on a night of soft rain, a baby girl is born. James holds her, and touches her tiny face with one careful finger. Two eyes. One nose. A very cross mouth.\n\n\"Tanya,\" says Sara. \"Her name is Tanya.\"\n\nShe has an extremely loud voice. Everyone agrees that she gets it from both sides.\n\nWhat is the first thing you give your daughter?",
   "choices": [
    {
     "label": "A song",
     "to": "g_baby",
     "say": "Sara sings \"{song}\" until the crying stops. It is the first tune that Tanya ever hums.",
     "love": 2,
     "word": [
      "gift",
      "a song"
     ]
    },
    {
     "label": "A blessing",
     "to": "g_baby",
     "say": "\"Lo, children are an heritage of the Lord,\" says James, with his hand on her head.",
     "faith": 2,
     "word": [
      "gift",
      "a blessing"
     ]
    },
    {
     "label": "A tiny leather rattle, made by hand",
     "to": "g_baby",
     "say": "James has been working on it for nine months. It jingles with one small copper bell.",
     "wisdom": 2,
     "word": [
      "gift",
      "a leather rattle"
     ]
    }
   ],
   "sound": "baby",
   "extra": [],
   "music": true,
   "flag": "tanya"
  },
  "g_baby": {
   "kind": "game",
   "title": "What Does Baby Want?",
   "art": "home",
   "text": "It is three o'clock in the morning. Somebody is not asleep.\n\n\"What does she want?\" whispers James.\n\n\"Listen,\" says Sara. \"She is telling us.\"",
   "game": "baby",
   "win": "baby2",
   "gain": "love",
   "item": "cake",
   "skip": "Let Abigail take a turn, and go on",
   "sound": "cry-short"
  },
  "baby2": {
   "kind": "story",
   "title": "A Boy Named James",
   "art": "home",
   "text": "Three winters later, in 1879, the second baby comes in the middle of a snowstorm. It is a boy.\n\n\"There has to be a James,\" says Sara. \"There was a first, and there is a second.\"\n\n\"James Michael the Third,\" says his father, trying it out. Little James sneezes. Tanya, who is almost three, pats him all over to learn what he looks like, just as her parents do.\n\nBoth children can see. What will you teach them first?",
   "choices": [
    {
     "label": "To listen",
     "to": "g_hunt",
     "say": "They learn birds by their songs, and people by their hearts.",
     "wisdom": 3
    },
    {
     "label": "To be kind, and brave",
     "to": "g_hunt",
     "say": "When Tanya is seven, she stops a bully with one look. Little James shares his lunch with him.",
     "courage": 2,
     "love": 2
    },
    {
     "label": "To pray",
     "to": "g_hunt",
     "say": "Every night there are four voices, and the smallest one always blesses the mule.",
     "faith": 3
    }
   ],
   "sound": "baby",
   "extra": [
    [
     "horse",
     "In the cradle beside him lies a little wooden horse."
    ]
   ],
   "flag": "james3"
  },
  "g_hunt": {
   "kind": "game",
   "title": "Word Hunt",
   "art": "home",
   "text": "Tanya is learning her letters. She lays wooden ones in a row on the kitchen floor, and hides a word in the middle. \"Find it with your fingers, Papa!\" she says.",
   "game": "hunt",
   "win": "pet",
   "gain": "wisdom",
   "item": "hymn",
   "skip": "Let little James find it, and go on",
   "sound": null
  },
  "pet": {
   "kind": "story",
   "title": "\"Can We Keep It?\"",
   "art": "home",
   "text": "One morning there is whispering behind the kitchen door.\n\n\"You ask,\" says Tanya.\n\n\"No, you ask,\" says little James.\n\n\"Mama,\" says Tanya, very fast, \"it followed us home, and it's hungry, and it's no trouble, and can we keep it?\"\n\nWhat followed them home?",
   "choices": [
    {
     "label": "A lame lamb",
     "to": "g_hide",
     "say": "They call her Button. She walks with a limp, and she is afraid of nothing.",
     "love": 2,
     "word": [
      "pet",
      "a lame lamb called Button"
     ]
    },
    {
     "label": "A goose with a bad temper",
     "to": "g_hide",
     "say": "They call him Deacon. He bites the banker, and nobody else.",
     "courage": 2,
     "word": [
      "pet",
      "a bad-tempered goose called Deacon"
     ]
    },
    {
     "label": "A puppy with enormous feet",
     "to": "g_hide",
     "say": "They call him Moses, because he was found in the bulrushes. He sleeps on everybody.",
     "faith": 2,
     "word": [
      "pet",
      "a big-footed dog called Moses"
     ]
    }
   ],
   "sound": "steps",
   "extra": []
  },
  "g_hide": {
   "kind": "game",
   "title": "Hide and Seek",
   "art": "home",
   "text": "\"Play with us!\" shout two voices. \"Hide and seek! We hide, and you find us. No peeking, Papa!\"\n\n\"I will do my best not to,\" says James gravely.",
   "game": "hide",
   "win": "bedtime",
   "gain": "love",
   "item": "cake",
   "skip": "Call everybody in to supper, and go on",
   "sound": "giggle-ahead"
  },
  "bedtime": {
   "kind": "story",
   "title": "Tell It Again",
   "art": "home",
   "text": "Bedtime. Four people and {pet}, all in one bed.\n\n\"Mama,\" says Tanya, \"tell the story. The old one, from the school.\"\n\nSo Sara tells it.\n\n\"{tale}\"\n\nThere is a small silence.\n\n\"Is it true?\" asks little James.",
   "choices": [
    {
     "label": "\"Every word of it.\"",
     "to": "storm",
     "say": "\"I knew it,\" he says, and he is asleep before she can kiss him.",
     "faith": 2
    },
    {
     "label": "\"It is the kind of true that you can only hear.\"",
     "to": "storm",
     "say": "Little James listens as hard as he can. \"I hear it,\" he says.",
     "wisdom": 2
    },
    {
     "label": "\"It is as true as I love you.\"",
     "to": "storm",
     "say": "\"That's a lot,\" says little James, satisfied.",
     "love": 2
    }
   ],
   "sound": "crickets",
   "extra": []
  },
  "storm": {
   "kind": "story",
   "title": "The Last Outlaw",
   "art": "storm",
   "text": "It is 1884. Tanya is eight, and little James is five. Thunder walks up and down the valley.\n\nThe gate bell rings. Nobody visits on a night like this.\n\n\"James Michael!\" a man roars above the rain. \"I'm Amos Crow! My brother Silas died in prison. Come out and answer for it!\"\n\nLittle James takes hold of his father's hand. \"Papa, I'm scared.\"",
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
     "say": "Sara takes down her hickory cane. Her thumb finds {carving}. James takes down his staff. They have not forgotten a thing.",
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
   "text": "Sara and James step out into the weather. Behind them, two small voices begin to sing \"{song},\" and they do not stop.\n\nRain is loud, but it draws the shape of everything it falls on. The roof. The gate. The hat of Amos Crow.\n\nThey hung that bell for anyone who needed them, day or night.",
   "choices": [
    {
     "label": "Stand together",
     "to": "b_amos",
     "say": "Shoulder to shoulder, the way it has always been.",
     "courage": 2
    },
    {
     "label": "Tell Amos that you are sorry about his brother",
     "to": "b_amos",
     "say": "\"We prayed for Silas every night,\" Sara calls. The boots stop in the mud.",
     "love": 3
    },
    {
     "label": "Listen to the rain, and find where he stands",
     "to": "b_amos",
     "say": "The rain drums on a hat brim. \"By the gate,\" James whispers. \"And he is shaking.\"",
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
   "win": "soup",
   "won": "Amos slips in the mud, and cannot rise. James holds out a hand, and pulls him up. \"Come in out of the rain,\" he says.",
   "peace": "Amos Crow drops his pistol in the mud, and weeps. \"He was all the family I had.\" James holds out a hand. \"Come in out of the rain,\" he says.",
   "sound": "thunder"
  },
  "soup": {
   "kind": "story",
   "title": "Four Bowls of Soup",
   "art": "kitchen",
   "text": "Amos Crow sits in the kitchen and drips on the floor. He does not know what to do with his hands.\n\nLittle James looks at him for a long time. Then he climbs down from his chair, and goes away, and comes back with something.\n\nWhat does he bring?",
   "choices": [
    {
     "label": "His own blanket",
     "to": "morning",
     "say": "\"You can borrow it,\" says little James. \"It's good for sad.\" Amos holds it all night.",
     "love": 3
    },
    {
     "label": "The big Bible, nearly as large as he is",
     "to": "morning",
     "say": "\"Papa reads it with his fingers,\" says little James. So James reads aloud until dawn, and Amos eats four bowls of soup.",
     "faith": 3
    },
    {
     "label": "A chair, to sit beside him",
     "to": "morning",
     "say": "He does not say anything at all. He just sits there, swinging his feet, so that Amos will not be alone.",
     "wisdom": 3
    }
   ],
   "sound": "fire",
   "extra": []
  },
  "morning": {
   "kind": "story",
   "title": "Morning",
   "art": "sunrise",
   "text": "In the morning the storm is gone, and every leaf is dripping. Nobody locked the door all night.\n\nAmos goes off to find the marshal, and an honest life. At the gate he stops, and he gently rings the bell.\n\nTanya and little James race out to the spring, with {pet} close behind. Sara leans on James's shoulder, and listens to them laugh.\n\n\"What shall we call our story,\" she asks, \"if anyone ever tells it?\"",
   "choices": [
    {
     "label": "\"By Faith, Not by Sight.\"",
     "to": "end",
     "say": "\"Yes,\" says James. \"That is the one.\"",
     "faith": 1
    },
    {
     "label": "\"A Threefold Cord.\"",
     "to": "end",
     "say": "\"That is a good name,\" says James. \"But I know a better one. By Faith, Not by Sight.\"",
     "love": 1
    },
    {
     "label": "\"The Bell at the Gate.\"",
     "to": "end",
     "say": "\"I like that,\" says James. \"But let us call it what we have always walked by. By Faith, Not by Sight.\"",
     "wisdom": 1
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
   "text": "The century is almost over. The gate bell rings all day long now, because everyone in Mercy Creek is always coming by.\n\nTanya is twenty-three. She teaches in her mother's school, and she still has a very loud voice. She has never forgotten the first thing that her parents gave her, {gift}. James Michael the Third is twenty. He sings in the chapel that his grandfather built, and he makes the finest saddles in Colorado.\n\n{ending}\n\nSara's cane is worn thin now, but her thumb still finds {carving}. On Saturday evenings the two of them walk out to {place}, and they sing \"{song},\" and there is still a spot in the middle where their voices meet.\n\nAnd they still keep the promise that you wrote for them.\n\n\"{vow}\"\n\n\"And now abideth faith, hope, charity, these three; but the greatest of these is charity.\"\n\nThank you for playing By Faith, Not by Sight.",
   "choices": [],
   "sound": "wedding",
   "extra": [],
   "music": true,
   "ending": true
  }
 },
 "GAMES": {
  "match": {
   "type": "match",
   "name": "Memory Match",
   "unit": "stars",
   "how": "Six cards lie face down, three in the top row and three in the bottom row. Turn over a card in the top row, and then turn over a card in the bottom row. If the two cards match, you keep the pair. If not, both turn face down again, so remember where they were! Find all the pairs.",
   "yes": [
    "They match! You keep the pair.",
    "They match! \"What a memory!\" says Mister Ortega.",
    "Snap! They match."
   ],
   "no": "They do not match. Both cards turn face down again.",
   "cards": [
    [
     "a bell",
     "bell"
    ],
    [
     "a horse",
     "hooves"
    ],
    [
     "a baby",
     "baby"
    ],
    [
     "a clock",
     "tick"
    ],
    [
     "a bird",
     "birds"
    ],
    [
     "a fiddle",
     "fiddle"
    ],
    [
     "a storm",
     "thunder"
    ],
    [
     "a creek",
     "water"
    ],
    [
     "a campfire",
     "fire"
    ],
    [
     "a lamb",
     "lamb-ahead"
    ],
    [
     "a cricket",
     "crickets"
    ],
    [
     "a fish",
     "splash"
    ]
   ]
  },
  "fill": {
   "type": "quiz",
   "name": "Fill in the Blank",
   "n": 6,
   "unit": "blanks",
   "how": "Each line of a hymn or a Bible verse has one word missing. Choose the word that belongs in the blank.",
   "yes": [
    "Yes! The line is whole again.",
    "That is the word.",
    "You can almost hear the choir."
   ],
   "no": "Not quite.",
   "rounds": [
    [
     "\"Amazing grace! how sweet the... blank.\"",
     [
      "Sound",
      "Honey",
      "Morning"
     ],
     null
    ],
    [
     "\"I once was... blank... but now am found.\"",
     [
      "Lost",
      "Late",
      "Tired"
     ],
     null
    ],
    [
     "\"This is my story, this is my... blank.\"",
     [
      "Song",
      "Supper",
      "House"
     ],
     null
    ],
    [
     "\"Rock of Ages... blank... for me.\"",
     [
      "Cleft",
      "Roll",
      "Wait"
     ],
     null
    ],
    [
     "\"What a friend we have in... blank.\"",
     [
      "Jesus",
      "Gideon",
      "Town"
     ],
     null
    ],
    [
     "\"Abide with me; fast falls the... blank.\"",
     [
      "Eventide",
      "Rain",
      "Curtain"
     ],
     null
    ],
    [
     "\"Holy, holy, holy! Lord God... blank.\"",
     [
      "Almighty",
      "Tomorrow",
      "Together"
     ],
     null
    ],
    [
     "\"A soft answer turneth away... blank.\"",
     [
      "Wrath",
      "Visitors",
      "Sheep"
     ],
     null
    ],
    [
     "\"And God said, Let there be... blank.\"",
     [
      "Light",
      "Bread",
      "Quiet"
     ],
     null
    ],
    [
     "\"For God so loved the... blank.\"",
     [
      "World",
      "Mountains",
      "Sabbath"
     ],
     null
    ],
    [
     "\"Blessed are the... blank... for they shall be called the children of God.\"",
     [
      "Peacemakers",
      "Shoemakers",
      "Early risers"
     ],
     null
    ],
    [
     "\"The heavens declare the... blank... of God.\"",
     [
      "Glory",
      "Weather",
      "Distance"
     ],
     null
    ]
   ]
  },
  "cross": {
   "type": "cross",
   "name": "Crossword",
   "unit": "answers",
   "how": "Answer each crossword clue. Every answer gives you one letter for the final word. The letters come in mixed up order. At the end, use your letters and one last clue to find the final answer.",
   "yes": [
    "It fits!",
    "Right across the squares.",
    "That's the word."
   ],
   "no": "That one does not fit.",
   "puzzles": [
    {
     "final": "Grace",
     "clue": "It is a gift from God that nobody can earn, and it is in the name of a song.",
     "wrong": [
      "Peace",
      "Honey"
     ],
     "rows": [
      [
       "Beans and flowers grow here.",
       [
        "Garden",
        "Kettle",
        "Pillow"
       ],
       1
      ],
      [
       "It runs all the way to the sea.",
       [
        "River",
        "Table",
        "Spoon"
       ],
       1
      ],
      [
       "The day before Sunday.",
       [
        "Saturday",
        "Thursday",
        "Birthday"
       ],
       2
      ],
      [
       "It is made of wax, and it gives light.",
       [
        "Candle",
        "Basket",
        "Button"
       ],
       1
      ],
      [
       "Bees make it.",
       [
        "Honey",
        "Bread",
        "Cloth"
       ],
       4
      ]
     ]
    },
    {
     "final": "Faith",
     "clue": "We walk by it, and not by sight.",
     "wrong": [
      "Trail",
      "Music"
     ],
     "rows": [
      [
       "It crackles in the stove.",
       [
        "Fire",
        "Snow",
        "Milk"
       ],
       1
      ],
      [
       "Gideon the mule loves to eat them.",
       [
        "Oats",
        "Hats",
        "Keys"
       ],
       2
      ],
      [
       "It hangs from the roof in winter, cold and sharp.",
       [
        "Icicle",
        "Ladder",
        "Violin"
       ],
       1
      ],
      [
       "A train runs on it.",
       [
        "Track",
        "Bread",
        "Cloud"
       ],
       1
      ],
      [
       "James turns it around in his hands when he is nervous.",
       [
        "Hat",
        "Cow",
        "Pie"
       ],
       1
      ]
     ]
    },
    {
     "final": "Light",
     "clue": "God made it on the very first day.",
     "wrong": [
      "Birds",
      "Fruit"
     ],
     "rows": [
      [
       "A baby sheep.",
       [
        "Lamb",
        "Calf",
        "Duck"
       ],
       1
      ],
      [
       "A pen needs it.",
       [
        "Ink",
        "Jam",
        "Oil"
       ],
       1
      ],
      [
       "You cross a river on it.",
       [
        "Bridge",
        "Pillow",
        "Carrot"
       ],
       5
      ],
      [
       "It neighs, and it pulls the coach.",
       [
        "Horse",
        "Goose",
        "Mouse"
       ],
       1
      ],
      [
       "You wear it on your foot.",
       [
        "Boot",
        "Comb",
        "Belt"
       ],
       4
      ]
     ]
    },
    {
     "final": "Bread",
     "clue": "Abigail bakes it with rosemary.",
     "wrong": [
      "Cakes",
      "Stews"
     ],
     "rows": [
      [
       "It rings in the steeple.",
       [
        "Bell",
        "Bird",
        "Drum"
       ],
       1
      ],
      [
       "James can tie a good loop in it.",
       [
        "Rope",
        "Nail",
        "Wood"
       ],
       1
      ],
      [
       "It buzzes from flower to flower.",
       [
        "Bee",
        "Cat",
        "Owl"
       ],
       2
      ],
      [
       "A red fruit that keeps well all winter.",
       [
        "Apple",
        "Peach",
        "Melon"
       ],
       1
      ],
      [
       "You sit on it when you ride a horse.",
       [
        "Saddle",
        "Bucket",
        "Mitten"
       ],
       3
      ]
     ]
    },
    {
     "final": "Hope",
     "short": true,
     "clue": "It stands between faith and charity.",
     "wrong": [
      "Gold",
      "Rain"
     ],
     "rows": [
      [
       "It has five fingers.",
       [
        "Hand",
        "Foot",
        "Nose"
       ],
       1
      ],
      [
       "It is full of pages.",
       [
        "Book",
        "Lamp",
        "Door"
       ],
       2
      ],
      [
       "A sweet thing with a crust.",
       [
        "Pie",
        "Egg",
        "Tea"
       ],
       1
      ],
      [
       "A bird builds it.",
       [
        "Nest",
        "Barn",
        "Boat"
       ],
       2
      ]
     ]
    },
    {
     "final": "Love",
     "short": true,
     "clue": "It is patient and kind, and it is the greatest of all.",
     "wrong": [
      "Time",
      "Luck"
     ],
     "rows": [
      [
       "It falls from a tree in autumn.",
       [
        "Leaf",
        "Snow",
        "Bell"
       ],
       1
      ],
      [
       "You button it up when it is cold.",
       [
        "Coat",
        "Boat",
        "Ring"
       ],
       2
      ],
      [
       "Fish swim in it, and it flows.",
       [
        "River",
        "Attic",
        "Stove"
       ],
       3
      ],
      [
       "A hen lays it.",
       [
        "Egg",
        "Pea",
        "Nut"
       ],
       1
      ]
     ]
    },
    {
     "final": "Home",
     "short": true,
     "clue": "It is the best place at the end of a long road.",
     "wrong": [
      "Mine",
      "Jail"
     ],
     "rows": [
      [
       "It drives in the nails.",
       [
        "Hammer",
        "Needle",
        "Pencil"
       ],
       1
      ],
      [
       "You knock on it.",
       [
        "Door",
        "Soup",
        "Rose"
       ],
       2
      ],
      [
       "Gideon is one.",
       [
        "Mule",
        "Frog",
        "Lamb"
       ],
       1
      ],
      [
       "It has roots and branches.",
       [
        "Tree",
        "Hill",
        "Barn"
       ],
       3
      ]
     ]
    },
    {
     "final": "Song",
     "short": true,
     "clue": "Sara and James share one, and their voices meet in the middle.",
     "wrong": [
      "Coat",
      "Boat"
     ],
     "rows": [
      [
       "It twinkles in the night sky.",
       [
        "Star",
        "Frog",
        "Leaf"
       ],
       1
      ],
      [
       "You eat it hot, with a spoon.",
       [
        "Soup",
        "Nail",
        "Hats"
       ],
       2
      ],
      [
       "It is round, and it lights the night.",
       [
        "Moon",
        "Cave",
        "Well"
       ],
       4
      ],
      [
       "It croaks, and it jumps.",
       [
        "Frog",
        "Lamb",
        "Wren"
       ],
       4
      ]
     ]
    }
   ]
  },
  "trivia": {
   "type": "quiz",
   "name": "Trivia",
   "n": 6,
   "unit": "questions",
   "how": "Answer questions about the Bible and the old days.",
   "yes": [
    "Right!",
    "Hammers bang on the boards. That means yes!",
    "\"How did you know that?\""
   ],
   "no": "Good try.",
   "rounds": [
    [
     "Who built an ark, and filled it with animals?",
     [
      "Noah",
      "Moses",
      "Peter"
     ],
     null
    ],
    [
     "Who had a coat of many colors?",
     [
      "Joseph",
      "Samuel",
      "Paul"
     ],
     null
    ],
    [
     "How many smooth stones did David choose from the brook?",
     [
      "Five",
      "Twelve",
      "One"
     ],
     null
    ],
    [
     "Who was swallowed by a great fish?",
     [
      "Jonah",
      "Daniel",
      "Adam"
     ],
     null
    ],
    [
     "What is the first book of the Bible?",
     [
      "Genesis",
      "Psalms",
      "Matthew"
     ],
     null
    ],
    [
     "The walls of which city fell down flat?",
     [
      "Jericho",
      "Bethlehem",
      "Nineveh"
     ],
     null
    ],
    [
     "Who was thrown into a den of lions?",
     [
      "Daniel",
      "Joshua",
      "Luke"
     ],
     null
    ],
    [
     "In what town was Jesus born?",
     [
      "Bethlehem",
      "Rome",
      "Jericho"
     ],
     null
    ],
    [
     "Who invented the raised dots that blind people read?",
     [
      "Louis Braille",
      "George Washington",
      "Johnny Appleseed"
     ],
     null
    ],
    [
     "Which blind woman wrote the words of \"Blessed Assurance\"?",
     [
      "Fanny Crosby",
      "Betsy Ross",
      "Clara Barton"
     ],
     null
    ],
    [
     "What joined the east and the west of America in 1869?",
     [
      "The railroad",
      "A very long rope",
      "The telephone"
     ],
     null
    ],
    [
     "What did the riders of the Pony Express carry?",
     [
      "The mail",
      "Milk",
      "Passengers"
     ],
     null
    ]
   ]
  },
  "hunt": {
   "type": "hunt",
   "name": "Word Hunt",
   "n": 5,
   "unit": "words",
   "how": "A word is hiding in a row of letters. Listen to the letters, and choose the word that is there, spelled in order. If you miss it, somebody gives you a clue, and you may try again.",
   "yes": [
    "Found it!",
    "\"There it is!\" shouts Tanya.",
    "You caught it!"
   ],
   "no": "That word is not in there.",
   "rounds": [
    [
     "LAMB",
     [
      "LAMP",
      "LIMB"
     ],
     "Tanya says, \"It is soft, and it says maa.\""
    ],
    [
     "BELL",
     [
      "BALL",
      "BELT"
     ],
     "Sara says, \"We hung one at the gate.\""
    ],
    [
     "SONG",
     [
      "SING",
      "LONG"
     ],
     "James says, \"Your mother and I have one of our own.\""
    ],
    [
     "BREAD",
     [
      "BEARD",
      "BROAD"
     ],
     "Abigail says, \"I put rosemary in mine.\""
    ],
    [
     "MULE",
     [
      "MILE",
      "MOLE"
     ],
     "Molly says, \"Gideon is a very old one.\""
    ],
    [
     "CANE",
     [
      "CAVE",
      "CAKE"
     ],
     "Sara says, \"It goes tap, tap, tap in front of me.\""
    ],
    [
     "STAR",
     [
      "STIR",
      "SCAR"
     ],
     "James says, \"It shines at night, high up.\""
    ],
    [
     "HEART",
     [
      "EARTH",
      "HEARD"
     ],
     "Abigail says, \"It goes thump, and it is where love lives.\""
    ],
    [
     "CREEK",
     [
      "CHEEK",
      "CREAK"
     ],
     "Molly says, \"It is in the name of our town.\""
    ],
    [
     "PRAY",
     [
      "PLAY",
      "TRAY"
     ],
     "James says, \"We do it every night, all four of us.\""
    ]
   ]
  },
  "ears": {
   "type": "quiz",
   "name": "Molly's Guessing Game",
   "n": 5,
   "unit": "sounds",
   "how": "Molly tells you what she hears. You say what it is.",
   "yes": [
    "\"You got it!\" Molly claps.",
    "\"How do you do that?\" says Molly.",
    "\"Right again, Miss Sara!\""
   ],
   "no": "\"No, silly!\" Molly giggles.",
   "rounds": [
    [
     "\"It goes tap, tap, tap, very fast, high up in a tree.\"",
     [
      "A woodpecker",
      "A squirrel",
      "A rabbit"
     ],
     "peck"
    ],
    [
     "\"It chirps all night long, and it stops when you walk by.\"",
     [
      "A cricket",
      "An owl",
      "A mouse"
     ],
     "crickets"
    ],
    [
     "\"It laughs over stones, and it never stops talking.\"",
     [
      "A creek",
      "A teakettle",
      "A schoolteacher"
     ],
     "water"
    ],
    [
     "\"It howls and moans, and it steals hats, but nobody has ever touched it.\"",
     [
      "The wind",
      "A wolf",
      "A train"
     ],
     "wind"
    ],
    [
     "\"Clip, clop, clip, clop, and then a snort.\"",
     [
      "A horse",
      "A goose",
      "A wagon wheel"
     ],
     "hooves"
    ],
    [
     "\"It says one word, dong, and the whole town listens.\"",
     [
      "The church bell",
      "The mayor",
      "The blacksmith"
     ],
     "bell"
    ],
    [
     "\"It walks up and down the sky and grumbles, and then we all get wet.\"",
     [
      "Thunder",
      "Grandfather",
      "A bear"
     ],
     "thunder"
    ]
   ]
  },
  "lamb": {
   "type": "seek",
   "name": "The Lost Lamb",
   "unit": "stars",
   "thing": "The lamb's bell",
   "sound": "lamb",
   "how": "A little bell rings where the lamb is. Step left, ahead or right until you reach it. You hear the bell on the side where the lamb is, and the words tell you too.",
   "found": "Your hand touches warm wool. \"Maa!\" says the lamb, and leans on your knee."
  },
  "bells": {
   "type": "tune",
   "name": "The Chapel Bells",
   "unit": "tunes",
   "notes": [
    "Low bell",
    "Middle bell",
    "High bell"
   ],
   "sounds": [
    "note-low",
    "note-mid",
    "note-high"
   ],
   "how": "Three bells hang in the steeple: low, middle and high. Hear a tune, and then ring it back in the same order.",
   "yes": [
    "The tune rolls out over the valley.",
    "Down in the street, somebody starts to hum it."
   ],
   "no": "Clang! The bells tangle."
  },
  "harness": {
   "type": "quiz",
   "name": "Hands That See",
   "n": 5,
   "unit": "pieces",
   "how": "James puts a piece from his bench into your hands. Feel it, and say what it is.",
   "yes": [
    "\"You have good hands,\" says James.",
    "\"Right! I could use you in the shop.\"",
    "\"Exactly so.\""
   ],
   "no": "\"Close,\" says James kindly.",
   "rounds": [
    [
     "Two long, thin straps, worn soft in the middle, where a driver's fingers hold them.",
     [
      "Reins",
      "A belt",
      "Shoelaces"
     ],
     null
    ],
    [
     "A curved piece of iron with seven small holes. It is heavy, and open at one end.",
     [
      "A horseshoe",
      "A door handle",
      "A soup ladle"
     ],
     "hit"
    ],
    [
     "A big oval, stuffed with straw. It is made to go around a mule's neck.",
     [
      "A collar",
      "A pillow",
      "A boot"
     ],
     null
    ],
    [
     "A short wooden handle, with a sharp steel point for making holes in leather.",
     [
      "An awl",
      "A spoon",
      "A comb"
     ],
     null
    ],
    [
     "It is round and hard, it smells of honey, and thread slides over it.",
     [
      "A lump of beeswax",
      "A biscuit",
      "A river stone"
     ],
     null
    ],
    [
     "A cold metal bar with a ring at each end. It goes in a horse's mouth.",
     [
      "A bit",
      "A key",
      "A fork"
     ],
     null
    ],
    [
     "It is stiff and full of bristles. Gideon sighs when he hears it coming.",
     [
      "A brush",
      "A hedgehog",
      "A broom"
     ],
     null
    ]
   ]
  },
  "riddles": {
   "type": "quiz",
   "name": "Riddles at School",
   "n": 5,
   "unit": "riddles",
   "how": "The children take turns to ask Miss Sara a riddle. Help her answer.",
   "yes": [
    "The children groan. She knew it!",
    "\"Nobody ever gets that one!\"",
    "Eleven pairs of feet stamp on the floor."
   ],
   "no": "The children cheer. They fooled you!",
   "rounds": [
    [
     "\"What has hands, but cannot clap?\"",
     [
      "A clock",
      "A glove",
      "A baby"
     ],
     "tick"
    ],
    [
     "\"What gets wetter the more it dries?\"",
     [
      "A towel",
      "A well",
      "A fish"
     ],
     null
    ],
    [
     "\"What has a neck, but no head?\"",
     [
      "A bottle",
      "A turtle",
      "A river"
     ],
     null
    ],
    [
     "\"What can you keep after you give it to somebody?\"",
     [
      "Your word",
      "Your lunch",
      "Your hat"
     ],
     null
    ],
    [
     "\"What has teeth, but never eats?\"",
     [
      "A comb",
      "A mule",
      "A pie"
     ],
     null
    ],
    [
     "\"What goes up when the rain comes down?\"",
     [
      "An umbrella",
      "A frog",
      "A bucket"
     ],
     "thunder"
    ],
    [
     "\"What is so easy to break that saying its name breaks it?\"",
     [
      "Silence",
      "An egg",
      "A promise"
     ],
     null
    ]
   ]
  },
  "tale": {
   "type": "weave",
   "name": "Tell the Children a Story",
   "word": "tale",
   "how": "Miss Sara begins a story, and you choose what happens. There are no wrong answers. The game will remember your story.",
   "end": "There is a long, happy sigh. \"Tell it again tomorrow,\" says Molly.",
   "steps": [
    [
     "\"Once there was...\" Who is the story about?",
     [
      [
       "A small lamp that was afraid of the dark",
       "Once there was a small lamp that was afraid of the dark."
      ],
      [
       "A mule who wished he could sing",
       "Once there was a mule who wished with all his heart that he could sing."
      ],
      [
       "A star that fell into a well",
       "Once there was a star that fell, by accident, into a very deep well."
      ]
     ]
    ],
    [
     "And then what happened?",
     [
      [
       "It met a friend who needed help",
       "One night a stranger came by, more lost and more lonely than anybody."
      ],
      [
       "A great storm came",
       "Then came a storm so loud that even the mountains hid their faces."
      ],
      [
       "It heard somebody praying",
       "And then, very softly, it heard a child saying her prayers."
      ]
     ]
    ],
    [
     "And how did it end?",
     [
      [
       "Everybody sang",
       "So it opened its heart, and out came music, and the whole valley sang along till morning."
      ],
      [
       "It found its way home",
       "And love showed it the way home, one step at a time, and the door was open."
      ],
      [
       "It was brave, even though it was small",
       "It was small, and it was scared, and it was brave anyway. And that was enough."
      ]
     ]
    ]
   ]
  },
  "bread": {
   "type": "quiz",
   "name": "Rosemary Bread",
   "n": 5,
   "unit": "steps",
   "ordered": true,
   "how": "Abigail tells you her recipe, once. Wake the yeast in warm water. Mix in the flour and salt. Knead it. Let it rise. Rub rosemary on top. Then bake it, and tap it to hear if it is done.",
   "yes": [
    "\"That's it, dear,\" says Abigail.",
    "The kitchen smells better already.",
    "\"You were listening!\""
   ],
   "no": "\"Oh, bless you, no,\" laughs Abigail.",
   "rounds": [
    [
     "The bowl is empty. What comes first?",
     [
      "Wake the yeast in warm water",
      "Rub on the rosemary",
      "Light the lamp"
     ],
     "water"
    ],
    [
     "The yeast is bubbling. What goes in now?",
     [
      "Flour and salt",
      "Coffee and an egg shell",
      "Three spoons of pepper"
     ],
     null
    ],
    [
     "You have a big sticky lump. What do you do with it?",
     [
      "Knead it until it is smooth",
      "Drop it out of the window",
      "Bake it right away"
     ],
     "steps"
    ],
    [
     "The dough is smooth and springy. Now what?",
     [
      "Let it rest and rise",
      "Knead it until Tuesday",
      "Add more water"
     ],
     null
    ],
    [
     "It has puffed up like a cloud. What goes on top?",
     [
      "Rosemary",
      "Beeswax",
      "Gideon's oats"
     ],
     null
    ],
    [
     "You take it from the oven. How can you tell that it is done?",
     [
      "Tap it, and it sounds hollow",
      "Ask it politely",
      "Look at the clock"
     ],
     "cane"
    ]
   ]
  },
  "dance": {
   "type": "cue",
   "name": "The Fourth of July Dance",
   "n": 6,
   "unit": "steps",
   "choices": [
    "Twirl",
    "Bow",
    "Skip together"
   ],
   "how": "Dance by ear. When the fiddle goes up high, twirl. When it goes down low, bow. When it plays quick little notes, skip together.",
   "yes": [
    "Skirts swish. Perfect!",
    "\"Look at those two!\" somebody calls.",
    "Your feet are laughing.",
    "Round and round you go."
   ],
   "no": "Oops! Toes! You both laugh.",
   "rounds": [
    [
     "The fiddle climbs up, up, up high!",
     0,
     "fiddle-high"
    ],
    [
     "The fiddle slides down, down, down low.",
     1,
     "fiddle-low"
    ],
    [
     "The fiddle plays quick little notes, like rain on a tin roof.",
     2,
     "fiddle"
    ],
    [
     "Up it goes, high as a lark!",
     0,
     "fiddle-high"
    ],
    [
     "Down it goes, deep as a well.",
     1,
     "fiddle-low"
    ],
    [
     "Quick, quick, quick go the notes!",
     2,
     "fiddle"
    ]
   ]
  },
  "fire": {
   "type": "quiz",
   "name": "The Bucket Line",
   "n": 4,
   "unit": "flames",
   "how": "The whole town passes buckets to you. Listen to the fire, and throw the water where it is loudest.",
   "yes": [
    "Hiss! The flames sink down.",
    "Steam rolls over you. Good throw!",
    "\"Another bucket!\" shouts Mister Ortega."
   ],
   "no": "Splash! That was not the biggest one.",
   "rounds": [
    [
     "By the door it crackles. At the window it roars like a train. On the step it only smokes.",
     [
      "The window",
      "The door",
      "The step"
     ],
     "fire"
    ],
    [
     "The roof ticks as it cools. The wood pile snaps a little. The door booms like a drum.",
     [
      "The door",
      "The roof",
      "The wood pile"
     ],
     "fire"
    ],
    [
     "The fence whispers. The wood pile howls. The window hisses softly.",
     [
      "The wood pile",
      "The fence",
      "The window"
     ],
     "fire"
    ],
    [
     "The step is quiet. The bell post pops now and then. The roof growls and grumbles, louder and louder.",
     [
      "The roof",
      "The bell post",
      "The step"
     ],
     "fire"
    ],
    [
     "The porch thunders. The door sighs. The fence crackles like paper.",
     [
      "The porch",
      "The door",
      "The fence"
     ],
     "fire"
    ]
   ]
  },
  "braille": {
   "type": "quiz",
   "name": "What Fingers Found",
   "n": 5,
   "unit": "letters",
   "ordered": true,
   "whole": true,
   "how": "A braille letter has two columns of three dots. On the left are dots 1, 2 and 3, from top to bottom. On the right are dots 4, 5 and 6. Remember these. A is dot 1. E is dots 1 and 5. R is dots 1, 2, 3 and 5. T is dots 2, 3, 4 and 5. W is dots 2, 4, 5 and 6. Read five letters, and find the secret word.",
   "yes": [
    "\"Yes!\" James whispers.",
    "Another letter!",
    "Your finger tingles."
   ],
   "no": "Sara feels it once more.",
   "rounds": [
    [
     "The first letter has dots 2, 4, 5 and 6.",
     [
      "W",
      "A",
      "E"
     ],
     "page"
    ],
    [
     "The second letter has only dot 1.",
     [
      "A",
      "T",
      "R"
     ],
     "page"
    ],
    [
     "The third letter has dots 2, 3, 4 and 5.",
     [
      "T",
      "E",
      "W"
     ],
     "page"
    ],
    [
     "The fourth letter has dots 1 and 5.",
     [
      "E",
      "A",
      "R"
     ],
     "page"
    ],
    [
     "The last letter has dots 1, 2, 3 and 5.",
     [
      "R",
      "W",
      "T"
     ],
     "page"
    ]
   ]
  },
  "fish": {
   "type": "cue",
   "name": "Catch Our Supper",
   "n": 6,
   "unit": "good moves",
   "choices": [
    "Wait",
    "Reel in",
    "Let out line"
   ],
   "how": "Fish by touch. If the line only trembles, wait. If the line goes slack, reel in. If the fish pulls hard, let out line, or it will snap.",
   "yes": [
    "Good hands!",
    "\"That's the way,\" says James.",
    "The water swirls. You still have him!"
   ],
   "no": "The fish almost gets away!",
   "rounds": [
    [
     "The line trembles, light as a moth.",
     0,
     "drip"
    ],
    [
     "The line goes slack and floppy. He is swimming toward you!",
     1,
     "splash"
    ],
    [
     "The rod bends double. He pulls like a mule!",
     2,
     "splash"
    ],
    [
     "Only a nibble. Tick, tick, on your fingertip.",
     0,
     "drip"
    ],
    [
     "All at once the line hangs loose.",
     1,
     "splash"
    ],
    [
     "He dives! The line sings, tight as a fiddle string!",
     2,
     "splash"
    ]
   ]
  },
  "maze": {
   "type": "maze",
   "name": "The Maze in the Dark",
   "unit": "turns",
   "n": 5,
   "how": "At each turn, go toward the running water. Water that only drips is a trick. Good headphones help, but the words tell you everything too.",
   "end": "The water is at your feet. You have found the way!"
  },
  "verses": {
   "type": "quiz",
   "name": "Finish the Verse",
   "n": 5,
   "unit": "verses",
   "how": "Seventy frightened people are praying. You begin a verse, and choose how it ends. With each one, their voices grow stronger.",
   "yes": [
    "Seventy voices say it with you.",
    "The windows hum with it.",
    "Even the children join in."
   ],
   "no": "Old Abigail gently helps you.",
   "rounds": [
    [
     "\"The Lord is my shepherd...\"",
     [
      "\"I shall not want.\"",
      "\"I shall not sleep.\"",
      "\"I shall buy a sheep.\""
     ],
     "pray"
    ],
    [
     "\"Be still, and know...\"",
     [
      "\"that I am God.\"",
      "\"that it is late.\"",
      "\"that winter is near.\""
     ],
     "pray"
    ],
    [
     "\"The Lord is my light and my salvation...\"",
     [
      "\"whom shall I fear?\"",
      "\"where is my hat?\"",
      "\"who has the lamp?\""
     ],
     "pray"
    ],
    [
     "\"Weeping may endure for a night...\"",
     [
      "\"but joy cometh in the morning.\"",
      "\"but bring a handkerchief.\"",
      "\"but the night is short.\""
     ],
     "pray"
    ],
    [
     "\"I can do all things...\"",
     [
      "\"through Christ which strengtheneth me.\"",
      "\"before breakfast.\"",
      "\"if I am not too tired.\""
     ],
     "pray"
    ],
    [
     "\"This is the day which the Lord hath made...\"",
     [
      "\"we will rejoice and be glad in it.\"",
      "\"we will do the washing.\"",
      "\"we will wait for a better one.\""
     ],
     "pray"
    ],
    [
     "\"Thy word is a lamp unto my feet...\"",
     [
      "\"and a light unto my path.\"",
      "\"and a boot upon my toe.\"",
      "\"and a stone upon my road.\""
     ],
     "pray"
    ]
   ]
  },
  "vows": {
   "type": "weave",
   "name": "Write Your Wedding Vows",
   "word": "vow",
   "how": "Sara and James write their promise together. You choose each line. There are no wrong answers. You will hear it at the wedding.",
   "end": "They say it over once more, and it is just right.",
   "steps": [
    [
     "\"I promise you...\" How does it begin?",
     [
      [
       "My hand on every road",
       "I promise you my hand on every road."
      ],
      [
       "The best of my bread, and the last of my bread",
       "I promise you the best of my bread, and the last of my bread too."
      ],
      [
       "My whole heart, just as it is",
       "I promise you my whole heart, just as it is, patches and all."
      ]
     ]
    ],
    [
     "\"I promise to...\" What comes next?",
     [
      [
       "Listen, even to your silence",
       "I promise to listen, even to your silence."
      ],
      [
       "Laugh with you every day",
       "I promise to laugh with you every day, and twice on the hard ones."
      ],
      [
       "Pray for you each morning",
       "I promise to say your name to God each morning, before I say my own."
      ]
     ]
    ],
    [
     "\"And when the night is long...\" How does it end?",
     [
      [
       "I will sing until morning",
       "And when the night is long, I will sing until morning."
      ],
      [
       "You will hear my step on the porch",
       "And when the night is long, you will hear my step on the porch, coming home."
      ],
      [
       "We will be in the dark together",
       "And when the night is long, we will be in the dark together, and it will not be dark at all."
      ]
     ]
    ]
   ]
  },
  "baby": {
   "type": "cue",
   "name": "What Does Baby Want?",
   "n": 6,
   "unit": "cries",
   "choices": [
    "Feed her",
    "Rock her to sleep",
    "Play with her"
   ],
   "how": "Every cry means something. Short, sharp cries mean hungry. A long, whiny, fading cry means sleepy. Squeaks and gurgles mean, play with me!",
   "yes": [
    "Instant peace. You are getting good at this!",
    "She sighs, and pats your nose.",
    "\"How did you know?\" whispers James."
   ],
   "no": "Waaah! Not that.",
   "rounds": [
    [
     "Wah! Wah! Wah! Short and sharp.",
     0,
     "cry-short"
    ],
    [
     "Waaaaah, long and whiny, fading away into a yawn.",
     1,
     "cry-long"
    ],
    [
     "Eee! Goo! Squeak!",
     2,
     "baby"
    ],
    [
     "Wah! Wah! And a very cross fist.",
     0,
     "cry-short"
    ],
    [
     "A long, tired, wobbly wail. She rubs her eyes.",
     1,
     "cry-long"
    ],
    [
     "Gurgle, gurgle, and two kicking feet.",
     2,
     "baby"
    ]
   ]
  },
  "hide": {
   "type": "seek",
   "name": "Hide and Seek",
   "unit": "stars",
   "thing": "The giggle",
   "sound": "giggle",
   "how": "Two small people are hiding, and they cannot stop giggling. Step left, ahead or right until you reach them. You hear the giggle on the side where they are, and the words tell you too.",
   "found": "\"Found you!\" Two warm little bodies tumble into your arms, laughing."
  }
 },
 "WORDS": {
  "carving": "a little wren",
  "song": "Amazing Grace",
  "place": "the old cottonwood tree",
  "tale": "Once there was a small lamp that was afraid of the dark. It learned that the dark was only waiting for a friend. And so the lamp shone, and the dark sat down beside it to listen.",
  "vow": "I promise you my hand on every road. I promise to listen, even to your silence. And when the night is long, I will sing until morning.",
  "house": "a wide porch with a swing",
  "pet": "a lame lamb called Button",
  "gift": "a song"
 },
 "MOVED": {
  "c2_visit": "c2",
  "store1b": "c2",
  "store2b": "c4"
 },
 "USUAL": {
  "faith": 31,
  "courage": 33,
  "wisdom": 28,
  "love": 48
 },
 "FOES": {
  "eli": {
   "name": "Eli",
   "strength": 18,
   "anger": 12,
   "hit": 4,
   "xp": 10,
   "money": 2,
   "about": "a frightened outlaw, hardly seventeen. His spurs rattle because his knees do."
  },
  "buck": {
   "name": "Buck Tanner",
   "strength": 38,
   "anger": 30,
   "hit": 6,
   "xp": 15,
   "money": 4,
   "about": "a big outlaw with a heavy step and a squeaking left boot."
  },
  "kate": {
   "name": "Copper Kate",
   "strength": 50,
   "anger": 40,
   "hit": 7,
   "xp": 20,
   "money": 6,
   "about": "a quick outlaw. The copper bells on her hatband give her away."
  },
  "pike": {
   "name": "Whisper Pike",
   "strength": 60,
   "anger": 50,
   "hit": 8,
   "xp": 25,
   "money": 6,
   "about": "an outlaw who never raises his voice. But he cannot see in the dark, and you do not need to."
  },
  "silas": {
   "name": "Silas Crow",
   "strength": 80,
   "anger": 70,
   "hit": 9,
   "xp": 40,
   "money": 10,
   "about": "the leader of the Crow gang. His watch ticks loudly, and his heart is hard."
  },
  "amos": {
   "name": "Amos Crow",
   "strength": 88,
   "anger": 74,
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
  "sunrise": "The sun rises between green hills, and the sky is pink and gold. There is a little brown house on the left, and a blue stream winds through the grass on the right. In the middle, Sara, in a purple dress, and James, in a brown coat and a tall hat, stand together with their white canes.",
  "stream": "Evening beside a mountain stream. A wide blue stream runs across the green grass in front, and a silver fish leaps out of it. Dark pine trees stand on both sides, with mountains behind them under a pink and lavender sky. Sara and James stand side by side at the water, with their white canes.",
  "dance": "A dance at night. A string of glowing yellow, red and blue lanterns hangs across a deep purple sky full of stars. Behind are four dark houses with glowing yellow windows. In the middle, on the brown ground, stand Sara in her purple dress and James in his brown coat and tall hat, ready to dance.",
  "kitchen": "A warm kitchen with wooden walls. On the left a black iron stove glows orange, with a pot on top. On the right is a table with two round loaves of bread, and above it a window that shows a blue sky. Sara and James stand in the middle, side by side.",
  "school": "Inside the schoolhouse. A big dark green board on the wall has A B C written on it in white chalk. Rows of small wooden desks stand on both sides, with children's heads showing above them. Sara and James stand in the middle, between the desks."
 },
 "SOUNDS": [
  "baby",
  "bell",
  "birds",
  "cane",
  "click",
  "crickets",
  "cry-long",
  "cry-short",
  "door",
  "drip",
  "fiddle",
  "fiddle-high",
  "fiddle-low",
  "fire",
  "giggle-ahead",
  "giggle-ahead-far",
  "giggle-left",
  "giggle-left-far",
  "giggle-right",
  "giggle-right-far",
  "grace",
  "guard",
  "hit",
  "hooves",
  "hurt",
  "hymn",
  "lamb-ahead",
  "lamb-ahead-far",
  "lamb-left",
  "lamb-left-far",
  "lamb-right",
  "lamb-right-far",
  "listen",
  "miracle",
  "note-high",
  "note-low",
  "note-mid",
  "page",
  "peace",
  "peck",
  "pray",
  "right",
  "rope",
  "splash",
  "steps",
  "thunder",
  "tick",
  "town",
  "victory",
  "water",
  "water-ahead",
  "water-left",
  "water-right",
  "wedding",
  "wind",
  "wrong"
 ]
};
