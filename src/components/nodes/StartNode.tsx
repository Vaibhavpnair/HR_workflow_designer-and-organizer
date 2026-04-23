import { Handle, Position, type NodeProps } from 'reactflow';
import type { StartNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';

const handleStyle = {
  width: 10,
  height: 10,
  background: '#e2e8f0',
  border: '2px solid #0f172a',
};

export function StartNode({ id, data, selected }: NodeProps<StartNodeData>) {
  const selectNode = useWorkflowStore((s) => s.selectNode);

  return (
    <div
      onClick={() => selectNode(id)}
      className={`node-card start-node ${selected ? 'ring-2 ring-emerald-400' : ''}`}
      style={{ borderTop: '4px solid #10b981', background: '#0f172a' }}
    >
      <div className="node-header" style={{ borderColor: '#10b981' }}>
        <span aria-hidden="true">▶</span>
        <span className="node-type-label">Start</span>
      </div>
      <div className="node-title">{data.title || 'Start Workflow'}</div>
      <Handle type="source" position={Position.Bottom} style={handleStyle} />
    </div>
  );
}
