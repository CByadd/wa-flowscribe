import { X, MoreHorizontal } from 'lucide-react';
import type { FlowScreen } from '../types/FlowTypes';

interface PhonePreviewProps {
  screen: FlowScreen;
  isLivePreview: boolean;
}

export const PhonePreview = ({ screen, isLivePreview }: PhonePreviewProps) => {
  return (
    <div className="relative">
      {/* Phone Frame */}
      <div className="w-80 h-[640px] bg-phone-frame rounded-3xl p-2 shadow-2xl">
        <div className="w-full h-full bg-white rounded-2xl overflow-hidden relative">
          {/* Status Bar */}
          <div className="h-6 bg-gray-900 flex items-center justify-center">
            <div className="w-20 h-1 bg-white rounded-full"></div>
          </div>
          
          {/* WhatsApp Header */}
          <div className="h-14 bg-primary flex items-center px-4 text-white">
            <button className="mr-3">
              <X className="h-5 w-5" />
            </button>
            <div className="flex-1 text-center">
              <div className="font-medium text-sm">{screen.name}</div>
            </div>
            <button>
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 bg-whatsapp-chat p-4 min-h-[500px]">
            {screen.type === 'welcome' ? (
              // JobLink Demo Content
              <div className="bg-white rounded-2xl p-6 shadow-lg max-w-sm mx-auto">
                {/* Header Image/Banner */}
                <div className="bg-primary rounded-xl p-6 text-white text-center mb-6 relative overflow-hidden">
                  <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-2">JobLink</h2>
                    <p className="text-sm opacity-90">Job Assistant</p>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full"></div>
                  <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-white/10 rounded-full"></div>
                  <div className="absolute top-1/2 right-6 transform -translate-y-1/2">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <div className="w-4 h-4 bg-white/40 rounded"></div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Welcome Balaji
                  </h3>
                  
                  <h4 className="text-base font-medium text-gray-800">
                    Find a Job That Matches Your Skills
                  </h4>
                  
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Choose the type of job you're looking for. We'll show you the latest openings available for that role.
                  </p>
                  
                  {/* CTA Button */}
                  <button className="w-full bg-primary text-white py-3 px-4 rounded-xl font-medium text-sm hover:bg-primary-dark transition-colors mt-6">
                    Check Openings
                  </button>
                  
                  {/* Footer */}
                  <div className="text-xs text-gray-400 text-center mt-4">
                    Managed by ownchat. Learn more
                  </div>
                </div>
              </div>
            ) : screen.type === 'input' ? (
              // Input Screen Content
              <div className="bg-white rounded-2xl p-6 shadow-lg max-w-sm mx-auto">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Input Required
                </h3>
                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Enter your response..."
                    className="w-full p-3 border rounded-lg text-sm"
                  />
                  <button className="w-full bg-primary text-white py-3 px-4 rounded-xl font-medium text-sm">
                    Continue
                  </button>
                </div>
              </div>
            ) : (
              // Default/Custom Screen Content
              <div className="bg-white rounded-2xl p-6 shadow-lg max-w-sm mx-auto">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {screen.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {screen.components.length > 0 
                    ? `This screen has ${screen.components.length} component${screen.components.length !== 1 ? 's' : ''}`
                    : 'No components added yet'
                  }
                </p>
                <button className="w-full bg-primary text-white py-3 px-4 rounded-xl font-medium text-sm">
                  Continue
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live Preview Badge */}
      {isLivePreview && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
          LIVE
        </div>
      )}
    </div>
  );
};