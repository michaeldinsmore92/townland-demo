// Townland (a guided visit)
// A scripted walk through one made-up day. There's no real app in here,
// no server, and no saved data. Just four stops and a few buttons.
//
// Michael Dinsmore, 2026. All rights reserved.

// The stops on the visit, in order
const STOPS = [
  {
    title: "A request comes in",
    text: [
      "Nora just asked Declan for something small. In most homes, that's a text that lands in the middle of whatever you're doing, and then it's on you to find a spot for it.",
      "In Townland, there's already a calm spot picked out by the time Declan sees it. He only has to say yes, or not today.",
      "Try it: answer George's card at 12:15 on Declan's day."
    ],
    who: "George read Nora's message, and Python found the time."
  },
  {
    title: "Room to switch gears",
    text: [
      "See the striped rows between things? That's switch-gears time. Nothing ever gets scheduled there, on purpose.",
      "Going from one thing to the next can be the hardest part of a day. So every change gets its own little landing zone.",
      "Flip the switch at the top of Declan's day to see it the way a regular calendar shows it."
    ],
    who: "Python. It adds switch-gears time around every change, every single time."
  },
  {
    title: "A gentle nudge",
    text: [
      "At 2:30, a small card shows up on Declan's day.",
      "No streaks to break, no red badges, and no guilt. Just a kind reminder that's easy to say no to.",
      "Pick any answer. They're all fine."
    ],
    who: "Python keeps an eye on the clock. George picks the gentle words."
  },
  {
    title: "Behind the curtain",
    text: [
      "This is the part I'm genuinely proudest of. Townland is a Python app with an AI helper named George, and each one does the job it's best at.",
      "Python handles anything that has to be exact: the clock, the rules, and switch-gears time. George handles the words. He reads a message the way a person actually wrote it, and he answers in a calm, kind voice.",
      "George never changes the day on his own. Python checks every idea he has, and nothing lands on the day until the person says yes.",
      "Want to see it? Follow Nora's milk run through the three lanes."
    ],
    after: "Curious about the Python lane? Here it is in real Python: ",
    link: { label: "milk_run.py", href: "https://github.com/michaeldinsmore92/townland-demo/blob/main/milk_run.py" }
  },
  {
    title: "That's the visit!",
    text: [
      "Thank you so much for stopping by. Here's what makes Townland different:"
    ],
    list: [
      "A request from family becomes calm, planned time, not an interruption.",
      "Every change gets room to switch gears.",
      "Reminders are kind, and always easy to say no to.",
      "Python keeps the rules, George keeps the words, and the person always gets the last say.",
      "It all runs privately at home, on whichever AI model you choose."
    ],
    after: "Want to talk about it? ",
    link: { label: "Find me on GitHub.", href: "https://github.com/michaeldinsmore92" }
  }
];

// What the walk-through says at each step on stop 4
const WALK_NOTES = [
  "Step 1 of 5. It starts with a person.",
  "Step 2 of 5. George takes the words.",
  "Step 3 of 5. Python takes over for anything that has to be exact.",
  "Step 4 of 5. Back to George for the kind part.",
  "Step 5 of 5. And back to a person, who decides. Python never guessed, and George never decided anything on his own."
];

// Grab the pieces of the page we need
const day = document.getElementById("day");
const stopCount = document.getElementById("stop-count");
const stopTitle = document.getElementById("stop-title");
const stopText = document.getElementById("stop-text");
const outcome = document.getElementById("outcome");
const gearsSwitch = document.getElementById("gears-switch");
const showGaps = document.getElementById("show-gaps");
const curtain = document.getElementById("curtain");
const walkButton = document.getElementById("walk-button");
const walkNote = document.getElementById("walk-note");
const steps = document.querySelectorAll(".step");
const backButton = document.getElementById("back");
const nextButton = document.getElementById("next");
const stopButtons = document.querySelectorAll(".stops button");

let current = 0;
let litStep = 0;

// Show one stop at a time
function showStop(number, moveFocus) {
  current = number;
  const stop = STOPS[number];
  const isLastStop = number === STOPS.length - 1;

  // The words for this stop. All of it is fixed text, written right here.
  stopCount.textContent = isLastStop ? "All done" : `Stop ${number + 1} of ${STOPS.length - 1}`;
  stopTitle.textContent = stop.title;
  stopText.replaceChildren();
  for (const line of stop.text) {
    const p = document.createElement("p");
    p.textContent = line;
    stopText.append(p);
  }
  if (stop.who) {
    const p = document.createElement("p");
    p.className = "who";
    const label = document.createElement("b");
    label.textContent = "Who did this: ";
    p.append(label, stop.who);
    stopText.append(p);
  }
  if (stop.list) {
    const ul = document.createElement("ul");
    for (const line of stop.list) {
      const li = document.createElement("li");
      li.textContent = line;
      ul.append(li);
    }
    stopText.append(ul);
  }
  if (stop.link) {
    const p = document.createElement("p");
    const link = document.createElement("a");
    link.href = stop.link.href;
    link.textContent = stop.link.label;
    p.append(stop.after, link);
    stopText.append(p);
  }

  // Point at the right part of the day
  day.dataset.stop = number;
  gearsSwitch.hidden = number !== 1;

  // Leaving stop 2? Put the switch-gears rows back, since they're part of every day
  if (number !== 1) {
    showGaps.checked = true;
    day.classList.remove("no-gaps");
  }
  outcome.textContent = "";

  // The water break waits until stop 3, so it's a little surprise
  if (number === 2) {
    document.getElementById("nudge").hidden = false;
  }

  // Same idea for the curtain. It opens at stop 4 and stays open.
  if (number === 3) {
    curtain.hidden = false;
  }

  // Light up the right stop in the bar
  stopButtons.forEach((button, index) => {
    if (index === number) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  backButton.disabled = number === 0;
  if (isLastStop) {
    nextButton.textContent = "Start the visit again";
  } else if (number === STOPS.length - 2) {
    nextButton.textContent = "Finish the visit";
  } else {
    nextButton.textContent = "Next stop";
  }

  // When you click a stop, the guide gets focus so a screen reader starts there.
  // Then the page scrolls to the part of the day that stop is about.
  if (moveFocus) {
    stopTitle.focus({ preventScroll: true });
    const lookHere = [
      document.getElementById("request"),
      document.getElementById("day-panel"),
      document.getElementById("nudge"),
      curtain,
      document.querySelector(".guide")
    ][number];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lookHere.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  }
}

// Stop 1: Declan answers George
function answerRequest(saidYes) {
  document.getElementById("request-choices").hidden = true;
  const answer = document.getElementById("request-answer");
  answer.hidden = false;

  if (saidYes) {
    const milkRun = document.getElementById("milk-run");
    milkRun.hidden = false;
    document.getElementById("milk-settle").hidden = false;
    milkRun.classList.add("arrive");
    answer.textContent = "Added at 4:40. Nora sees: \"Declan's got it. Milk before dinner.\"";
    outcome.textContent = "That's it. The milk run is on the day, with room to switch gears on both sides, and Nora already knows it's handled. Nobody had to ask twice.";
  } else {
    answer.textContent = "Nora sees: \"Not today. Thanks for letting me know!\"";
    outcome.textContent = "That's okay too. George lets Nora know, kindly, and nothing on Declan's day moved.";
  }
}

// Stop 2: the same day, with and without switch-gears time
function toggleGaps() {
  day.classList.toggle("no-gaps", !showGaps.checked);
  outcome.textContent = showGaps.checked
    ? "There they are again. Every change has a place to land."
    : "Same day, no landing zones. One thing right after another. Feel the difference?";
}

// Stop 3: any answer to the water break is a good answer
function answerNudge(event) {
  const button = event.target.closest("button");
  if (!button) return;
  document.getElementById("nudge-choices").hidden = true;
  const answer = document.getElementById("nudge-answer");
  answer.hidden = false;
  answer.textContent = button.dataset.answer;
  outcome.textContent = "See? No guilt either way. That's on purpose.";
}

// Stop 4: light up the steps one at a time, then start over from 1
function walkThrough() {
  litStep = litStep === steps.length ? 1 : litStep + 1;

  steps.forEach((step, index) => {
    const isLit = index === litStep - 1;
    step.classList.toggle("lit", isLit);
    if (isLit) {
      step.setAttribute("aria-current", "step");
    } else {
      step.removeAttribute("aria-current");
    }
  });

  walkNote.textContent = WALK_NOTES[litStep - 1];
  walkButton.textContent = litStep === steps.length ? "Walk me through it again" : "Next step";
}

function resetWalk() {
  litStep = 0;
  steps.forEach((step) => {
    step.classList.remove("lit");
    step.removeAttribute("aria-current");
  });
  walkNote.textContent = "";
  walkButton.textContent = "Walk me through it";
}

// Put the whole visit back the way it started
function startOver() {
  document.getElementById("request-choices").hidden = false;
  document.getElementById("request-answer").hidden = true;
  document.getElementById("milk-run").hidden = true;
  document.getElementById("milk-settle").hidden = true;
  document.getElementById("nudge").hidden = true;
  document.getElementById("nudge-choices").hidden = false;
  document.getElementById("nudge-answer").hidden = true;
  curtain.hidden = true;
  resetWalk();
  showGaps.checked = true;
  day.classList.remove("no-gaps");
  showStop(0, true);
}

// Hook up the buttons
document.getElementById("add-it").addEventListener("click", () => answerRequest(true));
document.getElementById("not-today").addEventListener("click", () => answerRequest(false));
document.getElementById("nudge-choices").addEventListener("click", answerNudge);
showGaps.addEventListener("change", toggleGaps);
walkButton.addEventListener("click", walkThrough);

stopButtons.forEach((button) => {
  button.addEventListener("click", () => showStop(Number(button.dataset.stop), true));
});

backButton.addEventListener("click", () => {
  if (current > 0) showStop(current - 1, true);
});

nextButton.addEventListener("click", () => {
  if (current === STOPS.length - 1) {
    startOver();
  } else {
    showStop(current + 1, true);
  }
});

// And we're off
showStop(0, false);
