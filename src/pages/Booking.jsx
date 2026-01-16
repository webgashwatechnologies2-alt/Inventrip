import { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiCalendar, FiUsers, FiTruck } from 'react-icons/fi';
import imgbookings from '../assets/images/destinations/uncvr.jpg';

const Booking = () => {
  const location = useLocation();
  const type = location.pathname.split('/')[2] || 'general';

  const [stats, setStats] = useState({
    customers: 0,
    bookings: 0,
    destinations: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setStats(prev => ({
        customers: Math.min(prev.customers + 100, 10500),
        bookings: Math.min(prev.bookings + 5, 520),
        destinations: Math.min(prev.destinations + 1, 58)
      }));
    }, 20);
    return () => clearInterval(timer);
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    travelDate: '',
    travellers: '',
    message: ''
  });

  const icons = {
    cab: <FiTruck />,
    bus: <FiUsers />
  };

  const transportTypes = {
    cab: { label: 'Cab Booking', icon: icons.cab },
    bus: { label: 'Luxury Coaches', icon: icons.bus }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We will get back to you shortly.');
  };

  return (
    <div className="min-h-screen bg-white font-['Poppins',_sans-serif]">
      {/* Split View Header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 h-auto lg:h-[600px]">
        {/* Left Section - Visual Info */}
        <div className="relative overflow-hidden bg-navy group">
          <img
            src={imgbookings}
            alt="Booking info"
            className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent"></div>

          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 text-white">
            <p className="text-secondary font-bold uppercase tracking-[0.2em] text-xs mb-4">
              Seamless Travel Booking
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
              Your Elite Journey <br />
              Starts <span className="italic text-secondary">Here</span>
            </h1>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-secondary">{stats.customers.toLocaleString()}+</div>
                <div className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Satisfied Voyagers</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-secondary">{stats.bookings}+</div>
                <div className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Safe Expeditions</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-secondary">{stats.destinations}</div>
                <div className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Elite Locations</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="bg-gray-50 p-8 md:p-16 lg:p-24 flex items-center">
          <div className="w-full max-w-lg mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-navy mb-2">Reserve Your Experience</h2>
              <p className="text-gray-500 text-sm">Fill in the details and our travel expert will contact you within 2 hours.</p>
            </div>

            {/* Transport Toggle */}
            <div className="flex gap-2 mb-8 p-1 bg-white rounded-xl shadow-sm border border-gray-100">
              {Object.entries(transportTypes).map(([key, value]) => (
                <Link
                  key={key}
                  to={`/booking/${key}`}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${type === key
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-400 hover:text-navy'
                    }`}
                >
                  <span className="text-lg">{value.icon}</span>
                  <span className="hidden sm:inline">{value.label}</span>
                </Link>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl text-navy focus:border-primary outline-none transition"
                    placeholder="Enter Your Name"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl text-navy focus:border-primary outline-none transition"
                    placeholder="Enter Your Phone Number"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-white border border-gray-200 p-4 rounded-xl text-navy focus:border-primary outline-none transition"
                  placeholder="Enter Your Email"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Travel Date</label>
                  <input
                    type="date"
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl text-navy focus:border-primary outline-none transition"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">No. of Travellers</label>
                  <input
                    type="number"
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl text-navy focus:border-primary outline-none transition"
                    placeholder="2"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Message / Requirements</label>
                <textarea
                  className="w-full bg-white border border-gray-200 p-4 rounded-xl text-navy focus:border-primary outline-none transition h-32 resize-none"
                  placeholder="Tell us about your dream trip..."
                ></textarea>
              </div>

              <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs shadow-xl shadow-primary/20 hover:bg-navy transition-all transform hover:-translate-y-1">
                Confirm Your Reservation
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Assistance Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex gap-4 p-6 bg-gray-50 rounded-2xl">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary text-xl flex-shrink-0">
            <FiPhone />
          </div>
          <div>
            <h4 className="font-bold text-navy mb-1 text-sm">24/7 Expert Support</h4>
            <p className="text-gray-500 text-[10px]">Talk to our elite travel consultants anytime.</p>
          </div>
        </div>
        <div className="flex gap-4 p-6 bg-gray-50 rounded-2xl">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary text-xl flex-shrink-0">
            <FiMail />
          </div>
          <div>
            <h4 className="font-bold text-navy mb-1 text-sm">Quick Enquiry</h4>
          </div>
        </div>
        <div className="flex gap-4 p-6 bg-gray-50 rounded-2xl">
          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary text-xl flex-shrink-0">
            <FiMapPin />
          </div>
          <div>
            <h4 className="font-bold text-navy mb-1 text-sm">Elite Coverage</h4>
            <p className="text-gray-500 text-[10px]">Handpicked locations across Asia.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
