import React, { useState, useEffect } from 'react';
import { User, Plus, Play, Info, ExternalLink, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import ProfileSelection from './components/ProfileSelection';
import Portfolio from './components/Portfolio';

function App() {
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleEnterPortfolio = () => {
    setIsLoading(true);
    setTimeout(() => {
      setShowPortfolio(true);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {isLoading && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-red-600"></div>
        </div>
      )}
      
      {!showPortfolio && !isLoading && (
        <ProfileSelection onEnter={handleEnterPortfolio} />
      )}
      
      {showPortfolio && (
        <Portfolio />
      )}
    </div>
  );
}

export default App;