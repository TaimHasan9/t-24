const Hero = () => {
  return (
    <section className="hero-bg text-white pt-32 pb-20 md:pt-40 md:pb-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="heading-font text-4xl md:text-6xl font-bold mb-6 animate-float" data-aos="fade-down">
          Discover Your Perfect Space
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
          Transform your home with our exquisite collection of furniture and decor
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mt-16">
          <div className="bg-white bg-opacity-10 p-4 md:p-6 rounded-lg backdrop-filter backdrop-blur-sm" data-aos="fade-up" data-aos-delay="300">
            <i className="fas fa-shopping-bag text-2xl md:text-3xl mb-4"></i>
            <h3 className="font-semibold text-sm md:text-base">Easy Shopping</h3>
          </div>
          <div className="bg-white bg-opacity-10 p-4 md:p-6 rounded-lg backdrop-filter backdrop-blur-sm" data-aos="fade-up" data-aos-delay="400">
            <i className="fas fa-truck text-2xl md:text-3xl mb-4"></i>
            <h3 className="font-semibold text-sm md:text-base">Free Shipping</h3>
          </div>
          <div className="bg-white bg-opacity-10 p-4 md:p-6 rounded-lg backdrop-filter backdrop-blur-sm" data-aos="fade-up" data-aos-delay="500">
            <i className="fas fa-headset text-2xl md:text-3xl mb-4"></i>
            <h3 className="font-semibold text-sm md:text-base">24/7 Support</h3>
          </div>
          <div className="bg-white bg-opacity-10 p-4 md:p-6 rounded-lg backdrop-filter backdrop-blur-sm" data-aos="fade-up" data-aos-delay="600">
            <i className="fas fa-money-bill-wave text-2xl md:text-3xl mb-4"></i>
            <h3 className="font-semibold text-sm md:text-base">Money Back</h3>
          </div>
        </div>

        <div className="mt-12">
          <button className="bg-gray-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition transform hover:-translate-y-1">
            Shop Now <i className="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;