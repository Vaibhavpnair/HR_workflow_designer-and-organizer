import { useCallback, useRef, useState } from 'react';
import { ReactFlowProvider, type Node, type ReactFlowInstance } from 'reactflow';
import { v4 as uuidv4 } from 'uuid';
import { NodeSidebar } from './components/sidebar/NodeSidebar';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { NodeFormPanel } from './components/forms/NodeFormPanel';
import { SandboxPanel } from './components/sandbox/SandboxPanel';
import { useWorkflowStore } from './hooks/useWorkflowStore';
import { getDefaultData } from './utils/serialize';
import type { NodeType, WorkflowNodeData } from './types/workflow';

function AppLayout() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance<WorkflowNodeData> | null>(null);
  const addNode = useWorkflowStore((s) => s.addNode);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow') as NodeType | '';
      if (!type || !reactFlowInstance || !wrapperRef.current) {
        return;
      }

      const bounds = wrapperRef.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const newNode: Node<WorkflowNodeData> = {
        id: `${type}-${uuidv4()}`,
        type,
        position,
        data: getDefaultData(type),
      };

      addNode(newNode);
    },
    [reactFlowInstance, addNode],
  );

  return (
    <div className="app-shell">
      <NodeSidebar />

      <main className="canvas-column" ref={wrapperRef}>
        <WorkflowCanvas onDrop={onDrop} onDragOver={onDragOver} onInit={setReactFlowInstance} />
      </main>

      <aside className="right-panel">
        <NodeFormPanel />
        <SandboxPanel />
      </aside>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <AppLayout />
    </ReactFlowProvider>
  );
}
