import { http, HttpResponse } from 'msw';
import { MOCK_AUTOMATIONS } from './mock-data';

interface SimulationRequestNode {
  id: string;
  data?: {
    type?: string;
    title?: string;
    endMessage?: string;
  };
}

interface SimulationRequestBody {
  nodes?: SimulationRequestNode[];
  edges?: Array<{ source: string; target: string }>;
}

export const handlers = [
  http.get('/automations', () => {
    return HttpResponse.json(MOCK_AUTOMATIONS);
  }),

  http.post('/simulate', async ({ request }) => {
    const body = (await request.json()) as SimulationRequestBody;
    const nodes = body.nodes ?? [];

    const steps = nodes.map((n) => ({
      nodeId: n.id,
      nodeType: n.data?.type,
      title: n.data?.title ?? n.data?.endMessage ?? 'Untitled',
      status: 'success' as const,
      message: `Node "${n.data?.title ?? n.id}" executed successfully.`,
    }));

    const errors: string[] = [];
    const startNodes = nodes.filter((n) => n.data?.type === 'start');
    if (startNodes.length === 0) {
      errors.push('Workflow must have a Start node.');
    }
    if (startNodes.length > 1) {
      errors.push('Workflow can only have one Start node.');
    }

    const endNodes = nodes.filter((n) => n.data?.type === 'end');
    if (endNodes.length === 0) {
      errors.push('Workflow must have an End node.');
    }

    return HttpResponse.json({ valid: errors.length === 0, steps, errors });
  }),
];
