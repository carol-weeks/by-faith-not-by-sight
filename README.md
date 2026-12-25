# By Faith, Not by Sight

An accessible role-playing game for Linux (NixOS), written in Python and GTK3, for **blind and sighted players**.

It is 1874 in the Colorado Territory. Sara Whitfield, a teacher, and James Michael the Second, a harness
maker eleven years older, are both blind. They meet on the road, fall in love, and face the Crow gang of
outlaws with courage, kindness and the grace of God. They marry, and raise Tanya and little James.

*"For we walk by faith, not by sight." (2 Corinthians 5:7)*

- 45 scenes, about 100 choices, six outlaws and four endings.
- Win each battle by fighting **or** by making peace. Outlaws you make peace with may help you later.
- Every page shows 3 choices at most, battles too: Strike and Speak peace come first, and More opens the next actions.
- A maze you find your way through by listening.
- You can't lose: Sara and James can always rise and try again. Three difficulty levels.
- The game saves by itself after every scene, and you can keep three more saved stories.

## Accessibility

- Every choice in the story is a multiple choice with 3 answers, never more. Each answer has a number key and a button.
- Works with screen readers such as Linda and Orca. Every button and setting is labeled. When no screen reader can read the game, it speaks with its own voice.
- Sound effects, and "Amazing Grace" as the music. Every sound is also described in words.
- Every picture has a full description, read after the story when the picture changes, or any time with P. Adjustable text size, and high contrast (yellow on black).

## Keys

| Key | Action |
|-----|--------|
| 1 to 9 | make a choice |
| R | repeat this page |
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
python3 test_game.py     # plays the whole game 1,350 times to check it
```

## Android

The Android app is in `mobile/`. It is made to work with TalkBack, and reads aloud by itself when TalkBack is off.
Download `ByFaithNotBySight.apk` from the Releases page, or build it with `cd mobile/android && nix-shell sdk.nix --run ./build.sh`.
`make_mobile.py` makes its story, pictures and sounds from the desktop game. `node mobile/test_rules.js` tests its rules.
Keep `mobile/android/release.keystore` and its password file safe. They are not in git, and updates must be signed with the same key.

## License

Copyright (C) 2026 carol.

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero
General Public License as published by the Free Software Foundation, either version 3 of the License, or
(at your option) any later version. See [LICENSE](LICENSE).

Bible verses are from the King James Version. All sounds are made by the program. The tune "New Britain" is in the public domain.
