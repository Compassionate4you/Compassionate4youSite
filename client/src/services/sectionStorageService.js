// DT-903 DT-922 DT-622 Sprint 9
// PBall
// Service handling user-created sections with database persistence, direct element color storage, and i18n text path metadata

import { API_BASE_URL } from './api'

const STORAGE_KEY = 'cms_user_sections_store'

const DEFAULT_SECTION_COLORS = {
  backgroundColor: { light: '#ffffff', dark: '#0f172a' },
  headerColor: { light: '#0f172a', dark: '#f8fafc' },
  textColor: { light: '#334155', dark: '#cbd5e1' },
  accentColor: { light: '#366454', dark: '#4ade80' }
}

export const SECTION_TEXT_FIELDS = [
  'header',
  'title',
  'text',
  'subtitle',
  'description',
  'paragraph',
  'label',
  'buttonText',
  'primaryLabel',
  'secondaryButtonText',
  'homeLabel',
  'imageAlt',
  'directionsText',
  'mapAddress',
  'addressLine1',
  'addressLine2'
]

function rewritePathPrefix (pathValue, oldPrefix, newPrefix) {
  if (typeof pathValue !== 'string' || !oldPrefix) return pathValue
  if (pathValue.startsWith(oldPrefix)) {
    return `${newPrefix}${pathValue.slice(oldPrefix.length)}`
  }
  return pathValue
}

/**
 * Ensure localizable fields on a section's content object carry `<field>_path` entries
 * formatted as `sections.<sectionId>.<field>`.
 */
export function ensureSectionTextPaths (sectionId, content = {}, oldId = null) {
  const id = String(sectionId || '').trim()
  if (!id || !content || typeof content !== 'object') return content

  const oldPrefix = oldId && oldId !== id ? `sections.${String(oldId).trim()}.` : null
  const newPrefix = `sections.${id}.`
  const next = { ...content }

  for (const field of SECTION_TEXT_FIELDS) {
    const pathKey = `${field}_path`
    const existingPath = rewritePathPrefix(next[pathKey], oldPrefix, newPrefix)
    const rawValue = next[field]
    const hasText = typeof rawValue === 'string'
      ? rawValue.trim().length > 0
      : Boolean(rawValue && typeof rawValue === 'object' && Object.values(rawValue).some(v => typeof v === 'string' && v.trim().length > 0))

    if (typeof existingPath === 'string' && existingPath.trim()) {
      next[pathKey] = existingPath.trim()
    } else if (hasText) {
      next[pathKey] = `${newPrefix}${field}`
    }
  }

  if (Array.isArray(next.faqItems)) {
    next.faqItems = next.faqItems.map((item, idx) => {
      if (!item || typeof item !== 'object') return item
      const updatedItem = { ...item }
      const qPath = rewritePathPrefix(updatedItem.question_path, oldPrefix, newPrefix)
      const aPath = rewritePathPrefix(updatedItem.answer_path, oldPrefix, newPrefix)
      if (typeof qPath === 'string' && qPath.trim()) {
        updatedItem.question_path = qPath.trim()
      } else if (typeof updatedItem.question === 'string' && updatedItem.question.trim()) {
        updatedItem.question_path = `${newPrefix}faqItems.${idx}.question`
      }
      if (typeof aPath === 'string' && aPath.trim()) {
        updatedItem.answer_path = aPath.trim()
      } else if (typeof updatedItem.answer === 'string' && updatedItem.answer.trim()) {
        updatedItem.answer_path = `${newPrefix}faqItems.${idx}.answer`
      }
      return updatedItem
    })
  }

  if (Array.isArray(next.items)) {
    next.items = next.items.map((item, idx) => {
      if (!item || typeof item !== 'object') return item
      const updatedItem = { ...item }
      for (const itemField of ['title', 'heading', 'description']) {
        const pathKey = `${itemField}_path`
        const existingItemPath = rewritePathPrefix(updatedItem[pathKey], oldPrefix, newPrefix)
        if (typeof existingItemPath === 'string' && existingItemPath.trim()) {
          updatedItem[pathKey] = existingItemPath.trim()
        } else if (typeof updatedItem[itemField] === 'string' && updatedItem[itemField].trim()) {
          updatedItem[pathKey] = `${newPrefix}items.${idx}.${itemField}`
        }
      }
      return updatedItem
    })
  }

  return next
}

export const SectionStorageService = {
  data: (() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      const parsed = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed)
        ? parsed.map(s => (s && s.id ? { ...s, content: ensureSectionTextPaths(s.id, s.content || {}) } : s))
        : []
    } catch {
      return []
    }
  })(),

  getSections () {
    return [...this.data]
  },

  // DT-622 Sprint 8 - Preston Ball: Load sections from backend database
  async loadFromDatabase () {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/content/sections`)
      if (res.ok) {
        const remoteSections = await res.json()
        if (Array.isArray(remoteSections)) {
          this.data = remoteSections.map(s => (
            s && s.id ? { ...s, content: ensureSectionTextPaths(s.id, s.content || {}) } : s
          ))
          this._persist()
        }
      }
    } catch (err) {
      console.error('Failed to load user sections from database:', err)
    }
    return [...this.data]
  },

  getSectionById (id) {
    return this.data.find(s => s.id === id) || null
  },

  createSection (section) {
    const trimmedId = String(section?.id || '').trim()
    if (!trimmedId) throw new Error('Section ID cannot be empty')
    if (this.data.some(s => s.id === trimmedId)) {
      throw new Error(`Section ID "${trimmedId}" already exists`)
    }

    const resolvedColors = section.colors || section.content?.colors || DEFAULT_SECTION_COLORS

    const baseContent = {
      ...(section.content || {}),
      colors: resolvedColors,
      header: section.content?.header || '',
      header_path: section.content?.header_path || `sections.${trimmedId}.header`,
      text: section.content?.text || '',
      text_path: section.content?.text_path || `sections.${trimmedId}.text`,
      imageUrl: section.content?.imageUrl || '',
      imagePosition: section.content?.imagePosition || 'left',
      gridCols: Number(section.content?.gridCols || 3),
      cardIds: section.content?.cardIds || [],
      faqItems: section.content?.faqItems || [],
      mapAddress: section.content?.mapAddress || '1501 N Broadway, Ste 350A/B, Walnut Creek, CA 94596'
    }

    const newSection = {
      id: trimmedId,
      layout: section.layout || 'HEADER_TEXT',
      colors: resolvedColors,
      content: ensureSectionTextPaths(trimmedId, baseContent)
    }

    this.data.push(newSection)
    this._persist()

    // DT-622 Sprint 8 - Preston Ball: Persist section to the database
    async function dbCreateSection (sectionData) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/content/sections`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sectionData)
        })
        if (!res.ok) throw new Error('Database section creation failed')
        return await res.json()
      } catch (err) {
        console.error('Database section creation error:', err)
      }
    }
    dbCreateSection(newSection)

    return newSection
  },

  updateSection (id, sectionUpdates) {
    const index = this.data.findIndex(s => s.id === id)
    if (index === -1) throw new Error(`Section with ID "${id}" not found`)

    const nextId = sectionUpdates.id ? String(sectionUpdates.id).trim() : this.data[index].id
    const mergedContent = { ...this.data[index].content, ...(sectionUpdates.content || {}) }

    const updated = {
      ...this.data[index],
      ...sectionUpdates,
      id: nextId,
      colors: { ...this.data[index].colors, ...(sectionUpdates.colors || {}) },
      content: ensureSectionTextPaths(nextId, mergedContent, nextId !== id ? id : null)
    }

    this.data[index] = updated
    this._persist()

    // DT-622 Sprint 8 - Preston Ball: Update section in the database
    async function dbUpdateSection (sectionId, updates) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/content/sections/${sectionId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates)
        })
        if (!res.ok) throw new Error('Database section update failed')
        await res.json()
        return true
      } catch (err) {
        console.error('Database section update error:', err)
        return false
      }
    }
    // DT-893 Sprint 9 - Gandhar Tare: resolves to false when the database did
    // not save it, so the editor can say so instead of only "Updated".
    this.lastSave = dbUpdateSection(id, updated)

    return updated
  },

  deleteSection (id) {
    const index = this.data.findIndex(s => s.id === id)
    if (index === -1) throw new Error(`Section with ID "${id}" not found`)

    const removed = this.data.splice(index, 1)[0]
    this._persist()

    // DT-622 Sprint 8 - Preston Ball: Delete section from the database
    async function dbDeleteSection (sectionId) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/content/sections/${sectionId}`, {
          method: 'DELETE'
        })
        if (!res.ok) throw new Error('Database section deletion failed')
        return await res.json()
      } catch (err) {
        console.error('Database section deletion error:', err)
      }
    }
    dbDeleteSection(id)

    return removed
  },

  // DT-625 Sprint 8 - Preston Ball: Rename section ID and cascade references across pages
  async renameSection (oldId, newId) {
    const trimmedOldId = String(oldId || '').trim()
    const trimmedNewId = String(newId || '').trim()
    if (!trimmedOldId || !trimmedNewId) throw new Error('Both old and new section IDs are required')
    if (trimmedOldId === trimmedNewId) return this.getSectionById(trimmedOldId)

    if (this.data.some(s => s.id === trimmedNewId)) {
      throw new Error(`Section ID "${trimmedNewId}" already exists`)
    }

    const index = this.data.findIndex(s => s.id === trimmedOldId)
    if (index === -1) throw new Error(`Section with ID "${trimmedOldId}" not found`)

    const updated = {
      ...this.data[index],
      id: trimmedNewId,
      content: ensureSectionTextPaths(trimmedNewId, this.data[index].content || {}, trimmedOldId)
    }
    this.data[index] = updated
    this._persist()

    // Cascade to PageStorageService
    try {
      const { PageStorageService } = await import('./pageStorageService')
      const pages = PageStorageService.getPages()
      pages.forEach(p => {
        if (Array.isArray(p.content?.sectionIds) && p.content.sectionIds.includes(trimmedOldId)) {
          const updatedSectionIds = p.content.sectionIds.map(sid => sid === trimmedOldId ? trimmedNewId : sid)
          PageStorageService.updatePage(p.id, {
            content: { ...p.content, sectionIds: updatedSectionIds }
          })
        }
      })
    } catch (e) {
      console.warn('Could not cascade section rename to pages locally:', e)
    }

    // Persist to database
    try {
      await fetch(`${API_BASE_URL}/admin/content/sections/rename`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ oldId: trimmedOldId, newId: trimmedNewId })
      })
    } catch (err) {
      console.error('Database section rename error:', err)
    }

    return updated
  },

  _persist () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data))
    } catch (err) {
      console.error('Failed to persist user sections to localStorage:', err)
    }
  }
}
