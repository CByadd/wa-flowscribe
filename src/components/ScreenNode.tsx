import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { MessageSquare, Plus, Settings, Trash2 } from 'lucide-react';
import type { FlowScreen } from '../types/FlowTypes';

interface ScreenNodeProps {
  data: FlowScreen;
  selected?: boolean;
}

const ScreenNode = memo(({ data, selected }: ScreenNodeProps) => {
  const getScreenIcon = () => {
    switch (data.type) {
      case 'welcome':
        return '👋';
      case 'input':
        return '📝';
      case 'confirmation':
        return '✅';
      default:
        return '📱';
    }
  };

  const getScreenColor = () => {
    switch (data.type) {
      case 'welcome':
        return 'bg-green-100 border-green-300';
      case 'input':
        return 'bg-blue-100 border-blue-300';
      case 'confirmation':
        return 'bg-purple-100 border-purple-300';
      default:
        return 'bg-gray-100 border-gray-300';
    }
  };

  return (
    <div className={`min-w-[200px] bg-white rounded-lg border-2 shadow-sm ${getScreenColor()} ${selected ? 'ring-2 ring-primary' : ''}`}>
      <Handle type="target" position={Position.Top} className="w-3 h-3 bg-gray-400 border-2 border-white" />
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{getScreenIcon()}</span>
            <h3 className="font-semibold text-sm text-gray-900">{data.name}</h3>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1 hover:bg-gray-200 rounded">
              <Settings className="w-3 h-3 text-gray-500" />
            </button>
            <button className="p-1 hover:bg-gray-200 rounded">
              <Trash2 className="w-3 h-3 text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="text-xs text-gray-600 mb-3 capitalize">
          {data.type} Screen
        </div>
        
        <div className="space-y-1">
          <div className="text-xs text-gray-500">
            {data.components.length} component{data.components.length !== 1 ? 's' : ''}
          </div>
          {data.components.slice(0, 3).map((component, index) => (
            <div key={component.id} className="flex items-center gap-2 text-xs text-gray-600">
              <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              {component.name}
            </div>
          ))}
          {data.components.length > 3 && (
            <div className="text-xs text-gray-400">
              +{data.components.length - 3} more
            </div>
          )}
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="w-3 h-3 bg-gray-400 border-2 border-white" />
    </div>
  );
});

ScreenNode.displayName = 'ScreenNode';

export default ScreenNode;