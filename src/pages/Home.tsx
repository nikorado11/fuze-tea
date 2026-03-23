import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Droplets, Sparkles, MapPin, Instagram } from 'lucide-react';

export default function Home() {
  const flavors = [
    {
      id: 'peach-black-tea',
      name: 'Peach Black Tea',
      color: 'bg-gradient-peach',
      image: 'https://images.unsplash.com/photo-1528498033373-3c6c08e93d79?q=80&w=1000&auto=format&fit=crop', // Placeholder for peach tea
      description: 'Classic black tea infused with ripe, juicy peach.',
    },
    {
      id: 'lemon-green-tea',
      name: 'Lemon Green Tea',
      color: 'bg-gradient-fuze',
      image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop', // Placeholder for lemon tea
      description: 'Refreshing green tea with a zesty lemon twist.',
    },
    {
      id: 'berry-hibiscus',
      name: 'Berry Hibiscus',
      color: 'bg-gradient-berry',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop', // Placeholder for berry tea
      description: 'Vibrant hibiscus blended with mixed wild berries.',
    },
  ];

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-fuze-light">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-fuze-peach/20 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, -5, 5, 0],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-fuze-green/20 blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black text-fuze-dark leading-[1.1] mb-6">
              Find Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-fuze">Flavor Fusion</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Refreshment meets balance. Real tea, natural fruit flavors, and a taste that awakens your senses.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/products"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-fuze-dark text-white font-bold text-lg hover:bg-fuze-green transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Shop Now <ArrowRight size={20} />
              </Link>
              <Link
                to="/locator"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-fuze-dark font-bold text-lg border-2 border-gray-200 hover:border-fuze-dark transition-all flex items-center justify-center gap-2"
              >
                Find Near You
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px] flex items-center justify-center"
          >
            {/* Hero Image / 3D Bottle Placeholder */}
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=1000&auto=format&fit=crop"
                alt="Fuze Tea Splash"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <span className="inline-block px-3 py-1 rounded-full bg-fuze-green text-xs font-bold uppercase tracking-wider mb-2">
                    New Arrival
                  </span>
                  <h3 className="text-2xl font-display font-bold">Peach Black Tea</h3>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-20 glass-panel p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-fuze-peach/20 flex items-center justify-center text-fuze-peach">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-fuze-dark">Real Fruit</p>
                <p className="text-xs text-gray-500">Natural extracts</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-4 bottom-20 glass-panel p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-fuze-green/20 flex items-center justify-center text-fuze-green">
                <Leaf size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-fuze-dark">Brewed Tea</p>
                <p className="text-xs text-gray-500">Authentic taste</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Fuze Tea */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-fuze-dark mb-6">
              Refreshment, <span className="text-transparent bg-clip-text bg-gradient-fuze">Redefined</span>
            </h2>
            <p className="text-lg text-gray-600">
              We believe in the perfect balance. Not too sweet, never boring. Just real tea blended with vibrant fruit flavors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: 'Real Tea Extract', desc: 'Sourced from premium tea leaves for an authentic, grounded flavor profile.', color: 'text-fuze-green', bg: 'bg-fuze-green/10' },
              { icon: Droplets, title: 'Natural Flavors', desc: 'Infused with real fruit juices and botanical extracts. No artificial colors.', color: 'text-fuze-peach', bg: 'bg-fuze-peach/10' },
              { icon: Sparkles, title: 'Low Sugar Options', desc: 'Find your balance with our reduced sugar and zero sugar varieties.', color: 'text-fuze-lemon', bg: 'bg-fuze-lemon/20' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-gray-100"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-2xl font-display font-bold text-fuze-dark mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="py-24 bg-fuze-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Explore the Fusions</h2>
              <p className="text-gray-400 text-lg max-w-xl">Discover our signature blends designed to refresh your day.</p>
            </div>
            <Link to="/products" className="text-fuze-green hover:text-white font-bold flex items-center gap-2 transition-colors">
              View All Flavors <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {flavors.map((flavor, idx) => (
              <motion.div
                key={flavor.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group relative rounded-3xl overflow-hidden aspect-[4/5] cursor-pointer"
              >
                <img
                  src={flavor.image}
                  alt={flavor.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 opacity-60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-80 ${flavor.color}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <h3 className="text-3xl font-display font-bold mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">{flavor.name}</h3>
                  <p className="text-gray-300 mb-6 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {flavor.description}
                  </p>
                  <Link
                    to={`/products/${flavor.id}`}
                    className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-wider text-sm opacity-0 transform translate-y-4 transition-all duration-500 delay-100 group-hover:opacity-100 group-hover:translate-y-0"
                  >
                    Discover <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / UGC */}
      <section className="py-24 bg-fuze-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-fuze-dark mb-4">
              #FindYourFlavor
            </h2>
            <p className="text-lg text-gray-600">Join the community. Tag us to be featured.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1527004013197-933c4bcc61f4?q=80&w=600&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=600&auto=format&fit=crop',
              'https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=600&auto=format&fit=crop',
            ].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="aspect-square rounded-2xl overflow-hidden relative group"
              >
                <img src={img} alt="UGC" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Instagram className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Newsletter */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-fuze opacity-10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-fuze-dark mb-6">
            Thirsty for More?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Sign up for exclusive drops, new flavor announcements, and 10% off your first online order.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-grow px-6 py-4 rounded-full border-2 border-gray-200 focus:outline-none focus:border-fuze-green text-lg"
              required
            />
            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-fuze-dark text-white font-bold text-lg hover:bg-fuze-green transition-colors whitespace-nowrap"
            >
              Get 10% Off
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
