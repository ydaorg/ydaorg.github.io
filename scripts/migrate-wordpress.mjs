import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const site = process.argv[2] || 'https://yda2018.wordpress.com';
const outDir = process.argv[3] || 'src/content/zh/migrated';

function decodeEntities(value = '') {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#038;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');
}

function slugify(value) {
  return decodeEntities(value)
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80) || 'post';
}

function htmlToMarkdown(html = '') {
  return decodeEntities(html)
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, text) =>
      text.replace(/<[^>]+>/g, '').split('\n').map((line) => `> ${line.trim()}`).join('\n') + '\n\n',
    )
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
    .replace(/<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/gi, '![$2]($1)')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getTag(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return match ? decodeEntities(match[1]).trim() : '';
}

function parseItems(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((match) => {
    const item = match[1];
    const title = getTag(item, 'title');
    const link = getTag(item, 'link');
    const date = getTag(item, 'pubDate');
    const content = getTag(item, 'content:encoded') || getTag(item, 'description');
    const categories = [...item.matchAll(/<category[^>]*>([\s\S]*?)<\/category>/gi)]
      .map((category) => decodeEntities(category[1]).trim())
      .filter(Boolean);
    return { title, link, date, content, categories };
  });
}

async function main() {
  const baseFeedUrl = `${site.replace(/\/$/, '')}/feed/`;
  const allItems = [];

  for (let page = 1; page <= 12; page += 1) {
    const feedUrl = page === 1 ? baseFeedUrl : `${baseFeedUrl}?paged=${page}`;
    const response = await fetch(feedUrl);
    if (response.status === 404) break;
    if (!response.ok) throw new Error(`Failed to fetch ${feedUrl}: ${response.status}`);

    const xml = await response.text();
    const items = parseItems(xml);
    if (items.length === 0) break;

    allItems.push(...items);
  }

  const seen = new Set();
  const items = allItems.filter((item) => {
    if (seen.has(item.link)) return false;
    seen.add(item.link);
    return true;
  });

  await mkdir(outDir, { recursive: true });

  await Promise.all(
    items.map(async (item, index) => {
      const slug = `${String(index + 1).padStart(3, '0')}-${slugify(item.title)}`;
      const date = item.date ? new Date(item.date).toISOString().slice(0, 10) : '';
      const markdown = `---\ntitle: ${item.title}\ndate: ${date}\nsource: ${item.link}\ntags: ${item.categories.join(', ')}\nstatus: migrated\n---\n\n${htmlToMarkdown(item.content)}\n`;
      await writeFile(join(outDir, `${slug}.md`), markdown);
    }),
  );

  console.log(`Migrated ${items.length} posts from ${baseFeedUrl} to ${outDir}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
