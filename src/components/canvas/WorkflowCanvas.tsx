import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  type Edge,
  type ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflowStore } from '../../hooks/useWorkflowStore';
import { nodeTypes } from '../nodes';
import type { WorkflowNodeData } from '../../types/workflow';

interface WorkflowCanvasProps {
  onDrop: React.DragEventHandler;
  onDragOver: React.DragEventHandler;
  onInit: (instance: ReactFlowInstance<WorkflowNodeData>) => void;
}

export function WorkflowCanvas({ onDrop, onDragOver, onInit }: WorkflowCanvasProps) {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, selectNode, selectEdge, selectedEdgeId } =
    useWorkflowStore();

  const decoratedEdges = edges.map((edge) => ({
    ...edge,
    selected: edge.id === selectedEdgeId,
    style: {
      stroke: edge.id === selectedEdgeId ? '#f43f5e' : '#60a5fa',
      strokeWidth: edge.id === selectedEdgeId ? 3 : 2,
    },
  }));

  const handleEdgeClick = (_event: React.MouseEvent, edge: Edge) => {
    selectEdge(edge.id);
  };

  return (
    <ReactFlow
      nodes={nodes}
      edges={decoratedEdges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onPaneClick={() => {
        selectNode(null);
        selectEdge(null);
      }}
      onEdgeClick={handleEdgeClick}
      nodeTypes={nodeTypes}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onInit={onInit}
      fitView
      deleteKeyCode="Delete"
    >
      <Background variant={BackgroundVariant.Dots} gap={20} color="#1e293b" />
      <Controls />
      <MiniMap nodeColor={() => '#38bdf8'} style={{ background: '#0f172a' }} />
    </ReactFlow>
  );
}
