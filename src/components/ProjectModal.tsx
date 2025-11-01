import React, { useEffect } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';

interface ProjectModalProps {
  project: {
    title: string;
    image: string;
    technologies: string[];
    description: string;
    details?: string;
    liveLink?: string;
    githubLink?: string;
  };
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div className="glassmorphism-card rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300 animate-slideUp">
        {/* Header */}
        <div className="sticky top-0 glassmorphism border-b border-gray-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl md:text-3xl font-bold holographic-title">{project.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors duration-200 p-2 hover:bg-gray-800 rounded-full neon-glow"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Hero Image */}
          <div className="h-64 md:h-80 rounded-xl mb-6 relative overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <h3 className="absolute bottom-6 left-6 text-3xl md:text-4xl font-bold text-white holographic-title">
              {project.title}
            </h3>
            <div className="absolute top-4 right-4 glassmorphism px-3 py-1 rounded-full neon-glow">
              <span className="text-white text-sm">Featured Project</span>
            </div>
          </div>

          {/* Technologies */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-3">Technologies Used</h3>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span key={index} className="skill-bubble text-red-300 font-medium floating" style={{ animationDelay: `${index * 0.1}s` }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-3">Project Overview</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              {project.description}
            </p>
          </div>

          {/* Additional Details */}
          {project.details && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-white mb-3">Technical Details</h3>
              <p className="text-gray-300 leading-relaxed">
                {project.details}
              </p>
            </div>
          )}

          {/* Key Features */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-3">Key Features</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 neon-glow"></div>
                <span>Advanced machine learning algorithms for accurate detection and prediction</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 neon-glow"></div>
                <span>Real-time processing capabilities with optimized performance</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 neon-glow"></div>
                <span>User-friendly interface with intuitive controls and feedback</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0 neon-glow"></div>
                <span>Scalable architecture designed for production deployment</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 neon-glow"
              >
                <ExternalLink size={20} />
                View Live Demo
              </a>
            )}
            {project.githubLink && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 glassmorphism hover:bg-gray-700/50 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                <Github size={20} />
                View Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;