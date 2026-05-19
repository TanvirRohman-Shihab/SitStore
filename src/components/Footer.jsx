import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-[#f8f7f5] pt-16 pb-8 border-t border-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">miniture</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              We design elegant and functional furniture that transforms your house into a home. Experience modern luxury with our carefully curated collections.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-[#fdb038] hover:text-white transition-colors shadow-sm">
                <FiFacebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-[#fdb038] hover:text-white transition-colors shadow-sm">
                <FiTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-[#fdb038] hover:text-white transition-colors shadow-sm">
                <FiInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-600 hover:bg-[#fdb038] hover:text-white transition-colors shadow-sm">
                <FiYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">About Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Shop Catalog</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Latest Blog</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Contact Us</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Store Locator</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Customer Service</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Help Center</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Shipping & Returns</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Track Your Order</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Terms & Conditions</a></li>
              <li><a href="#" className="text-gray-500 hover:text-[#fdb038] transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Newsletter</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Subscribe to our newsletter to get updates on our latest offers and new arrivals.
            </p>
            <form className="flex flex-col space-y-3">
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="w-full bg-white border-none rounded-full py-3.5 pl-12 pr-4 text-sm text-gray-700 focus:ring-2 focus:ring-[#fdb038] outline-none shadow-sm"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-gray-900 hover:bg-black text-white font-semibold py-3.5 rounded-full transition-colors text-sm shadow-md"
              >
                Subscribe Now
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2026 Miniture. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Designed with ❤️ by Your Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
