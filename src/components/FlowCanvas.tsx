import { useState } from 'react';
import { PhonePreview } from './PhonePreview';
import type { FlowComponent, FlowScreen } from '../types/FlowTypes';

interface FlowCanvasProps {
  currentScreen: FlowScreen;
  selectedComponent: FlowComponent | null;
  isPreviewMode: boolean;
  onScreenUpdate: (screen: FlowScreen) => void;
}

export const FlowCanvas = ({ currentScreen, selectedComponent, isPreviewMode, onScreenUpdate }: FlowCanvasProps) => {
  const [previewType, setPreviewType] = useState<'preview' | 'live'>('preview');

  const handleAddComponent = () => {
    if (selectedComponent) {
      const updatedScreen = {
        ...currentScreen,
        components: [...currentScreen.components, selectedComponent]
      };
      onScreenUpdate(updatedScreen);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Canvas Header */}
      <div className="p-4 border-b border-flow-sidebar-border bg-card">
        <div className="flex items-center justify-between">
          <div className="flex gap-4">
            <button
              onClick={() => setPreviewType('preview')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                previewType === 'preview' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setPreviewType('live')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                previewType === 'live' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Live Preview
            </button>
          </div>
          
          {selectedComponent && (
            <button
              onClick={handleAddComponent}
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:bg-primary-dark transition-colors"
            >
              Add {selectedComponent.name}
            </button>
          )}
        </div>
      </div>

      {/* Canvas Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <PhonePreview 
          screen={currentScreen}
          isLivePreview={previewType === 'live'}
        />
      </div>
    </div>
  );
};