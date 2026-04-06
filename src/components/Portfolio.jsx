import React, { useState } from 'react';
import { motion } from 'framer-motion';

const categories = ["All", "Creative", "Thematic", "Portrait", "Family", "Wedding", "Subject"];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section id="portfolio" className="w-full bg-white text-black py-20 lg:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Left Column - Big Portrait Image */}
          <motion.div 
            className="w-full lg:w-[45%] border border-transparent"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="w-full aspect-[3/4] lg:aspect-auto lg:h-[800px] xl:h-[900px] relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1064&auto=format&fit=crop" 
                alt="Portrait Main" 
                className="w-full h-full object-cover grayscale contrast-125"
              />
            </div>
          </motion.div>

          {/* Right Column - Title, Tabs, Grid */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center">
            <motion.h2 
              className="text-4xl lg:text-5xl font-bold tracking-widest uppercase mb-10 text-[#111]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              Portfolio
            </motion.h2>
            
            {/* Filter Tabs */}
            <motion.div 
              className="flex flex-wrap gap-4 lg:gap-x-8 lg:gap-y-4 mb-12 text-[11px] lg:text-[13px] tracking-wide"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {categories.map((cat, index) => (
                <button 
                  key={index}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer uppercase smooth-transition pb-1 border-b-2 ${
                    activeCategory === cat 
                      ? 'text-black font-semibold border-black' 
                      : 'text-gray-400 hover:text-black font-medium border-transparent hover:border-gray-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>

            {/* Grid Layout - 2 columns */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              
              {/* Left inner column (Stacked) */}
              <div className="w-full sm:w-[55%] flex flex-col gap-6">
                <div className="w-full aspect-[5/4] relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1170&auto=format&fit=crop" 
                    className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700" 
                    alt="Creative Bike" 
                  />
                </div>
                <div className="w-full aspect-[4/3] relative overflow-hidden">
                   <img 
                     src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1160&auto=format&fit=crop" 
                     className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700" 
                     alt="Friends" 
                   />
                </div>
              </div>

              {/* Right inner column (Tall) */}
              <div className="w-full sm:w-[45%] flex">
                <div className="w-full h-[400px] sm:h-full relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1170&auto=format&fit=crop" 
                    className="w-full h-full object-cover grayscale contrast-125 hover:scale-105 transition-transform duration-700" 
                    alt="Architecture" 
                  />
                </div>
              </div>
            </motion.div>

            {/* Bottom Link - See all photos */}
            <motion.div 
              className="flex items-center gap-4 text-[11px] lg:text-[12px] uppercase tracking-[0.2em] text-black font-semibold cursor-pointer group mt-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span>See all photos</span>
              <div className="w-16 h-[1px] bg-black group-hover:w-24 smooth-transition relative">
                <span className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-[1px] bg-black rotate-45 origin-right"></span>
                <span className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-[1px] bg-black -rotate-45 origin-right"></span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
