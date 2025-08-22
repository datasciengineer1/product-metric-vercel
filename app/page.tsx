'use client';

import { useState } from 'react';

async function postJSON(path: string, body: any) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export default function Home() {
  const [ns, setNs] = useState('Weekly Active Users');
  const [log, setLog] = useState<string>('');

  async function expand() {
    const data = await postJSON('/api/metric-tree/expand', { northStar: ns, industry: 'generic' });
    setLog(JSON.stringify(data, null, 2));
  }
  async function ideate() {
    const data = await postJSON('/api/metric-tree/ideate', { stage: 'growth', industry: 'generic' });
    setLog(JSON.stringify(data, null, 2));
  }
  async function explain() {
    const data = await postJSON('/api/explain', { node: { name: 'Activation Rate', relation: 'supports', owner: 'Growth' } });
    setLog(JSON.stringify(data, null, 2));
  }
  async function whatif() {
    const data = await postJSON('/api/elasticities/estimate', {
      edges: [
        { from: 'activation', to: 'ns', elasticity: 0.6 },
        { from: 'engagement', to: 'ns', elasticity: 0.4 },
        { from: 'retention', to: 'ns', elasticity: 0.8 },
        { from: 'monetization', to: 'ns', elasticity: 0.5 },
        { from: 'latency', to: 'ns', elasticity: -0.2 },
      ],
      deltas: { activation: 0.05, retention: 0.02 },
      target: 'ns'
    });
    setLog(JSON.stringify(data, null, 2));
  }
  async function rag() {
    const data = await postJSON('/api/rag/search', { query: 'north star guardrail', k: 5 });
    setLog(JSON.stringify(data, null, 2));
  }

  return (
    <main>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Metric Trees MVP (Vercel-only)</h1>
      <p style={{ marginBottom: 16 }}>
        A minimal, free deployment that runs Next.js UI + API Routes (expand, ideate, explain, what-if, RAG) in one project.
      </p>

      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <label>North Star: </label>
          <input value={ns} onChange={e => setNs(e.target.value)} style={{ flex: 1, padding: 6, border: '1px solid #ddd' }} />
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button onClick={expand} style={btn}>Expand</button>
          <button onClick={ideate} style={btn}>Ideate</button>
          <button onClick={explain} style={btn}>Explain</button>
          <button onClick={whatif} style={btn}>What-if</button>
          <button onClick={rag} style={btn}>RAG</button>
        </div>
      </div>

      <pre style={pre}>{log || '// Try the buttons above to call the API routes.'}</pre>
    </main>
  );
}

const btn: React.CSSProperties = {
  padding: '8px 12px',
  border: '1px solid #ddd',
  borderRadius: 8,
  cursor: 'pointer',
  background: 'white'
};

const pre: React.CSSProperties = {
  marginTop: 16,
  padding: 12,
  background: '#0f172a',
  color: 'white',
  minHeight: 240,
  borderRadius: 8,
  overflowX: 'auto'
};