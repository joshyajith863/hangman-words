# Word Guess

A hangman-style word guessing game with categories: guess the hidden word one letter at a time before you run out of tries.

## How to play

- Type letters on your keyboard or tap the on-screen keys.
- Each wrong guess adds a part to the drawing; six wrong guesses end the round.
- The category is shown as a hint. Your win streak is tracked.

## Run it

Open `index.html` in any browser. There's nothing to install and no build step.

To play it online, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main`**). It will be at `https://<your-username>.github.io/hangman-words/`.

## How it works

Words come from a built-in list grouped by category. The drawing is an SVG whose parts are revealed one per wrong guess.

## Files

- `index.html`: page layout
- `style.css`: shared colors and buttons
- `game.js`: all the game logic
