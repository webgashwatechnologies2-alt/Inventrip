// Navbar Component
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { FiMenu, FiMail, FiPhone } from 'react-icons/fi';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { tracking } from '../data/tracking';
import destinationIcon from "../assets/images/navbaricon/destinationnw.svg";
import treakingIcon from "../assets/images/navbaricon/destination.svg";
import homeIcon from "../assets/images/navbaricon/home.svg";
import himachalIcon from "../assets/images/navbaricon/himachalicon.svg";
import spitiIcon from "../assets/images/navbaricon/buddha.svg";
import lehIcon from "../assets/images/navbaricon/leh.svg";
import rajsthanIcon from "../assets/images/navbaricon/rajasthan.svg";
import kashmirIcon from "../assets/images/navbaricon/kashmir.svg";
import uttrakhandIcon from "../assets/images/navbaricon/uttarakhand.svg";
import goaIcon from "../assets/images/navbaricon/goa.svg";
import keralacon from "../assets/images/navbaricon/kerala.svg";
import aboutIcon from "../assets/images/navbaricon/about.svg";
import expeditionIcon from "../assets/images/navbaricon/expedation.svg";
import contactIcon from "../assets/images/navbaricon/contact.svg";
import transportationIcon from "../assets/images/navbaricon/trasnporttaion.svg";
import lotustemple from "../assets/images/navbaricon/lotustemple.svg";


const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState({});

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedMobileMenu({});
  }, [location.pathname]);

  const toggleMobileSubmenu = (name) => {
    setExpandedMobileMenu(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const defaultNavItems = [
    {
      name: 'Home',
      path: '/',
      type: 'link',
      // icon: <FiHome className="w-5 h-5 mb-1" />
      icon: <img src={homeIcon} alt="Destination" className="w-6 h-6 mb-1" />,
    },
    {
      name: 'About',
      path: '/about',
      type: 'link',
      // icon: <FiInfo className="w-5 h-5 mb-1" />
      icon: <img src={aboutIcon} alt="Destination" className="w-6 h-6 mb-1" />,
    },
    {
      name: 'Destination',
      path: '/destinations',
      type: 'dropdown',
      icon: <img src={destinationIcon} alt="Destination" className="w-6 h-6 mb-1" />,
      items: [
        { name: 'Himachal', path: '/destinations/himachal' },
        { name: 'Spiti', path: '/destinations/spiti' },
        { name: 'Leh', path: '/destinations/leh' },
        { name: 'Rajasthan', path: '/destinations/rajasthan' },
        { name: 'Kashmir', path: '/destinations/kashmir' },
        { name: 'Uttarakhand', path: '/destinations/uttarakhand' },
        { name: 'Goa', path: '/destinations/goa' },
        { name: 'Kerala', path: '/destinations/kerala' },
        { name: 'Spiritual Journeys', path: '/destinations/spiritual-journeys' }
      ]
    },
    {
      name: 'Transportation',
      type: 'dropdown',
      // icon: <FiTruck className="w-5 h-5 mb-1" />,
      icon: <img src={transportationIcon} alt="Destination" className="w6 h-6 mb-1" />,
      items: [
        { name: 'Taxi', path: '/transport' },
        { name: 'Volvo', path: '/transport' },
      ]
    },
    {
      name: 'Trekking',
      path: '/tracking',
      type: 'link',
      // icon: <FiMapPin className="w-5 h-5 mb-1" />,
      icon: <img src={treakingIcon} alt="Destination" className="w6 h-6 mb-1" />,
    },
    {
      name: 'Expedition',
      path: '/expedition',
      type: 'dropdown',
      // icon: <FiCompass className="w-5 h-5 mb-1" />,
      icon: <img src={expeditionIcon} alt="Destination" className="w-6 h-6 mb-1" />,
      items: [
        { name: 'Leh', path: '/expedition/leh' },
        { name: 'Spiti', path: '/expedition/spiti' }
      ]
    },
    {
      name: 'Contact',
      path: '/contact',
      type: 'link',
      // icon: <FiMail className="w-5 h-5 mb-1" />
      icon: <img src={contactIcon} alt="Destination" className="w-6 h-6 mb-1" />,
    }
  ];

  const destinationNavItems = [
    {
      name: 'Himachal',
      path: '/destinations/himachal',
      type: 'link',
      icon: <img src={himachalIcon} alt="Himachal" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Spiti',
      path: '/destinations/spiti',
      type: 'link',
      icon: <img src={spitiIcon} alt="Spiti" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Leh',
      path: '/destinations/leh',
      type: 'link',
      icon: <img src={lehIcon} alt="Leh" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Rajasthan',
      path: '/destinations/rajasthan',
      type: 'link',
      icon: <img src={rajsthanIcon} alt="Rajasthan" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Kashmir',
      path: '/destinations/kashmir',
      type: 'link',
      icon: <img src={kashmirIcon} alt="Kashmir" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Uttarakhand',
      path: '/destinations/uttarakhand',
      type: 'link',
      icon: <img src={uttrakhandIcon} alt="Uttarakhand" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Goa',
      path: '/destinations/goa',
      type: 'link',
      icon: <img src={goaIcon} alt="Goa" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Kerala',
      path: '/destinations/kerala',
      type: 'link',
      icon: <img src={keralacon} alt="Kerala" className="w-7 h-7 mb-1" />,
    },
    {
      name: 'Spiritual-Journeys',
      path: '/destinations/spiritual-journeys',
      type: 'link',
      icon: <img src={lotustemple} alt="Kerala" className="w-7 h-7 mb-1" />,
    }
  ];

  const navItems = location.pathname.includes('/destinations') ? destinationNavItems : defaultNavItems;

  return (
    <>
      {/* Top Strip */}
      <div className="bg-[#39a34a] text-white py-2 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[11px] sm:text-xs font-semibold">
          <div className="flex items-center gap-6">
            <a href="tel:+917832911551" className="flex items-center gap-2 hover:text-white/80 transition-colors">
              <FiPhone className="w-3.5 h-3.5" />
              <span>+91 78329-11551</span>
            </a>
            <a href="mailto:info@inventrip.in" className="flex items-center gap-2 hover:text-white/80 transition-colors">
              <FiMail className="w-3.5 h-3.5" />
              <span>info@inventrip.in</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/share/17vMnYkzqs/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors p-1">
              <FaFacebookF className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.instagram.com/inventrip.in?igsh=c2lvZTJscnAyejZz&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors p-1">
              <FaInstagram className="w-3.5 h-3.5" />
            </a>
            <a href="https://www.youtube.com/@Inventriptourandtravel?app=desktop" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors p-1">
              <FaYoutube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-2 lg:px-4">
          <div className="flex justify-between items-center h-20 sm:h-24">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
              <Link to="/" className="flex items-center gap-2">
                <img src={logo} alt="Inventrip Logo" className="h-16 sm:h-20 w-auto" />
                <div className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-black text-[#39a34a] leading-none">INVENTRIP</span>
                  <span
                    className="text-[10px] sm:text-xs font-serif italic font-bold text-gray-500 tracking-wider"
                  >
                    Exploring Destinations,Creating Memories
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 justify-center">
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className="relative group flex flex-col items-center justify-center cursor-pointer min-w-[60px]"
                  onMouseEnter={() => item.type === 'dropdown' && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {item.type === 'link' ? (
                    <Link to={item.path} className="flex flex-col items-center text-gray-700 hover:text-black transition-colors">
                      <div className="transform transition-transform group-hover:scale-110 duration-200">
                        {item.icon}
                      </div>
                      <span className="text-xs sm:text-sm font-medium whitespace-nowrap mt-1">{item.name}</span>
                    </Link>
                  ) : item.path ? (
                    <Link to={item.path} className="flex flex-col items-center text-gray-700 hover:text-black transition-colors">
                      <div className="transform transition-transform group-hover:scale-110 duration-200">
                        {item.icon}
                      </div>
                      <span className="text-xs sm:text-sm font-medium whitespace-nowrap mt-1 flex items-center gap-1">
                        {item.name}
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </Link>
                  ) : (
                    <div className="flex flex-col items-center text-gray-700 hover:text-black transition-colors">
                      <div className="transform transition-transform group-hover:scale-110 duration-200">
                        {item.icon}
                      </div>
                      <span className="text-xs sm:text-sm font-medium whitespace-nowrap mt-1 flex items-center gap-1">
                        {item.name}
                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </div>
                  )}

                  {/* Dropdown Menu */}
                  {item.type === 'dropdown' && (
                    <div
                      className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden transition-all duration-200 z-50 ${activeDropdown === item.name ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-2 invisible'
                        }`}
                    >
                      <div className="py-2">
                        {item.items.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            to={subItem.path}
                            className="block px-4 py-2 text-sm text-black hover:bg-gray-100 transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="text-black hover:text-primary transition p-2"
              >
                <FiMenu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar (Drawer) */}
      <div
        className={`fixed inset-0 z-[60] transform lg:hidden transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Sidebar Content */}
        <div
          className={`absolute top-0 left-0 w-[80%] max-w-[300px] h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
              <img src={logo} alt="Inventrip Logo" className="h-12 w-auto" />
              <div className="flex flex-col">
                <span className="text-lg font-black text-[#39a34a] leading-none">INVENTRIP</span>
                <span className="text-[9px] font-bold text-gray-500 tracking-wider">inventrip.in</span>
              </div>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-gray-500 hover:text-black transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Sidebar Navigation */}
          <div className="p-4 overflow-y-auto h-[calc(100vh-64px)] space-y-4">
            {navItems.map((item, index) => (
              <div key={index} className="border-b border-gray-200 pb-2 last:border-0">
                {item.type === 'link' ? (
                  <Link
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 text-black hover:bg-gray-100 p-2 rounded-lg transition-colors"
                  >
                    <div className="w-6 h-6">{item.icon}</div>
                    <span className="font-medium">{item.name}</span>
                  </Link>
                ) : (
                  <div>
                    {item.path ? (
                      <div className="flex items-center">
                        <Link
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex-1 flex items-center gap-3 text-black hover:bg-gray-100 p-2 rounded-lg transition-colors"
                        >
                          <div className="w-6 h-6">{item.icon}</div>
                          <span className="font-medium">{item.name}</span>
                        </Link>
                        <button
                          onClick={() => toggleMobileSubmenu(item.name)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <svg
                            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${expandedMobileMenu[item.name] ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => toggleMobileSubmenu(item.name)}
                        className="w-full flex items-center justify-between text-black hover:bg-gray-100 p-2 rounded-lg transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6">{item.icon}</div>
                          <span className="font-medium">{item.name}</span>
                        </div>
                        <svg
                          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${expandedMobileMenu[item.name] ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}

                    {/* Submenu Accordion */}
                    <div
                      className={`pl-11 pr-2 space-y-1 overflow-hidden transition-all duration-300 ${expandedMobileMenu[item.name] ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0'
                        }`}
                    >
                      {item.items.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          to={subItem.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-2 text-sm text-gray-600 hover:text-black border-l-2 border-transparent hover:border-primary pl-3 transition-colors"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
