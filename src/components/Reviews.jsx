import React from 'react';

const QuoteSolid = ({ className }) => <span className={`font-serif text-5xl lg:text-7xl text-black leading-none ${className}`}>”</span>;
const QuoteHollow = ({ className }) => <span className={`font-serif text-5xl lg:text-7xl text-transparent leading-none ${className}`} style={{ WebkitTextStroke: '2px black' }}>”</span>;
const Stars = ({ className, vertical }) => (
  <div className={`flex ${vertical ? 'flex-col space-y-1' : 'gap-1'} text-black text-[12px] tracking-widest ${className}`}>
    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
  </div>
);

const Reviews = () => {
  return (
    <section id="reviews" className="w-full bg-[#eaeaea] text-black py-20 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">

        {/* Top Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-16 lg:mb-24">
          
          {/* Card 1: Jane Doe */}
          <div className="bg-white rounded-[20px] rounded-tr-[100px] p-6 lg:p-8 pb-8 shadow-sm relative flex flex-col justify-between mt-12 lg:mt-16 min-h-[280px]">
            {/* Avatar */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-[70px] h-[90px] z-10">
               <img 
                 src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" 
                 alt="Jane" 
                 className="w-full h-full object-cover grayscale rounded-t-full"
                 style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }}
               />
            </div>
            
            {/* Quote placed in the carved out top-right space */}
            <div className="absolute top-2 right-2 sm:right-6">
              <QuoteSolid className="text-5xl lg:text-6xl" />
            </div>
            
            <div className="text-center mt-12">
              <h4 className="text-[16px] font-bold mb-2">Jane Doe</h4>
              <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi</p>
            </div>
            <Stars className="mt-4 justify-center" />
          </div>

          {/* Card 2: John Doe */}
          <div className="bg-white rounded-[20px] rounded-bl-[80px] p-6 lg:p-8 shadow-sm relative flex flex-col justify-between min-h-[280px]">
            <div>
              <h4 className="text-[16px] font-bold mb-2">John Doe</h4>
              <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed mb-4 font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi</p>
            </div>
            
            <div className="flex justify-between items-end mt-4">
              {/* Image correctly sized, no rounded borders */}
              <div className="w-[60px] h-[75px] lg:w-[65px] lg:h-[80px] overflow-hidden bg-transparent mb-[-10px] z-10">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" alt="John" className="w-full h-full object-cover grayscale object-top drop-shadow-sm rounded-none" />
              </div>
              
              {/* Stars and Quote stacked right next to the image */}
              <div className="flex flex-col items-center ml-2 mb-2">
                <QuoteHollow className="text-5xl lg:text-6xl -mb-2" />
                <Stars className="mt-2" />
              </div>
              
              {/* Spacer spacing the elements cleanly in space right */}
              <div className="flex-1 w-2"></div>
            </div>
          </div>

          {/* Card 3: Fanny Price */}
          <div className="relative flex flex-col items-center justify-center mt-12 lg:mt-20 w-[92%] sm:w-[95%] lg:w-[90%] mx-auto pb-12 lg:pb-10">
            <div className="bg-white rounded-[60px] py-8 px-8 sm:px-10 pr-12 lg:pr-16 shadow-sm w-full relative h-[180px] flex flex-col justify-center">
              <h4 className="text-[17px] font-bold text-center mb-2 tracking-wide text-black">Fanny Price</h4>
              <p className="text-[12px] sm:text-[13px] text-gray-500 text-center leading-relaxed max-w-[200px] mx-auto font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh.</p>
              
              {/* Vertical Stars on far right */}
              <div className="absolute right-4 lg:right-6 top-1/2 transform -translate-y-1/2">
                <Stars vertical={true} className="text-[14px]" />
              </div>
            </div>
            
            {/* Avatar overlapping bottom left */}
            <div className="absolute -left-2 -bottom-6 lg:-left-10 lg:-bottom-4 w-[75px] h-[75px] lg:w-[90px] lg:h-[90px] rounded-full overflow-hidden bg-gray-200 z-10 shadow-md">
               <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150" alt="Fanny" className="w-full h-full object-cover grayscale object-top" />
            </div>
            
            {/* Solid Quote directly below */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
               <QuoteSolid className="text-6xl" />
            </div>
          </div>

          {/* Card 4: Michael Brown */}
          <div className="relative mt-16 sm:mt-20 lg:mt-0 min-h-[300px] w-[90%] sm:w-full mx-auto">
             {/* Offset Border */}
             <div className="absolute inset-0 border border-black rounded-[50px] transform translate-x-3 -translate-y-3 lg:translate-x-4 lg:-translate-y-4 pointer-events-none"></div>
             
             <div className="relative z-10 bg-white rounded-[50px] rounded-bl-[90px] p-6 sm:p-8 shadow-sm h-full flex flex-col justify-center min-h-[300px]">
               <div className="absolute top-4 left-6">
                 <QuoteSolid />
               </div>
               
               <div className="text-center mt-6">
                 <h4 className="text-[16px] font-bold mb-2">Michael Brown</h4>
                 <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam.</p>
               </div>
               
               <div className="flex justify-center mt-8">
                 <Stars />
               </div>
               
               {/* Overflowing Avatar placed top right */}
               <div className="absolute -top-6 -right-2 lg:-right-6 w-[55px] h-[55px] lg:w-16 lg:h-16 rounded-full overflow-hidden outline outline-[3px] outline-[#eaeaea] bg-gray-200 shadow-sm">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" alt="Michael" className="w-full h-full object-cover grayscale object-top" />
               </div>
             </div>
          </div>

        </div>

        {/* Bottom Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 lg:items-end pl-0 lg:pl-12">
          
          {/* Card 5: Nelly Dean */}
          <div className="bg-white rounded-[40px] rounded-tl-[80px] p-8 shadow-sm relative min-h-[250px] flex flex-col justify-center lg:mt-20">
            <div className="absolute -bottom-16 -left-8">
               <QuoteSolid className="text-7xl" />
            </div>
            
            <Stars className="justify-center mb-6" />
            
            <div className="text-center flex-grow">
              <h4 className="text-[16px] font-bold mb-2">Nelly Dean</h4>
              <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet.</p>
            </div>
            
            <div className="absolute -bottom-4 right-8 w-14 h-16 rounded-tl-[40px] rounded-tr-[40px] rounded-br-[40px] rounded-bl-sm overflow-hidden border-[4px] border-[#eaeaea] bg-gray-200">
              <img src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150" alt="Nelly" className="w-full h-full object-cover grayscale" />
            </div>
          </div>

          {/* Card 6: James Smith */}
          <div className="bg-white rounded-[40px] p-8 shadow-sm relative mt-24 lg:mt-20 min-h-[260px] flex flex-col justify-end pb-8 mx-auto w-[95%] lg:w-[100%]">
            {/* Top Masked Avatar */}
            <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-24 h-32 overflow-hidden z-10">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150" alt="James Smith" className="w-full h-full object-cover grayscale rounded-t-full" style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }} />
            </div>
            
            {/* Hollow Quote Top Left */}
            <div className="absolute top-6 left-6 opacity-40">
               <QuoteHollow className="text-5xl" />
            </div>
            
            <div className="text-center mb-6 z-20 relative pt-10">
              <h4 className="text-[18px] font-bold mb-2 text-black tracking-wide">James Smith</h4>
              <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed mx-auto max-w-[180px] font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
            </div>
            
            {/* Bottom elements: Circle and Stars */}
            <div className="flex justify-between items-center px-2 sm:px-4 w-full mt-auto">
              <div className="w-8 h-8 rounded-full border border-gray-400"></div>
              <Stars />
            </div>
          </div>

          {/* Col 3: James & Sibyl */}
          <div className="flex flex-col gap-10 mt-20 lg:mt-6 relative w-full">
            
            {/* Huge Avatar bridging the gap on the left */}
            {/* Carefully offset so it does not crop horribly out of narrow screens */}
            <div className="absolute -left-2 sm:-left-10 lg:-left-28 -top-6 lg:-top-16 w-[120px] h-[160px] sm:w-[140px] sm:h-[180px] lg:w-[180px] lg:h-[240px] z-20 pointer-events-none">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200" alt="James Vane Avatar" className="w-full h-full object-cover grayscale rounded-t-[100px]" style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }} />
            </div>

            {/* James Vane Card */}
            <div className="relative flex justify-end w-full pt-6 lg:pt-0">
              <div className="bg-white rounded-[40px] rounded-br-[60px] p-6 lg:p-10 pl-[85px] sm:pl-24 lg:pl-16 shadow-sm relative z-10 w-[96%] lg:w-[100%] ml-auto flex flex-col items-center">
                <h4 className="text-[16px] font-bold mb-2 lg:text-left text-center">James Vane</h4>
                <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed mb-4 max-w-[160px] text-center lg:text-left font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                <div className="flex justify-center lg:justify-start">
                  <Stars />
                </div>
              </div>
            </div>

            {/* Sibyl Vane Card */}
            <div className="relative w-full flex justify-end">
              <div className="bg-white rounded-tl-[60px] rounded-tr-[20px] rounded-br-[40px] rounded-bl-[20px] p-8 shadow-sm w-[92%] lg:w-[90%] relative ml-auto">
                <div className="flex flex-col items-center">
                  <h4 className="text-[16px] font-bold mb-2 text-center">Sibyl Vane</h4>
                  <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed text-center max-w-[180px] font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                </div>
                
                {/* Tiny Avatar */}
                <div className="absolute -bottom-5 left-3 sm:left-4 lg:left-6 w-[55px] h-[70px] overflow-hidden bg-gray-200 shadow-sm border-[3px] border-[#eaeaea]">
                   <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100" alt="Sibyl" className="w-full h-full object-cover grayscale object-top" />
                </div>
              </div>
            </div>

          </div>

          {/* Card 8: Henry Wotton */}
          <div className="bg-white rounded-[30px] rounded-tl-[60px] rounded-tr-lg rounded-bl-sm rounded-br-[60px] p-8 shadow-sm relative min-h-[220px] flex flex-col justify-center mt-20 lg:mb-16 w-[92%] ml-auto lg:w-full lg:ml-6">
            <div className="absolute -top-10 -left-6 sm:-left-8">
               <QuoteSolid className="text-6xl" />
            </div>
            
            <div className="absolute -bottom-6 -left-4 sm:-left-6 w-[70px] h-[70px] rounded-full overflow-hidden border-4 border-[#eaeaea] bg-gray-200">
               <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150" alt="Henry" className="w-full h-full object-cover grayscale object-top" />
            </div>
            
            <div className="text-right pl-4 sm:pl-8">
              <h4 className="text-[16px] font-bold mb-2">Henry Wotton</h4>
              <p className="text-[12px] sm:text-[13px] text-gray-500 leading-relaxed mb-4 font-medium">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
              <Stars className="justify-end" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Reviews;
