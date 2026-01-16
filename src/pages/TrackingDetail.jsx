import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { tracking } from '../data/tracking';
import {
    FiArrowLeft, FiCheck, FiX, FiMapPin, FiCalendar, FiStar,
    FiPhone, FiMail, FiClock, FiUsers, FiShield, FiTruck, FiHome,
    FiImage, FiZap, FiChevronRight, FiSend
} from 'react-icons/fi';

const TrackingDetail = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState('itinerary');

    // Find the trek by slug from all trek data
    const trek = tracking.find(t => t.slug === slug);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const handleImageError = (e) => {
        e.target.src = "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800";
    };

    if (!trek) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center space-y-6">
                    <div className="text-6xl text-gray-300">🏔️</div>
                    <h2 className="text-2xl font-bold text-gray-900">Trek Not Found</h2>
                    <p className="text-gray-500">The trekking package you're looking for doesn't exist.</p>
                    <Link to="/tracking" className="inline-block bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition">
                        Back to Tracking
                    </Link>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'itinerary', label: 'Itinerary' },
        { id: 'inclusions', label: 'Inclusions' },
        { id: 'exclusions', label: 'Exclusions' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20 font-poppins">
            {/* HERO BANNER SECTION (Matches screenshot 2) */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={trek.image}
                        alt={trek.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/[0.46]"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 w-full text-center sm:text-left">
                    {/* Breadcrumbs */}
                    <div className="flex flex-wrap items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-widest mb-4">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link to="/tracking" className="hover:text-white transition-colors">Tracking</Link>
                        <span>/</span>
                        <span className="text-primary">{trek.title}</span>
                    </div>

                    <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">
                        {trek.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                            <FiClock className="text-primary" />
                            <span className="text-white text-xs font-bold uppercase tracking-widest">{trek.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                            <FiMapPin className="text-primary" />
                            <span className="text-white text-xs font-bold uppercase tracking-widest">Himachal Pradesh</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* MAIN CONTENT WRAPPER */}
            <div className="max-w-7xl mx-auto px-4 lg:px-8 -mt-24 relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* LEFT COLUMN: Gallery & Details */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* FLOATING GALLERY CARD */}
                        <div className="bg-white rounded-[2.5rem] p-6 shadow-2xl shadow-gray-200/50 border border-gray-100">
                            <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden bg-gray-100 group">
                                <img
                                    src={trek.images?.[selectedImage] || trek.image}
                                    alt={trek.title}
                                    onError={handleImageError}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute bottom-6 right-6">
                                    <button className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-xl flex items-center gap-2 shadow-xl hover:bg-white transition-all transform hover:-translate-y-1">
                                        <FiImage className="text-primary" />
                                        <span className="text-xs font-black uppercase tracking-widest text-gray-900">View Gallery</span>
                                    </button>
                                </div>
                            </div>

                            {/* Thumbnails */}
                            {trek.images && trek.images.length > 1 && (
                                <div className="grid grid-cols-4 md:grid-cols-6 gap-3 mt-6">
                                    {trek.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImage(idx)}
                                            className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-primary shadow-lg scale-105' : 'border-transparent hover:border-gray-200 opacity-70 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={img} alt={`${trek.title} ${idx + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* QUICK INFO BAR */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-xl"><FiCalendar /></div>
                                <div><p className="text-[10px] text-gray-400 font-bold uppercase">Duration</p><p className="font-bold text-sm tracking-tight">{trek.duration}</p></div>
                            </div>
                            <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-xl"><FiStar /></div>
                                <div><p className="text-[10px] text-gray-400 font-bold uppercase">Rating</p><p className="font-bold text-sm tracking-tight">{trek.rating} (5.0)</p></div>
                            </div>
                            <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 text-xl"><FiHome /></div>
                                <div><p className="text-[10px] text-gray-400 font-bold uppercase">Stay</p><p className="font-bold text-sm tracking-tight">Camps/Home</p></div>
                            </div>
                            <div className="bg-white p-6 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 text-xl"><FiShield /></div>
                                <div><p className="text-[10px] text-gray-400 font-bold uppercase">Meals</p><p className="font-bold text-sm tracking-tight">Inclusive</p></div>
                            </div>
                        </div>

                        {/* TABS NAVIGATION */}
                        <div className="bg-white rounded-3xl p-2 border border-gray-100 flex gap-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex-1 py-4 text-xs font-black uppercase tracking-widest rounded-2xl transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* TAB CONTENT */}
                        <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 min-h-[400px]">
                            {activeTab === 'itinerary' && (
                                <div className="relative border-l-2 border-dashed border-gray-100 ml-6 space-y-16 pl-10 pb-8">
                                    {trek.itinerary.map((day, idx) => (
                                        <div key={idx} className="relative group">
                                            {/* Dot */}
                                            <div className="absolute -left-[51.5px] top-2 w-6 h-6 rounded-full bg-white border-4 border-primary shadow-xl z-10 transition-transform group-hover:scale-125"></div>

                                            <div className="space-y-4">
                                                <div className="flex items-center gap-4">
                                                    <span className="text-primary font-black text-2xl tracking-tighter italic">Day {day.day}</span>
                                                    <h3 className="text-xl font-black text-gray-900 tracking-tight uppercase leading-none">{day.title}</h3>
                                                </div>
                                                <p className="text-gray-600 leading-relaxed font-medium">
                                                    {day.description}
                                                </p>
                                                <div className="flex flex-wrap items-center gap-3 pt-4">
                                                    <span className="bg-gray-50 text-gray-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-100 flex items-center gap-2">
                                                        <FiClock className="text-primary" /> Meals: {day.meals}
                                                    </span>
                                                    {day.altitude && (
                                                        <span className="bg-gray-50 text-gray-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-gray-100 flex items-center gap-2">
                                                            <FiMapPin className="text-primary" /> {day.altitude}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'inclusions' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {trek.inclusions.map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4 bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100/50 group hover:bg-emerald-50 transition-colors">
                                            <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                                <FiCheck strokeWidth={4} />
                                            </div>
                                            <span className="font-bold text-gray-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'exclusions' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {trek.exclusions.map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-4 bg-rose-50/50 p-6 rounded-3xl border border-rose-100/50 group hover:bg-rose-50 transition-colors">
                                            <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                                                <FiX strokeWidth={4} />
                                            </div>
                                            <span className="font-bold text-gray-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Sidebar (Price & Enquiry) */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8 space-y-8">

                            {/* PRICE CARD */}
                            <div className="bg-white rounded-[2.5rem] p-10 border border-gray-100 shadow-2xl shadow-gray-200/50 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <FiZap className="text-primary text-8xl" />
                                </div>

                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4">Starting From</p>
                                <div className="space-y-1 mb-8">
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-bold text-gray-400 line-through">₹24,000</span>
                                        <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest">35% OFF</span>
                                    </div>
                                    <div className="text-4xl font-black text-gray-900 tracking-tighter uppercase leading-none">
                                        Request  <span className="text-primary">Quote</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <a href="tel:7832911551" className="w-full bg-primary text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl shadow-primary/30 hover:bg-navy transition-all transform hover:-translate-y-1">
                                        <FiPhone /> Book Now
                                    </a>
                                    <p className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-widest">*Price depends on group size</p>
                                </div>
                            </div>

                            {/* QUICK ENQUIRY FORM */}
                            <div className="bg-[#0D2137] rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>

                                <div className="relative z-10 space-y-8">
                                    <div>
                                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4 text-center">Travel Expert</p>
                                        <h4 className="text-2xl font-black text-center tracking-tight leading-none">Quick Enquiry</h4>
                                    </div>

                                    <form className="space-y-4">
                                        <div className="space-y-4">
                                            <input type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white/10 focus:border-primary transition-all outline-none" />
                                            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white/10 focus:border-primary transition-all outline-none" />
                                            <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold focus:bg-white/10 focus:border-primary transition-all outline-none" />
                                            <div className="flex gap-4">
                                                <input type="date" className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold focus:bg-white/10 focus:border-primary transition-all outline-none" />
                                                <select className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold focus:bg-white/10 focus:border-primary transition-all outline-none">
                                                    <option className="bg-navy">2 Guests</option>
                                                    <option className="bg-navy">4 Guests</option>
                                                    <option className="bg-navy">8+ Guests</option>
                                                </select>
                                            </div>
                                        </div>

                                        <button className="w-full bg-white text-gray-900 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-primary hover:text-white transition-all transform hover:-translate-y-1 shadow-2xl">
                                            Dispatch Inquiry <FiChevronRight />
                                        </button>
                                    </form>

                                    <div className="flex items-center justify-center gap-4 text-white/30 pt-4 border-t border-white/5">
                                        <FiZap /> <span className="text-[9px] font-black uppercase tracking-widest">Instant Response Guarantee</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SAFETY & SUPPORT FOOTER */}
            <div className="max-w-7xl mx-auto px-4 mt-24">
                <div className="bg-gray-900 rounded-[3rem] p-16 text-center text-white relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/5 group-hover:opacity-10 transition-opacity"></div>
                    <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                        <FiShield className="text-6xl text-primary mx-auto md:mb-4" />
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none uppercase italic">Safety & <span className="text-primary tracking-widest">Support</span></h2>
                        <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-xs">A world dedicated to your security since 2018</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8">
                            <div>
                                <div className="text-3xl font-black mb-1">100%</div>
                                <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Safety Record</div>
                            </div>
                            <div>
                                <div className="text-3xl font-black mb-1">24/7</div>
                                <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Team Support</div>
                            </div>
                            <div>
                                <div className="text-3xl font-black mb-1">5.0★</div>
                                <div className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Safety Rating</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrackingDetail;
