const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const contentDir = path.join(root, 'content');
const audioDir = path.join(root, 'audio');
const outputDir = path.join(root, 'dist');
const articleDir = path.join(outputDir, 'articles');
const allowedKeys = new Set(['slug', 'date', 'vendor', 'genre', 'kind', 'url', 'evidenceType', 'evidenceText', 'evidenceCite', 'evidenceItems']);
const videoHosts = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be']);

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderInline(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<code class="inline-token">$1</code>');
}

function renderArticleHeading(title) {
  return title.split(/([\p{Script=Latin}0-9][\x20-\x7e\p{Script=Latin}]*)/u).map((part, index) => {
    const text = escapeHtml(part);
    return index % 2 ? `<span class="headline-latin">${text}</span>` : text;
  }).join('');
}

function renderArticleBlock(block) {
  const heading = /^##[ \t]+([^\n]+)(?:\n([\s\S]+))?$/.exec(block);
  if (!heading) return `<p>${renderInline(block)}</p>`;
  const [, title, paragraph] = heading;
  return `<h2>${renderInline(title)}</h2>${paragraph ? `\n<p>${renderInline(paragraph)}</p>` : ''}`;
}

function renderArticle(template, signal, blocks) {
  const values = {
    title: escapeHtml(signal.title),
    heading: renderArticleHeading(signal.title),
    description: escapeHtml(signal.summary.replace(/`/g, '')),
    summary: renderInline(signal.summary),
    date: escapeHtml(signal.date),
    metadata: escapeHtml(`${signal.vendor} · ${signal.genre}`),
    permalink: `../#${signal.slug}`,
    source: escapeHtml(signal.url),
    body: blocks.map(renderArticleBlock).join('\n')
  };
  return template.replace(/\{\{([a-z]+)\}\}/g, (_, key) => values[key]);
}

function filesIn(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name, 'en')).flatMap(entry => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return filesIn(full);
    return entry.isFile() && entry.name.endsWith('.md') ? [full] : [];
  });
}

function weekDetails(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) throw new Error('date must be YYYY-MM-DD');
  const date = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dateString) throw new Error('invalid calendar date');
  const monday = new Date(date);
  monday.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
  const thursday = new Date(monday);
  thursday.setUTCDate(monday.getUTCDate() + 3);
  const isoYear = thursday.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const week = Math.ceil((((thursday - yearStart) / 86400000) + 1) / 7);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);
  const short = d => `${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`;
  const weekCode = `W${String(week).padStart(2, '0')}`;
  return { weekId: `${isoYear}-${weekCode}`, weekCode, weekRange: `${short(monday)}–${short(sunday)}` };
}

function parseSignal(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const match = /^---\n([\s\S]*?)\n---\n+#[ \t]+(.+)\n+([\s\S]*?)\s*$/.exec(text);
  if (!match) throw new Error('expected front matter, a # title, and a summary');
  const fields = {};
  for (const line of match[1].split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const entry = /^([A-Za-z][A-Za-z0-9]*):\s*(.*?)\s*$/.exec(line);
    if (!entry || !allowedKeys.has(entry[1])) throw new Error(`unknown or invalid field: ${line}`);
    const [, key, raw] = entry;
    if (Object.hasOwn(fields, key)) throw new Error(`duplicate field: ${key}`);
    if (raw.startsWith('"') || raw.startsWith('[')) {
      try { fields[key] = JSON.parse(raw); } catch { throw new Error(`invalid quoted value for ${key}; use JSON double quotes`); }
    } else fields[key] = raw;
  }
  for (const key of ['slug', 'date', 'vendor', 'genre', 'kind', 'url']) {
    if (typeof fields[key] !== 'string' || !fields[key].trim()) throw new Error(`missing or invalid ${key}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(fields.slug)) throw new Error('slug must contain lowercase letters, digits, and hyphens');
  if (!['primitive', 'insight'].includes(fields.kind)) throw new Error('kind must be primitive or insight');
  let url;
  try { url = new URL(fields.url); } catch { throw new Error('url must be an absolute http(s) URL'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('url must be an absolute http(s) URL');
  const title = match[2].trim();
  const [summary, ...article] = match[3].trim().split(/\n(?:[ \t]*\n)+/);
  if (!title || !summary) throw new Error('title and a summary paragraph are required');
  const isVideo = videoHosts.has(url.hostname);
  if (isVideo && !article.some(block => !/^##[ \t]+[^\n]+$/.test(block))) {
    throw new Error('YouTube items need article text after the summary and a blank line');
  }
  if (!isVideo && article.length) throw new Error('non-video items need a single summary paragraph');
  const result = { slug: fields.slug, date: fields.date, ...weekDetails(fields.date), vendor: fields.vendor, genre: fields.genre, kind: fields.kind, title, url: fields.url, summary: summary.replace(/\n/g, ' ') };
  if (isVideo) result.articleUrl = `articles/${fields.slug}.html`;
  const evidenceKeys = ['evidenceType', 'evidenceText', 'evidenceCite', 'evidenceItems'];
  if (evidenceKeys.some(key => Object.hasOwn(fields, key))) {
    if (fields.evidenceType === 'quote' && typeof fields.evidenceText === 'string' && fields.evidenceText.trim() && (!Object.hasOwn(fields, 'evidenceCite') || typeof fields.evidenceCite === 'string') && !Object.hasOwn(fields, 'evidenceItems')) {
      result.evidence = { type: 'quote', text: fields.evidenceText };
      if (Object.hasOwn(fields, 'evidenceCite')) result.evidence.cite = fields.evidenceCite;
    } else if (fields.evidenceType === 'metrics' && Array.isArray(fields.evidenceItems) && fields.evidenceItems.length && fields.evidenceItems.every(item => typeof item === 'string' && item.trim()) && !Object.hasOwn(fields, 'evidenceText') && !Object.hasOwn(fields, 'evidenceCite')) {
      result.evidence = { type: 'metrics', items: fields.evidenceItems };
    } else throw new Error('invalid evidence fields; see README');
  }
  return { signal: result, article };
}

const seen = new Set();
const entries = filesIn(contentDir).map(file => {
  try {
    const { signal, article } = parseSignal(file);
    if (seen.has(signal.slug)) throw new Error(`duplicate slug: ${signal.slug}`);
    seen.add(signal.slug);
    return { signal, article };
  } catch (error) { throw new Error(`${path.relative(root, file)}: ${error.message}`); }
});
const signals = entries.map(entry => entry.signal).sort((a, b) => b.date.localeCompare(a.date));
if (!signals.length) throw new Error('No Markdown signals found in content/');
fs.mkdirSync(outputDir, { recursive: true });
for (const name of fs.readdirSync(outputDir)) {
  if (/^(?:content(?:-[0-9a-f]{16})?\.js|archive-[0-9a-f]{16}\.json)$/.test(name)) {
    fs.unlinkSync(path.join(outputDir, name));
  }
}
const template = fs.readFileSync(path.join(root, 'templates', 'article.html'), 'utf8');
const articleFiles = new Set();
fs.mkdirSync(articleDir, { recursive: true });
for (const { signal, article } of entries) {
  if (!signal.articleUrl) continue;
  const file = path.basename(signal.articleUrl);
  articleFiles.add(file);
  fs.writeFileSync(path.join(articleDir, file), renderArticle(template, signal, article));
}
for (const file of fs.readdirSync(articleDir, { withFileTypes: true })) {
  if (file.isFile() && /^[a-z0-9]+(?:-[a-z0-9]+)*\.html$/.test(file.name) && !articleFiles.has(file.name)) {
    fs.unlinkSync(path.join(articleDir, file.name));
  }
}
const latestDate = signals[0].date;
const latest = signals.filter(signal => signal.date === latestDate);
const archive = signals.filter(signal => signal.date !== latestDate);
const archiveCounts = { all: archive.length, primitive: 0, insight: 0 };
for (const signal of archive) archiveCounts[signal.kind]++;
const safeJson = value => JSON.stringify(value, null, 2).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const archiveJson = safeJson(archive);
const digest = value => crypto.createHash('sha256').update(value).digest('hex').slice(0, 16);
const archiveFile = `archive-${digest(archiveJson)}.json`;
fs.writeFileSync(path.join(outputDir, archiveFile), archiveJson);
const bootstrap = `${fs.readFileSync(path.join(root, 'weekly.js'), 'utf8')}\nvar SIGNALS = ${safeJson(latest)};\nvar ARCHIVE_COUNTS = ${safeJson(archiveCounts)};\nvar ARCHIVE_URL = ${JSON.stringify(archiveFile)};\n`;
const contentFile = `content-${digest(bootstrap)}.js`;
fs.writeFileSync(path.join(outputDir, contentFile), bootstrap);
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
if (!page.includes('src="content.js"')) throw new Error('Missing content.js script tag in index.html');
if (fs.existsSync(audioDir)) {
  fs.cpSync(audioDir, path.join(outputDir, 'audio'), { recursive: true });
}
fs.copyFileSync(path.join(root, 'site.css'), path.join(outputDir, 'site.css'));
fs.writeFileSync(path.join(outputDir, 'index.html'), page.replace('src="content.js"', `src="${contentFile}"`));
console.log(`Built ${signals.length} signals into dist/`);
