import React, { useState } from 'react';
import { Menu, X, Recycle, Car, Home, Phone, Heart, Moon, Sun } from 'lucide-react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: AppView.HOME, label: 'Home', icon: Home },
    { id: AppView.ELECTRONICS, label: 'Electronics', icon: Recycle },
    { id: AppView.VEHICLES, label: 'Vehicles', icon: Car },
    { id: AppView.IMPACT, label: 'Impact Stories', icon: Heart },
    { id: AppView.CONTACT, label: 'Contact', icon: Phone },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setView(AppView.HOME)}>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#27BB36] to-[#209e2d] text-white shadow-lg">
              <Recycle size={24} />
            </div>
            <span className="ml-3 text-2xl font-bold tracking-tight text-gray-800 dark:text-white">
              Canada<span className="text-[#27BB36]">Recycle</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentView === item.id
                    ? 'text-[#0865CF] bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-[#27BB36] hover:bg-green-50 dark:hover:bg-green-900/20 dark:hover:text-[#27BB36]'
                }`}
              >
                <item.icon size={18} className="mr-2" />
                {item.label}
              </button>
            ))}
            
            <div className="border-l border-gray-200 dark:border-gray-700 h-6 mx-2"></div>
            
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-4">
             <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-[#27BB36] focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 animate-fadeIn">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center px-3 py-3 rounded-md text-base font-medium ${
                  currentView === item.id
                    ? 'text-[#0865CF] bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-300 hover:text-[#27BB36] hover:bg-green-50 dark:hover:bg-green-900/20'
                }`}
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Header;