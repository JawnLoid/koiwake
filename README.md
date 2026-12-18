# koiwake

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/JawnLoid/koiwake/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/JawnLoid/koiwake/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Koiwake is a seven-round card duel on a sunset lake. Read Heron’s hand, play two guardian cards in order and set up your next tide.

## Run it

```sh
node serve.ts
# Open http://localhost:8080
```

Use Node 22.18 or newer. Run `node --test test/duel.test.mjs` to exercise the rules and replay fixtures.

## At the pond

Pick two cards with the mouse or keys 1–5. Press Enter to commit, then Enter to draw. Both hands are public. The lead alternates and wins tied power. The seven prizes total 23 points.

* Add your two ranks, then add 2 for each card matching the tide.
* Matching ranks add 5. Neighbors add 3. A 1 with a 9 adds 8. Sharing a suit adds 4 on top.
* Your second card leaves a Wake. Start your next pair with that suit for +4. Press R to reverse your pair and compare the power before you commit.
* Once per duel, E swaps the current and next tide suits. You can undo the swap before committing. Try it after Heron has exposed a strong pair.
* H opens the rules, J shows the tide log and M toggles sound.
* After a win or loss, D retries the same deal. Enter shuffles a new deck.

![Playing Leaf before Moon wins 26 to 24. Reversing the pair loses the Wake bonus.](screenshots/1-duel.jpg)

---

<sub>Entered on [make.fun](https://make.fun/?ref=wne42ndd&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
