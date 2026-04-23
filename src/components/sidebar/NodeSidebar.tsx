import type { NodeType } from '../../types/workflow';

const NODE_TYPES: Array<{ type: NodeType; label: string; icon: string; color: string }> = [
  { type: 'start', label: 'Start', icon: '▶', color: '#10b981' },
  { type: 'task', label: 'Task', icon: '📋', color: '#38bdf8' },
  { type: 'approval', label: 'Approval', icon: '✅', color: '#f59e0b' },
  { type: 'automated_step', label: 'Automated Step', icon: '⚡', color: '#a78bfa' },
  { type: 'end', label: 'End', icon: '⏹', color: '#f43f5e' },
];

function DraggableNode({ type, label, icon, color }: { type: NodeType; label: string; icon: string; color: string }) {
  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('application/reactflow', type);
        event.dataTransfer.effectAllowed = 'move';
      }}
      className="sidebar-node"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

export function NodeSidebar() {
  return (
    <aside className="sidebar-panel">
      <h2 className="panel-title">Nodes</h2>
      <p className="panel-subtitle">Drag a node onto the canvas.</p>
      <div className="sidebar-list">
        {NODE_TYPES.map((node) => (
          <DraggableNode key={node.type} {...node} />
        ))}
      </div>
    </aside>
  );
}
