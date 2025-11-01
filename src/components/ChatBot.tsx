import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Download, Github, ExternalLink, User, Bot } from 'lucide-react';
import { knowledgeBase, quickResponses } from '../data/knowledgeBase';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface QuickAction {
  label: string;
  icon: React.ReactNode;
  action: () => void;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(quickResponses.greeting);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBotMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'bot',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addUserMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const processQuery = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return quickResponses.greeting;
    }

    if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('phone') || lowerQuery.includes('reach')) {
      return quickResponses.contact;
    }

    if (lowerQuery.includes('skill')) {
      return quickResponses.skills;
    }

    if (lowerQuery.includes('certif')) {
      return quickResponses.certifications;
    }

    if (lowerQuery.includes('resume') || lowerQuery.includes('cv')) {
      return quickResponses.resume + "\n\n[Download Resume](/Sauravresume (1) (1).pdf)";
    }

    if (lowerQuery.includes('project')) {
      if (lowerQuery.includes('celestial') || lowerQuery.includes('neo') || lowerQuery.includes('orbit')) {
        const project = knowledgeBase.projects.find(p => p.title.includes('Celestial'));
        if (project && project.technical) {
          return `**${project.title}**\n\n${project.details}\n\n**Technical Details:**\n• Data Sources: ${project.technical.dataSources}\n• Orbital Mechanics: ${project.technical.orbitalMechanics}\n• Visualization: ${project.technical.visualization}\n• Risk Assessment: ${project.technical.riskAssessment}\n\n🔗 [Live Demo](${project.live}) | [GitHub](${project.github})`;
        }
      }

      if (lowerQuery.includes('pneumonia') || lowerQuery.includes('cnn') || lowerQuery.includes('x-ray')) {
        const project = knowledgeBase.projects.find(p => p.title.includes('Pneumonia'));
        if (project && project.technical) {
          return `**${project.title}**\n\n${project.details}\n\n**CNN Architecture:**\n${project.technical.modelArchitecture}\n\n**Dataset:** ${project.technical.dataset}\n**Training:** ${project.technical.training}\n**Performance:** ${project.technical.performance}\n\n🔗 [GitHub](${project.github})`;
        }
      }

      if (lowerQuery.includes('virtual') && (lowerQuery.includes('mouse') || lowerQuery.includes('gesture'))) {
        const project = knowledgeBase.projects.find(p => p.title.includes('Virtual Mouse'));
        if (project && project.technical) {
          return `**${project.title}**\n\n${project.details}\n\n**Technical Implementation:**\n• Hand Tracking: ${project.technical.handTracking}\n• Gesture Mappings: ${project.technical.gestureMappings}\n• Cursor Control: ${project.technical.cursorControl}\n• Performance: ${project.technical.performance}\n\n**Code Example:**\n\`\`\`python\nimport mediapipe as mp\nimport pyautogui\n\nmp_hands = mp.solutions.hands\nhands = mp_hands.Hands()\n\n# Detect hand landmarks\nresults = hands.process(frame)\nif results.multi_hand_landmarks:\n    landmarks = results.multi_hand_landmarks[0]\n    # Map index finger tip to cursor\n    index_tip = landmarks.landmark[8]\n    screen_x = int(index_tip.x * screen_width)\n    screen_y = int(index_tip.y * screen_height)\n    pyautogui.moveTo(screen_x, screen_y)\n\`\`\`\n\n🔗 [GitHub](${project.github})`;
        }
      }

      if (lowerQuery.includes('keyboard') || lowerQuery.includes('auto') || lowerQuery.includes('type')) {
        const project = knowledgeBase.projects.find(p => p.title.includes('Keyboard'));
        if (project && project.technical) {
          return `**${project.title}**\n\n${project.details}\n\n**How Auto-Type Works:**\n${project.technical.autoType}\n\n**Architecture:** ${project.technical.architecture}\n\n**Key Features:**\n${project.technical.keyFeatures.map(f => `• ${f}`).join('\n')}\n\n**Code Example:**\n\`\`\`python\nimport pyautogui\nimport threading\n\ndef auto_type(text, speed=0.05):\n    for char in text:\n        pyautogui.write(char)\n        time.sleep(speed)\n\n# Run in background thread\nthread = threading.Thread(target=auto_type, args=(text, speed))\nthread.start()\n\`\`\`\n\n🔗 [GitHub](${project.github})`;
        }
      }

      if (lowerQuery.includes('drowsy') || lowerQuery.includes('drowsiness') || lowerQuery.includes('fatigue')) {
        const project = knowledgeBase.projects.find(p => p.title.includes('Drowsiness'));
        if (project && project.technical) {
          return `**${project.title}**\n\n${project.details}\n\n**Technical Details:**\n• Face Tracking: ${project.technical.faceTracking}\n• Detection Algorithm: ${project.technical.drowsinessDetection}\n• Calibration: ${project.technical.calibration}\n• Alerts: ${project.technical.alerts}\n\n🔗 [Live Demo](${project.live}) | [GitHub](${project.github})`;
        }
      }

      return quickResponses.projects;
    }

    if (lowerQuery.includes('award') || lowerQuery.includes('achievement')) {
      return `**Achievements & Awards:**\n\n${knowledgeBase.achievements.map(a => `🏆 ${a}`).join('\n')}`;
    }

    if (lowerQuery.includes('workshop')) {
      return `**Workshops Attended:**\n\n${knowledgeBase.workshops.map(w => `📚 ${w}`).join('\n')}`;
    }

    if (lowerQuery.includes('education') || lowerQuery.includes('student') || lowerQuery.includes('degree')) {
      return `Saurav is a final-year Computer Science Engineering student with a strong academic background and hands-on project experience. He has earned Best Project Awards in both 2nd and 3rd year exhibitions and holds multiple industry certifications.`;
    }

    if (lowerQuery.includes('github')) {
      return `🐙 **GitHub Profile:** ${knowledgeBase.profile.github}\n\nExplore Saurav's complete project library with source code, documentation, and live demos!`;
    }

    return `I don't have specific information about "${query}" in my knowledge base. However, I can help you with:\n\n• Saurav's projects and technical details\n• Skills and technologies\n• Certifications and achievements\n• Contact information\n• Resume download\n\nTry asking about a specific project like "Celestial Watch" or "Pneumonia Detection", or ask me to "show projects" or "show skills"!`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userQuery = input.trim();
    setInput('');
    addUserMessage(userQuery);

    setIsTyping(true);
    setTimeout(() => {
      const response = processQuery(userQuery);
      addBotMessage(response);
      setIsTyping(false);
    }, 500 + Math.random() * 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions: QuickAction[] = [
    {
      label: 'View Resume',
      icon: <Download size={16} />,
      action: () => {
        addUserMessage('Show me the resume');
        setTimeout(() => {
          addBotMessage(quickResponses.resume + "\n\n[Download Resume](/Sauravresume (1) (1).pdf)");
        }, 300);
      }
    },
    {
      label: 'Show Projects',
      icon: <ExternalLink size={16} />,
      action: () => {
        addUserMessage('Show me all projects');
        setTimeout(() => {
          addBotMessage(quickResponses.projects);
        }, 300);
      }
    },
    {
      label: 'Open GitHub',
      icon: <Github size={16} />,
      action: () => {
        window.open(knowledgeBase.profile.github, '_blank');
      }
    },
    {
      label: 'Contact',
      icon: <User size={16} />,
      action: () => {
        addUserMessage('How can I contact Saurav?');
        setTimeout(() => {
          addBotMessage(quickResponses.contact);
        }, 300);
      }
    }
  ];

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-2xl transition-all duration-300 transform hover:scale-110 neon-glow z-50"
          aria-label="Open chat"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] glassmorphism-card rounded-2xl shadow-2xl flex flex-col z-50 animate-slideUp">
          <div className="glassmorphism border-b border-gray-700 p-4 flex justify-between items-center rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-purple-600 flex items-center justify-center">
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white">SauravBot</h3>
                <p className="text-xs text-gray-400">Portfolio Assistant</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.sender === 'user'
                      ? 'bg-red-600 text-white'
                      : 'glassmorphism text-gray-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap break-words">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="glassmorphism rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-700">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className="flex items-center gap-2 text-xs glassmorphism hover:bg-gray-700/50 px-3 py-2 rounded-full transition-all duration-300"
                >
                  {action.icon}
                  {action.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-gray-900/50 border border-gray-700 rounded-full px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors"
                aria-label="Chat input"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-full p-3 transition-colors"
                aria-label="Send message"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .fixed.bottom-6.right-6.w-96 {
            width: calc(100vw - 2rem);
            height: calc(100vh - 2rem);
            bottom: 1rem;
            right: 1rem;
          }
        }
      `}</style>
    </>
  );
};

export default ChatBot;
