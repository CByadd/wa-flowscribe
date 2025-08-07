import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search, Lock, Calendar, Image, Mail, Phone, Check, Hash, FileText, Radio, Link, Camera, Circle } from 'lucide-react';
import type { FlowComponent } from '../types/FlowTypes';

interface ComponentPaletteProps {
  onComponentSelect: (component: FlowComponent | null) => void;
  selectedComponent: FlowComponent | null;
  onAddScreen?: (type: 'welcome' | 'input' | 'confirmation' | 'custom') => void;
}

const componentTypes = [
  { id: 'passcode', name: 'Passcode Input', icon: Lock, color: 'bg-purple-100 text-purple-600' },
  { id: 'dropdown-image', name: 'Dropdown (Image)', icon: Circle, color: 'bg-purple-100 text-purple-600' },
  { id: 'date-picker', name: 'Date Picker', icon: Calendar, color: 'bg-red-100 text-red-600' },
  { id: 'image', name: 'Image', icon: Image, color: 'bg-orange-100 text-orange-600' },
  { id: 'if-condition', name: 'If Condition', icon: Hash, color: 'bg-purple-100 text-purple-600' },
  { id: 'email-input', name: 'Email Input', icon: Mail, color: 'bg-green-100 text-green-600' },
  { id: 'phone-input', name: 'Phone Input', icon: Phone, color: 'bg-blue-100 text-blue-600' },
  { id: 'checkbox-color', name: 'Checkbox (Color)', icon: Check, color: 'bg-blue-100 text-blue-600' },
  { id: 'checkbox-image', name: 'Checkbox (Image)', icon: Check, color: 'bg-teal-100 text-teal-600' },
  { id: 'tags-input', name: 'Tags Input', icon: Hash, color: 'bg-green-100 text-green-600' },
  { id: 'calendar-range', name: 'Calendar Picker (Range)', icon: Calendar, color: 'bg-teal-100 text-teal-600' },
  { id: 'footer', name: 'Footer', icon: Circle, color: 'bg-orange-100 text-orange-600' },
  { id: 'rich-text', name: 'Rich Text', icon: FileText, color: 'bg-brown-100 text-brown-600' },
  { id: 'text-heading', name: 'Text Heading', icon: Hash, color: 'bg-blue-100 text-blue-600' },
  { id: 'text-input', name: 'Text Input', icon: FileText, color: 'bg-brown-100 text-brown-600' },
  { id: 'checkbox', name: 'Checkbox', icon: Check, color: 'bg-purple-100 text-purple-600' },
  { id: 'radio-buttons', name: 'Radio Buttons', icon: Radio, color: 'bg-purple-100 text-purple-600' },
  { id: 'radio-buttons-color', name: 'Radio Buttons (Color)', icon: Radio, color: 'bg-purple-100 text-purple-600' },
  { id: 'calendar-single', name: 'Calendar Picker (Single)', icon: Calendar, color: 'bg-teal-100 text-teal-600' },
  { id: 'embedded-link', name: 'Embedded Link', icon: Link, color: 'bg-blue-100 text-blue-600' },
  { id: 'document-picker', name: 'Document Picker', icon: FileText, color: 'bg-purple-100 text-purple-600' },
  { id: 'photo-picker', name: 'Photo Picker', icon: Camera, color: 'bg-pink-100 text-pink-600' },
];

export const ComponentPalette = ({ onComponentSelect, selectedComponent, onAddScreen }: ComponentPaletteProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredComponents = componentTypes.filter(comp =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleComponentClick = (compType: typeof componentTypes[0]) => {
    const component: FlowComponent = {
      id: `${compType.id}-${Date.now()}`,
      type: compType.id,
      name: compType.name,
      icon: compType.icon.name,
      props: {}
    };
    onComponentSelect(component);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-flow-sidebar-border">
        <div className="flex gap-2 mb-4">
          <button className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md text-sm">
            Screens
          </button>
          <button className="px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium">
            Components
          </button>
          <button className="px-3 py-1.5 bg-muted text-muted-foreground rounded-md text-sm">
            Variables
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-background"
          />
        </div>
      </div>

      {/* Component List */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3">
          {filteredComponents.map((comp) => {
            const IconComponent = comp.icon;
            const isSelected = selectedComponent?.type === comp.id;
            
            return (
              <button
                key={comp.id}
                onClick={() => handleComponentClick(comp)}
                className={`p-3 rounded-lg border transition-all duration-200 text-left hover:shadow-md hover:border-primary/30 ${
                  isSelected 
                    ? 'border-primary bg-component-hover shadow-md' 
                    : 'border-border bg-card hover:bg-component-hover'
                }`}
              >
                <div className={`w-8 h-8 rounded-md flex items-center justify-center mb-2 ${comp.color}`}>
                  <IconComponent className="h-4 w-4" />
                </div>
                <div className="text-sm font-medium text-foreground line-clamp-2">
                  {comp.name}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};