// Townland (a guided visit)
// A scripted walk through one made-up day. There's no real app in here,
// no server, and no saved data. Just three stops and a few buttons.
//
// Michael Dinsmore, 2026. All rights reserved.

{
  // The stops on the visit, in order
  const STOPS = [
    {
      title: "A request comes in",
      text: [
        "Nora just asked Declan for something small. In most homes, that's a text that lands in the middle of whatever you're doing, and then it's on you to find a spot for it.",
        "In Townland, George finds a calm spot first. Declan only has to say yes, or not today.",
        "Try it: answer George's card at 12:15 on Declan's day."
      ]
    },
    {
      title: "Room to switch gears",
      text: [
        "See the striped rows between things? That's switch-gears time. Nothing ever gets scheduled there, on purpose.",
        "Going from one thing to the next can be the hardest part of a day. So every change gets its own little landing zone.",
        "Flip the switch at the top of Declan's day to see it the way a regular calendar shows it."
      ]
    },
    {
      title: "A gentle nudge",
      text: [
        "At 2:30, a small card shows up on Declan's day.",
        "No streaks to break, no red badges, and no guilt. Just a kind reminder that's easy to say no to.",
        "Pick any answer. They're all fine."
      ]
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
        "The real Townland runs privately at home, and that's where it stays."
      ],
      after: "Want to talk about it? "
    }
  ];

  // Grab the pieces of the page we need
  const day = document.getElementById("day");
  const stopCount = document.getElementById("stop-count");
  const stopTitle = document.getElementById("stop-title");
  const stopText = document.getElementById("stop-text");
  const outcome = document.getElementById("outcome");
  const gearsSwitch = document.getElementById("gears-switch");
  const showGaps = document.getElementById("show-gaps");
  const backButton = document.getElementById("back");
  const nextButton = document.getElementById("next");
  const stopButtons = document.querySelectorAll(".stops button");

  let current = 0;

  // Show one stop at a time
  function showStop(number, moveFocus) {
    current = number;
    const stop = STOPS[number];
    const isLastStop = number === STOPS.length - 1;

    // The words for this stop. All of it is fixed text, written right here.
    stopCount.textContent = isLastStop ? "All done" : `Stop ${number + 1} of 3`;
    stopTitle.textContent = stop.title;
    stopText.replaceChildren();
    for (const line of stop.text) {
      const p = document.createElement("p");
      p.textContent = line;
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
    if (stop.after) {
      const p = document.createElement("p");
      const link = document.createElement("a");
      link.href = "https://github.com/michaeldinsmore92";
      link.textContent = "Find me on GitHub.";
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

    // Light up the right stop in the bar
    stopButtons.forEach((button, index) => {
      if (index === number) {
        button.setAttribute("aria-current", "step");
      } else {
        button.removeAttribute("aria-current");
      }
    });

    backButton.disabled = number === 0;
    nextButton.textContent = isLastStop ? "Start the visit again" : number === 2 ? "Finish the visit" : "Next stop";

    // When you click a stop, the guide gets focus so a screen reader starts there.
    // Then the page scrolls to the part of the day that stop is about.
    if (moveFocus) {
      stopTitle.focus({ preventScroll: true });
      const lookHere = [
        document.getElementById("request"),
        document.getElementById("day-panel"),
        document.getElementById("nudge"),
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

  // Put the whole visit back the way it started
  function startOver() {
    document.getElementById("request-choices").hidden = false;
    document.getElementById("request-answer").hidden = true;
    document.getElementById("milk-run").hidden = true;
    document.getElementById("milk-settle").hidden = true;
    document.getElementById("nudge").hidden = true;
    document.getElementById("nudge-choices").hidden = false;
    document.getElementById("nudge-answer").hidden = true;
    showGaps.checked = true;
    day.classList.remove("no-gaps");
    showStop(0, true);
  }

  // Hook up the buttons
  document.getElementById("add-it").addEventListener("click", () => answerRequest(true));
  document.getElementById("not-today").addEventListener("click", () => answerRequest(false));
  document.getElementById("nudge-choices").addEventListener("click", answerNudge);
  showGaps.addEventListener("change", toggleGaps);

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
}
