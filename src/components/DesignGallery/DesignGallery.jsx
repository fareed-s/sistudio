import { HiEye } from 'react-icons/hi';

const DesignGallery = () => {
  // Temporary mock data - baad mein actual templates add karenge
  const templates = [
    { id: 1, name: 'Summer Vibes', category: 'graphic' },
    { id: 2, name: 'Abstract Art', category: 'graphic' },
    { id: 3, name: 'Text Style', category: 'text' },
    { id: 4, name: 'Minimal', category: 'pattern' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Design Gallery</h2>
        <button className="flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium">
          View all
          <HiEye className="ml-1" size={16} />
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {templates.map((template) => (
          <div
            key={template.id}
            className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg border border-gray-200 flex items-center justify-center cursor-pointer hover:shadow-md transition-shadow"
          >
            <span className="text-xs font-medium text-gray-600 text-center px-2">
              {template.name}
            </span>
          </div>
        ))}
      </div>

      {/* Upload Section */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors cursor-pointer">
        <div className="text-gray-400 mb-2">
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        <p className="text-sm text-gray-600 font-medium">Upload Design</p>
        <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB</p>
      </div>
    </div>
  );
};

export default DesignGallery;