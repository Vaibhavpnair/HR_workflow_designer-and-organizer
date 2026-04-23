import type { Edge, Node } from 'reactflow';
import type {
  EndNodeData,
  NodeType,
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedStepNodeData,
  WorkflowNodeData,
} from '../types/workflow';

export function getDefaultData(type: NodeType): WorkflowNodeData {
  switch (type) {
    case 'start': {
      const data: StartNodeData = {
        type: 'start',
        title: 'Start Workflow',
        metadata: [],
      };
      return data;
    }
    case 'task': {
      const data: TaskNodeData = {
        type: 'task',
        title: 'New Task',
        description: '',
        assignee: '',
        dueDate: '',
        customFields: [],
      };
      return data;
    }
    case 'approval': {
      const data: ApprovalNodeData = {
        type: 'approval',
        title: 'Approval Gate',
        approverRole: 'Manager',
        autoApproveThreshold: 0,
      };
      return data;
    }
    case 'automated_step': {
      const data: AutomatedStepNodeData = {
        type: 'automated_step',
        title: 'Automated Step',
        actionId: '',
        actionParams: [],
      };
      return data;
    }
    case 'end': {
      const data: EndNodeData = {
        type: 'end',
        endMessage: 'Workflow Complete',
        summaryFlag: true,
      };
      return data;
    }
    default:
      throw new Error(`Unsupported node type: ${type as string}`);
  }
}

export function toSimulationPayload(nodes: Node<WorkflowNodeData>[], edges: Edge[]) {
  return {
    nodes: nodes.map((node) => ({
      id: node.id,
      type: node.type,
      position: node.position,
      data: node.data,
    })),
    edges: edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
    })),
  };
}
