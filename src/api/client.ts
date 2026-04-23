import type { AutomationAction, SimulationResult } from '../types/workflow';

export async function getAutomations(): Promise<AutomationAction[]> {
  const res = await fetch('/automations');
  if (!res.ok) {
    throw new Error('Failed to fetch automations');
  }
  return res.json();
}

export async function simulateWorkflow(payload: { nodes: unknown[]; edges: unknown[] }): Promise<SimulationResult> {
  const res = await fetch('/simulate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error('Simulation failed');
  }

  return res.json();
}
