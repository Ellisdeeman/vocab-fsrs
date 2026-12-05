# Vocab FSRS

A single-file, offline flashcard app for studying 30 vocabulary words with the FSRS (Free Spaced Repetition Scheduler) algorithm.

**Open it:** download `index.html` and open it in any browser, or use the GitHub Pages link in the repo's About section.

## Modes
- **Flashcards:** Space flips, 1-4 rates (Again / Hard / Good / Easy).
- **Multiple choice:** pick the right definition for the word.
- **Reverse choice:** pick the right word for the definition.
- **Fill in the blank:** a sentence with a missing word; pick the word (in the right form) that completes it.
- **Fill in the blank (advanced):** type the missing word from memory (no choices). A small typo still counts, but as Hard; the wrong form of the right word counts as Again. An optional hint reveals the first letter and caps the grade at Hard.

All modes share one FSRS-5 schedule (default weights, 90% target retention). Progress is saved in your browser and can be exported/imported as JSON.

## Stats
The **Stats** tab shows an overview (total reviews, reviews today, study-day streak, retention on graduated cards, cards by state, and due today / tomorrow / this week), a 30-day review chart, and a sortable per-word table. Each word has a mastery level (New, Learning, Shaky, Familiar, Strong, Mastered) based on FSRS stability and current recall probability, plus a recall %, stability, difficulty, review and lapse counts, percent correct, and last / next due times. Tap a word to see its definition, examples, and recent review history.

## Development
`index.html` is the built app. Source pieces: `head.part`, `app.part`, `fsrs.js`, `words.js`. Tests: `npm install && node test-fsrs.js && node test-cloze.js && node test-typed.js && node test-ui.js`.
