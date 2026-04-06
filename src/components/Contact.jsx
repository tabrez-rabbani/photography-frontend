import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="w-full bg-[#111111] text-white py-24 lg:py-40 relative px-4 lg:px-8 overflow-hidden z-20">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-zinc-800 rounded-full blur-[140px] -z-10 opacity-20 transform translate-x-1/2 -translate-y-1/4 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 relative z-10">
        
        {/* Left Side: Text and Info */}
        <motion.div 
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-[80px] mb-6 leading-[1.1] font-light">
            Ready to <br/> <span className="italic font-normal">capture</span> magic?
          </h2>
          <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed mb-12">
            Whether it's a styled portrait session, a wedding story, or editorial work, select your dates and schedule your appointment below to bring your vision to life.
          </p>
          
          <div className="flex flex-col space-y-10">
            <div>
              <p className="text-gray-500 mb-2 text-[10px] tracking-[0.2em] uppercase font-bold">Email Inquiries</p>
              <a href="mailto:hello@maryj.com" className="text-xl sm:text-2xl hover:text-gray-300 transition-colors">hello@maryj.com</a>
            </div>
            <div>
              <p className="text-gray-500 mb-2 text-[10px] tracking-[0.2em] uppercase font-bold">Studio Phone</p>
              <a href="tel:+1234567890" className="text-xl sm:text-2xl hover:text-gray-300 transition-colors">+1 (234) 567-890</a>
            </div>
            <div>
              <p className="text-gray-500 mb-2 text-[10px] tracking-[0.2em] uppercase font-bold">Location</p>
              <p className="text-lg">NYC & Available Worldwide</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Floating Form */}
        <motion.div 
          className="bg-[#1a1a1a] p-8 sm:p-12 lg:p-16 rounded-[40px] lg:rounded-[60px] shadow-2xl border border-white/5 relative z-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form className="flex flex-col space-y-10" onSubmit={(e) => {
            e.preventDefault();
            e.target.reset();
            alert("Thank you! Your appointment request has been sent. We'll be in touch shortly.");
          }}>
            
            {/* Minimalist Floating Label Inputs */}
            <div className="relative pt-2">
              <input type="text" id="name" placeholder=" " className="peer w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg placeholder-transparent focus:outline-none focus:border-white transition-colors" />
              <label htmlFor="name" className="absolute left-0 top-3 text-sm text-gray-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-lg peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-white pointer-events-none">Your Name</label>
            </div>
            
            <div className="relative pt-2">
              <input type="email" id="email" placeholder=" " className="peer w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg placeholder-transparent focus:outline-none focus:border-white transition-colors" />
              <label htmlFor="email" className="absolute left-0 top-3 text-sm text-gray-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-lg peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-white pointer-events-none">Email Address</label>
            </div>
            
            <div className="relative pt-2">
              <select id="type" defaultValue="" className="peer w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer pb-4" required>
                 <option value="" disabled hidden></option>
                 <option value="portrait" className="bg-[#1a1a1a] text-white">Portrait Session</option>
                 <option value="wedding" className="bg-[#1a1a1a] text-white">Wedding & Elopement</option>
                 <option value="editorial" className="bg-[#1a1a1a] text-white">Editorial & Fashion</option>
                 <option value="other" className="bg-[#1a1a1a] text-white">Other Inquiry</option>
              </select>
              <label htmlFor="type" className="absolute left-0 top-3 text-sm text-gray-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-white pointer-events-none peer-valid:-top-2 peer-valid:text-xs">Shoot Type</label>
            </div>

            {/* Appointment Booking Date/Time Elements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 sm:gap-6 mt-4">
              <div className="relative pt-2">
                <input type="date" id="date" className="peer w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg focus:outline-none focus:border-white transition-colors cursor-pointer [color-scheme:dark]" required />
                <label htmlFor="date" className="absolute left-0 -top-2 text-[11px] text-gray-500 uppercase tracking-widest pointer-events-none font-bold">Preferred Date</label>
              </div>
              
              <div className="relative pt-2">
                <select id="time" defaultValue="" className="peer w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg focus:outline-none focus:border-white transition-colors appearance-none cursor-pointer pb-4" required>
                   <option value="" disabled hidden></option>
                   <option value="morning" className="bg-[#1a1a1a] text-white">Morning Light (8 AM - 11 AM)</option>
                   <option value="afternoon" className="bg-[#1a1a1a] text-white">Afternoon Sun (1 PM - 4 PM)</option>
                   <option value="golden" className="bg-[#1a1a1a] text-white">Golden Hour (5 PM - Sunset)</option>
                </select>
                <label htmlFor="time" className="absolute left-0 top-3 text-sm text-gray-500 transition-all peer-focus:-top-2 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold peer-focus:text-white pointer-events-none peer-valid:-top-2 peer-valid:text-[11px] peer-valid:uppercase peer-valid:tracking-widest peer-valid:font-bold">Time Slot</label>
              </div>
            </div>

            <div className="relative pt-2">
              <textarea id="message" rows="3" placeholder=" " className="peer w-full bg-transparent border-b border-gray-700 py-3 text-white text-lg placeholder-transparent focus:outline-none focus:border-white transition-colors resize-none"></textarea>
              <label htmlFor="message" className="absolute left-0 top-3 text-sm text-gray-500 transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-lg peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-xs peer-focus:text-white pointer-events-none">Tell me about your vision</label>
            </div>

            <button type="submit" className="w-full bg-white text-black py-4 lg:py-5 rounded-full text-[15px] font-bold tracking-wide hover:bg-gray-200 transition-colors mt-8 uppercase cursor-pointer">
              Request Appointment
            </button>
            
          </form>
        </motion.div>

      </div>
      
      {/* Premium Footer Area */}
      <motion.footer 
        className="max-w-[1400px] mx-auto mt-32 lg:mt-48 pt-16 lg:pt-20 border-t border-white/10 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16 lg:mb-20">
          <div className="col-span-1 lg:col-span-2">
            <h1 className="font-serif text-5xl lg:text-6xl font-light tracking-wide cursor-pointer text-white mb-6">Mary J.</h1>
            <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
              Capturing raw emotion, timeless romance, and editorial elegance. Based in NYC, shooting worldwide.
            </p>
          </div>
          
          <div className="flex flex-col space-y-4 text-sm mt-4 lg:mt-0">
            <p className="text-white text-[10px] tracking-[0.2em] uppercase font-bold mb-4">Explore</p>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Portfolio</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">About Mary</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Investment</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Client Stories</a>
          </div>
          
          <div className="flex flex-col space-y-4 text-sm mt-4 lg:mt-0">
            <p className="text-white text-[10px] tracking-[0.2em] uppercase font-bold mb-4">Socials</p>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Pinterest</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Vogue Italia</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors w-fit">Behance</a>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5">
          <p className="text-gray-500 text-[9px] tracking-widest uppercase">© {new Date().getFullYear()} Mary J. Photography. All rights reserved.</p>
          <div className="flex gap-8 text-gray-500 text-[9px] tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </motion.footer>

    </section>
  );
};

export default Contact;
