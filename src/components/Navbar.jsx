import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <nav className={`navbar fixed top-0 w-full z-50 ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <div className="text-2xl font-bold heading-font text-white">PerfectSpace</div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-white hover:text-amber-100 transition">Home</a>
              <a href="#" className="text-white hover:text-amber-100 transition">Products</a>
              <a href="#" className="text-white hover:text-amber-100 transition">Collections</a>
              <a href="#" className="text-white hover:text-amber-100 transition">About</a>
              <a href="#" className="text-white hover:text-amber-100 transition">Contact</a>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-white hover:text-amber-100 transition"><i className="fas fa-search text-xl"></i></button>
              <button className="text-white hover:text-amber-100 transition"><i className="fas fa-user text-xl"></i></button>
              <button className="text-white hover:text-amber-100 transition relative">
                <i className="fas fa-shopping-cart text-xl"></i>
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
              </button>
              <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
                <i className="fas fa-bars text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMobileMenu}></div>
      <div className={`mobile-menu fixed top-0 left-0 h-full w-64 bg-amber-600 shadow-lg z-50 p-6 ${isMenuOpen ? 'active' : ''}`}>
        <div className="flex justify-between items-center mb-8">
          <div className="text-xl font-bold heading-font text-white">PerfectSpace</div>
          <button className="text-white" onClick={closeMobileMenu}>
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <div className="flex flex-col space-y-6">
          <a href="#" className="text-white hover:text-amber-100 transition text-lg">Home</a>
          <a href="#" className="text-white hover:text-amber-100 transition text-lg">Products</a>
          <a href="#" className="text-white hover:text-amber-100 transition text-lg">Collections</a>
          <a href="#" className="text-white hover:text-amber-100 transition text-lg">About</a>
          <a href="#" className="text-white hover:text-amber-100 transition text-lg">Contact</a>
        </div>
        <div className="mt-8 pt-8 border-t border-amber-500">
          <div className="flex space-x-4">
            <a href="#" className="text-white hover:text-amber-100 transition"><i className="fab fa-facebook-f text-xl"></i></a>
            <a href="#" className="text-white hover:text-amber-100 transition"><i className="fab fa-instagram text-xl"></i></a>
            <a href="#" className="text-white hover:text-amber-100 transition"><i className="fab fa-twitter text-xl"></i></a>
            <a href="#" className="text-white hover:text-amber-100 transition"><i className="fab fa-pinterest-p text-xl"></i></a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;