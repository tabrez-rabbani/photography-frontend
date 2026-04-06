import { FiInstagram, FiYoutube, FiFacebook, FiTwitter } from 'react-icons/fi';
import { motion } from 'framer-motion';
import heroBg from '../assets/images/hero-bg.jpeg';

const Hero = () => {
  return (
    <section className="relative w-full h-[calc(100vh-60px)] lg:h-[calc(100vh-80px)] bg-[#202020] overflow-hidden flex items-center">
      
      <motion.div 
        className="absolute top-0 right-0 w-full md:w-[70%] lg:w-[65%] h-full z-0 bg-transparent"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      >
        {/* Dark overlay specifically for mobile to ensure white text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#202020] via-[#202020]/70 to-transparent z-10 md:hidden"></div>
        <div className="absolute inset-0 bg-black/30 z-10 md:hidden"></div>
        
        <img 
          src={heroBg} 
          alt="Mary Ivanova" 
          className="w-full h-full object-cover object-center md:object-right"
        />
      </motion.div>

      <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-16 flex justify-between tracking-wide relative z-20">
        
        <div className="max-w-2xl flex flex-col justify-center mt-10 md:mt-0">
          <motion.span 
            className="text-gray-400 tracking-[0.2em] text-[10px] md:text-xs uppercase mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Photographer
          </motion.span>
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-widest mb-4 sm:mb-6 uppercase leading-tight font-sans"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Mary <br className="hidden md:block" /> Ivanova
          </motion.h1>
          <motion.p 
            className="text-gray-300 text-xs sm:text-sm lg:text-sm mb-10 max-w-[280px] sm:max-w-sm leading-relaxed text-balance"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            Modern and creative photo sessions for any purpose.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <a href="#contact" className="inline-block border border-white/30 hover:border-white hover:bg-white hover:text-black text-white px-6 py-3 sm:px-8 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase smooth-transition bg-transparent cursor-pointer">
              Book a shoot
            </a>
          </motion.div>
        </div>

        <motion.div 
          className="hidden lg:flex flex-col items-center justify-center space-y-8 text-gray-400 absolute right-16 top-1/2 transform -translate-y-1/2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          <a href="#" className="hover:text-white smooth-transition">
            <FiInstagram className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-white smooth-transition">
            <FiYoutube className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-white smooth-transition">
            <FiFacebook className="w-5 h-5" />
          </a>
          <a href="#" className="hover:text-white smooth-transition">
            <FiTwitter className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
