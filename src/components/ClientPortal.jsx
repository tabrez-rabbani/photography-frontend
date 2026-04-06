import React, { useState, useRef } from 'react';
import { UploadCloud, CheckCircle, X, Lock, ArrowLeft } from 'lucide-react';

const ClientPortal = ({ onBack }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-black font-sans relative z-50">
      
      {/* Portal Navbar */}
      <nav className="w-full bg-white border-b border-gray-200 px-6 lg:px-12 py-5 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Lock size={18} className="text-gray-400" />
          <h1 className="font-serif text-2xl tracking-wide">Mary J. <span className="font-sans text-xs tracking-widest text-gray-500 uppercase ml-2">Secure Portal</span></h1>
        </div>
        <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors font-medium cursor-pointer">
          <ArrowLeft size={16} />
          Back to Website
        </button>
      </nav>

      <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-serif mb-2">Welcome back, Sophia.</h2>
          <p className="text-gray-500 text-sm">Manage your gallery downloads and project uploads securely.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Download Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-xs tracking-[0.2em] font-bold text-gray-500 uppercase">Your Deliverables</h3>
            
            {/* Gallery Card */}
            <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 relative overflow-hidden group">
              {/* Cover Image */}
              <div className="w-full sm:w-[220px] h-[160px] sm:h-auto rounded-2xl overflow-hidden bg-gray-200 shrink-0">
                <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=500" alt="Wedding Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              
              {/* Details */}
              <div className="flex flex-col justify-center py-2 flex-grow pr-4">
                <div className="inline-block px-3 py-1 bg-green-50 text-green-700 text-[10px] font-bold tracking-widest uppercase rounded-full w-fit mb-3">Ready</div>
                <h4 className="font-serif text-2xl mb-1">Central Park Engagement</h4>
                <p className="text-sm text-gray-500 mb-6">Shot on October 14, 2025 • 420 High-Res Images</p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto">
                  <button className="w-full sm:w-auto flex items-center justify-center bg-black text-white px-6 py-3 rounded-full text-sm font-bold tracking-wide hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap">
                    Download ZIP <span className="font-normal opacity-70 ml-1">(2.1 GB)</span>
                  </button>
                  <button className="w-full sm:w-auto text-sm text-gray-500 font-medium hover:text-black transition-colors cursor-pointer whitespace-nowrap">
                    View Web Gallery
                  </button>
                </div>
              </div>
            </div>

            {/* Earlier Shoots dummy row */}
            <div className="bg-white rounded-[20px] p-6 shadow-sm border border-gray-100 flex justify-between items-center mt-2 opacity-60 grayscale">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                   <Lock size={16} className="text-gray-400" />
                </div>
                <div>
                  <h5 className="font-bold text-sm">Initial Consultation Notes</h5>
                  <p className="text-xs text-gray-500">August 2025 • Expired Link</p>
                </div>
              </div>
              <button disabled className="text-xs text-gray-400 font-bold tracking-wide uppercase">Archived</button>
            </div>
          </div>

          {/* Right Column: Upload Files (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
             <h3 className="text-xs tracking-[0.2em] font-bold text-gray-500 uppercase">Upload Resources</h3>
             
             {/* Dropzone */}
             <div 
               className={`bg-white border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center text-center transition-colors
                 ${isDragging ? 'border-black bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}
               onDragOver={handleDragOver}
               onDragLeave={handleDragLeave}
               onDrop={handleDrop}
             >
               <input type="file" ref={fileInputRef} className="hidden" multiple />
               
               <div className="w-16 h-16 bg-[#f8f9fa] rounded-full flex items-center justify-center mb-6">
                 <UploadCloud size={28} className="text-black" />
               </div>
               
               <h4 className="font-bold text-base mb-2">Drag and drop files here</h4>
               <p className="text-xs text-gray-500 mb-8 max-w-[200px] leading-relaxed">Please upload your signed contract, shot list, or inspiration moodboards.</p>
               
               <button 
                 onClick={() => fileInputRef.current?.click()}
                 className="px-8 py-3 bg-white border border-gray-200 text-black rounded-full text-xs font-bold tracking-widest uppercase hover:border-black transition-colors shadow-sm cursor-pointer"
               >
                 Browse Files
               </button>
             </div>

             {/* Uploaded Files List */}
             <div className="flex flex-col gap-3 mt-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Recently Uploaded</h4>
                
                {/* File Item 1 */}
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center shrink-0 border border-gray-200">
                    <span className="text-[10px] font-bold text-gray-500 uppercase">PDF</span>
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold truncate">Signed_Contract_Sophia_James.pdf</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">1.2 MB • Oct 10</p>
                  </div>
                  <CheckCircle size={18} className="text-green-500 shrink-0" />
                </div>

                {/* File Item 2 */}
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 shadow-sm border border-gray-200">
                    <img src="https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?w=100" alt="Preview" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-bold truncate">Pinterest_Moodboard_V2.jpg</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5">4.8 MB • Just Now</p>
                  </div>
                  <button className="shrink-0 p-1 hover:bg-gray-100 rounded-full cursor-pointer transition-colors text-gray-400 hover:text-red-500">
                     <X size={16} />
                  </button>
                </div>
             </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ClientPortal;
