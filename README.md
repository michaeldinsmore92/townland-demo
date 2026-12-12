# Townland (a guided visit)

Townland is a home app I designed for autistic adults and the people they share a home with. Python and an AI helper named George share the work, and all of it runs privately at home. The real app stays private, so I built this: a short, guided visit with a made-up family, the Reillys, that shows four ideas from it.

**Take the visit:** [michaeldinsmore92.github.io/townland-demo](https://michaeldinsmore92.github.io/townland-demo/)

![Declan's Thursday on the left, and the guide on the right, at stop 1](images/townland-visit.png)

## What you'll see

The visit has four stops. Each one takes about a minute.

| Stop | What happens |
|---|---|
| 1. A request comes in | Nora asks Declan to grab milk before dinner. By the time Declan sees it, there's already a calm spot picked out, and he just says yes, or not today. |
| 2. Room to switch gears | Every change on the day gets its own little landing zone. Flip a switch to see the same day the way a regular calendar shows it... and feel the difference. |
| 3. A gentle nudge | A water break shows up at 2:30. No streaks, no red badges, and no guilt. Every answer is a good answer. |
| 4. Behind the curtain | Nora's milk run one more time, step by step, so you can see who did what. |

## Who does what, exactly?

This is actually my favorite part. Townland is a Python app with an AI helper named George, and each one does the job it's best at.

![Nora's milk run in three lanes: the Reillys, George, and Python](images/behind-the-curtain.png)

Python handles anything that has to be exact: the clock, the rules, and switch-gears time. George handles the words. He reads a message the way a person actually wrote it, and he answers in a calm, kind voice.

George never changes the day on his own, though. Python checks every idea he has, and nothing lands on the day until the person says yes.

Everything runs privately at home, George included. You choose the AI model George runs on, and you can swap it for a different one any time (Python's rules stay exactly the same either way).

### What stays private

The ideas are here for anyone to see. The "recipe" stays at home:

- George's instructions
- Townland's real rules, and how it picks a time
- How Python checks George's work
- The code itself, and how the data is laid out
- Which AI model I use myself

## What's real and what isn't

- The Reillys are a made-up family. Every name and time in the visit is invented.
- The visit is scripted. It shows what Townland feels like to use, and who does what, but never how any of it works inside.
- Everything in this repo was built from scratch just for this demo. None of it shares any code with the real Townland.

## How I built it

- One page: plain HTML, CSS, and a little JavaScript. No frameworks, nothing to install.
- No trackers, no cookies, and no outside fonts. The page never asks another site for anything.
- Built to meet WCAG 2.2 at level AA. It works with a keyboard alone, shows a clear focus ring, passes color contrast, follows your computer's dark mode, and holds still if you've asked your computer to reduce motion.
- It fits a phone too. On a narrow screen, the day comes first and the guide follows right after it.

## Wait, why is the page JavaScript?

Fair question, since Townland is a Python app! Web browsers don't run Python on their own. They run JavaScript. GitHub Pages only hands out plain files, so it can't run Python on a server either. There are ways to load a whole Python interpreter into a page, but that means a big download from another site, and this page promises never to ask another site for anything. So the visit itself is HTML, CSS, and a little JavaScript.

The Python lane is real Python, though. [`milk_run.py`](milk_run.py) acts out Nora's milk run on the same made-up day. It finds a calm spot, adds switch-gears time on both sides, makes sure nothing overlaps, and then asks Declan yes or no. It also comes with two stand-ins for George that you can swap, so you can see that Python's rules stay the same no matter which George you plug in.

The stand-ins don't use any AI at all, and the rules are made up and kept simple on purpose. It only needs Python 3, with nothing else to install.

## Try it on your own computer

1. Download this repository (the green **Code** button, then **Download ZIP**).
2. Unzip it.
3. Double-click `index.html`. It opens in your web browser, and that's it.
4. For the Python lane, open a terminal in that folder and run `python3 milk_run.py`.

## Rights

© 2026 Michael Dinsmore. All rights reserved.

This visit isn't open source. You're very welcome to look around and take the visit as many times as you like. Please don't copy it or reuse it without asking me first.

Thank you so much for stopping by!
