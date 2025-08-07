import { useState } from 'react';
import { ChevronDown, Image, Type, Hash, MoreHorizontal, Edit, Trash } from 'lucide-react';
import type { FlowScreen } from './FlowBuilder';
import { Button } from '@/components/ui/button';

interface FlowStructureProps {
  currentScreen: FlowScreen;
  onScreenSelect: (screen: FlowScreen) => void;
}

export const FlowStructure = ({ currentScreen, onScreenSelect }: FlowStructureProps) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'welcome-screen': true
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const getComponentIcon = (type: string) => {
    switch (type) {
      case 'image':
        return Image;
      case 'text-heading':
        return Type;
      case 'text-body':
        return Hash;
      default:
        return Hash;
    }
  };

  const mockComponents = [
    { id: 'img-1', name: 'Image', type: 'image' },
    { id: 'heading-1', name: 'Welcome ${data.customer_name_bot}', type: 'text-heading' },
    { id: 'subheading-1', name: 'Find a Job That Matches Your Skills', type: 'text-heading' },
    { id: 'body-1', name: 'Choose the type of job you\'re looking fo...', type: 'text-body' },
    { id: 'footer-1', name: 'Check Openings', type: 'footer' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-flow-sidebar-border">
        <div className="flex items-center justify-between mb-4">
          <button className="flex items-center gap-2 text-sm font-medium text-foreground">
            <ChevronDown className="h-4 w-4" />
            Welcome screen
          </button>
          <Button variant="outline" size="sm" className="text-xs">
            Add new screen
          </Button>
        </div>
      </div>

      {/* Screen Components */}
      <div className="flex-1 p-4">
        <div className="space-y-2">
          {mockComponents.map((component, index) => {
            const IconComponent = getComponentIcon(component.type);
            
            return (
              <div
                key={component.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group"
              >
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-xs font-mono w-6">{index + 1}</span>
                </div>
                
                <div className="flex-1 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
                    <IconComponent className="h-3 w-3 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground truncate">
                      {component.name}
                    </div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {component.type.replace('-', ' ')}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Trash className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};