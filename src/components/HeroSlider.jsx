import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';


import slide2 from '../assets/slaiderimage/m4_slide_02.webp';
import slide3 from '../assets/slaiderimage/m4_slide_03.webp';

const slides = [

  {
    id: 2,
    image: slide2,
    subtitle: 'Modern Living',
    title: 'Elegant Comfort\nEveryday',
    description: 'Discover pieces that bring warmth, style, and uncompromising functionality to your modern home spaces.',
  },
  {
    id: 3,
    image: slide3,
    subtitle: 'Timeless Design',
    title: 'Classic Beauty\nRedefined',
    description: 'Explore our latest arrivals featuring sustainable materials, rich textures, and breathtaking craftsmanship.',
  }
];

const HeroSlider = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 pt-15">
      <div className="relative w-full h-[350px] sm:h-[550px] md:h-[420px] lg:h-[600px] rounded-3xl sm:rounded-[1rem] overflow-hidden shadow-md bg-center
      bg-cover">
        <Swiper
          modules={[Navigation, Pagination, EffectFade, Autoplay]}
          effect="fade"
          speed={1200}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          navigation={{
            prevEl: '.swiper-button-prev-custom',
            nextEl: '.swiper-button-next-custom',
          }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination-custom',
            bulletClass: 'swiper-custom-bullet',
            bulletActiveClass: 'swiper-custom-bullet-active',
          }}
          className="w-full h-full bg-[#f8f7f5]"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-full flex items-center">

                {/* Background Image */}
                <div
                  className="bg-zoom-img absolute inset-0 w-full h-full md:bg-contain lg:bg-cover bg-[position:10%_center] lg:bg-center bg-no-repeat bg-cover"
                  style={{ backgroundImage: `url(${slide.image})` }}
                ></div>

                {/* Subtle Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/50 to-transparent md:hidden z-0"></div>
                <div className="hidden md:block absolute inset-0 bg-gradient-to-l from-white/60 via-white/20 to-transparent z-0"></div>

                {/* Content Overlay */}
                <div className="relative z-10 w-full h-full flex items-end pb-12 sm:pb-16 md:pb-0 md:items-center max-w-7xl mx-auto px-6 sm:px-10 md:px-20">
                  <div className="slide-content w-full md:w-1/2 md:ml-auto flex flex-col justify-center items-start md:pl-10 text-left">

                    {/* Subtitle */}
                    <span className="text-[10px] sm:text-xs md:text-xs lg:text-base font-bold text-[#fdb038] tracking-[0.2em] mb-2 sm:mb-3 md:mb-2 lg:mb-4 uppercase">
                      {slide.subtitle}
                    </span>

                    {/* Title */}
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-2 sm:mb-3 md:mb-3 lg:mb-6 whitespace-pre-line tracking-tight">
                      {slide.title}
                    </h1>

                    {/* Description */}
                    <p className="text-gray-700 md:text-gray-600 max-w-[250px] sm:max-w-sm md:max-w-md mb-4 sm:mb-6 md:mb-5 lg:mb-8 text-xs sm:text-sm md:text-xs lg:text-base leading-relaxed font-medium md:font-normal">
                      {slide.description}
                    </p>

                    {/* Button */}
                    <div>
                      <Link to="/shop" className="inline-block bg-gray-900 hover:bg-black text-white text-xs sm:text-sm lg:text-base font-semibold py-2 sm:py-2.5 md:py-2 lg:py-4 px-6 sm:px-8 md:px-6 lg:px-10 rounded-full transition-transform duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
                        Explore Collection
                      </Link>
                    </div>

                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Custom Navigation - Hidden on mobile, beautiful on desktop */}
          <div className="hidden md:flex swiper-button-prev-custom absolute top-1/2 left-8 lg:left-12 -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] cursor-pointer hover:bg-white hover:scale-110 transition-all duration-300">
            <FiArrowLeft className="text-gray-900" size={24} />
          </div>
          <div className="hidden md:flex swiper-button-next-custom absolute top-1/2 right-8 lg:right-12 -translate-y-1/2 z-20 w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] cursor-pointer hover:bg-white hover:scale-110 transition-all duration-300">
            <FiArrowRight className="text-gray-900" size={24} />
          </div>

          {/* Custom Pagination */}
          <div className="swiper-pagination-custom absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3"></div>
        </Swiper>

        {/* Inline styles for custom pagination bullets */}
        <style>{`
          /* Image Zoom */
          .bg-zoom-img {
            transform: scale(1);
            transition: transform 6s ease-out;
          }
          .swiper-slide-active .bg-zoom-img {
            transform: scale(1.05);
          }

          /* Content Animations */
          .slide-content > * {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .swiper-slide-active .slide-content > span {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.3s;
          }
          .swiper-slide-active .slide-content > h1 {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.5s;
          }
          .swiper-slide-active .slide-content > p {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.7s;
          }
          .swiper-slide-active .slide-content > div {
            opacity: 1;
            transform: translateY(0);
            transition-delay: 0.9s;
          }

          /* Pagination */
          .swiper-custom-bullet {
            width: 8px;
            height: 8px;
            background: rgba(0,0,0,0.2);
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
          }
          .swiper-custom-bullet::after {
            content: '';
            position: absolute;
            inset: -4px;
            border-radius: 50%;
            border: 1px solid transparent;
            transition: all 0.4s ease;
          }
          .swiper-custom-bullet-active {
            background: #111827;
            transform: scale(1.2);
          }
          .swiper-custom-bullet-active::after {
            border-color: #111827;
            transform: scale(1.5);
          }
        `}</style>
      </div>
    </div>
  );
};

export default HeroSlider;
