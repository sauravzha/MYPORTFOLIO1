import React, { useState, useEffect } from 'react';
import { User, Github, Linkedin, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const roles = [
  'Software Engineer',
  'ML Enthusiast',
  'Full Stack Developer',
  'Python Developer',
  'AI Engineer',
  'Web Developer'
];

const AnimatedHero: React.FC = () => {
  const [currentRole, setCurrentRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) {
      setCurrentRole(roles.join(' | '));
      return;
    }

    let timeout: NodeJS.Timeout;
    const fullRole = roles[roleIndex];

    if (isTyping) {
      if (currentRole.length < fullRole.length) {
        timeout = setTimeout(() => {
          setCurrentRole(fullRole.slice(0, currentRole.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2200);
      }
    } else {
      if (currentRole.length > 0) {
        timeout = setTimeout(() => {
          setCurrentRole(currentRole.slice(0, -1));
        }, 30);
      } else {
        setIsTyping(true);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentRole, roleIndex, isTyping, isPaused, prefersReducedMotion]);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="mb-8 animate-fadeIn">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-red-600 neon-glow">
            <div className="w-full h-full bg-gradient-to-br from-red-600 to-purple-600 flex items-center justify-center">
              <User size={64} className="text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 holographic-title animate-slideUp">
            Saurav Jha
          </h1>

          <div className="relative min-h-[80px] flex items-center justify-center">
            <div
              className={`text-xl md:text-2xl text-gray-300 font-medium transition-all duration-300 ${
                isPaused ? 'scale-103 drop-shadow-lg' : ''
              }`}
              style={{
                animation: prefersReducedMotion ? 'none' : 'roleSlideIn 0.8s cubic-bezier(0.2, 0.9, 0.3, 1)',
                textShadow: '0 0 20px rgba(220, 38, 38, 0.5), 0 0 40px rgba(220, 38, 38, 0.3)'
              }}
            >
              {prefersReducedMotion ? (
                <span className="block space-y-2">
                  {roles.map((role, idx) => (
                    <span key={idx} className="block opacity-80 hover:opacity-100 transition-opacity">
                      {role}
                    </span>
                  ))}
                </span>
              ) : (
                <>
                  <span className="relative inline-block">
                    {currentRole}
                    <span
                      className="inline-block w-0.5 h-6 bg-red-500 ml-1 animate-pulse"
                      style={{
                        animation: isTyping ? 'blink 0.7s infinite' : 'none',
                        opacity: isTyping ? 1 : 0
                      }}
                    />
                  </span>
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-red-600 via-pink-500 to-purple-600 rounded-full animate-pulse"></div>
                </>
              )}
            </div>
          </div>

          {!prefersReducedMotion && (
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="mt-4 text-sm text-gray-500 hover:text-gray-300 transition-colors"
              aria-label={isPaused ? 'Resume animation' : 'Pause animation'}
            >
              {isPaused ? 'Resume animation' : 'Pause animation'}
            </button>
          )}

          <p className="text-lg text-gray-400 mt-8 animate-slideUp" style={{ animationDelay: '0.2s' }}>
            Building innovative solutions with cutting-edge technology
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8 animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <a href="mailto:jhasauav562@gmail.com" className="glassmorphism px-6 py-3 rounded-full hover:bg-gray-700/50 transition-all duration-300 flex items-center gap-2 neon-glow">
            <Mail size={20} />
            <span>jhasauav562@gmail.com</span>
          </a>
          <a href="tel:+917070845955" className="glassmorphism px-6 py-3 rounded-full hover:bg-gray-700/50 transition-all duration-300 flex items-center gap-2">
            <Phone size={20} />
            <span>+91 7070845955</span>
          </a>
          <div className="glassmorphism px-6 py-3 rounded-full flex items-center gap-2">
            <MapPin size={20} />
            <span>New Delhi, India</span>
          </div>
        </div>

        <div className="flex justify-center gap-6 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <a href="https://www.linkedin.com/in/saurav-jha-555b8a211/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-all duration-300 transform hover:scale-110">
            <Linkedin size={32} />
          </a>
          <a href="https://github.com/sauravzha" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-all duration-300 transform hover:scale-110">
            <Github size={32} />
          </a>
        </div>

        <div className="mt-8 animate-slideUp" style={{ animationDelay: '0.5s' }}>
          <a
            href="/Sauravresume (1) (1).pdf"
            download
            className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 neon-glow"
          >
            <ExternalLink size={20} />
            Download Resume
          </a>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        @keyframes roleSlideIn {
          0% {
            opacity: 0;
            transform: translateY(-8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scale-103 {
          transform: scale(1.03);
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AnimatedHero;
