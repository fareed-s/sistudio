import { useRef, useEffect } from 'react';
import useEditorStore from '../../store/editorStore';
import MoveableItem from './MoveableItem';

const Canvas = () => {
  const {
    selectedProduct,
    currentView,
    designElements,
    selectedElement,
    setSelectedElement,
    addDesignElement
  } = useEditorStore();

  const canvasRef = useRef(null);

  // Product images mapping
  const productImages = {
    't-shirt': {
      front: '👕',
      back: '👕',
      'left-sleeve': '🦵',
      'right-sleeve': '🦵'
    },
    'hoodie': {
      front: '🧥',
      back: '🧥', 
      'left-sleeve': '🦵',
      'right-sleeve': '🦵'
    },
    'cap': { front: '🧢', back: '🧢' },
    'mug': { front: '☕' },
    'bottle': { front: '💧' },
    'pillow': { front: '🛏️' }
  };

  const getProductDisplay = () => {
    const product = productImages[selectedProduct];
    return product ? product[currentView] || product.front : '👕';
  };

  // Canvas click pe selected element clear karna
  const handleCanvasClick = (e) => {
    if (e.target === canvasRef.current) {
      setSelectedElement(null);
    }
  };

  // Double click pe new text element add karna
  const handleCanvasDoubleClick = (e) => {
    if (e.target !== canvasRef.current) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    
    // Remove unused x, y variables - direct use karo
    const newX = e.clientX - rect.left - 60;
    const newY = e.clientY - rect.top - 20;

    addDesignElement({
      type: 'text',
      content: 'Double Click to Edit',
      fontSize: 16,
      fontFamily: 'Arial',
      color: '#000000',
      x: newX, // Direct use here
      y: newY  // Direct use here
    });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedElement) return;

      // Delete key
      if (e.key === 'Delete' || e.key === 'Backspace') {
        useEditorStore.getState().removeDesignElement(selectedElement);
      }

      // Arrow keys for fine positioning
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        const currentElement = designElements.find(el => el.id === selectedElement);
        if (!currentElement) return;

        const moveAmount = e.shiftKey ? 10 : 1;
        
        // Direct calculations without unused variables
        switch (e.key) {
          case 'ArrowUp':
            useEditorStore.getState().updateElementPosition(
              selectedElement, 
              currentElement.x, 
              Math.max(0, currentElement.y - moveAmount)
            );
            break;
          case 'ArrowDown':
            useEditorStore.getState().updateElementPosition(
              selectedElement, 
              currentElement.x, 
              currentElement.y + moveAmount
            );
            break;
          case 'ArrowLeft':
            useEditorStore.getState().updateElementPosition(
              selectedElement, 
              Math.max(0, currentElement.x - moveAmount), 
              currentElement.y
            );
            break;
          case 'ArrowRight':
            useEditorStore.getState().updateElementPosition(
              selectedElement, 
              currentElement.x + moveAmount, 
              currentElement.y
            );
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedElement, designElements]);

  return (
    <div className="w-full h-full flex flex-col">
      {/* Canvas Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Design Canvas</h3>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-black bg-gray-300 px-3 py-1 rounded-full">
            {selectedProduct} - {currentView}
          </div>
          {selectedElement && (
            <div className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
              Element Selected
            </div>
          )}
        </div>
      </div>

      {/* Canvas Instructions */}
      {/* <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          💡 <strong>Tip:</strong> Drag to move • Resize with corners • Rotate with top handle • 
          Double-click canvas to add text • Press Delete to remove
        </p>
      </div> */}

      {/* Main Canvas Area */}
      <div 
        ref={canvasRef}
        onClick={handleCanvasClick}
        onDoubleClick={handleCanvasDoubleClick}
        className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-dashed border-gray-300 relative  min-h-[500px]"
      >
        {/* Product Base */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-8xl opacity-20 select-none">
            {getProductDisplay()}
          </div>
        </div>

        {/* Design Elements Container */}
        <div className="relative w-full h-full">
          {designElements.map((element) => (
            <MoveableItem
              key={element.id}
              element={element}
              isSelected={selectedElement === element.id}
            />
          ))}
        </div>

        {/* Empty State */}
        {designElements.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
            <div className="text-4xl text-gray-400 mb-4">🎨</div>
            <p className="text-gray-500 text-lg font-medium">Add text or designs to start creating</p>
            <p className="text-gray-400 text-sm mt-2">Double-click on canvas to add text</p>
          </div>
        )}
      </div>

      {/* Canvas Footer Info */}
      <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
        <div>
          Elements: {designElements.length} | 
          Selected: {selectedElement ? 'Yes' : 'None'}
        </div>
        <div>
          Use Arrow Keys for precision • Shift + Arrow for larger moves
        </div>
      </div>
    </div>
  );
};

export default Canvas;