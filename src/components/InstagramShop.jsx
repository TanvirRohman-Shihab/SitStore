import { FiInstagram } from 'react-icons/fi';

const InstagramShop = () => {
  // Using some sample images from the existing product list for the masonry
  const images = [
    {
      id: 1,
      src: 'https://miniture-demo.myshopify.com/cdn/shop/files/p01-1_c8b290fd-9acc-4eee-96a3-01ebb2c42264.jpg?v=1737441157&width=720',
      alt: 'Chair',
      className: 'h-64 md:h-80'
    },
    {
      id: 2,
      src: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p01_1.jpg?v=1737441112&width=720',
      alt: 'Nursery',
      className: 'h-48 md:h-56'
    },
    {
      id: 3,
      src: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p03_1_1bd99648-3d60-44b9-b1d2-7d0b1455ca77.jpg?v=1737441123&width=720',
      alt: 'Room',
      className: 'h-48 md:h-56'
    },
    {
      id: 4,
      src: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p07_1_e0437985-18c3-4d4d-9d02-c5fb2785bd8c.jpg?v=1737441157&width=720',
      alt: 'Tent',
      className: 'h-72 md:h-96'
    },
    {
      id: 5,
      src: 'https://miniture-demo.myshopify.com/cdn/shop/files/p01-1_92a7d24b-a8a4-4c1a-a3d7-a19bdea8c295.jpg?v=1737441112&width=720',
      alt: 'Drawers',
      className: 'h-64 md:h-80'
    },
    {
      id: 6,
      src: 'https://miniture-demo.myshopify.com/cdn/shop/files/kids_toys_04_1_87ac44df-aaa1-455a-b7f1-3dc90bc6106f.jpg?v=1737441222&width=720',
      alt: 'Playroom',
      className: 'h-48 md:h-56'
    }
  ];

  const ImageCard = ({ img }) => (
    <div className={`relative rounded-xl overflow-hidden group w-full mb-4 ${img.className}`}>
      <img 
        src={img.src} 
        alt={img.alt} 
        className="w-full h-full object-cover mix-blend-multiply bg-[#f6f6f6] group-hover:scale-105 transition-transform duration-500"
      />
      {/* Instagram Icon Badge */}
      <div className="absolute bottom-3 right-3 z-10">
        <div className="w-8 h-8 rounded-lg bg-[#fdb038] text-white flex items-center justify-center shadow-md">
          <FiInstagram size={18} />
        </div>
      </div>
    </div>
  );

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Content Area */}
        <div className="lg:col-span-4 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Instagram Shop
          </h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto lg:mx-0 leading-relaxed text-sm md:text-base">
            Tag @miniture in your Instagram photos for a chance to be featured here.
          </p>
          <div>
            <button className="bg-white border border-gray-200 hover:border-gray-300 text-gray-800 text-sm font-semibold py-3 px-8 rounded-full shadow-sm hover:shadow transition-all">
              Visit Our Instagram
            </button>
          </div>
        </div>

        {/* Right Masonry Grid Area */}
        <div className="lg:col-span-8 order-1 lg:order-2">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            
            {/* Column 1 */}
            <div className="flex flex-col">
              <ImageCard img={images[0]} />
              <ImageCard img={images[1]} />
            </div>

            {/* Column 2 */}
            <div className="flex flex-col">
              <ImageCard img={images[2]} />
              <ImageCard img={images[3]} />
            </div>

            {/* Column 3 (Hidden on very small screens, visible on md+) */}
            <div className="hidden md:flex flex-col">
              <ImageCard img={images[4]} />
              <ImageCard img={images[5]} />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default InstagramShop;
