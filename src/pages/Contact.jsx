import { useState, useEffect } from "react";
import imgcontact from "../assets/images/destinations/contact.jpg";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiSend,
  FiMessageSquare,
  FiClock,
  FiCheck,
  FiChevronRight,
  FiGlobe,
  FiTarget,
  FiZap,
} from "react-icons/fi";
import {
  AiFillFacebook,
  AiFillInstagram,
  AiFillTwitterSquare,
  AiFillLinkedin,
} from "react-icons/ai";

const handleImageError = (e) => {
  e.target.src =
    "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800"; // Quality contact fallback
};

const Contact = () => {
  const [formStatus, setFormStatus] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("success"), 1500);
  };

  const contactInfo = [
    {
      icon: <FiPhone />,
      title: "Direct Connectivity",
      value: "+91 78329-11551",
      sub: "",
      color: "text-primary",
      bg: "bg-primary/5",
    },
    {
      icon: <FiMail />,
      title: "Electronic Mail",
      value: "info@inventrip.in",
      sub: "",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
    },
    {
      icon: <FiMapPin />,
      title: "Address",
      value: "Village Bainla, Near Kholgali, Theog, Himachal-Pradesh  (171201)",
      sub: "",
      color: "text-rose-600",
      bg: "bg-rose-50",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* HERO SECTION - Cinematic & Bold */}
      <section className="relative h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={imgcontact}
            alt="Contact Hero"
            onError={handleImageError}
            className="w-full h-full object-cover scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/60 to-transparent"></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-primary"></div>
              <p className="text-primary font-black uppercase tracking-[0.4em] text-xs">
                Premium Concierge
              </p>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-8">
              Let's Start Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400 italic">
                Next Chapter.
              </span>
            </h1>
            <p className="text-white/70 text-lg font-medium leading-relaxed max-w-xl">
              We partner with you to transform ideas into meaningful experiences
              that inspire growth, innovation, and long-term success.
            </p>
          </div>
        </div>
      </section>

      {/* QUICK CONTACT STATS */}
      <section className="relative z-10 -mt-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactInfo.map((info, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-navy/5 border border-white hover:border-primary/20 transition-all group flex flex-col items-center text-center"
            >
              <div
                className={`w-16 h-16 ${info.bg} ${info.color} rounded-2xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-500`}
              >
                {info.icon}
              </div>
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-3">
                {info.title}
              </h4>
              <p className="text-2xl font-black text-navy tracking-tight mb-2">
                {info.value}
              </p>
              <p className="text-gray-500 text-xs font-bold">{info.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN CONTENT: FORM & BRAND MESSAGE */}
      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* LEFT SIDE: Content & Social */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl font-black text-navy tracking-tighter leading-none">
                We're here to <br />
                <span className="text-primary">Help You Grow.</span>
              </h2>
              <p className="text-gray-600 text-lg font-medium leading-relaxed">
                Whether you’re envisioning a meticulously crafted Himalayan
                expedition tailored to your pace and interests, indulging in a
                refined luxury boutique stay surrounded by breathtaking
                landscapes, or planning a perfectly coordinated corporate
                retreat, our dedicated team of travel specialists is here to
                guide you throughout the entire journey. From the initial
                consultation and personalized itinerary design to handpicked
                accommodations, seamless logistics, and on-ground support, we
                take care of every detail with precision and care—ensuring your
                experience is effortless, enriching, and truly unforgettable.
              </p>
            </div>

            {/* Social Links */}
            <div className="pt-12 border-t border-gray-200">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-8">
                Follow Our Journey
              </p>
              <div className="flex gap-4">
                {[AiFillFacebook, AiFillInstagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl text-navy shadow-lg hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: PREMIUM FORM */}
          <div className="lg:col-span-7">
            <div className="bg-navy rounded-[3rem] p-8 md:p-14 shadow-3xl relative overflow-hidden">
              {/* Decorative Background Circles */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-400/5 rounded-full -ml-32 -mb-32 blur-3xl"></div>

              <div className="relative z-10">
                <div className="mb-12 flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-black text-white tracking-tight mb-2">
                      Send an Inquiry
                    </h3>
                    <p className="text-white/50 font-bold text-sm">
                      Secure & Direct Communication
                    </p>
                  </div>
                  <div className="hidden md:block w-16 h-16 border border-white/10 rounded-2xl flex items-center justify-center text-primary text-xl">
                    <FiMessageSquare />
                  </div>
                </div>

                {formStatus === "success" ? (
                  <div className="py-20 text-center space-y-6 animate-fade-in">
                    <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center text-5xl mx-auto shadow-sm border border-primary/30">
                      <FiCheck />
                    </div>
                    <h3 className="text-3xl font-black text-white tracking-tight">
                      Message Received!
                    </h3>
                    <p className="text-white/60 font-bold italic">
                      Our lead consultant will contact you within 2 hours.
                    </p>
                    <button
                      onClick={() => setFormStatus(null)}
                      className="text-primary text-xs font-black uppercase tracking-widest hover:underline px-8 py-3 bg-white/5 rounded-full"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">
                          Identity
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl focus:bg-white/10 focus:border-primary transition-all font-bold text-white outline-none placeholder:text-white/20"
                          placeholder="Your Full Name"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">
                          Connectivity
                        </label>
                        <input
                          type="tel"
                          required
                          className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl focus:bg-white/10 focus:border-primary transition-all font-bold text-white outline-none placeholder:text-white/20"
                          placeholder="+91 Phone Number"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">
                        Electronic Mail
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl focus:bg-white/10 focus:border-primary transition-all font-bold text-white outline-none placeholder:text-white/20"
                        placeholder="email@example.com"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">
                        Destination of Interest
                      </label>
                      <select className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl focus:bg-white/10 focus:border-primary transition-all font-bold text-white outline-none appearance-none">
                        <option className="bg-navy">Himachal Pradesh</option>
                        <option className="bg-navy">Ladakh & Spiti</option>
                        <option className="bg-navy">Uttarakhand</option>
                        <option className="bg-navy">Kashmir</option>
                        <option className="bg-navy">
                          International Retreats
                        </option>
                      </select>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">
                        Personal Requirements
                      </label>
                      <textarea
                        rows="4"
                        className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-[2rem] focus:bg-white/10 focus:border-primary transition-all font-bold text-white outline-none placeholder:text-white/20 resize-none"
                        placeholder="Tell us about your dream trip..."
                      ></textarea>
                    </div>

                    <button
                      disabled={formStatus === "sending"}
                      className="w-full py-6 bg-white text-navy text-xs font-black uppercase tracking-[0.3em] rounded-2xl shadow-2xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-4 group"
                    >
                      {formStatus === "sending" ? (
                        "Transmitting..."
                      ) : (
                        <>
                          Dispatch Inquiry
                          <FiChevronRight className="text-lg group-hover:translate-x-2 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS & TRUST STRIP */}
      <section className="bg-white py-20 border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-32 opacity-20 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            <div className="flex items-center gap-4">
              <FiGlobe className="text-4xl" />
              <div className="text-xl font-black tracking-tighter uppercase italic leading-none">
                Global <br /> Standards
              </div>
            </div>
            <div className="flex items-center gap-4">
              <FiTarget className="text-4xl" />
              <div className="text-xl font-black tracking-tighter uppercase italic leading-none">
                Excellence <br /> Driven
              </div>
            </div>
            <div className="flex items-center gap-4">
              <FiZap className="text-4xl" />
              <div className="text-xl font-black tracking-tighter uppercase italic leading-none">
                Instant <br /> Response
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
