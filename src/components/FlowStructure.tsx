import { useState, useCallback } from 'react';
import {
  ReactFlow,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  Connection,
  Edge,
  Node,
  NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Plus, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScreenNode from './ScreenNode';
import type { FlowScreen, FlowNode, FlowEdge } from '../types/FlowTypes';

interface FlowStructureProps {
  currentScreen: FlowScreen;
  onScreenSelect: (screen: FlowScreen) => void;
}

const nodeTypes: NodeTypes = {
  screenNode: ScreenNode,
};

const initialNodes: FlowNode[] = [
  {
    id: 'welcome-1',
    type: 'screenNode',
    position: { x: 250, y: 50 },
    data: {
      id: 'welcome-1',
      name: 'Welcome Screen',
      type: 'welcome',
      components: [
        { id: 'img-1', name: 'Header Image', type: 'image', icon: 'image', props: {} },
        { id: 'text-1', name: 'Welcome Message', type: 'text-heading', icon: 'type', props: {} },
        { id: 'text-2', name: 'Sub Heading', type: 'text-heading', icon: 'type', props: {} },
        { id: 'text-3', name: 'Description', type: 'text-body', icon: 'hash', props: {} },
        { id: 'btn-1', name: 'Check Openings', type: 'footer', icon: 'circle', props: {} },
      ],
    },
  },
];

const initialEdges: FlowEdge[] = [];

export const FlowStructure = ({ currentScreen, onScreenSelect }: FlowStructureProps) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [nodeIdCounter, setNodeIdCounter] = useState(2);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const addNewScreen = (type: 'welcome' | 'input' | 'confirmation' | 'custom') => {
    const newNodeId = `screen-${nodeIdCounter}`;
    const newNode: FlowNode = {
      id: newNodeId,
      type: 'screenNode',
      position: { 
        x: Math.random() * 400 + 100, 
        y: Math.random() * 300 + 100 
      },
      data: {
        id: newNodeId,
        name: `${type.charAt(0).toUpperCase() + type.slice(1)} Screen`,
        type,
        components: [],
      },
    };

    setNodes((nds) => [...nds, newNode]);
    setNodeIdCounter((prev) => prev + 1);
  };

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (node.data) {
      onScreenSelect(node.data as FlowScreen);
    }
  }, [onScreenSelect]);

  return (
    <div className="h-full flex flex-col bg-flow-canvas">
      {/* Header */}
      <div className="p-4 border-b border-flow-sidebar-border bg-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Flow Builder</h2>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => addNewScreen('welcome')}
              className="text-xs"
            >
              <Plus className="w-3 h-3 mr-1" />
              Welcome
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => addNewScreen('input')}
              className="text-xs"
            >
              <Plus className="w-3 h-3 mr-1" />
              Input
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => addNewScreen('confirmation')}
              className="text-xs"
            >
              <Plus className="w-3 h-3 mr-1" />
              Confirm
            </Button>
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          Drag to connect screens • Click to edit
        </div>
      </div>

      {/* Flow Canvas */}
      <div className="flex-1">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          style={{ backgroundColor: 'hsl(var(--flow-canvas))' }}
        >
          <Controls 
            style={{
              background: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
            }}
          />
          <Background 
            color="hsl(var(--muted-foreground))" 
            gap={20} 
            size={1}
            style={{ opacity: 0.3 }}
          />
        </ReactFlow>
      </div>
    </div>
  );
};