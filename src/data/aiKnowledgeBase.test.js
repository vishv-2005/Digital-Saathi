import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHATBOT_COPY } from './chatbotCopy.js';
import { getOfflineAiReply, offlineReplies } from './aiKnowledgeBase.js';

for (const [language, { prompts }] of Object.entries(CHATBOT_COPY)) {
  test(`built-in chat answers the suggested questions in ${language}`, () => {
    const [, reporting, payment, password] = offlineReplies;
    assert.deepEqual(
      prompts.map(question => getOfflineAiReply(question, language).reply),
      [reporting, payment, password].map(answer => answer[language]),
    );
  });
}
