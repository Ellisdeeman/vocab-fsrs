# Vocab FSRS

A single-file, offline flashcard app for studying 30 vocabulary words with the FSRS (Free Spaced Repetition Scheduler) algorithm.

**Open it:** download `index.html` and open it in any browser, or use the GitHub Pages link in the repo's About section.

## Modes
- **Flashcards:** Space flips, 1-4 rates (Again / Hard / Good / Easy).
- **Multiple choice:** pick the right definition for the word.
- **Reverse choice:** pick the right word for the definition.

All modes share one FSRS-5 schedule (default weights, 90% target retention). Progress is saved in your browser and can be exported/imported as JSON.

## Development
`index.html` is the built app. Source pieces: `head.part`, `app.part`, `fsrs.js`, `words.js`. Tests: `npm install && node test-fsrs.js && node test-ui.js`.
