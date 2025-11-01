import React from 'react';
import { User, Plus, Play } from 'lucide-react';

interface ProfileSelectionProps {
  onEnter: () => void;
}

const ProfileSelection: React.FC<ProfileSelectionProps> = ({ onEnter }) => {
  const generateParticles = () => {
    return Array.from({ length: 30 }, (_, i) => (
      <div
        key={i}
        className="particle"
        style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 6}s`,
          animationDuration: `${6 + Math.random() * 4}s`
        }}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Particle Background */}
      <div className="particles">
        {generateParticles()}
      </div>
      
      {/* Netflix-style background video effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10"></div>
      
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse floating"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-red-800 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000 floating"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gray-600 rounded-full mix-blend-multiply filter blur-2xl animate-pulse delay-500 floating"></div>
        <div className="absolute top-1/2 right-1/2 w-48 h-48 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-700 floating"></div>
      </div>
      
      {/* Netflix Logo Area */}
      <div className="absolute top-8 left-8 z-20">
        <div className="text-red-600 font-bold text-2xl tracking-wider holographic-title">PORTFOLIO</div>
      </div>
      
      {/* Header */}
      <div className="text-center mb-20 relative z-20 animate-fadeIn">
        <h1 className="text-6xl md:text-8xl font-bold holographic-title mb-6 tracking-tight">
         Curious? Take a Look
        </h1>
        <p className="text-gray-300 text-xl md:text-2xl font-light">Select a profile to continue</p>
      </div>
      
      {/* Profiles */}
      <div className="flex flex-wrap justify-center gap-12 relative z-20">
        {/* Main Profile */}
        <div 
          className="flex flex-col items-center cursor-pointer group transform transition-all duration-700 hover:scale-110 animate-slideUp floating"
          onClick={onEnter}
        >
          <div className="relative mb-4">
            {/* Profile Image Container */}
            <div className="w-36 h-36 md:w-44 md:h-44 bg-gradient-to-br from-red-600 via-red-500 to-red-700 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-red-500/60 transition-all duration-500 relative overflow-hidden neon-glow">
              {/* Profile Avatar */}
              <User size={72} className="text-white group-hover:scale-125 transition-transform duration-500 z-10" />
              
              {/* Hover Play Button */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center glassmorphism">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm neon-glow">
                  <Play size={24} className="text-white ml-1" fill="white" />
                </div>
              </div>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-red-600 to-red-400 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"></div>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white group-hover:text-red-400 transition-colors duration-300 mb-2">
            Saurav Jha
          </h2>
          <p className="text-gray-400 text-base group-hover:text-gray-300 transition-colors duration-300 text-center max-w-xs">
            AI/ML Engineer & Full-Stack Developer
          </p>
        </div>
        
        {/* Add Profile */}
        <div className="flex flex-col items-center cursor-pointer group transform transition-all duration-700 hover:scale-110 animate-slideUp delay-200 floating">
          <div className="relative mb-4">
            <div className="w-36 h-36 md:w-44 md:h-44 glassmorphism rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-gray-500/50 transition-all duration-500 border-2 border-gray-600 group-hover:border-gray-400">
              <Plus size={56} className="text-gray-400 group-hover:text-white transition-colors duration-300" />
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-400 group-hover:text-white transition-colors duration-300 mb-2">
            Add Profile
          </h2>
          <p className="text-gray-500 text-base group-hover:text-gray-400 transition-colors duration-300">
            Create New
          </p>
        </div>
      </div>
      
      {/* Manage Profiles Link */}
      <div className="absolute bottom-20 text-center z-20">
        <button className="text-gray-400 hover:text-white transition-colors duration-300 text-lg font-medium glassmorphism px-8 py-3 rounded-lg hover:neon-glow">
          Manage Profiles
        </button>
      </div>
      
      {/* Footer */}
      <div className="absolute bottom-8 left-8 text-gray-500 text-sm z-20">
        <p>Premium Developer Portfolio</p>
      </div>
      
      <div className="absolute bottom-8 right-8 text-gray-500 text-sm z-20">
        <p>© 2025 Saurav Jha</p>
      </div>
    </div>
  );
};

export default ProfileSelection;