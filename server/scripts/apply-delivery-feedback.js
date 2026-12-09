// Feedback changes: targeted, repeatable CMS corrections from the product delivery email.
// Run from server/: node scripts/apply-delivery-feedback.js [--apply]
const ADVANTAGE_HEADER = 'The Compassionate Home Health & Hospice Inc Advantage'
const CONTACT = {
  phone: '(925) 425-7104',
  email: 'compassionateforall@gmail.com',
  fax: '(844) 361-1170'
}

// Feedback changes: preserve unrelated content and detach the unavailable service without deleting it.
function correctedContent (section) {
  const content = { ...section.content }
  if (section.id === 'sec-hh-advantages') content.header = ADVANTAGE_HEADER
  if (['sec-hospice-contact', 'sec-landing-contact'].includes(section.id)) Object.assign(content, CONTACT)
  if (section.id === 'sec-hospice-above-beyond' && Array.isArray(content.cardIds)) {
    content.cardIds = content.cardIds.filter(id => id !== 'card-hosp-ab-6')
  }
  return content
}

// Feedback changes: preview by default; apply all edits and their before/after audit record atomically.
async function main () {
  require('dotenv').config({ quiet: true })
  const prisma = require('../src/config/db')
  try {
    await prisma.$transaction(async tx => {
      const sections = await tx.userCreatedSection.findMany({
        where: { id: { in: ['sec-hh-advantages', 'sec-hospice-contact', 'sec-landing-contact', 'sec-hospice-above-beyond'] } }
      })
      if (sections.length !== 4) throw new Error('Expected feedback sections are missing; no changes applied.')
      const edits = {}
      for (const section of sections) {
        const content = correctedContent(section)
        if (JSON.stringify(content) === JSON.stringify(section.content)) continue
        // The existing CMS undo handler reads colors from the snapshot root.
        edits[`section.${section.id}`] = {
          before: { ...section, colors: section.content.colors || {} },
          after: { ...section, content, colors: content.colors || {} }
        }
      }
      console.log(JSON.stringify({ mode: process.argv.includes('--apply') ? 'apply' : 'preview', edits }, null, 2))
      if (!process.argv.includes('--apply') || !Object.keys(edits).length) return
      for (const [key, { after }] of Object.entries(edits)) {
        await tx.userCreatedSection.update({ where: { id: key.slice('section.'.length) }, data: { content: after.content } })
      }
      await tx.appliedChange.create({ data: {
        id: `feedback-delivery-${require('node:crypto').randomUUID()}`,
        user: 'Feedback changes',
        changeContent: { summary: 'Product delivery feedback: agency name, contact information, unavailable pet therapy', edits }
      } })
    })
  } finally {
    await prisma.$disconnect()
  }
}

module.exports = { correctedContent }
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1 })
