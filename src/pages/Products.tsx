import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter } from 'lucide-react';
import { useState } from 'react';

export const FLAVORS = [
  {
    id: 'peach-black-tea',
    name: 'Peach Black Tea',
    category: 'classic',
    color: 'bg-gradient-peach',
    textColor: 'text-fuze-peach',
    image: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?q=80&w=1000&auto=format&fit=crop',
    description: 'Classic black tea infused with ripe, juicy peach.',
    tags: ['Low Sugar', 'Real Tea', 'Antioxidants'],
  },
  {
    id: 'lemon-green-tea',
    name: 'Lemon Green Tea',
    category: 'classic',
    color: 'bg-gradient-fuze',
    textColor: 'text-fuze-green',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop',
    description: 'Refreshing green tea with a zesty lemon twist.',
    tags: ['Zero Sugar', 'Green Tea', 'Vitamin C'],
  },
  {
    id: 'berry-hibiscus',
    name: 'Berry Hibiscus',
    category: 'herbal',
    color: 'bg-gradient-berry',
    textColor: 'text-fuze-berry',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop',
    description: 'Vibrant hibiscus blended with mixed wild berries.',
    tags: ['Caffeine Free', 'Herbal', 'Real Fruit'],
  },
  {
    id: 'mango-chamomile',
    name: 'Mango Chamomile',
    category: 'herbal',
    color: 'bg-gradient-lemon',
    textColor: 'text-fuze-lemon',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1000&auto=format&fit=crop',
    description: 'Soothing chamomile meets tropical mango sweetness.',
    tags: ['Relaxing', 'Caffeine Free', 'Tropical'],
  },
  {
    id: 'raspberry-white-tea',
    name: 'Raspberry White Tea',
    category: 'fruity',
    color: 'bg-gradient-berry',
    textColor: 'text-fuze-berry',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    description: 'Delicate white tea with a burst of tart raspberry.',
    tags: ['Light', 'Antioxidants', 'Tart'],
  },
  {
    id: 'citrus-oolong',
    name: 'Citrus Oolong',
    category: 'fruity',
    color: 'bg-gradient-fuze',
    textColor: 'text-fuze-green',
    image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=1000&auto=format&fit=crop',
    description: 'Complex oolong tea brightened with mixed citrus.',
    tags: ['Energizing', 'Oolong', 'Citrus Blend'],
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Flavors' },
    { id: 'classic', name: 'Classic Fusions' },
    { id: 'fruity', name: 'Fruity Blends' },
    { id: 'herbal', name: 'Herbal & Caffeine Free' },
  ];

  const filteredFlavors = activeCategory === 'all' 
    ? FLAVORS 
    : FLAVORS.filter(f => f.category === activeCategory);

  return (
    <div className="pt-24 pb-24 bg-fuze-light min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-black text-fuze-dark mb-6"
          >
            Find Your <span className="text-transparent bg-clip-text bg-gradient-fuze">Flavor</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Explore our range of expertly crafted tea and fruit fusions.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-2 text-fuze-dark font-semibold">
            <Filter size={20} />
            <span>Filter by:</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-fuze-dark text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredFlavors.map((flavor, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={flavor.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={flavor.image} 
                  alt={flavor.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 opacity-40 mix-blend-multiply ${flavor.color}`} />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {flavor.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="bg-white/90 backdrop-blur-sm text-fuze-dark text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className={`text-2xl font-display font-bold mb-3 ${flavor.textColor}`}>
                  {flavor.name}
                </h3>
                <p className="text-gray-600 mb-8 flex-grow">
                  {flavor.description}
                </p>
                <Link 
                  to={`/products/${flavor.id}`}
                  className="w-full py-4 rounded-full bg-gray-50 text-fuze-dark font-bold text-center hover:bg-fuze-dark hover:text-white transition-colors flex items-center justify-center gap-2"
                >
                  View Details <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
