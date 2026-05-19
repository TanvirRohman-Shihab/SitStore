import './index.css';
import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import SingleProduct from './pages/SingleProduct';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Navbar ──────────────────────────────── */}
      <Navbar />

      <CartDrawer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<SingleProduct />} />
      </Routes>

      {/* ── Footer ──────────────────────────────── */}
      <Footer />
    </div>
  );
}

export default App;
