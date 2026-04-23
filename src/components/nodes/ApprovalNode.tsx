import { Handle, Position, type NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';

const handleStyle = {
  width: 10,
  height: 10,
  background: '#e2e8f0',
  border: '2px solid #0f172a',
};

export function ApprovalNode({ id, data, selected }: NodeProps<ApprovalNodeData>) {
  const selectNode = useWorkflowStore((s) => s.selectNode);

  return (
    <div
      onClick={() => selectNode(id)}
      className={`node-card approval-node ${selected ? 'ring-2 ring-amber-400' : ''}`}
      style={{ borderTop: '4px solid #f59e0b', background: '#0f172a' }}
    >
      <Handle type="target" position={Position.Top} style={handleStyle} />
      <div className="node-header" style={{ borderColor: '#f59e0b' }}>
        <span aria-hidden="true">✅</span>
        <span className="node-type-label">Approval</span>
      </div>
      <div className="node-title">{data.title || 'Approval Gate'}</div>
      <div className="node-meta">Role: {data.approverRole || 'Manager'}</div>
      <Handle type="source" position={Position.Bottom} style={handleStyle} />
    </div>
  );
}
