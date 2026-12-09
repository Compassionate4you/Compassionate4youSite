// Feedback changes: guard repeatable CMS corrections and preservation of existing content.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { correctedContent } = require('./apply-delivery-feedback')

test('removes only the unavailable service reference without mutating the original', () => {
  const section = { id: 'sec-hospice-above-beyond', content: { header: 'Keep', cardIds: ['a', 'card-hosp-ab-6', 'b'], colors: { textColor: 'green' } } }
  const content = correctedContent(section)
  assert.deepEqual(content, { ...section.content, cardIds: ['a', 'b'] })
  assert.equal(section.content.cardIds.length, 3)
  assert.deepEqual(correctedContent({ ...section, content }), content)
})

test('updates both contact sections while preserving their formatting', () => {
  for (const id of ['sec-hospice-contact', 'sec-landing-contact']) {
    const section = { id, content: { phone: 'old', colors: { a: 1 } } }
    const content = correctedContent(section)
    assert.deepEqual(content, { phone: '(925) 425-7104', email: 'compassionateforall@gmail.com', fax: '(844) 361-1170', colors: { a: 1 } })
    assert.deepEqual(correctedContent({ ...section, content }), content)
  }
})

test('uses the requested agency heading and preserves unrelated sections', () => {
  assert.equal(correctedContent({ id: 'sec-hh-advantages', content: {} }).header, 'The Compassionate Home Health & Hospice Inc Advantage')
  assert.deepEqual(correctedContent({ id: 'unrelated', content: { header: 'Keep' } }), { header: 'Keep' })
})
