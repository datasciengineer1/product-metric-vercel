type Edge = { from: string; to: string; elasticity: number };

export function propagateElasticity(params: {
  edges: Edge[];
  deltas: Record<string, number>;
  target: string;
}) {
  const { edges, deltas, target } = params;
  const incoming = new Map<string, Edge[]>();
  for (const e of edges) {
    if (!incoming.has(e.to)) incoming.set(e.to, []);
    incoming.get(e.to)!.push(e);
  }
  const effect = new Map<string, number>();
  for (const [k, v] of Object.entries(deltas)) effect.set(k, v);

  function accumulate(node: string): number {
    const inc = incoming.get(node) ?? [];
    let sum = 0;
    for (const e of inc) {
      const base = effect.has(e.from) ? (effect.get(e.from) as number) : accumulate(e.from);
      sum += base * e.elasticity;
    }
    const self = effect.get(node) ?? 0;
    const total = self + sum;
    effect.set(node, total);
    return total;
  }

  const nsDelta = accumulate(target);
  return { target, delta: nsDelta, details: Object.fromEntries(effect.entries()) };
}