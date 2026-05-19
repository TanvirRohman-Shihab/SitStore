import { useState, useEffect } from 'react';
import { useLocation } from 'react-router';
import ProductCard from '../components/ProductCard';
import ShopFilter from '../components/ShopFilter';
import productpagetop from '../assets/productpagetop.webp';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Shop = () => {
  const location = useLocation();
  const initialCategory = location.state?.filterCategory || null;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  // Filter State
  const [priceRange, setPriceRange] = useState([0, 440]);
  const [inStock, setInStock] = useState(false);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedCorners, setSelectedCorners] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  // Update selectedCategory if location state changes (e.g. clicking a link in navbar)
  useEffect(() => {
    if (location.state?.filterCategory) {
      setSelectedCategory(location.state.filterCategory);
      setCurrentPage(1);
    }
  }, [location.state]);

  useEffect(() => {
    fetch('/product.json')
      .then((res) => res.json())
      .then((data) => {
        // Assign mock properties for filtering demonstration since product.json lacks them
        const enhancedData = data.map((item, idx) => {
          let category = 'Accent Chairs';
          if (item.name.includes('Dining Chair')) category = 'Dining Chair';
          else if (item.name.includes('Dining Room')) category = 'Dining Room';
          else if (item.name.includes('Nursery')) category = 'Nursery Furniture';
          else if (item.name.includes('Toy') || item.name.includes('Puzzle')) category = "Kid's Toys";
          else if (item.name.includes('Kids') || item.name.includes('Play')) category = "Kid's Furniture";

          return {
            ...item,
            category,
            inStock: idx % 3 !== 0, // Roughly 66% in stock
            color: ['blue', 'brown', 'orange', 'red', 'yellow'][idx % 5],
            corner: ['Left corner', 'Right corner'][idx % 2],
            material: ['Range 1', 'Range 2', 'Range 3'][idx % 3]
          };
        });
        setProducts(enhancedData);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Filter products based on all criteria
  const filteredProducts = products.filter(product => {
    const price = parseFloat(product.price.replace('$', ''));
    const matchesPrice = price >= priceRange[0] && price <= priceRange[1];
    const matchesStock = inStock ? product.inStock : true;
    const matchesColor = selectedColors.length === 0 || selectedColors.includes(product.color);
    const matchesCorner = selectedCorners.length === 0 || selectedCorners.includes(product.corner);
    const matchesMaterial = selectedMaterials.length === 0 || selectedMaterials.includes(product.material);
    const matchesCategory = !selectedCategory || product.category === selectedCategory;
    
    return matchesPrice && matchesStock && matchesColor && matchesCorner && matchesMaterial && matchesCategory;
  });

  // Calculate current products based on filtered list
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="bg-white">
      {/* ── Page Header ──────────────────────────────── */}
      <div className="relative w-full h-[300px] md:h-[400px] bg-[#f8f7f5] flex items-center justify-center overflow-hidden">
        <img 
          src={productpagetop} 
          alt="Shop Header" 
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-80"
        />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Shop</h1>
          <p className="text-gray-600 max-w-lg mx-auto px-4">
            Discover our carefully curated collection of modern, minimalist furniture designed for everyday living.
          </p>
        </div>
      </div>

      {/* ── Shop Content ─────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 flex flex-col lg:flex-row items-start gap-10">
        
        {/* Sidebar Filter */}
        <div className="hidden lg:block w-64 shrink-0 sticky top-24">
          <ShopFilter 
            priceRange={priceRange} setPriceRange={setPriceRange}
            inStock={inStock} setInStock={setInStock}
            selectedColors={selectedColors} setSelectedColors={setSelectedColors}
            selectedCorners={selectedCorners} setSelectedCorners={setSelectedCorners}
            selectedMaterials={selectedMaterials} setSelectedMaterials={setSelectedMaterials}
          />
        </div>

        {/* Products Grid Area */}
        <div className="flex-1 w-full">
          
          {/* Mobile Filter Toggle (Optional but good for UX) */}
          <div className="lg:hidden mb-6 flex justify-end">
            <button className="border border-gray-200 px-4 py-2 rounded-full text-sm font-semibold text-gray-700 flex items-center gap-2">
              Filters
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {Array.from({ length: productsPerPage }).map((_, i) => (
                <div key={i} className="rounded-2xl bg-gray-200 animate-pulse aspect-square" />
              ))}
            </div>
          ) : currentProducts.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              No products found in this price range.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {currentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* ── Pagination ───────────────────────────────── */}
          {!loading && totalPages > 1 && (
            <div className="mt-16 flex justify-center items-center space-x-2">
            <button 
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiChevronLeft />
            </button>
            
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => paginate(index + 1)}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  currentPage === index + 1 
                    ? 'bg-gray-900 text-white' 
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button 
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiChevronRight />
            </button>
          </div>
        )}
        </div>
      </section>
    </div>
  );
};

export default Shop;
