import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Campaign() {
  // Simple countdown timer logic
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 5,
    minutes: 30,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-fuze-dark text-white min-h-screen overflow-hidden">
      {/* Campaign Hero */}
      <section className="relative min-h-screen flex items-center pt-20 pb-12">
        {/* Background Video/Image */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1542223189-67a03fa0f0bd?q=80&w=2000&auto=format&fit=crop" 
            alt="Summer Campaign" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-fuze-dark via-fuze-dark/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuze-berry/20 text-fuze-berry font-bold text-sm tracking-wider uppercase mb-6 border border-fuze-berry/30">
              <Star size={16} /> Limited Edition Drop
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-black leading-[0.9] mb-6">
              Summer <br/>
              <span className="text-transparent bg-clip-text bg-gradient-berry">Sunset</span> <br/>
              Blend
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              A vibrant fusion of passionfruit, hibiscus, and white tea. Available only for the summer season. Don't miss the drop.
            </p>

            {/* Countdown */}
            <div className="flex gap-4 mb-10">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Mins', value: timeLeft.minutes },
                { label: 'Secs', value: timeLeft.seconds },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-2xl font-display font-bold mb-2 shadow-lg">
                    {item.value.toString().padStart(2, '0')}
                  </div>
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-full bg-fuze-berry text-white font-bold text-lg hover:bg-pink-600 transition-colors shadow-xl hover:shadow-fuze-berry/30 flex items-center justify-center gap-2">
                Pre-Order Now <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold text-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                <Clock size={20} /> Notify Me
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[600px] hidden lg:block"
          >
            {/* 3D Bottle / Hero Image Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-96 rounded-[3rem] bg-gradient-berry shadow-2xl shadow-fuze-berry/40 border-4 border-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
                <h3 className="text-4xl font-display font-black text-white/90 transform -rotate-90 tracking-widest uppercase">Sunset</h3>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <motion.div 
              animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 right-10 w-32 h-32 rounded-full bg-fuze-peach/30 blur-2xl"
            />
            <motion.div 
              animate={{ y: [20, -20, 20], rotate: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-fuze-berry/30 blur-2xl"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
