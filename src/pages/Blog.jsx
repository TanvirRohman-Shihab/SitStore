import { FiArrowRight } from 'react-icons/fi';

const blogPosts = [
  {
    id: 1,
    title: 'The Art of Minimalist Living',
    category: 'Interior Design',
    date: 'May 15, 2026',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p01_1.jpg?v=1737441112&width=720',
    excerpt: 'Discover how reducing clutter and focusing on clean lines can transform your home into a peaceful sanctuary.'
  },
  {
    id: 2,
    title: 'Choosing the Perfect Accent Chair',
    category: 'Furniture Guide',
    date: 'May 10, 2026',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m2_p08_1_92b178f0-99cc-49dd-a78c-3a1c0f3e7667.jpg?v=1737441078&width=720',
    excerpt: 'An accent chair is more than just extra seating. Learn how to select a piece that adds personality to your space.'
  },
  {
    id: 3,
    title: 'Sustainable Materials in Modern Furniture',
    category: 'Sustainability',
    date: 'May 02, 2026',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/p01-1_c8b290fd-9acc-4eee-96a3-01ebb2c42264.jpg?v=1737441157&width=720',
    excerpt: 'Explore the eco-friendly materials shaping the future of furniture design without compromising on style.'
  },
  {
    id: 4,
    title: 'Lighting Strategies for Small Spaces',
    category: 'Home Improvement',
    date: 'April 28, 2026',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m4_slide_01.webp?v=1',
    excerpt: 'Maximize the perceived size of your apartment with these clever and elegant lighting techniques.'
  },
  {
    id: 5,
    title: 'Creating a Functional Nursery',
    category: 'Kids & Family',
    date: 'April 20, 2026',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/m6_p03_1_1bd99648-3d60-44b9-b1d2-7d0b1455ca77.jpg?v=1737441123&width=720',
    excerpt: 'Design a nursery that is safe, comforting for the baby, and highly functional for parents.'
  },
  {
    id: 6,
    title: 'The Return of Warm Woods',
    category: 'Trends',
    date: 'April 15, 2026',
    image: 'https://miniture-demo.myshopify.com/cdn/shop/files/p08-1_c03f0c67-15fc-467c-b98c-f74e64c6461d.jpg?v=1737441002&width=720',
    excerpt: 'Say goodbye to sterile whites. Warm walnut and oak are making a massive comeback this year.'
  }
];

const Blog = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-[#f8f7f5] py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Journal</h1>
        <p className="text-gray-500 max-w-lg mx-auto">
          Insights, inspiration, and stories about modern furniture and interior design.
        </p>
      </div>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post) => (
            <article key={post.id} className="group cursor-pointer flex flex-col">
              <div className="relative h-64 w-full bg-[#f6f6f6] rounded-2xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                <span className="text-[#fdb038]">{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#fdb038] transition-colors leading-tight">
                {post.title}
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
                {post.excerpt}
              </p>
              <button className="text-sm font-semibold text-gray-900 flex items-center gap-2 group-hover:text-[#fdb038] transition-colors mt-auto">
                Read Article <FiArrowRight />
              </button>
            </article>
          ))}
        </div>
        
        {/* Load More Button */}
        <div className="text-center mt-16">
          <button className="bg-white border-2 border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 font-semibold py-3 px-8 rounded-full transition-colors">
            Load More Posts
          </button>
        </div>
      </section>
    </div>
  );
};

export default Blog;
