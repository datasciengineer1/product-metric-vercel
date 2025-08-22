import fs from 'node:fs';
import path from 'node:path';

type Doc = { id: string; text: string };

function tokenize(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
}

function termFreq(tokens: string[]) {
  const tf = new Map<string, number>();
  for (const tok of tokens) tf.set(tok, (tf.get(tok) ?? 0) + 1);
  return tf;
}

export function loadCorpus(): Doc[] {
  const ragDir = path.join(process.cwd(), 'data', 'rag');
  if (!fs.existsSync(ragDir)) return [];
  const files = fs.readdirSync(ragDir);
  return files.filter(f => f.endsWith('.md') || f.endsWith('.txt'))
    .map(f => ({
      id: f,
      text: fs.readFileSync(path.join(ragDir, f), 'utf8'),
    }));
}

export function searchRAG(query: string, k = 5) {
  const docs = loadCorpus();
  const docTokens = docs.map(d => tokenize(d.text));
  const queryTokens = tokenize(query);

  const df = new Map<string, number>();
  for (const toks of docTokens) {
    const seen = new Set(toks);
    for (const t of seen) df.set(t, (df.get(t) ?? 0) + 1);
  }

  const N = docs.length || 1;
  const idf = (t: string) => Math.log((1 + N) / (1 + (df.get(t) ?? 0))) + 1;

  function vectorize(tokens: string[]) {
    const tf = termFreq(tokens);
    const v = new Map<string, number>();
    for (const [t, f] of tf) v.set(t, f * idf(t));
    return v;
  }

  function dot(a: Map<string, number>, b: Map<string, number>) {
    let s = 0;
    for (const [t, v] of a) if (b.has(t)) s += v * (b.get(t) as number);
    return s;
  }
  function norm(a: Map<string, number>) {
    let s = 0;
    for (const v of a.values()) s += v * v;
    return Math.sqrt(s);
  }

  const qv = vectorize(queryTokens);
  const docVecs = docTokens.map(vectorize);

  const scored = docVecs.map((dv, i) => {
    const score = (dot(qv, dv) / ((norm(qv) * norm(dv)) || 1)) || 0;
    return { id: docs[i].id, text: docs[i].text, score };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, k);
}