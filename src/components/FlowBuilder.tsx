import { useState } from 'react';
import { ComponentPalette } from './ComponentPalette';
import { FlowCanvas } from './FlowCanvas';
import { FlowStructure } from './FlowStructure';
import { Button } from '@/components/ui/button';
import { Play, Save, Settings, ArrowLeft } from 'lucide-react';

export interface FlowComponent {
  id: string;
  type: string;
  name: string;
  icon: string;
  props: Record<string, any>;
}

export interface FlowScreen {
  id: string;
  name: string;
  components: FlowComponent[];
}

const FlowBuilder = () => {
  const [selectedComponent, setSelectedComponent] = useState<FlowComponent | null>(null);
  const [currentScreen, setCurrentScreen] = useState<FlowScreen>({
    id: 'welcome',
    name: 'Welcome screen',
    components: []
  });

  const [isPreviewMode, setIsPreviewMode] = useState(false);

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="h-14 bg-card border-b border-flow-sidebar-border flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Job Link - Check Openings
          </Button>
          <div className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium">
            Published
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Save className="h-4 w-4 mr-2" />
            Save
          </Button>
          <Button 
            variant={isPreviewMode ? "secondary" : "outline"} 
            size="sm"
            onClick={() => setIsPreviewMode(!isPreviewMode)}
          >
            <Play className="h-4 w-4 mr-2" />
            {isPreviewMode ? 'Live Preview' : 'Test Flow'}
          </Button>
          <Button variant="default" size="sm">
            Build Flow
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Component Palette */}
        <div className="w-80 bg-flow-sidebar border-r border-flow-sidebar-border">
          <ComponentPalette 
            onComponentSelect={setSelectedComponent}
            selectedComponent={selectedComponent}
          />
        </div>

        {/* Flow Structure - Now in Center */}
        <div className="flex-1 bg-flow-sidebar border-r border-flow-sidebar-border">
          <FlowStructure 
            currentScreen={currentScreen}
            onScreenSelect={setCurrentScreen}
          />
        </div>

        {/* Canvas Area - Now on Right */}
        <div className="w-96 bg-flow-canvas">
          <FlowCanvas 
            currentScreen={currentScreen}
            selectedComponent={selectedComponent}
            isPreviewMode={isPreviewMode}
            onScreenUpdate={setCurrentScreen}
          />
        </div>
      </div>
    </div>
  );
};

export default FlowBuilder;