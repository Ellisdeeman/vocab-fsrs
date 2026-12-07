# Vocab FSRS

A single-file, offline flashcard app for studying 30 vocabulary words, a Color Vowel® pronunciation deck, and a word-stress deck, scheduled with FSRS (Free Spaced Repetition Scheduler).

**Open it:** download `index.html` and open it in any browser, or use the GitHub Pages link in the repo's About section.


Use the **Vocabulary**, **Color Vowels**, and **Word Stress** switcher in the header to move between decks. Each deck has its own FSRS schedule, stats, and progress. Export/import saves all decks.

## Color Vowels
A pronunciation section based on the Color Vowel® System (Karen Taylor and Shirley Thompson). For each of 15 practice words you identify the stressed vowel sound. Multiple-choice modes:
- **Word → color:** pick the Color Vowel. Choices show a swatch and the one-word color name (Green, Wooden, Mustard, and so on). The prompt is sometimes an extra example word with that vowel, not only the sheet word.
- **Color → word:** see the one-word color name and pick a word that has that vowel (the sheet word or another example).
- **Same sound:** pick another word with the same Color Vowel.

In the modes where you pick a matching word, the correct word and the three distractors are drawn from a large bank (the 15 sheet words plus 16 example words per color, and extra chart words for Auburn and Car). The set is reshuffled every time, and the same correct word or the same four options will not appear on the next review of that card. Distractors come from three different vowels across the chart, sometimes including a nearby sound that is easy to confuse, and never from the same vowel as the answer. The full two-word key phrase (GREEN TEA, WOODEN HOOK, …) still appears after you answer, on the Chart tab, and when the word is spoken. CAR STAR stays on the chart only — it is not used as a color choice, because Car is not a color name. Focus on the sound, not the spelling.

## Word Stress
A pronunciation section for marking the stressed syllable. The 10 practice words from the guide are included, plus the three examples (table, begin, banana) as bonus cards. Multiple-choice modes:
- **Which syllable is stressed?** pick the word with the stressed syllable in CAPITAL LETTERS (two or three options, one per syllable).
- **Stress pattern:** pick the matching pattern (●• / •● or ●•• / •●• / ••●).
- **Same pattern:** pick another word with the same stress pattern.

A **Guide** tab (and a short panel on the study screen) shows TA-ble, be-GIN, and ba-NA-na, and reminds you that the stressed syllable is longer and louder.

## Vocabulary modes
- **Flashcards:** Space flips, 1-4 rates (Again / Hard / Good / Easy).
- **Multiple choice:** pick the right definition for the word.
- **Reverse choice:** pick the right word for the definition.
- **Fill in the blank:** a sentence with a missing word; pick the word (in the right form) that completes it.
- **Fill in the blank (advanced):** type the missing word from memory (no choices). A small typo still counts, but as Hard; the wrong form of the right word counts as Again. An optional hint reveals the first letter and caps the grade at Hard.

All modes share one FSRS-5 schedule (default weights, 90% target retention). Progress is saved in your browser and can be exported/imported as JSON.

## Stats
The **Stats** tab shows an overview (total reviews, reviews today, study-day streak, retention on graduated cards, cards by state, and due today / tomorrow / this week), a 30-day review chart, and a sortable per-word table. Each word has a mastery level (New, Learning, Shaky, Familiar, Strong, Mastered) based on FSRS stability and current recall probability, plus a recall %, stability, difficulty, review and lapse counts, percent correct, and last / next due times. Tap a word to see its definition, examples, and recent review history.

## Development
`index.html` is the built app. Source pieces: `head.part`, `app.part`, `fsrs.js`, `words.js`, `cloze.js`, `vowels.js`, `stress.js`. Tests: `npm install && node test-fsrs.js && node test-cloze.js && node test-typed.js && node test-vowels.js && node test-stress.js && node test-ui.js`.
