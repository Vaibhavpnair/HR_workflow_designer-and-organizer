import { Handle, Position, type NodeProps } from 'reactflow';
import type { EndNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';

const handleStyle = {
  width: 10,
  height: 10,
  background: '#e2e8f0',
  border: '2px solid #0f172a',
};

export function EndNode({ id, data, selected }: NodeProps<EndNodeData>) {
  const selectNode = useWorkflowStore((s) => s.selectNode);

  return (
    <div
      onClick={() => selectNode(id)}
      className={`node-card end-node ${selected ? 'ring-2 ring-rose-400' : ''}`}
      style={{ borderTop: '4px solid #f43f5e', background: '#0f172a' }}
    >
      <Handle type="target" position={Position.Top} style={handleStyle} />
      <div className="node-header" style={{ borderColor: '#f43f5e' }}>
        <span aria-hidden="true">⏹</span>
        <span className="node-type-label">End</span>
      </div>
      <div className="node-title">{data.endMessage || 'Workflow Complete'}</div>
    </div>
  );
}
