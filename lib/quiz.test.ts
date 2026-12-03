import assert from 'node:assert/strict';
import { test } from 'node:test';

import { gradingRequest, QUIZ_PASSAGES, quizSettings } from './quiz.ts';

test('a quiz reads more passages and lifts the minimum relevance', () => {
  const settings = { top_k: 8, min_score: 0.3, chat_model: 'm' };
  assert.deepEqual(quizSettings(settings), { top_k: QUIZ_PASSAGES, min_score: 0, chat_model: 'm' });
  assert.equal(settings.min_score, 0.3); // The student's saved settings are untouched.
});

test('a quiz keeps a higher passage count the student chose', () => {
  assert.equal(quizSettings({ top_k: 20, min_score: 0.5 }).top_k, 20);
});

test('grading repeats the questions and the answers', () => {
  const request = gradingRequest('1. What is a moat?', '1. A durable advantage');
  assert.match(request, /1\. What is a moat\?/);
  assert.match(request, /1\. A durable advantage/);
});
