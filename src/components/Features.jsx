import { FiTruck, FiShield, FiLifeBuoy, FiCreditCard } from 'react-icons/fi';
import ProductCard from './ProductCard';

const featureList = [
  {
    icon: <FiTruck size={24} className="text-gray-600" />,
    title: 'Free Shipping',
    desc: 'Free Shipping for orders'
  },
  {
    icon: <FiShield size={24} className="text-gray-600" />,
    title: 'Money Guarantee.',
    desc: 'Within 30 days'
  },
  {
    icon: <FiLifeBuoy size={24} className="text-gray-600" />,
    title: 'Online Support',
    desc: '24 hours a day, 7 days a week'
  },
  {
    icon: <FiCreditCard size={24} className="text-gray-600" />,
    title: 'Flexible Payment',
    desc: 'Pay with Multiple Credit Cards'
  }
];

const featureProducts = [
  {
    id: 101,
    name: 'Accent Chair by Jake Arnold',
    description: 'Escape into the cushioned contours of our Muirfield accent chair.',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m2_p01_1.jpg?v=1737441014&width=1080',
    bgColor: 'bg-[#f4ebe6]'
  },
  {
    id: 102,
    name: 'Ana Navy Dining Chair',
    description: "Ana's cutaway curves and generously cushioned seat gives you room to relax.",
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/p03-1.jpg?v=1737440951&width=1080',
    bgColor: 'bg-[#f6f6f6]'
  },
  {
    id: 103,
    name: 'Canyon Queen Arched Canopy',
    description: 'Escape into the cushioned contours of our Muirfield accent chair.',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p01_1.jpg?v=1737441112&width=1080',
    bgColor: 'bg-[#e4efed]'
  },
  {
    id: 104,
    name: 'Tate Stone Grey Wood',
    description: 'Our popular Tate collection brings its cool, 1960s vibe into the office.',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p07_1_e0437985-18c3-4d4d-9d02-c5fb2785bd8c.jpg?v=1737441157&width=1080',
    bgColor: 'bg-[#eeebe3]'
  }
];

const Features = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
      
      {/* Top Features List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {featureList.map((item, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center bg-white shadow-sm shrink-0">
              {item.icon}
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featureProducts.map((product) => (
          <ProductCard key={product.id} product={product} variant="feature" />
        ))}
      </div>

    </section>
  );
};

export default Features;
