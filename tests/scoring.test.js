const test = require("node:test");
const assert = require("node:assert");
const data = require("../data.js");
const { rank } = require("../scoring.js");

const { TRAITS, QUESTIONS, PRESIDENTS } = data;

test("there are 20 questions with 4 distinct choices each", () => {
  assert.strictEqual(QUESTIONS.length, 20);
  for (const question of QUESTIONS) {
    assert.deepStrictEqual(question.choices.map((c) => c.value).sort((a, b) => a - b), [-2, -1, 1, 2]);
  }
  for (const trait of TRAITS) {
    assert.strictEqual(QUESTIONS.filter((q) => q.trait === trait.id).length, 2);
  }
});

test("there are 44 presidents with complete profiles", () => {
  assert.strictEqual(new Set(PRESIDENTS.map((p) => p.name)).size, 44);
  for (const p of PRESIDENTS) {
    assert.strictEqual(p.traits.length, TRAITS.length, p.name);
    assert.ok(p.traits.every((v) => v >= -2 && v <= 2), p.name);
  }
});

test("every president can be the top guess", () => {
  for (const target of PRESIDENTS) {
    // Answer each question with the choice nearest the target's rating. A rating
    // of 0 is answered with -1 then +1, so the trait averages out to 0.
    const seen = {};
    const answers = QUESTIONS.map((q) => {
      const value = target.traits[TRAITS.findIndex((t) => t.id === q.trait)];
      seen[q.trait] = (seen[q.trait] || 0) + 1;
      if (value !== 0) return value;
      return seen[q.trait] === 1 ? -1 : 1;
    });
    assert.strictEqual(rank(answers, data)[0].president.name, target.name);
  }
});
