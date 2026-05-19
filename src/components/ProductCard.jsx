import { FiSearch, FiShoppingBag, FiStar, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, variant = 'default' }) => {
  const { addToCart } = useCart();
  if (variant === 'feature') {
    return (
      <div className={`rounded-2xl p-6 md:p-8 flex flex-col relative overflow-hidden group h-[400px] ${product.bgColor || 'bg-[#f4ebe6]'}`}>
        
        {/* Full Background Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700 origin-center"
          />
          {/* Subtle gradient to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/50 to-transparent"></div>
        </div>

        {/* Content Layered on Top */}
        <div className="relative z-10 flex flex-col h-full">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 leading-tight hover:text-orange-500 transition-colors drop-shadow-sm">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-gray-700 mb-6 drop-shadow-sm font-medium">
            {product.description || 'Escape into the cushioned contours of our accent chair.'}
          </p>
          
          <div className="mt-auto self-start">
            <button 
              onClick={() => addToCart(product)}
              className="bg-gray-900 hover:bg-black text-white text-xs font-semibold py-2.5 px-5 rounded-full inline-flex items-center gap-2 transition-colors shadow-lg"
            >
              Shop now <FiArrowRight />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Default variant (New Arrivals etc)
  return (
    <div className="group cursor-pointer">
      <Link to={`/product/${product.id}`} className="relative bg-[#f6f6f6] rounded-2xl aspect-square overflow-hidden mb-4 flex items-center justify-center">
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {/* Rating Badge */}
          <div className="bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-sm text-xs font-semibold text-gray-700">
            <FiStar className="text-amber-400 fill-amber-400" size={12} />
            5.0
          </div>
          {/* Sale Badge */}
          {product.id % 4 === 0 && (
            <div className="bg-red-500 text-white px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              Save 19%
            </div>
          )}
        </div>

        {/* Action Buttons (Hover) */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-900 hover:text-white transition-colors shadow-sm">
            <FiSearch size={16} />
          </button>
        </div>

        {/* Add to Cart (Bottom Right) */}
        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
          <button 
            onClick={(e) => { e.preventDefault(); addToCart(product); }}
            className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors shadow-lg"
          >
            <FiShoppingBag size={18} />
          </button>
        </div>

        {/* Product Image - Main & Hover */}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 absolute inset-0"
        />
        <img 
          src={product.image2 || product.image} 
          alt={`${product.name} alternate`}
          className="w-full h-full object-cover mix-blend-multiply opacity-0 transition-opacity duration-500 group-hover:opacity-100 absolute inset-0"
        />
      </Link>

      {/* Product Info */}
      <div className="flex flex-col">
        <Link to={`/product/${product.id}`} className="text-sm font-medium text-gray-800 mb-1 group-hover:text-orange-500 transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-gray-900">{product.price}</span>
          {product.id % 4 === 0 && (
            <span className="text-xs text-gray-400 line-through">$159.99</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
