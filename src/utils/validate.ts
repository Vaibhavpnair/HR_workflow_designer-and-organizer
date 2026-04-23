import type { Edge, Node } from 'reactflow';

export function validateGraph(nodes: Node[], edges: Edge[]): string[] {
  const errors: string[] = [];
  const startNodes = nodes.filter((n) => n.data?.type === 'start');
  const endNodes = nodes.filter((n) => n.data?.type === 'end');

  if (startNodes.length === 0) {
    errors.push('Missing Start node.');
  }
  if (startNodes.length > 1) {
    errors.push('Only one Start node allowed.');
  }
  if (endNodes.length === 0) {
    errors.push('Missing End node.');
  }

  const connectedIds = new Set([...edges.map((e) => e.source), ...edges.map((e) => e.target)]);
  nodes.forEach((n) => {
    if (n.data?.type !== 'start' && n.data?.type !== 'end' && !connectedIds.has(n.id)) {
      errors.push(`Node "${(n.data as { title?: string } | undefined)?.title ?? n.id}" is disconnected.`);
    }
  });

  const adj: Record<string, string[]> = {};
  edges.forEach((e) => {
    if (!adj[e.source]) {
      adj[e.source] = [];
    }
    adj[e.source].push(e.target);
  });

  const visited = new Set<string>();
  const stack = new Set<string>();

  function dfs(id: string): boolean {
    if (stack.has(id)) {
      return true;
    }
    if (visited.has(id)) {
      return false;
    }

    visited.add(id);
    stack.add(id);

    for (const neighbor of adj[id] ?? []) {
      if (dfs(neighbor)) {
        return true;
      }
    }

    stack.delete(id);
    return false;
  }

  nodes.forEach((n) => {
    if (dfs(n.id)) {
      errors.push('Cycle detected in workflow.');
    }
  });

  return [...new Set(errors)];
}
