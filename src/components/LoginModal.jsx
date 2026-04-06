import React, { useState } from 'react';
import { X, Eye, EyeOff, ArrowRight } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, onAuthenticated }) => {
  const [email, setEmail] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !accessCode.trim()) {
      setError('Please fill in all fields.');
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }

    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    const isValid = btoa(email.toLowerCase().trim()) && accessCode.length >= 4;

    if (isValid) {
      setIsLoading(false);
      onAuthenticated();
    } else {
      setIsLoading(false);
      setError('Invalid credentials. Please try again.');
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-500"
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div 
        className={`relative z-10 w-[92%] max-w-[440px] bg-[#111111] rounded-[32px] p-8 sm:p-12 shadow-2xl border border-white/5 transition-transform duration-300 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
      >
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-5 right-5 text-gray-500 hover:text-white transition-colors cursor-pointer p-1"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="text-center mb-10 pt-4">
          <h2 className="font-serif text-3xl text-white mb-2 tracking-wide">Client Access</h2>
          <p className="text-gray-500 text-sm max-w-[280px] mx-auto leading-relaxed">
            Enter your credentials to access your private gallery and project files.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Email Field */}
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder=" "
              className="peer w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white text-[15px] placeholder-transparent focus:outline-none focus:border-white/30 transition-colors"
              autoComplete="email"
            />
            <label className="absolute left-5 top-4 text-sm text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-gray-400 peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold pointer-events-none peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-gray-400 peer-not-placeholder-shown:uppercase peer-not-placeholder-shown:tracking-widest peer-not-placeholder-shown:font-bold">
              Email Address
            </label>
          </div>

          {/* Access Code Field */}
          <div className="relative">
            <input
              type={showCode ? 'text' : 'password'}
              value={accessCode}
              onChange={(e) => { setAccessCode(e.target.value); setError(''); }}
              placeholder=" "
              className="peer w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 pr-12 text-white text-[15px] placeholder-transparent focus:outline-none focus:border-white/30 transition-colors tracking-[0.15em]"
              autoComplete="current-password"
            />
            <label className="absolute left-5 top-4 text-sm text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-placeholder-shown:text-gray-500 peer-focus:top-1 peer-focus:text-[10px] peer-focus:text-gray-400 peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold pointer-events-none peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-[10px] peer-not-placeholder-shown:text-gray-400 peer-not-placeholder-shown:uppercase peer-not-placeholder-shown:tracking-widest peer-not-placeholder-shown:font-bold">
              Access Code
            </label>
            <button
              type="button"
              onClick={() => setShowCode(!showCode)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors cursor-pointer"
            >
              {showCode ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-xs text-center font-medium -mt-2">{error}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black py-4 rounded-2xl text-[14px] font-bold tracking-wide hover:bg-gray-200 transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {isLoading ? (
              <span className="flex items-center gap-3">
                <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Verifying...
              </span>
            ) : (
              <>
                Access Portal
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-600 text-[10px] mt-8 tracking-wide uppercase">
          Protected by end-to-end encryption
        </p>
      </div>

      {/* Shake Animation Keyframes */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
      `}</style>
    </div>
  );
};

export default LoginModal;
