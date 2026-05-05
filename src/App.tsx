/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Menu, 
  X, 
  Code2, 
  Cpu, 
  Globe, 
  Sparkles 
} from 'lucide-react';

// Components
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Showcase', href: '#showcase' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-bg/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-serif font-bold tracking-tighter"
        >
          ASFI<span className="text-brand-accent">.</span>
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
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-5 py-2 bg-white text-brand-bg text-sm font-bold rounded-full hover:bg-slate-200 transition-all"
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-bg border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-slate-400 hover:text-white"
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

const Hero = () => (
  <section id="home" className="min-h-screen flex items-center pt-20 px-6">
    <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">
          <Sparkles size={14} /> Available for new projects
        </div>
        <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-6">
          Architecting <br />
          <span className="text-gradient">Digital Worlds.</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-lg mb-8 leading-relaxed">
          Hi, I'm Asfi. A Software Engineer focused on building beautiful, 
          performant, and accessible user experiences that live on the web.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#showcase" className="px-8 py-4 bg-brand-accent hover:bg-blue-600 text-white font-bold rounded-lg transition-all flex items-center gap-2 group">
            View My Work <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <div className="flex items-center gap-4 px-4">
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative aspect-square hidden md:block"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-purple-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 w-full h-full rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
          <img 
            src="https://picsum.photos/seed/asfi-dev/800/800" 
            alt="Asfi Portrait" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Floating tech stack */}
        <div className="absolute -top-4 -right-4 p-4 bg-brand-bg/80 backdrop-blur-md rounded-xl border border-white/10 shadow-lg animate-bounce duration-[3000ms]">
          <Code2 className="text-brand-accent" />
        </div>
        <div className="absolute -bottom-4 -left-4 p-4 bg-brand-bg/80 backdrop-blur-md rounded-xl border border-white/10 shadow-lg animate-bounce delay-700 duration-[4000ms]">
          <Cpu className="text-purple-400" />
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => {
  const skills = [
    { name: 'Frontend', items: ['React', 'TypeScript', 'Tailwind', 'Next.js'] },
    { name: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma'] },
    { name: 'Tools', items: ['Docker', 'AWS', 'Firebase', 'Git'] },
  ];

  return (
    <section id="about" className="py-32 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">About Me</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                I am a software engineer with a passion for bridging the gap between 
                design and code. With years of experience in full-stack development, 
                I specialize in creating interactive experiences that provide value 
                to users.
              </p>
              <p>
                My philosophy is simple: write clean, maintainable code that solves 
                complex problems with elegant solutions. I thrive in environments 
                that challenge my technical skills and allow me to learn new technologies.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {skills.map((skillGroup) => (
              <div key={skillGroup.name}>
                <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs opacity-50">
                  {skillGroup.name}
                </h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((item) => (
                    <li key={item} className="text-slate-200 flex items-center gap-2">
                      <div className="w-1 h-1 bg-brand-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Neural Dashboard',
      category: 'AI / Data Viz',
      image: 'https://picsum.photos/seed/project1/800/600',
      description: 'A real-time data visualization platform for neural networks.',
      tags: ['React', 'D3.js', 'PyTorch'],
    },
    {
      title: 'Flux Store',
      category: 'E-commerce',
      image: 'https://picsum.photos/seed/project2/800/600',
      description: 'Ultra-fast e-commerce solution with serverless architecture.',
      tags: ['Next.js', 'Stripe', 'Supabase'],
    },
    {
      title: 'Artemis OS',
      category: 'Web System',
      image: 'https://picsum.photos/seed/project3/800/600',
      description: 'A browser-based operating system for creative professionals.',
      tags: ['TypeScript', 'WebContainers', 'Vite'],
    }
  ];

  return (
    <section id="showcase" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Showcase</h2>
            <p className="text-slate-400 text-lg">
              A curated selection of projects where I've combined technical 
              problem-solving with thoughtful design.
            </p>
          </div>
          <a href="#" className="group flex items-center gap-2 text-brand-accent font-bold">
            View All Projects <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-[#1a1c23] rounded-2xl overflow-hidden border border-white/5 hover:border-brand-accent/30 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-t-2xl grayscale group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-display font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 mb-6 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <a href="#" className="absolute top-4 right-4 p-3 bg-brand-bg/80 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-32 px-6">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Let's build something <span className="text-gradient">remarkable</span> together.</h2>
      <p className="text-xl text-slate-400 mb-12">
        Whether you have a project in mind or just want to say hi, my inbox is always open.
      </p>
      
      <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
        <form className="grid gap-6 text-left" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Name</label>
              <input type="text" placeholder="Your Name" className="w-full bg-brand-bg border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
              <input type="email" placeholder="your@email.com" className="w-full bg-brand-bg border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
            <textarea rows={4} placeholder="What's on your mind?" className="w-full bg-brand-bg border border-white/10 rounded-xl px-4 py-3 focus:border-brand-accent outline-none transition-colors" />
          </div>
          <button className="w-full py-4 bg-white text-brand-bg font-bold rounded-xl hover:bg-slate-200 transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5 bg-brand-bg">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <p className="text-slate-500 text-sm">
        © 2026 Asfi. All rights reserved. Built with passion and precision.
      </p>
      <div className="flex gap-8 text-sm text-slate-400">
        <a href="#" className="hover:text-white transition-colors">Twitter</a>
        <a href="#" className="hover:text-white transition-colors">Github</a>
        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="selection:bg-brand-accent selection:text-white">
      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-accent/50 pointer-events-none z-[100] hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
      />
      <motion.div 
        className="fixed top-0 left-0 w-1 h-1 bg-brand-accent rounded-full pointer-events-none z-[100] hidden md:block"
        animate={{ x: mousePos.x - 2, y: mousePos.y - 2 }}
      />

      <Navbar />
      <main>
        <div className="reveal-on-scroll"><Hero /></div>
        <div className="reveal-on-scroll"><About /></div>
        <div className="reveal-on-scroll"><Projects /></div>
        <div className="reveal-on-scroll"><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}
