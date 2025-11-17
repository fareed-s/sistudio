import { useState, useRef, useEffect } from 'react';
import useEditorStore from '../../store/editorStore';

const MoveableItem = ({ element, isSelected }) => {
  const {
    setSelectedElement,
    updateElementPosition,
    updateElementSize,
    updateElementRotation,
    removeDesignElement
  } = useEditorStore();

  const elementRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Mouse event handlers for dragging
  const handleMouseDown = (e) => {
    e.stopPropagation();
    setSelectedElement(element.id);
    
    // Calculate offset from mouse position to element position
    const rect = elementRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    
    setIsDragging(true);
  };

  // Global mouse move handler for dragging
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !isSelected) return;

      const canvas = elementRef.current?.parentElement;
      if (!canvas) return;

      const canvasRect = canvas.getBoundingClientRect();
      
      // Calculate new position relative to canvas
      const newX = e.clientX - canvasRect.left - dragOffset.x;
      const newY = e.clientY - canvasRect.top - dragOffset.y;

      // Boundary checking
      const boundedX = Math.max(0, Math.min(newX, canvasRect.width - element.width));
      const boundedY = Math.max(0, Math.min(newY, canvasRect.height - element.height));

      updateElementPosition(element.id, boundedX, boundedY);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setIsRotating(false);
    };

    if (isDragging || isResizing || isRotating) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, isRotating, dragOffset, element, isSelected, updateElementPosition]);

  // Resize handlers
  const handleResizeMouseDown = (e, corner) => {
    e.stopPropagation();
    setIsResizing(true);
    setSelectedElement(element.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = element.width;
    const startHeight = element.height;

    const handleResizeMove = (e) => {
      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      let newWidth = startWidth;
      let newHeight = startHeight;

      // Different resize logic based on corner
      switch (corner) {
        case 'top-left':
          newWidth = Math.max(20, startWidth - deltaX);
          newHeight = Math.max(20, startHeight - deltaY);
          break;
        case 'top-right':
          newWidth = Math.max(20, startWidth + deltaX);
          newHeight = Math.max(20, startHeight - deltaY);
          break;
        case 'bottom-left':
          newWidth = Math.max(20, startWidth - deltaX);
          newHeight = Math.max(20, startHeight + deltaY);
          break;
        case 'bottom-right':
          newWidth = Math.max(20, startWidth + deltaX);
          newHeight = Math.max(20, startHeight + deltaY);
          break;
        default:
          break;
      }

      updateElementSize(element.id, newWidth, newHeight);
    };

    const handleResizeUp = () => {
      document.removeEventListener('mousemove', handleResizeMove);
      document.removeEventListener('mouseup', handleResizeUp);
      setIsResizing(false);
    };

    document.addEventListener('mousemove', handleResizeMove);
    document.addEventListener('mouseup', handleResizeUp);
  };

  // Rotate handler
  const handleRotateMouseDown = (e) => {
    e.stopPropagation();
    setIsRotating(true);
    setSelectedElement(element.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const elementRect = elementRef.current.getBoundingClientRect();
    const centerX = elementRect.left + elementRect.width / 2;
    const centerY = elementRect.top + elementRect.height / 2;
    const startAngle = Math.atan2(startY - centerY, startX - centerX);

    const handleRotateMove = (e) => {
      const currentX = e.clientX;
      const currentY = e.clientY;
      const currentAngle = Math.atan2(currentY - centerY, currentX - centerX);
      const angleDiff = (currentAngle - startAngle) * (180 / Math.PI);
      
      const newRotation = (element.rotation + angleDiff) % 360;
      updateElementRotation(element.id, newRotation);
    };

    const handleRotateUp = () => {
      document.removeEventListener('mousemove', handleRotateMove);
      document.removeEventListener('mouseup', handleRotateUp);
      setIsRotating(false);
    };

    document.addEventListener('mousemove', handleRotateMove);
    document.addEventListener('mouseup', handleRotateUp);
  };

  // Delete handler
  const handleDelete = (e) => {
    e.stopPropagation();
    removeDesignElement(element.id);
  };

  const elementStyle = {
    position: 'absolute',
    left: `${element.x}px`,
    top: `${element.y}px`,
    width: `${element.width}px`,
    height: `${element.height}px`,
    transform: `rotate(${element.rotation}deg)`,
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  // Different rendering based on element type
  const renderElementContent = () => {
    switch (element.type) {
      case 'text':
        return (
          <div
            style={{
              fontSize: `${element.fontSize}px`,
              fontFamily: element.fontFamily,
              color: element.color,
              fontWeight: 'bold',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              wordBreak: 'break-word',
              userSelect: 'none',
            }}
          >
            {element.content}
          </div>
        );
      
      case 'image':
        return (
          <div className="w-full h-full bg-blue-100 border-2 border-blue-300 flex items-center justify-center rounded">
            <span className="text-blue-600 text-xs">📷 Image</span>
          </div>
        );
      
      default:
        return (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded">
            <span className="text-gray-600 text-xs">Element</span>
          </div>
        );
    }
  };

  return (
    <div
      ref={elementRef}
      style={elementStyle}
      onMouseDown={handleMouseDown}
      className={`
        transition-all duration-150
        ${isSelected 
          ? 'ring-2 ring-blue-500 ring-offset-2 shadow-lg z-10' 
          : 'hover:ring-1 hover:ring-gray-400 z-0'
        }
        ${isDragging ? 'opacity-90' : 'opacity-100'}
      `}
    >
      {renderElementContent()}
      
      {/* Selection Handles */}
      {isSelected && (
        <>
          {/* Resize Handles */}
          <div 
            className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm cursor-nw-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'top-left')}
          ></div>
          <div 
            className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm cursor-ne-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'top-right')}
          ></div>
          <div 
            className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm cursor-sw-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'bottom-left')}
          ></div>
          <div 
            className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 border-2 border-white rounded-sm cursor-se-resize"
            onMouseDown={(e) => handleResizeMouseDown(e, 'bottom-right')}
          ></div>
          
          {/* Rotate Handle */}
          <div 
            className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-5 h-5 bg-blue-500 border-2 border-white rounded-full cursor-grab flex items-center justify-center"
            onMouseDown={handleRotateMouseDown}
          >
            <span className="text-white text-xs">⟳</span>
          </div>
          
          {/* Delete Button */}
          <button
            className="absolute -top-8 -right-2 w-6 h-6 bg-red-500 border-2 border-white rounded-full cursor-pointer flex items-center justify-center hover:bg-red-600"
            onMouseDown={handleDelete}
          >
            <span className="text-white text-xs">×</span>
          </button>
        </>
      )}
    </div>
  );
};

export default MoveableItem;