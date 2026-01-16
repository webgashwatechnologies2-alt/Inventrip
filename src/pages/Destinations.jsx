import { Link } from "react-router-dom";
import { destinations } from "../data/destinations";
import { FiArrowRight, FiMapPin, FiZap, FiActivity } from "react-icons/fi";
import imgdestination from "../assets/images/destinations/destinationhero.jpg";

const handleImageError = (e) => {
    e.target.src =
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920";
};

const Destinations = () => {
    const destinationList = Object.values(destinations);

    return (
        <div className="min-h-screen bg-white font-poppins">
            {/* IMMERSIVE HERO HEADER - Matching DestinationHeader Style */}
            <section className="relative h-[60vh] flex items-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src={imgdestination}
                        alt="All Destinations"
                        className="w-full h-full object-cover scale-105"
                        onError={handleImageError}
                    />
                    <div className="absolute inset-0 bg-gray-950/60 backdrop-blur-[1px]"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 w-full">
                    <p className="text-[#39a34a] font-black uppercase tracking-[0.5em] text-[10px] mb-6 flex items-center gap-4">
                        <span className="w-12 h-px bg-[#39a34a]" /> Global Registry
                    </p>
                    <h1 className="text-6xl md:text-6xl font-black text-white tracking-tighter leading-none mb-4">
                        Our <span className="text-[#39a34a]">Destinations</span>
                    </h1>
                    <div className="flex items-center gap-8 text-white/70">
                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                            <FiZap className="text-[#39a34a]" /> {destinationList.length} Unique Regions
                        </div>
                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                            <FiActivity className="text-[#39a34a]" /> Elite Verified
                        </div>
                    </div>
                </div>
            </section>

            {/* DESTINATIONS GRID - Matching Home.jsx Popular Destinations Design */}
            <section className="py-24 max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-gray-900 tracking-tighter uppercase mb-4">Explore by Region</h2>
                    <div className="w-20 h-1.5 bg-[#39a34a] mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-500 max-w-2xl mx-auto font-medium">Discover our handpicked selection of top travel destinations across India.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {destinationList.map((dest) => (
                        <Link
                            key={dest.slug}
                            to={`/destinations/${dest.slug}`}
                            className="group relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl transition-all duration-500"
                        >
                            <img
                                src={dest.image || dest.packages[0]?.image}
                                className="w-full h-full object-cover transition duration-1000 group-hover:scale-110"
                                alt={dest.name}
                                onError={handleImageError}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                <div className="mb-2 flex items-center gap-2">
                                    <div className="w-8 h-0.5 bg-[#39a34a]"></div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[#39a34a]">Region</span>
                                </div>
                                <h3 className="text-3xl font-black mb-4 tracking-tighter">{dest.name}</h3>
                                <div className="h-1 w-16 bg-[#39a34a] mb-6 origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
                                <div className="flex items-center gap-2 text-xs text-white/80 uppercase tracking-widest font-black opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                                    Explore Packages <FiArrowRight className="text-[#39a34a]" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="mb-24 max-w-7xl mx-auto px-4">
                <div className="bg-[#0D2137] rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl text-center">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#39a34a]/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">
                            Ready to start your <span className="text-[#39a34a]">Journey?</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-medium">
                            Connect with our travel experts for personalized itineraries and elite service.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <a
                                href="tel:7832911551"
                                className="bg-[#39a34a] text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white hover:text-[#39a34a] transition-all duration-500"
                            >
                                Call to Book
                            </a>
                            <Link
                                to="/contact"
                                className="bg-white/10 text-white border border-white/20 backdrop-blur-md px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500"
                            >
                                Get a Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Destinations;
