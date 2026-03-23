import { motion } from 'motion/react';
import { Leaf, Droplets, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 pb-24 bg-white min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden mb-24">
        <img 
          src="https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=2000&auto=format&fit=crop" 
          alt="Friends enjoying Fuze Tea" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-black text-white mb-6"
          >
            The Art of <span className="text-transparent bg-clip-text bg-gradient-fuze">Fusion</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-200 font-medium"
          >
            Where real tea meets vibrant fruit flavors.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?q=80&w=1000&auto=format&fit=crop" 
              alt="Tea pouring" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-fuze opacity-20 mix-blend-multiply" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-fuze-dark mb-8">
              Finding the <br/> Perfect Balance
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Fuze Tea was born from a simple idea: refreshment shouldn't be a compromise. We wanted the grounded, authentic taste of real brewed tea, but with the vibrant, uplifting kick of natural fruit juices.
              </p>
              <p>
                It's not just about mixing ingredients; it's about finding the perfect harmony. The slight bitterness of black tea balanced by the sweet juiciness of a ripe peach. The earthy notes of green tea lifted by a zesty lemon squeeze.
              </p>
              <p className="font-semibold text-fuze-dark">
                We blend. We fuse. We refresh.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-fuze-light py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-fuze-dark mb-16">What We Stand For</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-fuze-green/10 flex items-center justify-center mx-auto mb-6 text-fuze-green">
                <Leaf size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Real Ingredients</h3>
              <p className="text-gray-600">Sourced responsibly. Real tea extracts, natural flavors, and botanical blends you can taste.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-fuze-peach/10 flex items-center justify-center mx-auto mb-6 text-fuze-peach">
                <Droplets size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Flavor First</h3>
              <p className="text-gray-600">We never compromise on taste. Every bottle is a carefully crafted fusion designed to delight.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-fuze-berry/10 flex items-center justify-center mx-auto mb-6 text-fuze-berry">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Mindful Balance</h3>
              <p className="text-gray-600">Offering low and zero sugar options so you can find the refreshment that fits your lifestyle.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
