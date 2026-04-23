import { Handle, Position, type NodeProps } from 'reactflow';
import type { TaskNodeData } from '../../types/workflow';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';

const handleStyle = {
  width: 10,
  height: 10,
  background: '#e2e8f0',
  border: '2px solid #0f172a',
};

export function TaskNode({ id, data, selected }: NodeProps<TaskNodeData>) {
  const selectNode = useWorkflowStore((s) => s.selectNode);

  return (
    <div
      onClick={() => selectNode(id)}
      className={`node-card task-node ${selected ? 'ring-2 ring-sky-400' : ''}`}
      style={{ borderTop: '4px solid #38bdf8', background: '#0f172a' }}
    >
      <Handle type="target" position={Position.Top} style={handleStyle} />
      <div className="node-header" style={{ borderColor: '#38bdf8' }}>
        <span aria-hidden="true">📋</span>
        <span className="node-type-label">Task</span>
      </div>
      <div className="node-title">{data.title || 'Untitled Task'}</div>
      {data.assignee ? <div className="node-meta">Assignee: {data.assignee}</div> : null}
      <Handle type="source" position={Position.Bottom} style={handleStyle} />
    </div>
  );
}
