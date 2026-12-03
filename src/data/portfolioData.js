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
      'Alongside my academic journey, I have gained practical experience through a marketing internship, which helped me develop my communication, teamwork, and creative thinking abilities.',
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
        description: 'Marketing internship experience.',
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
  projects: [
    {
      id: 'hangouthub',
      number: '01',
      title: 'HangoutHub',
      description:
        'A project completed as part of my practical software development learning journey.',
      overview: '',
      features: [],
      technologies: [],
      coverImage: '/images/projects/hangouthub.webp',
      screenshots: [],
      contribution: '',
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'desktop-pet',
      number: '02',
      title: 'Desktop Pet',
      description:
        'A creative software project that reflects my interest in building interactive digital experiences.',
      overview: '',
      features: [],
      technologies: [],
      coverImage: '/images/projects/desktop-pet.webp',
      screenshots: [],
      contribution: '',
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'robomate',
      number: '03',
      title: 'RoboMate',
      description:
        'A technology project completed as part of my hands-on learning and development experience.',
      overview: '',
      features: [],
      technologies: [],
      coverImage: '/images/projects/robomate.webp',
      screenshots: [],
      contribution: '',
      githubUrl: '',
      liveUrl: '',
    },
  ],
}
