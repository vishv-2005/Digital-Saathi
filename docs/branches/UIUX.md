# Digital Shaathi · Interface, navigation and accessibility

The `UIUX` branch connects the audience guides through a multilingual homepage, consistent navigation and spoken instructions. It also develops the way illustrations, safety challenges, video posters and emergency help appear across the site.

## Following a learner through the interface

| Interaction | Implementation |
| --- | --- |
| Choose a guide | [Home.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/pages/Home.jsx) renders the illustrated guide cards and routes to Children, Adults or Elderly People. Emergency help links lead to audience-specific guidance. |
| Try a safety question | [QuickSafetyCheck](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/components/QuickSafetyCheck.jsx) handles the homepage exercise. The separate message checker link opens the full analysis tool. |
| Change language | The [language provider](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/hooks/useLanguage.js) supplies the active locale. [Homepage copy](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/data/homeCopy.js) keeps labels and the introduction narration together. |
| Listen to instructions | [SpeechButton](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/components/SpeechButton.jsx) calls the [speech utility](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/utils/speech.js). It looks up recorded phrases by locale and text key, and can fall back to a matching system voice. |
| Follow an older link | [App.jsx](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/src/App.jsx) maps guide routes and redirects the old women’s portal and SMS checker paths. Shared providers carry language, progress and accessibility settings across routes. |

## Checking a visual or copy change

Run `npm ci` and `npm run dev`. Start on the homepage at phone width, tab through the guide links, then open one and use Back. Switch among the three languages and play Read Aloud. For a change to spoken copy, check the [narration catalogue](https://github.com/vishv-2005/Digital-Saathi/blob/bf076acac7b4af5c5c014c2320c9f47e3230152a/scripts/narration/catalog.mjs) and matching recordings. Run `node --test src/utils/speech.test.js` and `npm run build` before reviewing the built site.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/82e70987a6bf18f9cb1c9d9af680ece8742bc9a3/README.md)
