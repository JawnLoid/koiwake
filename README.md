# koiwake

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/JawnLoid/koiwake/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/JawnLoid/koiwake/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

Koiwake is a seven-round card duel on a sunset lake. Read your rival’s hand, play two cards in order and set up your next tide. Play a Quick Duel against Heron or take on four guardians in a Shrine Run.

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
* After a Quick Duel, D retries the same deal and Enter shuffles a new deck.

## Plan two tides

Choose a pair and check the forecast below your hand. It compares all six orders of two cards from the three you’ll keep. It uses the next tide and your outgoing Wake. Echo counts only when the rival has shown a pair.

Click Queue or press F to have those two cards selected after the draw. You can still change them. Press F again to cancel, or try a different pair, order or tide. Against Dragon, the narrow win below leaves Sun 8 and Leaf 3 for 15 power next tide.

## Tide Trials

Press T to play five single-turn puzzles. Beat Heron while keeping the indicated power for the following tide. Each deal has one solution among 40 combinations of card order and tide swap. A missed attempt gives a hint. Press Enter to retry or continue, or Esc to leave.

## Shrine Run

Press S at the title, then Enter to face Fox. Each guardian changes how you value a pair. Fox gains 3 for two odd ranks, Stag gains 3 for a shared suit, Owl gains 5 for a sum of 10, and Dragon gains 4 for starting on your Wake.

After a win, press Enter and choose a charm with 1 or 2. It lasts for the next duel. If you lose, Enter retries that shrine with the same cards and N deals a fresh hand without losing your progress. Esc at a gate or result screen ends the run.

![Leaf 7 before Moon 4 beats Dragon 21 to 20. Reversing the pair loses both Wake and Echo, dropping its power to 13.](screenshots/1-duel.jpg)

---

<sub>Entered on [make.fun](https://make.fun/?ref=wne42ndd&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
