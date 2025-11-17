import useEditorStore from '../../store/editorStore';

const PreviewSides = () => {
  const { currentView, setCurrentView, selectedProduct } = useEditorStore();

  const views = [
    { id: 'front', label: 'Front', icon: '⬆️' },
    { id: 'back', label: 'Back', icon: '⬇️' },
    { id: 'left-sleeve', label: 'Left Arm', icon: '👈' },
    { id: 'right-sleeve', label: 'Right Arm', icon: '👉' },
  ];

  // Only show relevant views based on product
  const getAvailableViews = () => {
    if (['t-shirt', 'hoodie'].includes(selectedProduct)) {
      return views;
    }
    // For other products, only show front view
    return views.filter(view => view.id === 'front');
  };

  const availableViews = getAvailableViews();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Preview</h3>
      
      <div className="grid grid-cols-2 gap-3">
        {availableViews.map((view) => (
          <button
            key={view.id}
            onClick={() => setCurrentView(view.id)}
            className={`
              flex flex-col items-center p-3 border-2 rounded-lg transition-all
              ${currentView === view.id
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
              }
            `}
          >
            <span className="text-2xl mb-2">{view.icon}</span>
            <span className="text-sm font-medium">{view.label}</span>
          </button>
        ))}
      </div>

      {/* Live Preview Miniature */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="text-sm font-medium text-gray-700 mb-2">Live Preview</h4>
        <div className="flex items-center justify-center h-20 bg-white rounded border">
          <span className="text-2xl opacity-60">
            {selectedProduct === 't-shirt' ? '👕' : 
             selectedProduct === 'hoodie' ? '🧥' : '🎨'}
          </span>
          <span className="ml-2 text-xs text-gray-500 capitalize">
            {currentView} view
          </span>
        </div>
      </div>
    </div>
  );
};

export default PreviewSides;                                