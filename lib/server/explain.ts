export function explainNode(node: { name: string; type?: string; relation?: string; owner?: string }) {
  const { name, type = 'metric', relation = 'supports', owner } = node;
  const who = owner ? ` (owner: ${owner})` : '';
  const rel =
    relation === 'counter' ? 'acts as a counter-metric that constrains'
    : relation === 'guardrail' ? 'is a guardrail protecting'
    : 'supports';
  return `${name}${who} ${rel} the North Star by influencing adjacent inputs. Track directional correctness, sensitivity, and unintended effects.`;
}