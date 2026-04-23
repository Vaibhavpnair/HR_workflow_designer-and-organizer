import { Handle, Position, type NodeProps } from 'reactflow';
import type { AutomatedStepNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';

const handleStyle = {
  width: 10,
  height: 10,
  background: '#e2e8f0',
  border: '2px solid #0f172a',
};

export function AutomatedStepNode({ id, data, selected }: NodeProps<AutomatedStepNodeData>) {
  const selectNode = useWorkflowStore((s) => s.selectNode);

  return (
    <div
      onClick={() => selectNode(id)}
      className={`node-card automated-step-node ${selected ? 'ring-2 ring-violet-400' : ''}`}
      style={{ borderTop: '4px solid #a78bfa', background: '#0f172a' }}
    >
      <Handle type="target" position={Position.Top} style={handleStyle} />
      <div className="node-header" style={{ borderColor: '#a78bfa' }}>
        <span aria-hidden="true">⚡</span>
        <span className="node-type-label">Automated Step</span>
      </div>
      <div className="node-title">{data.title || 'Automation'}</div>
      <div className="node-meta">Action: {data.actionId || 'Not selected'}</div>
      <Handle type="source" position={Position.Bottom} style={handleStyle} />
    </div>
  );
}
