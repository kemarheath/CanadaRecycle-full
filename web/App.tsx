import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import RecycleForm from './components/RecycleForm';
import VehicleDonation from './components/VehicleDonation';
import GeminiChat from './components/GeminiChat';
import ImpactStories from './components/ImpactStories';
import { AppView } from './types';
import { ChevronRight, Recycle, Car, Globe, Heart } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.HOME);
  const [darkMode, setDarkMode] = useState(false);

  // Check system preference or saved preference on mount
  useEffect(() => {
    const isDark = localStorage.getItem('theme') === 'dark' || 
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.ELECTRONICS:
        return (
          <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto animate-fadeIn">
             <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
                Responsible <span className="text-[#27BB36]">Electronics Recycling</span>
              </h2>
              <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
                Secure, sustainable, and simple. Calculate your impact instantly using our AI tool.
              </p>
            </div>
            <RecycleForm />
          </section>
        );
      case AppView.VEHICLES:
        return (
          <section className="py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn bg-gradient-to-b from-white to-blue-50 dark:from-slate-900 dark:to-slate-900">
            <VehicleDonation />
          </section>
        );
      case AppView.IMPACT:
        return (
          <section className="py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn bg-gray-50 dark:bg-slate-900">
            <ImpactStories />
          </section>
        );
      case AppView.CONTACT:
        return (
          <section className="py-20 px-4 text-center animate-fadeIn min-h-[60vh] flex flex-col items-center justify-center">
             <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Get in Touch</h2>
             <p className="text-gray-600 dark:text-gray-400 mb-8">We have drop-off locations across the country.</p>
             <div className="inline-block bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700">
                <p className="text-xl font-semibold text-[#0865CF] dark:text-blue-400">1-800-RECYCLE</p>
                <p className="mt-2 text-gray-500 dark:text-gray-400">support@canadarecycle.ca</p>
             </div>
          </section>
        );
      case AppView.HOME:
      default:
        return (
          <main className="animate-fadeIn">
            {/* Hero Section */}
            <div className="relative bg-white dark:bg-slate-900 overflow-hidden">
              <div className="max-w-7xl mx-auto">
                <div className="relative z-10 pb-8 bg-white dark:bg-slate-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20 px-4 sm:px-6 lg:px-8">
                  <main className="mt-10 mx-auto max-w-7xl sm:mt-12 md:mt-16 lg:mt-20 xl:mt-28">
                    <div className="sm:text-center lg:text-left">
                      <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                        <span className="block xl:inline">Recycle today for a</span>{' '}
                        <span className="block text-[#27BB36] xl:inline">Greener Canada</span>
                      </h1>
                      <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                        We make it easy to responsibly recycle electronics and donate vehicles. 
                        Safe data destruction, charitable tax receipts, and a cleaner planet.
                      </p>
                      <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                        <div className="rounded-md shadow">
                          <button
                            onClick={() => setCurrentView(AppView.ELECTRONICS)}
                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#27BB36] hover:bg-[#209e2d] md:py-4 md:text-lg transition-all"
                          >
                            Recycle Electronics
                          </button>
                        </div>
                        <div className="mt-3 sm:mt-0 sm:ml-3">
                          <button
                            onClick={() => setCurrentView(AppView.VEHICLES)}
                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-[#0865CF] dark:text-white bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-700 md:py-4 md:text-lg transition-all"
                          >
                            Donate Vehicle
                          </button>
                        </div>
                      </div>
                    </div>
                  </main>
                </div>
              </div>
              <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-gray-50 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                <img
                  className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90"
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                  alt="Green nature and technology"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white dark:from-slate-900 to-transparent lg:via-white/20 dark:lg:via-slate-900/20"></div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="py-12 bg-gray-50 dark:bg-slate-900/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                  {/* Card 1 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-t-4 border-[#27BB36]">
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Recycle className="text-[#27BB36]" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">E-Waste Solutions</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      From old laptops to broken tablets, we ensure 100% of your electronics are recycled or refurbished.
                    </p>
                    <button 
                      onClick={() => setCurrentView(AppView.ELECTRONICS)}
                      className="text-[#27BB36] font-medium flex items-center hover:underline"
                    >
                      Start Recycling <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-t-4 border-[#0865CF]">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Car className="text-[#0865CF] dark:text-blue-400" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Vehicle Donations</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Donate your car, truck, or RV. Get a tax receipt and help support Canadian charities in need.
                    </p>
                    <button 
                      onClick={() => setCurrentView(AppView.VEHICLES)}
                      className="text-[#0865CF] dark:text-blue-400 font-medium flex items-center hover:underline"
                    >
                      Donate Now <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border-t-4 border-purple-500">
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                      <Heart className="text-purple-600 dark:text-purple-400" size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Community Impact</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      See the real-time impact of your contributions. Track CO2 savings and how donations help families.
                    </p>
                    <button 
                      onClick={() => setCurrentView(AppView.IMPACT)}
                      className="text-purple-600 dark:text-purple-400 font-medium flex items-center hover:underline"
                    >
                      View Stories <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 font-sans text-gray-900 dark:text-white transition-colors duration-300">
      <Header 
        currentView={currentView} 
        setView={setCurrentView} 
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      
      {renderContent()}

      <GeminiChat />
      
      {currentView !== AppView.CONTACT && <Footer />}
    </div>
  );
};

export default App;