import { create } from 'zustand';

const useEditorStore = create((set, get) => ({
  // Product State
  selectedProduct: 't-shirt',
  products: [
    { id: 't-shirt', name: 'T-Shirt', icon: '👕', visible: true },
    { id: 'hoodie', name: 'Hoodie', icon: '🧥', visible: true },
    { id: 'cap', name: 'Cap', icon: '🧢', visible: false },
    { id: 'mug', name: 'Mug', icon: '☕', visible: false },
    { id: 'bottle', name: 'Bottle', icon: '💧', visible: false },
    { id: 'pillow', name: 'Pillow', icon: '🛏️', visible: false },
  ],
  
  // UI State
  showAllProducts: false,
  currentView: 'front', // 'front', 'back', 'left-sleeve', 'right-sleeve'
  
  // Design Elements
  designElements: [
    {
      id: '1',
      type: 'text',
      content: 'Your Text Here',
      x: 50,
      y: 50,
      width: 120,
      height: 40,
      fontSize: 16,
      fontFamily: 'Arial',
      color: '#000000',
      rotation: 0,
    }
  ],
  selectedElement: null,
  
  // ========== ACTIONS ==========
  
  // Product Actions
  setSelectedProduct: (productId) => set({ selectedProduct: productId }),
  
  toggleShowAllProducts: () => set((state) => ({ 
    showAllProducts: !state.showAllProducts 
  })),
  
  setCurrentView: (view) => set({ currentView: view }),
  
  // Design Elements Actions
  addDesignElement: (element) => set((state) => ({
    designElements: [...state.designElements, {
      id: Date.now().toString(),
      ...element,
      x: element.x || 100,
      y: element.y || 100,
      width: element.width || (element.type === 'text' ? 120 : 80),
      height: element.height || (element.type === 'text' ? 40 : 80),
      rotation: element.rotation || 0,
    }]
  })),
  
  updateDesignElement: (id, updates) => set((state) => ({
    designElements: state.designElements.map(element =>
      element.id === id ? { ...element, ...updates } : element
    )
  })),
  
  setSelectedElement: (elementId) => set({ selectedElement: elementId }),
  
  removeDesignElement: (id) => set((state) => ({
    designElements: state.designElements.filter(element => element.id !== id),
    selectedElement: state.selectedElement === id ? null : state.selectedElement
  })),
  
  // Moveable Functionality Actions
  updateElementPosition: (id, x, y) => set((state) => ({
    designElements: state.designElements.map(element =>
      element.id === id ? { ...element, x, y } : element
    )
  })),
  
  updateElementSize: (id, width, height) => set((state) => ({
    designElements: state.designElements.map(element =>
      element.id === id ? { ...element, width, height } : element
    )
  })),
  
  updateElementRotation: (id, rotation) => set((state) => ({
    designElements: state.designElements.map(element =>
      element.id === id ? { ...element, rotation } : element
    )
  })),
  
  // Batch update for multiple properties
  updateElement: (id, updates) => set((state) => ({
    designElements: state.designElements.map(element =>
      element.id === id ? { ...element, ...updates } : element
    )
  })),
  
  // Utility Actions
  clearAllElements: () => set({ 
    designElements: [],
    selectedElement: null 
  }),
  
  duplicateElement: (id) => set((state) => {
    const elementToDuplicate = state.designElements.find(el => el.id === id);
    if (!elementToDuplicate) return state;
    
    const duplicatedElement = {
      ...elementToDuplicate,
      id: Date.now().toString(),
      x: elementToDuplicate.x + 20,
      y: elementToDuplicate.y + 20,
    };
    
    return {
      designElements: [...state.designElements, duplicatedElement],
      selectedElement: duplicatedElement.id
    };
  }),
}));

export default useEditorStore;