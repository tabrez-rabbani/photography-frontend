import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: "01",
    title: "Booking & Idea",
    desc: "We discuss your vision, align on aesthetic preferences, pick a date, and finalize the contract."
  },
  {
    num: "02",
    title: "Preparation",
    desc: "Creative direction, location scouting, wardrobe selection, and putting together a custom moodboard."
  },
  {
    num: "03",
    title: "Photoshoot",
    desc: "The session itself. Relaxed atmosphere, professional lighting, and easy guided posing for perfect frames."
  },
  {
    num: "04",
    title: "Delivery",
    desc: "Premium color grading and expert retouching. Photos are delivered via a beautiful, secure private gallery."
  }
];

const Workflow = () => {
  return (
    <section id="workflow" className="w-full bg-[#1a1a1a] text-white py-24 lg:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-16">
        
        {/* Section Header */}
        <motion.div 
          className="mb-16 lg:mb-24 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold tracking-widest uppercase text-white font-sans">
            Workflow
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm uppercase tracking-[0.2em] max-w-xs text-balance">
            4 simple steps to your perfect visual story
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col relative group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              
              {/* Huge Background Number */}
              <div className="text-7xl lg:text-8xl font-black text-white/5 tracking-tighter mb-4 translate-y-4 group-hover:text-white/10 smooth-transition">
                {step.num}
              </div>
              
              {/* Thin Line */}
              <div className="w-full h-[1px] bg-white/20 mb-6 relative">
                <div className="absolute left-0 top-0 h-full w-0 bg-white group-hover:w-full smooth-transition duration-500"></div>
              </div>
              
              {/* Content */}
              <h3 className="text-lg uppercase tracking-widest font-semibold mb-4 text-gray-100">
                {step.title}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed tracking-wide font-light">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Workflow;
