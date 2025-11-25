/**
 * @copyright 2025 codewithsadee
 * @license Apache-2.0
 */

/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ServiceType,
  StatsType,
  TestimonialsType,
  ToolsType,
} from '@/types';

/**
 * Assets
 */
import {
  Briefcase,
  // Facebook,
  FileText,
  Github,
  Globe,
  Home,
  Instagram,
  // Layers,
  Linkedin,
  Mail,
  // MessageCircle,
  Palette,
  Rocket,
  Settings,
  Smartphone,
  // Twitter,
  User,
  // Youtube,
  Atom,
} from 'lucide-react';

const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  {
    label: 'Projects',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'About', link: '#about', icon: User },
  {
    label: 'Services',
    link: '#services',
    icon: Settings,
  },
  { label: 'Resume', link: '#resume', icon: FileText },
  // {
  //   label: 'Reviews',
  //   link: '#testimonials',
  //   icon: MessageCircle,
  // },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  // {
  //   icon: Facebook,
  //   label: 'Facebook',
  //   link: '/#',
  // },
  {
    icon: Instagram,
    label: 'Instagram',
    link: 'https://www.instagram.com/bryan_fid/',
  },
  // {
  //   icon: Twitter,
  //   label: 'Twitter',
  //   link: '/#',
  // },
  {
    icon: Linkedin,
    label: 'Linkedin',
    link: 'https://www.linkedin.com/in/bryan-fidello-756139278/',
  },
  {
    icon: Github,
    label: 'Github',
    link: 'https://github.com/Redoxsus',
  },
];

const projectsData: ProjectType[] = [
  {
    imgSrc: './images/project-ph-1.png',
    title: 'Weather Prediction',
    tags: ['Source Code'],
    projectLink: 'https://github.com/Redoxsus/Weather-Prediction-Using-Machine-Learning-Models.git',
  },
  {
    imgSrc: './images/project-ph-2.png',
    title: 'Email SMS Spam Detection',
    tags: ['Source Code'],
    projectLink: 'https://github.com/Redoxsus/Email-SMS-Spam-Detection-Using-Machine-Learning-Naive-Bayes-TF-IDF.git',
  },
  {
    imgSrc: './images/project-ph-3.png',
    title: 'Full stack Lifestyle Web Mockup',
    tags: ['Source Code'],
    projectLink: 'https://github.com/Redoxsus/FullStack-Lifestyle-Web-Mockup.git',
  },
  {
    imgSrc: './images/project-ph-4.png',
    title: 'Diabetes Prediction',
    tags: ['Source Code'],
    projectLink: 'https://github.com/Redoxsus/Diabetes-Prediction-Using-ANN-KNN-and-Decision-Tree-Algorithms.git',
  },
];

const education: ExperienceType[] = [
  {
    year: '2023 - Present',
    title: 'Student in Informatics Engineering',
    institute: 'Tarumanagara University',
    desc: 'Focused on Data, Machine Learning, and Deep Learning.',
  },
  // {
  //   year: '2021 – 2022',
  //   title: 'Frontend Development Bootcamp',
  //   institute: 'Udemy / Online Course',
  //   desc: 'Learned modern JavaScript, React, and responsive UI patterns through real-world projects.',
  // },
  // {
  //   year: '2023',
  //   title: 'Advanced UI/UX Design Course',
  //   institute: 'Design+Code',
  //   desc: 'Explored advanced design systems, motion design, and accessibility best practices.',
  // },
];

const experience: ExperienceType[] = [
  {
    year: '2021 – 2022',
    title: 'Frontend Developer Intern',
    institute: 'PixelForge Studio',
    desc: 'Built and optimized responsive websites, collaborating closely with designers and backend teams.',
  },
  {
    year: '2022 – Present',
    title: 'UI Engineer',
    institute: 'Freelance / Remote Work',
    desc: 'Designed and developed web interfaces for SaaS startups using React, Tailwind, and Figma.',
  },
];

const tools: ToolsType[] = [
  {
    label: 'Figma',
    imgSrc: './images/tools/figma.svg',
  },
  {
    label: 'React',
    imgSrc: './images/tools/react.svg',
  },
  {
    label: 'CSS',
    imgSrc: './images/tools/css3.svg',
  },
  {
    label: 'MySql',
    imgSrc: './images/tools/mysql.png',
  },
  {
    label: 'Python',
    imgSrc: './images/tools/python.png',
  },
  {
    label: 'Pandas',
    imgSrc: './images/tools/pandas.png',
  },
  {
    label: 'Tensorflow',
    imgSrc: './images/tools/tensorflow.png',
  },
  {
    label: 'Scikit-learn',
    imgSrc: './images/tools/scikit.png',
  },
];

const services: ServiceType[] = [
  {
    title: 'Web Development',
    desc: 'Developing clean, streamlined web applications powered by React.js, Tailwind, Express.js, and PostgreSQL.',
    projects: '2 Projects',
    icon: <Globe className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'UI/UX Design',
    desc: 'Designing clean, intuitive, and user-friendly interfaces.',
    projects: '3 Projects',
    icon: <Palette className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Machine Learning Model Comparison',
    desc: 'Evaluating classification models through structured experiments and statistical validation to uncover the most effective algorithm for each use case.',
    projects: '5 Projects',
    icon: <Rocket className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Front-End Web Design',
    desc: 'Designing a clean minimalist website interface using Figma, HTML, CSS, and Javascript.',
    projects: '5 Projects',
    icon: <Smartphone className='h-6 w-6 text-green-400' />,
  },
  {
    title: 'Deep Learning Model Analysis',
    desc: 'Comparing deep learning models with targeted evaluations to identify the best-performing architecture for biometric datasets.',
    projects: '1 Project',
    icon: <Atom className='h-6 w-6 text-green-400' />,
  },
];

const statsData: StatsType[] = [
  {
    number: '10',
    label: 'Projects Done',
  },
  {
    number: '3+',
    label: 'Work in Progress',
  },
  {
    number: '5+',
    label: 'Programming Language',
  },
];

const testimonials: TestimonialsType[] = [
  {
    name: 'Alex Tomato',
    role: 'Brand Manager at Instant Design',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Working with David was an absolute pleasure. His attention to detail, creative insights, and ability to translate complex ideas into stunning visuals truly set him apart. He consistently went above and beyond to ensure the project exceeded expectations.',
    link: '#',
  },
  {
    name: 'Sara Bloom',
    role: 'Founder at Bloom Agency',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: 'David brought my brand vision to life better than I could have imagined. He is not only professional and highly skilled but also incredibly responsive and collaborative. Every aspect of the project was handled with precision and creativity.',
    link: '#',
  },
  {
    name: 'John Park',
    role: 'CEO at PixelFlow',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'From UI/UX design to front-end implementation, David handled every detail flawlessly. His problem-solving skills, innovative approach, and dedication made the entire process smooth and enjoyable. I would highly recommend him for any design-driven project.',
    link: '#',
  },
];

export {
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  services,
  navLinks,
  statsData,
  testimonials,
};