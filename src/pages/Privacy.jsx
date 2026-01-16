import { FiShield, FiLock, FiEye, FiFileText, FiUserCheck, FiDatabase, FiMail, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import himachalBg from '../assets/images/destinations/Himachalpardesh.jpg';

const Privacy = () => {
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
                    <p className="text-white font-black uppercase tracking-[0.5em] text-[10px] mb-8">Data Protection</p>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter italic mb-8">Privacy <span className="text-white">Policy.</span></h1>
                    <p className="text-gray-400 font-bold text-lg max-w-2xl mx-auto italic">Your privacy and data security are our top priorities.</p>
                </div>
            </section>

            {/* Content Section */}
            <div className="max-w-5xl mx-auto px-4 py-16">
                <div className="space-y-6">
                    {/* Introduction */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-primary/10 p-3 rounded-lg">
                                <FiShield className="text-2xl text-primary" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Our Commitment to Privacy</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            At <span className="font-semibold text-primary">Inventrip</span>, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our travel services, website, or mobile applications. By using our services, you agree to the collection and use of information in accordance with this policy.
                        </p>
                    </section>

                    {/* Information We Collect */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-50 p-3 rounded-lg">
                                <FiDatabase className="text-2xl text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Information We Collect</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            We collect information that you provide directly to us when booking travel services or using our platform:
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Personal Information:</strong> Name, email address, phone number, postal address, date of birth, and gender.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Travel Information:</strong> Passport details, travel preferences, special requirements, and emergency contact information.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Payment Information:</strong> Credit/debit card details, billing address, and transaction history (processed through secure payment gateways).</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Technical Data:</strong> IP address, browser type, device information, and usage data collected through cookies and similar technologies.</span>
                            </li>
                        </ul>
                    </section>

                    {/* How We Use Your Information */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-green-50 p-3 rounded-lg">
                                <FiCheckCircle className="text-2xl text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">How We Use Your Information</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            We use the information we collect for the following purposes:
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>To process and confirm your travel bookings, including hotels, transportation, and tour packages.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>To communicate with you about your bookings, send confirmations, updates, and important travel information.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>To provide customer support and respond to your inquiries and requests.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>To personalize your experience and provide tailored travel recommendations.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>To send promotional offers, newsletters, and marketing communications (you can opt-out at any time).</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span>To improve our services, website functionality, and user experience through analytics.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Data Security */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-purple-50 p-3 rounded-lg">
                                <FiLock className="text-2xl text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Data Security</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. All payment transactions are processed through secure, PCI-DSS compliant payment gateways. We use SSL/TLS encryption to protect data transmitted between your device and our servers. However, please note that no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    {/* Information Sharing */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-orange-50 p-3 rounded-lg">
                                <FiUserCheck className="text-2xl text-orange-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Information Sharing and Disclosure</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            We may share your information with third parties in the following circumstances:
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Service Providers:</strong> Hotels, airlines, bus operators, taxi services, and other travel service providers necessary to fulfill your bookings.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Payment Processors:</strong> Secure third-party payment gateways to process your transactions.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Legal Requirements:</strong> When required by law, court order, or government regulations.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition.</span>
                            </li>
                        </ul>
                        <p className="text-gray-700 leading-relaxed mt-4 bg-blue-50 p-3 rounded-lg border-l-4 border-primary">
                            <strong>Note:</strong> We do not sell, rent, or trade your personal information to third parties for their marketing purposes.
                        </p>
                    </section>

                    {/* Cookies and Tracking */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-red-50 p-3 rounded-lg">
                                <FiEye className="text-2xl text-red-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Cookies and Tracking Technologies</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand user preferences. Cookies are small data files stored on your device. You can control cookie settings through your browser preferences, but disabling cookies may affect the functionality of our website. We use both session cookies (which expire when you close your browser) and persistent cookies (which remain on your device for a set period).
                        </p>
                    </section>

                    {/* Your Rights */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-indigo-50 p-3 rounded-lg">
                                <FiFileText className="text-2xl text-indigo-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Your Privacy Rights</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            You have the following rights regarding your personal information:
                        </p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Access:</strong> Request a copy of the personal information we hold about you.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Correction:</strong> Request correction of inaccurate or incomplete information.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Deletion:</strong> Request deletion of your personal information, subject to legal obligations.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time.</span>
                            </li>
                            <li className="flex items-start gap-3 bg-gray-50 p-3 rounded-lg">
                                <span className="font-semibold text-primary min-w-fit">•</span>
                                <span><strong>Data Portability:</strong> Request transfer of your data to another service provider where technically feasible.</span>
                            </li>
                        </ul>
                    </section>

                    {/* Contact Information */}
                    <section className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-teal-50 p-3 rounded-lg">
                                <FiMail className="text-2xl text-teal-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Contact Us</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your personal information, please contact us:
                        </p>
                        <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-gray-700">
                            <p><strong>Email:</strong> info@inventrip.in</p>
                            <p><strong>Phone:</strong> +91 78329 11551</p>
                            <p><strong>Address:</strong> Village Bainla, Near Kholgali, Theog, Himachal-Pradesh (171201)</p>
                        </div>
                    </section>

                    {/* Policy Updates */}
                    <section className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl shadow-md p-8 border-l-4 border-amber-500">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-amber-100 p-3 rounded-lg">
                                <FiAlertCircle className="text-2xl text-amber-700" />
                            </div>
                            <h2 className="text-2xl font-bold text-navy">Changes to This Privacy Policy</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the updated policy on our website with a revised "Last Updated" date. We encourage you to review this policy periodically to stay informed about how we protect your information.
                        </p>
                    </section>

                    {/* Footer Note */}
                    <div className="bg-navy text-white rounded-xl p-6 text-center">
                        <p className="text-sm mb-2">
                            <strong>Last Updated:</strong> January 15, 2026
                        </p>
                        <p className="text-xs text-gray-300">
                            By using Inventrip's services, you acknowledge that you have read and understood this Privacy Policy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
