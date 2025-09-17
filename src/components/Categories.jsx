const Categories = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center heading-font mb-12" data-aos="fade-up">Shop By Category</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="catr-bg rounded-lg shadow-md p-6 text-center product-card" data-aos="flip-left">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <i className="fas fa-star text-blue-600 text-xl"></i>
            </div>
            <h3 className="font-semibold">Highlights</h3>
          </div>
          
          <div className="catr-1-bg rounded-lg shadow-md p-6 text-center product-card" data-aos="flip-left" data-aos-delay="100">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <i className="fas fa-tint text-green-600 text-xl"></i>
            </div>
            <h3 className="font-semibold">Fresh Water</h3>
          </div>
          
          <div className="catr-2-bg rounded-lg shadow-md p-6 text-center product-card" data-aos="flip-left" data-aos-delay="200">
            <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center">
              <i className="fas fa-utensils text-amber-600 text-xl"></i>
            </div>
            <h3 className="font-semibold">Dining Gear</h3>
          </div>
          
          <div className="catr-3-bg rounded-lg shadow-md p-6 text-center product-card" data-aos="flip-left" data-aos-delay="300">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <i className="fas fa-recycle text-purple-600 text-xl"></i>
            </div>
            <h3 className="font-semibold">Other Uses</h3>
          </div>
        </div>
        
        <div className="mt-12 catr-4-bg rounded-lg shadow-md p-6" data-aos="fade-up">
          <h3 className="text-xl font-bold mb-4 flex items-center">
            <i className="fas fa-gift text-red-500 mr-2"></i> Special Offers
          </h3>
          <div className="flex items-center mb-4">
            <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
            <p className="text-sm md:text-base">Available from product-based products provided by our partners</p>
          </div>
          <button className="text-amber-600 font-semibold flex items-center">
            View All Offers <i className="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Categories;