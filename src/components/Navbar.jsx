import { useState, useEffect } from 'react';

const Navbar = ({ onClientLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm' : 'bg-white'}`}>
        <div className="w-full flex items-center justify-between h-[60px] lg:h-[80px]">
          
          {/* Left: Logo */}
          <div className="pl-6 lg:pl-16 flex-shrink-0">
            <a href="#" className="font-signature text-3xl lg:text-4xl text-primary-dark tracking-wider">
              Mary I.
            </a>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-10 text-[15px] font-medium text-text-muted">
            <a href="#about" className="hover:text-primary-dark smooth-transition">About me</a>
            <a href="#portfolio" className="hover:text-primary-dark smooth-transition">Portfolio</a>
            <a href="#workflow" className="hover:text-primary-dark smooth-transition">Workflow</a>
            <a href="#rates" className="hover:text-primary-dark smooth-transition">Rates</a>
            <a href="#reviews" className="hover:text-primary-dark smooth-transition">Reviews</a>
            <a href="#contact" className="hover:text-primary-dark smooth-transition">Contact</a>
            <button onClick={onClientLogin} className="hover:text-primary-dark smooth-transition font-bold cursor-pointer flex items-center lg:ml-8 gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
               Login
            </button>
          </div>

          {/* Right: Contact Info (Desktop) */}
          <div className="hidden lg:flex items-center h-full text-[15px] font-medium border-l border-gray-200">
            <div className="px-8 h-full flex items-center justify-center text-text-main">
              New York
            </div>
            <div className="px-10 h-full flex items-center justify-center border-l border-gray-200 text-text-main shadow-sm">
              +1 234 567 89 00
            </div>
          </div>

          {/* Hamburger Menu Icon (Mobile & Tablet) */}
          <div className="lg:hidden pr-6">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-primary-dark focus:outline-none transition-transform duration-300"
            >
              {isMobileMenuOpen ? (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Dropdown Menu */}
        <div 
          className={`lg:hidden absolute top-[60px] left-0 w-full bg-white shadow-md transition-all duration-300 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-[500px] border-t border-gray-100 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="flex flex-col px-6 py-4 space-y-2 text-[15px] font-medium text-text-muted">
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary-dark block py-2 border-b border-gray-50">About me</a>
            <a href="#portfolio" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary-dark block py-2 border-b border-gray-50">Portfolio</a>
            <a href="#workflow" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary-dark block py-2 border-b border-gray-50">Workflow</a>
            <a href="#rates" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary-dark block py-2 border-b border-gray-50">Rates</a>
            <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary-dark block py-2 border-b border-gray-50">Reviews</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary-dark block py-2 border-b border-gray-50">Contact</a>
            <button 
              onClick={() => { setIsMobileMenuOpen(false); onClientLogin(); }} 
              className="hover:text-primary-dark py-2 border-b border-gray-50 text-left font-bold cursor-pointer flex items-center gap-2"
            >
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
               Login
            </button>
            
            <div className="pt-4 pb-2 text-primary-dark font-semibold">
              <p>New York</p>
              <p className="mt-1">+1 234 567 89 00</p>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
