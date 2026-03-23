import { motion } from 'motion/react';
import { Search, MapPin, Navigation, Phone } from 'lucide-react';

export default function StoreLocator() {
  return (
    <div className="pt-24 pb-0 bg-fuze-light min-h-screen flex flex-col">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-black text-fuze-dark mb-4"
        >
          Find <span className="text-transparent bg-clip-text bg-gradient-fuze">Fuze Tea</span> Near You
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 max-w-2xl"
        >
          Enter your zip code or city to find retailers, convenience stores, and supermarkets carrying your favorite flavors.
        </motion.p>
      </div>

      <div className="flex-grow flex flex-col lg:flex-row max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 gap-8 mb-12">
        {/* Sidebar */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
          {/* Search Box */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="relative mb-4">
              <input 
                type="text" 
                placeholder="Enter Zip Code or City" 
                className="w-full pl-12 pr-4 py-4 rounded-full bg-gray-50 border-2 border-gray-100 focus:border-fuze-green focus:outline-none focus:bg-white transition-colors font-medium"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>
            <button className="w-full py-4 rounded-full bg-fuze-dark text-white font-bold hover:bg-fuze-green transition-colors flex items-center justify-center gap-2">
              <Navigation size={18} /> Use Current Location
            </button>
          </div>

          {/* Results List */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex-grow flex flex-col">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-fuze-dark">3 Locations Found</h3>
            </div>
            <div className="overflow-y-auto max-h-[500px] p-2">
              {[
                { name: 'Fresh Market Downtown', dist: '0.8 mi', address: '123 Main St, Cityville', status: 'Open until 10 PM' },
                { name: 'Corner Convenience', dist: '1.2 mi', address: '456 Oak Ave, Cityville', status: 'Open 24/7' },
                { name: 'SuperGrocer West', dist: '3.5 mi', address: '789 Retail Blvd, Cityville', status: 'Open until 11 PM' },
              ].map((store, idx) => (
                <div key={idx} className="p-4 hover:bg-gray-50 rounded-2xl cursor-pointer transition-colors border-b border-gray-50 last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-fuze-dark">{store.name}</h4>
                    <span className="text-sm font-semibold text-fuze-green bg-fuze-green/10 px-2 py-1 rounded-md">{store.dist}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1 flex items-center gap-1"><MapPin size={14}/> {store.address}</p>
                  <p className="text-sm text-gray-500 mb-3">{store.status}</p>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:border-fuze-dark transition-colors">Directions</button>
                    <button className="p-2 rounded-full border border-gray-200 text-gray-600 hover:border-fuze-dark transition-colors"><Phone size={18}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map Area */}
        <div className="w-full lg:w-2/3 min-h-[400px] lg:min-h-0 bg-gray-200 rounded-3xl overflow-hidden relative shadow-inner border border-gray-200">
          {/* Placeholder for actual map integration (Google Maps, Mapbox, etc.) */}
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop" 
            alt="Map placeholder" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl text-center max-w-sm">
              <MapPin size={48} className="mx-auto text-fuze-green mb-4" />
              <h3 className="text-xl font-bold text-fuze-dark mb-2">Interactive Map</h3>
              <p className="text-gray-600 text-sm">
                Map integration goes here. Search for a location to see retailers near you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
