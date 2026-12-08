import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaBootstrap, FaPhp, FaLaravel 
} from 'react-icons/fa';
import resumePdf from './assets/img/resume.pdf';
import profileImg from './assets/img/profile.jpg';
import weatherAppImg from './assets/img/weather_app.jpg';
import airbnbCloneImg from './assets/img/airbnb_clone.jpg';
import mahmoodIntlImg from './assets/img/mahmood_intl.jpg';
import framesImg from './assets/img/35frames.jpg';
import travelCraftImg from './assets/img/travelcraft.jpg';
import schoolPortalImg from './assets/img/school_portal.jpg';
import apnaVideoCallImg from './assets/img/apna_videocall.jpg';
import { TbBrandVscode, TbBinaryTree } from 'react-icons/tb';
import { 
  SiTailwindcss, SiFramer, SiReactrouter, SiExpress, SiMongodb, SiPostgresql, SiTypescript, SiFigma, SiMysql, SiC, SiCplusplus 
} from 'react-icons/si';

export const portfolioData = {
  personalInfo: {
    name: 'Mohammad Minhaj Alam',
    titles: ['Full Stack Developer', 'MERN Stack Developer', 'Computer Science Engineer'],
    tagline: 'Crafting responsive, high-performance web applications with clean code and interactive motion design.',
    resumeUrl: resumePdf,
    phone: '+91 7061085798',
    location: 'New Delhi',
    socials: {
      github: 'https://github.com/Minhaj-2003',
      linkedin: 'https://www.linkedin.com/in/minhaj7061/',
      whatsapp: 'https://wa.me/917061085798',
      email: 'mdmalam7061@gmail.com'
    }
  },
  
  about: {
    bio: [
      'Hello! I am Mohammad Minhaj Alam, a Full-Stack Web Developer passionate about building responsive, user-friendly, and scalable web applications. I enjoy turning ideas into functional digital experiences that combine clean interfaces with reliable backend systems.',
      'My journey in web development has led me to work with technologies like React.js, JavaScript, Node.js, PHP, Laravel, MySQL, and MongoDB. Currently, I work as a Full Stack Developer at Ahmad Web Solutions, where I build full-stack applications, develop REST APIs, integrate frontend and backend services, and optimize application performance.'
    ],
    profileImage: profileImg,
    stats: [
      { id: 1, value: 5, label: 'Years Experience', suffix: '+' },
      { id: 2, value: 35, label: 'Projects Completed', suffix: '' },
      { id: 3, value: 12, label: 'Tech Stack Skills', suffix: '+' },
      { id: 4, value: 98, label: 'Client Satisfaction', suffix: '%' }
    ]
  },

  skills: [
    {
      category: 'Frontend',
      items: [
        { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
        { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-400' },
        { name: 'JavaScript (ES6+)', icon: FaJs, color: 'text-yellow-400' },
        { name: 'React', icon: FaReact, color: 'text-sky-400' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-teal-400' },
        { name: 'Bootstrap', icon: FaBootstrap, color: 'text-purple-500' }
      ]
    },
    {
      category: 'Backend & Databases',
      items: [
        { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
        { name: 'Express.js', icon: SiExpress, color: 'text-slate-400' },
        { name: 'PHP', icon: FaPhp, color: 'text-indigo-400' },
        { name: 'Laravel', icon: FaLaravel, color: 'text-red-500' },
        { name: 'MySQL', icon: SiMysql, color: 'text-blue-500' },
        { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' }
      ]
    },
    {
      category: 'Tools',
      items: [
        { name: 'Git', icon: FaGitAlt, color: 'text-orange-600' },
        { name: 'GitHub', icon: FaGithub, color: 'text-slate-400' },
        { name: 'VS Code', icon: TbBrandVscode, color: 'text-blue-500' }
      ]
    },
    {
      category: 'Languages',
      items: [
        { name: 'C', icon: SiC, color: 'text-blue-600' },
        { name: 'C++', icon: SiCplusplus, color: 'text-sky-600' },
        { name: 'DSA', icon: TbBinaryTree, color: 'text-emerald-500' }
      ]
    }
  ],

  projects: [
    {
      id: 1,
      title: 'Apna Video Call',
      description: 'A full-stack Zoom-inspired video conferencing web application built with WebRTC and Socket.io. Features secure authentication and authorization, real-time online meetings, live screen sharing, in-meeting chat messaging, and meeting history tracking.',
      category: 'Fullstack',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'WebRTC', 'Socket.io', 'CORS'],
      image: apnaVideoCallImg,
      liveUrl: 'https://apna-videocall-frontend-trjj.onrender.com/',
      githubUrl: 'https://github.com/Minhaj-2003'
    },
    {
      id: 2,
      title: 'Real-time Interactive Weather Checker',
      description: 'A responsive web application providing real-time weather details and multi-day forecasts. Search conditions for any city worldwide with a clean, intuitive interface across all devices.',
      category: 'Frontend',
      tech: ['HTML', 'CSS', 'JavaScript', 'React JS', 'API'],
      image: weatherAppImg,
      liveUrl: 'https://weather-app-mu-eight-17.vercel.app/',
      githubUrl: 'https://github.com/Minhaj-2003'
    },
    {
      id: 3,
      title: 'AirBNB Clone',
      description: 'A full-stack property booking platform inspired by Airbnb. Features secure user authentication, interactive property listings, booking management, and a responsive glassmorphic UI.',
      category: 'Fullstack',
      tech: ['Node.js', 'MongoDB', 'Express', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      image: airbnbCloneImg,
      liveUrl: 'https://airbnb-2v4m.onrender.com/listings',
      githubUrl: 'https://github.com/Minhaj-2003'
    },
    {
      id: 4,
      title: 'Mahmood International Trading',
      description: 'A global recruitment agency corporate portal supplying professional manpower staffing solutions. Features dynamic service pages, cv submissions database, and responsive dark panels.',
      category: 'Fullstack',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      image: mahmoodIntlImg,
      liveUrl: 'https://mahmoodinternational.com/',
      githubUrl: 'https://github.com/Minhaj-2003'
    },
    {
      id: 5,
      title: '35 Frames',
      description: 'A modern, media production and photography agency website showcasing premium cinematic portfolios. Built with custom media galleries, dynamic service packages, and a responsive dark panel layout.',
      category: 'Fullstack',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      image: framesImg,
      liveUrl: 'https://35frames.in/',
      githubUrl: 'https://github.com/Minhaj-2003'
    },
    {
      id: 6,
      title: 'Travel Craft International',
      description: 'A premium travel agency booking portal catering to international tourism. Features dynamic travel package listings, destination filters, customized tour inquiries database, and a highly responsive design.',
      category: 'Fullstack',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      image: travelCraftImg,
      liveUrl: 'https://travelcraftintl.ae/',
      githubUrl: 'https://github.com/Minhaj-2003'
    },
    {
      id: 7,
      title: 'Sohan Rai Public School',
      description: 'A comprehensive web portal for an educational institution. Features student admission inquiries, interactive notice boards, dynamic academic galleries, and a clean admin control panel.',
      category: 'Fullstack',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      image: schoolPortalImg,
      liveUrl: 'https://sohanraipublicschool.com/',
      githubUrl: 'https://github.com/Minhaj-2003'
    }
  ],

  experience: [
    {
      id: 1,
      role: 'Full Stack Developer',
      company: 'Ahmad Web Solutions',
      period: 'Mar 2026 - Present',
      location: 'New Delhi, India',
      description: [
        'Developed full-stack web applications using PHP, Laravel, React.js, and MySQL.',
        'Built REST APIs and integrated frontend with backend services.',
        'Fixed bugs and optimized application performance.'
      ]
    }
  ],

  education: [
    {
      id: 1,
      degree: 'B.Tech in Computer Science Engineering (2nd Year)',
      institution: 'Delhi Institute of Engineering & Technology (DIET)',
      period: '2026 - Present',
      location: 'Meerut (UP)',
      description: 'Acquiring foundations in core computer science, software engineering practices, and systems architecture.'
    },
    {
      id: 2,
      degree: 'Diploma in Computer Science Engineering',
      institution: 'Jamia Millia Islamia',
      period: '2023 - 2026',
      location: 'New Delhi',
      description: 'Gained solid technical fundamentals in Data Structures, Algorithms, Web Development, Object-Oriented Programming, and Databases.'
    }
  ]
};
