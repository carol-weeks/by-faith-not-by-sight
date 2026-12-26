# By Faith, Not by Sight

An accessible role-playing game for Linux (NixOS), written in Python and GTK3, for **blind and sighted players**.

It is 1874 in the Colorado Territory. Sara Whitfield, a teacher, and James Michael the Second, a harness
maker eleven years older, are both blind. They meet on the road, fall in love, and face the Crow gang of
outlaws with courage, kindness and the grace of God. They marry, and raise Tanya and little James.

*"For we walk by faith, not by sight." (2 Corinthians 5:7)*

- You help to tell the story. Every part of it asks you a question, with 3 choices.
- The story remembers you: a carving, a song, a favorite place, a bedtime story and your own wedding vows come back later, and in your ending.
- 82 scenes, six outlaws and four endings. How you play decides your ending.
- 21 mini games, all playable by ear: Molly's Guessing Game, The Lost Lamb, The Chapel Bells, Hands That See, Riddles at School, Tell the Children a Story, Rosemary Bread, The Fourth of July Dance, The Bucket Line, What Fingers Found, Catch Our Supper, The Maze in the Dark, Finish the Verse, Write Your Wedding Vows, What Does Baby Want?, Hide and Seek, Memory Match, Trivia, Word Hunt, Crossword and Fill in the Blank.
- Before each mini game you can play it, play a shorter and easier one, or go on with the story. You can also play them any time from the title page.
- Win each battle by fighting **or** by making peace. Outlaws you make peace with may help you later.
- Battles show 3 choices at most too: Strike and Speak peace come first, and More opens the next actions.
- You can't lose: Sara and James can always rise and try again. Three difficulty levels.
- The game saves by itself after every scene, and you can keep three more saved stories.

## Accessibility

- Every story choice is a multiple choice with 3 answers. Each answer has a number key and a button.
- Works with screen readers such as Linda and Orca. Every button and setting is labeled. When no screen reader can read the game, it speaks with its own voice.
- Sound effects, and "Amazing Grace" as the music. Every sound is also described in words.
- Every picture has a full description, read after the story when the picture changes, or any time with P. Adjustable text size, and high contrast (yellow on black).

## Keys

| Key | Action |
|-----|--------|
| 1 to 9 | make a choice |
| R | repeat this page |
| L | in a mini game, hear the sounds again |
| T | status: health, grace, virtues and bag |
| J | journal |
| P | describe the picture |
| M | music on or off |
| Escape | stop speaking |
| F1 or H | help |
| F2 | settings |
| S | save your story |
| Ctrl+S, Ctrl+N, Ctrl+Q | save, title page, quit |

## Build and run

```sh
nix-build
./result/bin/by-faith-not-by-sight
```

For development:

```sh
nix-shell --run "python3 by_faith.py"
python3 test_game.py     # plays every mini game and the whole story many times to check them
```

## Android

The Android app is in `mobile/`. It is made to work with TalkBack, and reads aloud by itself when TalkBack is off.
Download `ByFaithNotBySight.apk` from the Releases page, or build it with `cd mobile/android && nix-shell sdk.nix --run ./build.sh`.
`make_mobile.py` makes its story, pictures and sounds from the desktop game. `node mobile/test_rules.js` tests its rules.
Keep `mobile/android/release.keystore` and its password file safe. They are not in git, and updates must be signed with the same key.

## License

Copyright (C) 2026 Carol and Josh (jhdrummer3).

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero
General Public License as published by the Free Software Foundation, either version 3 of the License, or
(at your option) any later version. See [LICENSE](LICENSE).

Bible verses are from the King James Version. All sounds are made by the program. The tune "New Britain" is in the public domain.
