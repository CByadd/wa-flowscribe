import type { Node, Edge } from '@xyflow/react';

export interface FlowComponent {
  id: string;
  type: string;
  name: string;
  icon: string;
  props: Record<string, any>;
}

export interface FlowScreen extends Record<string, unknown> {
  id: string;
  name: string;
  type: 'welcome' | 'input' | 'confirmation' | 'custom';
  components: FlowComponent[];
  description?: string;
}

export type FlowNode = Node<FlowScreen>;
export type FlowEdge = Edge;

export interface FlowData {
  nodes: FlowNode[];
  edges: FlowEdge[];
}