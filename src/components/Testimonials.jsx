const Testimonials = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center heading-font mb-12" data-aos="fade-up">
          What Our Clients Say
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-white rounded-lg p-6 shadow-md testimonial-card" data-aos="flip-left">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-blue-600 font-bold">JS</span>
              </div>
              <div>
                <h4 className="font-semibold">John Smith</h4>
                <div className="flex text-yellow-400">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
            </div>
            <p className="text-gray-600">"The furniture I bought completely transformed my living room. The quality is exceptional!"</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md testimonial-card" data-aos="flip-left" data-aos-delay="100">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-green-600 font-bold">ED</span>
              </div>
              <div>
                <h4 className="font-semibold">Emily Davis</h4>
                <div className="flex text-yellow-400">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                </div>
              </div>
            </div>
            <p className="text-gray-600">"Delivery was fast and the customer service was incredibly helpful. Will shop here again!"</p>
          </div>
          
          <div className="bg-white rounded-lg p-6 shadow-md testimonial-card" data-aos="flip-left" data-aos-delay="200">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                <span className="text-purple-600 font-bold">MJ</span>
              </div>
              <div>
                <h4 className="font-semibold">Michael Johnson</h4>
                <div className="flex text-yellow-400">
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i><i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
              </div>
            </div>
            <p className="text-gray-600">"The attention to detail in their furniture is remarkable. It's exactly as shown on the website."</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;