export const knowledgeBase = {
  profile: {
    name: "Saurav Jha",
    email: "jhasauav562@gmail.com",
    phones: ["7070847595", "9771382307"],
    github: "https://github.com/sauravzha",
    linkedin: "https://www.linkedin.com/in/saurav-jha-555b8a211/",
    location: "New Delhi, India",
    title: "Final-year Computer Science Engineering Student",
    summary: "Passionate about building innovative and practical solutions in Python, Artificial Intelligence, Machine Learning, and Web Development."
  },

  projects: [
    {
      title: "Virtual Floating Keyboard",
      short: "Advanced virtual keyboard with clipboard integration, auto-typing capabilities, and customizable typing speed control for enhanced productivity.",
      stack: ["Python", "Tkinter", "PyAutoGUI", "Pyperclip", "Keyboard", "Threading", "JSON"],
      github: "https://lnkd.in/gqWrKPwa",
      details: "Features include clipboard copy/paste functionality, auto-type into applications, adjustable typing speed control, comprehensive virtual key support, and pause/resume typing capabilities. Built with multi-threading for smooth performance.",
      technical: {
        autoType: "Uses PyAutoGUI library to simulate keyboard input. Threading ensures UI remains responsive while typing. Speed control implemented through configurable delays between keystrokes.",
        architecture: "Main GUI built with Tkinter. Background worker threads handle auto-typing tasks. Config persistence via JSON files.",
        keyFeatures: ["Clipboard integration via Pyperclip", "Virtual key mapping", "Speed control (0.01-1.0s delays)", "Pause/resume functionality"]
      }
    },
    {
      title: "Celestial Watch: NEO Tracker",
      short: "Advanced space data visualization platform for exploring comets and Near-Earth Objects with 3D orbital visualization and comprehensive risk assessment.",
      stack: ["Next.js", "TypeScript", "Three.js", "CesiumJS", "FastAPI", "PostgreSQL", "PostGIS", "Docker"],
      live: "https://lnkd.in/gNtZW4rD",
      github: "https://lnkd.in/gdRbNEk8",
      details: "Comprehensive NEO tracking system spanning 100 years of data with 3D orbital visualization using Three.js and CesiumJS. Features risk assessment using MOID, Torino & Palermo scales, and data export capabilities in CSV/JSON formats.",
      technical: {
        dataSources: "NASA JPL Horizons API, CNEOS (Center for Near-Earth Object Studies), Minor Planet Center datasets",
        orbitalMechanics: "Keplerian orbital elements computed in FastAPI backend. Ephemerides calculations use standard astronomical algorithms for position prediction.",
        visualization: "Three.js for desktop 3D rendering, CesiumJS for globe-based visualization. Real-time orbital path computation.",
        riskAssessment: "MOID (Minimum Orbit Intersection Distance), Torino Scale (0-10), Palermo Technical Scale for impact probability",
        database: "PostgreSQL with PostGIS extension for spatial queries. Stores orbital elements, observation data, and computed trajectories."
      }
    },
    {
      title: "Pneumonia Detection from X-Ray Images",
      short: "Advanced CNN-based diagnostic system for detecting pneumonia from chest X-ray images with high accuracy for medical professionals.",
      stack: ["Python", "TensorFlow", "Keras", "CNN", "Deep Learning", "Medical Imaging", "OpenCV"],
      github: "https://lnkd.in/g9zrjFdv",
      details: "Built using convolutional neural networks to classify chest X-ray images as 'PNEUMONIA' or 'NORMAL' as a diagnostic aid for medical professionals. Trained with Kaggle's dataset and includes comprehensive scripts for model training and prediction.",
      technical: {
        modelArchitecture: "Conv2D layers with ReLU activation → MaxPooling → Dropout (0.25) → Flatten → Dense(128, relu) → Dropout(0.5) → Dense(1, sigmoid). Binary classification.",
        dataset: "Kaggle Chest X-Ray Images (Pneumonia) - 5,863 JPEG images split into train/test/validation sets",
        preprocessing: "Images resized to 150x150, normalized (pixel values 0-1), data augmentation (rotation, zoom, flip)",
        training: "Adam optimizer, binary cross-entropy loss, 20-30 epochs, batch size 32",
        performance: "Validation accuracy ~92%, Precision/Recall optimized for medical use case"
      }
    },
    {
      title: "AI Virtual Mouse Using Hand Gesture",
      short: "Developed an AI-based virtual mouse system using hand gestures for cursor control, offering a touchless interface solution.",
      stack: ["Python", "OpenCV", "MediaPipe", "scikit-learn", "PyAutoGUI", "Machine Learning", "Computer Vision"],
      github: "https://github.com/sauravzha/AI-Virtual-Mouse",
      details: "Implemented machine learning algorithms to recognize and map hand gestures to mouse movements. This innovative accessibility solution enables computer control through intuitive hand gestures, eliminating the need for traditional input devices.",
      technical: {
        handTracking: "MediaPipe Hands library for real-time hand landmark detection (21 landmarks per hand)",
        gestureMappings: "Index finger up = cursor move, Index+thumb close = left click, Two fingers up = right click, Three fingers = scroll",
        cursorControl: "PyAutoGUI for system-level mouse control. Smoothing algorithm reduces jitter (exponential moving average)",
        performance: "30+ FPS on standard webcam, ~50ms latency from gesture to action"
      }
    },
    {
      title: "Drowsiness Detection System",
      short: "Real-time webcam-based fatigue detection system with audio-visual alerts for enhanced safety monitoring and accident prevention.",
      stack: ["HTML5", "JavaScript", "MediaPipe", "Tailwind CSS", "Computer Vision", "WebRTC", "TensorFlow.js"],
      live: "https://sauravzha.github.io/drowsiness-detection-system/",
      github: "https://github.com/sauravzha/drowsiness-detection-system",
      details: "Advanced browser-based application that monitors user fatigue via webcam using facial feature tracking through MediaPipe Face Mesh. Provides immediate audio-visual alerts to prevent accidents caused by driver fatigue, making roads safer through innovative web technology.",
      technical: {
        faceTracking: "MediaPipe Face Mesh detects 468 facial landmarks in real-time",
        drowsinessDetection: "Eye Aspect Ratio (EAR) algorithm - measures eye openness. EAR < threshold for N consecutive frames triggers alert",
        calibration: "User-specific baseline calibration for personalized detection",
        alerts: "Audio alarm + visual overlay. Adjustable sensitivity settings."
      }
    },
    {
      title: "Student Registration System",
      short: "Comprehensive student management system with CRUD operations, dynamic filtering, and fully responsive design for educational institutions.",
      stack: ["React.js", "JavaScript", "LocalStorage", "Responsive Design"],
      live: "https://student-registration-system-lemon.vercel.app/",
      details: "Full-featured student registration platform with complete CRUD functionality for courses and students, advanced dynamic filtering capabilities, and responsive design that works seamlessly across all devices."
    },
    {
      title: "Cyberbullying Detection System",
      short: "Built a machine learning model to detect instances of cyberbullying on social media platforms using NLP techniques.",
      stack: ["Python", "Machine Learning", "NLP", "Text Analysis", "scikit-learn", "NLTK"],
      details: "Utilized natural language processing techniques to analyze textual content and classify harmful or abusive language. The system helps identify cyberbullying instances across digital platforms to promote safer online environments.",
      technical: {
        nlpPipeline: "Text preprocessing (tokenization, stopword removal, lemmatization) → TF-IDF vectorization → Classification",
        models: "Tested multiple classifiers: Logistic Regression, SVM, Random Forest. Best: SVM with RBF kernel",
        features: "TF-IDF features, sentiment scores, toxicity markers, profanity detection",
        dataset: "Twitter/social media posts labeled as bullying/non-bullying"
      }
    },
    {
      title: "Automatic Real-Time Face Mask Detection",
      short: "Created a real-time system to detect whether individuals are wearing face masks using computer vision techniques.",
      stack: ["Python", "Computer Vision", "Machine Learning", "OpenCV", "TensorFlow"],
      details: "Implemented with Python, leveraging image processing algorithms and machine learning for accuracy. The system provides real-time detection capabilities for safety monitoring in various environments.",
      technical: {
        model: "MobileNetV2 as base model + custom dense layers for binary classification (mask/no-mask)",
        realTime: "OpenCV for video capture, TensorFlow for inference. Haar Cascade for face detection → crop → classify",
        performance: "95%+ accuracy, 30 FPS on CPU"
      }
    },
    {
      title: "Accident Prevention System in Vehicles",
      short: "Developed an IoT-based system for accident prevention in vehicles using sensors to monitor surroundings and activate braking systems.",
      stack: ["IoT", "Arduino", "C/C++", "Sensors", "Embedded Systems"],
      details: "The system monitors vehicle surroundings and uses sensors to prevent accidents by activating the braking system. Implemented using C/C++ and Arduino with real-time sensor data processing for enhanced automotive safety.",
      technical: {
        sensors: "Ultrasonic sensors (HC-SR04) for distance measurement, IR sensors for obstacle detection",
        logic: "If obstacle distance < safety threshold → trigger relay to activate brakes + alert buzzer",
        microcontroller: "Arduino Uno, real-time processing loop ~100ms"
      }
    }
  ],

  skills: {
    programmingLanguages: ["Python", "C/C++", "Java", "JavaScript", "TypeScript", "HTML5", "CSS3", "SQL", "Bash"],
    webDevelopment: ["Django", "Flask", "React.js", "Next.js", "Tailwind CSS", "Bootstrap", "REST APIs"],
    dataScience: ["NumPy", "pandas", "Matplotlib", "Seaborn", "Scikit-learn", "TensorFlow", "Keras", "OpenCV", "PyTorch", "NLTK"],
    databases: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
    tools: ["Git", "GitHub", "Docker", "Postman", "Jupyter Notebook", "VS Code", "PyCharm"],
    cloud: ["AWS (EC2, S3, Lambda)", "Google Cloud Platform", "Heroku", "Vercel", "Netlify"]
  },

  certifications: [
    { title: "Machine Learning Certification", provider: "Internshala" },
    { title: "TensorFlow Certification", provider: "Coursera" },
    { title: "AI Applications with Python & Flask", provider: "Coursera" },
    { title: "Data Visualization with Tableau", provider: "Coursera" },
    { title: "Discrete Mathematics", provider: "NPTEL" },
    { title: "Blockchain Technology", provider: "Coursera" },
    { title: "Ethical Hacking Fundamentals", provider: "Great Learning" }
  ],

  achievements: [
    "Best Project Award - 2nd Year Exhibition (among 50+ projects)",
    "Best Project Award - 3rd Year Exhibition",
    "Certificate of Appreciation - 6th Semester",
    "Best Singing Award at Bihar Cultural Feast",
    "District Cricket Player for Bihar",
    "Led college singing team (2 times) and theatre team (1 time)"
  ],

  workshops: [
    "Vega Microprocessor Workshop",
    "Lensathon - Creating Lenses for Snapchat",
    "Blockchain Technology Workshop",
    "Emerging Technologies Seminar"
  ]
};

export const quickResponses = {
  greeting: "Hi! I'm SauravBot, Saurav's portfolio assistant. I can help you learn about his projects, skills, certifications, and experience. Ask me anything!",

  projects: "Saurav has worked on diverse projects including:\n\n🚀 Celestial Watch - NEO tracking with 3D visualization\n🖱️ AI Virtual Mouse - Hand gesture control\n🫁 Pneumonia Detection - CNN-based X-ray classifier\n⌨️ Virtual Floating Keyboard - Advanced keyboard automation\n😴 Drowsiness Detection - Real-time fatigue monitoring\n\nWhich one would you like to know more about?",

  skills: "Saurav's core skills include:\n\n💻 Languages: Python, JavaScript, TypeScript, C++, Java\n🌐 Web: React, Next.js, Django, Flask, Tailwind CSS\n🤖 AI/ML: TensorFlow, PyTorch, Keras, OpenCV, NLP\n🗄️ Databases: PostgreSQL, MongoDB, MySQL\n☁️ Cloud: AWS, GCP, Docker\n\nWhat would you like to explore?",

  contact: `You can reach Saurav at:
📧 Email: jhasauav562@gmail.com
📱 Phone: 7070847595 / 9771382307
💼 LinkedIn: linkedin.com/in/saurav-jha-555b8a211/
🐙 GitHub: github.com/sauravzha
📍 Location: New Delhi, India`,

  resume: "I can help you download Saurav's resume. Would you like me to provide the download link?",

  certifications: "Saurav holds certifications in:\n\n✓ Machine Learning (Internshala)\n✓ TensorFlow (Coursera)\n✓ AI Applications with Python & Flask (Coursera)\n✓ Data Visualization with Tableau (Coursera)\n✓ Blockchain Technology (Coursera)\n✓ Ethical Hacking Fundamentals (Great Learning)\n✓ Discrete Mathematics (NPTEL)"
};
