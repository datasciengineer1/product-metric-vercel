export function expandTree(payload: { northStar: string; industry?: string }) {
  const { northStar, industry = 'generic' } = payload;
  const nodes = [
    { id: 'ns', name: northStar, type: 'northstar' },
    { id: 'activation', name: 'Activation Rate', relation: 'supports' },
    { id: 'engagement', name: 'WAU/MAU Ratio', relation: 'supports' },
    { id: 'retention', name: 'D30 Retention', relation: 'supports' },
    { id: 'monetization', name: 'ARPU', relation: 'supports' },
    { id: 'latency', name: 'p95 Latency', relation: 'guardrail' },
    { id: 'tickets', name: 'Support Tickets / 1k users', relation: 'guardrail' },
  ];
  const edges = [
    { from: 'activation', to: 'ns', elasticity: 0.6 },
    { from: 'engagement', to: 'ns', elasticity: 0.4 },
    { from: 'retention', to: 'ns', elasticity: 0.8 },
    { from: 'monetization', to: 'ns', elasticity: 0.5 },
    { from: 'latency', to: 'ns', elasticity: -0.2 },
    { from: 'tickets', to: 'ns', elasticity: -0.1 },
  ];
  return { industry, nodes, edges };
}