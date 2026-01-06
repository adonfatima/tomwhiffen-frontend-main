import React from 'react';

interface MemoryDetailsLeftProps {
  mainTitle: string;
  sharedBy: string;
  imageUrl: string;
  fullText: string;
}

const MemoryDetailsLeftComponent: React.FC<MemoryDetailsLeftProps> = ({
  mainTitle,
  sharedBy,
  imageUrl,
  fullText,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 p-6 mb-6">
      {/* Title and Author */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-serif text-gray-800 font-bold">{mainTitle}</h2>
        <p className="text-xs text-gray-500 font-medium">Shared by {sharedBy}</p>
      </div>

      {/* Image */}
      <img src={imageUrl} alt={mainTitle} className="w-full object-cover max-h-[400px] mb-4" />

      {/* Full Text */}
      <p className="text-gray-700 text-sm md:text-base">{fullText}</p>
    </div>
  );
};

export default MemoryDetailsLeftComponent;
