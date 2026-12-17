"use strict";
const WORDS = {
  Animals: ["elephant", "giraffe", "penguin", "dolphin", "kangaroo", "octopus", "cheetah", "hedgehog", "flamingo", "tortoise"],
  Food: ["pancake", "biryani", "avocado", "noodles", "dumpling", "pineapple", "chocolate", "sandwich", "mango", "coconut"],
  Space: ["galaxy", "nebula", "asteroid", "comet", "satellite", "eclipse", "meteor", "orbit", "telescope", "jupiter"],
  Tech: ["keyboard", "browser", "algorithm", "database", "pixel", "network", "compiler", "function", "variable", "javascript"],
  Sports: ["cricket", "football", "badminton", "swimming", "marathon", "volleyball", "archery", "cycling", "hockey", "surfing"],
};
const MAX_WRONG = 6;
const $ = id => document.getElementById(id);
let word, category, guessed, wrong, done, streak = 0;

function render() {
  $("word").textContent = [...word].map(ch => (guessed.has(ch) || done ? ch : "_")).join("");
  $("cat").textContent = category;
  $("wrong").textContent = `${wrong}/${MAX_WRONG}`;
  $("streak").textContent = streak;
  document.querySelectorAll("svg .part").forEach((p, i) => p.classList.toggle("on", i < wrong));
  for (const btn of $("keys").children) {
    const ch = btn.textContent.toLowerCase();
    btn.disabled = done || guessed.has(ch);
    btn.className = guessed.has(ch) ? (word.includes(ch) ? "hit" : "miss") : "";
  }
}

function guess(ch) {
  if (done || guessed.has(ch) || !/^[a-z]$/.test(ch)) return;
  guessed.add(ch);
  if (!word.includes(ch)) wrong++;
  if ([...word].every(c => guessed.has(c))) {
    done = true; streak++;
    $("msg").textContent = "You got it!";
  } else if (wrong >= MAX_WRONG) {
    done = true; streak = 0;
    $("msg").textContent = `Out of guesses. The word was "${word}".`;
  }
  render();
}

function newWord() {
  const cats = Object.keys(WORDS);
  category = cats[Math.floor(Math.random() * cats.length)];
  const list = WORDS[category];
  word = list[Math.floor(Math.random() * list.length)];
  guessed = new Set(); wrong = 0; done = false;
  $("msg").textContent = "";
  render();
}

$("keys").append(...[..."abcdefghijklmnopqrstuvwxyz"].map(ch => {
  const b = document.createElement("button");
  b.textContent = ch.toUpperCase();
  b.onclick = () => guess(ch);
  return b;
}));
document.addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Enter" && done) return newWord();
  guess(e.key.toLowerCase());
});
$("next").onclick = newWord;
newWord();
