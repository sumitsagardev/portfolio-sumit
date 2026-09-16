import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Download, 
  ExternalLink, 
  ChevronRight, 
  Terminal, 
  Cpu, 
  Send, 
  Globe, 
  Star, 
  Calendar, 
  ArrowUpRight, 
  CheckCircle2 
} from 'lucide-react';

// Custom Brand SVGs
const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const TwitterIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export default function App() {
  // Theme Detection & Management
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [skillCategory, setSkillCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const isDark = theme === 'dark';

  // Data Arrays
  const skills = [
    { name: 'React.js 19', level: '95%', category: 'Frontend' },
    { name: 'JavaScript (ES6+)', level: '92%', category: 'Languages' },
    { name: 'Tailwind CSS v4', level: '98%', category: 'Styling' },
    { name: 'Node.js & Express', level: '85%', category: 'Backend' },
    { name: 'TypeScript', level: '88%', category: 'Languages' },
    { name: 'Vite & Build Tools', level: '90%', category: 'Tools' },
    { name: 'REST APIs & GraphQL', level: '89%', category: 'Backend' },
    { name: 'Git & Version Control', level: '92%', category: 'Tools' },
  ];

  const filteredSkills = skillCategory === 'all' 
    ? skills 
    : skills.filter(s => s.category.toLowerCase() === skillCategory.toLowerCase());

  const experiences = [
    {
      role: 'Senior Frontend Developer',
      company: 'TechCraft Solutions',
      period: '2023 - Present',
      description: 'Leading a team of frontend engineers building high-performance React micro-applications and reusable component systems.',
      achievements: ['Decreased bundle size by 40%', 'Architected design system with Tailwind CSS']
    },
    {
      role: 'Full Stack Engineer',
      company: 'Digital Innovators Inc.',
      period: '2021 - 2023',
      description: 'Developed scalable SaaS web applications, REST API integrations, and real-time data dashboards.',
      achievements: ['Built real-time websocket monitoring', 'Maintained 99.9% uptime']
    },
    {
      role: 'Frontend Specialist',
      company: 'Creative Web Studio',
      period: '2020 - 2021',
      description: 'Designed interactive client web interfaces, emphasizing fast page performance and accessibility.',
      achievements: ['Delivered 20+ client sites on schedule', 'Achieved 98+ Lighthouse scores']
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'NexGen AI Analytics Platform',
      category: 'web',
      shortDesc: 'Modern analytics SaaS platform with real-time data visualizer and responsive controls.',
      fullDesc: 'A powerful SaaS dashboard built for large scale data analysis. Includes live data streaming, custom chart widgets, customizable themes, and secure authentication.',
      tech: ['React 19', 'Tailwind CSS v4', 'Vite', 'Node.js'],
      stars: 124,
      demoUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      id: 2,
      title: 'OmniStore E-Commerce',
      category: 'web',
      shortDesc: 'High-speed e-commerce solution with dynamic cart state and instant checkout.',
      fullDesc: 'An end-to-end modern shopping experience featuring dynamic product filtering, cart persistence, multi-currency support, and checkout integration.',
      tech: ['React', 'Tailwind CSS', 'State Management'],
      stars: 98,
      demoUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    },
    {
      id: 3,
      title: 'Sumit Developer Suite',
      category: 'design',
      shortDesc: 'Minimalist developer portfolio built with clean typography and system theme detection.',
      fullDesc: 'The exact high-performance personal portfolio site you are experiencing right now! Designed with a strict 3-color palette, seamless light/dark mode, and responsive layout.',
      tech: ['React 19', 'Tailwind CSS v4', 'Motion'],
      stars: 142,
      demoUrl: 'https://example.com',
      githubUrl: 'https://github.com'
    }
  ];

  const testimonials = [
    {
      name: 'Alex Rivera',
      role: 'Product Manager at CloudScale',
      comment: 'Sumit delivered our complex web dashboard ahead of schedule with remarkable code quality and precise design execution.'
    },
    {
      name: 'Sarah Chen',
      role: 'CTO at Visionary Tech',
      comment: 'Sumit’s attention to detail, mastery of React, and clean UI engineering made a huge impact on our product rollout.'
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setContactSubmitted(true);
      setTimeout(() => {
        setContactSubmitted(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    }
  };

  const handleDownloadCV = () => {
    alert('Resume download initialized! (Sumit_Resume.pdf)');
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* HEADER SECTION */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
        isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-slate-200'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* ONLY USER'S LOGO - NO EXTRA TEXT */}
          <a href="#about" aria-label="Sumit Home" className="flex items-center group">
            <img 
              src={isDark ? "/logo-transparent-white.png" : "/logo-transparent-dark.png"} 
              alt="Sumit Logo" 
              className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className={`p-2 rounded-xl border transition-all duration-300 ${
                isDark 
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-200 text-indigo-600 hover:bg-slate-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Resume Button */}
            <button 
              onClick={handleDownloadCV}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" /> Resume
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Open Navigation Menu"
              className={`md:hidden p-2 rounded-xl border ${
                isDark ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-b px-6 py-4 space-y-3 ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-sm font-medium py-1.5 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => { setMobileMenuOpen(false); handleDownloadCV(); }}
                  className="w-full py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HOME PAGE MAIN CONTENT */}
      <main>
        
        {/* HERO SECTION */}
        <section id="about" className="max-w-6xl mx-auto px-6 pt-16 pb-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 space-y-6 text-center md:text-left"
          >
            {/* Status Badge */}
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-medium ${
              isDark ? 'bg-slate-900 border-slate-800 text-indigo-400' : 'bg-slate-100 border-slate-200 text-indigo-600'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Freelance & Full-time Roles</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
                Hi, I'm <span className="text-indigo-600 dark:text-indigo-400">Sumit</span>.
              </h1>
              <p className={`text-2xl sm:text-3xl font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                Senior Frontend & React Specialist.
              </p>
            </div>

            <p className={`text-base sm:text-lg max-w-xl leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Specializing in building clean, responsive, and high-performance web applications with React 19, Tailwind CSS v4, and modern JavaScript standards.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <a 
                href="#projects" 
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-600/20 flex items-center gap-2"
              >
                Explore Work <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href="#contact" 
                className={`px-6 py-3 rounded-xl border text-sm font-semibold transition-all ${
                  isDark 
                    ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200' 
                    : 'bg-white hover:bg-slate-100 border-slate-300 text-slate-700'
                }`}
              >
                Contact Me
              </a>
            </div>

            {/* Quick Badges */}
            <div className={`flex items-center justify-center md:justify-start gap-6 pt-6 text-xs sm:text-sm ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Verified Code Standards
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Remote / India
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full md:w-[25rem] aspect-square relative"
          >
            <div className={`w-full h-full border rounded-3xl p-6 flex flex-col justify-between shadow-xl transition-colors ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between border-b pb-4 border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <img 
                    src={isDark ? "/logo-transparent-white.png" : "/logo-transparent-dark.png"} 
                    alt="Sumit Logo" 
                    className="h-5 w-auto object-contain"
                  />
                  <span className="text-xs font-mono font-semibold">profile.config.js</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
              </div>

              <div className="my-auto space-y-4">
                <div className={`rounded-xl p-4 border font-mono text-xs leading-relaxed ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <p className="text-slate-400">// Primary Developer Profile</p>
                  <p className="text-indigo-600 dark:text-indigo-400">const developer = &#123;</p>
                  <p className="pl-4">name: <span className="text-emerald-600 dark:text-emerald-400">'Sumit'</span>,</p>
                  <p className="pl-4">role: <span className="text-indigo-600 dark:text-indigo-400">'Senior Frontend Engineer'</span>,</p>
                  <p className="pl-4">stack: [<span className="text-amber-600 dark:text-amber-400">'React 19'</span>, <span className="text-indigo-600 dark:text-indigo-400">'Tailwind CSS'</span>],</p>
                  <p className="pl-4">mode: <span className="text-emerald-600 dark:text-emerald-400">'{theme}'</span></p>
                  <p className="text-indigo-600 dark:text-indigo-400">&#125;;</p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <p className="text-[10px] uppercase font-semibold text-slate-400">Projects</p>
                    <p className="text-lg font-bold">25+</p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <p className="text-[10px] uppercase font-semibold text-slate-400">Experience</p>
                    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">3+ Yrs</p>
                  </div>
                  <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <p className="text-[10px] uppercase font-semibold text-slate-400">Rating</p>
                    <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">5.0 ★</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>System Status: <span className="text-emerald-500 font-semibold">Online</span></span>
                <span>Vite + React 19</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <h2 className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">Career Path</h2>
            <p className="text-3xl font-extrabold">Work Experience</p>
          </div>

          <div className="max-w-4xl mx-auto border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-auto space-y-8 pl-6 md:pl-10">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-indigo-600 dark:bg-indigo-400 border-4 border-slate-50 dark:border-slate-950" />
                
                <div className={`p-6 rounded-2xl border transition-all ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{exp.company}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full self-start ${
                      isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> {exp.period}
                    </span>
                  </div>

                  <p className={`text-sm leading-relaxed mb-3 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.achievements.map((item, i) => (
                      <span key={i} className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${
                        isDark ? 'bg-slate-950 border-slate-800 text-indigo-300' : 'bg-slate-50 border-slate-200 text-indigo-700'
                      }`}>
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">Capabilities</h2>
              <p className="text-3xl font-extrabold">Technical Expertise</p>
            </div>

            {/* Category Pills */}
            <div className={`flex flex-wrap gap-2 p-1.5 rounded-xl border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              {['all', 'frontend', 'backend', 'styling', 'tools'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSkillCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    skillCategory === cat 
                      ? 'bg-indigo-600 text-white shadow-sm' 
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredSkills.map((skill, idx) => (
              <div 
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                    isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {skill.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">{skill.level}</span>
                </div>
                <h3 className="text-base font-bold">{skill.name}</h3>
                <div className={`w-full rounded-full h-1.5 mt-4 overflow-hidden ${
                  isDark ? 'bg-slate-800' : 'bg-slate-200'
                }`}>
                  <div 
                    className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-500"
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="space-y-2">
              <h2 className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">Featured Work</h2>
              <p className="text-3xl font-extrabold">Recent Projects</p>
            </div>

            <div className={`flex gap-2 p-1.5 rounded-xl border self-start ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              {['all', 'web', 'design'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    activeTab === tab 
                      ? 'bg-indigo-600 text-white shadow-sm' 
                      : isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg ${
                  isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 px-3 py-1 rounded-full uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500" /> {project.stars}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold">{project.title}</h3>
                  
                  <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.shortDesc}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, i) => (
                      <span key={i} className={`text-xs px-2.5 py-1 rounded-md font-medium ${
                        isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`p-6 pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                  isDark ? 'border-slate-800' : 'border-slate-200'
                }`}>
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    View Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-indigo-600">
                    <GithubIcon className="w-3.5 h-3.5" /> GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <h2 className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">Endorsements</h2>
            <p className="text-3xl font-extrabold">Client Recommendations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className={`p-6 rounded-2xl border space-y-4 ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className={`text-sm italic leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  "{t.comment}"
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <p className="font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="max-w-4xl mx-auto px-6 py-16">
          <div className={`border rounded-3xl p-8 md:p-12 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="text-center max-w-md mx-auto space-y-3 mb-8">
              <h2 className="text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-bold">Get In Touch</h2>
              <p className="text-3xl font-extrabold">Let's Work Together</p>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                Have a project idea, question, or opportunity? Send me a direct message!
              </p>
            </div>

            {contactSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-center space-y-2">
                <Send className="w-10 h-10 mx-auto text-emerald-500" />
                <p className="font-bold text-lg">Message Sent Successfully!</p>
                <p className="text-sm">Thank you for reaching out. Sumit will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Your Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-indigo-600 ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Your Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-indigo-600 ${
                        isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Project Inquiry / Job Opportunity" 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-indigo-600 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">Message</label>
                  <textarea 
                    rows={4} 
                    required
                    placeholder="Tell me about your project or requirements..." 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:border-indigo-600 resize-none ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Send Message <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className={`border rounded-3xl max-w-xl w-full p-6 space-y-5 relative shadow-2xl ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full border text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
            
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {selectedProject.fullDesc}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs uppercase font-bold text-indigo-600 dark:text-indigo-400">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className={`text-xs px-3 py-1 rounded-lg border ${
                    isDark ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <a 
                href={selectedProject.demoUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold text-center flex items-center justify-center gap-2"
              >
                Live Demo <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a 
                href={selectedProject.githubUrl} 
                target="_blank" 
                rel="noreferrer"
                className={`flex-1 py-2.5 rounded-xl border text-xs font-bold text-center flex items-center justify-center gap-2 ${
                  isDark ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'
                }`}
              >
                GitHub Repo <GithubIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER SECTION */}
      <footer className={`border-t transition-colors duration-300 py-12 px-6 ${
        isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Footer Brand Info - ONLY LOGO IMAGE */}
          <div className="space-y-3 md:col-span-2">
            <a href="#about" aria-label="Sumit Home" className="inline-block">
              <img 
                src={isDark ? "/logo-transparent-white.png" : "/logo-transparent-dark.png"} 
                alt="Sumit Logo" 
                className="h-7 w-auto object-contain"
              />
            </a>
            <p className="text-xs max-w-sm leading-relaxed">
              Senior Frontend Developer crafting pixel-perfect, accessible, and high-performance React web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 text-xs">
            <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">Navigation</p>
            {navLinks.map((link) => (
              <p key={link.name}>
                <a href={link.href} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  {link.name}
                </a>
              </p>
            ))}
          </div>

          {/* Social Links & Contact Info */}
          <div className="space-y-3 text-xs">
            <p className="font-bold text-slate-900 dark:text-white uppercase tracking-wider">Connect</p>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                <TwitterIcon className="w-4 h-4" />
              </a>
            </div>
            <p className="text-[11px] pt-1">Email: sumit@example.com</p>
            <p className="text-[11px]">Location: India (Remote Available)</p>
          </div>

        </div>

        <div className="max-w-6xl mx-auto pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-[11px]">
          <p>© {new Date().getFullYear()} Sumit. All rights reserved. Built with React 19 & Tailwind CSS v4.</p>
        </div>
      </footer>

    </div>
  );
}
