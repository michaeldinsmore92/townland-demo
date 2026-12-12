"""Townland (a guided visit): the Python lane.

The web page walks Nora's milk run through three lanes: the Reillys, George,
and Python. This file acts out the Python lane on the same made-up day, so you
can run it yourself.

It was written from scratch just for this demo. The rules are made up and kept
simple on purpose, and it doesn't share any code with the real Townland.

Michael Dinsmore, 2026. All rights reserved.
"""

# Import libraries
from datetime import datetime, timedelta

# Every change on the day gets this much room on both sides
GEARS_MINUTES = 10
SWITCH_GEARS = timedelta(minutes=GEARS_MINUTES)

# Declan's made-up Thursday, the same one from the web page
DAY = [
    ("Coffee and a slow start", "8:00 AM", "8:50 AM"),
    ("Deep work: writing", "9:00 AM", "11:50 AM"),
    ("Lunch and a walk", "12:00 PM", "12:50 PM"),
    ("Focus time: emails and bills", "1:00 PM", "3:20 PM"),
    ("Library: return books", "3:30 PM", "4:30 PM"),
    ("Dinner with the family", "5:30 PM", "6:30 PM"),
]

NORA_SAYS = "Could you grab milk on your way home from the library? No rush, just before dinner."


# Time helpers
def to_time(text):
    """Turn something like "4:30 PM" into a time Python can do math with."""
    return datetime.strptime(text, "%I:%M %p")


def show_time(moment):
    """Turn a time back into something like "4:30 PM"."""
    return moment.strftime("%I:%M %p").lstrip("0")


# Two stand-ins for George. The real George runs on whichever AI model you
# choose. These two don't use any AI at all, and they only know Nora's one
# message, because the point of this file is the Python lane. They both do the
# same two jobs, so you can swap one for the other and nothing else changes.
class PlainGeorge:
    """Reads a message, and writes a calm, kind reply."""

    def read(self, message):
        """Turn a message into a plain request: what, when, and how long."""
        return {
            "what": "Milk run",
            "minutes": 20,
            "after": "Library: return books",
            "before": "Dinner with the family",
        }

    def write(self, request, start, end):
        """Tell Declan about the spot Python found."""
        return (
            f"Nora asked for milk before dinner. The calmest spot today is "
            f"{show_time(start)} to {show_time(end)}, right after the library. "
            f"I'll keep {GEARS_MINUTES} minutes before it to switch gears, "
            f"and {GEARS_MINUTES} after to settle back in."
        )


class ShortGeorge(PlainGeorge):
    """Same two jobs, fewer words."""

    def write(self, request, start, end):
        return f"Milk for Nora, {show_time(start)} to {show_time(end)}. Room to switch gears on both sides."


# The Python lane
def load_day(rows):
    """Turn the rows in DAY into (name, start, end) with real times."""
    return [(name, to_time(start), to_time(end)) for name, start, end in rows]


def find_block(day, name):
    """Find a block on the day by its name."""
    for block in day:
        if block[0] == name:
            return block
    raise ValueError(f"Whoops! There's nothing called {name!r} on the day.")


def overlaps(day, start, end):
    """Check if anything already on the day runs into this stretch of time."""
    for name, block_start, block_end in day:
        if start < block_end and block_start < end:
            return True
    return False


def find_calm_spot(day, request):
    """Find the first spot that fits, with switch-gears time on both sides.

    (A made-up rule for the demo: the first spot that fits is the calmest.)
    """
    length = timedelta(minutes=request["minutes"])
    earliest = find_block(day, request["after"])[2] + SWITCH_GEARS
    latest = find_block(day, request["before"])[1] - SWITCH_GEARS

    start = earliest
    while start + length <= latest:
        end = start + length
        if not overlaps(day, start - SWITCH_GEARS, end + SWITCH_GEARS):
            return start, end
        start += timedelta(minutes=5)
    return None


def add_to_day(day, name, start, end):
    """Put a new block on the day, in order."""
    return sorted(day + [(name, start, end)], key=lambda block: block[1])


def show_day(day):
    """Print the day, one block per line."""
    for name, start, end in day:
        print(f"  {show_time(start):>8} to {show_time(end):>8}   {name}")


# The Reillys' lane
def ask(question):
    """Ask a yes or no question. The person always gets the last say."""
    while True:
        answer = input(f"  {question} (yes or no) ").strip().lower()
        if answer in ("yes", "y"):
            return True
        if answer in ("no", "n"):
            return False
        print("  Whoops! Just type yes or no.")


# Walk the milk run through all three lanes
def visit(george):
    day = load_day(DAY)

    print("\nThe Reillys' lane")
    print(f'  Nora: "{NORA_SAYS}"')

    print("\nGeorge's lane")
    request = george.read(NORA_SAYS)
    print(
        f"  George turned it into a plain request: {request['what']}, "
        f"after \"{request['after']}\", before \"{request['before']}\", "
        f"about {request['minutes']} minutes."
    )

    print("\nPython's lane")
    spot = find_calm_spot(day, request)
    if spot is None:
        print("  Oh no! There's no calm spot for it today, so nothing gets added.")
        return
    start, end = spot
    print(f"  Python found {show_time(start)} to {show_time(end)}, with switch-gears time on both sides.")
    print("  Nothing overlaps.")

    print("\nGeorge's lane")
    print(f"  George: {george.write(request, start, end)}")

    print("\nThe Reillys' lane")
    if ask("Add it to Declan's day?"):
        day = add_to_day(day, request["what"], start, end)
        print("\n  Added! Here's Declan's Thursday now:\n")
        show_day(day)
    else:
        print("  Not today. That's okay too. Nothing on Declan's day moved.")


# And we're off
if __name__ == "__main__":
    print("Townland (a guided visit): the Python lane")
    visit(PlainGeorge())

    print()
    if ask("Swap in a different George and try it again?"):
        print("\nSame Python rules, different George.")
        visit(ShortGeorge())

    print("\nThank you so much for stopping by!")
