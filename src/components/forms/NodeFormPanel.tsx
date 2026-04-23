import { useWorkflowStore } from '../../hooks/useWorkflowStore';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';

export function NodeFormPanel() {
  const { nodes, selectedNodeId, updateNodeData, deleteNode } = useWorkflowStore();
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return <div className="form-panel-empty">Select a node to configure it</div>;
  }

  const onDelete = () => deleteNode(selectedNode.id);

  switch (selectedNode.data.type) {
    case 'start':
      return (
        <StartNodeForm
          data={selectedNode.data}
          onChange={(partial) => updateNodeData(selectedNode.id, partial)}
          onDelete={onDelete}
        />
      );
    case 'task':
      return (
        <TaskNodeForm
          data={selectedNode.data}
          onChange={(partial) => updateNodeData(selectedNode.id, partial)}
          onDelete={onDelete}
        />
      );
    case 'approval':
      return (
        <ApprovalNodeForm
          data={selectedNode.data}
          onChange={(partial) => updateNodeData(selectedNode.id, partial)}
          onDelete={onDelete}
        />
      );
    case 'automated_step':
      return (
        <AutomatedStepNodeForm
          data={selectedNode.data}
          onChange={(partial) => updateNodeData(selectedNode.id, partial)}
          onDelete={onDelete}
        />
      );
    case 'end':
      return (
        <EndNodeForm
          data={selectedNode.data}
          onChange={(partial) => updateNodeData(selectedNode.id, partial)}
          onDelete={onDelete}
        />
      );
    default:
      return null;
  }
}
