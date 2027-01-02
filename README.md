# Poker Hand Analyzer

A free study tool for No-Limit Texas Hold'em that runs entirely in your browser: analyse hands, solve
spots, track your results, train and learn.

**[Open the app](https://hkuegel.github.io/poker-hand-analyzer-app/)** – no installation, no account.

## What it does

| Page        | Use it to                                                                       |
| ----------- | ------------------------------------------------------------------------------- |
| Analyzer    | enter a hand street by street, see ranges, equity and a suggestion with reasons |
| Equity      | compare two to six hands or ranges                                              |
| Ranges      | see what a range hits on a board, and keep a library of ranges                  |
| Solver      | solve heads-up turn and river spots, your own or one of 21 examples             |
| Preflop     | look up, compare and edit preflop charts                                        |
| Tournament  | get push/fold ranges, ICM values and bubble factors                             |
| Tracker     | import PokerStars and GGPoker hands, review your decisions, find leaks          |
| Trainer     | practise eight drills with spaced repetition                                    |
| Lessons     | take 18 lessons with quizzes, and look up terms                                 |
| Calculators | work out odds, bluffs, outs, bet sizes, variance and combos                     |

## First steps

- **New to the theory?** Start with Lessons, then practise in the Trainer.
- **Want to look around?** Tracker > Import > "Load demo hands" fills the tracker with sample hands.
- **Have your own hands?** Drop your hand history files on Tracker > Import, as `.txt` or `.zip`.
  It reads No-Limit Hold'em, cash and tournament, in English.
- **Did you play it well?** Tracker > Review judges your decisions and lists the ones to look at.
- **Calling too much?** Tracker > Calls shows whether your river and turn calls earn or lose money.
- **Want to study a hand you played?** Open it in the Tracker, or use "Load a tracker hand" in Equity,
  Ranges and Solver.
- **Want exact suits?** Ranges accept single combos with a weight, such as `KK,A5s:0.25,Ah5h`.
- **Looking for something?** Ctrl+K or Cmd+K searches pages, lessons, terms and drills.
- **No network?** Install it from your browser's menu, if it offers that; it also works offline.

## Your data

Your hands, notes, ranges and progress are stored in your browser only and are not uploaded. Another
browser or device starts empty; use the backup file in Settings to move your data. Clearing the site
data in your browser deletes it.

The published app counts visits. While counting is on, it loads one tiny file from GitHub, where it
is also hosted, at most once a day in each browser, and GitHub counts the downloads of each month. As
with every web request, GitHub receives your IP address and browser identification. No hands, notes,
names or pages are sent, and no cookie is set. Settings shows the details and a switch to turn
counting off.

## Good to know

- The solver covers heads-up turn and river spots, not the flop.
- The analyzer's suggestion, the player types and the reference preflop charts are simplified models
  for learning, not solver output.
- Review verdicts after the flop rest on estimated ranges. Tournament hands get a preflop
  verdict only blind against blind with 2 to 15 big blinds: all-in or fold.
- Leak verdicts, opponent types and estimated ranges are rough guides; they get better with more hands.
  GGPoker replaces opponent names with codes, so opponents there can hardly be tracked over time.
- Use it for study away from the table. Poker sites forbid real-time assistance while you play.
- This is an independent project, not affiliated with or endorsed by PokerStars or GGPoker. Their
  names are used only to describe which hand histories can be imported.

## About this repository

It holds only the built app, which is replaced with every release; the source code is not here.
Licences of the bundled open-source software: [licenses.md](licenses.md).
