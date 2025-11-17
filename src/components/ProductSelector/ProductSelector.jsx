import useEditorStore from '../../store/editorStore';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';

const ProductSelector = () => {
  const { 
    selectedProduct, 
    products, 
    showAllProducts, 
    setSelectedProduct, 
    toggleShowAllProducts 
  } = useEditorStore();

  // Visible products (first 2 ya saare)
  const visibleProducts = showAllProducts 
    ? products 
    : products.filter(product => product.visible);

  const getProductIcon = (icon) => {
    // Emoji icons - baad mein actual SVG replace kar sakte ho
    return <span className="text-2xl">{icon}</span>;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Select Product</h2>
        
        {/* View More/Less Button */}
        {products.length > 2 && (
          <button
            onClick={toggleShowAllProducts}
            className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {showAllProducts ? 'View Less' : 'View All'}
            {showAllProducts ? (
              <HiChevronUp className="ml-1" size={16} />
            ) : (
              <HiChevronDown className="ml-1" size={16} />
            )}
          </button>
        )}
      </div>

      {/* Products Grid */}
      <div className={`grid gap-3 ${
        showAllProducts ? 'grid-cols-2' : 'grid-cols-1'
      }`}>
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product.id)}
            className={`
              flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all
              ${selectedProduct === product.id
                ? 'border-blue-500 bg-blue-50 shadow-sm'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            {/* Product Icon */}
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-lg">
              {getProductIcon(product.icon)}
            </div>
            
            {/* Product Name */}
            <span className="ml-3 font-medium text-gray-700">
              {product.name}
            </span>
            
            {/* Selected Indicator */}
            {selectedProduct === product.id && (
              <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></div>
            )}
          </div>
        ))}
      </div>

      {/* Selected Product Display */}
      {selectedProduct && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 flex items-center justify-center bg-white rounded">
              {getProductIcon(products.find(p => p.id === selectedProduct)?.icon)}
            </div>
            <span className="ml-2 text-sm font-medium text-gray-700">
              Selected: {products.find(p => p.id === selectedProduct)?.name}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductSelector;