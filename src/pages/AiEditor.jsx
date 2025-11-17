import ProductSelector from '../components/ProductSelector/ProductSelector';
import DesignGallery from '../components/DesignGallery/DesignGallery';
import Canvas from '../components/CanvasArea/Canvas';
import PreviewSides from '../components/PreviewPanel/PreviewSides';

const AiEditor = () => {
  return (
    <div className="min-h-screen bg-gray-50 w-full">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-200 w-full">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Designer</h1>
            <p className="text-gray-600 mt-1">Theme / All Editor</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar - Controls */}
          <div className="lg:col-span-3 space-y-6">
            <ProductSelector />
            <DesignGallery />
            
            {/* Text Editor Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Text Editor</h2>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Type your text here"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="text-sm text-gray-500 space-y-1">
                  <p className="font-sans">My name here</p>
                  <p className="font-serif">My name here</p>
                  <p className="font-mono">My name here</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex space-x-3">
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Draft
                </button>
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Save
                </button>
              </div>
            </div>
          </div>

          {/* Center - Canvas Area */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <Canvas />
            </div>
          </div>

          {/* Right Sidebar - Preview & Help */}
          <div className="lg:col-span-3 space-y-6">
            <PreviewSides />
            
            {/* Need Help Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-3">
                Get assistance with your design process
              </p>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiEditor;
