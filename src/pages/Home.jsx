import HeroSlider from '../components/HeroSlider';
import FeaturedSection from '../components/FeaturedSection';
import NewArrivals from '../components/NewArrivals';
import Categories from '../components/Categories';
import Features from '../components/Features';
import InstagramShop from '../components/InstagramShop';

const Home = () => {
  return (
    <>
      <HeroSlider />
      <FeaturedSection />
      <Categories />
      <NewArrivals />
      <Features />
      <InstagramShop />
    </>
  );
};

export default Home;
