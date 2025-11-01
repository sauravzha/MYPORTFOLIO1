import React, { useState, useEffect, useRef } from 'react';
import { Github, ExternalLink, Rocket } from 'lucide-react';

interface Project {
  title: string;
  image: string;
  technologies: string[];
  description: string;
  details?: string;
  liveLink?: string;
  githubLink?: string;
}

interface StackSlideProjectsProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
}

const techLogos: { [key: string]: string } = {
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'React.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  'Django': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
  'Flask': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
  'TensorFlow': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
  'PostgreSQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  'MongoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'Docker': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
  'HTML5': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'CSS3': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg',
  'Bootstrap': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
  'Three.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg',
  'FastAPI': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
  'Arduino': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg',
  'C/C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
};

const getTechLogo = (tech: string): string | null => {
  for (const [key, logo] of Object.entries(techLogos)) {
    if (tech.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(tech.toLowerCase())) {
      return logo;
    }
  }
  return null;
};

const StackSlideProjects: React.FC<StackSlideProjectsProps> = ({ projects, onProjectClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => {
              const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
              if (!prev.includes(cardIndex)) {
                return [...prev, cardIndex];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = containerRef.current?.querySelectorAll('.stack-card');
    cards?.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, [projects]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-black to-blue-900/10"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-slideUp">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 relative inline-block">
            <span className="holographic-title">Projects That Inspire Innovation</span>
            <span className="ml-3 inline-block animate-pulse">🚀</span>
            <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 rounded-full animate-pulse"></div>
          </h2>
          <p className="text-xl text-gray-300 mt-8 max-w-3xl mx-auto">
            A curated collection of projects blending innovation, design, and technology.
          </p>
        </div>

        <div className="hidden md:block">
          <div className="relative" style={{ height: '600px' }}>
            <div className="absolute inset-0 flex items-center justify-center" ref={containerRef}>
              {projects.map((project, index) => {
                const offset = (index - currentIndex + projects.length) % projects.length;
                const isVisible = offset <= 2;
                const zIndex = projects.length - offset;
                const scale = 1 - offset * 0.05;
                const translateY = offset * 20;
                const translateX = offset * 30;
                const opacity = offset === 0 ? 1 : 0.6 - offset * 0.2;
                const isInView = visibleCards.includes(index);

                return (
                  <div
                    key={index}
                    data-index={index}
                    className={`stack-card absolute w-full max-w-2xl transition-all duration-700 ease-out cursor-pointer ${isInView ? 'animate-in' : ''}`}
                    style={{
                      zIndex,
                      transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                      opacity: isVisible ? opacity : 0,
                      pointerEvents: offset === 0 ? 'auto' : 'none',
                    }}
                    onClick={() => offset === 0 && onProjectClick(project)}
                  >
                    <div className="glassmorphism-card rounded-3xl overflow-hidden group transition-all duration-500 hover:scale-105 hover:rotate-1">
                      <div className="relative h-72 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                        <div className="absolute top-4 right-4 glassmorphism px-4 py-2 rounded-full">
                          <span className="text-white text-sm font-semibold">Featured</span>
                        </div>
                      </div>

                      <div className="p-8">
                        <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-gradient transition-all">
                          {project.title}
                        </h3>
                        <p className="text-gray-300 mb-6 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-gray-400 mb-3">Tech Stack</h4>
                          <div className="flex flex-wrap gap-3">
                            {project.technologies.slice(0, 5).map((tech, idx) => {
                              const logo = getTechLogo(tech);
                              return (
                                <div
                                  key={idx}
                                  className="skill-bubble-with-icon"
                                  title={tech}
                                >
                                  {logo && (
                                    <img src={logo} alt={tech} className="skill-icon" />
                                  )}
                                  <span className="text-red-300 font-medium text-sm">{tech}</span>
                                </div>
                              );
                            })}
                            {project.technologies.length > 5 && (
                              <div className="skill-bubble-with-icon">
                                <span className="text-gray-400 text-sm">+{project.technologies.length - 5} more</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex gap-4">
                          {project.liveLink && (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 neon-glow"
                            >
                              <ExternalLink size={18} />
                              Live Demo
                            </a>
                          )}
                          {project.githubLink && (
                            <a
                              href={project.githubLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-2 glassmorphism hover:bg-gray-700/50 px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                            >
                              <Github size={18} />
                              Source
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center items-center gap-6 mt-12">
            <button
              onClick={goToPrev}
              className="glassmorphism hover:bg-gray-700/50 p-4 rounded-full transition-all duration-300 neon-glow"
              aria-label="Previous project"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-3">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? 'w-12 h-3 bg-red-600 neon-glow'
                      : 'w-3 h-3 bg-gray-600 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              className="glassmorphism hover:bg-gray-700/50 p-4 rounded-full transition-all duration-300 neon-glow"
              aria-label="Next project"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="md:hidden space-y-8" ref={containerRef}>
          {projects.map((project, index) => (
            <div
              key={index}
              data-index={index}
              className={`stack-card ${visibleCards.includes(index) ? 'animate-in' : ''}`}
              onClick={() => onProjectClick(project)}
            >
              <div className="glassmorphism-card rounded-3xl overflow-hidden">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech, idx) => {
                        const logo = getTechLogo(tech);
                        return (
                          <div
                            key={idx}
                            className="skill-bubble-with-icon text-xs"
                            title={tech}
                          >
                            {logo && (
                              <img src={logo} alt={tech} className="skill-icon w-4 h-4" />
                            )}
                            <span className="text-red-300 font-medium">{tech}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
                      >
                        <ExternalLink size={16} />
                        Live
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-2 glassmorphism hover:bg-gray-700/50 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <p className="text-gray-400 text-lg mb-4">
            Explore my complete project library on GitHub
          </p>
          <a
            href="https://github.com/sauravzha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 glassmorphism hover:bg-gray-700/50 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 neon-glow"
          >
            <Github size={24} />
            Visit GitHub Profile
            <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default StackSlideProjects;
