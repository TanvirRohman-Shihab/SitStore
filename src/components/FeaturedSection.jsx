import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router';

const features = [
  {
    id: 1,
    title: 'Lounge Seating',
    description: 'Sink into unparalleled comfort with our ergonomically designed chaise lounges.',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m2_p07_1_e166b033-801f-4b45-a754-54662cc1ba72.jpg?v=1737441100&width=1080',
    link: '/shop',
    category: 'Featured Seating',
    bg: 'bg-[#e9eff0]'
  },
  {
    id: 2,
    title: 'Accent Chairs',
    description: 'Add a touch of personality and sensory excitement to your living space.',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m2_p08_1_92b178f0-99cc-49dd-a78c-3a1c0f3e7667.jpg?v=1737441078&width=1080',
    link: '/shop',
    category: 'Modern Wood',
    bg: 'bg-[#e4dbd6]'
  },
  {
    id: 3,
    title: 'Statement Lighting',
    description: 'Brighten up dim hallways or add a dramatic focal point to any room.',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p06_1_889dabc0-91e5-4486-abb9-08ab322598fe.jpg?v=1737441178&width=1080',
    link: '/shop',
    category: 'Interior Decor',
    bg: 'bg-[#f4f4f4]'
  }
];

const FeaturedSection = () => {
  return (
    <section className="bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-bold tracking-[0.2em] text-[#fdb038] uppercase mb-3 block">
              Curated Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
              Design that elevates <br className="hidden md:block" /> your everyday space.
            </h2>
          </div>
          <Link to="/shop" className="group flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-[#fdb038] transition-colors pb-2 border-b-2 border-gray-900 hover:border-[#fdb038]">
            View All Categories 
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {features.map((item) => (
            <Link 
              key={item.id} 
              to={item.link}
              className="group flex flex-col bg-white border border-gray-100 rounded-[2.5rem] overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 cursor-pointer"
            >
              {/* Image Container */}
              <div className={`relative h-[350px] w-full ${item.bg} flex items-center justify-center p-10 overflow-hidden`}>
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase text-gray-700 shadow-sm">
                    {item.category}
                  </span>
                </div>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Text Container */}
              <div className="p-8 md:p-10 flex flex-col flex-1 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#fdb038] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                  {item.description}
                </p>
                
                {/* Minimal Button */}
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900 group-hover:text-[#fdb038] transition-colors">
                    Shop Collection
                  </span>
                  <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-[#fdb038] group-hover:border-[#fdb038] group-hover:text-white transition-all duration-300">
                    <FiArrowRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedSection;
