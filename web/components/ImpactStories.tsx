import React, { useState, useEffect } from 'react';
import { Smartphone, Car, TreePine, Loader2 } from 'lucide-react';
import { getImpactStories, getSiteStatistics, StrapiImpactStory, StrapiSiteStats } from '../services/strapiService';
import { IMPACT_STORIES, STATS } from '../constants';

const ImpactStories: React.FC = () => {
  const [stories, setStories] = useState<StrapiImpactStory[]>([]);
  const [stats, setStats] = useState<StrapiSiteStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [fetchedStories, fetchedStats] = await Promise.all([
          getImpactStories(),
          getSiteStatistics()
        ]);
        
        // Use Strapi data if available, otherwise fall back to constants
        setStories(fetchedStories.length > 0 ? fetchedStories : IMPACT_STORIES.map(s => ({
          ...s,
          documentId: s.id.toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          publishedAt: new Date().toISOString(),
          featured: false
        })));
        
        setStats(fetchedStats || STATS);
      } catch (error) {
        console.error('Error fetching data:', error);
        // Fall back to constants on error
        setStories(IMPACT_STORIES.map(s => ({
          ...s,
          documentId: s.id.toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          publishedAt: new Date().toISOString(),
          featured: false
        })));
        setStats(STATS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const displayStats = stats || STATS;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats Counter Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 text-center transform hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Smartphone className="text-[#0865CF] dark:text-blue-400" size={32} />
          </div>
          <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            {isLoading ? <Loader2 className="animate-spin inline" size={32} /> : displayStats.itemsRecycled.toLocaleString()}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Electronics Recycled</p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 text-center transform hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <TreePine className="text-[#27BB36]" size={32} />
          </div>
          <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            {isLoading ? <Loader2 className="animate-spin inline" size={32} /> : `${displayStats.co2Saved.toLocaleString()} kg`}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 font-medium">CO2 Emissions Saved</p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 text-center transform hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Car className="text-purple-600 dark:text-purple-400" size={32} />
          </div>
          <h3 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            {isLoading ? <Loader2 className="animate-spin inline" size={32} /> : displayStats.vehiclesDonated.toLocaleString()}
          </h3>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Vehicles Donated to Charity</p>
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
          Real Impact, <span className="text-[#27BB36]">Real Stories</span>
        </h2>
        <p className="mt-4 text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          See how your contributions are making a tangible difference in communities across Canada.
        </p>
      </div>

      {/* Stories Grid */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="animate-spin text-[#27BB36]" size={48} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <div key={story.id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 dark:border-slate-700 flex flex-col h-full">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={story.imageUrl} 
                  alt={story.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 dark:text-gray-200">
                  {story.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{story.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed flex-1">
                  {story.description}
                </p>
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-700">
                  <span className="text-sm font-medium text-[#0865CF] dark:text-blue-400 cursor-pointer hover:underline">
                    Read full story &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImpactStories;