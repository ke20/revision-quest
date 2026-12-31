import { expect, test } from "vitest";
import { diff, expectedAnswer, expectedOf, type Expected } from "../../src/answers";

const answer = (raw: Record<string, unknown>, given: string) => expectedAnswer(expectedOf(raw) as Expected, given);

test("the expected answer has the format of the answer the game sends", () => {
  expect(answer({ type: "mcq", options: ["Le chat", "le **canapé**"], answer: 0 }, "le canapé")).toBe("Le chat");
  expect(answer({ type: "mcq", options: ["a", "b", "c"], answer: [0, 2] }, "a · b")).toBe("a · c");
  expect(answer({ type: "order", words: ["I", "sometimes", "play", "video", "games", "."] }, "I playing sometimes video games.")).toBe("I sometimes play video games.");
  expect(answer({ type: "spot", tokens: ["Louis", "XIV", "est"], wrongIndex: 1, correction: "XVI" }, "est")).toBe("XIV → XVI");
  expect(answer({ type: "match", pairs: [{ left: "dog", right: "chien" }, { left: "cat", right: "chat" }] }, "dog → chat")).toBe("dog → chien");
  const sort = { type: "sort", categories: [{ id: "a", label: "👑 Avant" }, { id: "p", label: "Après" }], items: [{ text: "Le roi", cat: "a" }, { text: "La loi", cat: "p" }] };
  expect(answer(sort, "Le roi → Après · La loi → ?")).toBe("Le roi → 👑 Avant · La loi → Après");
  expect(expectedOf({ type: "inconnu" })).toBeNull();
  expect(answer({ type: "match", pairs: [{ left: "dog", right: "chien" }] }, "chat → dog")).toBeNull(); // pack modifié
});

test("among several accepted answers, the closest to the given one", () => {
  const fill = { type: "fill", answers: ["−3,4", "-3,4", "-3.4"] };
  expect(answer(fill, "3.4")).toBe("-3.4");
  expect(answer({ type: "question", answers: ["They are happy.", "They're happy."] }, "Their happy.")).toBe("They're happy.");
  // une fraction à compléter : le jeu envoie « num/den », la réponse fraction(a/b) se lit « a/b »
  expect(answer({ type: "fill", sentence: "fraction(___/100)", answers: ["fraction(73/100)", "fraction( 146 / 200 )"] }, "70/100")).toBe("73/100");
  expect(answer({ type: "question", answers: ["fraction(3/4) de litre"] }, "3/5 de litre")).toBe("3/4 de litre");
  // plusieurs trous : la phrase complétée avec la première réponse de chaque trou, comme le given du jeu
  const multi = { type: "fill", sentence: "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)", answers: ["3", ["2", "deux"], ["5"]] };
  expect(answer(multi, "1/4 + 1/6 = 3/12 + 3/12 = 6/12")).toBe("1/4 + 1/6 = 3/12 + 2/12 = 5/12");
  expect(answer({ type: "fill", sentence: "Le ___ et le ___.", answers: ["chat", "chien"] }, "Le chat et le loup.")).toBe("Le chat et le chien.");
});

test("the diff marks what differs, word by word, or letter by letter for one word", () => {
  expect(diff("le canapé", "Le chat")).toEqual({
    a: [{ text: "le", changed: true }, { text: " ", changed: false }, { text: "canapé", changed: true }],
    b: [{ text: "Le", changed: true }, { text: " ", changed: false }, { text: "chat", changed: true }],
  });
  expect(diff("−24", "24")).toEqual({ a: [{ text: "−", changed: true }, { text: "24", changed: false }], b: [{ text: "24", changed: false }] });
  expect(diff("antarctique", "africaine")).toEqual({ a: [{ text: "antarctique", changed: true }], b: [{ text: "africaine", changed: true }] });
  expect(diff("comemos", "coméis").a.filter((p) => p.changed).map((p) => p.text)).toEqual(["emo"]);
  const d = diff("I playing sometimes video games.", "I sometimes play video games.");
  expect(d.a.filter((p) => p.changed).map((p) => p.text.trim())).toEqual(["playing"]);
  expect(d.b.filter((p) => p.changed).map((p) => p.text.trim())).toEqual(["play"]);
});
