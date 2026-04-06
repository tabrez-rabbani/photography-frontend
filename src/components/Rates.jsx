import React from 'react';
import { motion } from 'framer-motion';

const rates = [
  {
    name: "Express",
    price: "$150",
    desc: "Perfect for quick updates, individual portraits, or social media content.",
    features: [
      "1 hour of shooting",
      "1 look / outfit change",
      "15 high-end retouched photos",
      "Ready in 7-10 days",
      "Online private gallery"
    ]
  },
  {
    name: "Standard",
    price: "$300",
    desc: "The most popular choice for couples, modeling portfolios, and branding.",
    features: [
      "2.5 hours of shooting",
      "Up to 3 outfit changes",
      "35 high-end retouched photos",
      "All good source photos included",
      "Ready in 7-10 days",
      "Online private gallery"
    ]
  },
  {
    name: "Premium",
    price: "$600",
    desc: "A complete creative experience with styling and studio coverage.",
    features: [
      "5 hours of shooting",
      "Unlimited outfit changes",
      "70 high-end retouched photos",
      "Studio rent & basic styling included",
      "All good source photos included",
      "Ready in 7-10 days",
      "Priority delivery option"
    ]
  }
];

const Rates = () => {
  return (
    <section id="rates" className="w-full bg-white text-black py-24 lg:py-32">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-16">
        
        {/* Header */}
        <motion.div 
          className="mb-20 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold tracking-widest uppercase text-[#111] font-sans mb-4">
            Rates
          </h2>
          <p className="text-gray-500 text-xs sm:text-sm uppercase tracking-[0.2em]">
            Investment in your memories
          </p>
        </motion.div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 border-t border-b border-gray-200">
          {rates.map((rate, index) => (
            <motion.div 
              key={index} 
              className="flex flex-col py-12 md:py-16 md:px-12 group hover:bg-gray-50 smooth-transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              
              <div className="flex flex-row justify-between items-center md:items-start md:flex-col mb-6 md:mb-6">
                <h3 className="text-sm font-semibold tracking-widest uppercase md:mb-2 text-left">
                  {rate.name}
                </h3>
                
                <div className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tighter text-right md:text-left">
                  {rate.price}
                </div>
              </div>
              
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-10 h-[60px]">
                {rate.desc}
              </p>
              
              <ul className="space-y-4 mb-20 flex-grow">
                {rate.features.map((item, i) => (
                  <li key={i} className="flex items-start text-xs sm:text-[13px] text-gray-800 border-b border-gray-100 pb-3">
                    <span className="mr-3 text-gray-400 font-sans tracking-tight">/</span>
                    <span className="tracking-wide text-balance">{item}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full uppercase text-[10px] sm:text-xs tracking-widest font-semibold pb-4 border-b border-black text-left group-hover:pl-4 smooth-transition cursor-pointer">
                Book this package
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Rates;
