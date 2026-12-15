# SMS Suraksha pilot benchmark

Run `npm run benchmark:sms` from the project root. Add `-- --errors` for the scenario, language, expected class and actual risk level of each misclassification.

The TSV pairs one synthetic scam with one synthetic genuine message for each of 15 scenarios. Each row has four versions with similar intent and naturally varying wording. Mixed includes English with Hindi or Gujarati, in Latin and native scripts. Labels were set by the benchmark author before running the checker. They describe the intended scenario, not a verified sender identity.

The runner calls the same analyzeSms function as the app. Medium and high both count as warnings. Recall is caught scams divided by all scams. The false-alarm rate is warned genuine messages divided by all genuine messages. Unassessed inputs fail validation so they cannot silently count as correct.

## Initial results

Engine 1.1.0 at commit d79cbb7. Each group contains 15 scams and 15 genuine messages.

| Group | Caught | Missed | Genuine flagged | Genuine clear |
|---|---:|---:|---:|---:|
| English | 13 | 2 | 1 | 14 |
| Hindi | 7 | 8 | 2 | 13 |
| Gujarati | 8 | 7 | 2 | 13 |
| Mixed | 6 | 9 | 0 | 15 |
| Total | 34 | 26 | 5 | 55 |

Use this corpus for repeatable comparisons. Its balanced classes, shared scenarios and small samples do not estimate real inbox prevalence or field accuracy. The examples have not been independently reviewed. For an independent release evaluation, use separately reviewed examples from unseen message families.
