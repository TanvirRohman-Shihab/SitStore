import { useState } from 'react';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';

const ShopFilter = ({ 
  priceRange, setPriceRange,
  inStock, setInStock,
  selectedColors, setSelectedColors,
  selectedCorners, setSelectedCorners,
  selectedMaterials, setSelectedMaterials
}) => {
  const [isStockOpen, setIsStockOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isColorOpen, setIsColorOpen] = useState(true);
  const [isCornerOpen, setIsCornerOpen] = useState(true);
  const [isMaterialOpen, setIsMaterialOpen] = useState(true);

  const toggleArrayItem = (array, setArray, item) => {
    if (array.includes(item)) {
      setArray(array.filter(i => i !== item));
    } else {
      setArray([...array, item]);
    }
  };

  return (
    <div className="w-full lg:w-64 shrink-0 space-y-8 pr-6">
      
      {/* In stock only */}
      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
        <span className="font-semibold text-gray-900 text-sm">In stock only</span>
        <button 
          onClick={() => setInStock(!inStock)}
          className={`w-10 h-5 rounded-full relative transition-colors duration-200 ease-in-out ${inStock ? 'bg-gray-900' : 'bg-gray-200'}`}
        >
          <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform duration-200 ease-in-out ${inStock ? 'translate-x-5' : 'translate-x-1'}`} />
        </button>
      </div>

      {/* Price */}
      <div className="pb-6 border-b border-gray-100">
        <button 
          onClick={() => setIsPriceOpen(!isPriceOpen)}
          className="flex items-center justify-between w-full font-semibold text-gray-900 text-sm mb-4"
        >
          Price
          {isPriceOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {isPriceOpen && (
          <div className="space-y-6">
            <input 
              type="range" 
              min="0" 
              max="500" 
              value={priceRange[1]} 
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gray-900"
            />
            <div className="flex items-center gap-4">
              <div className="flex-1 flex items-center bg-[#f8f7f5] rounded-full px-4 py-2">
                <span className="text-gray-400 text-sm">$</span>
                <input 
                  type="number" 
                  value={priceRange[0]} 
                  onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                  className="w-full bg-transparent border-none focus:ring-0 text-sm text-gray-600 text-center outline-none"
                />
              </div>
              <span className="text-gray-400 text-sm font-medium">to</span>
              <div className="flex-1 flex items-center bg-[#f8f7f5] rounded-full px-4 py-2">
                <span className="text-gray-400 text-sm">$</span>
                <input 
                  type="number" 
                  value={priceRange[1]} 
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 0])}
                  className="w-full bg-transparent border-none focus:ring-0 text-sm text-gray-600 text-center outline-none"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Color */}
      <div className="pb-6 border-b border-gray-100">
        <button 
          onClick={() => setIsColorOpen(!isColorOpen)}
          className="flex items-center justify-between w-full font-semibold text-gray-900 text-sm mb-4"
        >
          Color
          {isColorOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {isColorOpen && (
          <div className="flex items-center gap-3">
            {['blue', 'brown', 'orange', 'red', 'yellow'].map(color => (
              <button 
                key={color}
                onClick={() => toggleArrayItem(selectedColors, setSelectedColors, color)}
                className={`w-6 h-6 rounded-full ring-2 transition-all ${
                  selectedColors.includes(color) ? 'ring-gray-400 scale-110 shadow-sm' : 'ring-transparent hover:ring-gray-300'
                }`}
                style={{ 
                  backgroundColor: color === 'brown' ? '#8B4513' : 
                                  color === 'orange' ? '#f97316' : 
                                  color === 'blue' ? '#2563eb' : 
                                  color === 'red' ? '#dc2626' : 
                                  color === 'yellow' ? '#facc15' : color 
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Corner */}
      <div className="pb-6 border-b border-gray-100">
        <button 
          onClick={() => setIsCornerOpen(!isCornerOpen)}
          className="flex items-center justify-between w-full font-semibold text-gray-900 text-sm mb-4"
        >
          Corner
          {isCornerOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {isCornerOpen && (
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={selectedCorners.includes('Left corner')}
                onChange={() => toggleArrayItem(selectedCorners, setSelectedCorners, 'Left corner')}
                className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 accent-gray-900" 
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">Left corner</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={selectedCorners.includes('Right corner')}
                onChange={() => toggleArrayItem(selectedCorners, setSelectedCorners, 'Right corner')}
                className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 accent-gray-900" 
              />
              <span className="text-sm text-gray-600 group-hover:text-gray-900">Right corner</span>
            </label>
          </div>
        )}
      </div>

      {/* Material */}
      <div className="pb-6">
        <button 
          onClick={() => setIsMaterialOpen(!isMaterialOpen)}
          className="flex items-center justify-between w-full font-semibold text-gray-900 text-sm mb-4"
        >
          Material
          {isMaterialOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {isMaterialOpen && (
          <div className="space-y-3">
            {['Range 1', 'Range 2', 'Range 3'].map(range => (
              <label key={range} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedMaterials.includes(range)}
                  onChange={() => toggleArrayItem(selectedMaterials, setSelectedMaterials, range)}
                  className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900 accent-gray-900" 
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-900">{range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default ShopFilter;
