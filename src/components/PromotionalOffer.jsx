const PromotionalOffer = () => {
  return (
    <section className="offer-bg py-16 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6" data-aos="zoom-in">30% OFF</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto" data-aos="fade-up">
          On all living room furniture this month. Don't miss out on this amazing deal!
        </p>
        <button className="bg-white text-purple-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
          Claim Offer Now
        </button>
      </div>
    </section>
  );
};

export default PromotionalOffer;