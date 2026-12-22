(function () {
  "use strict";

  const data = window.QuizData;
  const { QUESTIONS } = data;
  const $ = (id) => document.getElementById(id);

  let answers = [];
  let current = 0;
  let orders = [];

  // Fisher-Yates shuffle of a copy, so the quiz data itself is left alone.
  function shuffled(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function show(screen) {
    for (const id of ["start", "quiz", "result"]) $(id).hidden = id !== screen;
  }

  function renderQuestion() {
    const question = QUESTIONS[current];
    $("count").textContent = `Question ${current + 1} of ${QUESTIONS.length}`;
    $("progress").max = QUESTIONS.length;
    $("progress").value = current;
    $("question").textContent = question.text;
    $("back").hidden = current === 0;

    $("choices").replaceChildren(
      ...orders[current].map((choice) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice";
        button.textContent = choice.label;
        button.setAttribute("aria-pressed", String(answers[current] === choice.value));
        button.addEventListener("click", (event) => {
          // Ignore the second click of a double-click so it cannot answer the next question.
          if (event.detail > 1) return;
          answers[current] = choice.value;
          current += 1;
          if (current < QUESTIONS.length) renderQuestion();
          else renderResult();
        });
        return button;
      })
    );
    $("question").focus();
  }

  function renderResult() {
    const [best, ...rest] = Scoring.rank(answers, data);
    const { president } = best;

    $("name").textContent = president.name;
    $("years").textContent = president.years;
    $("note").textContent = president.note;

    const shared = Scoring.sharedTraits(answers, president, data);
    $("why").hidden = shared.length === 0;
    $("traits").replaceChildren(
      ...shared.map((text) => Object.assign(document.createElement("li"), { textContent: text }))
    );
    $("runners").replaceChildren(
      ...rest.slice(0, 2).map(({ president: p }) =>
        Object.assign(document.createElement("li"), { textContent: `${p.name} (${p.years})` })
      )
    );

    show("result");
    $("name").focus();
  }

  function begin() {
    answers = [];
    current = 0;
    // A fresh order each game, kept while the player moves back and forth.
    orders = QUESTIONS.map((question) => shuffled(question.choices));
    show("quiz");
    renderQuestion();
  }

  $("begin").addEventListener("click", begin);
  $("again").addEventListener("click", begin);
  $("back").addEventListener("click", () => {
    current -= 1;
    renderQuestion();
  });
})();
