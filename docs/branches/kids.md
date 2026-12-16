# Digital Shaathi · Children’s activity book

The `kids` branch develops the child-facing guide at `/kids`. Its starting activity gives a child a message, asks what they would share, and lets them try a safer answer. The same guide opens lessons, games, quizzes, short videos and help.

## How a learner moves through the guide

1. On the first page, choose an answer or reveal a hint. The activity highlights the relevant words, explains the choice, and unlocks a harder story after the safer answer.
2. Open a lesson or the practice centre. Practice includes smartphone and payment simulations, scam decisions, and games such as password and safe-or-unsafe challenges.
3. Visit Progress to see completed lessons and return to a recommended activity. The activity book uses completed lesson IDs to select the next lesson.

## Architecture and content

[Kids.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/a49286e2229e8eca276e9aa4fddb11b5692a2b08/src/pages/Kids.jsx) reads the section, lesson, tab and game from the URL. For example, `/kids?section=kids-play&tab=payment` opens payment practice directly. Changing sections moves keyboard focus back to the content. The video library loads on demand.

[KidsActivityBook.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/a49286e2229e8eca276e9aa4fddb11b5692a2b08/src/features/kids/KidsActivityBook.jsx) owns the current hint and answer. [Activity book copy](https://github.com/vishv-2005/Digital-Saathi/blob/a49286e2229e8eca276e9aa4fddb11b5692a2b08/src/features/kids/activityBookCopy.js) supplies the language-specific prompts and feedback. [Lesson data](https://github.com/vishv-2005/Digital-Saathi/blob/a49286e2229e8eca276e9aa4fddb11b5692a2b08/src/data/lessons.js) supplies lesson IDs and content, while the [progress hook](https://github.com/vishv-2005/Digital-Saathi/blob/a49286e2229e8eca276e9aa4fddb11b5692a2b08/src/hooks/useProgress.js) tracks progress across screens. The [video module](https://github.com/vishv-2005/Digital-Saathi/tree/a49286e2229e8eca276e9aa4fddb11b5692a2b08/src/features/kids/video-learning) contains the lesson player, media metadata and production scripts.

## Try it

Run `npm ci` and `npm run dev`, then open `/kids` on the Vite URL. Complete the opening story, switch languages and open the direct payment-practice link above. Use the browser Back button and check that the URL and displayed section agree.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/e67df724bc464bb1bdeb598a0054c2e5ed2d462a/README.md)
