import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Database, 
  Server, 
  Cloud, 
  ChevronRight,
  Menu,
  X,
  Terminal,
  Cpu,
  Globe,
  Wrench,
  Lightbulb
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { RESUME_DATA } from './constants';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-spidey-dark/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <motion.a 
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
        >
          <span className="text-spidey-red">RISHU</span>
          <span className="text-white/80">KUMAR</span>
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/60 hover:text-spidey-red transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-spidey-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-white/80 hover:text-spidey-red"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Spider-Man Cutout Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.img 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 0.4, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          src="https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=1200" 
          alt="Spider-Man Cutout"
          className="absolute -right-20 bottom-0 h-[90%] object-contain mix-blend-screen"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Background Accents */}
      <div className="absolute inset-0 web-pattern opacity-20 pointer-events-none z-1" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-spidey-red/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-spidey-blue/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 mb-6 rounded-full border border-spidey-red/30 bg-spidey-red/5 text-spidey-red text-xs font-bold tracking-widest uppercase"
        >
          Available for Internships/Jobs
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9]"
        >
          BUILDING WITH <br />
          <span className="text-spidey-red relative">
            GREAT POWER.
            <motion.span 
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-4 -right-4 text-xs font-mono text-white/20 hidden md:block"
            >
              // SPIDEY_SENSE_ACTIVE
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 font-medium"
        >
          I'm <span className="text-white font-bold">{RESUME_DATA.name}</span>, a {RESUME_DATA.role} focused on creating scalable, user-centric web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a 
            href="#projects" 
            className="px-8 py-4 bg-spidey-red text-white font-bold rounded-xl hover:bg-red-600 transition-all glow-red flex items-center gap-2 group"
          >
            View Projects <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-all flex items-center gap-2"
          >
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Spider-Man Cutout Background - Reflective Pose */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.img 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 0.35, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          src="https://images.unsplash.com/photo-1604200213928-ba3cf4fc843c?auto=format&fit=crop&q=80&w=1200" 
          alt="Spider-Man Reflective Cutout"
          className="absolute -left-32 top-0 h-full object-contain mix-blend-screen"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Decorative Web */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
          <path d="M0,0 L100,0 L100,100 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-spidey-black/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 glow-red"
          >
            <h2 className="text-sm font-bold text-spidey-red tracking-[0.3em] uppercase mb-4">About Me</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-white">
              A developer with a sense of <br />
              <span className="text-spidey-red italic">responsibility.</span>
            </h3>
            <p className="text-white text-lg md:text-xl leading-relaxed mb-8 font-medium">
              {RESUME_DATA.summary}
            </p>
            <div className="flex gap-6">
              <a href={`https://github.com/${RESUME_DATA.github}`} target="_blank" className="text-white/60 hover:text-spidey-red transition-all hover:scale-110">
                <Github size={28} />
              </a>
              <a href={`https://www.linkedin.com/in/rishu-kumar-075798290/?skipRedirect=true`} target="_blank" className="text-white/60 hover:text-spidey-red transition-all hover:scale-110">
                <Linkedin size={28} />
              </a>
              <a href={`mailto:${RESUME_DATA.email}`} className="text-white/60 hover:text-spidey-red transition-all hover:scale-110">
                <Mail size={28} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-spidey-red/30 to-spidey-blue/30 rounded-3xl border border-white/20 flex items-center justify-center p-2 overflow-hidden group relative glow-blue">
              <img 
                src="https://images.unsplash.com/photo-1608889175123-8ee362201f81?auto=format&fit=crop&q=80&w=800" 
                alt="Spider-Man Thinking"
                className="w-full h-full object-cover rounded-2xl opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spidey-black/90 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-12 h-12 bg-spidey-red rounded-full flex items-center justify-center glow-red">
                    <Terminal size={24} className="text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-spidey-red tracking-widest uppercase">The Mission</span>
                    <span className="text-lg font-bold text-white">Full-Stack Engineering</span>
                  </div>
                </div>
              </div>
              
              {/* Floating Accents */}
              <div className="absolute top-8 right-8 p-4 bg-spidey-black/90 backdrop-blur-sm rounded-2xl border border-white/20 glow-blue">
                <Code2 size={28} className="text-spidey-blue" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    { title: "Languages", icon: <Code2 size={20} />, skills: RESUME_DATA.skills.languages },
    { title: "Frontend", icon: <Globe size={20} />, skills: RESUME_DATA.skills.frontend },
    { title: "Backend", icon: <Server size={20} />, skills: RESUME_DATA.skills.backend },
    { title: "Databases", icon: <Database size={20} />, skills: RESUME_DATA.skills.databases },
    { title: "DevOps", icon: <Cloud size={20} />, skills: RESUME_DATA.skills.devops },
    { title: "Tools", icon: <Wrench size={20} />, skills: RESUME_DATA.skills.tools },
    { title: "Concepts", icon: <Lightbulb size={20} />, skills: RESUME_DATA.skills.concepts },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Spider-Sense Pulse */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="w-full h-full border border-spidey-red rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-spidey-red tracking-[0.3em] uppercase mb-4">My Arsenal</h2>
          <h3 className="text-4xl font-bold">Technical Skills</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-spidey-red/30 transition-all group glow-red"
            >
              <div className="w-12 h-12 bg-spidey-red/10 rounded-xl flex items-center justify-center text-spidey-red mb-6 group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{cat.title}</h4>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white/5 rounded-lg text-xs text-white/50 border border-white/5">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [githubRepos, setGithubRepos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(`https://api.github.com/users/${RESUME_DATA.github}/repos?sort=updated&per_page=6`);
        const data = await response.json();
        if (Array.isArray(data)) {
          setGithubRepos(data.filter(repo => !repo.fork));
        }
      } catch (error) {
        console.error("Error fetching GitHub repos:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRepos();
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Spider-Man Cutout Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.img 
          initial={{ opacity: 0, scale: 1.2 }}
          whileInView={{ opacity: 0.2, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          src="https://images.unsplash.com/photo-1534809027769-b00d750a6bac?auto=format&fit=crop&q=80&w=1200" 
          alt="Spider-Man Mask Cutout"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-full h-full object-cover mix-blend-screen"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-spidey-red tracking-[0.3em] uppercase mb-4">Portfolio</h2>
          <h3 className="text-4xl font-bold">Featured Projects</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {RESUME_DATA.featuredProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-spidey-black rounded-3xl border border-white/10 overflow-hidden hover:border-spidey-red/50 transition-all flex flex-col"
            >
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-spidey-red/10 rounded-2xl text-spidey-red">
                    <Code2 size={24} />
                  </div>
                  <div className="flex gap-3">
                    {project.github && (
                      <a href={project.github} target="_blank" className="text-white/40 hover:text-white transition-colors">
                        <Github size={20} />
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" className="text-white/40 hover:text-white transition-colors">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <h4 className="text-2xl font-bold mb-4 group-hover:text-spidey-red transition-colors">{project.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-spidey-red/80 px-2 py-1 bg-spidey-red/5 rounded-md border border-spidey-red/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold opacity-40">Other Projects (GitHub)</h3>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-spidey-red border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {githubRepos.map((repo, i) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <Github size={20} className="text-white/20 group-hover:text-white/60 transition-colors" />
                  <span className="text-[10px] text-white/20 font-mono">{repo.language || 'Code'}</span>
                </div>
                <h4 className="font-bold mb-2 truncate">{repo.name}</h4>
                <p className="text-xs text-white/40 line-clamp-2 mb-4 h-8">
                  {repo.description || "No description provided."}
                </p>
                <div className="flex items-center gap-4 text-[10px] text-white/20">
                  <span>★ {repo.stargazers_count}</span>
                  <span>{new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-spidey-red tracking-[0.3em] uppercase mb-4">Journey</h2>
            <h3 className="text-4xl font-bold mb-12">Education</h3>
            <div className="space-y-12">
              {RESUME_DATA.education.map((edu, i) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l border-white/10"
                >
                  <div className="absolute top-0 left-[-5px] w-[9px] h-[9px] bg-spidey-red rounded-full glow-red" />
                  <span className="text-xs font-bold text-spidey-red mb-2 block">{edu.period}</span>
                  <h4 className="text-xl font-bold mb-1">{edu.institution}</h4>
                  <p className="text-white/60 text-sm mb-2">{edu.degree}</p>
                  <p className="text-white/40 text-xs">{edu.location}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-spidey-blue tracking-[0.3em] uppercase mb-4">Focus</h2>
            <h3 className="text-4xl font-bold mb-12">Interests</h3>
            <div className="grid grid-cols-2 gap-4 relative">
              {/* Subtle Silhouette */}
              <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
                <img 
                  src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&q=80&w=400" 
                  alt="Spider-Man Silhouette"
                  className="w-48 h-48 object-contain grayscale invert"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {["Cloud Architecture", "System Design", "UI/UX Design", "Open Source", "Web Security", "Automation"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 text-sm font-medium text-white/60 text-center relative z-10"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Spider-Man Cutout Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.img 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 0.4, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          src="https://images.unsplash.com/photo-1504805572947-34fad45aed93?auto=format&fit=crop&q=80&w=1200" 
          alt="Spider-Man Silhouette Cutout"
          className="absolute -right-20 bottom-0 h-full object-contain mix-blend-screen"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="absolute inset-0 web-pattern opacity-5 pointer-events-none" />
      
      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-sm font-bold text-spidey-red tracking-[0.3em] uppercase mb-4">Get In Touch</h2>
        <h3 className="text-4xl md:text-5xl font-bold mb-8">Let's build something <br /><span className="text-spidey-red">amazing.</span></h3>
        <p className="text-white/60 mb-12 text-lg">
          I'm currently looking for remote internship/job opportunities. Whether you have a question or just want to say hi, my inbox is always open!
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
          <a 
            href={`mailto:${RESUME_DATA.email}`}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-spidey-red text-white font-bold rounded-2xl glow-red hover:scale-105 transition-transform"
          >
            <Mail size={20} /> Send an Email
          </a>
          <a 
            href={`https://www.linkedin.com/in/rishu-kumar-075798290/?skipRedirect=true`}
            target="_blank"
            className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 text-white font-bold rounded-2xl border border-white/10 hover:bg-white/10 transition-all"
          >
            <Linkedin size={20} /> LinkedIn
          </a>
        </div>

        <div className="pt-12 border-t border-white/10 flex justify-center gap-8">
          <a href={`https://github.com/${RESUME_DATA.github}`} target="_blank" className="text-white/20 hover:text-white transition-colors flex items-center gap-2 text-sm">
            <Github size={18} /> GitHub
          </a>
          <span className="text-white/10">|</span>
          <span className="text-white/20 text-sm flex items-center gap-2">
            <Globe size={18} /> {RESUME_DATA.location}
          </span>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 text-center">
      <p className="text-white/20 text-xs tracking-widest uppercase font-bold">
        Designed & Built by {RESUME_DATA.name} © {new Date().getFullYear()}
      </p>
      <p className="text-spidey-red/20 text-[10px] mt-2 font-bold uppercase tracking-tighter">
        With Great Power Comes Great Responsibility
      </p>
    </footer>
  );
};

const LoadingScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-spidey-dark flex items-center justify-center"
    >
      <div className="relative">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 2, ease: "linear" },
            scale: { repeat: Infinity, duration: 1.5 }
          }}
          className="w-16 h-16 border-4 border-spidey-red border-t-transparent rounded-full"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-spidey-red rounded-full animate-ping" />
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-spidey-dark text-white font-sans selection:bg-spidey-red selection:text-white">
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>
      
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <Footer />
        </motion.div>
      )}
    </div>
  );
}
