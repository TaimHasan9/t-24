import { useState, useEffect } from 'react';

const SuperSale = () => {
  const [days, setDays] = useState('05');
  const [hours, setHours] = useState('14');
  const [minutes, setMinutes] = useState('20');
  const [seconds, setSeconds] = useState('30');

  useEffect(() => {
    const countDownDate = new Date();
    countDownDate.setDate(countDownDate.getDate() + 5);
    countDownDate.setHours(14, 20, 30, 0);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setDays(days.toString().padStart(2, '0'));
      setHours(hours.toString().padStart(2, '0'));
      setMinutes(minutes.toString().padStart(2, '0'));
      setSeconds(seconds.toString().padStart(2, '0'));

      if (distance < 0) {
        clearInterval(interval);
        setDays('00');
        setHours('00');
        setMinutes('00');
        setSeconds('00');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="sale-bg py-16 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold heading-font mb-2" data-aos="fade-down">Super Sale!</h2>
        <p className="text-lg mb-8">Hurry up! Limited time offer</p>
        
        <div className="flex justify-center space-x-2 md:space-x-4 mb-8" data-aos="zoom-in">
          <div className="countdown-box rounded-lg p-3 md:p-4 w-16 md:w-20">
            <div className="text-2xl md:text-3xl font-bold">{days}</div>
            <div className="text-xs md:text-sm">Days</div>
          </div>
          <div className="countdown-box rounded-lg p-3 md:p-4 w-16 md:w-20">
            <div className="text-2xl md:text-3xl font-bold">{hours}</div>
            <div className="text-xs md:text-sm">Hours</div>
          </div>
          <div className="countdown-box rounded-lg p-3 md:p-4 w-16 md:w-20">
            <div className="text-2xl md:text-3xl font-bold">{minutes}</div>
            <div className="text-xs md:text-sm">Mins</div>
          </div>
          <div className="countdown-box rounded-lg p-3 md:p-4 w-16 md:w-20">
            <div className="text-2xl md:text-3xl font-bold">{seconds}</div>
            <div className="text-xs md:text-sm">Secs</div>
          </div>
        </div>
        
        <h3 className="text-2xl font-bold mb-4" data-aos="fade-up">Total Sales: <span className="gradient-text">$39.0M</span></h3>
        <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
          Shop the Sale
        </button>
      </div>
    </section>
  );
};

export default SuperSale;