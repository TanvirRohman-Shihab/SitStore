import { Link } from 'react-router';

const categories = [
  {
    id: 1,
    name: 'Accent Chairs',
    items: '8 items',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m2_p08_1_92b178f0-99cc-49dd-a78c-3a1c0f3e7667.jpg?v=1737441078&width=360'
  },
  {
    id: 2,
    name: 'Dining Chair',
    items: '14 items',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/p03-1.jpg?v=1737440951&width=360'
  },
  {
    id: 3,
    name: 'Dining Room',
    items: '14 items',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/p02-1_b27d7de3-3919-4d8b-aa2b-977cda478672.jpg?v=1737440973&width=360'
  },
  {
    id: 4,
    name: "Kid's Furniture",
    items: '8 items',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p06_1_889dabc0-91e5-4486-abb9-08ab322598fe.jpg?v=1737441178&width=360'
  },
  {
    id: 5,
    name: "Kid's Toys",
    items: '4 items',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/kids_toys_04_1_87ac44df-aaa1-455a-b7f1-3dc90bc6106f.jpg?v=1737441222&width=360'
  },
  {
    id: 6,
    name: 'Nursery Furniture',
    items: '8 items',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p03_1_1bd99648-3d60-44b9-b1d2-7d0b1455ca77.jpg?v=1737441123&width=360'
  }
];

const Categories = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 border-t border-gray-100">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900">Shop by Categories</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {categories.map((category) => (
          <Link 
            key={category.id} 
            to="/shop" 
            state={{ filterCategory: category.name }}
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-[#f6f6f6] mb-4 overflow-hidden flex items-center justify-center p-4 shadow-sm group-hover:shadow-md transition-shadow">
              <img 
                src={category.image} 
                alt={category.name}
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-orange-500 transition-colors">
              {category.name}
            </h3>
            <p className="text-xs text-gray-500 mt-1">{category.items}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
