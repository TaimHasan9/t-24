const BestSelling = () => {
  return (
    <section className="py-16 bg-color-2">
      <div className="container mx-auto px-3">
        <h2 className="text-3xl font-bold text-center heading-font mb-12" data-aos="fade-up">Our Best Selling Products</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Product 1 */}
          <div className="bg-gray-50 rounded-lg p-6 product-card" data-aos="fade-up">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg">Modern Sofa</h3>
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded">New</span>
            </div>
            <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80" 
                 alt="Modern Sofa" className="w-full h-48 object-cover rounded-lg mb-4" />
            <button className="w-full bg-gray-600 hover:bg-amber-700 text-white py-2 rounded-lg transition transform hover:-translate-y-1">
              Add to Cart
            </button>
          </div>
          
          {/* Product 2 */}
          <div className="bg-gray-50 rounded-lg p-6 product-card" data-aos="fade-up" data-aos-delay="100">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg">Elegant Chair</h3>
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded">Hot</span>
            </div>
            <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80" 
                 alt="Elegant Chair" className="w-full h-48 object-cover rounded-lg mb-4" />
            <button className="w-full bg-gray-600 hover:bg-amber-700 text-white py-2 rounded-lg transition transform hover:-translate-y-1">
              Add to Cart
            </button>
          </div>
          
          {/* Product 3 */}
          <div className="bg-gray-50 rounded-lg p-6 product-card" data-aos="fade-up" data-aos-delay="200">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg">Wooden Table</h3>
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded">Best</span>
            </div>
            <img src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=600&q=80" 
                 alt="Wooden Table" className="w-full h-48 object-cover rounded-lg mb-4" />
            <button className="w-full bg-gray-600 hover:bg-amber-700 text-white py-2 rounded-lg transition transform hover:-translate-y-1">
              Add to Cart
            </button>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-gray-800 text-white font-semibold py-3 px-8 rounded-lg hover:bg-gray-900 transition transform hover:-translate-y-1">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSelling;