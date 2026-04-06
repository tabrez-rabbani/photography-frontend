import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' }
  })
};

const About = () => {
  return (
    <section id="about" className="w-full bg-white text-black py-20 lg:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-16 relative">
        <div className="flex flex-col lg:flex-row justify-between items-start relative">
          
          {/* Left Column */}
          <div className="w-full lg:w-[45%] flex flex-col">
            {/* Image A (Large Square-ish) */}
            <motion.div 
              className="relative w-[85%] sm:w-[75%] lg:w-[65%] mb-12 sm:mb-20"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              custom={0}
            >
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=988&auto=format&fit=crop" 
                alt="Mary Ivanova Portrait" 
                className="w-full h-auto object-contain grayscale contrast-125"
              />
              <span className="absolute bottom-6 -right-6 text-white font-signature text-4xl lg:text-5xl transform -rotate-6 opacity-90 drop-shadow-lg">
                Mary I.
              </span>
            </motion.div>

            {/* Text Content */}
            <motion.div 
              className="w-full sm:w-[95%]"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              custom={1}
            >
              <h2 className="text-4xl lg:text-5xl font-bold tracking-widest uppercase mb-10 text-[#111]">
                About Me
              </h2>
              <div className="flex flex-col sm:flex-row gap-8 lg:gap-12 text-[11px] lg:text-[13px] text-gray-500 leading-loose tracking-[0.05em]">
                <p className="flex-1">
                  Hi! My name is Mary Ivanova, I'm a photographer and videographer from New York. Since childhood, I was interested in photography and composition, eventually turning my passion into a profession.
                </p>
                <p className="flex-1">
                  I have been doing photo and video shooting for more than 10 years. With my photographs, I try not just to show beautiful pictures, but to tell stories and convey emotions caught in the moment of shooting.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[45%] mt-20 lg:mt-0 flex justify-end relative h-full">
             {/* Image C (Tall Vertical) */}
             <motion.div 
               className="w-[90%] sm:w-[85%] lg:w-[70%] relative z-10"
               variants={fadeUp}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, margin: '-80px' }}
               custom={2}
             >
               <img 
                 src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1000&auto=format&fit=crop" 
                 alt="Fashion Photography" 
                 className="w-full h-auto object-contain grayscale contrast-125"
               />
             </motion.div>
             
             {/* Image B (Small Square Floating) */}
             <motion.div 
               className="absolute left-[-5%] lg:-left-[5%] bottom-[-10%] lg:-bottom-[20%] w-[55%] lg:w-[45%] aspect-square z-20 shadow-xl"
               variants={fadeUp}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, margin: '-80px' }}
               custom={3}
             >
               <img 
                 src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop" 
                 alt="Artistic Portrait" 
                 className="w-full h-full object-cover grayscale contrast-125"
               />
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
