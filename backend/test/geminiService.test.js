const test = require('node:test');
const assert = require('node:assert/strict');
const { parseJsonResponse, buildPrompt } = require('../src/utils/geminiService');

test('parses a valid Gemini JSON response', () => {
  const result = parseJsonResponse('```json\n{"summary":"A relaxed trip","days":[{"day":1,"theme":"Arrival"}],"tips":["Carry water"]}\n```');
  assert.equal(result.summary, 'A relaxed trip');
  assert.equal(result.days.length, 1);
  assert.deepEqual(result.days[0].activities, []);
  assert.deepEqual(result.tips, ['Carry water']);
});

test('rejects a response without a day plan', () => {
  assert.throws(() => parseJsonResponse('{"summary":"No plan"}'), (error) => error.code === 'GEMINI_INVALID_JSON');
});

test('rejects malformed JSON', () => {
  assert.throws(() => parseJsonResponse('{not-json'), (error) => error.code === 'GEMINI_INVALID_JSON');
});

test('builds a prompt from the supplied trip preferences', () => {
  const prompt = buildPrompt({ destination: 'Jaipur', startDate: '2026-12-20', endDate: '2026-12-22', budget: 500, travelStyle: 'Culture', interests: ['Food', 'History'] });
  assert.match(prompt, /Jaipur/);
  assert.match(prompt, /Food, History/);
  assert.match(prompt, /totalEstimatedCost/);
});
