import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chatNarration, replyLanguage } from './chatNarration.js';

test('chat speech keeps link labels without reading Markdown or citation numbers', () => {
  assert.equal(chatNarration('**Read** [this guide](https://example.org) [Source 2]\n- Next step'), 'Read this guide Next step');
});

test('the answer language takes priority over the currently selected interface', () => {
  assert.equal(replyLanguage('તમારો OTP', 'en'), 'gu');
  assert.equal(replyLanguage('आपका OTP', 'gu'), 'hi');
  assert.equal(replyLanguage('Your OTP', 'hi'), 'en');
});
