import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Workflow from "./components/Workflow";
import Rates from "./components/Rates";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import ClientPortal from "./components/ClientPortal";
import LoginModal from "./components/LoginModal";
import { useState } from "react";

function App() {
  const [showPortal, setShowPortal] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  if (showPortal) {
    return <ClientPortal onBack={() => setShowPortal(false)} />;
  }

  return (
    <div className="w-full bg-primary-light min-h-screen">
      <Navbar onClientLogin={() => setShowLogin(true)} />
      
      {/* Spacer to prevent content from hiding behind the sticky navbar */}
      <div className="h-[60px] lg:h-[80px]"></div>
      
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Workflow />
        <Rates />
        <Reviews />
        <Contact />
      </main>

      {/* Secure Login Modal */}
      <LoginModal 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)} 
        onAuthenticated={() => {
          setShowLogin(false);
          setShowPortal(true);
        }} 
      />
    </div>
  );
}

export default App;
