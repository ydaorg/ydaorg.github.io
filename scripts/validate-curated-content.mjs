import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const variableIdPattern = /^[a-z][a-z0-9_]*$/;
const allowedPolarities = new Set(['+', '-']);
const errors = [];

function readJson(lang, file) {
  const relativePath = `src/content/${lang}/${file}`;
  try {
    return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8'));
  } catch (error) {
    errors.push(`${relativePath}: ${error.message}`);
    return null;
  }
}

function readCardSlugs(lang) {
  const dir = path.join(root, `src/content/${lang}/whitepaper`);
  return new Set(
    fs.readdirSync(dir)
      .filter((file) => file.endsWith('.md'))
      .map((file) => file.replace(/\.md$/, '')),
  );
}

function validateVariables(lang, variables) {
  const ids = new Set();
  (variables || []).forEach((variable, index) => {
    const [id, label, description] = variable;
    if (!variableIdPattern.test(id || '')) errors.push(`${lang}/causal-variables.json[${index}]: invalid variable id "${id}"`);
    if (!label) errors.push(`${lang}/causal-variables.json[${index}]: missing label`);
    if (!description) errors.push(`${lang}/causal-variables.json[${index}]: missing description`);
    if (ids.has(id)) errors.push(`${lang}/causal-variables.json: duplicate variable "${id}"`);
    ids.add(id);
  });
  return ids;
}

function validateEdge(lang, edge, location, variableIds, requireEvidence = false) {
  const [from, polarity, to, note, delay, evidence] = edge || [];
  if (!variableIds.has(from)) errors.push(`${location}: unknown from variable "${from}"`);
  if (!allowedPolarities.has(polarity)) errors.push(`${location}: polarity must be "+" or "-"`);
  if (!variableIds.has(to)) errors.push(`${location}: unknown to variable "${to}"`);
  if (!note) errors.push(`${location}: missing note`);
  if (!delay) errors.push(`${location}: missing delay`);
  if (requireEvidence && !evidence) errors.push(`${location}: missing evidence`);
}

function validateLang(lang) {
  const guides = readJson(lang, 'topic-guides.json') || {};
  const visions = readJson(lang, 'visions.json') || [];
  const reports = readJson(lang, 'tracking-reports.json') || [];
  const variables = readJson(lang, 'causal-variables.json') || [];
  const links = readJson(lang, 'causal-links.json') || [];
  const loops = readJson(lang, 'causal-loops.json') || [];
  const relations = readJson(lang, 'cross-issue-relations.json') || [];
  const cardSlugs = readCardSlugs(lang);
  const variableIds = validateVariables(lang, variables);
  const topics = new Set((guides.taxonomy || []).map(([topic]) => topic));
  const loopIds = new Set();

  topics.forEach((topic) => {
    if (!guides.baselines?.[topic]) errors.push(`${lang}/topic-guides.json: missing baseline for topic "${topic}"`);
  });
  Object.keys(guides.baselines || {}).forEach((topic) => {
    if (!topics.has(topic)) errors.push(`${lang}/topic-guides.json: baseline has unknown topic "${topic}"`);
  });

  visions.forEach((vision, index) => {
    const location = `${lang}/visions.json[${index}]`;
    ['id', 'title', 'condition', 'strategy', 'evidence'].forEach((field) => {
      if (!vision[field]) errors.push(`${location}: missing ${field}`);
    });
    (vision.topics || []).forEach((topic) => {
      if (!topics.has(topic)) errors.push(`${location}: unknown topic "${topic}"`);
    });
    (vision.variables || []).forEach((variable) => {
      if (!variableIds.has(variable)) errors.push(`${location}: unknown variable "${variable}"`);
    });
    (vision.sourceCards || []).forEach((slug) => {
      if (!cardSlugs.has(slug)) errors.push(`${location}: missing source card "${slug}"`);
    });
  });

  reports.forEach((report, index) => {
    const location = `${lang}/tracking-reports.json[${index}]`;
    ['title', 'updated', 'text', 'next'].forEach((field) => {
      if (!report[field]) errors.push(`${location}: missing ${field}`);
    });
    if (!report.indicators?.length) errors.push(`${location}: indicators must not be empty`);
  });

  links.forEach((edge, index) => validateEdge(lang, edge, `${lang}/causal-links.json[${index}]`, variableIds, true));

  loops.forEach((loop, index) => {
    const location = `${lang}/causal-loops.json[${index}]`;
    ['id', 'name', 'type', 'text', 'evidence'].forEach((field) => {
      if (!loop[field]) errors.push(`${location}: missing ${field}`);
    });
    (loop.topics || []).forEach((topic) => {
      if (!topics.has(topic)) errors.push(`${location}: unknown topic "${topic}"`);
    });
    (loop.variables || []).forEach((variable) => {
      if (!variableIds.has(variable)) errors.push(`${location}: unknown variable "${variable}"`);
    });
    (loop.edges || []).forEach((edge, edgeIndex) => validateEdge(lang, edge, `${location}.edges[${edgeIndex}]`, variableIds));
    const negativeEdgeCount = (loop.edges || []).filter(([, polarity]) => polarity === '-').length;
    const expectedType = negativeEdgeCount % 2 === 0
      ? (lang === 'zh' ? '增強環' : 'Reinforcing loop')
      : (lang === 'zh' ? '平衡環' : 'Balancing loop');
    if (loop.type !== expectedType) errors.push(`${location}: type must be "${expectedType}" for ${negativeEdgeCount} negative edge(s)`);
    if (loopIds.has(loop.id)) errors.push(`${location}: duplicate loop id "${loop.id}"`);
    loopIds.add(loop.id);
    (loop.edges || []).forEach((edge, edgeIndex, edges) => {
      const nextEdge = edges[(edgeIndex + 1) % edges.length];
      if (nextEdge && edge[2] !== nextEdge[0]) {
        errors.push(`${location}.edges[${edgeIndex}]: edge target "${edge[2]}" does not connect to next edge source "${nextEdge[0]}"`);
      }
    });
    Object.entries(loop.topicVariables || {}).forEach(([topic, topicVariables]) => {
      if (!topics.has(topic)) errors.push(`${location}: topicVariables has unknown topic "${topic}"`);
      topicVariables.forEach((variable) => {
        if (!variableIds.has(variable)) errors.push(`${location}: topicVariables has unknown variable "${variable}"`);
      });
    });
  });

  relations.forEach((relation, index) => {
    const location = `${lang}/cross-issue-relations.json[${index}]`;
    if (!topics.has(relation.fromTopic)) errors.push(`${location}: unknown fromTopic "${relation.fromTopic}"`);
    if (!topics.has(relation.toTopic)) errors.push(`${location}: unknown toTopic "${relation.toTopic}"`);
    if (!variableIds.has(relation.fromVariable)) errors.push(`${location}: unknown fromVariable "${relation.fromVariable}"`);
    if (!variableIds.has(relation.toVariable)) errors.push(`${location}: unknown toVariable "${relation.toVariable}"`);
    if (!allowedPolarities.has(relation.polarity)) errors.push(`${location}: polarity must be "+" or "-"`);
    if (!relation.note) errors.push(`${location}: missing note`);
    if (!relation.delay) errors.push(`${location}: missing delay`);
    if (!relation.evidence) errors.push(`${location}: missing evidence`);
  });
}

['zh', 'en'].forEach(validateLang);

if (errors.length) {
  console.error('Curated content validation failed:\n');
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log('Curated content validation passed.');
