import React, { useState } from 'react';
import { User, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Award, Code, BookOpen, Trophy } from 'lucide-react';
import { projects, skills, achievements, certifications, activities } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import StackSlideProjects from './StackSlideProjects';
import AnimatedHero from './AnimatedHero';
import ChatBot from './ChatBot';

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <AnimatedHero />

      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-4xl md:text-5xl font-bold mb-12 text-center holographic-title">
            About Me
          </h2>
          <div className="glassmorphism-card rounded-2xl p-8 md:p-12">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Hi, I'm <span className="text-red-400 font-semibold">Saurav Jha</span>, a final-year Computer Science Engineering student passionate about building innovative and practical solutions in Python, Artificial Intelligence, Machine Learning, and Web Development.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I've worked on diverse projects, from AI-powered applications (Virtual Mouse using Hand Gestures, Cyberbullying Detection, Real-Time Mask Detection) to IoT-driven systems (Automatic Braking System, Accident Prevention System) and modern web solutions (ticket-selling platform, interactive data visualization projects, and full-stack web apps). My curiosity for technology drives me to constantly learn, explore, and apply new tools in real-world projects.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              With certifications in Machine Learning, Data Visualization, Ethical Hacking, and AI Application Development, along with strong knowledge of Flask, Django, JavaScript, HTML, CSS, and SQL, I bring a solid foundation in both software engineering and web development.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Beyond academics, I have earned Best Project Awards for my innovative work and attended workshops on Microprocessors, Blockchain, and Emerging Technologies, helping me sharpen technical expertise and collaborative skills.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My goal is to contribute as a <span className="text-red-400 font-semibold">Python Developer / AI Engineer / Web Developer</span>, creating scalable, efficient, and meaningful solutions that make a real impact.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-4xl md:text-5xl font-bold mb-12 text-center holographic-title">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items], idx) => (
              <div key={category} className="glassmorphism-card rounded-2xl p-6 animate-slideUp" style={{ animationDelay: `${idx * 0.1}s` }}>
                <h3 className="text-2xl font-semibold mb-4 text-red-400">{category}</h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill, index) => (
                    <span key={index} className="skill-bubble text-red-300 font-medium floating" style={{ animationDelay: `${index * 0.1}s` }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <StackSlideProjects projects={projects} onProjectClick={setSelectedProject} />

      {/* Achievements Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-4xl md:text-5xl font-bold mb-12 text-center holographic-title">
            Achievements & Recognition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="glassmorphism-card rounded-2xl p-6 animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Trophy className="text-red-500 neon-glow" size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{achievement.title}</h3>
                    <p className="text-gray-300">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-4xl md:text-5xl font-bold mb-12 text-center holographic-title">
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="glassmorphism-card rounded-2xl p-6 animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <Award className="text-red-500 flex-shrink-0 neon-glow" size={24} />
                  <div>
                    <h3 className="font-semibold text-white mb-1">{cert.title}</h3>
                    <p className="text-gray-400 text-sm">{cert.provider}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-4xl md:text-5xl font-bold mb-12 text-center holographic-title">
            Extracurricular Activities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities.map((activity, index) => (
              <div key={index} className="glassmorphism-card rounded-2xl p-6 animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-start gap-4">
                  <Code className="text-red-500 flex-shrink-0 neon-glow" size={28} />
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{activity.title}</h3>
                    <p className="text-gray-300">{activity.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 mb-4">
            Built with React, TypeScript, and Tailwind CSS
          </p>
          <p className="text-gray-500">
            © 2025 Saurav Jha. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
};

export default Portfolio;
