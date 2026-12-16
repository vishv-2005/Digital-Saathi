# Digital Shaathi · SMS Suraksha message checker

SMS Suraksha helps a learner examine a suspicious SMS, chat message or email. Paste a message at `/cyber-safety/message-checker` to see the risk level, reasons and recommended next steps. The browser runs the detector locally. A low-risk result indicates few detected warning signs; sender identity remains unverified.

## From message to warning

1. The [checker component](src/features/cyber-safety/sms-checker/components/SmsChecker.jsx) passes the message to the engine. The [normaliser](src/features/cyber-safety/sms-checker/engine/normalize.js) prepares text for matching.
2. [analyzeSms.js](src/features/cyber-safety/sms-checker/engine/analyzeSms.js) combines original patterns, multilingual context rules and URL indicators. Context matters: “never share your OTP” is safety advice, while asking the recipient to share an OTP is a credential request.
3. A high-severity indicator or two distinct signal types produce high risk. Other assessed messages with indicators receive medium risk; those without indicators receive low risk. Multiple URL warnings about one link count as one signal type.
4. The result includes categories, indicator keys and recommendation keys. [Translated messages](src/features/cyber-safety/sms-checker/data/smsTranslations.js) turn these into English, Hindi or Gujarati feedback. The evaluation harness also exercises mixed-language messages.

## Extending and checking a rule

Add the risky wording and a similar genuine message to the [regression tests](src/features/cyber-safety/sms-checker/tests). For example, pair a request to install an attached challan app with a receipt directing the user to an existing app. Update the [multilingual rules](src/features/cyber-safety/sms-checker/engine/multilingualRules.js), add localised explanations, and check narration coverage when a published warning changes.

```sh
npm ci
node --test src/features/cyber-safety/sms-checker/tests/messageContext.test.js
npm run benchmark:sms -- --errors
npm run evaluate:sms
```

The benchmark counts medium and high risk as warnings. Recall measures the share of labelled scams warned; precision measures the share of warned messages labelled as scams. Review missed scams and genuine messages flagged in each language. The [evaluation guide](src/features/cyber-safety/sms-checker/benchmark/README.md) describes external JSONL datasets, baseline comparisons and the limits of the synthetic corpus. To inspect the learner-facing result, run `npm run dev` and open the checker route above.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/50af9f9912efad4ad2fb8a0a0cf4392f2d39d9f6/README.md)
