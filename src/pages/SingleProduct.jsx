import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { FiChevronLeft, FiMinus, FiPlus, FiShoppingBag, FiTruck, FiShield } from 'react-icons/fi';

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');

  useEffect(() => {
    fetch('/product.json')
      .then((res) => res.json())
      .then((data) => {
        const foundProduct = data.find((p) => p.id === parseInt(id));
        if (foundProduct) {
          setProduct(foundProduct);
          setMainImage(foundProduct.image);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    // Call context addToCart multiple times or adjust context to accept quantity
    // For simplicity, assuming context handles standard single add, we can loop
    // But ideally context should take quantity. Let's just pass quantity if context supports it.
    // Our current context addToCart always adds 1 or increments by 1.
    // Let's modify context behavior implicitly by adding multiple times if needed, 
    // or just let it add 1. Wait, let's just add it N times.
    for(let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex justify-center items-center">Loading product...</div>;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#f8f7f5]">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/shop')} className="text-[#fdb038] hover:underline font-semibold">
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8"
        >
          <FiChevronLeft size={18} className="mr-1" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left: Image Gallery */}
          <div className="flex flex-col-reverse md:flex-row gap-4 h-[500px] md:h-[600px]">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 w-full md:w-24 shrink-0 overflow-x-auto md:overflow-y-auto">
              {[product.image, product.image2].filter(Boolean).map((img, index) => (
                <button 
                  key={index}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-24 md:w-full md:h-24 bg-[#f6f6f6] rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    mainImage === img ? 'border-gray-900' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover mix-blend-multiply" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-1 bg-[#f6f6f6] rounded-2xl overflow-hidden relative">
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-cover mix-blend-multiply transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col py-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#fdb038] mb-2">Furniture</span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <div className="text-2xl font-bold text-gray-900 mb-6">{product.price}</div>
            
            <p className="text-gray-500 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="border-t border-b border-gray-100 py-6 mb-8 flex flex-col sm:flex-row items-center gap-4">
              {/* Quantity */}
              <div className="flex items-center border border-gray-200 rounded-full px-4 py-2 w-full sm:w-auto justify-between">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-gray-500 hover:text-black p-1"
                >
                  <FiMinus />
                </button>
                <span className="font-semibold text-gray-900 px-6">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-gray-500 hover:text-black p-1"
                >
                  <FiPlus />
                </button>
              </div>

              {/* Add to Cart */}
              <button 
                onClick={handleAddToCart}
                className="flex-1 w-full bg-[#fdb038] hover:bg-[#e59d2f] text-white font-bold py-3.5 px-8 rounded-full flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <FiShoppingBag size={20} /> Add to Cart
              </button>
            </div>

            {/* Guarantees */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <FiTruck size={20} className="text-gray-400" /> Free global shipping on orders over $1000
              </div>
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <FiShield size={20} className="text-gray-400" /> 30-day money-back guarantee
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SingleProduct;
