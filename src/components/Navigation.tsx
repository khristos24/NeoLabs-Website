import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import neoLabsLogo from '../assets/neolabs-logo.png';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  const isVibeCoding = location.pathname.startsWith('/vibe-coding');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Tech Stack', path: '/stack' },
    { name: 'Calculator', path: '/calculator' },
    { name: 'Vibe_Coding.core', path: '/vibe-coding' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? isVibeCoding
            ? 'bg-[#1E1E26]/90 backdrop-blur-lg border-b border-purple-500/20'
            : 'bg-white/80 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img src={neoLabsLogo} alt="NEO Labs" className="h-10 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`transition-colors duration-200 ${
                  isVibeCoding
                    ? 'text-white hover:text-purple-400'
                    : 'text-gray-800 hover:text-blue-600'
                } ${location.pathname === link.path ? (isVibeCoding ? 'text-purple-400' : 'text-blue-600') : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className={`px-6 py-2.5 rounded-full transition-all duration-300 ${
                isVibeCoding
                  ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:shadow-lg hover:shadow-purple-500/50'
                  : 'bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white hover:shadow-lg hover:shadow-blue-500/50'
              }`}
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              isVibeCoding ? 'text-white' : 'text-gray-800'
            }`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden pb-6 ${isVibeCoding ? 'bg-[#1E1E26]' : 'bg-white'}`}>
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block py-3 px-4 transition-colors ${
                  isVibeCoding
                    ? 'text-white hover:bg-purple-900/30'
                    : 'text-gray-800 hover:bg-blue-50'
                } ${location.pathname === link.path ? (isVibeCoding ? 'bg-purple-900/40' : 'bg-blue-50') : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block mx-4 mt-4 px-6 py-2.5 rounded-full text-center ${
                isVibeCoding
                  ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white'
                  : 'bg-gradient-to-r from-[#1f5bff] to-[#00c8ff] text-white'
              }`}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
