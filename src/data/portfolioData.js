export const personalInfo = {
  name: 'Barshana Bhattarai',
  initials: 'BB',
  role: 'BIT STUDENT | ASPIRING DEVELOPER | CREATIVE LEARNER',
  location: 'Nepal',
  profileImage: '/images/profile.png',
  introduction:
    "I'm a third-year Information Technology student exploring the world of software development, design, and technology. I enjoy learning new skills, building meaningful projects, and turning creative ideas into digital experiences.",
  resumeFile: null,
  socialLinks: {
    github: null,
    linkedin: null,
  },
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const portfolioData = {
  ...personalInfo,
  about: {
    biography: [
      "I am Barshana Bhattarai, currently pursuing my Bachelor's degree in Information Technology (BIT) at Model Institute of Technology, Nepal.",
      'As a third-year student, I am developing my knowledge and practical skills in software development, full-stack development, and UI/UX design. I enjoy exploring new technologies, working on creative projects, and learning through hands-on experiences.',
      'Alongside my academic journey, I have gained practical experience through two marketing internships, which helped me develop my communication, teamwork, and creative thinking abilities.',
      'I am eager to continue learning, improve my technical skills, and explore opportunities that allow me to grow both personally and professionally.',
    ],
    informationCards: [
      {
        id: 'academic-journey',
        icon: 'graduation',
        title: 'Academic Journey',
        description:
          'Third-year BIT student at Model Institute of Technology.',
      },
      {
        id: 'technology-design',
        icon: 'technology',
        title: 'Technology & Design',
        description: 'Exploring software development and UI/UX design.',
      },
      {
        id: 'practical-experience',
        icon: 'experience',
        title: 'Practical Experience',
        description: 'Two marketing internships.',
      },
      {
        id: 'growth-mindset',
        icon: 'growth',
        title: 'Growth Mindset',
        description: 'Open to learning and new opportunities.',
      },
    ],
  },
  skills: [
    {
      id: 'technical-skills',
      icon: 'code',
      title: 'Technical Skills',
      description: 'Building my foundations in programming and development.',
      skills: [
        { name: 'Python', level: 'Developing' },
        { name: 'Full-Stack Development', level: 'Learning' },
        { name: 'Web Development Fundamentals', level: 'Foundational' },
      ],
    },
    {
      id: 'design-skills',
      icon: 'palette',
      title: 'Design Skills',
      description:
        'Exploring creativity and user-centered digital experiences.',
      skills: [
        { name: 'Figma', level: 'Developing' },
        { name: 'UI/UX Design Fundamentals', level: 'Foundational' },
        { name: 'Creative Design', level: 'Exploring' },
      ],
    },
    {
      id: 'professional-skills',
      icon: 'users',
      title: 'Professional Skills',
      description: 'Growing through collaboration and practical experiences.',
      skills: [
        { name: 'Marketing' },
        { name: 'Communication' },
        { name: 'Teamwork' },
        { name: 'Creative Thinking' },
        { name: 'Adaptability' },
        { name: 'Willingness to Learn' },
      ],
    },
  ],
  experience: [
    {
      id: 'model-institute-marketing-intern',
      role: 'Marketing Intern',
      organization: 'Model Institute of Technology',
      employmentType: 'Internship',
      duration: '2 Months',
      durationMonths: 2,
      description:
        'Gained practical exposure to marketing in an educational environment while developing professional communication, teamwork, and creative thinking skills.',
    },
    {
      id: 'himalayan-whitehouse-marketing-intern',
      role: 'Marketing Intern',
      organization: 'Himalayan WhiteHouse International College',
      employmentType: 'Internship',
      duration: '2 Months',
      durationMonths: 2,
      description:
        'Expanded my practical marketing experience in a professional educational setting while strengthening my interpersonal and collaborative skills.',
    },
  ],
  experienceSkills: [
    'Marketing',
    'Communication',
    'Teamwork',
    'Creative Thinking',
    'Adaptability',
  ],
  education: [
    {
      id: 'bachelor-information-technology',
      icon: 'graduation',
      degree: 'Bachelor of Information Technology (BIT)',
      institution: 'Model Institute of Technology',
      academicLevel: 'Third Year',
      startYear: '',
      endYear: '',
      status: 'Currently Pursuing',
      location: 'Nepal',
      description:
        'Developing my knowledge in software development, information technology, and practical problem-solving.',
      achievements: [],
    },
    {
      id: 'higher-secondary-education',
      icon: 'school',
      degree: 'Higher Secondary Education (+2)',
      institution: 'Kathmandu Model College (KMC)',
      academicLevel: '',
      startYear: '',
      endYear: '',
      status: 'Completed',
      location: 'Nepal',
      description:
        'Built the academic foundation for my higher education and continued learning journey.',
      achievements: [],
    },
  ],
  currentlyLearning: [
    {
      id: 'python',
      title: 'Python',
      description: 'Strengthening my programming and problem-solving skills.',
      icon: 'code2',
    },
    {
      id: 'full-stack-development',
      title: 'Full-Stack Development',
      description: 'Exploring how complete web applications are built.',
      icon: 'layers',
    },
    {
      id: 'ui-ux-figma',
      title: 'UI/UX & Figma',
      description: 'Learning to design intuitive digital experiences.',
      icon: 'figma',
    },
    {
      id: 'personal-projects',
      title: 'Personal Projects',
      description: 'Turning creative ideas into practical applications.',
      icon: 'rocket',
    },
    {
      id: 'exploring-new-technologies',
      title: 'Exploring New Technologies',
      description:
        'Staying curious, experimenting, and discovering new possibilities in technology.',
      icon: 'compass',
    },
  ],
  projects: [
    {
      id: 'hangouthub',
      number: '01',
      title: 'HangoutHub',
      subtitle: 'Multiplayer Virtual Hangout',
      description:
        'A shared browser-based hangout where players choose a character, explore themed spaces, chat, react, and connect over voice.',
      overview:
        'HangoutHub combines a React and TypeScript interface with a Phaser game world and a separate Express/Socket.IO server. The server tracks lobby players and relays movement, chat, reactions, and voice-signaling events. The game map contains themed spaces including a lounge, gaming room, café, study room, and private room.',
      features: [
        'Enter with a player name and choose from six character avatars.',
        'Explore a shared multiplayer world with live player presence and movement.',
        'Chat with other players and see online status and unread-message counts.',
        'Enable microphone voice chat using browser media capture and WebRTC.',
        'Send emotes and targeted wave or heart reactions to other players.',
        'Interact with the café menu, a study focus timer, and an arcade Pong minigame.',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Phaser',
        'Socket.IO',
        'Express',
        'Node.js',
        'Vite',
        'WebRTC',
      ],
      coverImage: '/images/projects/hangouthub.webp',
      imageFit: 'cover',
      screenshots: [],
      contribution: '',
      githubUrl: 'https://github.com/barshanabhat/HangoutHub',
      liveUrl: '',
      status: '',
      plannedFeatures: [],
    },
    {
      id: 'bloompet',
      number: '02',
      title: 'BloomPet',
      subtitle: 'Desktop Wellness Companion',
      description:
        'A lightweight virtual desktop pet that makes everyday wellness habits more engaging through animated hydration reminders and personalized messages.',
      overview:
        'BloomPet is a Windows desktop companion built with PySide6. It stays in the system tray and uses a 30-minute timer to show its pet and hydration message for 60 seconds. Its transparent, frameless, always-on-top window includes a floating animation and custom speech bubble. Tray controls manage reminders, while an optional Windows startup entry is stored in the current user registry and QSharedMemory prevents multiple instances.',
      features: [
        'Show a hydration reminder every 30 minutes for 60 seconds.',
        'Float gently on the desktop with a transparent, frameless, always-on-top window.',
        'Display a custom speech bubble with personalized wellness messages.',
        'Control reminders from the system tray: show, pause, resume, or restart the timer.',
        'Optionally launch at Windows sign-in using the Windows Registry.',
        'Prevent multiple instances with QSharedMemory.',
      ],
      technologies: ['Python', 'PySide6', 'Windows Registry'],
      coverImage: '/images/projects/bloompet.webp',
      imageFit: 'contain',
      screenshots: [],
      contribution: '',
      githubUrl: 'https://github.com/barshanabhat/BloomPet',
      liveUrl: '',
      status: '',
      plannedFeatures: [],
    },
    {
      id: 'robomate',
      number: '03',
      title: 'RoboMate',
      subtitle: 'AI Desktop Coding Companion',
      description:
        'An ongoing personal project exploring AI-powered coding assistance through an interactive desktop robot.',
      overview:
        'RoboMate currently provides a PySide6 desktop robot with roaming, idle expressions, greetings, and a text chat window connected to a local Ollama model. It stores project records, current tasks, and next actions in SQLite, and includes local project-file tools plus approval-gated AI file edits and constrained terminal, test, and Git workflows. The project is in development: voice interaction and VS Code integration are not implemented, and saved project context is limited to the stored project fields rather than chat history.',
      features: [
        'Display a frameless desktop robot that can roam, be dragged, and react with animated expressions.',
        'Show startup greetings, project reminders, and contextual chat messages.',
        'Register and switch projects, with project details and current tasks stored in SQLite.',
        'Chat with the configured local Ollama model and provide it selected project or code context.',
        'List, read, and search project files, and request AI file analysis or change proposals.',
        'Preview generated file edits as diffs and require explicit approval before applying them.',
        'Run allowlisted commands and tests, verify changes, inspect Git status, create checkpoints, and push an upstream branch.',
      ],
      technologies: ['Python', 'PySide6', 'SQLite', 'Ollama', 'pytest'],
      coverImage: '/images/projects/robomate.webp',
      imageFit: 'contain',
      screenshots: [],
      contribution: '',
      githubUrl: 'https://github.com/barshanabhat/Robo-Mate',
      liveUrl: '',
      status: 'In Development',
      plannedFeatures: [
        'Voice input and spoken responses.',
        'VS Code integration and development-tool workflows.',
        'Generate new project files from natural-language instructions.',
        'Richer persistent project memory and work-session resumption beyond saved project details.',
        'Undo or roll back applied file edits.',
        'Optional Windows startup settings.',
      ],
    },
  ],
}
