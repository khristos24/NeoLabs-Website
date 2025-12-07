import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, Linkedin, Twitter, Github } from 'lucide-react';
import neoLabsLogo from '../assets/neolabs-logo.png';

export default function Footer() {
  const location = useLocation();
  const isVibeCoding = location.pathname.startsWith('/vibe-coding');

  return (
    <footer className={`${isVibeCoding ? 'bg-[#1E1E26] text-white' : 'bg-gradient-to-b from-white to-gray-50 text-gray-800'} pt-16 pb-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <img src={neoLabsLogo} alt="NEO Labs" className="h-10 mb-4" />
            <p className={`${isVibeCoding ? 'text-gray-300' : 'text-gray-600'} mb-6 max-w-md`}>
              Software Vendors for the Future. Building premium SaaS products, AI systems, and cloud-native applications.
            </p>
            <div className="flex space-x-4">
              <a href="#" className={`p-2 rounded-full ${isVibeCoding ? 'bg-purple-900/40 text-purple-400 hover:bg-purple-900/60' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'} transition-colors`}>
                <Linkedin size={20} />
              </a>
              <a href="#" className={`p-2 rounded-full ${isVibeCoding ? 'bg-purple-900/40 text-purple-400 hover:bg-purple-900/60' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'} transition-colors`}>
                <Twitter size={20} />
              </a>
              <a href="#" className={`p-2 rounded-full ${isVibeCoding ? 'bg-purple-900/40 text-purple-400 hover:bg-purple-900/60' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'} transition-colors`}>
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/services" className={`${isVibeCoding ? 'text-gray-300 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>Services</Link></li>
              <li><Link to="/projects" className={`${isVibeCoding ? 'text-gray-300 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>Projects</Link></li>
              <li><Link to="/partnerships" className={`${isVibeCoding ? 'text-gray-300 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>Partnerships</Link></li>
              <li><Link to="/calculator" className={`${isVibeCoding ? 'text-gray-300 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>Calculator</Link></li>
              <li><Link to="/about" className={`${isVibeCoding ? 'text-gray-300 hover:text-purple-400' : 'text-gray-600 hover:text-blue-600'} transition-colors`}>About</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Mail size={18} className={isVibeCoding ? 'text-purple-400' : 'text-blue-600'} />
                <span className={isVibeCoding ? 'text-gray-300' : 'text-gray-600'}>hello@neolabs.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className={isVibeCoding ? 'text-purple-400' : 'text-blue-600'} />
                <span className={isVibeCoding ? 'text-gray-300' : 'text-gray-600'}>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t ${isVibeCoding ? 'border-purple-900/40' : 'border-gray-200'} text-center`}>
          <p className={isVibeCoding ? 'text-gray-400' : 'text-gray-500'}>
            © {new Date().getFullYear()} NEO Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
