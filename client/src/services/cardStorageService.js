// DT-903 DT-922 DT-622 Sprint 9
// PBall
// Service handling user-created cards with database persistence, direct element color storage, and i18n text path metadata

import { API_BASE_URL } from './api'

const STORAGE_KEY = 'cms_user_cards_store'

const DEFAULT_CARD_COLORS = {
  backgroundColor: { light: '#ffffff', dark: '#1e293b' },
  headerColor: { light: '#0f172a', dark: '#f8fafc' },
  textColor: { light: '#334155', dark: '#cbd5e1' }
}

export const CARD_TEXT_FIELDS = ['header', 'title', 'paragraph', 'text', 'imageAlt']

function rewritePathPrefix (pathValue, oldPrefix, newPrefix) {
  if (typeof pathValue !== 'string' || !oldPrefix) return pathValue
  if (pathValue.startsWith(oldPrefix)) {
    return `${newPrefix}${pathValue.slice(oldPrefix.length)}`
  }
  return pathValue
}

/**
 * Ensure localizable fields on a card's content object carry `<field>_path` entries
 * formatted as `cards.<cardId>.<field>`.
 */
export function ensureCardTextPaths (cardId, content = {}, oldId = null) {
  const id = String(cardId || '').trim()
  if (!id || !content || typeof content !== 'object') return content

  const oldPrefix = oldId && oldId !== id ? `cards.${String(oldId).trim()}.` : null
  const newPrefix = `cards.${id}.`
  const next = { ...content }

  for (const field of CARD_TEXT_FIELDS) {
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

  return next
}

export const CardStorageService = {
  data: (() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      const parsed = saved ? JSON.parse(saved) : []
      return Array.isArray(parsed)
        ? parsed.map(c => (c && c.id ? { ...c, content: ensureCardTextPaths(c.id, c.content || {}) } : c))
        : []
    } catch {
      return []
    }
  })(),

  getCards () {
    return [...this.data]
  },

  // DT-622 Sprint 8 - Preston Ball: Load card elements from backend database
  async loadFromDatabase () {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/content/cards`)
      if (res.ok) {
        const remoteCards = await res.json()
        if (Array.isArray(remoteCards)) {
          this.data = remoteCards.map(c => (
            c && c.id ? { ...c, content: ensureCardTextPaths(c.id, c.content || {}) } : c
          ))
          this._persist()
        }
      }
    } catch (err) {
      console.error('Failed to load user cards from database:', err)
    }
    return [...this.data]
  },

  getCardById (id) {
    return this.data.find(c => c.id === id) || null
  },

  createCard (card) {
    const trimmedId = String(card?.id || '').trim()
    if (!trimmedId) {
      throw new Error('Card ID cannot be empty')
    }
    if (this.data.some(c => c.id === trimmedId)) {
      throw new Error(`Card ID "${trimmedId}" already exists`)
    }

    const resolvedColors = card.colors || card.content?.colors || DEFAULT_CARD_COLORS
    const baseContent = card.content || { header: '', text: '', imageUrl: '', facing: 'left', iconName: 'Heart' }

    const mergedContent = {
      ...baseContent,
      header_path: baseContent.header_path || `cards.${trimmedId}.header`,
      ...(baseContent.paragraph !== undefined
        ? { paragraph_path: baseContent.paragraph_path || `cards.${trimmedId}.paragraph` }
        : { text_path: baseContent.text_path || `cards.${trimmedId}.text` }),
      colors: resolvedColors
    }

    const newCard = {
      id: trimmedId,
      layout: card.layout || 'HEADER_TEXT_BOX',
      colors: resolvedColors,
      content: ensureCardTextPaths(trimmedId, mergedContent)
    }

    this.data.push(newCard)
    this._persist()

    // DT-622 Sprint 8 - Preston Ball: Persist card to database
    async function dbCreateCard (cardData) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/content/cards`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cardData)
        })
        if (!res.ok) throw new Error('Database card creation failed')
        return await res.json()
      } catch (err) {
        console.error('Database card creation error:', err)
      }
    }
    dbCreateCard(newCard)

    return newCard
  },

  updateCard (id, cardUpdates) {
    const index = this.data.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error(`Card with ID "${id}" not found`)
    }

    const nextId = cardUpdates.id ? String(cardUpdates.id).trim() : this.data[index].id
    const mergedContent = { ...this.data[index].content, ...(cardUpdates.content || {}) }

    const updated = {
      ...this.data[index],
      ...cardUpdates,
      id: nextId,
      colors: { ...this.data[index].colors, ...(cardUpdates.colors || {}) },
      content: ensureCardTextPaths(nextId, mergedContent, nextId !== id ? id : null)
    }

    this.data[index] = updated
    this._persist()

    // DT-622 Sprint 8 - Preston Ball: Update card in database
    async function dbUpdateCard (cardId, updates) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/content/cards/${cardId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates)
        })
        if (!res.ok) throw new Error('Database card update failed')
        await res.json()
        return true
      } catch (err) {
        console.error('Database card update error:', err)
        return false
      }
    }
    // DT-893 Sprint 9 - Gandhar Tare: resolves to false when the database did
    // not save it, so the editor can say so instead of only "Updated".
    this.lastSave = dbUpdateCard(id, updated)

    return updated
  },

  deleteCard (id) {
    const index = this.data.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error(`Card with ID "${id}" not found`)
    }

    const removed = this.data.splice(index, 1)[0]
    this._persist()

    // DT-622 Sprint 8 - Preston Ball: Delete card from database
    async function dbDeleteCard (cardId) {
      try {
        const res = await fetch(`${API_BASE_URL}/admin/content/cards/${cardId}`, {
          method: 'DELETE'
        })
        if (!res.ok) throw new Error('Database card deletion failed')
        return await res.json()
      } catch (err) {
        console.error('Database card deletion error:', err)
      }
    }
    dbDeleteCard(id)

    return removed
  },

  // DT-625 Sprint 8 - Preston Ball: Rename card ID and cascade references across sections
  async renameCard (oldId, newId) {
    const trimmedOldId = String(oldId || '').trim()
    const trimmedNewId = String(newId || '').trim()
    if (!trimmedOldId || !trimmedNewId) throw new Error('Both old and new card IDs are required')
    if (trimmedOldId === trimmedNewId) return this.getCardById(trimmedOldId)

    if (this.data.some(c => c.id === trimmedNewId)) {
      throw new Error(`Card ID "${trimmedNewId}" already exists`)
    }

    const index = this.data.findIndex(c => c.id === trimmedOldId)
    if (index === -1) throw new Error(`Card with ID "${trimmedOldId}" not found`)

    const updated = {
      ...this.data[index],
      id: trimmedNewId,
      content: ensureCardTextPaths(trimmedNewId, this.data[index].content || {}, trimmedOldId)
    }
    this.data[index] = updated
    this._persist()

    // Cascade to SectionStorageService
    try {
      const { SectionStorageService } = await import('./sectionStorageService')
      const sections = SectionStorageService.getSections()
      sections.forEach(s => {
        if (Array.isArray(s.content?.cardIds) && s.content.cardIds.includes(trimmedOldId)) {
          const updatedCardIds = s.content.cardIds.map(cid => cid === trimmedOldId ? trimmedNewId : cid)
          SectionStorageService.updateSection(s.id, {
            content: { ...s.content, cardIds: updatedCardIds }
          })
        }
      })
    } catch (e) {
      console.warn('Could not cascade card rename to sections locally:', e)
    }

    // Persist to database
    try {
      await fetch(`${API_BASE_URL}/admin/content/cards/rename`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ oldId: trimmedOldId, newId: trimmedNewId })
      })
    } catch (err) {
      console.error('Database card rename error:', err)
    }

    return updated
  },

  _persist () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data))
    } catch (err) {
      console.error('Failed to persist user cards to localStorage:', err)
    }
  }
}
