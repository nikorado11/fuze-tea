import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, ShoppingBag, Star, Droplets, Leaf, Activity } from 'lucide-react';
import { FLAVORS } from './Products';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const flavor = FLAVORS.find(f => f.id === id);

  if (!flavor) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <h1 className="text-4xl font-display font-bold mb-4">Flavor Not Found</h1>
        <button onClick={() => navigate('/products')} className="text-fuze-green font-bold flex items-center gap-2">
          <ArrowLeft size={20} /> Back to all flavors
        </button>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-fuze-light min-h-screen">
      {/* Product Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-fuze-dark font-semibold mb-8 transition-colors">
          <ArrowLeft size={20} /> Back to Flavors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image/3D Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src={flavor.image} 
              alt={flavor.name} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className={`absolute inset-0 opacity-50 mix-blend-multiply ${flavor.color}`} />
            
            {/* Floating Badges */}
            <div className="absolute top-6 left-6 flex flex-col gap-3">
              {flavor.tags.map(tag => (
                <span key={tag} className="bg-white/90 backdrop-blur-md text-fuze-dark text-sm font-bold px-4 py-2 rounded-full shadow-lg w-fit">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} size={20} fill="currentColor" />)}
              </div>
              <span className="text-gray-500 font-semibold text-sm">4.9 (128 Reviews)</span>
            </div>

            <h1 className={`text-5xl md:text-6xl font-display font-black mb-6 ${flavor.textColor}`}>
              {flavor.name}
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              {flavor.description} A perfect harmony of carefully selected tea leaves and natural fruit extracts, crafted to refresh your senses and restore your balance.
            </p>

            {/* Nutritional Highlights */}
            <div className="grid grid-cols-3 gap-4 mb-12">
              <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                <Leaf className="mx-auto mb-2 text-fuze-green" size={24} />
                <p className="font-bold text-fuze-dark">Real Tea</p>
                <p className="text-xs text-gray-500">Brewed</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                <Droplets className="mx-auto mb-2 text-fuze-peach" size={24} />
                <p className="font-bold text-fuze-dark">Natural</p>
                <p className="text-xs text-gray-500">Flavors</p>
              </div>
              <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                <Activity className="mx-auto mb-2 text-fuze-lemon" size={24} />
                <p className="font-bold text-fuze-dark">Low Cal</p>
                <p className="text-xs text-gray-500">Per serving</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-fuze-dark text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-fuze-green transition-colors shadow-xl hover:shadow-2xl flex items-center justify-center gap-2">
                <ShoppingBag size={20} /> Buy Now
              </button>
              <Link to="/locator" className="flex-1 bg-white text-fuze-dark border-2 border-gray-200 px-8 py-4 rounded-full font-bold text-lg hover:border-fuze-dark transition-colors flex items-center justify-center gap-2">
                <MapPin size={20} /> Find Near You
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Suggested Pairings / Moods */}
      <div className="bg-white py-24 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-fuze-dark mb-12">Perfect For...</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">☀️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Afternoon Pick-Me-Up</h3>
              <p className="text-gray-600">Beat the 3 PM slump with a refreshing burst of natural energy.</p>
            </div>
            <div className="p-8">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">🥗</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Lunch Pairings</h3>
              <p className="text-gray-600">Complements fresh salads, light sandwiches, and spicy bowls perfectly.</p>
            </div>
            <div className="p-8">
              <div className="w-20 h-20 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">🏃‍♂️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Post-Workout</h3>
              <p className="text-gray-600">Rehydrate and refresh after a light jog or yoga session.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
