import { FiFileText, FiDollarSign, FiXCircle, FiRefreshCw, FiCalendar, FiAlertCircle, FiEdit3, FiShield } from 'react-icons/fi';
import himachalBg from '../assets/images/destinations/Himachalpardesh.jpg';

const Terms = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative py-24 text-white text-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src={himachalBg}
                        alt="Himachal Pradesh"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gray-950/80"></div>
                </div>

                {/* Content */}
                <div className="relative max-w-4xl mx-auto px-4 z-10">
                    <p className="text-white font-black uppercase tracking-[0.5em] text-[10px] mb-8">Legal Framework</p>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter italic mb-8">Terms & <span className="text-white">Conditions.</span></h1>
                    <p className="text-gray-400 font-bold text-lg max-w-2xl mx-auto italic">Please read our terms and conditions carefully before booking your tour.</p>
                </div>
            </section>

            {/* Content Section */}
            <div className="max-w-5xl mx-auto px-4 py-16">
                <div className="space-y-6">
                    {/* Payment Terms */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <FiDollarSign className="text-2xl text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Payment Terms</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            To confirm your booking with <span className="font-semibold text-primary">Inventrip</span>, a 20% advance payment is required at the time of reservation. Once the hotel confirmation voucher is shared, an additional 30% payment must be completed. The remaining 50% balance can be conveniently paid upon arrival at your destination. Please note that all airfare and train tickets must be paid in full at the time of booking, as per airline and railway policies.
                        </p>
                    </section>

                    {/* Cancellation Policy */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-red-50 p-3 rounded-lg">
                                <FiXCircle className="text-2xl text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Cancellation Policy</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            We understand that travel plans may change, which is why we follow a clear and transparent cancellation policy:
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>Once a booking is confirmed, a <strong>25% cancellation charge</strong> will apply.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>Cancellations made at least <strong>7 days prior</strong> to the travel date will incur a <strong>30% fee</strong>.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>If the tour is cancelled up to <strong>4 days before</strong> departure, a <strong>70% cancellation charge</strong> will be applicable.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>Cancellations made within <strong>2 days</strong> of departure will be subject to a <strong>100% charge</strong>.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-blue-50 p-3 rounded-lg border-l-4 border-primary">
                                <span className="font-semibold text-primary min-w-fit">ℹ</span>
                                <span>Refunds for train and flight tickets will be processed according to the respective airline or Indian Railway rules.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Refund Policy */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-green-50 p-3 rounded-lg">
                                <FiRefreshCw className="text-2xl text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Refund Policy</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            Our terms and conditions are designed to provide a smooth and transparent travel experience. All hotel bookings are subject to availability, and additional charges may apply for upgraded room categories. Prices are non-commissionable and may change without prior notice. Any refunds or cancellations will be processed strictly according to the respective hotel, service provider, or company policies, along with applicable government taxes. Please note that refunds will not be applicable for circumstances beyond our control, such as adverse weather conditions, natural events, or political disruptions.
                        </p>
                    </section>

                    {/* Reservation Policy */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-purple-50 p-3 rounded-lg">
                                <FiCalendar className="text-2xl text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Reservation Policy</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            All hotel rooms, train seats, and air tickets are confirmed strictly based on availability at the time of booking. A reservation is considered fully confirmed only after 100% payment is received before the start of the trip. This ensures smooth coordination and guaranteed services throughout your journey.
                        </p>
                    </section>

                    {/* Terms & Conditions */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-50 p-3 rounded-lg">
                                <FiFileText className="text-2xl text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Terms & Conditions</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            All hotel accommodations, train reservations, and flight tickets are subject to availability at the time of booking. A tour booking is considered confirmed only after full payment is received prior to the start of the trip. This helps us ensure smooth arrangements and confirmed services for your journey.
                        </p>
                    </section>

                    {/* Changes to Holiday Plans */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-orange-50 p-3 rounded-lg">
                                <FiEdit3 className="text-2xl text-orange-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Changes to Holiday Plans</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            We understand that travel plans may change and will make every effort to accommodate your requests. However, changes are subject to availability and may not always be possible. All modification requests must be shared in writing, and any additional charges resulting from the changes will be borne by the traveler.
                        </p>
                    </section>

                    {/* Disclaimer */}
                    <section className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl shadow-md p-8 border-l-4 border-amber-500">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-amber-100 p-3 rounded-lg">
                                <FiAlertCircle className="text-2xl text-amber-700" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Disclaimer</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            <span className="font-semibold text-primary">Inventrip</span> reserves the right to alter or cancel travel arrangements due to unforeseen circumstances such as weather conditions, natural events, or other factors beyond our control. In such situations, we will do our best to offer suitable alternatives or reschedule the trip, along with applicable refund options for your convenience.
                        </p>
                    </section>

                    {/* Footer Note */}
                    <div className="bg-navy text-white rounded-xl p-6 text-center">
                        <p className="text-sm">
                            For any queries or clarifications regarding our terms and conditions, please feel free to contact us. We're here to help make your journey memorable and hassle-free.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Terms;
