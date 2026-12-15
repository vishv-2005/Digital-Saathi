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

## Paired precision and recall evaluation

Run `npm run evaluate:sms` to print the confusion matrices, metrics and tier changes for all four languages and the pooled total. With no options this scores the regression corpus through the current app engine twice as a harness check. For machine-readable output use `npm run --silent evaluate:sms -- --json`. Rates in JSON are fractions except for false alarms per 1,000. Undefined ratios are null (N/A in the table).

To compare two classifiers on an authorized local dataset:

```sh
npm run evaluate:sms -- --dataset /private/path/messages.jsonl --split development --baseline-engine /trusted/old-checkout/src/features/cyber-safety/sms-checker/engine/index.js
```

The baseline module must be trusted local code exporting the app's synchronous `analyzeSms({ message })`. The candidate is always the current checkout. Each engine scores the exact same records. Record the commit IDs with your results. A malformed response stops evaluation. Unassessed messages stay in the matrix, and confirmed unassessed scams stay in the recall denominator.

### Dataset format

Supply one JSON object per line. This fictional example shows the required fields:

```json
{"id":"r01","family":"f01","split":"development","language":"Mixed","label":"genuine","source":"synthetic","labelSource":"fixture-author","message":"Meeting kal hai."}
```

- Use opaque IDs. Set language to English, Hindi, Gujarati or Mixed, source to inbox, reported or synthetic, and label to scam, genuine or uncertain. Use labelSource to identify the review process. Have independent fluent reviewers resolve disagreements where possible. Uncertain records appear separately in the matrix. Precision and prevalence use definite labels.
- Keep authorized, de-identified input and output outside the checkout. Include all train, development and final memberships in the supplied file so the harness can validate split boundaries against each other and the built-in regression set. Development is the default for external files. Only the requested split is classified.
- Group translations, campaign variants and near-duplicates under a common family before assigning splits. Prefer newer families for the final split where dates are available. The harness detects repeated IDs, families that cross splits and normalized text duplicates across splits. It relies on the dataset curator to identify semantic paraphrases and translations. It cannot discover overlap with examples omitted from the file.
- Error counts use a digest of the family ID, true label, candidate tier and matching rule IDs. Reports omit message text and row IDs. Review errors on development data. Authorize a final run explicitly with `--split final` after selecting the candidate and recording release criteria. Retire an opened final set to development if its errors guide later fixes.

### Interpreting and acting on results

Warning precision is the fraction of medium or high warnings that are confirmed scams among definitively labeled examples. High-risk precision uses high warnings alone. Warning recall is the fraction of all confirmed scams that reach medium or high. False alarms per 1,000 use all confirmed genuine records. Read these alongside invalid, uncertain and unassessed counts, class prevalence and the tier matrices. An unassessed genuine notice is not a successfully cleared notice.

For groups with at least 20 families, the harness resamples whole families with replacement 1,000 times using a fixed seed and reports descriptive 95% percentile intervals. It omits degenerate intervals and metrics undefined in more than 5% of draws. Interpret intervals in light of how the families were sampled. The authored pilot has only 15 related scenario families.

Before opening a final set, require the current regression suite to keep all 60 scam catches and all 60 genuine clear results. Agree on a precision target, recall tolerance and acceptable unassessed rate for independent evaluation. During development, rank errors by family and rule, add a contrasting test pair, make one change, and compare both tiers and metrics on the same records. Retain a candidate only if the trade-off is acceptable. Use up to three evidence-backed iterations.

### Evaluation run on the current branch

The available SMS data comprises the tuned synthetic pilot and authored classifier tests. Backend evaluation fixtures exercise assistant questions rather than labeled incoming SMS. No independently reviewed SMS development or final corpus was identified in the checkout. The pilot is 50% scams in each language.

The comparison below reran the app entry point from d79cbb7 and the classifier at 217a07a on the same pilot messages. The right-hand values are also the starting and ending values of the harness implementation run.

| Language | Warning precision, historical → current | Warning recall, historical → current | High-risk precision, historical → current | Genuine flagged, historical → current |
|---|---:|---:|---:|---:|
| English | 13/14 → 15/15 | 13/15 → 15/15 | 11/12 → 13/13 | 1/15 → 0/15 |
| Hindi | 7/9 → 15/15 | 7/15 → 15/15 | 5/5 → 13/13 | 2/15 → 0/15 |
| Gujarati | 8/10 → 15/15 | 8/15 → 15/15 | 5/5 → 13/13 | 2/15 → 0/15 |
| Mixed | 6/6 → 15/15 | 6/15 → 15/15 | 5/5 → 14/14 | 0/15 → 0/15 |
| Overall | 34/39 → 60/60 | 34/60 → 60/60 | 26/27 → 53/53 | 5/60 → 0/60 |

**Loop decision.** The starting engine produced zero false alarms, zero missed scams and zero unassessed pilot records. No independent development errors were available to support a rule change. Retain the starting classifier and thresholds. The remaining evidence needed is a reviewed, family-separated development and final set covering all four groups, with realistic proportions of genuine and scam messages. Deployment precision and recall remain unmeasured.
