// Turns 20 answers into a ranked list of presidents.
(function (root) {
  "use strict";

  // answers[i] is the trait value of the choice picked for QUESTIONS[i].
  function userProfile(answers, { TRAITS, QUESTIONS }) {
    return TRAITS.map((trait) => {
      const values = answers.filter((_, i) => QUESTIONS[i].trait === trait.id);
      return values.reduce((sum, v) => sum + v, 0) / values.length;
    });
  }

  // Closeness from 0 to 1, blending direction (cosine similarity, which favours
  // presidents who lean the same way) with plain distance.
  function similarity(a, b) {
    let dot = 0, aa = 0, bb = 0, dist = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      aa += a[i] * a[i];
      bb += b[i] * b[i];
      dist += (a[i] - b[i]) ** 2;
    }
    const cosine = aa && bb ? dot / Math.sqrt(aa * bb) : 0;
    const nearness = 1 - Math.sqrt(dist / a.length) / 4;
    return 0.85 * ((cosine + 1) / 2) + 0.15 * nearness;
  }

  function rank(answers, data) {
    const user = userProfile(answers, data);
    return data.PRESIDENTS
      .map((president) => ({ president, score: similarity(user, president.traits) }))
      .sort((x, y) => y.score - x.score);
  }

  // Up to `count` traits where the user and president lean the same way most.
  function sharedTraits(answers, president, data, count = 3) {
    const user = userProfile(answers, data);
    return data.TRAITS
      .map((trait, i) => ({ trait, strength: user[i] * president.traits[i] }))
      .filter((t) => t.strength > 0)
      .sort((x, y) => y.strength - x.strength)
      .slice(0, count)
      .map(({ trait, strength }) => (president.traits[data.TRAITS.indexOf(trait)] > 0 ? trait.high : trait.low));
  }

  const scoring = { userProfile, similarity, rank, sharedTraits };
  if (typeof module !== "undefined" && module.exports) module.exports = scoring;
  else root.Scoring = scoring;
})(this);
