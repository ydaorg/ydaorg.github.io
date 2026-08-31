import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const blogDir = new URL('../src/content/zh/blog/', import.meta.url);
const output = new URL('../src/content/zh/blog-index.json', import.meta.url);

const categoryRules = [
  ['聽見青發協', ['聽見青發協', 'Podcast', 'podcast', '青聲通否']],
  ['協會公告', ['會員大會', '理監事', '公告', '章程']],
  ['青年新聞', ['青年新聞']],
  ['政策評論', ['青年基本法', '青年政策', '公共參與', '青年發展']],
  ['活動紀錄', ['活動', '紀錄', '導讀']],
];

function parseFrontmatter(source) {
  const frontmatter = {};
  let body = source.trim();

  if (body.startsWith('---')) {
    const end = body.indexOf('\n---', 3);
    if (end !== -1) {
      const raw = body.slice(3, end).trim();
      for (const line of raw.split('\n')) {
        const [key, ...rest] = line.split(':');
        if (key && rest.length) frontmatter[key.trim()] = rest.join(':').trim();
      }
      body = body.slice(end + 4).trim();
    }
  }

  return { frontmatter, body };
}

function stripMarkdown(source) {
  return source
    .replace(/^#+\s+/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[`*_>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickCategory(title, tags) {
  const haystack = [title, ...tags].join(' ');
  const match = categoryRules.find(([, keywords]) => keywords.some((keyword) => haystack.includes(keyword)));
  return match?.[0] || '協會觀點';
}

const files = (await readdir(blogDir))
  .filter((file) => file.endsWith('.md'))
  .sort();

const posts = [];

for (const file of files) {
  const source = await readFile(join(blogDir.pathname, file), 'utf8');
  const { frontmatter, body } = parseFrontmatter(source);
  const slug = file.replace(/\.md$/, '');
  const title = frontmatter.title || slug;
  const rawTags = frontmatter.tags
    ? frontmatter.tags.split(',').map((tag) => tag.trim()).filter(Boolean)
    : [];
  const category = pickCategory(title, rawTags);
  const tags = rawTags.filter((tag) => tag !== category);

  posts.push({
    slug,
    title,
    date: frontmatter.date || '',
    category,
    tags,
    source: frontmatter.source || '',
    excerpt: stripMarkdown(body).slice(0, 130),
    path: `./content/zh/blog/${file}`,
  });
}

posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));

await writeFile(output, `${JSON.stringify(posts, null, 2)}\n`);
