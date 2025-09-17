import { useEffect } from 'react';

const Footer = () => {
  useEffect(() => {
    document.getElementById('year').textContent = new Date().getFullYear();
  }, []);

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 heading-font">PerfectSpace</h3>
            <p className="text-sm md:text-base">Creating beautiful spaces with quality furniture since 2011.</p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-white hover:text-amber-300 transition"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-white hover:text-amber-300 transition"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-white hover:text-amber-300 transition"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-white hover:text-amber-300 transition"><i className="fab fa-pinterest-p"></i></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Home</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Products</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Collections</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">About Us</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Shipping Information</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">FAQ</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-300 transition text-sm md:text-base">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <p className="mb-4 text-sm md:text-base">Subscribe to get special offers, free giveaways, and new product alerts.</p>
            <div className="flex">
              <input type="email" placeholder="Your email" aria-label="Email address" className="px-4 py-2 rounded-l-lg w-full text-gray-800 text-sm md:text-base" />
              <button className="bg-gray-600 hover:bg-amber-700 px-4 rounded-r-lg transition">
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-sm md:text-base">&copy; <span id="year"></span> PerfectSpace. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;