/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  MessageCircle, 
  ExternalLink, 
  Code2, 
  Calculator, 
  BrainCircuit, 
  Database, 
  ChevronRight,
  GraduationCap,
  Send,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface Skill {
  name: string;
  level: number;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  image: string;
}

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-dark-bg/80 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.a 
          href="#" 
          className="text-2xl font-display font-bold gradient-text"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          TA.
        </motion.a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-primary transition-colors"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-dark-card border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium"
                  onClick={() => setIsOpen(false)}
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider uppercase bg-white/5 border border-white/10 rounded-full text-primary">
            Welcome to my digital space
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight">
            I'm <span className="gradient-text">Tayyab Ali</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10">
            AI & Mathematics Enthusiast. Bridging the gap between complex mathematics and intelligent systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-primary text-dark-bg font-bold rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              Contact Me <ChevronRight size={18} />
            </a>
            <a 
              href="#projects" 
              className="px-8 py-4 bg-white/5 border border-white/10 font-bold rounded-xl hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              View Projects
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-dark-card/30">
      <div className="max-w-7xl mx-auto grid md:grid-columns-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">About <span className="text-primary">Me</span></h2>
          <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
            <p>
              I am a passionate mathematics student currently studying Post ADP (3rd semester) in the Mathematics Department at CASPAM, Bahauddin Zakariya University Multan.
            </p>
            <p>
              My journey is driven by a deep fascination with how mathematical principles underpin the most advanced technologies of our time. I specialize in combining rigorous mathematical theory with modern programming to build intelligent systems.
            </p>
            <p>
              I am deeply interested in Machine Learning, Generative AI, Deep Learning, and Data Science, always looking for ways to create analytical tools that solve real-world problems.
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square glass-card p-8 flex items-center justify-center">
             <BrainCircuit size={160} className="text-primary/50 animate-pulse" />
             <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-accent/10 rounded-2xl -z-10 rotate-3" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SkillBar = ({ name, level }: { name: string; level: number; key?: string | number }) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <span className="font-medium">{name}</span>
      <span className="text-primary">{level}%</span>
    </div>
    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-linear-to-r from-primary to-secondary"
      />
    </div>
  </div>
);

const Skills = () => {
  const skillGroups = [
    {
      title: "Programming",
      icon: <Code2 className="text-primary" />,
      skills: [
        { name: "Python", level: 90 },
        { name: "C++", level: 75 },
        { name: "MATLAB", level: 80 },
      ]
    },
    {
      title: "Mathematics",
      icon: <Calculator className="text-secondary" />,
      skills: [
        { name: "Linear Algebra", level: 95 },
        { name: "Probability Theory", level: 85 },
        { name: "Calculus", level: 90 },
        { name: "Statistics", level: 88 },
      ]
    },
    {
      title: "AI & Data",
      icon: <Database className="text-accent" />,
      skills: [
        { name: "Machine Learning", level: 85 },
        { name: "Deep Learning", level: 70 },
        { name: "Data Visualization", level: 80 },
        { name: "Business Intelligence", level: 75 },
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Technical <span className="text-primary">Skills</span></h2>
          <p className="text-gray-400">My expertise spans across mathematics and computer science.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8"
            >
              <div className="flex items-center gap-3 mb-8">
                {group.icon}
                <h3 className="text-xl font-bold">{group.title}</h3>
              </div>
              {group.skills.map(skill => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ title, description, tags, link, image }: { title: string; description: string; tags: string[]; link: string; image: string; key?: string | number }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="glass-card overflow-hidden group"
  >
    <div className="aspect-video relative overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-dark-bg/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <a href={link} className="p-3 bg-primary text-dark-bg rounded-full hover:scale-110 transition-transform">
          <ExternalLink size={20} />
        </a>
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold bg-white/5 border border-white/10 rounded text-gray-300">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects: Project[] = [
    {
      title: "AI Scientific Calculator",
      description: "A sophisticated calculator leveraging AI to solve complex mathematical equations and provide step-by-step logic.",
      tags: ["Python", "Mathematics", "AI"],
      link: "#",
      image: "https://picsum.photos/seed/calc/800/450"
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for visualizing large datasets with real-time statistical analysis and trend prediction.",
      tags: ["Python", "Data Science", "Visualization"],
      link: "#",
      image: "https://picsum.photos/seed/data/800/450"
    },
    {
      title: "ML Predictive Models",
      description: "Machine learning models designed for actuarial analysis and statistical forecasting in financial sectors.",
      tags: ["Machine Learning", "Statistics", "Python"],
      link: "#",
      image: "https://picsum.photos/seed/ml/800/450"
    },
    {
      title: "Actuarial Tools Suite",
      description: "A collection of mathematical tools for risk assessment and statistical modeling in insurance and finance.",
      tags: ["MATLAB", "Probability", "Finance"],
      link: "#",
      image: "https://picsum.photos/seed/finance/800/450"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-dark-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <p className="text-gray-400">A showcase of my work at the intersection of math and technology.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard 
              key={project.title} 
              title={project.title}
              description={project.description}
              tags={project.tags}
              link={project.link}
              image={project.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">My <span className="text-primary">Education</span></h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-primary/30 pb-12"
          >
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <div className="glass-card p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <h3 className="text-xl font-bold">Post ADP Mathematics (3rd Semester)</h3>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20">
                  2024 - Present
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-300 mb-4">
                <GraduationCap size={18} className="text-primary" />
                <span>Bahauddin Zakariya University, Multan</span>
              </div>
              <p className="text-gray-400">
                Studying at the Mathematics Department – CASPAM. Focusing on advanced mathematical modeling, statistical analysis, and computational mathematics.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a backend
    console.log('Form submitted:', formState);
    alert('Thank you for your message! (Demo only)');
  };

  return (
    <section id="contact" className="section-padding bg-dark-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Get In <span className="text-primary">Touch</span></h2>
            <p className="text-gray-400 text-lg mb-10">
              Have a project in mind or just want to chat about AI and Mathematics? I'm always open to new opportunities and collaborations.
            </p>

            <div className="space-y-6">
              <a href="mailto:ta514782@gmail.com" className="flex items-center gap-4 p-4 glass-card hover:bg-white/10 transition-colors group">
                <div className="p-3 bg-primary/10 text-primary rounded-xl group-hover:bg-primary group-hover:text-dark-bg transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Email Me</p>
                  <p className="text-lg">ta514782@gmail.com</p>
                </div>
              </a>

              <a href="https://wa.me/03480639755" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass-card hover:bg-white/10 transition-colors group">
                <div className="p-3 bg-secondary/10 text-secondary rounded-xl group-hover:bg-secondary group-hover:text-dark-bg transition-colors">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">WhatsApp</p>
                  <p className="text-lg">03480639755</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/tayyab-ali-670785385" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 glass-card hover:bg-white/10 transition-colors group">
                <div className="p-3 bg-accent/10 text-accent rounded-xl group-hover:bg-accent group-hover:text-dark-bg transition-colors">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">LinkedIn</p>
                  <p className="text-lg">Tayyab Ali</p>
                </div>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="How can I help you?"
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-primary text-dark-bg font-bold rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <a href="#" className="text-2xl font-display font-bold gradient-text">TA.</a>
          <p className="text-gray-500 mt-2 text-sm">© {new Date().getFullYear()} Tayyab Ali. All rights reserved.</p>
        </div>
        <div className="flex gap-6">
          <a href="https://www.linkedin.com/in/tayyab-ali-670785385" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://wa.me/03480639755" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <MessageCircle size={20} />
          </a>
          <a href="mailto:ta514782@gmail.com" className="text-gray-400 hover:text-white transition-colors">
            <Mail size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-dark-bg min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
