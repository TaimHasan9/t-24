const SpecialEdition = () => {
  return (
    <section className="py-16 bg-color-2">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold heading-font mb-6" data-aos="fade-up">Special Edition</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            Explore our curated collection of classic and contemporary pieces designed to create luxury and functional living spaces.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2" data-aos="fade-right">
            <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80" 
                 alt="Luxury Furniture" className="rounded-lg shadow-xl w-full" />
          </div>
          
          <div className="md:w-1/2" data-aos="fade-left" data-aos-delay="300">
            <h3 className="text-2xl font-bold mb-4">Shop Our Exclusive Collection</h3>
            <p className="text-gray-600 mb-6">
              Discover unique pieces that blend timeless design with modern functionality. Each item is carefully selected to help you create the perfect living space.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-gray-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition transform hover:-translate-y-1">
                Shop Now <i className="fas fa-arrow-right ml-2"></i>
              </button>
              <a href="#" className="text-amber-600 font-semibold flex items-center">
                <i className="fab fa-instagram text-xl mr-2"></i> Follow on Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialEdition;