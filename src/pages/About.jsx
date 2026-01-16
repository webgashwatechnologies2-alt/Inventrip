import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiThumbsUp, FiGlobe, FiTarget, FiHeadphones, FiShield, FiZap, FiLayers, FiMapPin } from 'react-icons/fi';
import snowHero from "../assets/images/destinations/aboutbanerimage-tf_i5tan.jpg";
import snowHero2 from "../assets/images/destinations/spitihomesnw.jpg";
import himachalImg from "../assets/images/destinations/himachalneww.jpg";
import logo from "../assets/sliderlogo.png";

const About = () => {
  return (
    <div className="font-poppins text-gray-900 bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={snowHero}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <p className="text-[#39a34a] font-bold uppercase tracking-[0.3em] text-xs mb-4 animate-fade-in-up">
            Discover Our Story
          </p>
          <h1 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight animate-fade-in-up delay-75">
            Where Every <span className="text-[#39a34a] italic">Journey</span> <br />
            Becomes a Story
          </h1>
          <p className="text-gray-200 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-150">
            Inventrip is your one-stop Shimla-based travel platform for all your domestic tour needs — from complete tour packages to individual bus and taxi bookings across India.
          </p>
        </div>
      </section>

      {/* 2. LEGACY SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img
                src={snowHero2}
                alt="Our Legacy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            {/* Excellence Badge */}
            <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center">
              <span className="text-4xl font-black text-[#39a34a]">7+</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center mt-1">
                Years<br />Excellence
              </span>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-[#39a34a] font-bold uppercase tracking-[0.2em] text-[10px]">
                Our Legacy
              </p>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-950 tracking-tight leading-tight">
                Your Trusted <span className="text-[#39a34a] italic">Travel Partner</span> <br />
                Across India
              </h2>
            </div>

            <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
              Inventrip is a premier Shimla-based company providing comprehensive domestic travel solutions, offering carefully curated tour packages, reliable bus bookings, taxi rentals, and comfortable hotel accommodations. Whether you're planning a complete travel experience or simply need dependable transportation, we ensure verified services, seamless coordination, and competitive pricing for a hassle-free journey.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                "Tour Packages",
                "Bus Bookings",
                "Taxi & Cab Services",
                "Customized Expedition"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#39a34a]/10 flex items-center justify-center text-[#39a34a]">
                    <FiCheck className="text-xs" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION */}
      <section className="py-16 bg-white border-y border-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FiThumbsUp />, value: "10K+", label: "Happy Travellers" },
              { icon: <FiGlobe />, value: "50+", label: "Destinations" },
              { icon: <FiZap />, value: "500+", label: "Tour Packages & Routes" },
              { icon: <FiHeadphones />, value: "24/7", label: "Support Available" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 text-center space-y-4 group">
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto text-primary text-2xl group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-gray-950">{stat.value}</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MAGICAL HIMACHAL PROMO */}
      <section className="max-w-7xl mx-auto px-4 my-24">
        <div className="relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl group">
          <img
            src={himachalImg}
            alt="Magical Himachal"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent"></div>

          <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20">
            <div className="flex items-center gap-4 mb-6 animate-fade-in">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full flex items-center gap-3">
                <img src={logo} alt="Logo" className="h-6 w-auto" />
                <span className="text-white font-bold tracking-widest text-[10px] uppercase font-poppins">INVENTRIP | MOUNTAINS</span>
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight font-serif italic">
              Magical Himachal
            </h2>
            <p className="text-gray-300 text-lg max-w-xl mb-10 leading-relaxed">
              Experience the serene valleys and majestic peaks of the Himalayas.
            </p>

            <div className="flex items-center gap-8">
              <Link
                to="/booking"
                className="bg-primary text-white px-10 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-navy transition-all shadow-xl flex items-center gap-3"
              >
                Book Experience <FiArrowRight className="text-lg" />
              </Link>
              <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest">
                <FiMapPin className="text-primary text-lg" />
                <span>Himachal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VALUES SECTION */}
      <section className="py-24 bg-gray-50 rounded-[4rem] mx-4 mb-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <p className="text-[#39a34a] font-bold uppercase tracking-[0.2em] text-[10px] mb-4">
              Our Values
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-950 tracking-tight">
              The Beliefs That Shape <br />
              <span className="text-[#39a34a] italic text-4xl md:text-6xl">Our Journey</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Trust",
                desc: "Transparent pricing for all tour packages and transport bookings with no hidden charges.",
                icon: <FiShield />,
                color: "text-blue-500",
                bg: "bg-blue-50"
              },
              {
                title: "Excellence",
                desc: "Premium quality in every service - from luxury buses to verified hotels and expert guides.",
                icon: <FiTarget />,
                color: "text-amber-500",
                bg: "bg-amber-50"
              },
              {
                title: "Innovation",
                desc: "Easy online booking platform for buses, taxis, treks, flights & complete tour packages.",
                icon: <FiZap />,
                color: "text-red-500",
                bg: "bg-red-50"
              },
              {
                title: "Flexibility",
                desc: "Book complete packages or individual services - customize your trip exactly how you want.",
                icon: <FiLayers />,
                color: "text-[#39a34a]",
                bg: "bg-emerald-50"
              }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 space-y-6">
                <div className={`w-14 h-14 rounded-2xl ${value.bg} ${value.color} flex items-center justify-center text-3xl`}>
                  {value.icon}
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-gray-950 uppercase tracking-widest">{value.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed font-medium">
                    {value.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
