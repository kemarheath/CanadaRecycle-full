import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-white pt-12 pb-8 border-t border-gray-800 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              Canada<span className="text-[#27BB36]">Recycle</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading the way in responsible electronics recycling and charitable vehicle donations across Canada. 
              Together, we build a greener future.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#0865CF] dark:text-blue-400">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Partners</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#27BB36]">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-center">
                <MapPin size={16} className="mr-2" />
                <span>123 Green Way, Toronto, ON</span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="mr-2" />
                <span>+1 (800) 555-0123</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="mr-2" />
                <span>info@canadarecycle.ca</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Canada Recycle. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;