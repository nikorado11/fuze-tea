import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Flavors', path: '/products' },
    { name: 'Our Story', path: '/about' },
    { name: 'Campaign', path: '/campaign' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 z-50">
            <div className="w-10 h-10 rounded-full bg-gradient-fuze flex items-center justify-center text-white font-display font-bold text-xl">
              F
            </div>
            <span className={`font-display font-bold text-2xl tracking-tight ${scrolled ? 'text-fuze-dark' : 'text-fuze-dark'}`}>
              Fuze Tea
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-semibold text-fuze-dark hover:text-fuze-green transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/locator"
              className="flex items-center gap-2 text-sm font-semibold text-fuze-dark hover:text-fuze-green transition-colors"
            >
              <MapPin size={18} />
              <span>Find Us</span>
            </Link>
            <Link
              to="/products"
              className="bg-fuze-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-fuze-green transition-colors shadow-md hover:shadow-lg"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden z-50 p-2 text-fuze-dark"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 md:hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-3 py-4 text-base font-semibold text-fuze-dark hover:bg-gray-50 rounded-lg"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-gray-100 flex flex-col gap-3">
                <Link
                  to="/locator"
                  className="flex items-center justify-center gap-2 px-3 py-3 text-base font-semibold text-fuze-dark bg-gray-50 rounded-lg"
                >
                  <MapPin size={20} />
                  <span>Find Near You</span>
                </Link>
                <Link
                  to="/products"
                  className="flex items-center justify-center px-3 py-3 text-base font-semibold text-white bg-fuze-green rounded-lg"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
