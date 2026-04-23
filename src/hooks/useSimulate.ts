import { useState } from 'react';
import { simulateWorkflow } from '../api/client';
import type { SimulationResult } from '../types/workflow';

export function useSimulate() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (payload: { nodes: unknown[]; edges: unknown[] }) => {
    setLoading(true);
    setError(null);

    try {
      const res = await simulateWorkflow(payload);
      setResult(res);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Unknown simulation error';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { result, loading, error, run };
}
