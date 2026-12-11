const fs = require('node:fs');
const path = require('node:path');

const LOCALES_DIR = path.resolve(__dirname, '../client/src/locales');
const REPORT_PATH = path.resolve(__dirname, 'translation-report.json');
const CANONICAL_LOCALE = 'en';
const DEFAULT_LOCALES = ['es', 'pa', 'ur'];
const CMS_ROOT_KEYS = ['sections', 'cards'];

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : undefined;
};

const SHOULD_TRANSLATE = flag('translate-missing');
const OVERWRITE_EXISTING = flag('overwrite');
const PRESERVE_UNCHANGED = flag('preserve-unchanged');
const DRY_RUN = flag('dry-run');
const CHECK_ONLY = flag('check');
const MARK_UNTRANSLATED = flag('mark-untranslated');
const LIST_LANGUAGES = flag('list-languages');
const ALL_SUPPORTED = flag('all-supported');

const TRANSLATE_URL = (process.env.LIBRETRANSLATE_URL || '').replace(/\/$/, '');
const API_KEY = process.env.LIBRETRANSLATE_API_KEY;
const DELAY_MS = Number(process.env.LIBRETRANSLATE_DELAY_MS || 0);
const CODE_MAP = (() => {
  try { return JSON.parse(process.env.LIBRETRANSLATE_CODE_MAP || '{}'); } catch { return {}; }
})();

const API_BASE_URL = (
  option('api-url') ||
  process.env.API_BASE_URL ||
  process.env.VITE_API_BASE_URL ||
  'http://localhost:3001/api'
).replace(/\/$/, '');
const API_AUTH_TOKEN = option('auth-token') || process.env.API_AUTH_TOKEN || '';
const SECTIONS_FILE = option('sections-file');
const CARDS_FILE = option('cards-file');

// Keys that must never be machine translated (emails, phone/fax numbers, street addresses, chatbot highlight phrases).
const SKIP_KEY_PATTERNS = [
  /^chatbot\.highlightPhrases\./,
  /(^|\.)(email|phone|fax)$/i,
  /(^|\.)(address\d*|addressLine\d+|contactAddressLine\d+|mapAddress)$/i,
];

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isMissing(value) {
  return value === undefined || value === null || value === '' ||
    (typeof value === 'string' && value.startsWith('[UNTRANSLATED:'));
}

// Text that has no words to translate (phone numbers, emails, URLs, numeric codes).
function isTranslatable(text) {
  return /[A-Za-z]{3,}/.test(text) && !/@|https?:\/\//i.test(text);
}

// Placeholders such as {{name}}, $t(other.key), and HTML tags must survive translation.
const PLACEHOLDER = /\{\{[^}]+\}\}|\$t\([^)]+\)|<[^>]+>/g;

function protect(text) {
  const saved = [];
  const masked = String(text).replace(PLACEHOLDER, (match) => {
    saved.push(match);
    return `XQ${saved.length - 1}X`;
  });
  return { masked, saved };
}

function restore(text, saved) {
  let out = text;
  for (let i = 0; i < saved.length; i += 1) {
    const token = new RegExp(`XQ\\s*${i}\\s*X`, 'i');
    if (!token.test(out)) throw new Error(`placeholder ${saved[i]} was lost in translation`);
    out = out.replace(token, saved[i]);
  }
  return out;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url, options = {}, timeoutMs = 30000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error(`HTTP ${response.status} ${detail.slice(0, 120)}`.trim());
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function api(pathname, options = {}) {
  return fetchJson(`${TRANSLATE_URL}${pathname}`, options);
}

const endpointCode = (locale) => CODE_MAP[locale] || locale;

async function translateText(text, locale) {
  const { masked, saved } = protect(text);
  const body = { q: masked, source: CANONICAL_LOCALE, target: endpointCode(locale), format: 'text' };
  if (API_KEY) body.api_key = API_KEY;
  const result = await api('/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!result || typeof result.translatedText !== 'string' || !result.translatedText.trim()) {
    throw new Error('empty translation returned');
  }
  if (DELAY_MS) await sleep(DELAY_MS);
  return restore(result.translatedText, saved);
}

// -----------------------------------------------------------------------------
// Database / CMS extraction helpers
// -----------------------------------------------------------------------------

function pickEnglishText(value) {
  if (typeof value === 'string') return value;
  if (isObject(value) && typeof value.en === 'string') return value.en;
  return '';
}

function parseRowContent(row) {
  if (!row || typeof row !== 'object') return {};
  if (typeof row.content === 'string') {
    try {
      return JSON.parse(row.content);
    } catch (error) {
      console.warn(`Skipping malformed content JSON on "${row.id || 'unknown'}": ${error.message}`);
      return {};
    }
  }
  return isObject(row.content) ? row.content : {};
}

function unwrapCollection(payload, fallbackKey) {
  if (Array.isArray(payload)) return payload;
  if (isObject(payload)) {
    if (Array.isArray(payload[fallbackKey])) return payload[fallbackKey];
    if (Array.isArray(payload.data)) return payload.data;
    if (Array.isArray(payload.rows)) return payload.rows;
  }
  return [];
}

async function loadCmsRecords(resourceName, filePathOverride) {
  if (filePathOverride) {
    const resolved = path.resolve(process.cwd(), filePathOverride);
    const raw = JSON.parse(fs.readFileSync(resolved, 'utf8'));
    return unwrapCollection(raw, resourceName);
  }

  const headers = { Accept: 'application/json' };
  if (API_AUTH_TOKEN) headers.Authorization = `Bearer ${API_AUTH_TOKEN}`;
  const url = `${API_BASE_URL}/admin/content/${resourceName}`;
  try {
    const payload = await fetchJson(url, { headers });
    return unwrapCollection(payload, resourceName);
  } catch (error) {
    throw new Error(
      `Failed to fetch ${url} (${error.message}). ` +
      'Set API_BASE_URL / --api-url=<url> (and API_AUTH_TOKEN if required), or pass --sections-file=... and --cards-file=....'
    );
  }
}

// Recursively scans an object/array for `<field>_path` (and optional `text_address[field]`)
// entries and pairs each path with its corresponding English string value.
function collectTextPaths(node, collected) {
  if (Array.isArray(node)) {
    for (const item of node) collectTextPaths(item, collected);
    return;
  }
  if (!isObject(node)) return;

  // Support optional `text_address` map: { header: "sections.foo.header", ... }
  if (isObject(node.text_address)) {
    for (const [field, pathValue] of Object.entries(node.text_address)) {
      const trimmedPath = typeof pathValue === 'string' ? pathValue.trim() : '';
      const englishValue = pickEnglishText(node[field]);
      if (trimmedPath && englishValue.trim()) {
        collected.push({ path: trimmedPath, value: englishValue });
      }
    }
  }

  for (const [key, value] of Object.entries(node)) {
    if (key.endsWith('_path') && typeof value === 'string') {
      const trimmedPath = value.trim();
      const baseField = key.slice(0, -5);
      const englishValue = pickEnglishText(node[baseField]);
      if (trimmedPath && englishValue.trim()) {
        collected.push({ path: trimmedPath, value: englishValue });
      }
      continue;
    }

    if (key !== 'text_address' && (isObject(value) || Array.isArray(value))) {
      collectTextPaths(value, collected);
    }
  }
}

function setByPath(root, dotPath, value) {
  const parts = String(dotPath).split('.').filter(Boolean);
  if (parts.length === 0) return;

  let cursor = root;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const part = parts[i];
    const nextIsIndex = /^\d+$/.test(parts[i + 1]);
    const key = Array.isArray(cursor) && /^\d+$/.test(part) ? Number(part) : part;

    if (cursor[key] === undefined || cursor[key] === null || typeof cursor[key] !== 'object') {
      cursor[key] = nextIsIndex ? [] : {};
    }
    cursor = cursor[key];
  }

  const last = parts[parts.length - 1];
  const lastKey = Array.isArray(cursor) && /^\d+$/.test(last) ? Number(last) : last;
  cursor[lastKey] = value;
}

function buildCmsTranslationTree(sections, cards) {
  const tree = { sections: {}, cards: {} };
  const extracted = [];
  const ignoredPaths = [];
  const recordsWithoutPaths = [];

  for (const record of [...sections, ...cards]) {
    const before = extracted.length;
    const content = parseRowContent(record);
    collectTextPaths(record, extracted);
    if (record.content !== content) {
      collectTextPaths(content, extracted);
    }
    if (extracted.length === before && record?.id) {
      recordsWithoutPaths.push(record.id);
    }
  }

  for (const entry of extracted) {
    const rootSegment = entry.path.split('.')[0];
    if (!CMS_ROOT_KEYS.includes(rootSegment)) {
      ignoredPaths.push(entry.path);
      continue;
    }
    setByPath(tree, entry.path, entry.value);
  }

  return {
    tree,
    count: extracted.length - ignoredPaths.length,
    ignoredPaths,
    recordsWithoutPaths,
  };
}

// -----------------------------------------------------------------------------
// Translation sync logic (scoped to CMS `sections` and `cards` trees)
// -----------------------------------------------------------------------------

function needsWork(oldValue, sourceValue) {
  if (typeof sourceValue !== 'string') return isMissing(oldValue);
  const englishCopy = typeof oldValue === 'string' && oldValue === sourceValue && isTranslatable(oldValue);
  return isMissing(oldValue) || englishCopy;
}

// Walks a fresh English CMS branch (`sections` or `cards`).
// Objects and arrays recurse; strings are the leaves.
async function syncBranch(source, existing, previousSource, locale, stats, keyPath) {
  const isArray = Array.isArray(source);
  const result = isArray ? [] : {};
  const keys = isArray ? source.map((_, i) => i) : Object.keys(source);

  for (const key of keys) {
    const sourceValue = source[key];
    const oldValue = existing?.[key];
    const prevSourceValue = previousSource?.[key];
    const currentPath = keyPath ? `${keyPath}.${key}` : String(key);

    if (isObject(sourceValue) || Array.isArray(sourceValue)) {
      const child = await syncBranch(
        sourceValue,
        isObject(oldValue) || Array.isArray(oldValue) ? oldValue : undefined,
        isObject(prevSourceValue) || Array.isArray(prevSourceValue) ? prevSourceValue : undefined,
        locale,
        stats,
        currentPath
      );
      if (countLeaves(child) === 0 && countLeaves(sourceValue) > 0) continue;
      result[key] = child;
      continue;
    }

    if (typeof sourceValue !== 'string') {
      result[key] = sourceValue;
      continue;
    }

    const skip = SKIP_KEY_PATTERNS.some((p) => p.test(currentPath)) || !isTranslatable(sourceValue);
    if (skip) {
      // Keep non-translatable literals (addresses, phones, emails) in place as English strings.
      result[key] = sourceValue;
      stats.skipped.push(currentPath);
      continue;
    }

    // By default, CMS sections/cards are replaced cleanly. With --preserve-unchanged (and without --overwrite),
    // keep an existing non-English translation only when the English source text has not changed.
    const canPreserve = PRESERVE_UNCHANGED &&
      !OVERWRITE_EXISTING &&
      prevSourceValue === sourceValue &&
      !needsWork(oldValue, sourceValue);

    if (canPreserve) {
      result[key] = oldValue;
      stats.preserved += 1;
      continue;
    }

    if (SHOULD_TRANSLATE) {
      try {
        result[key] = await translateText(sourceValue, locale);
        stats.translated.push(currentPath);
      } catch (error) {
        if (MARK_UNTRANSLATED) result[key] = `[UNTRANSLATED: ${locale}] ${sourceValue}`;
        else result[key] = sourceValue;
        stats.errors.push(`${currentPath}: ${error.message}`);
      }
    } else if (MARK_UNTRANSLATED) {
      result[key] = `[UNTRANSLATED: ${locale}] ${sourceValue}`;
      stats.missing.push(currentPath);
    } else {
      // Offline replacement mode: write the English source value so the key exists and displays readable text;
      // a subsequent --translate-missing run will detect English copies and translate them.
      result[key] = sourceValue;
      stats.missing.push(currentPath);
    }
  }

  return isArray ? result.filter((v) => v !== undefined) : result;
}

function countLeaves(value) {
  if (!isObject(value) && !Array.isArray(value)) return 1;
  if (Array.isArray(value) && value.length === 0) return 0;
  return Object.values(value).reduce((sum, child) => sum + countLeaves(child), 0);
}

async function supportedLanguages() {
  const list = await api('/languages');
  return new Map(list.map((l) => [l.code, l]));
}

async function main() {
  if ((SHOULD_TRANSLATE || LIST_LANGUAGES || ALL_SUPPORTED) && !TRANSLATE_URL) {
    console.error('Set LIBRETRANSLATE_URL to a LibreTranslate-compatible endpoint (for example http://localhost:5000).');
    process.exitCode = 1;
    return;
  }
  if (OVERWRITE_EXISTING && !SHOULD_TRANSLATE) {
    console.error('--overwrite requires --translate-missing.');
    process.exitCode = 1;
    return;
  }

  let languages = null;
  if (TRANSLATE_URL && (SHOULD_TRANSLATE || LIST_LANGUAGES || ALL_SUPPORTED)) {
    try {
      languages = await supportedLanguages();
    } catch (error) {
      console.error(`Could not reach ${TRANSLATE_URL}/languages: ${error.message}`);
      process.exitCode = 1;
      return;
    }
  }

  if (LIST_LANGUAGES) {
    console.log(`${languages.size} languages at ${TRANSLATE_URL}:`);
    for (const [code, lang] of languages) console.log(`  ${code.padEnd(8)} ${lang.name}`);
    return;
  }

  // 1. Pull user-created sections and cards from the database (or local JSON files if provided).
  console.log(
    SECTIONS_FILE || CARDS_FILE
      ? 'Loading CMS sections and cards from local JSON files...'
      : `Fetching CMS sections and cards from ${API_BASE_URL}/admin/content/{sections,cards}...`
  );
  const [sections, cards] = await Promise.all([
    loadCmsRecords('sections', SECTIONS_FILE),
    loadCmsRecords('cards', CARDS_FILE),
  ]);
  const {
    tree: cmsTree,
    count: extractedCount,
    ignoredPaths,
    recordsWithoutPaths,
  } = buildCmsTranslationTree(sections, cards);
  console.log(`Loaded ${sections.length} sections and ${cards.length} cards (${extractedCount} localized text paths extracted).`);
  if (recordsWithoutPaths.length > 0) {
    console.warn(`Warning: ${recordsWithoutPaths.length} record(s) had no *_path fields: ${recordsWithoutPaths.slice(0, 6).join(', ')}`);
  }
  if (ignoredPaths.length > 0) {
    console.warn(`Ignored ${ignoredPaths.length} path(s) outside sections.* / cards.*: ${ignoredPaths.slice(0, 5).join(', ')}`);
  }

  // 2. Update the canonical English locale file (replacing only `sections` and `cards`).
  const sourcePath = path.join(LOCALES_DIR, CANONICAL_LOCALE, 'translation.json');
  const previousSource = fs.existsSync(sourcePath)
    ? JSON.parse(fs.readFileSync(sourcePath, 'utf8'))
    : {};

  const updatedSource = {
    ...previousSource,
    sections: cmsTree.sections,
    cards: cmsTree.cards,
  };

  if (!DRY_RUN && !CHECK_ONLY) {
    fs.mkdirSync(path.dirname(sourcePath), { recursive: true });
    fs.writeFileSync(sourcePath, `${JSON.stringify(updatedSource, null, 2)}\n`, 'utf8');
    console.log(`Updated ${path.relative(process.cwd(), sourcePath)} (replaced sections & cards; kept all other site keys).`);
  } else {
    console.log(`[dry-run/check] Would replace sections & cards in ${path.relative(process.cwd(), sourcePath)}.`);
  }

  // 3. Determine target locales.
  const existingFolders = fs.existsSync(LOCALES_DIR)
    ? fs.readdirSync(LOCALES_DIR).filter((d) => d !== CANONICAL_LOCALE && fs.existsSync(path.join(LOCALES_DIR, d, 'translation.json')))
    : [];

  let targets = option('locales')
    ? option('locales').split(',').map((s) => s.trim()).filter(Boolean)
    : (existingFolders.length > 0 ? existingFolders : DEFAULT_LOCALES);

  if (ALL_SUPPORTED) {
    targets = [...new Set([...existingFolders, ...[...languages.keys()].filter((c) => c !== CANONICAL_LOCALE)])];
  }

  const report = {
    generatedAt: new Date().toISOString(),
    source: SECTIONS_FILE || CARDS_FILE ? 'files' : API_BASE_URL,
    endpoint: TRANSLATE_URL || null,
    sectionsCount: sections.length,
    cardsCount: cards.length,
    extractedPaths: extractedCount,
    locales: {},
  };
  let hasErrors = false;

  // 4. Replace only `sections` and `cards` in each target locale JSON, leaving static site translations untouched.
  for (const locale of targets) {
    if (SHOULD_TRANSLATE && languages && !languages.has(endpointCode(locale))) {
      console.warn(`\n${locale}: not supported by this endpoint (see --list-languages). Skipped.`);
      report.locales[locale] = { skipped: 'unsupported by endpoint' };
      continue;
    }

    const directory = path.join(LOCALES_DIR, locale);
    const targetPath = path.join(directory, 'translation.json');
    let existing = {};
    if (fs.existsSync(targetPath)) {
      try {
        existing = JSON.parse(fs.readFileSync(targetPath, 'utf8'));
      } catch (error) {
        console.error(`\n${locale}: cannot parse ${targetPath}: ${error.message}. Nothing written.`);
        hasErrors = true;
        continue;
      }
    }

    const stats = { translated: [], preserved: 0, missing: [], skipped: [], errors: [] };
    const nextSections = await syncBranch(
      cmsTree.sections,
      PRESERVE_UNCHANGED ? existing.sections : undefined,
      previousSource.sections,
      locale,
      stats,
      'sections'
    );
    const nextCards = await syncBranch(
      cmsTree.cards,
      PRESERVE_UNCHANGED ? existing.cards : undefined,
      previousSource.cards,
      locale,
      stats,
      'cards'
    );

    // Preserve every non-CMS key in the locale file verbatim; replace `sections` and `cards`.
    const merged = {
      ...existing,
      sections: nextSections,
      cards: nextCards,
    };

    if (!DRY_RUN && !CHECK_ONLY) {
      fs.mkdirSync(directory, { recursive: true });
      fs.writeFileSync(targetPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
    }

    console.log(`\n${locale}: translated ${stats.translated.length}, preserved ${stats.preserved}, untranslated/fallback ${stats.missing.length}, skipped (non-translatable) ${stats.skipped.length}, errors ${stats.errors.length}`);
    if (stats.missing.length) console.log(`  first untranslated: ${stats.missing.slice(0, 6).join(', ')}`);
    if (stats.errors.length) { hasErrors = true; console.warn(`  errors: ${stats.errors.slice(0, 4).join(' | ')}`); }
    report.locales[locale] = {
      translated: stats.translated,
      missing: stats.missing,
      skipped: stats.skipped,
      errors: stats.errors,
    };
  }

  if (SHOULD_TRANSLATE && !DRY_RUN && !CHECK_ONLY) {
    fs.writeFileSync(REPORT_PATH, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
    console.log(`\nMachine-translated keys are listed in ${path.relative(process.cwd(), REPORT_PATH)} so a fluent speaker can review them.`);
  }
  if (hasErrors) process.exitCode = 1;
}

main().catch((error) => {
  console.error(`Translation generation failed: ${error.message}`);
  process.exitCode = 1;
});
