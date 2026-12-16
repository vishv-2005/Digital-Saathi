# Digital Shaathi · Older-adult learning guide

The `Elderly` branch develops the guide at `/elderly`. A learner can practise a phone task, rehearse a payment, evaluate a suspicious call or message, and review progress. Families, workshop facilitators and volunteers can open activities directly.

## Features and working examples

| Activity | How it works |
| --- | --- |
| Smartphone practice | Guided tasks take a learner through simulated phone controls. Try the text-size exercise and follow its feedback. |
| Payments and cyber safety | Learners work through payment prompts, suspicious messages and fact-checking decisions. The exercises use scenarios with hints, feedback and recovery steps. |
| Assessment and reports | A baseline assessment and follow-up assessment feed a report. Lesson completion, simulator completion and best quiz score also appear in the guide. |
| Assistance and group learning | Help Now, family safety, government services, captioned lessons, workshops and the volunteer toolkit are accessible from the activity menu. |

## Architecture

[ElderlyPortal.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/7ae8d7d487342ceb943d78a84dd56ef47f1575ce/src/features/elderly/ElderlyPortal.jsx) resolves `?activity=` to a section, displays the overview for an unknown activity and loads larger modules on demand. A visited activity stays mounted while hidden, so a learner can consult another section and return to an unfinished exercise. [Guide copy](https://github.com/vishv-2005/Digital-Saathi/blob/7ae8d7d487342ceb943d78a84dd56ef47f1575ce/src/features/elderly/guideCopy.js) supplies multilingual navigation and instructions.

[useElderlyProgress.js](https://github.com/vishv-2005/Digital-Saathi/blob/7ae8d7d487342ceb943d78a84dd56ef47f1575ce/src/features/elderly/useElderlyProgress.js) checks saved IDs against the curriculum before restoring lesson and simulator progress. The [assessments](https://github.com/vishv-2005/Digital-Saathi/tree/7ae8d7d487342ceb943d78a84dd56ef47f1575ce/src/features/elderly/assessments) and [assistance](https://github.com/vishv-2005/Digital-Saathi/tree/7ae8d7d487342ceb943d78a84dd56ef47f1575ce/src/features/elderly/assistance) directories manage their own records. To change a payment exercise, start in [payment-learning](https://github.com/vishv-2005/Digital-Saathi/tree/7ae8d7d487342ceb943d78a84dd56ef47f1575ce/src/features/elderly/payment-learning), which keeps scenario data, interaction logic and tests together.

## Try it

Run `npm ci` and `npm run dev`. Open `/elderly?activity=smartphone`, start an exercise, visit another section and return. Use `/elderly?activity=report` to inspect the assessment report. Run `node --test src/features/elderly/assessments/tests/*.test.js` to check assessment data, scoring utilities and storage.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/6bb730ec032fa626c9871d4440844ef03bdb14ee/README.md)
