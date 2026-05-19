import { useState } from 'react';
import { Link } from 'react-router';
import { FiSearch, FiUser, FiShoppingBag, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { setIsCartOpen, totalItems } = useCart();

  return (
    <div className="bg-white/95 backdrop-blur-md sticky top-0 z-[100] w-full border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between relative">
        {/* Logo */}
      <Link to="/" className="text-2xl font-bold tracking-tight">
       SitStore
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-800">
        <Link to="/" className="flex items-center hover:text-orange-500 transition-colors">
          Home
        </Link>
        <Link to="/shop" className="flex items-center hover:text-orange-500 transition-colors">
          Shop
        </Link>
       
        <Link to="/blog" className="hover:text-orange-500 transition-colors">Blog</Link>
        <Link to="/contact" className="hover:text-orange-500 transition-colors">Contact</Link>
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-5 text-gray-800">
        <button className="hover:text-orange-500 transition-colors">
          <FiSearch size={20} />
        </button>
        <button className="hidden sm:block hover:text-orange-500 transition-colors">
          <FiUser size={20} />
        </button>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="hover:text-orange-500 transition-colors relative"
        >
          <FiShoppingBag size={20} />
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-[#fdb038] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
        <button 
          className="md:hidden hover:text-orange-500 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col p-5 space-y-4 md:hidden">
          <Link to="/" onClick={() => setIsOpen(false)} className="font-medium text-gray-800 hover:text-orange-500">Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)} className="font-medium text-gray-800 hover:text-orange-500">Shop</Link>
          <a href="#" className="font-medium text-gray-800 hover:text-orange-500">Pages</a>
          <Link to="/blog" onClick={() => setIsOpen(false)} className="font-medium text-gray-800 hover:text-orange-500">Blog</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="font-medium text-gray-800 hover:text-orange-500">Contact</Link>
        </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
