import { useMemo } from 'react';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';
import { useSimulate } from '../../hooks/useSimulate';
import { validateGraph } from '../../utils/validate';
import { toSimulationPayload } from '../../utils/serialize';

export function SandboxPanel() {
  const { nodes, edges, selectedEdgeId, deleteEdge } = useWorkflowStore();
  const { result, loading, error, run } = useSimulate();

  const validationErrors = useMemo(() => validateGraph(nodes, edges), [nodes, edges]);

  const nodeLabelById = useMemo(
    () =>
      new Map(
        nodes.map((node) => {
          const nodeType = node.data.type.replace('_', ' ');
          const title = 'title' in node.data ? node.data.title : 'endMessage' in node.data ? node.data.endMessage : node.id;
          return [node.id, `${nodeType} · ${title}`];
        }),
      ),
    [nodes],
  );

  const onRun = async () => {
    await run(toSimulationPayload(nodes, edges));
  };

  return (
    <section className="sandbox-panel">
      <div className="panel-row">
        <h3 className="panel-title">Sandbox</h3>
        <button className="btn-primary" type="button" onClick={onRun} disabled={loading}>
          {loading ? 'Running...' : 'Run Simulation'}
        </button>
      </div>

      {validationErrors.length > 0 ? (
        <div className="alert alert-error">
          <p className="alert-title">Validation Issues</p>
          <ul>
            {validationErrors.map((validationError) => (
              <li key={validationError}>{validationError}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {error ? <div className="alert alert-error">Simulation Error: {error}</div> : null}

      {result?.errors.length ? (
        <div className="alert alert-error">
          <p className="alert-title">Server-side Errors</p>
          <ul>
            {result.errors.map((serverError) => (
              <li key={serverError}>{serverError}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {result?.valid ? <div className="alert alert-success">Workflow is valid ✓</div> : null}

      <div className="timeline">
        {result?.steps.map((step) => (
          <div className="timeline-item" key={step.nodeId}>
            <span className="timeline-icon">{step.status === 'success' ? '✅' : '❌'}</span>
            <div>
              <div className="timeline-title">{step.title}</div>
              <div className="timeline-meta">
                <span className="type-badge">{step.nodeType}</span>
                <span>{step.message}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="connections-panel">
        <div className="panel-row">
          <h4 className="panel-title">Connections</h4>
          {selectedEdgeId ? (
            <button className="btn-danger-light" type="button" onClick={() => deleteEdge(selectedEdgeId)}>
              Disconnect Selected
            </button>
          ) : null}
        </div>

        {edges.length === 0 ? (
          <p className="form-hint">No connections yet.</p>
        ) : (
          <div className="timeline">
            {edges.map((edge) => (
              <div className="timeline-item" key={edge.id}>
                <div>
                  <div className="timeline-title">
                    {nodeLabelById.get(edge.source) ?? edge.source}
                    {' -> '}
                    {nodeLabelById.get(edge.target) ?? edge.target}
                  </div>
                  <div className="timeline-meta">
                    <span className="type-badge">connection</span>
                    <span>{edge.sourceHandle ?? 'source'} to {edge.targetHandle ?? 'target'}</span>
                  </div>
                </div>
                <button className="btn-danger-light" type="button" onClick={() => deleteEdge(edge.id)}>
                  Disconnect
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
