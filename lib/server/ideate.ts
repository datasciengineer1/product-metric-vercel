export function ideateMetrics(payload: { stage?: string; industry?: string }) {
  const { stage = 'growth', industry = 'generic' } = payload;
  return {
    ideas: [
      { name: 'Onboarding Completion', relation: 'supports', why: 'Strong proxy for early activation.' },
      { name: 'Feature Depth Index', relation: 'supports', why: 'Correlates with habit formation.' },
      { name: 'Churn Risk%', relation: 'guardrail', why: 'Protect retention during monetization pushes.' },
      { name: 'Refund Rate', relation: 'counter', why: 'Flags unhealthy revenue tactics.' },
    ],
    stage,
    industry,
  };
}