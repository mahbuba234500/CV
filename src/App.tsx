/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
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

// --- Components ---

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-accent/50 pointer-events-none z-[100] hidden md:block"
        animate={{ x: mousePos.x - 16, y: mousePos.y - 16 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
      />
      <motion.div 
        className="fixed top-0 left-0 w-1 h-1 bg-brand-accent rounded-full pointer-events-none z-[100] hidden md:block"
        animate={{ x: mousePos.x - 2, y: mousePos.y - 2 }}
      />
    </>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Showcase', href: '/showcase' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-bg/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link 
          to="/"
          className="text-2xl font-display font-bold tracking-tighter"
        >
          MAHBUBA<span className="text-brand-accent">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={`text-sm font-bold tracking-widest uppercase transition-colors ${location.pathname === link.href ? 'text-brand-accent' : 'text-slate-400 hover:text-white'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-6 py-2 border border-brand-accent text-brand-accent text-xs font-bold uppercase tracking-widest rounded-full hover:bg-brand-accent hover:text-brand-bg transition-all"
          >
            Hire Me
          </Link>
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
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-2xl font-serif ${location.pathname === link.href ? 'text-brand-accent' : 'text-slate-400'}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="py-16 px-6 border-t border-white/5 bg-brand-bg">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h3 className="text-2xl font-serif mb-4">Mahbuba Islam<span className="text-brand-accent">.</span></h3>
        <p className="text-slate-500 text-sm max-w-xs">
          Built with precision and passion. Architecting the future of the web, 
          one pixel at a time.
        </p>
      </div>
      <div className="flex flex-col md:items-end gap-6">
        <div className="flex gap-8 text-sm font-bold tracking-widest uppercase">
          <a href="#" className="text-slate-400 hover:text-brand-accent transition-colors">Twitter</a>
          <a href="#" className="text-slate-400 hover:text-brand-accent transition-colors">Github</a>
          <a href="#" className="text-slate-400 hover:text-brand-accent transition-colors">LinkedIn</a>
        </div>
        <p className="text-slate-600 text-xs mt-4">
          © 2026 Mahbuba Islam. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

// --- Pages ---

const HomePage = () => (
  <PageTransition>
    <section className="min-h-screen flex items-center pt-20 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-accent/5 border border-brand-accent/20 text-brand-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
          >
            <Sparkles size={12} /> Elite Software Engineer
          </motion.div>
          <h1 className="text-7xl md:text-9xl font-display font-bold leading-[0.9] mb-8 tracking-tighter">
            Build <br />
            <span className="text-gradient italic">Elegance.</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-md mb-10 leading-relaxed font-light">
            I'm Mahbuba Islam. I engineer sophisticated digital solutions that 
            harmonize technical excellence with aesthetic beauty.
          </p>
          <div className="flex items-center gap-8">
            <Link to="/showcase" className="group flex items-center gap-3 text-white font-bold tracking-widest uppercase text-xs">
              Explore Projects <div className="w-10 h-[1px] bg-brand-accent group-hover:w-16 transition-all" />
            </Link>
            <div className="flex items-center gap-4 border-l border-white/10 pl-8">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github size={18} /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/5 relative group">
            <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay group-hover:opacity-0 transition-opacity" />
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Mahbuba Islam" 
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Ornamental elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 border-r border-b border-brand-accent/30 rounded-br-[3rem] -z-10" />
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-brand-accent/5 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  </PageTransition>
);

const AboutPage = () => {
  const stats = [
    { label: 'Experience', value: '5+ Years' },
    { label: 'Projects', value: '40+' },
    { label: 'Clients', value: '15+' },
  ];

  return (
    <PageTransition>
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-20 items-start">
            <div className="lg:col-span-2 sticky top-40">
              <h2 className="text-5xl md:text-7xl font-serif font-bold mb-8">About <br />The Engineer</h2>
              <div className="flex gap-4">
                {stats.map(stat => (
                  <div key={stat.label} className="flex-1 p-6 bg-brand-muted/50 rounded-2xl border border-white/5">
                    <div className="text-2xl font-display font-bold text-brand-accent">{stat.value}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:col-span-3 space-y-12">
              <div className="space-y-6 text-xl text-slate-400 leading-relaxed font-light">
                <p>
                  My name is Mahbuba Islam, and I view software engineering as a craft. 
                  In an era of mass-produced interfaces, I focus on the "architectural 
                  soul" of a product—ensuring it works flawlessly while feeling 
                  remarkably intuitive.
                </p>
                <p>
                  With a background in both core computer science and interactive 
                  design, I navigate the boundary between high-level abstraction 
                  and low-level performance optimization.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="p-10 bg-brand-muted rounded-3xl border border-white/5">
                  <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs opacity-50">Technical Mastery</h3>
                  <ul className="space-y-4">
                    {['Engine Architecture', 'Neural Visualization', 'Distributed Systems', 'UI Motion Design'].map(skill => (
                      <li key={skill} className="flex items-center gap-3 text-slate-300">
                        <div className="w-1.5 h-1.5 bg-brand-accent rounded-full shadow-[0_0_8px_rgba(201,160,80,0.5)]" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-10 bg-brand-muted rounded-3xl border border-white/5">
                  <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs opacity-50">Soft Skills</h3>
                  <ul className="space-y-4">
                    {['Product Strategy', 'Deep Collaboration', 'Mentorship', 'Technical Writing'].map(skill => (
                      <li key={skill} className="flex items-center gap-3 text-slate-300">
                        <div className="w-1.5 h-1.5 bg-brand-accent rounded-full shadow-[0_0_8px_rgba(201,160,80,0.5)]" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

const ShowcasePage = () => {
  const projects = [
    {
      title: 'Obsidian Interface',
      category: 'Design System',
      description: 'A minimalist design system for high-security fintech platforms.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Aether Engine',
      category: 'Backend Architecture',
      description: 'A high-throughput notification engine processing 10k eps.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Luminal Analytics',
      category: 'Data Visualization',
      description: 'Advanced real-time analytics dashboard for logistical networks.',
      image: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <PageTransition>
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center max-w-2xl mx-auto">
            <h2 className="text-6xl font-serif font-bold mb-6">Showcase</h2>
            <p className="text-slate-400 text-lg font-light">
              A selection of digital experiences engineered with a focus on 
              performance and high-end aesthetics.
            </p>
          </div>

          <div className="space-y-32">
            {projects.map((project, i) => (
              <motion.div 
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 relative group overflow-hidden rounded-[3rem] border border-white/10">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full aspect-video object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-bg/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ExternalLink className="text-white w-12 h-12" />
                  </div>
                </div>
                <div className="flex-1 space-y-6">
                  <span className="text-brand-accent text-xs font-bold uppercase tracking-[0.3em]">
                    {project.category}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-serif">{project.title}</h3>
                  <p className="text-slate-400 text-lg font-light leading-relaxed">
                    {project.description}
                  </p>
                  <button className="flex items-center gap-3 text-white font-bold uppercase text-[10px] tracking-widest group">
                    Case Study <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform text-brand-accent" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

const ContactPage = () => (
  <PageTransition>
    <section className="py-40 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-6xl md:text-8xl font-serif font-bold mb-8">Get In <br /><span className="text-brand-accent italic">Touch.</span></h2>
          <p className="text-xl text-slate-400 mb-12 font-light leading-relaxed">
            I'm currently accepting selective high-impact projects. If you have a 
            vision that requires technical precision, let's talk.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-accent transition-colors">
                <Mail className="text-slate-400 group-hover:text-brand-accent" size={20} />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Email</div>
                <div className="text-lg font-display">hello@mahbuba.dev</div>
              </div>
            </div>
            <div className="flex items-center gap-6 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-accent transition-colors">
                <Linkedin className="text-slate-400 group-hover:text-brand-accent" size={20} />
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Professional</div>
                <div className="text-lg font-display">linkedin.com/in/mahbuba-islam</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-brand-muted/50 p-12 rounded-[4rem] border border-white/5 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-brand-accent/5 rounded-full blur-[80px]" />
          <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-brand-accent transition-colors font-light" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Work Email</label>
                <input type="email" className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-brand-accent transition-colors font-light" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Inquiry Details</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-3 text-white outline-none focus:border-brand-accent transition-colors font-light resize-none" />
            </div>
            <button className="px-10 py-5 bg-white text-brand-bg font-bold tracking-[0.2em] uppercase text-xs rounded-full hover:bg-brand-accent hover:text-white transition-all w-full md:w-auto">
              Initiate Contact
            </button>
          </form>
        </div>
      </div>
    </section>
  </PageTransition>
);

const AppContent = () => (
  <div className="selection:bg-brand-accent selection:text-white min-h-screen bg-brand-bg">
    <CustomCursor />
    <Navbar />
    <main className="relative z-10">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </AnimatePresence>
    </main>
    <Footer />
  </div>
);

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
