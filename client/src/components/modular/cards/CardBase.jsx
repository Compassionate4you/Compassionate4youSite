export default function CardBody({ text }) {
  return splitParagraph(text).map((b, i) =>
    b.type === 'list' ? (
      <ul key={i} className="card-list">{b.items.map((li, j) => <li key={j}>{li}</li>)}</ul>
    ) : (
      <p key={i}>{b.text}</p>
    )
  );
}

export function splitParagraph(text) {
  const lines = String(text).split('\n').filter((l) => l.trim());
  const blocks = [];
  let list = null;
  lines.forEach((line) => {
    if (line.startsWith('- ')) {
      if (!list) { list = []; blocks.push({ type: 'list', items: list }); }
      list.push(line.slice(2));
    } else {
      list = null;
      blocks.push({ type: 'p', text: line });
    }
  });
  return blocks;
}

export function pickText(value, lang) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  const short = (lang || 'en').split('-')[0];
  return value[short] || value.en || '';
}

/**
 * Resolve text via react-i18next `t()` when an i18n path is provided,
 * falling back to the stored English/localized value if missing or untranslated.
 */
export function resolveLocalizedText(t, path, fallbackValue, lang = 'en') {
  const fallback = pickText(fallbackValue, lang);
  const trimmedPath = typeof path === 'string' ? path.trim() : '';
  if (trimmedPath && typeof t === 'function') {
    const translated = t(trimmedPath, { defaultValue: fallback });
    if (typeof translated === 'string' && translated !== '' && translated !== trimmedPath) {
      return translated;
    }
  }
  return fallback;
}

/**
 * Resolve a text field (or ordered list of alias field names) from a content/item object.
 * Checks `<field>_path` (and optional `text_address[field]`) before falling back to `source[field]`.
 */
export function resolveContentText(t, source = {}, fields = [], lang = 'en', fallbackValue = '') {
  const fieldList = Array.isArray(fields) ? fields : [fields];
  const obj = source || {};

  let resolvedPath = '';
  let resolvedFallback = '';

  for (const field of fieldList) {
    if (!resolvedPath) {
      const candidatePath = obj[`${field}_path`] || obj.text_address?.[field];
      if (typeof candidatePath === 'string' && candidatePath.trim()) {
        resolvedPath = candidatePath.trim();
      }
    }
    if (!resolvedFallback && obj[field] !== undefined && obj[field] !== null && obj[field] !== '') {
      const picked = pickText(obj[field], lang);
      if (picked) resolvedFallback = picked;
    }
  }

  if (!resolvedFallback && fallbackValue) {
    resolvedFallback = pickText(fallbackValue, lang);
  }

  return resolveLocalizedText(t, resolvedPath, resolvedFallback, lang);
}

/**
 * Resolve an array of localized strings/items from an i18n path when available,
 * falling back to the provided inline array.
 */
export function resolveLocalizedList(t, path, fallbackList) {
  const trimmedPath = typeof path === 'string' ? path.trim() : '';
  if (trimmedPath && typeof t === 'function') {
    const translated = t(trimmedPath, { returnObjects: true, defaultValue: fallbackList });
    if (Array.isArray(translated) && translated.length > 0) {
      return translated;
    }
  }
  return Array.isArray(fallbackList) ? fallbackList : undefined;
}
