import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const config = {
  zh: {
    dir: 'src/content/zh/whitepaper',
    topics: ['青年發展權', '公共參與', '居住與生活安全', '勞動與職涯', '健康與照顧', '政策管考', '年會與願景'],
    types: ['問題卡', '願景卡', '政策卡', '預算卡', '指標卡', '資料卡', '案例卡', '年會回聲卡', '研究卡', '研究數據卡', '待補卡'],
  },
  en: {
    dir: 'src/content/en/whitepaper',
    topics: [
      'Youth development rights',
      'Participation',
      'Housing and security',
      'Labor and career',
      'Health and care',
      'Policy audit',
      'Conference and vision',
    ],
    types: ['problem', 'vision', 'policy', 'budget', 'indicator', 'dataset', 'research', 'case', 'conference echo'],
  },
};

const requiredFields = ['title', 'type', 'status', 'author', 'updated', 'tags', 'topics', 'visions', 'variables'];
const allowedStatuses = ['draft', 'source-seeded', 'evidence-seeded', 'data-enriched', 'evidence-note', 'placeholder', 'open-for-review', 'reviewed', 'published', 'needs-update'];
const variableIdPattern = /^[a-z][a-z0-9_]*$/;

function parseFrontmatter(source, file) {
  if (!source.startsWith('---')) {
    throw new Error(`${file}: missing frontmatter block`);
  }

  const end = source.indexOf('\n---', 3);
  if (end === -1) {
    throw new Error(`${file}: frontmatter block is not closed`);
  }

  const data = {};
  source
    .slice(3, end)
    .trim()
    .split('\n')
    .forEach((line) => {
      const separator = line.indexOf(':');
      if (separator === -1) return;
      data[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
    });
  return data;
}

function parseList(value = '') {
  return value.split(',').map((item) => item.trim()).filter(Boolean);
}

function parseCausalLinks(value = '') {
  return value.split(';').map((item) => item.trim()).filter(Boolean);
}

function validateLang(lang, langConfig) {
  const dir = path.join(root, langConfig.dir);
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.md')).sort();
  const slugs = new Set(files.map((file) => file.replace(/\.md$/, '')));
  const errors = [];

  files.forEach((file) => {
    const fullPath = path.join(dir, file);
    const relativePath = path.relative(root, fullPath);
    const frontmatter = parseFrontmatter(fs.readFileSync(fullPath, 'utf8'), relativePath);

    requiredFields.forEach((field) => {
      if (!frontmatter[field]) errors.push(`${relativePath}: missing required field "${field}"`);
    });

    if (frontmatter.status && !allowedStatuses.includes(frontmatter.status)) {
      errors.push(`${relativePath}: unknown status "${frontmatter.status}"`);
    }

    if (frontmatter.type && !langConfig.types.includes(frontmatter.type)) {
      errors.push(`${relativePath}: unknown card type "${frontmatter.type}"`);
    }

    parseList(frontmatter.topics).forEach((topic) => {
      if (!langConfig.topics.includes(topic)) {
        errors.push(`${relativePath}: unknown topic "${topic}"`);
      }
    });

    ['tags', 'topics', 'visions', 'variables'].forEach((field) => {
      if (frontmatter[field] && parseList(frontmatter[field]).length === 0) {
        errors.push(`${relativePath}: field "${field}" must contain at least one value`);
      }
    });

    parseList(frontmatter.variables).forEach((variable) => {
      if (!variableIdPattern.test(variable)) {
        errors.push(`${relativePath}: variable "${variable}" must be a snake_case id`);
      }
    });

    ['related', 'responds_to'].forEach((field) => {
      parseList(frontmatter[field]).forEach((slug) => {
        if (!slugs.has(slug)) errors.push(`${relativePath}: ${field} points to missing card "${slug}"`);
      });
    });

    parseCausalLinks(frontmatter.causal_links).forEach((entry) => {
      const [from = '', polarity = '', to = '', delay = '', evidence = '', note = ''] = entry.split('|').map((part) => part.trim());
      if (!from || !polarity || !to) {
        errors.push(`${relativePath}: causal_links entry must start with "from|polarity|to" metadata`);
      }
      if (polarity && !['+', '-'].includes(polarity)) {
        errors.push(`${relativePath}: causal_links polarity "${polarity}" must be "+" or "-"`);
      }
      [from, to].forEach((variable) => {
        if (variable && !variableIdPattern.test(variable)) {
          errors.push(`${relativePath}: causal_links variable "${variable}" must be a snake_case id`);
        }
      });
      if (!delay) errors.push(`${relativePath}: causal_links entry "${entry}" is missing delay`);
      if (!evidence) errors.push(`${relativePath}: causal_links entry "${entry}" is missing evidence`);
      if (!note) errors.push(`${relativePath}: causal_links entry "${entry}" is missing note`);
    });
  });

  return errors;
}

const errors = Object.entries(config).flatMap(([lang, langConfig]) => validateLang(lang, langConfig));

if (errors.length) {
  console.error('Whitepaper content validation failed:\n');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log('Whitepaper content validation passed.');
